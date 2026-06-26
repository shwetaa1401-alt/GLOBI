import { useState } from "react";
import { ArrowUpRight, Mail, Phone, Calendar, CheckCircle2, MapPin, Globe2 } from "lucide-react";
import { CONTACT } from "@/lib/testIds";
import SectionHeading from "@/components/site/SectionHeading";

const countries = [
  "United Kingdom",
  "India",
  "European Union",
  "United States",
  "Canada",
  "United Arab Emirates",
  "Singapore",
  "Africa",
  "Other",
];

const initial = {
  name: "",
  email: "",
  phone: "",
  company: "",
  country: "",
  industry: "",
  goals: "",
  method: "Email",
};

const industries = [
  "Fashion",
  "Beauty",
  "Lifestyle",
  "Home & Living",
  "Handmade",
  "Food & Specialty",
  "Manufacturing",
  "Other",
];

const Contact = () => {
  const [form, setForm] = useState(initial);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Required";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Valid email required";
    if (!form.company.trim()) e.company = "Required";
    if (!form.country) e.country = "Select a country";
    if (!form.industry) e.industry = "Select an industry";
    if (!form.goals.trim() || form.goals.trim().length < 10) e.goals = "Tell us a little more";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;
    setSubmitError("");
    setSubmitting(true);

    const data = new FormData();
    data.append("access_key", process.env.REACT_APP_WEB3FORMS_KEY || "");
    data.append("subject", `New Consultation Request — ${form.company}`);
    data.append("from_name", "GlobiSync Website");
    data.append("name", form.name);
    data.append("email", form.email);
    data.append("phone", form.phone || "Not provided");
    data.append("company", form.company);
    data.append("country", form.country);
    data.append("industry", form.industry);
    data.append("preferred_contact_method", form.method);
    data.append("expansion_goals", form.goals);
    data.append("botcheck", "");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const result = await res.json();
      if (result.success) {
        setSubmitted(true);
      } else {
        throw new Error(result.message || "Submission failed");
      }
    } catch (err) {
      setSubmitError(
        "We couldn't send your request right now. Please email us directly at globisyncltd@gmail.com or call +44 7309 721 673."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const reset = () => {
    setForm(initial);
    setErrors({});
    setSubmitError("");
    setSubmitted(false);
  };

  const onChange = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <div className="bg-white">
      {/* Page hero */}
      <section className="relative bg-[#0A192F] text-white pt-32 pb-24 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1562504208-03d85cc8c23e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzN8MHwxfHNlYXJjaHwyfHx3b3JsZCUyMG1hcCUyMGFic3RyYWN0JTIwbGluZXN8ZW58MHx8fHwxNzgwMzkwMjYwfDA&ixlib=rb-4.1.0&q=85"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A192F]/95 to-[#0A192F]/85" />
        <div className="relative mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
          <div className="overline mb-6 !text-[#D4AF37]">Begin the Conversation</div>
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl tracking-tight max-w-4xl leading-[1.02]">
            Tell us about your expansion plan.
          </h1>
          <p className="mt-8 text-white/75 text-lg max-w-2xl leading-relaxed">
            Share a few details about your brand and where you&apos;d like to go. We&apos;ll respond within
            two business days to schedule an introductory consultation.
          </p>
        </div>
      </section>

      {/* Form section */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Form */}
          <div className="lg:col-span-8">
            {!submitted ? (
              <form
                data-testid={CONTACT.form}
                onSubmit={handleSubmit}
                className="border border-gray-200 p-8 md:p-12"
                noValidate
              >
                <div className="overline mb-3">Consultation Request</div>
                <h2 className="font-serif text-2xl md:text-3xl text-[#0A192F] tracking-tight">
                  A few details to get started.
                </h2>

                <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Field label="Your Name" error={errors.name}>
                    <input
                      data-testid={CONTACT.name}
                      value={form.name}
                      onChange={onChange("name")}
                      className="gs-input"
                      placeholder="Full name"
                    />
                  </Field>
                  <Field label="Work Email" error={errors.email}>
                    <input
                      data-testid={CONTACT.email}
                      type="email"
                      value={form.email}
                      onChange={onChange("email")}
                      className="gs-input"
                      placeholder="you@company.com"
                    />
                  </Field>
                  <Field label="Phone (optional)">
                    <input
                      data-testid="contact-phone-input"
                      type="tel"
                      value={form.phone}
                      onChange={onChange("phone")}
                      className="gs-input"
                      placeholder="+44 7XXX XXX XXX"
                    />
                  </Field>
                  <Field label="Company" error={errors.company}>
                    <input
                      data-testid={CONTACT.company}
                      value={form.company}
                      onChange={onChange("company")}
                      className="gs-input"
                      placeholder="Company / brand name"
                    />
                  </Field>
                  <Field label="Country" error={errors.country}>
                    <select
                      data-testid={CONTACT.country}
                      value={form.country}
                      onChange={onChange("country")}
                      className="gs-input"
                    >
                      <option value="">Select country</option>
                      {countries.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Field label="Industry" error={errors.industry}>
                    <select
                      data-testid="contact-industry-select"
                      value={form.industry}
                      onChange={onChange("industry")}
                      className="gs-input"
                    >
                      <option value="">Select industry</option>
                      {industries.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <div />
                </div>

                <div className="mt-6">
                  <Field label="Your Expansion Goals" error={errors.goals}>
                    <textarea
                      data-testid={CONTACT.goals}
                      value={form.goals}
                      onChange={onChange("goals")}
                      className="gs-input min-h-[140px] resize-y"
                      placeholder="Which markets are you considering? What does success look like over the next 12 months?"
                    />
                  </Field>
                </div>

                <div className="mt-8">
                  <div className="overline mb-4">Preferred Contact Method</div>
                  <div className="flex flex-wrap gap-3">
                    {["Email", "Phone Call", "Video Call"].map((m) => (
                      <label
                        key={m}
                        className={`cursor-pointer px-5 py-3 text-sm font-medium border transition-colors ${
                          form.method === m
                            ? "border-[#0A192F] bg-[#0A192F] text-white"
                            : "border-gray-300 text-[#1A1A1A] hover:border-[#0A192F]"
                        }`}
                      >
                        <input
                          type="radio"
                          name="method"
                          value={m}
                          data-testid={`${CONTACT.method}-${m.toLowerCase().replace(/\s/g, "-")}`}
                          checked={form.method === m}
                          onChange={onChange("method")}
                          className="sr-only"
                        />
                        {m}
                      </label>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  data-testid={CONTACT.submit}
                  disabled={submitting}
                  className="btn-shine mt-10 inline-flex items-center gap-2 bg-[#0A192F] text-white px-8 py-4 text-sm font-semibold tracking-wide hover:bg-[#112240] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {submitting ? "Sending…" : "Schedule a Consultation"} {!submitting && <ArrowUpRight className="h-4 w-4" />}
                </button>
                {submitError && (
                  <p data-testid="contact-submit-error" className="mt-4 text-sm text-red-700 bg-red-50 border border-red-200 px-4 py-3">
                    {submitError}
                  </p>
                )}
                <p className="mt-4 text-xs text-[#6B7280]">
                  We respect your information. It is used solely to schedule your consultation.
                </p>
              </form>
            ) : (
              <div
                data-testid={CONTACT.success}
                className="border border-[#D4AF37] bg-[#FBF6E5] p-10 md:p-14 reveal"
              >
                <CheckCircle2 className="h-10 w-10 text-[#0A192F]" />
                <div className="overline mt-6 mb-3">Request Received</div>
                <h2 className="font-serif text-3xl md:text-4xl text-[#0A192F] tracking-tight leading-tight">
                  Thank you, {form.name.split(" ")[0] || "there"}.
                </h2>
                <p className="mt-2 text-[#333333] text-[15px]">
                  You can also call us directly on <a href="tel:+447309721673" className="text-[#0A192F] font-semibold underline underline-offset-4">+44 7309 721 673</a>.
                </p>
                <p className="mt-4 text-[#333333] text-[15px] leading-relaxed max-w-xl">
                  Your consultation request has been sent directly to our team at{" "}
                  <strong>globisyncltd@gmail.com</strong>. We&apos;ll respond within two business days.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <a
                    data-testid={CONTACT.calendlyLink}
                    href="https://calendly.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#0A192F] text-white px-6 py-3 text-sm font-semibold tracking-wide hover:bg-[#112240] transition-colors"
                  >
                    <Calendar className="h-4 w-4" /> Book a Time
                  </a>
                  <a
                    data-testid={CONTACT.emailLink}
                    href="mailto:globisyncltd@gmail.com"
                    className="inline-flex items-center justify-center gap-2 border border-[#0A192F] text-[#0A192F] px-6 py-3 text-sm font-semibold tracking-wide hover:bg-[#0A192F] hover:text-white transition-colors"
                  >
                    <Mail className="h-4 w-4" /> Email Us
                  </a>
                  <button
                    type="button"
                    data-testid={CONTACT.resetButton}
                    onClick={reset}
                    className="text-sm text-[#0A192F] underline underline-offset-4 hover:text-[#D4AF37] transition-colors px-2"
                  >
                    Submit another request
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Side info */}
          <aside className="lg:col-span-4 space-y-px bg-gray-200 self-start">
            {[
              {
                icon: Mail,
                label: "Email",
                content: (
                  <div className="flex flex-col gap-1">
                    <a href="mailto:globisyncltd@gmail.com" className="text-[#0A192F] underline underline-offset-4">globisyncltd@gmail.com</a>
                    <a href="mailto:growth@globisync.com" className="text-[#0A192F] underline underline-offset-4">growth@globisync.com</a>
                  </div>
                ),
              },
              {
                icon: Phone,
                label: "Phone",
                content: <a href="tel:+447309721673" className="text-[#0A192F] underline underline-offset-4">+44 7309 721 673</a>,
              },
              {
                icon: MapPin,
                label: "Headquarters",
                content: <span>Birmingham, United Kingdom</span>,
              },
              {
                icon: Globe2,
                label: "Operations",
                content: <span>United Kingdom · India · Asia · Emerging Markets</span>,
              },
              {
                icon: Calendar,
                label: "Response Time",
                content: <span>Within two business days</span>,
              },
            ].map((b) => {
              const Icon = b.icon;
              return (
                <div key={b.label} className="bg-white p-6 md:p-8 flex items-start gap-4">
                  <Icon className="h-5 w-5 text-[#D4AF37] mt-1" />
                  <div>
                    <div className="overline mb-1 text-[10px]">{b.label}</div>
                    <div className="text-[#1A1A1A] text-[15px]">{b.content}</div>
                  </div>
                </div>
              );
            })}
          </aside>
        </div>
      </section>

      <style>{`
        .gs-input {
          width: 100%;
          padding: 0.875rem 1rem;
          border: 1px solid #E5E7EB;
          background: #ffffff;
          font-size: 0.95rem;
          color: #1A1A1A;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .gs-input::placeholder { color: #9CA3AF; }
        .gs-input:focus {
          border-color: #0A192F;
          box-shadow: 0 0 0 3px rgba(10,25,47,0.06);
        }
      `}</style>
    </div>
  );
};

const Field = ({ label, error, children }) => (
  <label className="block">
    <span className="overline block mb-2 text-[10px]">{label}</span>
    {children}
    {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
  </label>
);

export default Contact;
