/* =====================================================
   SHARED ICONS
   Every component imports its icons from this file:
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

/* ---------- About page ---------- */
export function GlobeIcon({ className }) {
  return (
    <Svg className={className}>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M2.5 12h19M12 2.5c2.5 2.7 3.8 6 3.8 9.5s-1.3 6.8-3.8 9.5c-2.5-2.7-3.8-6-3.8-9.5s1.3-6.8 3.8-9.5Z" />
    </Svg>
  );
}

export function CompassIcon({ className }) {
  return (
    <Svg className={className}>
      <circle cx="12" cy="12" r="9.5" />
      <path d="m15.5 8.5-2 5-5 2 2-5Z" />
    </Svg>
  );
}

export function EyeIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </Svg>
  );
}

export function SparkleIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M10 4.5 11.6 9 16 10.5 11.6 12 10 16.5 8.4 12 4 10.5 8.4 9Z" />
      <path d="M17.5 3v4M15.5 5h4M17 15.5v5M14.5 18h5" />
    </Svg>
  );
}

export function FileTextIcon({ className }) {
  return (
    <Svg className={className}>
      <rect x="4.5" y="2.5" width="15" height="19" rx="2" />
      <path d="M8.5 8h7M8.5 12h7M8.5 16h4" />
    </Svg>
  );
}

export function DocumentCheckIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M14 2.5H6.5a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V8Z" />
      <path d="M14 2.5V8h5.5" />
      <path d="m9 14.5 2 2 4-4" />
    </Svg>
  );
}

/* ---------- Explore Destinations page ---------- */
export function FilterIcon({ className }) {
  return (
    <Svg className={className} strokeWidth={2.4}>
      <path d="M4 7h16M7 12h10M10 17h4" />
    </Svg>
  );
}

export function FolderSearchIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M21 11V8a2 2 0 0 0-2-2h-7L10 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6" />
      <circle cx="17" cy="16.5" r="3" />
      <path d="m19.2 18.7 2.3 2.3" />
    </Svg>
  );
}

export function MessageIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M4 4.5h16v12H8l-4 3.5Z" />
      <path d="M8 9h8M8 12.5h5" />
    </Svg>
  );
}

export function ShapesIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M12 3.5 8.5 9.5h7Z" />
      <rect x="4" y="13" width="7" height="7" />
      <circle cx="16.5" cy="16.5" r="3.5" />
    </Svg>
  );
}

export function ClipboardCheckIcon({ className }) {
  return (
    <Svg className={className}>
      <rect x="5" y="4.5" width="14" height="17" rx="2" />
      <path d="M9 3h6v3H9z" />
      <path d="m9 13.5 2 2 4-4.5" />
    </Svg>
  );
}

/* Region tile icons */
export function CastleIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M4 21V9h3V6h2v3h2V6h2v3h2V6h2v3h3v12Z" />
      <path d="M10 21v-4a2 2 0 0 1 4 0v4" />
    </Svg>
  );
}

export function PagodaIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M12 3 4 7h16Z" />
      <path d="M6 7v3h12V7M3 13l3-3h12l3 3Z" />
      <path d="M6 13v8h12v-8M10 21v-4h4v4" />
    </Svg>
  );
}

export function MosqueIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M8 11a4 4 0 0 1 8 0" />
      <path d="M12 4v3M4 21V10M20 21V10M7 21V11h10v10Z" />
      <path d="M10.5 21v-3a1.5 1.5 0 0 1 3 0v3" />
    </Svg>
  );
}

export function CityIcon({ className }) {
  return (
    <Svg className={className}>
      <rect x="4" y="3" width="10" height="18" />
      <path d="M14 9h6v12h-6M7 7h1M10 7h1M7 11h1M10 11h1M7 15h1M10 15h1M17 13h.5M17 17h.5" />
    </Svg>
  );
}

export function SailIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M12 3v13M12 4l6 10h-6M12 6l-5 8h5" />
      <path d="M3 17h18l-2 3H5Z" />
    </Svg>
  );
}

