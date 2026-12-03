import { useEffect, useRef, useState } from "react";
import { X, Send } from "lucide-react";

// Country code + number, digits only (India example: 919876543210). Set VITE_WHATSAPP_NUMBER in .env
const NUMBER = (import.meta.env.VITE_WHATSAPP_NUMBER || "+918571990545").replace(/\D/g, "");
const DEFAULT_MSG = "Hello AmiSankalp Social Foundation, I would like to know more.";

function WhatsAppIcon({ size = 28 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}


export default function WhatsAppWidget({ show = true, delay = 600 }) {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const ref = useRef(null);

  // Slide in after the loader is done
  useEffect(() => {
    if (!show) { setVisible(false); setOpen(false); return; }
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [show, delay]);

  // Close on Escape or when clicking outside
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onDown = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [open]);

  if (!show) return null;

  const start = (e) => {
    e.preventDefault();
    const msg = text.trim() || DEFAULT_MSG;
    window.open(`https://wa.me/${NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
    setOpen(false);
    setText("");
  };

  return (
    <div
      ref={ref}
      style={{ bottom: "calc(1.25rem + env(safe-area-inset-bottom, 0px))" }}
      className={`fixed right-4 z-40 flex flex-col items-end gap-3 transition-all duration-500 sm:right-6 ${
        visible ? "translate-x-0 opacity-100" : "pointer-events-none translate-x-24 opacity-0"
      }`}
    >
      {open && (
        <div
          role="dialog"
          aria-label="Chat on WhatsApp"
          className="w-[min(20rem,calc(100vw-2rem))] overflow-hidden rounded-2xl bg-white shadow-[0_20px_50px_rgba(6,43,70,0.2)] ring-1 ring-black/5"
        >
          <div className="flex items-center gap-3 bg-[#075E54] px-4 py-3 text-white">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#25D366]">
              <WhatsAppIcon size={22} />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">AmiSankalp Social Foundation</p>
              <p className="text-[11px] text-white/80">Typically replies within a few hours</p>
            </div>
          </div>

          <form onSubmit={start} className="bg-[#efeae2] p-4">
            <p className="max-w-[85%] rounded-xl rounded-tl-none bg-white px-3 py-2 text-sm text-gray-700 shadow-sm">
              Hi 👋 How can we help you? Send us your enquiry and we will reply on WhatsApp.
            </p>

            <label htmlFor="wa-msg" className="sr-only">Your message</label>
            <textarea
              id="wa-msg"
              rows={3}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type your enquiry..."
              className="mt-3 w-full resize-none rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm focus:border-[#25D366] focus:outline-none focus:ring-2 focus:ring-[#25D366]/25"
            />

            <button
              type="submit"
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1ebe5b]"
            >
              <Send size={15} /> Start chat on WhatsApp
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close chat" : "Chat with us on WhatsApp"}
        aria-expanded={open}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_rgba(37,211,102,0.45)] transition hover:scale-105"
      >
        {!open && (
          <span className="absolute inset-0 -z-10 rounded-full bg-[#25D366] opacity-40 motion-safe:animate-ping" />
        )}
        {open ? <X size={26} /> : <WhatsAppIcon />}
      </button>
    </div>
  );
}
