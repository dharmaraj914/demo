const {
  SERVICES,
  getAllServices,
  getServiceById,
  searchServices,
  generateServiceCardHtml,
  generateAllServiceCardsHtml,
  getServiceCount,
} = require("../src/services");

describe("SERVICES", () => {
  it("contains three services", () => {
    expect(SERVICES).toHaveLength(3);
  });

  it("each service has required fields", () => {
    SERVICES.forEach((service) => {
      expect(service).toHaveProperty("id");
      expect(service).toHaveProperty("title");
      expect(service).toHaveProperty("description");
      expect(service).toHaveProperty("icon");
    });
  });
});

describe("getAllServices", () => {
  it("returns a copy of all services", () => {
    const services = getAllServices();
    expect(services).toEqual(SERVICES);
    expect(services).not.toBe(SERVICES);
  });

  it("mutations to returned array do not affect original", () => {
    const services = getAllServices();
    services[0].title = "Changed";
    expect(SERVICES[0].title).toBe("Web Design");
  });
});

describe("getServiceById", () => {
  it("returns the correct service for a valid id", () => {
    const service = getServiceById("web-design");
    expect(service).not.toBeNull();
    expect(service.title).toBe("Web Design");
  });

  it("returns null for an unknown id", () => {
    expect(getServiceById("unknown")).toBeNull();
  });

  it("returns null for non-string input", () => {
    expect(getServiceById(null)).toBeNull();
    expect(getServiceById(123)).toBeNull();
  });

  it("finds development service", () => {
    const service = getServiceById("development");
    expect(service.title).toBe("Development");
  });

  it("finds seo service", () => {
    const service = getServiceById("seo");
    expect(service.description).toBe("Boost your rankings.");
  });
});

describe("searchServices", () => {
  it("finds services matching title", () => {
    const results = searchServices("design");
    expect(results).toHaveLength(1);
    expect(results[0].title).toBe("Web Design");
  });

  it("finds services matching description", () => {
    const results = searchServices("secure");
    expect(results).toHaveLength(1);
    expect(results[0].id).toBe("development");
  });

  it("is case-insensitive", () => {
    const results = searchServices("SEO");
    expect(results).toHaveLength(1);
  });

  it("returns empty array for no matches", () => {
    expect(searchServices("nonexistent")).toEqual([]);
  });

  it("returns empty array for empty query", () => {
    expect(searchServices("")).toEqual([]);
    expect(searchServices("   ")).toEqual([]);
  });

  it("returns empty array for non-string query", () => {
    expect(searchServices(null)).toEqual([]);
    expect(searchServices(42)).toEqual([]);
  });

  it("can match multiple services", () => {
    const results = searchServices(".");
    expect(results.length).toBeGreaterThanOrEqual(2);
  });
});

describe("generateServiceCardHtml", () => {
  it("generates a card div with title and description", () => {
    const html = generateServiceCardHtml({
      title: "Web Design",
      description: "Modern UI/UX designs.",
    });
    expect(html).toBe(
      '<div class="card"><h3>Web Design</h3><p>Modern UI/UX designs.</p></div>'
    );
  });

  it("returns empty string for null input", () => {
    expect(generateServiceCardHtml(null)).toBe("");
  });

  it("returns empty string for missing title", () => {
    expect(generateServiceCardHtml({ description: "desc" })).toBe("");
  });
});

describe("generateAllServiceCardsHtml", () => {
  it("generates HTML for all services", () => {
    const html = generateAllServiceCardsHtml();
    expect(html).toContain("Web Design");
    expect(html).toContain("Development");
    expect(html).toContain("SEO");
  });

  it("contains card class for each service", () => {
    const html = generateAllServiceCardsHtml();
    const matches = html.match(/class="card"/g);
    expect(matches).toHaveLength(3);
  });
});

describe("getServiceCount", () => {
  it("returns the number of services", () => {
    expect(getServiceCount()).toBe(3);
  });
});
