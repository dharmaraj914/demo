const {
  isValidEmail,
  isNonEmptyString,
  isValidContactForm,
  sanitizeInput,
  isValidUrl,
} = require("../src/validators");

describe("isValidEmail", () => {
  it("accepts a standard email", () => {
    expect(isValidEmail("user@example.com")).toBe(true);
  });

  it("accepts email with subdomain", () => {
    expect(isValidEmail("user@mail.example.com")).toBe(true);
  });

  it("accepts email with plus addressing", () => {
    expect(isValidEmail("user+tag@example.com")).toBe(true);
  });

  it("trims whitespace before validating", () => {
    expect(isValidEmail("  user@example.com  ")).toBe(true);
  });

  it("rejects missing @ sign", () => {
    expect(isValidEmail("userexample.com")).toBe(false);
  });

  it("rejects missing domain", () => {
    expect(isValidEmail("user@")).toBe(false);
  });

  it("rejects missing local part", () => {
    expect(isValidEmail("@example.com")).toBe(false);
  });

  it("rejects empty string", () => {
    expect(isValidEmail("")).toBe(false);
  });

  it("rejects non-string input", () => {
    expect(isValidEmail(null)).toBe(false);
    expect(isValidEmail(undefined)).toBe(false);
    expect(isValidEmail(123)).toBe(false);
    expect(isValidEmail({})).toBe(false);
  });

  it("rejects email with spaces in the middle", () => {
    expect(isValidEmail("user @example.com")).toBe(false);
  });
});

describe("isNonEmptyString", () => {
  it("returns true for a normal string", () => {
    expect(isNonEmptyString("hello")).toBe(true);
  });

  it("returns false for empty string", () => {
    expect(isNonEmptyString("")).toBe(false);
  });

  it("returns false for whitespace-only string", () => {
    expect(isNonEmptyString("   ")).toBe(false);
  });

  it("returns false for non-string types", () => {
    expect(isNonEmptyString(null)).toBe(false);
    expect(isNonEmptyString(undefined)).toBe(false);
    expect(isNonEmptyString(42)).toBe(false);
    expect(isNonEmptyString([])).toBe(false);
  });
});

describe("isValidContactForm", () => {
  it("returns valid for a complete form", () => {
    const result = isValidContactForm({
      name: "Alice",
      email: "alice@example.com",
      message: "Hello!",
    });
    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  it("returns errors for missing name", () => {
    const result = isValidContactForm({
      name: "",
      email: "alice@example.com",
      message: "Hello!",
    });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain("Name is required.");
  });

  it("returns errors for invalid email", () => {
    const result = isValidContactForm({
      name: "Alice",
      email: "bad-email",
      message: "Hello!",
    });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain("A valid email is required.");
  });

  it("returns errors for missing message", () => {
    const result = isValidContactForm({
      name: "Alice",
      email: "alice@example.com",
      message: "",
    });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain("Message is required.");
  });

  it("returns multiple errors when all fields are invalid", () => {
    const result = isValidContactForm({
      name: "",
      email: "",
      message: "",
    });
    expect(result.valid).toBe(false);
    expect(result.errors).toHaveLength(3);
  });
});

describe("sanitizeInput", () => {
  it("escapes HTML entities", () => {
    expect(sanitizeInput("<script>alert('xss')</script>")).toBe(
      "&lt;script&gt;alert(&#x27;xss&#x27;)&lt;/script&gt;"
    );
  });

  it("escapes ampersands", () => {
    expect(sanitizeInput("a & b")).toBe("a &amp; b");
  });

  it("escapes double quotes", () => {
    expect(sanitizeInput('say "hello"')).toBe("say &quot;hello&quot;");
  });

  it("returns empty string for non-string input", () => {
    expect(sanitizeInput(null)).toBe("");
    expect(sanitizeInput(undefined)).toBe("");
    expect(sanitizeInput(123)).toBe("");
  });

  it("leaves plain text unchanged", () => {
    expect(sanitizeInput("hello world")).toBe("hello world");
  });
});

describe("isValidUrl", () => {
  it("accepts http URLs", () => {
    expect(isValidUrl("http://example.com")).toBe(true);
  });

  it("accepts https URLs", () => {
    expect(isValidUrl("https://example.com/page?q=1")).toBe(true);
  });

  it("rejects ftp URLs", () => {
    expect(isValidUrl("ftp://example.com")).toBe(false);
  });

  it("rejects plain strings", () => {
    expect(isValidUrl("not a url")).toBe(false);
  });

  it("rejects non-string input", () => {
    expect(isValidUrl(null)).toBe(false);
    expect(isValidUrl(42)).toBe(false);
  });

  it("rejects empty string", () => {
    expect(isValidUrl("")).toBe(false);
  });
});
