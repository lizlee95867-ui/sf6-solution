// Primary navigation links
export const mainMenu = {
  home: "/",
  products: "/products",
  services: "/support-service",
  about: "/about",
  contact: "/contact",
};

// Product category links for footer & quick navigation
export const contentMenu = {
  leakage: "/products#sf6-leakage",
  analysis: "/products#sf6-analysis",
  recovery: "/products#sf6-recovery",
  treatment: "/products#sf6-treatment",
  kitting: "/products#kitting-valves",
};

export const menuLabel = (key: string) => {
  switch (key) {
    case "services":
      return "Support & Service";
    case "about":
      return "About Us";
    case "leakage":
      return "SF6 Leakage";
    case "analysis":
      return "SF6 Analysis";
    case "recovery":
      return "SF6 Recovery";
    case "treatment":
      return "SF6 Treatment";
    case "kitting":
      return "Kitting & Valves";
    default:
      return key.charAt(0).toUpperCase() + key.slice(1);
  }
};
