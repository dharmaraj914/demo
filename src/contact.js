/**
 * Contact utilities for the TechNexa website.
 */

const CONTACT_INFO = {
  email: "contact@technexa.com",
  company: "TechNexa",
  year: 2026,
};

function getContactEmail() {
  return CONTACT_INFO.email;
}

function getCompanyName() {
  return CONTACT_INFO.company;
}

function getCopyrightText(year) {
  const y = typeof year === "number" ? year : CONTACT_INFO.year;
  return `\u00A9 ${y} ${CONTACT_INFO.company}. All rights reserved.`;
}

function formatContactMessage({ name, email, message }) {
  if (!name || !email || !message) return null;
  return {
    from: `${name} <${email}>`,
    to: CONTACT_INFO.email,
    subject: `Contact form submission from ${name}`,
    body: message,
    timestamp: new Date().toISOString(),
  };
}

function buildMailtoLink(subject, body) {
  const s = encodeURIComponent(subject || "");
  const b = encodeURIComponent(body || "");
  return `mailto:${CONTACT_INFO.email}?subject=${s}&body=${b}`;
}

module.exports = {
  CONTACT_INFO,
  getContactEmail,
  getCompanyName,
  getCopyrightText,
  formatContactMessage,
  buildMailtoLink,
};
