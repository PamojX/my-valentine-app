import { NextResponse } from "next/server";
import { sendEmail } from "@/lib/email";

function wrapInHtml(message: string, variant: "gf" | "me"): string {
  const heading = variant === "gf" ? "You Said Yes! 💖" : "She Said Yes! 🎉";
  const accent = variant === "gf" ? "#ec4899" : "#a855f7";

  return `
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"></head>
<body style="margin:0;padding:0;background-color:#f4f0f7;font-family:'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f0f7;padding:40px 16px;">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background-color:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">

        <!-- Hero banner -->
        <tr>
          <td style="background:linear-gradient(135deg,${accent},#f472b6);padding:48px 32px 36px;text-align:center;">
            <div style="font-size:56px;line-height:1;">💌</div>
            <h1 style="margin:16px 0 0;font-size:28px;font-weight:700;color:#ffffff;letter-spacing:-0.3px;">
              ${heading}
            </h1>
          </td>
        </tr>

        <!-- Body -->
        <tr>
          <td style="padding:36px 32px 20px;">
            <p style="margin:0;font-size:16px;line-height:1.75;color:#3d3252;text-align:center;">
              ${message}
            </p>
          </td>
        </tr>

        <!-- Decorative divider -->
        <tr>
          <td style="padding:0 32px;">
            <div style="border-top:1px solid #f0e6f6;"></div>
          </td>
        </tr>

        <!-- Date badge -->
        <tr>
          <td style="padding:24px 32px;text-align:center;">
            <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 auto;">
              <tr>
                <td style="background-color:#fdf2f8;border-radius:99px;padding:10px 24px;">
                  <span style="font-size:13px;color:${accent};font-weight:600;letter-spacing:0.3px;">
                    💕 Valentine's Day 2026
                  </span>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- Footer -->
        <tr>
          <td style="padding:16px 32px 28px;text-align:center;">
            <p style="margin:0;font-size:11px;color:#b8a9c9;">
              Sent with love via Valentine's App ✨
            </p>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>
</body>
</html>
  `;
}

export async function POST() {
  try {
    const gfEmail = process.env.GF_EMAIL;
    const myEmail = process.env.MY_EMAIL;

    const gfMessage =
      process.env.GF_CONFIRM_MESSAGE ||
      "You said YES! 💖 Can't wait to see you! ❤️";
    const myMessage =
      process.env.MY_CONFIRM_MESSAGE ||
      "🎉 She said YES! Your Valentine date is confirmed! 💘";

    const results: { to: string; success: boolean; error?: string }[] = [];

    if (gfEmail) {
      const r = await sendEmail({
        to: gfEmail,
        subject: "💖 Valentine's Day Confirmation!",
        html: wrapInHtml(gfMessage, "gf"),
      });
      results.push({ to: "girlfriend", ...r });
    }

    if (myEmail) {
      const r = await sendEmail({
        to: myEmail,
        subject: "🎉 She Said YES!",
        html: wrapInHtml(myMessage, "me"),
      });
      results.push({ to: "me", ...r });
    }

    if (results.length === 0) {
      return NextResponse.json(
        { success: false, message: "No email addresses configured." },
        { status: 400 }
      );
    }

    const allOk = results.every((r) => r.success);
    return NextResponse.json({ success: allOk, results }, { status: allOk ? 200 : 500 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json({ success: false, message }, { status: 500 });
  }
}
