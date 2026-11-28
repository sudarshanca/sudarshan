const base = "https://ik.imagekit.io/pj6cjkmph/portfolio";

export const TECHNOLOGY_ICONS_PATH = "/images/technology-icons.svg";

export const PORTFOLIO_ASSETS = {
  technologyIcons: `${base}/technology-icons.svg`,
  homeOgImage: `${base}/home.png?tr=f-png`,
  android192: `${base}/android-192.png`,
  android512: `${base}/android-512.png`,
  appleTouchIcon: `${base}/android-512.png?tr=w-180,h-180,f-png`,
  favicon16: `${base}/favicon-16.png`,
  favicon32: `${base}/favicon-32.png`,
} as const;
