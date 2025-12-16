import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    if (!process.env.RESEND_API_KEY || !process.env.ADMIN_EMAIL || !process.env.FROM_EMAIL) {
      return new Response(JSON.stringify({ error: "Server misconfigured" }), { status: 500 });
    }

    const { name, company, phone, email, service, message } = await req.json();

    if (!name || !phone || !service || !message) {
      return new Response(JSON.stringify({ error: "Missing fields" }), { status: 400 });
    }

    const safe = (v?: string) => (v && v.trim() ? v : "-");

    await resend.emails.send({
      from: process.env.FROM_EMAIL,
      to: [process.env.ADMIN_EMAIL],
      subject: `New Inquiry – ${service}`,
      html: `
        <h3>New Contact Form Inquiry</h3>
        <p><strong>Name:</strong> ${safe(name)}</p>
        <p><strong>Company:</strong> ${safe(company)}</p>
        <p><strong>Phone:</strong> ${safe(phone)}</p>
        <p><strong>Email:</strong> ${safe(email)}</p>
        <p><strong>Service:</strong> ${safe(service)}</p>
        <p><strong>Message:</strong><br/>${safe(message)}</p>
      `,
    });

    if (email && email.includes("@")) {
      await resend.emails.send({
        from: process.env.FROM_EMAIL,
        to: [email],
        subject: "Thanks for contacting Nikita Logistics",
        html: `
          <p>Hi ${name},</p>
          <p>Thank you for reaching out to <strong>Nikita Logistics</strong>.</p>
          <p>We’ve received your inquiry regarding <strong>${service}</strong> and will get back to you shortly.</p>
          <br/>
          <p>Regards,<br/>Nikita Logistics Team</p>
        `,
      });
    }

    return new Response(JSON.stringify({ success: true }), { status: 200 });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: "Email failed" }), { status: 500 });
  }
}
