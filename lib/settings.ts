export type Settings = {
  dark: boolean;
  large: boolean;
  contrast: boolean;
  motion: boolean;
  links: boolean;
};

export const STORAGE_KEY = "carina-settings";

export const settingRows: { key: keyof Settings; label: string; desc: string }[] = [
  { key: "dark", label: "Dark mode", desc: "Switch to a darker color scheme" },
  { key: "large", label: "Larger text", desc: "Increase text size" },
  { key: "contrast", label: "High contrast", desc: "Stronger text and border colors" },
  { key: "motion", label: "Reduce motion", desc: "Turn off animations and transitions" },
  { key: "links", label: "Underline links", desc: "Always underline links" },
];

export function applySettings(s: Settings) {
  const root = document.documentElement;
  root.dataset.theme = s.dark ? "dark" : "light";
  root.dataset.large = String(s.large);
  root.dataset.contrast = String(s.contrast);
  root.dataset.motion = s.motion ? "reduce" : "off";
  root.dataset.links = String(s.links);
}

export const initScript = `(function(){try{var d=document.documentElement;var s=JSON.parse(localStorage.getItem("${STORAGE_KEY}")||"null");var dark=s?s.dark:window.matchMedia("(prefers-color-scheme: dark)").matches;d.dataset.theme=dark?"dark":"light";d.dataset.large=String(!!(s&&s.large));d.dataset.contrast=String(!!(s&&s.contrast));d.dataset.motion=s&&s.motion?"reduce":"off";d.dataset.links=String(!!(s&&s.links))}catch(e){}})()`;
