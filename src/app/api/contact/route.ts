import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
	try {
		const body = await req.json();

		const { fullname, email, phoneNumber, message } = body;

		if (!fullname || !email || !message || !phoneNumber) {
			return NextResponse.json(
				{ error: "Name, email, phone number, and message are required." },
				{ status: 400 },
			);
		}

		if (!process.env.RECEIVER_EMAIL) {
			return NextResponse.json(
				{ error: "Server configuration error." },
				{ status: 500 },
			);
		}

		await resend.emails.send({
			from: "BtoBakeHouse <noreply@btobakehouse.com>",
			to: process.env.RECEIVER_EMAIL,
			subject: "New Contact Form Submission",
			html: `
                <div style="font-family: Arial, sans-serif; background-color: #f4f4f4; padding: 40px 20px;">
			<div style="max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; border: 1px solid #e5e5e5;">
				
				<div style="background-color: #111827; padding: 24px;">
					<h1 style="color: #ffffff; margin: 0; font-size: 24px;">
						New Contact Form Submission
					</h1>
				</div>

				<div style="padding: 32px;">
					<p style="margin-top: 0; color: #555; font-size: 15px;">
						You received a new inquiry from your website contact form.
					</p>

					<table style="width: 100%; border-collapse: collapse;">
						<tr>
							<td style="padding: 12px 0; font-weight: bold; color: #111;">Name</td>
							<td style="padding: 12px 0; color: #444;">${fullname}</td>
						</tr>

						<tr>
							<td style="padding: 12px 0; font-weight: bold; color: #111;">Email</td>
							<td style="padding: 12px 0; color: #444;">${email}</td>
						</tr>

						<tr>
							<td style="padding: 12px 0; font-weight: bold; color: #111;">Phone</td>
							<td style="padding: 12px 0; color: #444;">${phoneNumber}</td>
						</tr>

						<tr>
							<td style="padding: 12px 0; font-weight: bold; color: #111; vertical-align: top;">
								Message: 
							</td>
							
						</tr>
                        </table>
                        <p>${message}</p>

					<div style="margin-top: 32px; padding-top: 20px; border-top: 1px solid #eee;">
						<p style="margin: 0; font-size: 13px; color: #888;">
							This email was sent from the BtoBakeHouse website contact form.
						</p>
					</div>
				</div>

				<div style="max-width:600px; margin: 0 auto; text-align: center; padding-top: 12px; padding-bottom: 12px;">
					<p style="margin: 8px 0 0; font-size: 12px; color: #888;">
						© 2026 B2Bakehouse. Wholesale bakery supply.
					</p>
				</div>
			</div>
			    `,
		});

		console.log("Email sent successfully");

		return NextResponse.json(
			{
				success: true,
				message: "Email sent successfully",
			},
			{ status: 200 },
		);
	} catch (error) {
		console.error("Email sending error:", error);

		return NextResponse.json(
			{
				success: false,
				message: "Failed to send email",
			},
			{
				status: 500,
			},
		);
	}
}
