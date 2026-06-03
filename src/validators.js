/**
 * Validation utilities for the TechNexa website.
 */

function isValidEmail(email) {
  if (typeof email !== "string") return false;
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email.trim());
}

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function isValidContactForm({ name, email, message }) {
  const errors = [];
  if (!isNonEmptyString(name)) {
    errors.push("Name is required.");
  }
  if (!isValidEmail(email)) {
    errors.push("A valid email is required.");
  }
  if (!isNonEmptyString(message)) {
    errors.push("Message is required.");
  }
  return { valid: errors.length === 0, errors };
}

function sanitizeInput(input) {
  if (typeof input !== "string") return "";
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;");
}

function isValidUrl(url) {
  if (typeof url !== "string") return false;
  try {
    const parsed = new URL(url);
    return ["http:", "https:"].includes(parsed.protocol);
  } catch {
    return false;
  }
}

module.exports = {
  isValidEmail,
  isNonEmptyString,
  isValidContactForm,
  sanitizeInput,
  isValidUrl,
};
