/**
 * Service data and utilities for the TechNexa website.
 */

const SERVICES = [
  {
    id: "web-design",
    title: "Web Design",
    description: "Modern UI/UX designs.",
    icon: "🎨",
  },
  {
    id: "development",
    title: "Development",
    description: "Fast and secure coding.",
    icon: "💻",
  },
  {
    id: "seo",
    title: "SEO",
    description: "Boost your rankings.",
    icon: "📈",
  },
];

function getAllServices() {
  return SERVICES.map((service) => ({ ...service }));
}

function getServiceById(id) {
  if (typeof id !== "string") return null;
  return SERVICES.find((s) => s.id === id) || null;
}

function searchServices(query) {
  if (typeof query !== "string" || query.trim().length === 0) return [];
  const lowerQuery = query.toLowerCase();
  return SERVICES.filter(
    (s) =>
      s.title.toLowerCase().includes(lowerQuery) ||
      s.description.toLowerCase().includes(lowerQuery)
  );
}

function generateServiceCardHtml(service) {
  if (!service || typeof service.title !== "string") return "";
  return `<div class="card"><h3>${service.title}</h3><p>${service.description}</p></div>`;
}

function generateAllServiceCardsHtml() {
  return SERVICES.map(generateServiceCardHtml).join("\n");
}

function getServiceCount() {
  return SERVICES.length;
}

module.exports = {
  SERVICES,
  getAllServices,
  getServiceById,
  searchServices,
  generateServiceCardHtml,
  generateAllServiceCardsHtml,
  getServiceCount,
};