export function TreesIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="m8 3-5 8h3l-3 5h10l-3-5h3Z" />
      <path d="M8 16v5M16 8l4 6h-2.5l2.5 4h-7M16 18v3" />
    </Svg>
  );
}

export function MountainIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="m2.5 19 7-11 4.5 7 2.5-3.5L21.5 19Z" />
    </Svg>
  );
}

/* ---------- Visa Services page ---------- */
export function ArrowDownIcon({ className }) {
  return (
    <Svg className={className} strokeWidth={2.5}>
      <path d="M12 4v16M5 13l7 7 7-7" />
    </Svg>
  );
}

export function PlusIcon({ className }) {
  return (
    <Svg className={className} strokeWidth={2.2}>
      <path d="M12 5v14M5 12h14" />
    </Svg>
  );
}

export function UserCheckIcon({ className }) {
  return (
    <Svg className={className}>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M3 20c.6-3.4 3-5.5 6-5.5s5.4 2.1 6 5.5M15 10.5l2 2 4-4" />
    </Svg>
  );
}

/* ---------- How It Works page ---------- */
export function NetworkIcon({ className }) {
  return (
    <Svg className={className}>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
      <path d="M6.5 10v4a2 2 0 0 0 2 2H14M17.5 14v-4a2 2 0 0 0-2-2H10" />
    </Svg>
  );
}

export function FolderCogIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M21 11V8a2 2 0 0 0-2-2h-7L10 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6" />
      <circle cx="17" cy="17" r="2.5" />
      <path d="M17 13v1.5M17 19.5V21M13 17h1.5M19.5 17H21" />
    </Svg>
  );
}

export function SendIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M5 4.5 20 12 5 19.5 7.5 12Z" />
      <path d="M7.5 12H13" />
    </Svg>
  );
}

export function TrendIcon({ className }) {
  return (
    <Svg className={className} strokeWidth={2.4}>
      <path d="m3 16 6-6 4 4 8-8M15 6h6v6" />
    </Svg>
  );
}

export function DoubleCheckIcon({ className }) {
  return (
    <Svg className={className} strokeWidth={2.2}>
      <path d="m2 12.5 4 4L13 9M10 15.5l1 1L18 9" />
    </Svg>
  );
}

export function CardIcon({ className }) {
  return (
    <Svg className={className}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 10h18" />
    </Svg>
  );
}

export function FaceIcon({ className }) {
  return (
    <Svg className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M9 10h.01M15 10h.01M9 15c1.7 1.3 4.3 1.3 6 0" />
    </Svg>
  );
}

export function BankIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M3 9.5 12 4l9 5.5M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20.5h18" />
    </Svg>
  );
}

export function ShieldPlusIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M12 2.5 4 5.5v6c0 5 3.4 8.9 8 10 4.6-1.1 8-5 8-10v-6l-8-3Z" />
      <path d="M12 9v6M9 12h6" />
    </Svg>
  );
}

export function EditFileIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M13 3H6.5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2H12" />
      <path d="M13 3v5h5.5V11" />
      <path d="m15 20 1-3.5 4.5-4.5 2.5 2.5-4.5 4.5Z" />
    </Svg>
  );
}

export function HandshakeIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="m11 17 2 2 6-6-4-4-3 1-2-2-6 6 3 3" />
      <path d="m9 11 3 3" />
    </Svg>
  );
}

export function SlidersIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M4 7h10M18 7h2M4 17h4M12 17h8" />
      <circle cx="16" cy="7" r="2" />
      <circle cx="10" cy="17" r="2" />
    </Svg>
  );
}

export function HourglassIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M6.5 3h11M6.5 21h11M7.5 3c0 5 9 5 9 9s-9 4-9 9M16.5 3c0 5-9 5-9 9s9 4 9 9" />
    </Svg>
  );
}

export function GavelIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="m13 4 7 7M10.5 6.5l7 7M12 5l-4.5 4.5 7 7L19 12" />
      <path d="M9.5 14.5 3 21M4 21h9" />
    </Svg>
  );
}

