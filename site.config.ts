type SiteConfig = {
  site_domain: string;
  site_name: string;
  site_description: string;
  brand: {
    legalName: string;
    logoPath: string;
    logoDarkPath: string;
    logoUrl: string;
    socialLinks: string[];
  };
  contact: {
    phone: string;
    email: string;
    address: string;
    hoursLong: string;
    hoursShort: string;
  };
  footer: {
    copyrightName: string;
    copyrightYears: string;
    summary: string;
  };
};

export const siteConfig: SiteConfig = {
  site_name: "SF6 Solution",
  site_description:
    "Integrated SF6 gas leak detection, analysis, recovery, purification, and lifecycle management solutions for GIS, substations, and power utilities worldwide.",
  site_domain: "https://www.sf6solution.com",
  brand: {
    legalName: "Henan Relations Co., Ltd.",
    logoPath: "/images/sf6/logo.png",
    logoDarkPath: "/images/sf6/logo.png",
    logoUrl: "/images/sf6/logo.png",
    socialLinks: [],
  },
  contact: {
    phone: "+86 371 6789 8888",
    email: "sales@sf6solution.com",
    address: "High-Tech Industrial Development Zone, Zhengzhou, Henan, China",
    hoursLong: "Monday - Friday: 9:00 AM - 6:00 PM (UTC+8)",
    hoursShort: "Mon-Fri: 9:00-18:00",
  },
  footer: {
    copyrightName: "SF6 Solution · Henan Relations Co., Ltd.",
    copyrightYears: "2026",
    summary:
      "Technology-driven SF6 gas handling, monitoring, analysis, and regeneration systems serving power utilities, GIS manufacturers, and field service teams in 75+ countries since 1997.",
  },
};
