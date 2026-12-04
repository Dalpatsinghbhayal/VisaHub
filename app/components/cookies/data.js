/* =====================================================
   COOKIE PREFERENCES — page text and categories.
   `key` matches the preference names in app/cookies/consent.js
   ===================================================== */

export const categories = [
  {
    key: "necessary",
    title: "Strictly Necessary Cookies",
    summaryLabel: "Necessary Cookies",
    text: "These cookies are required for essential website functions, security and basic navigation.",
    note: "These cookies are essential for core site operation and cannot be switched off.",
    alwaysActive: true,
    tags: [],
    details: [
      { name: "vh_session", purpose: "Keeps you signed in securely", duration: "Browser session (30 days with \"Remember me\")" },
      { name: "vh_cookie_prefs", purpose: "Remembers the choices on this page", duration: "12 months" },
    ],
  },
  {
    key: "functional",
    title: "Functional Cookies",
    summaryLabel: "Functional Cookies",
    text: "These cookies help remember preferences and improve your browsing experience.",
    tags: [
      { icon: "globe", label: "Remembering language preferences" },
      { icon: "sliders", label: "Saving selected website settings" },
      { icon: "sparkle", label: "Supporting enhanced website functionality" },
    ],
  },
  {
    key: "analytics",
    title: "Analytics Cookies",
    summaryLabel: "Analytics Cookies",
    text: "These cookies help us understand how visitors use the website so we can improve its performance and usability.",
    tags: [
      { icon: "signal", label: "Website usage statistics" },
      { icon: "eye", label: "Page interaction measurements" },
      { icon: "bolt", label: "Performance analysis" },
    ],
  },
  {
    key: "marketing",
    title: "Marketing Cookies",
    summaryLabel: "Marketing Cookies",
    text: "These cookies may be used to measure marketing activity or support relevant promotional experiences.",
    tags: [
      { icon: "send", label: "Advertising measurement" },
      { icon: "trend", label: "Campaign performance tracking" },
      { icon: "bookmark", label: "Relevant promotional activity" },
    ],
  },
];

// Shown in "View Details" for optional categories (honest: nothing is set yet)
export const optionalDetail =
  "The Visa Hub does not currently set any cookies in this category. If we add them in the future, they will only load after you switch this category on.";

// "How Cookies Help Us Improve Your Experience"
export const purposes = [
  { icon: "globe", title: "Website Functionality", text: "Cookies may support essential website operations and navigation." },
  { icon: "bookmark", title: "Remembering Preferences", text: "Optional cookies may help remember selected website settings." },
  { icon: "trend", title: "Understanding Website Usage", text: "Analytics cookies may help identify how visitors interact with the website." },
  { icon: "sparkle", title: "Improving Website Experience", text: "Cookie information may help support improvements to website performance and usability." },
];

export const practiceLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Security & Compliance", href: "/security" },
];
