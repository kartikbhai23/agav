export interface AgavTheme {
  userLabel: string;
  assistantLabel: string;
  toolLabel: string;
  errorColor: string;
  diffAddBg: string;
  diffAddFg: string;
  diffRemoveBg: string;
  diffRemoveFg: string;
  bannerColor: string;
  promptColor: string;
  userBg?: string;
  userFg?: string;
  /** Color for a clickable run — a detected file path, URL, or attachment tile. */
  linkColor: string;
}

const DEFAULT_THEME: AgavTheme = {
  userLabel: "blue",
  assistantLabel: "magenta",
  toolLabel: "yellow",
  errorColor: "red",
  diffAddBg: "#0f2a14",
  diffAddFg: "#a0d4a0",
  diffRemoveBg: "#2a1012",
  diffRemoveFg: "#d4a0a0",
  bannerColor: "cyan",
  promptColor: "green",
  userBg: "#2d2d2d",
  userFg: "white",
  linkColor: "cyan",
};

let currentTheme: AgavTheme = { ...DEFAULT_THEME };
let explicitUserBg = false;
let explicitUserFg = false;

export function isLightTerminal(): boolean {
  const colorfgbg = process.env.COLORFGBG;
  if (colorfgbg) {
    const parts = colorfgbg.split(";");
    const bg = Number.parseInt(parts[parts.length - 1] ?? "", 10);
    if (!Number.isNaN(bg)) {
      if (bg === 7 || bg === 15) return true;
      if (bg >= 0 && bg <= 6) return false;
      if (bg === 8) return false;
      if (bg >= 244 && bg <= 255) return true;
      if (bg >= 232 && bg < 244) return false;
    }
  }
  return false;
}

export function getUserPromptColors(): { bg?: string; fg?: string } {
  if (process.env.NO_COLOR) {
    return { bg: undefined, fg: undefined };
  }
  const theme = getTheme();
  const light = isLightTerminal();
  const bg = explicitUserBg ? theme.userBg : light ? "#e8e8e8" : theme.userBg ?? "#2d2d2d";
  const fg = explicitUserFg ? theme.userFg : light ? "black" : theme.userFg ?? "white";
  return { bg, fg };
}

export function loadTheme(overrides?: Partial<AgavTheme>): AgavTheme {
  if (overrides) {
    explicitUserBg = overrides.userBg !== undefined;
    explicitUserFg = overrides.userFg !== undefined;
    currentTheme = { ...DEFAULT_THEME, ...overrides };
  }
  return currentTheme;
}

export function getTheme(): AgavTheme {
  return currentTheme;
}
