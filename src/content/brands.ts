export type BrandGroup = {
  label: string;
  names: string[];
};

/**
 * Split deliberately: three of these are client engagements, three are products
 * we built and run ourselves. Listing them all under one "trusted by" heading
 * implies six clients, which doesn't survive a prospect checking.
 */
export const brandGroups: BrandGroup[] = [
  {
    label: "Client work",
    names: ["Fuchsia Shaw", "Slick Stiles", "ZYYP"],
  },
  {
    label: "Products we built and run",
    names: ["Snaptix.ai", "MagicStocks.ai", "Startup-Analyst-XI"],
  },
];
