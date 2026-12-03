/**
 * Licensed stock photographs used for mood and navigation imagery (hero, collection tiles,
 * story, About). They are NOT Ramanalayas pieces: product cards and product pages keep the
 * boutique's own video stills. All from Unsplash under the Unsplash License (free commercial
 * use, no attribution required; credited here and in docs/ASSET_LICENSES.md anyway).
 * Files: public/images/stock/<key>.webp (1000x1500 unless noted), converted from 1600px downloads.
 */
export type StockPhoto = { src: string; alt: string; credit: string; source: string };

const u = (id: string) => `https://unsplash.com/photos/${id}`;

export const stock = {
  heroLeft: { src: "/images/stock/hero-left.webp", alt: "Woman in an ivory kurta and trousers with red block-printed flowers", credit: "Shahenaz India", source: u("Yci8aYzkjpk") },
  heroCentre: { src: "/images/stock/hero-centre.webp", alt: "Woman in a pink salwar set holding up a long embroidered dupatta", credit: "Muneeb Malhotra", source: u("vNp2O-EgRTA") },
  heroRight: { src: "/images/stock/hero-right.webp", alt: "Woman in a navy kurta with white embroidery and a beige dupatta", credit: "Muneeb Malhotra", source: u("hg9FnRuBArg") },
  tileFestive: { src: "/images/stock/tile-festive.webp", alt: "Two women in embroidered navy and maroon anarkalis", credit: "iKshana Productions", source: u("XmDZKCBFezg") },
  tileEveryday: { src: "/images/stock/tile-everyday.webp", alt: "Woman in a printed cotton co-ord set against a white wall", credit: "IMANA", source: u("aNUphgHOvZs") },
  tileFrocks: { src: "/images/stock/tile-frocks.webp", alt: "Yellow tiered frock with an embroidered yoke on a dress form", credit: "Zayed Ahmed Zadu", source: u("e_Ha_TxDlG0") },
  daily1: { src: "/images/stock/daily-1.webp", alt: "Woman in a pink floral kurta and palazzo set", credit: "IMANA", source: u("_Efxb183CbM") },
  daily2: { src: "/images/stock/daily-2.webp", alt: "Woman in a pink printed co-ord on white steps", credit: "IMANA", source: u("gd2tDVzVmvQ") },
  festive1: { src: "/images/stock/festive-1.webp", alt: "Woman in a green embroidered lehenga in a pillared corridor", credit: "iKshana Productions", source: u("L9asX25iqR4") },
  festive2: { src: "/images/stock/festive-2.webp", alt: "Woman in a maroon embroidered blouse and dupatta", credit: "iKshana Productions", source: u("T-VtubWVnZg") },
  storyRack: { src: "/images/stock/story-rack.webp", alt: "A rail of soft neutral dresses in a bright boutique", credit: "Caroline Badran", source: u("Apw4z0D9xVE") },
  storyBlouses: { src: "/images/stock/story-blouses.webp", alt: "Printed blouses hanging in a row on wooden hangers", credit: "Aviv Rachmadian", source: u("7F7kEHj72MQ") }, // 1200x800
  aboutPortrait: { src: "/images/stock/about-portrait.webp", alt: "Woman in a green printed kurta seated beside a plant", credit: "NARIS ALY", source: u("5o44iIegdqs") },
  featureChanderi: { src: "/images/stock/feature-chanderi.webp", alt: "Woman in an ivory embroidered festive outfit under an archway", credit: "iKshana Productions", source: u("Eb0NxAJ9bsc") },
  featureFrocks: { src: "/images/stock/feature-frocks.webp", alt: "Navy frock with a printed paisley border on a dress form", credit: "Zayed Ahmed Zadu", source: u("dYMt4ug7Vxs") },
  featureMulCotton: { src: "/images/stock/feature-mulcotton.webp", alt: "Woman in a light floral cotton set holding a straw bag", credit: "IMANA", source: u("ZkPhuIDswMw") },
} satisfies Record<string, StockPhoto>;
