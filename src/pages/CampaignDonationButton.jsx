import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  Heart,
  HeartHandshake,
  CheckCircle2,
  Loader2,
  X,
  Download,
} from "lucide-react";
import { API_CAMPAIGN, loadRazorpay, rupees } from "../components/lib/api";

const PRESETS = [500, 1000, 2500, 5000];

const DEFAULT_BTN =
  "flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-brand-orange to-brand-orange-light text-sm font-semibold text-white shadow-[0_8px_20px_rgba(245,130,32,0.2)] transition hover:-translate-y-0.5";

export default function CampaignDonateButton({
  campaign,
  onDonated,
  className,
  label = "Donate to this campaign",
}) {
  const [open, setOpen] = useState(false);
  const [amount, setAmount] = useState(1000);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [paidId, setPaidId] = useState(null);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    if (!open) return;

    const onKey = (e) => {
      if (e.key === "Escape" && !busy) setOpen(false);
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, busy]);

  if (campaign.status !== "active") return null;

  const close = () => {
    if (!busy) {
      setOpen(false);
      setMessage(null);
    }
  };

  // =========================================
  // DOWNLOAD DONATION CERTIFICATE
  // =========================================
  const downloadCertificate = async () => {
    if (!paidId) return;

    setDownloading(true);

    try {
      const res = await fetch(
        `${API_CAMPAIGN}/api/certificates/${paidId}`
      );

      if (!res.ok) {
        throw new Error("Could not create your certificate. Please try again.");
      }

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = `Amisankalp-Certificate-${paidId}.pdf`;

      document.body.appendChild(a);
      a.click();
      a.remove();

      URL.revokeObjectURL(url);
    } catch (err) {
      setMessage({
        type: "error",
        text: err.message,
      });
    } finally {
      setDownloading(false);
    }
  };

  // =========================================
  // PAYMENT
  // =========================================
  const pay = async (e) => {
    e.preventDefault();
    setMessage(null);

    if (!(Number(amount) >= 1)) {
      return setMessage({
        type: "error",
        text: "Enter a valid amount.",
      });
    }

    setBusy(true);

    try {
      if (!(await loadRazorpay())) {
        throw new Error("Could not load the payment window. Check your connection.");
      }

      const res = await fetch(
        `${API_CAMPAIGN}/api/campaign-payments/create-order`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            campaignId: campaign._id,
            amount: Number(amount),
            name,
            email,
          }),
        }
      );

      const order = await res.json();

      if (!res.ok) {
        throw new Error(order.error || "Could not start payment.");
      }

      const rzp = new window.Razorpay({
        key: order.keyId,
        order_id: order.orderId,
        amount: order.amount,
        currency: order.currency,
        name: "AmiSankalp Social Foundation",
        description: campaign.name,
        prefill: { name, email },
        theme: { color: "#0f766e" },

        handler: async (r) => {
          try {
            const v = await fetch(
              `${API_CAMPAIGN}/api/campaign-payments/verify`,
              {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(r),
              }
            );

            const data = await v.json();

            if (!v.ok) {
              throw new Error(data.error || "Payment verification failed.");
            }

            onDonated?.(data.campaign);

            // Save payment ID for certificate download
            setPaidId(r.razorpay_payment_id);

            setMessage({
              type: "success",
              text: "Payment successful. Thank you for your support!",
            });
          } catch {
            setMessage({
              type: "error",
              text: `We received your payment but could not confirm it yet. It will be added shortly. Payment ID: ${r.razorpay_payment_id}`,
            });
          }

          setBusy(false);
        },

        modal: {
          ondismiss: () => setBusy(false),
        },
      });

      rzp.on("payment.failed", (f) => {
        setMessage({
          type: "error",
          text: `Payment failed: ${f.error.description}`,
        });
        setBusy(false);
      });

      rzp.open();
    } catch (err) {
      setMessage({
        type: "error",
        text: err.message,
      });
      setBusy(false);
    }
  };

  const field =
    "w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm focus:border-brand-teal focus:outline-none focus:ring-2 focus:ring-brand-teal/20";

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={className || DEFAULT_BTN}
      >
        <Heart size={14} />
        {label}
      </button>

      {/* Popup */}
      {open &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-4"
            onMouseDown={(e) =>
              e.target === e.currentTarget && close()
            }
          >
            <form
              onSubmit={pay}
              role="dialog"
              aria-modal="true"
              aria-label={`Donate to ${campaign.name}`}
              className="max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-4 shadow-2xl sm:p-6"
            >
              {/* Header */}
              <div className="mb-4 flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs text-gray-500">
                    You are donating to
                  </p>

                  <h3 className="text-lg font-bold text-brand-navy">
                    {campaign.name}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={close}
                  aria-label="Close"
                  className="rounded-full p-1 text-gray-500 hover:bg-gray-100"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Preset Amounts */}
              <div className="grid grid-cols-4 gap-2">
                {PRESETS.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setAmount(p)}
                    className={`rounded-lg border py-2 text-sm font-semibold transition ${
                      Number(amount) === p
                        ? "border-brand-teal bg-teal-50 text-brand-teal"
                        : "border-gray-200 text-gray-700 hover:border-brand-teal"
                    }`}
                  >
                    ₹{p.toLocaleString("en-IN")}
                  </button>
                ))}
              </div>

              {/* Custom Amount */}
              <div className="relative mt-2">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                  ₹
                </span>

                <input
                  type="number"
                  min="1"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  aria-label="Custom amount in rupees"
                  className={`${field} pl-7`}
                />
              </div>

              {/* Donor Details */}
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor={`n-${campaign._id}`}
                    className="mb-1 block text-sm font-medium text-brand-navy"
                  >
                    Your name
                  </label>

                  <input
                    id={`n-${campaign._id}`}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="name"
                    className={field}
                  />
                </div>

                <div>
                  <label
                    htmlFor={`e-${campaign._id}`}
                    className="mb-1 block text-sm font-medium text-brand-navy"
                  >
                    Email
                  </label>

                  <input
                    id={`e-${campaign._id}`}
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    className={field}
                  />
                </div>
              </div>

              {/* Donate */}
              {!paidId && (
                <button
                  type="submit"
                  disabled={busy}
                  className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-brand-orange to-brand-orange-light text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {busy ? (
                    <Loader2 size={18} className="animate-spin" />
                  ) : (
                    <HeartHandshake size={18} />
                  )}

                  {busy ? "Processing..." : `Donate ${rupees(amount)}`}
                </button>
              )}

              {/* Message */}
              <div aria-live="polite" className="mt-3">
                {message && (
                  <div
                    className={`rounded-lg p-3 text-sm ${
                      message.type === "success"
                        ? "bg-green-50 text-green-800"
                        : "bg-red-50 text-red-700"
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      {message.type === "success" && (
                        <CheckCircle2 size={18} className="shrink-0" />
                      )}

                      <span>{message.text}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Compact Certificate Button */}
              {paidId && message?.type === "success" && (
                <button
                  type="button"
                  onClick={downloadCertificate}
                  disabled={downloading}
                  className="mt-3 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-lg border border-brand-navy/10 bg-brand-navy px-3 py-2 text-sm font-medium text-white transition hover:bg-brand-teal disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {downloading ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <Download size={16} />
                  )}

                  {downloading
                    ? "Preparing certificate..."
                    : "Download Certificate"}
                </button>
              )}
            </form>
          </div>,
          document.body
        )}
    </>
  );
}