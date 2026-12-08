import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from "lucide-react";
import type { ServiceInterest } from "../data/sociiumData";

const SERVICE_OPTIONS: ServiceInterest[] = [
  "Clinical Coffee Podcast (Guest / Hospital)",
  "Business Couch Show (Guest / Sponsor)",
  "Reel Shoots for Doctors",
  "Social Media & Branding for Doctors",
  "Website for D2C Brand",
  "Website for B2B Organisation",
];

const HEAR_ABOUT_OPTIONS = [
  "Clinical Coffee on YouTube",
  "Business Couch Show on YouTube",
  "Instagram / Reels",
  "Doctor or Founder Referral",
  "Google Search",
  "Other",
];

interface EmbeddedContactSectionProps {
  selectedInterest: ServiceInterest;
  onInterestChange: (interest: ServiceInterest) => void;
}

export function EmbeddedContactSection({
  selectedInterest,
  onInterestChange,
}: EmbeddedContactSectionProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [organization, setOrganization] = useState("");
  const [heardFrom, setHeardFrom] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [submittedFor, setSubmittedFor] = useState<ServiceInterest | null>(null);

  const submitted = submittedFor === selectedInterest;

  const buildSummaryText = () =>
    [
      `Name: ${name}`,
      `Work Email: ${email}`,
      `Phone: ${phone || "Not provided"}`,
      `Clinic / Company: ${organization || "Not provided"}`,
      `Service / Show: ${selectedInterest}`,
      `Heard via: ${heardFrom || "Not specified"}`,
      `Details: ${message || "N/A"}`,
    ].join("\n");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setErrorMsg("Please enter your full name and email address.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (!consent) {
      setErrorMsg("Please confirm consent to prepare your inquiry.");
      return;
    }
    setErrorMsg("");
    setSubmittedFor(selectedInterest);
  };

  const mailtoHref = `mailto:sociium01@gmail.com?subject=${encodeURIComponent(
    `SOCIIUM Inquiry: ${selectedInterest} - ${name}`
  )}&body=${encodeURIComponent(buildSummaryText())}`;

  const whatsappHref = `https://wa.me/918008393915?text=${encodeURIComponent(
    `Hi SOCIIUM team, I would like to discuss ${selectedInterest}.\n\n${buildSummaryText()}`
  )}`;

  return (
    <section
      id="contact-form"
      className="border-t border-white/15 bg-[#030507] py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-16">
          {/* Left: Poddster .map-section contact pill cards */}
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#67c7f2]">
              Book a Recording or Project
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Let&apos;s build or record together
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#b0bac5]">
              Book a guest slot on Clinical Coffee or The Business Couch Show, plan
              your batch doctor reel shoot, or scope a D2C/B2B website directly with
              our Hyderabad team.
            </p>

            <div className="mt-8 flex flex-col gap-3.5">
              <div className="flex items-center gap-4 rounded-full border border-white/15 bg-[#0b0f14] px-5 py-4">
                <MapPin className="h-5 w-5 shrink-0 text-[#67c7f2]" aria-hidden="true" />
                <div>
                  <p className="font-display text-sm font-semibold text-white">
                    Hyderabad Studio &amp; HQ
                  </p>
                  <p className="text-xs text-[#b0bac5]">
                    Serving doctors, founders, and brands across India
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-full border border-white/15 bg-[#0b0f14] px-5 py-4">
                <Clock className="h-5 w-5 shrink-0 text-[#67c7f2]" aria-hidden="true" />
                <div>
                  <p className="font-display text-sm font-semibold text-white">
                    Session &amp; Consultation Hours
                  </p>
                  <p className="text-xs text-[#b0bac5]">
                    Monday to Saturday · Pre-booked Studio &amp; Strategy Slots
                  </p>
                </div>
              </div>

              <a
                href="tel:+918008393915"
                className="flex min-h-[56px] items-center justify-between gap-4 rounded-full border border-white/15 bg-[#0b0f14] px-5 py-3.5 transition hover:border-[#67c7f2]/60 hover:bg-[#16181c]"
              >
                <span className="flex items-center gap-4">
                  <Phone className="h-5 w-5 shrink-0 text-[#67c7f2]" aria-hidden="true" />
                  <span className="font-display text-sm font-semibold text-white">
                    +91 80083 93915
                  </span>
                </span>
                <span className="text-xs font-semibold text-[#67c7f2]">Call us</span>
              </a>

              <a
                href="mailto:sociium01@gmail.com"
                className="flex min-h-[56px] items-center justify-between gap-4 rounded-full border border-white/15 bg-[#0b0f14] px-5 py-3.5 transition hover:border-[#67c7f2]/60 hover:bg-[#16181c]"
              >
                <span className="flex items-center gap-4">
                  <Mail className="h-5 w-5 shrink-0 text-[#67c7f2]" aria-hidden="true" />
                  <span className="font-display text-sm font-semibold text-white">
                    sociium01@gmail.com
                  </span>
                </span>
                <span className="text-xs font-semibold text-[#67c7f2]">Email us</span>
              </a>
            </div>
          </div>

          {/* Right: Poddster-styled Dark Embedded Inquiry Form */}
          <div className="rounded-3xl border border-white/15 bg-[#0b0f14] p-6 shadow-2xl sm:p-9">
            {submitted ? (
              <div className="flex flex-col items-start gap-4 py-6">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-[#0a6da3] to-[#149bdd] text-white">
                  <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                </span>
                <h3 className="font-display text-2xl font-semibold text-white sm:text-3xl">
                  Inquiry ready for {name}
                </h3>
                <p className="text-sm leading-relaxed text-[#b0bac5] sm:text-base">
                  Your details for{" "}
                  <strong className="text-white">{selectedInterest}</strong> are
                  prepared. Choose how you would like to dispatch them straight to
                  our production team:
                </p>

                <div className="mt-2 flex w-full flex-col gap-3 sm:flex-row">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-slide btn-slide-cyan min-h-[48px] flex-1 px-6 text-sm"
                  >
                    <span className="btn-slide-label">
                      <MessageSquare className="h-4 w-4" aria-hidden="true" />
                      Send via WhatsApp
                    </span>
                  </a>
                  <a
                    href={mailtoHref}
                    className="btn-slide btn-slide-white min-h-[48px] flex-1 px-6 text-sm"
                  >
                    <span className="btn-slide-label">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      Send via Email App
                    </span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => setSubmittedFor(null)}
                  className="mt-1 inline-flex min-h-[44px] items-center text-sm font-medium text-[#67c7f2] underline underline-offset-4 hover:text-white"
                >
                  Edit inquiry details
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-sm font-medium text-white/85"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Dr. / Founder Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="h-12 w-full rounded-xl border border-white/15 bg-[#0e1014] px-4 text-sm text-white placeholder:text-white/40 focus:border-[#149bdd] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-sm font-medium text-white/85"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="you@organisation.in"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-12 w-full rounded-xl border border-white/15 bg-[#0e1014] px-4 text-sm text-white placeholder:text-white/40 focus:border-[#149bdd] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="mb-1.5 block text-sm font-medium text-white/85"
                    >
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      placeholder="+91 98XXXXXXXX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="h-12 w-full rounded-xl border border-white/15 bg-[#0e1014] px-4 text-sm text-white placeholder:text-white/40 focus:border-[#149bdd] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-org"
                      className="mb-1.5 block text-sm font-medium text-white/85"
                    >
                      Hospital / Clinic / Company
                    </label>
                    <input
                      id="contact-org"
                      type="text"
                      placeholder="Organisation or Specialty"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      className="h-12 w-full rounded-xl border border-white/15 bg-[#0e1014] px-4 text-sm text-white placeholder:text-white/40 focus:border-[#149bdd] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-service"
                      className="mb-1.5 block text-sm font-medium text-white/85"
                    >
                      Reason of Inquiry *
                    </label>
                    <select
                      id="contact-service"
                      value={selectedInterest}
                      onChange={(e) =>
                        onInterestChange(e.target.value as ServiceInterest)
                      }
                      className="h-12 w-full rounded-xl border border-white/15 bg-[#0e1014] px-4 text-sm text-white focus:border-[#149bdd] focus:outline-none"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#0b0f14]">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-source"
                      className="mb-1.5 block text-sm font-medium text-white/85"
                    >
                      How did you hear about us?
                    </label>
                    <select
                      id="contact-source"
                      value={heardFrom}
                      onChange={(e) => setHeardFrom(e.target.value)}
                      className="h-12 w-full rounded-xl border border-white/15 bg-[#0e1014] px-4 text-sm text-white focus:border-[#149bdd] focus:outline-none"
                    >
                      <option value="" className="bg-[#0b0f14]">
                        Select option
                      </option>
                      {HEAR_ABOUT_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#0b0f14]">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-sm font-medium text-white/85"
                  >
                    Topic, Goals, or Website Scope
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    placeholder="Share your episode topic, doctor specialty, reel batch goal, or D2C/B2B website timeline..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#0e1014] p-4 text-sm text-white placeholder:text-white/40 focus:border-[#149bdd] focus:outline-none"
                  />
                </div>

                <label className="flex items-start gap-3 text-xs leading-relaxed text-[#b0bac5]">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-[#149bdd]"
                  />
                  <span>
                    I consent to preparing these inquiry details to contact SOCIIUM
                    via WhatsApp or Email.
                  </span>
                </label>

                {errorMsg && (
                  <p
                    role="alert"
                    className="rounded-xl border border-[#149bdd]/40 bg-[#149bdd]/10 px-4 py-2.5 text-sm text-white"
                  >
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  data-text="Submit Inquiry"
                  className="btn-slide btn-slide-cyan min-h-[52px] w-full text-base"
                >
                  <span className="btn-slide-label">Submit Inquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
