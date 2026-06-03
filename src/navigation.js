/**
 * Navigation utilities for the TechNexa website.
 */

const NAV_LINKS = [
  { label: "Home", href: "#" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

function getNavLinks() {
  return NAV_LINKS.map((link) => ({ ...link }));
}

function isActiveLink(currentHash, linkHref) {
  if (typeof currentHash !== "string" || typeof linkHref !== "string") {
    return false;
  }
  const normalizedHash = currentHash === "" ? "#" : currentHash;
  return normalizedHash === linkHref;
}

function buildBreadcrumb(path) {
  if (!Array.isArray(path)) return [];
  return path
    .filter((segment) => typeof segment === "string" && segment.trim().length > 0)
    .map((segment, index, arr) => ({
      label: segment.trim(),
      isLast: index === arr.length - 1,
    }));
}

function getSectionIdFromHash(hash) {
  if (typeof hash !== "string") return null;
  const cleaned = hash.replace(/^#/, "").trim();
  return cleaned.length > 0 ? cleaned : null;
}

function generateNavHtml(links) {
  if (!Array.isArray(links)) return "";
  return links
    .filter((link) => link && typeof link.label === "string" && typeof link.href === "string")
    .map((link) => `<a href="${link.href}">${link.label}</a>`)
    .join("\n");
}

module.exports = {
  NAV_LINKS,
  getNavLinks,
  isActiveLink,
  buildBreadcrumb,
  getSectionIdFromHash,
  generateNavHtml,
};
