export const T = {
  // Backgrounds
  bg0: "#080A10",
  bg1: "#0F1219",
  bg2: "#161A25",
  bg3: "#1E2336",
  bg4: "#252C42",

  // Text
  t1: "#E8EDF5",
  t2: "#8B95A8",
  t3: "#4A5568",
  t4: "#2D3748",

  // Borders
  b1: "rgba(255,255,255,0.06)",
  b2: "rgba(255,255,255,0.10)",
  b3: "rgba(255,255,255,0.16)",

  // Accent
  accent: "#4F8EF7",
  accentBg: "rgba(79,142,247,0.12)",
  accentBorder: "rgba(79,142,247,0.3)",
  accentText: "#93C5FD",

  // Status
  success: "#2DD4A8",
  successBg: "rgba(45,212,168,0.12)",
  successBorder: "rgba(45,212,168,0.3)",
  successText: "#6EE7B7",

  warning: "#F0C040",
  warningBg: "rgba(240,192,64,0.12)",
  warningBorder: "rgba(240,192,64,0.3)",
  warningText: "#FDE68A",

  danger: "#F87171",
  dangerBg: "rgba(248,113,113,0.12)",
  dangerBorder: "rgba(248,113,113,0.3)",
  dangerText: "#FCA5A5",

  // Typography
  fontSans: "'Inter', system-ui, sans-serif",
  fontMono: "'JetBrains Mono', 'Fira Code', monospace",
  radius: "8px",
  radiusLg: "12px",
};

export const productColor = (p) => {
  const map = {
    BINDER:   "#4F8EF7",
    WRAPPER:  "#2DD4A8",
    CB:       "#FF6B35",
    BOTANICAL:"#9B72E6",
    FILM:     "#36B9D4",
    FLAKES:   "#F0C040",
    STARCH:   "#48C78E",
  };
  return map[p] || "#8B95A8";
};

export const productDim = (p) => {
  const map = {
    BINDER:   "rgba(79,142,247,0.14)",
    WRAPPER:  "rgba(45,212,168,0.14)",
    CB:       "rgba(255,107,53,0.14)",
    BOTANICAL:"rgba(155,114,230,0.14)",
    FILM:     "rgba(54,185,212,0.14)",
    FLAKES:   "rgba(240,192,64,0.14)",
    STARCH:   "rgba(72,199,142,0.14)",
  };
  return map[p] || "rgba(139,149,168,0.14)";
};
