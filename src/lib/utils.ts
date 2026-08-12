export function formatPrice(value: string | number | null): string {
  const num = Number(value || 0);
  if (isNaN(num)) return "Rs. 0";
  return "Rs. " + num.toLocaleString("en-PK");
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

// Escape HTML to prevent XSS when rendering user/admin strings.
export function e(input: string | null | undefined): string {
  if (!input) return "";
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export function makeWhatsappLink(number: string, message: string): string {
  const clean = number.replace(/[^0-9]/g, "");
  return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;
}

export function makeWhatsappNumber(number: string): string {
  return number.replace(/[^0-9]/g, "");
}

export function propertyWhatsappMessage(name: string, price: string, location: string): string {
  return (
    `Hello Salman Builders,\n\nI am interested in this property.\n\n` +
    `Property:\n${name}\n\n` +
    `Price:\n${price}\n\n` +
    `Location:\n${location}\n\n` +
    `Please provide complete details.`
  );
}

export function formatDate(input: Date | string | null | undefined): string {
  if (!input) return "";
  const d = new Date(input);
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function timeAgo(input: Date | string | null | undefined): string {
  if (!input) return "";
  const d = new Date(input).getTime();
  const seconds = Math.floor((Date.now() - d) / 1000);
  const intervals: [number, string][] = [
    [31536000, "year"],
    [2592000, "month"],
    [86400, "day"],
    [3600, "hour"],
    [60, "minute"],
  ];
  for (const [secs, label] of intervals) {
    const val = Math.floor(seconds / secs);
    if (val >= 1) return `${val} ${label}${val > 1 ? "s" : ""} ago`;
  }
  return "just now";
}
