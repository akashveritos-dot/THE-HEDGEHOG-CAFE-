import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Log the reservation internally (console logs in Next terminal)
    console.log("---------------------------------------");
    console.log("New Reservation Requested at The Hedgehog:");
    console.log(`Name: ${body.name}`);
    console.log(`Phone: ${body.phone}`);
    console.log(`Date: ${body.date}`);
    console.log(`Time: ${body.time}`);
    console.log(`Guests: ${body.guests}`);
    console.log(`Occasion: ${body.occasion || "Regular Dine-in"}`);
    console.log(`Notes: ${body.notes || "None"}`);
    console.log("---------------------------------------");

    // Simple server-side validation
    const { name, phone, date, time, guests } = body;
    if (!name || !phone || !date || !time || !guests) {
      return NextResponse.json(
        { success: false, error: "Please fill in all mandatory fields." },
        { status: 400 }
      );
    }

    // Generate a mock booking ID
    const bookingId = `HHC-${Math.floor(1000 + Math.random() * 9000)}`;

    return NextResponse.json({
      success: true,
      message: "Your table has been reserved. A confirmation note is saved.",
      bookingId,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Internal Server Error." },
      { status: 500 }
    );
  }
}
