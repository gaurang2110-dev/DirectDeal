import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://directdeal.in";

  const routes = [
    "",
    "/how-it-works",
    "/learn",
    "/faqs",
    "/deal-types",
    "/refund-and-feedback",
    "/earn-with-us",
    "/partner-registration",
    "/contact",
    "/privacy-policy",
    "/terms",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));
}
