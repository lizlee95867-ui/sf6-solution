const legacyPaths: Record<string, string> = {
  "/services": "/support-service",
  "/solutions": "/support-service",
  "/support": "/support-service",
  "/shop": "/products",
  "/about-us": "/about",
  "/contact-us": "/contact",
  "/products/sf6-leak-detector": "/products/ll32",
  "/products/sf6-room-monitor": "/products/ll34",
  "/products/sf6-gas-analyzer": "/products/la912",
  "/products/sf6-gas-filling-kit": "/products/lk-jfp",
  "/products/sf6-service-carts": "/products/lr151",
  "/products/sf6-regeneration-system": "/products/lt300j",
};

export const legacyRedirects = Object.entries(legacyPaths).map(
  ([source, destination]) => ({
    source,
    destination,
    permanent: true,
  })
);
