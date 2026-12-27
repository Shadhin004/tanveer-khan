import nodemailer from "nodemailer";

export async function POST(req) {
  let body;

  try {
    body = await req.json();
  } catch {
    return new Response(JSON.stringify({ success: false, message: "Invalid request body" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const { name, email, phone, subject, message } = body;

  if (!name || !email || !phone || !subject || !message) {
    return new Response(JSON.stringify({ success: false, message: "All fields are required" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    // Configure transporter (use your email service or SMTP)
    const transporter = nodemailer.createTransport({
      host: "tanveer-khan.fi",
      port: 465,
      secure: true,
      auth: {
        user: process.env.EMAIL_USER, 
        pass: process.env.EMAIL_PASS,
      },
    });

    // Email options
    await transporter.sendMail({
      from: `contact@tanveer-khan.fi`,
      to: 'shadhin.abc@gmail.com',
      replyTo: email,
      subject: "Contact Form Submission: " + subject,
      text: message,
      html: `<p><strong>Name:</strong> ${name}</p>
             <p><strong>Email:</strong> ${email}</p>
             <p><strong>Phone:</strong> ${phone}</p>
             <p><strong>Subject:</strong> ${subject}</p>
             <p><strong>Message:</strong> ${message}</p>`,
    });

    return new Response(JSON.stringify({ success: true }), { status: 200 });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ success: false, message: "Failed to send email" + error.message }), { status: 500 });
  }
}
