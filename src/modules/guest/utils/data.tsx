export const STATS = [
  { value: "+100,000", labelKey: "activeUsers" },
  { value: "+50,000", labelKey: "listedProperties" },
  { value: "+500", labelKey: "realEstateAgents" },
  { value: "5", labelKey: "yearsExperience" },
] as const;

// Stats for the home page
export const TABS = ['buy', 'rent', 'sell', 'newProjects'] as const;
export const PROPERTY_TYPES = ['apartment', 'villa', 'townhouse', 'office', 'land'] as const;
export const BUY_BUDGETS = ['buyUnder2m', 'buy2to5m', 'buy5to10m', 'buyOver10m'] as const;
export const RENT_BUDGETS = ['rentUnder10k', 'rent10to25k', 'rentOver25k'] as const;

export const HOME_STATS = [
  { key: 'properties', value: '15k+' },
  { key: 'projects', value: '500+' },
  { key: 'partners', value: '120+' },
] as const;

export type Tab = (typeof TABS)[number];