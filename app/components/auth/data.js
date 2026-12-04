/* =====================================================
   AUTH PAGES — content (login, and later register etc.)
   ===================================================== */

// Left panel feature cards
export const features = [
  {
    icon: "file",
    color: "blue",
    title: "Easy Application Management",
    text: "Track dossiers, biometric validation, and consular uploads in real-time.",
  },
  {
    icon: "users",
    color: "gold",
    title: "Personalised Visa Assistance",
    text: "Direct liaison with accredited immigration legal advisors in 70+ destinations.",
  },
  {
    icon: "bolt",
    color: "green",
    title: "Real-Time Application Updates",
    text: "Instant SMS and encrypted dispatch for diplomatic embassy interview alerts.",
  },
];

export const trustBadges = ["256-Bit TLS 1.3", "ISO/IEC 27001", "Consular Standards"];

export const recoveryFeatures = [
  {
    icon: "shield",
    color: "blue",
    title: "Anti-Tamper Recovery Tokens",
    text: "Single-use SHA-256 hashed links with automatic 15-minute expiration.",
  },
  {
    icon: "lock",
    color: "gold",
    title: "Zero Account Enumeration",
    text: "Privacy-preserving recovery notices protect your consular identity.",
  },
  {
    icon: "clock",
    color: "green",
    title: "Instant Dispatch Verification",
    text: "Immediate email or SMS verification routing with strict rate limits.",
  },
];

export const resetFeatures = [
  {
    icon: "lock",
    color: "blue",
    title: "Scrypt Key Derivation",
    text: "Unique cryptographic salts protect every updated credential at rest.",
  },
  {
    icon: "shield",
    color: "gold",
    title: "Session Revocation Control",
    text: "Invalidate all prior browser and device sessions in one step.",
  },
  {
    icon: "bolt",
    color: "green",
    title: "Uninterrupted Dossier Access",
    text: "Resume your live visa tracking and document preparation immediately.",
  },
];

// Country codes for the register form.
// app/register/actions.js only accepts values from this list.
export const phoneCodes = ["+44 (UK)", "+1 (US/CA)", "+91 (IN)", "+61 (AU)", "+971 (AE)", "+65 (SG)"];

/* Password rules — used by the live strength bar (browser)
   AND by the server check, so both always agree. */
export const passwordRules = [
  { label: "8+ characters", test: (p) => p.length >= 8 },
  { label: "1 uppercase letter", test: (p) => /[A-Z]/.test(p) },
  { label: "1 number", test: (p) => /[0-9]/.test(p) },
  { label: "1 special symbol", test: (p) => /[^A-Za-z0-9]/.test(p) },
];
