import type { StaticImageData } from "next/image";
import beira from "../../public/images/sentinel-1-flood-beira-2019.jpg";
import lodwar from "../../public/images/lodwar-loima-hills-dusk.jpg";
import omoDelta from "../../public/images/omo-delta-sentinel-2.jpg";
import tana from "../../public/images/tana-river-flood-garissa-2023.jpg";
import turkana from "../../public/images/lake-turkana-modis.jpg";

export type ImageCredit = {
  id: "omoDelta" | "lodwar" | "turkana" | "tana" | "beira";
  src: StaticImageData;
  /** What the picture shows, for screen readers. */
  alt: string;
  /** Short visible caption. Always says the picture is illustrative. */
  caption: string;
  title: string;
  author: string;
  licence: string;
  licenceUrl: string | null;
  sourceUrl: string;
  /** What was changed from the source file. */
  changes: string;
  usedOn: string;
};

/**
 * Every picture on this site is third-party, openly licensed, and illustrative.
 * None of it is fieldwork, a screenshot, or an output of ALMA, ELMA, or Aetheris.
 */
export const imageCredits: Record<ImageCredit["id"], ImageCredit> = {
  omoDelta: {
    id: "omoDelta",
    src: omoDelta,
    alt: "Satellite view of the Omo River delta: green wetland channels fanning out across brown, silt-laden water at the northern end of Lake Turkana, with dry land on both sides.",
    caption: "The Omo delta at the head of Lake Turkana, seen by Sentinel-2 on 1 January 2022. Illustrative image, not an ALMA output.",
    title: "Omo Delta 2022-01-01 Sentinel-2 L2A True color",
    author: "European Space Agency. Contains modified Copernicus Sentinel data 2022.",
    licence: "Attribution (Copernicus Sentinel data terms)",
    licenceUrl: null,
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Omo_Delta_2022-01-01_Sentinel-2_L2A_True_color.jpg",
    changes: "Resized and recompressed. Also cropped and darkened at one edge for the social share image.",
    usedOn: "Home hero, social share image",
  },
  lodwar: {
    id: "lodwar",
    src: lodwar,
    alt: "Wide view over Lodwar town at sunset: low buildings spread across a dry plain, with cone-shaped hills on the horizon under an orange and violet sky.",
    caption: "Lodwar town and the Loima Hills, Turkana County, at dusk. Photograph by Antony Trivet. Illustrative image, not project fieldwork.",
    title: "Lodwar Town Loima Hills Sunset",
    author: "Antony Trivet",
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Lodwar_Town_Loima_Hills_Sunset.jpg",
    changes: "Resized and recompressed. A dark gradient is laid over it on the page.",
    usedOn: "Home, brand statement band",
  },
  turkana: {
    id: "turkana",
    src: turkana,
    alt: "Satellite view of Lake Turkana: a long, narrow green lake running north to south through dry brown terrain, with the green Omo delta at its northern tip and small clouds to the south. Place labels mark towns including Lodwar and Lokichar.",
    caption: "Lake Turkana from orbit, MODIS, December 2020. Illustrative image, not an ALMA output.",
    title: "Lake Turkana (MODIS 2020-12-13)",
    author: "MODIS Land Rapid Response Team, NASA GSFC",
    licence: "Public domain (NASA)",
    licenceUrl: null,
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Lake_Turkana_(MODIS_2020-12-13).jpg",
    changes: "Cropped to the lake, resized, and recompressed.",
    usedOn: "ALMA hero",
  },
  tana: {
    id: "tana",
    src: tana,
    alt: "False-colour satellite view of the Tana River in Kenya: the river winds across pale green land with flooded ground shown in dark blue along both banks. Labels mark the Tana river, the flooded area, and Garissa.",
    caption: "The Tana River in flood near Garissa, Kenya, 11 November 2023, seen by Sentinel-2 with flooded ground in blue. Illustrative image, not ELMA data.",
    title: "Severe floods in the Horn of Africa (Copernicus 2023-11-17)",
    author: "European Union, Copernicus Sentinel-2 imagery. Contains modified Copernicus Sentinel data 2023.",
    licence: "Attribution (Copernicus Sentinel data terms)",
    licenceUrl: null,
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Severe_floods_in_the_Horn_of_Africa_(Copernicus_2023-11-17).webp",
    changes: "Cropped to remove the publisher's title strip and logos, resized, and recompressed.",
    usedOn: "ELMA hero",
  },
  beira: {
    id: "beira",
    src: beira,
    alt: "Radar satellite image in grey, cyan, and red: flooded land appears as large dark red patches around the Pungwe and Buzi rivers west of Beira, Mozambique. Labels mark Beira, Dondo, and the two rivers, with a 25 kilometre scale bar.",
    caption:
      "What radar flood mapping looks like: Sentinel-1 over Beira, Mozambique, 19 March 2019, flooded land in red. Illustrative image from a different event and region, not an Aetheris output.",
    title: "Cyclone Idai floods near Beira 2019-3-19 by ESA Copernicus Sentinel-1",
    author: "Contains modified Copernicus Sentinel data (2019), processed by ESA",
    licence: "CC BY-SA 3.0 IGO",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/igo/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Cyclone_Idai_floods_near_Beira_2019-3-19_by_ESA_Copernicus_Sentinel-1.jpg",
    changes: "Resized and recompressed.",
    usedOn: "Aetheris hero",
  },
};

export const imageCreditList: ImageCredit[] = Object.values(imageCredits);

export const typeCredits = [
  {
    name: "Fraunces",
    role: "Display",
    author: "Undercase Type (Phaedra Charles, Flavia Zimbardi)",
    licence: "SIL Open Font License 1.1",
    url: "https://github.com/undercasetype/Fraunces",
  },
  {
    name: "Public Sans",
    role: "Text",
    author: "United States Web Design System",
    licence: "SIL Open Font License 1.1",
    url: "https://public-sans.digital.gov/",
  },
  {
    name: "IBM Plex Mono",
    role: "Data and labels",
    author: "IBM",
    licence: "SIL Open Font License 1.1",
    url: "https://github.com/IBM/plex",
  },
] as const;
