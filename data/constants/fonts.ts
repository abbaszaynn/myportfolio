import localFont from "next/font/local";

// Fonts are bundled from app/fonts (variable woff2 files from Fontsource, SIL Open Font License)
// instead of next/font/google, so the build never downloads anything from Google Fonts.
// A Google Fonts download that fails or times out on the build machine fails the whole build.

export const oswald = localFont({
  src: "../../app/fonts/oswald.woff2",
  weight: "200 700",
  style: "normal",
  display: "swap",
});

export const spaceGrotesk = localFont({
  src: "../../app/fonts/space-grotesk.woff2",
  weight: "300 700",
  style: "normal",
  display: "swap",
});

export const cormorant = localFont({
  src: "../../app/fonts/cormorant-garamond.woff2",
  weight: "300 700",
  style: "normal",
  display: "swap",
  // a serif stand-in while the font loads, as next/font/google used for Cormorant
  adjustFontFallback: "Times New Roman",
  fallback: ["Times New Roman", "serif"],
});
