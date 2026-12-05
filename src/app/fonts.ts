import { Fraunces, IBM_Plex_Mono, Public_Sans } from "next/font/google";

/**
 * Display: Fraunces, a variable "old style" serif with an optical-size axis.
 * Text: Public Sans, a neutral grotesque drawn for long-form institutional reading.
 * Data: IBM Plex Mono, for labels, indices, hashes, and the USSD preview.
 */
export const display = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT"],
  display: "swap",
  variable: "--font-display",
});

export const text = Public_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-text",
});

export const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  preload: false,
  variable: "--font-data",
});

export const fontVariables = `${display.variable} ${text.variable} ${mono.variable}`;
