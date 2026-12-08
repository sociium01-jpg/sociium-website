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
      className="relative overflow-hidden border-t border-white/15 bg-[#030507] py-12 sm:py-16 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="cyan-glow-radial pointer-events-none absolute -bottom-24 right-0 h-[360px] w-[360px] rounded-full opacity-45"
      />
      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[0.86fr_1.14fr] md:items-start md:gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Left: Compact Info Grid on Phone, Full Pill Stack on Tablet/Desktop */}
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#67c7f2]">
              Book a Recording or Project
            </span>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-white sm:mt-3 sm:text-4xl lg:text-5xl">
              Let&apos;s build or record together
            </h2>
            <p className="mt-2.5 text-xs leading-relaxed text-[#b0bac5] sm:mt-4 sm:text-sm lg:text-base">
              Book a guest slot on Clinical Coffee or The Business Couch Show, plan
              your batch doctor reel shoot, or scope a D2C/B2B website directly with
              our Hyderabad team.
            </p>

            <div className="mt-5 grid grid-cols-2 gap-2.5 md:mt-7 md:flex md:flex-col md:gap-3.5">
              <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-[#0b0f14] px-3.5 py-3 md:rounded-full md:px-5 md:py-4">
                <MapPin className="h-4 w-4 shrink-0 text-[#67c7f2] md:h-5 md:w-5" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="truncate font-display text-xs font-semibold text-white md:text-sm">
                    Hyderabad Studio
                  </p>
                  <p className="truncate text-[11px] text-[#b0bac5] md:text-xs">
                    Across India
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-[#0b0f14] px-3.5 py-3 md:rounded-full md:px-5 md:py-4">
                <Clock className="h-4 w-4 shrink-0 text-[#67c7f2] md:h-5 md:w-5" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="truncate font-display text-xs font-semibold text-white md:text-sm">
                    Mon to Sat
                  </p>
                  <p className="truncate text-[11px] text-[#b0bac5] md:text-xs">
                    Booked Slots
                  </p>
                </div>
              </div>

              <a
                href="tel:+918008393915"
                className="app-tap flex min-h-[50px] items-center justify-between gap-2 rounded-2xl border border-white/15 bg-[#0b0f14] px-3.5 py-2.5 transition hover:border-[#67c7f2]/60 hover:bg-[#16181c] md:min-h-[56px] md:rounded-full md:px-5 md:py-3.5"
              >
                <span className="flex min-w-0 items-center gap-2.5 md:gap-4">
                  <Phone className="h-4 w-4 shrink-0 text-[#67c7f2] md:h-5 md:w-5" aria-hidden="true" />
                  <span className="truncate font-display text-xs font-semibold text-white md:text-sm">
                    +91 80083 93915
                  </span>
                </span>
                <span className="hidden text-xs font-semibold text-[#67c7f2] md:inline">Call us</span>
              </a>

              <a
                href="mailto:sociium01@gmail.com"
                className="app-tap flex min-h-[50px] items-center justify-between gap-2 rounded-2xl border border-white/15 bg-[#0b0f14] px-3.5 py-2.5 transition hover:border-[#67c7f2]/60 hover:bg-[#16181c] md:min-h-[56px] md:rounded-full md:px-5 md:py-3.5"
              >
                <span className="flex min-w-0 items-center gap-2.5 md:gap-4">
                  <Mail className="h-4 w-4 shrink-0 text-[#67c7f2] md:h-5 md:w-5" aria-hidden="true" />
                  <span className="truncate font-display text-xs font-semibold text-white md:text-sm">
                    sociium01@gmail.com
                  </span>
                </span>
                <span className="hidden text-xs font-semibold text-[#67c7f2] md:inline">Email us</span>
              </a>
            </div>
          </div>

          {/* Right: Liquid Glass Interactive Inquiry Form */}
          <div className="liquid-glass rounded-2xl border border-white/20 p-4 shadow-2xl sm:rounded-3xl sm:p-7 lg:p-9">
            {submitted ? (
              <div className="flex flex-col items-start gap-4 py-4 sm:py-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-[#0a6da3] to-[#149bdd] text-white sm:h-14 sm:w-14">
                  <CheckCircle2 className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
                </span>
                <h3 className="font-display text-xl font-semibold text-white sm:text-3xl">
                  Inquiry ready for {name}
                </h3>
                <p className="text-xs leading-relaxed text-[#b0bac5] sm:text-base">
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
                    className="btn-slide btn-slide-cyan app-tap min-h-[48px] flex-1 px-6 text-sm"
                  >
                    <span className="btn-slide-label">
                      <MessageSquare className="h-4 w-4" aria-hidden="true" />
                      Send via WhatsApp
                    </span>
                  </a>
                  <a
                    href={mailtoHref}
                    className="btn-slide btn-slide-white app-tap min-h-[48px] flex-1 px-6 text-sm"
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
                  className="app-tap mt-1 inline-flex min-h-[44px] items-center text-sm font-medium text-[#67c7f2] underline underline-offset-4 hover:text-white"
                >
                  Edit inquiry details
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-3.5 sm:space-y-4">
                {/* Interactive One-Tap Interest Selector Pills */}
                <div>
                  <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#67c7f2]">
                    Tap Service or Show *
                  </span>
                  <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 no-scrollbar sm:mx-0 sm:flex-wrap sm:px-0">
                    {SERVICE_OPTIONS.map((opt) => {
                      const active = selectedInterest === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => onInterestChange(opt)}
                          className={`app-tap min-h-[44px] shrink-0 rounded-full border px-3.5 text-xs font-medium transition ${
                            active
                              ? "border-[#67c7f2] bg-[#149bdd]/20 text-white"
                              : "border-white/15 bg-[#0e1014] text-[#b0bac5] hover:border-white/30 hover:text-white"
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-medium text-white/85 sm:text-sm"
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
                      className="h-11 w-full rounded-xl border border-white/15 bg-[#0e1014] px-3.5 text-sm text-white placeholder:text-white/40 focus:border-[#149bdd] focus:outline-none sm:h-12 sm:px-4"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-medium text-white/85 sm:text-sm"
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
                      className="h-11 w-full rounded-xl border border-white/15 bg-[#0e1014] px-3.5 text-sm text-white placeholder:text-white/40 focus:border-[#149bdd] focus:outline-none sm:h-12 sm:px-4"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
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
