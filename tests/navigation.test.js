const {
  NAV_LINKS,
  getNavLinks,
  isActiveLink,
  buildBreadcrumb,
  getSectionIdFromHash,
  generateNavHtml,
} = require("../src/navigation");

describe("NAV_LINKS", () => {
  it("contains four navigation entries", () => {
    expect(NAV_LINKS).toHaveLength(4);
  });

  it("has Home, Services, About, Contact labels", () => {
    const labels = NAV_LINKS.map((l) => l.label);
    expect(labels).toEqual(["Home", "Services", "About", "Contact"]);
  });
});

describe("getNavLinks", () => {
  it("returns a copy of the nav links", () => {
    const links = getNavLinks();
    expect(links).toEqual(NAV_LINKS);
    expect(links).not.toBe(NAV_LINKS);
  });

  it("returns objects that are not the same references", () => {
    const links = getNavLinks();
    links[0].label = "Modified";
    expect(NAV_LINKS[0].label).toBe("Home");
  });
});

describe("isActiveLink", () => {
  it("returns true when hash matches href", () => {
    expect(isActiveLink("#services", "#services")).toBe(true);
  });

  it("treats empty hash as '#' (home)", () => {
    expect(isActiveLink("", "#")).toBe(true);
  });

  it("returns false when hash does not match", () => {
    expect(isActiveLink("#about", "#services")).toBe(false);
  });

  it("returns false for non-string inputs", () => {
    expect(isActiveLink(null, "#")).toBe(false);
    expect(isActiveLink("#", null)).toBe(false);
  });
});

describe("buildBreadcrumb", () => {
  it("builds breadcrumb from path segments", () => {
    const result = buildBreadcrumb(["Home", "Services", "Web Design"]);
    expect(result).toEqual([
      { label: "Home", isLast: false },
      { label: "Services", isLast: false },
      { label: "Web Design", isLast: true },
    ]);
  });

  it("returns empty array for non-array input", () => {
    expect(buildBreadcrumb("not array")).toEqual([]);
    expect(buildBreadcrumb(null)).toEqual([]);
  });

  it("filters out empty segments", () => {
    const result = buildBreadcrumb(["Home", "", "About"]);
    expect(result).toHaveLength(2);
    expect(result[1].label).toBe("About");
    expect(result[1].isLast).toBe(true);
  });

  it("trims whitespace from labels", () => {
    const result = buildBreadcrumb(["  Home  "]);
    expect(result[0].label).toBe("Home");
  });

  it("filters out non-string segments", () => {
    const result = buildBreadcrumb([null, 42, "About"]);
    expect(result).toHaveLength(1);
    expect(result[0].label).toBe("About");
  });
});

describe("getSectionIdFromHash", () => {
  it("extracts section id from hash", () => {
    expect(getSectionIdFromHash("#about")).toBe("about");
  });

  it("returns null for empty hash", () => {
    expect(getSectionIdFromHash("#")).toBe(null);
    expect(getSectionIdFromHash("")).toBe(null);
  });

  it("returns null for non-string input", () => {
    expect(getSectionIdFromHash(null)).toBe(null);
    expect(getSectionIdFromHash(123)).toBe(null);
  });

  it("handles hash without # prefix", () => {
    expect(getSectionIdFromHash("services")).toBe("services");
  });
});

describe("generateNavHtml", () => {
  it("generates anchor tags for valid links", () => {
    const html = generateNavHtml([
      { label: "Home", href: "#" },
      { label: "About", href: "#about" },
    ]);
    expect(html).toContain('<a href="#">Home</a>');
    expect(html).toContain('<a href="#about">About</a>');
  });

  it("returns empty string for non-array input", () => {
    expect(generateNavHtml(null)).toBe("");
    expect(generateNavHtml("bad")).toBe("");
  });

  it("filters out invalid link objects", () => {
    const html = generateNavHtml([null, { label: "About", href: "#about" }, {}]);
    expect(html).toBe('<a href="#about">About</a>');
  });
});
