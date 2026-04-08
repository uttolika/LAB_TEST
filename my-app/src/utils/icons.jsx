export const Icon = ({ d, cls = "" }) => (
  <svg
    className={`w-5 h-5 ${cls}`}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={d} />
  </svg>
);

// ✅ Navbar Icons
export const MoonIcon = () => (
  <Icon d="M21 12.79A9 9 0 1111.21 3c0 .34.02.67.05 1A7 7 0 0021 12.79z" />
);

export const SunIcon = () => (
  <Icon d="M12 4V2m0 20v-2m8-8h2M2 12h2m15.36 6.36l1.42 1.42M4.22 4.22l1.42 1.42m12.02-1.42l-1.42 1.42M6.64 17.36l-1.42 1.42" />
);

export const UserIcon = () => (
  <Icon d="M5.121 17.804A9 9 0 1118.879 17.804M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
);

export const MailIcon = () => (
  <Icon d="M3 8l9 6 9-6M4 6h16v12H4z" />
);

export const HelpIcon = () => (
  <Icon d="M12 18h.01M12 14a4 4 0 10-4-4" />
);

// ✅ Cart & Actions
export const CartIcon = () => (
  <Icon d="M3 3h2l.4 2M7 13h10l4-8H5.4" />
);

export const XIcon = () => (
  <Icon d="M6 18L18 6M6 6l12 12" />
);

// ✅ Navigation
export const ChevR = () => <Icon d="M9 5l7 7-7 7" />;
export const ChevL = () => <Icon d="M15 19l-7-7 7-7" />;

// ✅ Utility
export const DlIcon = () => <Icon d="M12 10v6m0 0l-3-3m3 3l3-3" />;
export const DocIcon = () => <Icon d="M9 12h6m-6 4h6M9 8h6" />;
export const BoltIcon = () => <Icon d="M13 10V3L4 14h7v7l9-11h-7z" />;
export const SearchIcon = () => <Icon d="M21 21l-4.35-4.35" />;
export const ClockIcon = () => <Icon d="M12 8v4l3 3" />;