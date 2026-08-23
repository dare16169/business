import nodemailer from "nodemailer";

export async function POST(req) {
  const body = await req.json();
  const { name, email, address, location, item, price } = body;

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.BAKERY_EMAIL,
        pass: process.env.BAKERY_APP_PASSWORD
      }
    });

    const message = `
New Order Received

Name: ${name}
Email: ${email}
Address: ${address}
Pickup Location: ${location}
Item: ${item}
Price: ${price}
`;

    await transporter.sendMail({
      from: process.env.BAKERY_EMAIL,
      to: process.env.BAKERY_EMAIL,
      subject: "New Order",
      text: message
    });

    return new Response(JSON.stringify({ success: true }), {
      status: 200
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500
    });
  }
}
