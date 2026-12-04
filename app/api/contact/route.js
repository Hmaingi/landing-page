const requiredFields = ["name", "email", "message"];

export async function POST(request) {
  let formData;

  try {
    formData = await request.json();
  } catch {
    return Response.json({ error: "Please try again." }, { status: 400 });
  }

  if (requiredFields.some((field) => !formData[field]?.trim())) {
    return Response.json(
      { error: "Please complete the required fields." },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.CONTACT_RECIPIENT_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !recipient || !from) {
    return Response.json(
      { error: "Email is not configured yet. Please contact us directly." },
      { status: 503 }
    );
  }

  const message = [
    `Name: ${formData.name.trim()}`,
    `Email: ${formData.email.trim()}`,
    `Phone: ${formData.phone?.trim() || "Not provided"}`,
    `Role: ${formData.useCase?.trim() || "Not provided"}`,
    "",
    formData.message.trim(),
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [recipient],
        reply_to: formData.email.trim(),
        subject: `Appointment request - ${formData.name.trim()}`,
        text: message,
      }),
    });

    if (!response.ok) {
      return Response.json(
        { error: "We could not send your request. Please try again." },
        { status: 502 }
      );
    }
  } catch {
    return Response.json(
      { error: "We could not send your request. Please try again." },
      { status: 502 }
    );
  }

  return Response.json({ ok: true });
}