export function PlaneIcon({ className }) {
  return (
    <Svg className={className} fill="currentColor">
      <path d="M21 15.5v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V8.5l-8 5v2l8-2.5V18l-2 1.5V21l3.5-1 3.5 1v-1.5L13 18v-5Z" />
    </Svg>
  );
}

/* ---------- Blogs page ---------- */
export function StarIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9Z" />
    </Svg>
  );
}

export function BookmarkIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M6 3h12v18l-6-4-6 4Z" />
    </Svg>
  );
}

export function BookOpenIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M3 5h6a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H3Z" />
      <path d="M21 5h-6a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h7Z" />
    </Svg>
  );
}

export function LoaderIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M12 3a9 9 0 1 0 9 9" />
    </Svg>
  );
}

/* ---------- Blog detail page ---------- */
export function ChevronRightIcon({ className }) {
  return (
    <Svg className={className} strokeWidth={2.5}>
      <path d="m9 6 6 6-6 6" />
    </Svg>
  );
}

export function LinkIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
      <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
    </Svg>
  );
}

export function ShareIcon({ className }) {
  return (
    <Svg className={className}>
      <circle cx="18" cy="5" r="2.5" />
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="18" cy="19" r="2.5" />
      <path d="m8.2 10.8 7.6-4.4M8.2 13.2l7.6 4.4" />
    </Svg>
  );
}

export function PrintIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M7 9V3h10v6" />
      <rect x="3" y="9" width="18" height="8" rx="2" />
      <path d="M7 14h10v7H7Z" />
    </Svg>
  );
}

export function CopyIcon({ className }) {
  return (
    <Svg className={className}>
      <rect x="8" y="8" width="12" height="13" rx="2" />
      <path d="M16 8V5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h2" />
    </Svg>
  );
}

export function SignalIcon({ className }) {
  return (
    <Svg className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 15v-2M11 15V9M14 15v-4M17 15v-1" />
    </Svg>
  );
}

/* ---------- Contact page ---------- */
export function ArchiveIcon({ className }) {
  return (
    <Svg className={className}>
      <rect x="3" y="4" width="18" height="5" rx="1" />
      <path d="M5 9v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9M10 13h4" />
    </Svg>
  );
}

export function ChatIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M3 5h13v9H8l-5 4Z" />
      <path d="M8 14v1a1 1 0 0 0 1 1h7l4 3V9a1 1 0 0 0-1-1h-3" />
    </Svg>
  );
}

/* ---------- Login page ---------- */
export function ArrowLeftIcon({ className }) {
  return (
    <Svg className={className} strokeWidth={2.5}>
      <path d="M20 12H4M11 5l-7 7 7 7" />
    </Svg>
  );
}

export function EyeOffIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M3 3l18 18" />
      <path d="M10.6 5.1A10 10 0 0 1 12 5c5.5 0 9 7 9 7a16 16 0 0 1-2.6 3.4M6.6 6.6A16 16 0 0 0 3 12s3.5 7 9 7a9 9 0 0 0 4.4-1.2" />
      <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
    </Svg>
  );
}

export function AtIcon({ className }) {
  return (
    <Svg className={className}>
      <circle cx="12" cy="12" r="4" />
      <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" />
    </Svg>
  );
}

export function KeyIcon({ className }) {
  return (
    <Svg className={className}>
      <circle cx="8" cy="15" r="4" />
      <path d="m11 12 9-9M16 7l3 3M14 9l2 2" />
    </Svg>
  );
}

export function UsersIcon({ className }) {
  return (
    <Svg className={className}>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
      <path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6" />
    </Svg>
  );
}

// Brand logos (filled, original colours)
export function GoogleIcon({ className }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24">
      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.2-2.1 3.5-5.1 3.5-8.7Z" />
      <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0 0 12 24Z" />
      <path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6h-4a12 12 0 0 0 0 10.8l4-3.1Z" />
      <path fill="#EA4335" d="M12 4.8c1.8 0 3.4.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1c.9-2.9 3.6-4.9 6.7-4.9Z" />
    </svg>
  );
}

