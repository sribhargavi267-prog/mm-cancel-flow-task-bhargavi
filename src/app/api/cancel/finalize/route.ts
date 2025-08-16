import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export async function POST(request: Request) {
  const { userId, reason, acceptedDownsell } = await request.json();

  if (!userId) {
    return NextResponse.json({ error: "User ID is required" }, { status: 400 });
  }

  try {
    // Get the most recent cancellation record for this user
    const { data: cancellations, error: selectError } = await supabaseAdmin
      .from("cancellations")
      .select("subscription_id")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(1);

    if (selectError) {
      console.error("Select cancellation error:", selectError);
      return NextResponse.json({ error: "Database error" }, { status: 500 });
    }

    if (!cancellations || cancellations.length === 0) {
      return NextResponse.json(
        { error: "Cancellation record not found" },
        { status: 404 }
      );
    }

    const cancellation = cancellations[0];

    // Update the cancellation record
    const { error: updateCancellationsError } = await supabaseAdmin
      .from("cancellations")
      .update({
        reason: reason,
        accepted_downsell: acceptedDownsell,
      })
      .eq("user_id", userId)
      .eq("subscription_id", cancellation.subscription_id);

    if (updateCancellationsError) {
      console.error("Update cancellation error:", updateCancellationsError);
      throw updateCancellationsError;
    }

    // Update the subscription status
    const { error: updateSubscriptionsError } = await supabaseAdmin
      .from("subscriptions")
      .update({ status: "pending_cancellation" })
      .eq("id", cancellation.subscription_id);

    if (updateSubscriptionsError) {
      console.error("Update subscription error:", updateSubscriptionsError);
      throw updateSubscriptionsError;
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error in cancellation finalize API:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
