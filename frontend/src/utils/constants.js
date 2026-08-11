export const ASSET_URL = import.meta.env.VITE_ASSET_URL || "http://localhost:5000";

export const APP_NAME = "Knowledge Vault";

export const TEAM = [
  { name: "Hamza Khan", role: "Team Lead" },
  { name: "Muhammad Saad Shakeel", role: "Developer" },
  { name: "Ilham Raza", role: "Developer" },
];

export const DOWNLOAD_LIMITS = {
  free: 5,
  premium: "Unlimited",
};

export const NOTIFICATION_ICONS = {
  info: "ℹ️",
  success: "✅",
  warning: "⚠️",
  book: "📚",
  subscription: "⭐",
};