export function AppleIcon({ className }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9a4.8 4.8 0 0 0-3.8-2c-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9a5 5 0 0 0-4.2 2.6c-1.8 3.1-.5 7.7 1.3 10.2.8 1.2 1.8 2.6 3.1 2.5 1.2 0 1.7-.8 3.2-.8s1.9.8 3.2.8c1.3 0 2.2-1.2 3-2.5a10 10 0 0 0 1.4-2.8 4.3 4.3 0 0 1-2.1-4.1ZM13.9 5c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1 .1 2.1-.6 2.8-1.4Z" />
    </svg>
  );
}

/* ---------- Register page ---------- */
export function UserIcon({ className }) {
  return (
    <Svg className={className}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </Svg>
  );
}

/* ---------- Destination detail page ---------- */
export function HomeIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M3 11 12 4l9 7" />
      <path d="M5 10v10h14V10" />
    </Svg>
  );
}

export function CalendarIcon({ className }) {
  return (
    <Svg className={className}>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4M7 14h2M11 14h2M15 14h2M7 17h2M11 17h2" />
    </Svg>
  );
}

export function FingerprintIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M6 18a12 12 0 0 1-1-5 7 7 0 0 1 14 0" />
      <path d="M9 20a14 14 0 0 1-1-7 4 4 0 0 1 8 0c0 2 0 4-.5 6" />
      <path d="M12 13c0 3 0 5-1 8M19 16c0 1.5-.2 2.5-.5 3.5" />
    </Svg>
  );
}

export function DownloadIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M12 3v12M7 10l5 5 5-5M4 20h16" />
    </Svg>
  );
}

export function CalculatorIcon({ className }) {
  return (
    <Svg className={className}>
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <path d="M8 7h8M8 12h2M14 12h2M8 16h2M14 16h2" />
    </Svg>
  );
}

export function MapPinIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </Svg>
  );
}

export function BuildingIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M4 21V8l6-3v16M10 21V3l10 4v14M3 21h18" />
      <path d="M13 9h2M13 13h2M13 17h2M6 12h2M6 16h2" />
    </Svg>
  );
}

export function FileSearchIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8Z" />
      <path d="M14 3v5h5" />
      <circle cx="11.5" cy="13.5" r="2.5" />
      <path d="m13.5 15.5 2 2" />
    </Svg>
  );
}

export function CalendarCheckIcon({ className }) {
  return (
    <Svg className={className}>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4" />
    </Svg>
  );
}

export function ScaleIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7a3 3 0 0 0 6 0L5 7ZM19 7l-3 7a3 3 0 0 0 6 0l-3-7Z" />
    </Svg>
  );
}

/* ---------- Visa category detail page ---------- */
export function MapIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2Z" />
      <path d="M9 4v14M15 6v14" />
    </Svg>
  );
}

export function BedIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M3 18V6M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5" />
      <circle cx="7" cy="11" r="2" />
    </Svg>
  );
}

/* ---------- Apply page ---------- */
export function MinusIcon({ className }) {
  return (
    <Svg className={className} strokeWidth={2.5}>
      <path d="M5 12h14" />
    </Svg>
  );
}

/* ---------- Track page ---------- */
export function BellIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4Z" />
      <path d="M10 21h4M12 8v4M12 14.5v.5" />
    </Svg>
  );
}

export function InboxIcon({ className }) {
  return (
    <Svg className={className}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 14h5l1 2h6l1-2h5" />
    </Svg>
  );
}

export function MailCheckIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M21 12V6a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h9" />
      <path d="m3 6 9 6 9-6M15 18l2 2 4-4" />
    </Svg>
  );
}

/* ---------- Book a consultation page ---------- */
export function ArrowUpRightIcon({ className }) {
  return (
    <Svg className={className} strokeWidth={2.2}>
      <path d="M7 17 17 7M8 7h9v9" />
    </Svg>
  );
}

