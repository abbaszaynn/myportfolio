import { Oswald, Space_Grotesk, Cormorant_Garamond } from "next/font/google";

// Only fonts the site actually uses: next/font downloads every font declared here from
// Google Fonts at build time, so an unused one is just another download that can fail the build.

export const oswald = Oswald({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
});

export const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});
