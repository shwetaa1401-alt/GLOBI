import { useState } from "react";
import { jsPDF } from "jspdf";
import { Download, FileText, Loader2, X, CheckCircle2 } from "lucide-react";

const CHECKLIST_ITEMS = [
  {
    n: "01",
    q: "Is there genuine, validated demand for your product in the target market?",
    h: "Look beyond TAM. Map search trends, marketplace competition and category penetration.",
  },
  {
    n: "02",
    q: "Have you mapped the full landed cost — including duties, taxes and logistics?",
    h: "Many brands forget VAT, customs duty, marketplace fees and reverse logistics in their pricing.",
  },
  {
    n: "03",
    q: "Do your packaging, labelling and product comply with local regulations?",
    h: "Different markets have different requirements for ingredient lists, safety marks and language.",
  },
  {
    n: "04",
    q: "Which channel(s) are you entering first — marketplace, D2C or retail?",
    h: "Channel sequencing matters. Most successful international launches start narrow, not broad.",
  },
  {
    n: "05",
    q: "What's your fulfilment plan — local warehousing or cross-border shipping?",
    h: "Local fulfilment improves delivery times and reviews, but adds inventory risk. Choose deliberately.",
  },
  {
    n: "06",
    q: "Is your brand story translated — not just your product copy?",
    h: "Tone, references and visual cues must localise. Verbatim translation reads as foreign and weak.",
  },
  {
    n: "07",
    q: "Have you defined the first 90-day operating cadence and KPIs?",
    h: "Without a written cadence, momentum collapses by week six. Set weekly reviews and lead metrics.",
  },
  {
    n: "08",
    q: "Who owns customer service in the local market and time zone?",
    h: "Marketplace metrics fall fast if response times slip. Decide ownership before launch.",
  },
  {
    n: "09",
    q: "Do you have a launch promotional and content plan?",
    h: "Marketplace algorithms reward velocity. A 30-day promotional plan compounds visibility quickly.",
  },
  {
    n: "10",
    q: "Have you set a clear exit / pivot threshold?",
    h: "Decide upfront what success and failure look like — and at what point you escalate, pivot or exit.",
  },
];

const generatePdf = () => {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 56;

  // Cover header
  doc.setFillColor(10, 25, 47); // navy
  doc.rect(0, 0, pageWidth, 140, "F");

  doc.setTextColor(212, 175, 55); // gold
  doc.setFontSize(10);
  doc.setFont("helvetica", "bold");
  doc.text("GLOBISYNC · INTERNATIONAL COMMERCE", margin, 50);

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(24);
  doc.setFont("times", "italic");
  doc.text("International Expansion", margin, 90);
  doc.text("Readiness Checklist", margin, 118);

  // Intro
  doc.setTextColor(51, 51, 51);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  const intro =
    "Ten questions every brand should answer before entering a new market. Used by founders and operators to identify gaps, prioritise markets and move with confidence.";
  const introLines = doc.splitTextToSize(intro, pageWidth - margin * 2);
  doc.text(introLines, margin, 180);

  // Items
  let y = 220;
  CHECKLIST_ITEMS.forEach((item) => {
    if (y > pageHeight - 120) {
      doc.addPage();
      y = margin + 20;
    }

    // Number
    doc.setTextColor(212, 175, 55);
    doc.setFont("times", "bold");
    doc.setFontSize(18);
    doc.text(item.n, margin, y);

    // Question
    doc.setTextColor(10, 25, 47);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    const qLines = doc.splitTextToSize(item.q, pageWidth - margin * 2 - 40);
    doc.text(qLines, margin + 40, y);

    // Hint
    doc.setTextColor(85, 85, 85);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    const hLines = doc.splitTextToSize(item.h, pageWidth - margin * 2 - 40);
    doc.text(hLines, margin + 40, y + qLines.length * 14 + 6);

    // Checkbox square
    doc.setDrawColor(212, 175, 55);
    doc.setLineWidth(1);
    doc.rect(pageWidth - margin - 18, y - 10, 12, 12);

    y += qLines.length * 14 + hLines.length * 12 + 28;
  });

  // Footer on last page
  if (y > pageHeight - 140) {
    doc.addPage();
    y = margin;
  }
  doc.setDrawColor(212, 175, 55);
  doc.line(margin, pageHeight - 90, pageWidth - margin, pageHeight - 90);
  doc.setTextColor(10, 25, 47);
  doc.setFont("times", "italic");
  doc.setFontSize(11);
  doc.text("Ready to move from checklist to execution?", margin, pageHeight - 65);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(85, 85, 85);
  doc.text(
    "Book a strategy consultation at globisync.com  ·  globisyncltd@gmail.com  ·  +44 7309 721 673",
    margin,
    pageHeight - 48
  );

  doc.save("GlobiSync-International-Expansion-Readiness-Checklist.pdf");
};

