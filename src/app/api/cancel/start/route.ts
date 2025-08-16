import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import crypto from "crypto";

export async function POST(request: Request) {
  const { userId } = await request.json();

  if (!userId) {
    return NextResponse.json({ error: "User ID is required" }, { status: 400 });
  }

  try {
    // Check if a cancellation record already exists for this user
    const { data: existingCancellation, error: selectError } =
      await supabaseAdmin
        .from("cancellations")
        .select("downsell_variant")
        .eq("user_id", userId)
        .single();

    if (selectError && selectError.code !== "PGRST116") {
      // PGRST116: no rows found
      throw selectError;
    }

    if (existingCancellation) {
      return NextResponse.json({
        variant: existingCancellation.downsell_variant,
      });
    }

    // If no record exists, create one with an A/B variant
    const variant = crypto.randomInt(0, 2) === 0 ? "A" : "B";

    // First, get the user's active subscription (get the most recent one)
    const { data: subscriptions, error: subError } = await supabaseAdmin
      .from("subscriptions")
      .select("id")
      .eq("user_id", userId)
      .eq("status", "active")
      .order("created_at", { ascending: false })
      .limit(1);

    if (subError) {
      console.error("Subscription query error:", subError);
      return NextResponse.json({ error: "Database error" }, { status: 500 });
    }

    if (!subscriptions || subscriptions.length === 0) {
      return NextResponse.json(
        { error: "Active subscription not found" },
        { status: 404 }
      );
    }

    const subscription = subscriptions[0];

    const { error: insertError } = await supabaseAdmin
      .from("cancellations")
      .insert({
        user_id: userId,
        subscription_id: subscription.id,
        downsell_variant: variant,
      });

    if (insertError) {
      console.error("Insert error:", insertError);
      throw insertError;
    }

    return NextResponse.json({ variant });
  } catch (error) {
    console.error("Error in cancellation start API:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
