export type ThemeId = "classic";

export type ThemeDefinition = {
  id: ThemeId;
  label: string;
  description: string;
  themeColor: string;
  swatches: {
    rose: string;
    champagne: string;
    pearl: string;
    ink: string;
  };
  atmosphere: string;
};

export const themes: Record<ThemeId, ThemeDefinition> = {
  classic: {
    id: "classic",
    label: "Classic Anniversary",
    description:
      "Pearl rose, champagne gold, and deeper rose ink — a warmer forever celebration of us.",
    themeColor: "#faf2f4",
    swatches: {
      rose: "#c4788a",
      champagne: "#c9a86a",
      pearl: "#faf2f4",
      ink: "#2f1520",
    },
    atmosphere:
      "radial-gradient(120% 80% at 50% -10%, rgba(196, 120, 138, 0.28), transparent 55%), radial-gradient(90% 60% at 100% 20%, rgba(201, 168, 106, 0.22), transparent 50%), linear-gradient(165deg, #faf2f4 0%, #f6e9ee 42%, #f3e6eb 100%)",
  },
};

export const defaultThemeId: ThemeId = "classic";

export function getTheme(id: ThemeId = defaultThemeId): ThemeDefinition {
  return themes[id] ?? themes.classic;
}
