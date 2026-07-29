export const featureDefaults = {
  anniversaryParty: { hidden: false },
} as const;

export type FeatureKey = keyof typeof featureDefaults;

export function isFeatureVisible(key: FeatureKey): boolean {
  return !featureDefaults[key].hidden;
}
