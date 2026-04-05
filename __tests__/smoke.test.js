const { services } = require("../data/services");
const { destinations } = require("../data/destinations");
const { travelBasics } = require("../data/travelBasics");
const { visaAssistance } = require("../data/visaAssistance");
const { subscriptionTiers } = require("../data/subscriptionTiers");
const { faqItems } = require("../data/faqItems");

describe("Smoke Tests", () => {
  test("Mock data is loaded correctly", () => {
    expect(Array.isArray(services)).toBe(true);
    expect(services.length).toBeGreaterThan(0);
    expect(services[0]).toHaveProperty("name");
    expect(services[0]).toHaveProperty("description");

    expect(Array.isArray(destinations)).toBe(true);
    expect(destinations.length).toBeGreaterThan(0);
    expect(destinations[0]).toHaveProperty("name");
    expect(destinations[0]).toHaveProperty("description");
    expect(destinations[0]).toHaveProperty("image");

    expect(Array.isArray(travelBasics)).toBe(true);
    expect(travelBasics.length).toBeGreaterThan(0);
    expect(travelBasics[0]).toHaveProperty("topic");
    expect(travelBasics[0]).toHaveProperty("content");

    expect(Array.isArray(visaAssistance)).toBe(true);
    expect(visaAssistance.length).toBeGreaterThan(0);
    expect(visaAssistance[0]).toHaveProperty("type");
    expect(visaAssistance[0]).toHaveProperty("description");

    expect(Array.isArray(subscriptionTiers)).toBe(true);
    expect(subscriptionTiers.length).toBe(3);
    expect(subscriptionTiers[0]).toHaveProperty("name");
    expect(subscriptionTiers[0]).toHaveProperty("price");
    expect(subscriptionTiers[0]).toHaveProperty("features");

    expect(Array.isArray(faqItems)).toBe(true);
    expect(faqItems.length).toBeGreaterThan(0);
    expect(faqItems[0]).toHaveProperty("question");
    expect(faqItems[0]).toHaveProperty("answer");
  });
});
