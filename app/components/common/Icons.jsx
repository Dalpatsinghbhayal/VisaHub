/* =====================================================
   SHARED ICONS
   All components import icons from this file:
   import { ArrowIcon, CheckCircleIcon } from "./Icons";
   ===================================================== */

function Svg({ className, children, fill = "none", strokeWidth = 2 }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill={fill}
      stroke={fill === "none" ? "currentColor" : "none"}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

/* ---------- General ---------- */
export function ArrowIcon({ className }) {
  return (
    <Svg className={className} strokeWidth={2.5}>
      <path d="M4 12h16M13 5l7 7-7 7" />
    </Svg>
  );
}

export function CheckIcon({ className }) {
  return (
    <Svg className={className} strokeWidth={2.5}>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </Svg>
  );
}

export function CheckCircleIcon({ className }) {
  return (
    <Svg className={className}>
      <circle cx="12" cy="12" r="9.5" />
      <path d="m8 12.5 2.8 2.8L16.5 9.5" />
    </Svg>
  );
}

export function BadgeCheckIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M12 2.5 14.6 4.4l3.2-.2.9 3.1 2.6 1.9-1 3 1 3-2.6 1.9-.9 3.1-3.2-.2L12 21.5l-2.6-1.9-3.2.2-.9-3.1-2.6-1.9 1-3-1-3 2.6-1.9.9-3.1 3.2.2Z" />
      <path d="m8.5 12 2.5 2.5 4.5-5" />
    </Svg>
  );
}

export function ChevronDownIcon({ className }) {
  return (
    <Svg className={className} strokeWidth={2.5}>
      <path d="m6 9 6 6 6-6" />
    </Svg>
  );
}

export function ChevronsIcon({ className }) {
  return (
    <Svg className={className} strokeWidth={2.2}>
      <path d="m7 9 5-5 5 5M7 15l5 5 5-5" />
    </Svg>
  );
}

export function SearchIcon({ className }) {
  return (
    <Svg className={className} strokeWidth={2.5}>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.5 15.5 5 5" />
    </Svg>
  );
}

export function ShieldIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M12 2.5 4 5.5v6c0 5 3.4 8.9 8 10 4.6-1.1 8-5 8-10v-6l-8-3Z" />
      <path d="m8.5 12 2.5 2.5 4.5-5" />
    </Svg>
  );
}

export function BoltIcon({ className }) {
  return (
    <Svg className={className} fill="currentColor">
      <path d="M13.5 2 4 14h7l-1.5 8L20 10h-7l.5-8Z" />
    </Svg>
  );
}

export function StarCircleIcon({ className }) {
  return (
    <Svg className={className}>
      <circle cx="12" cy="12" r="9.5" />
      <path d="m12 7 1.5 3.2 3.5.4-2.6 2.4.7 3.5L12 14.8 8.9 16.5l.7-3.5L7 10.6l3.5-.4Z" />
    </Svg>
  );
}

export function RefreshIcon({ className }) {
  return (
    <Svg className={className} strokeWidth={2.4}>
      <path d="M20 11a8 8 0 0 0-14.3-4.6L4 8" />
      <path d="M4 4v4h4" />
      <path d="M4 13a8 8 0 0 0 14.3 4.6L20 16" />
      <path d="M20 20v-4h-4" />
    </Svg>
  );
}

export function ClockIcon({ className }) {
  return (
    <Svg className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </Svg>
  );
}

export function InfoIcon({ className }) {
  return (
    <Svg className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </Svg>
  );
}

export function LockIcon({ className }) {
  return (
    <Svg className={className}>
      <rect x="5" y="10.5" width="14" height="10" rx="2" />
      <path d="M8 10.5V7a4 4 0 0 1 8 0v3.5" />
      <path d="M12 14.5v2" />
    </Svg>
  );
}

export function IdCardIcon({ className }) {
  return (
    <Svg className={className}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M7 10h4M7 14h6M15.5 10.5h2" />
    </Svg>
  );
}

export function MailIcon({ className }) {
  return (
    <Svg className={className}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 6 8.5 7 8.5-7" />
    </Svg>
  );
}

export function PhoneIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M5 3.5h3.5l1.8 4.5-2.3 1.5a11 11 0 0 0 6.5 6.5l1.5-2.3 4.5 1.8V19a2 2 0 0 1-2 2A17 17 0 0 1 3 5.5a2 2 0 0 1 2-2Z" />
    </Svg>
  );
}

