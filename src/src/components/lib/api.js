// Vite: VITE_API_URL   |   Create React App: change to process.env.REACT_APP_API_URL
export const API_CAMPAIGN = (import.meta.env.VITE_API_CAMPAIGN_URL || "http://localhost:5000").replace(/\/+$/, "");

// Cloudinary URLs get on-the-fly resizing + best format (webp/avif) + auto quality
export const imgUrl = (p, width = 800) => {
  if (!p) return "";
  if (!/^https?:/.test(p)) return `${API_CAMPAIGN}${p}`;
  return p.includes("res.cloudinary.com") ? p.replace("/upload/", `/upload/f_auto,q_auto,w_${width}/`) : p;
};
export const rupees = (n) => "₹" + Number(n || 0).toLocaleString("en-IN");

export function loadRazorpay() {
  return new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.body.appendChild(s);
  });
}