export const LeadMagnetDialog = ({ open, onClose }) => {
  const [form, setForm] = useState({ name: "", email: "" });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [submitError, setSubmitError] = useState("");

  if (!open) return null;

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Required";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Valid email required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setSubmitError("");

    const data = new FormData();
    data.append("access_key", process.env.REACT_APP_WEB3FORMS_KEY || "");
    data.append("subject", `Checklist Download — ${form.name}`);
    data.append("from_name", "GlobiSync Lead Magnet");
    data.append("name", form.name);
    data.append("email", form.email);
    data.append("source", "International Expansion Readiness Checklist");
    data.append("botcheck", "");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const result = await res.json();
      if (!result.success) throw new Error(result.message || "Submission failed");
      generatePdf();
      setDone(true);
    } catch (err) {
      // Still deliver the checklist even if lead capture fails
      generatePdf();
      setSubmitError("Your download has started. We couldn't log your details — please email us if you'd like a follow-up.");
      setDone(true);
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => {
    setForm({ name: "", email: "" });
    setErrors({});
    setDone(false);
    setSubmitError("");
    setSubmitting(false);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      data-testid="lead-magnet-dialog"
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
    >
      <div className="absolute inset-0 bg-[#0A192F]/70 backdrop-blur-sm" onClick={handleClose} />
      <div className="relative bg-white max-w-lg w-full p-8 md:p-12 border border-[#0A192F]/10 shadow-2xl">
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-[#6B7280] hover:text-[#0A192F]"
          aria-label="Close"
          data-testid="lead-magnet-close"
        >
          <X className="h-5 w-5" />
        </button>

        {!done ? (
          <>
            <FileText className="h-10 w-10 text-[#D4AF37]" />
            <div className="overline mt-6 mb-3">Free Download</div>
            <h3 className="font-serif text-2xl md:text-3xl text-[#0A192F] tracking-tight leading-tight">
              Get the Readiness Checklist
            </h3>
            <p className="mt-3 text-[#333333] text-sm leading-relaxed">
              Enter your details and we&apos;ll deliver the PDF instantly. We respect your inbox — no spam.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <label className="block">
                <span className="overline block mb-2 text-[10px]">Name</span>
                <input
                  data-testid="lead-magnet-name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="gs-input w-full px-4 py-3 border border-gray-300 focus:border-[#0A192F] focus:outline-none focus:ring-2 focus:ring-[#0A192F]/10 text-[#1A1A1A] text-sm"
                  placeholder="Full name"
                />
                {errors.name && <span className="mt-1 block text-xs text-red-600">{errors.name}</span>}
              </label>
              <label className="block">
                <span className="overline block mb-2 text-[10px]">Email</span>
                <input
                  data-testid="lead-magnet-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="gs-input w-full px-4 py-3 border border-gray-300 focus:border-[#0A192F] focus:outline-none focus:ring-2 focus:ring-[#0A192F]/10 text-[#1A1A1A] text-sm"
                  placeholder="you@company.com"
                />
                {errors.email && <span className="mt-1 block text-xs text-red-600">{errors.email}</span>}
              </label>

              <button
                type="submit"
                data-testid="lead-magnet-submit"
                disabled={submitting}
                className="btn-shine w-full inline-flex items-center justify-center gap-2 bg-[#0A192F] text-white px-6 py-4 text-sm font-semibold tracking-wide hover:bg-[#112240] transition-colors disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Preparing your download…
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4" /> Download Free Checklist
                  </>
                )}
              </button>
            </form>
          </>
        ) : (
          <div data-testid="lead-magnet-success">
            <CheckCircle2 className="h-10 w-10 text-[#0A192F]" />
            <div className="overline mt-6 mb-3 !text-[#D4AF37]">Download Started</div>
            <h3 className="font-serif text-2xl md:text-3xl text-[#0A192F] tracking-tight leading-tight">
              Thank you, {form.name.split(" ")[0]}.
            </h3>
            <p className="mt-3 text-[#333333] text-sm leading-relaxed">
              Your checklist is downloading now. If it didn&apos;t start automatically,{" "}
              <button onClick={generatePdf} className="text-[#0A192F] underline underline-offset-4 font-semibold">
                click here to retry
              </button>
              .
            </p>
            {submitError && <p className="mt-3 text-xs text-[#6B7280]">{submitError}</p>}
            <button
              onClick={handleClose}
              className="mt-8 inline-flex items-center gap-2 bg-[#0A192F] text-white px-6 py-3 text-sm font-semibold tracking-wide hover:bg-[#112240] transition-colors"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default LeadMagnetDialog;
