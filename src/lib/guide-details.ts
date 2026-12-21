export const guideDetails: Record<string, {
  service: string;
  sources: { title: string; url: string }[];
}> = {
  "shiraz-website-project-brief": { service: "web-development", sources: [] },
  "search-console-service-queries": { service: "seo", sources: [{ title: "Google Search Console — Performance report", url: "https://support.google.com/webmasters/answer/7576553" }] },
  "responsive-website-development": {
    service: "web-development",
    sources: [
      { title: "MDN — Responsive web design", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design" },
      { title: "W3C WAI — Developing for Web Accessibility", url: "https://www.w3.org/WAI/tips/developing/" }
    ]
  },
  "custom-web-application-guide": {
    service: "app-development",
    sources: [
      { title: "MDN — Overview of HTTP", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview" },
      { title: "OWASP — Authorization Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html" }
    ]
  },
  "ai-automation-integration-guide": {
    service: "ai-automation",
    sources: [
      { title: "NIST — Generative AI Profile", url: "https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence" },
      { title: "OWASP — Input Validation Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html" }
    ]
  },
  "accessible-ui-ux-design": {
    service: "ux-ui-design",
    sources: [
      { title: "W3C WAI — Forms Design", url: "https://www.w3.org/WAI/curricula/designer-modules/forms-design/" },
      { title: "W3C WAI — Developing for Web Accessibility", url: "https://www.w3.org/WAI/tips/developing/" }
    ]
  },
  "technical-seo-and-geo-guide": {
    service: "seo",
    sources: [
      { title: "Google Search Central — SEO Starter Guide", url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide" },
      { title: "Google Search Central — Generative AI features", url: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" }
    ]
  },
  "website-security-checklist": {
    service: "web-security",
    sources: [
      { title: "OWASP — Secure Application Development", url: "https://cheatsheetseries.owasp.org/cheatsheets/Secure_Application_Development_Cheat_Sheet.html" },
      { title: "OWASP — Input Validation", url: "https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html" },
      { title: "OWASP — Authorization", url: "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html" }
    ]
  },
  "website-performance-core-web-vitals": {
    service: "performance",
    sources: [
      { title: "web.dev — Core Web Vitals", url: "https://web.dev/articles/vitals" }
    ]
  },
  "ecommerce-store-development": {
    service: "ecommerce-development",
    sources: [
      { title: "Google Search Central — E-commerce best practices", url: "https://developers.google.com/search/docs/specialty/ecommerce/" },
      { title: "Google Search Central — E-commerce navigation", url: "https://developers.google.com/search/docs/specialty/ecommerce/help-google-understand-your-ecommerce-site-structure" }
    ]
  }
};
