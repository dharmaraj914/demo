const {
  CONTACT_INFO,
  getContactEmail,
  getCompanyName,
  getCopyrightText,
  formatContactMessage,
  buildMailtoLink,
} = require("../src/contact");

describe("CONTACT_INFO", () => {
  it("has the correct email", () => {
    expect(CONTACT_INFO.email).toBe("contact@technexa.com");
  });

  it("has the correct company name", () => {
    expect(CONTACT_INFO.company).toBe("TechNexa");
  });

  it("has the correct year", () => {
    expect(CONTACT_INFO.year).toBe(2026);
  });
});

describe("getContactEmail", () => {
  it("returns the contact email", () => {
    expect(getContactEmail()).toBe("contact@technexa.com");
  });
});

describe("getCompanyName", () => {
  it("returns the company name", () => {
    expect(getCompanyName()).toBe("TechNexa");
  });
});

describe("getCopyrightText", () => {
  it("returns copyright text with default year", () => {
    expect(getCopyrightText()).toBe(
      "\u00A9 2026 TechNexa. All rights reserved."
    );
  });

  it("accepts a custom year", () => {
    expect(getCopyrightText(2025)).toBe(
      "\u00A9 2025 TechNexa. All rights reserved."
    );
  });

  it("falls back to default year for non-number input", () => {
    expect(getCopyrightText("bad")).toBe(
      "\u00A9 2026 TechNexa. All rights reserved."
    );
    expect(getCopyrightText(null)).toBe(
      "\u00A9 2026 TechNexa. All rights reserved."
    );
  });
});

describe("formatContactMessage", () => {
  it("formats a valid contact message", () => {
    const result = formatContactMessage({
      name: "Alice",
      email: "alice@example.com",
      message: "Hello!",
    });
    expect(result).not.toBeNull();
    expect(result.from).toBe("Alice <alice@example.com>");
    expect(result.to).toBe("contact@technexa.com");
    expect(result.subject).toBe("Contact form submission from Alice");
    expect(result.body).toBe("Hello!");
    expect(result.timestamp).toBeDefined();
  });

  it("returns null when name is missing", () => {
    expect(
      formatContactMessage({
        name: "",
        email: "a@b.com",
        message: "hi",
      })
    ).toBeNull();
  });

  it("returns null when email is missing", () => {
    expect(
      formatContactMessage({
        name: "Alice",
        email: "",
        message: "hi",
      })
    ).toBeNull();
  });

  it("returns null when message is missing", () => {
    expect(
      formatContactMessage({
        name: "Alice",
        email: "a@b.com",
        message: "",
      })
    ).toBeNull();
  });

  it("includes an ISO timestamp", () => {
    const result = formatContactMessage({
      name: "Bob",
      email: "bob@example.com",
      message: "Test",
    });
    expect(result.timestamp).toMatch(
      /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/
    );
  });
});

describe("buildMailtoLink", () => {
  it("builds a mailto link with subject and body", () => {
    const link = buildMailtoLink("Hello", "World");
    expect(link).toBe("mailto:contact@technexa.com?subject=Hello&body=World");
  });

  it("encodes special characters", () => {
    const link = buildMailtoLink("Hi there", "How are you?");
    expect(link).toContain("subject=Hi%20there");
    expect(link).toContain("body=How%20are%20you%3F");
  });

  it("handles empty subject and body", () => {
    const link = buildMailtoLink("", "");
    expect(link).toBe("mailto:contact@technexa.com?subject=&body=");
  });

  it("handles null/undefined inputs", () => {
    const link = buildMailtoLink(null, undefined);
    expect(link).toBe("mailto:contact@technexa.com?subject=&body=");
  });
});