export function HeadsetIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
      <rect x="3" y="13.5" width="4" height="6" rx="1.5" />
      <rect x="17" y="13.5" width="4" height="6" rx="1.5" />
      <path d="M19 19.5a3 3 0 0 1-3 2.5h-3" />
    </Svg>
  );
}

/* ---------- Form labels (Hero) ---------- */
export function PinIcon({ className }) {
  return (
    <Svg className={className} strokeWidth={2.2}>
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </Svg>
  );
}

export function FlagIcon({ className }) {
  return (
    <Svg className={className} strokeWidth={2.2}>
      <path d="M5 21V4M5 4h11l-2 4 2 4H5" />
    </Svg>
  );
}

export function CategoryIcon({ className }) {
  return (
    <Svg className={className} strokeWidth={2.2}>
      <path d="M12 3 7.5 10h9L12 3Z" />
      <circle cx="17" cy="17" r="3.5" />
      <rect x="3.5" y="13.5" width="7" height="7" />
    </Svg>
  );
}

/* ---------- How It Works ---------- */
export function GlobeSearchIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M20.5 11A9 9 0 1 0 11 20.5" />
      <path d="M3 9h17M3.5 14H11" />
      <path d="M11.5 2.5a14 14 0 0 0-2 9.5 14 14 0 0 0 1.5 8.5" />
      <path d="M12.5 2.5A14 14 0 0 1 15 9" />
      <circle cx="17.5" cy="17.5" r="2.75" />
      <path d="m19.6 19.6 2 2" />
    </Svg>
  );
}

export function ChecklistIcon({ className }) {
  return (
    <Svg className={className}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M7 9h5M7 13h3M7 17h2" />
      <path d="m13.5 14.5 2 2 3.5-4" />
    </Svg>
  );
}

export function FileUploadIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M14 2.5H6.5a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V8Z" />
      <path d="M14 2.5V8h5.5" />
      <path d="M12 17.5v-6M9.5 14l2.5-2.5 2.5 2.5" />
    </Svg>
  );
}

/* ---------- Visa Services ---------- */
export function LuggageIcon({ className }) {
  return (
    <Svg className={className}>
      <rect x="6" y="6.5" width="12" height="14" rx="2" />
      <path d="M9.5 6.5V3.5h5v3M10 10.5v6M14 10.5v6M9 20.5v1M15 20.5v1" />
    </Svg>
  );
}

export function BriefcaseIcon({ className }) {
  return (
    <Svg className={className}>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V4.5h6V7M3 12.5h18M11 12.5v2h2v-2" />
    </Svg>
  );
}

export function GraduationIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="m2.5 9 9.5-4.5L21.5 9 12 13.5Z" />
      <path d="M6.5 11v4.5c1.5 1.5 3.5 2 5.5 2s4-.5 5.5-2V11M21.5 9v5" />
    </Svg>
  );
}

export function BadgeIdIcon({ className }) {
  return (
    <Svg className={className}>
      <rect x="3" y="6" width="18" height="14" rx="2" />
      <path d="M10 6V3.5h4V6" />
      <circle cx="9" cy="12.5" r="2" />
      <path d="M6 17c.5-1.5 1.7-2.2 3-2.2s2.5.7 3 2.2M14.5 12h3M14.5 15.5h3" />
    </Svg>
  );
}

export function PlaneConnectIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="m3 10 4.5 1.5L12 7l1.5 1.5-3 5 3 1 1.5-1.5 1.5 1-2 2.5 1 3-1.5 1-2.5-3.5" />
      <path d="M15 4.5 19.5 9M17 3l4.5 4.5" />
    </Svg>
  );
}

export function QuestionBubbleIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M12 21.5c5 0 8.5-3.8 8.5-8.5S17 4.5 12 4.5 3.5 8.3 3.5 13c0 1.8.5 3.4 1.4 4.8L4 21l3.2-.9a8.6 8.6 0 0 0 4.8 1.4Z" />
      <path d="M10 11a2 2 0 1 1 2.8 1.8c-.5.3-.8.7-.8 1.2v.5M12 17h.01" />
    </Svg>
  );
}

/* ---------- Why Choose Us ---------- */
export function ListCheckIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="m3.5 7 1.8 1.8L8.5 5.5M3.5 15l1.8 1.8 3.2-3.3M12 7.5h8.5M12 15.5h8.5" />
    </Svg>
  );
}

export function RouteIcon({ className }) {
  return (
    <Svg className={className}>
      <circle cx="6" cy="19" r="2.5" />
      <circle cx="18" cy="5" r="2.5" />
      <path d="M6 16.5V8a3 3 0 0 1 6 0v8a3 3 0 0 0 6 0V7.5" />
    </Svg>
  );
}
