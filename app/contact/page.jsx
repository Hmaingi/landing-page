"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";

const useCaseNames = {
  "horse-owners": "Horse Owners",
  trainers: "Trainers",
  veterinarians: "Veterinarians",
  breeders: "Breeders",
  insurance: "Insurance",
  regulators: "Regulators",
  "equestrian-connoisseurs": "Equestrian Connoisseurs",
};

export default function ContactPage() {
  return (
    <Suspense fallback={null}>
      <ContactForm />
    </Suspense>
  );
}

function ContactForm() {
  const searchParams = useSearchParams();

  const selectedUseCase =
    useCaseNames[searchParams.get("useCase")] || "";
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    useCase: selectedUseCase,
    message: "",
  });
  const [submissionState, setSubmissionState] = useState("idle");
  const [submissionMessage, setSubmissionMessage] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmissionState("sending");
    setSubmissionMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const result = await response.json();

      if (!response.ok) throw new Error(result.error);

      setSubmissionState("success");
      setSubmissionMessage("Thank you. Your appointment request has been sent.");
      setFormData({ name: "", email: "", phone: "", useCase: "", message: "" });
    } catch (error) {
      setSubmissionState("error");
      setSubmissionMessage(error.message || "We could not send your request. Please try again.");
    }
  }

  return (
    <main>
      <section className="contact-hero">
        <div className="container">
          <p className="eyebrow">PRIVATE MEMBERSHIP</p>

          <h1>Book a private appointment.</h1>

          <p>
            Tell us a little about your horse and the care you are looking for.
            Send your request here and it will go directly to our team.
          </p>
        </div>
      </section>

      <section className="section contact-section">
        <div className="container">
          <div className="contact-layout">
            <div className="contact-copy">
              <p className="eyebrow">PRIVATE APPOINTMENT</p>

              <h2>Let&apos;s start with your horse.</h2>

              <p>
                EquiKai is a considered, members-only experience. Share a
                little context and we will take it from there.
              </p>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <label>
                Name
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                />
              </label>

              <label>
                Email
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                />
              </label>

              <label>
                Phone
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+254..."
                />
              </label>

              <label>
                I am interested as a
                <select
                  name="useCase"
                  value={formData.useCase}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select an option</option>

                  {Object.entries(useCaseNames).map(([slug, name]) => (
                    <option value={name} key={slug}>
                      {name}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Message
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your horse and what you would like to protect..."
                  rows={6}
                  required
                />
              </label>

              <button
                type="submit"
                className="button button-primary"
                disabled={submissionState === "sending"}
              >
                {submissionState === "sending" ? "Sending…" : "Send appointment request"}
              </button>

              {submissionMessage && (
                <p
                  className={`contact-form-status ${submissionState}`}
                  role="status"
                >
                  {submissionMessage}
                </p>
              )}
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
