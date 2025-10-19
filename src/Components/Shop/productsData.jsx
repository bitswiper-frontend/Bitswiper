// ---- ASSETS ---------------------------------------------------------------
import Beer1 from "../../Images/products/helles.png";
import Beer2 from "../../Images/products/hefe.png";
import Beer3 from "../../Images/products/rich.png";
import brewer from "../../Images/products/image1.png"
import malt from "../../Images/products/malt.png"
import hope from "../../Images/products/hope.png"
import yeast from "../../Images/products/yeast.png"



// ---- DATA ---------------------------------------------------------------
export const PRODUCTS = {
  helles: {
    id: 1,
    name: "Helles",
    slug: "helles",
    style: "Munich Helles Lager",
    abv: 4.9,
    ibu: 18,
    og: "1.046",
    srm: 4,
    kcal: 145,
    subtitle: "Our “Helles”",
    title: "For the love of beer",
    description:
      "ALPENREIN Helles has everything a true Bavarian lager needs: it’s smooth and deliciously refreshing. Beaming-bright with a perfect frothy head, it also has a strong visual appeal. On first sip, gently spicy malted barley notes combine with a pleasant hop bitterness to form a well-rounded body. Thanks to its harmonious character, this pale lager from Erding goes down very easily – demonstrating the best qualities of Bavaria’s great brewing tradition. ALPENREIN Helles gets its well-balanced overall impression from careful maturing. Using the traditional process of longer cold storage, ERDINGER‘s master brewers allow it exactly the time it needs to perfectly develop all its aromas. That’s true love of beer. ALPENREIN Helles is brewed using only top-quality ingredients and in strict accordance with the Bavarian Purity Law of 1516. Wonderfully mild, it is best enjoyed at 8°C. First-class Bavarian brewmaster quality without compromise!",
    subtitle1: "ALPENREIN Helles -",
    title1: "uncompromising quality",
    description1:
      "We only use top-class raw materials to brew our beers – quality is our greatest asset! Important note for allergy sufferers: our Bavarian lager specialities contain malted barley!",
    hero: Beer1,
    gallery: [Beer1, Beer2, Beer3],
    badges: ["Award 2024", "Sessionable"],
    ingredients: [
      {
        image:brewer,
        title: "Our brewing water",
        description:
          "Beer consists of 90 percent water! Our brewing water comes from two of the brewery’s own wells, pumped from a depth of 160 meters.",
      },
      {
        image:malt,
        title: "Our malt",
        description:
          "Malt gives the beer its body and color. Our master brewers select very special barley varieties for malt production.",
      },
      {
        image:hope,
        title: "Our hops",
        description:
          "The soul of the beer. Our brewers rely on selected hop varieties that give our pale a pleasantly harmonious bitterness.",
      },
      {
        image:yeast,
        title: "Our yeast",
        description:
          "We only use the best bottom-fermenting pure yeast for our pale ales. This is specially cultivated in our brewery.",
      },
    ],
    nutrition: [
      { label: "Fat", value: "< 0,5 g", sublabel: "of which saturated fatty acids", subvalue: "< 0,1 g" },
      { label: "Carbohydrates", value: "2,7 g", sublabel: "of which sugar", subvalue: "< 0,5 g" },
      { label: "Protein", value: "0,5 g", sublabel: "Salt", subvalue: "< 0,01 g" },
    ],
    notes: {
      title: "The right glass",
      description: "Enjoyment with wow effect! The “Willibecher” tradition for ALPENREIN.",
      points: [
        "The double-conical shape allows Bavarian lager aromas to perfectly unfold.",
        "Its reinforced bottom makes it ideal for clinking glasses.",
        "The ALPENREIN logo is printed at a slight angle across the glass front.",
        "A banderole emphasizes our brewmaster quality since 1691.",
      ],
    },
    url: "/beer/helles",
  },

  hefeweizen: {
    id: 2,
    name: "Hefeweizen",
    slug: "hefeweizen",
    style: "Munich Hefeweizen Lager",
    abv: 4.9,
    ibu: 18,
    og: "1.046",
    srm: 4,
    kcal: 145,
    subtitle: "Our “Hefeweizen”",
    title: "For the love of beer",
    description:
      "ALPENREIN Helles has everything a true Bavarian lager needs: it’s smooth and deliciously refreshing. Beaming-bright with a perfect frothy head, it also has a strong visual appeal. On first sip, gently spicy malted barley notes combine with a pleasant hop bitterness to form a well-rounded body.",
    subtitle1: "ALPENREIN Hell -",
    title1: "uncompromising quality",
    description1:
      "We only use top-class raw materials to brew our beers – quality is our greatest asset! Important note for allergy sufferers: our Bavarian lager specialities contain malted barley!",
    hero: Beer2,
    gallery: [Beer2, Beer1, Beer3],
    badges: ["Award 2024", "Sessionable"],
    ingredients: [
      {
        image:brewer,
        title: "Our brewing water",
        description:
          "Beer consists of 90 percent water! Our brewing water comes from wells at ~160 meters depth.",
      },
      {
        image:malt,
        title: "Our malt",
        description:
          "Special barley and wheat malt selections provide the classic hefe body and hue.",
      },
      {
        image:hope,
        title: "Our hops",
        description:
          "Selected hop varieties give balance while keeping bitterness smooth.",
      },
      {
        image:yeast,
        title: "Our yeast",
        description:
          "Traditional top-fermenting hefeweizen yeast delivering banana/clove notes.",
      },
    ],
    nutrition: [
      { label: "Fat", value: "< 0,5 g", sublabel: "of which saturated fatty acids", subvalue: "< 0,1 g" },
      { label: "Carbohydrates", value: "2,7 g", sublabel: "of which sugar", subvalue: "< 0,5 g" },
      { label: "Protein", value: "0,5 g", sublabel: "Salt", subvalue: "< 0,01 g" },
    ],
    notes: {
      title: "The right glass",
      description: "Serve in a tall, gently curved weizen glass for the signature foam crown.",
      points: [
        "Tall shape promotes foam stability and aroma.",
        "Room for a full 500 ml pour and yeast swirl.",
        "Classic hefe presentation.",
        "Brewmaster quality since 1691.",
      ],
    },
    url: "/beer/hefeweizen",
  },

  rauchbier: {
    id: 3,
    name: "Rauchbier",
    slug: "rauchbier",
    style: "Munich Rauchbier Lager",
    abv: 4.9,
    ibu: 18,
    og: "1.046",
    srm: 4,
    kcal: 145,
    subtitle: "Our “Rauchbier”",
    title: "For the love of beer",
    description:
      "ALPENREIN Rauchbier combines smooth malt sweetness with delicate smoky notes for a truly unique character. Matured slowly using traditional methods, this specialty lager delivers warmth and depth in every sip.",
    subtitle1: "ALPENREIN Rauchbier -",
    title1: "uncompromising quality",
    description1:
      "Only select smoked malts and noble hops are used, following the Bavarian Purity Law of 1516.",
    hero: Beer3,
    gallery: [Beer3, Beer1, Beer2],
    badges: ["Award 2024", "Sessionable"],
    ingredients: [
      {
        image:brewer,
        title: "Our brewing water",
        description:
          "Drawn from deep wells for purity—ideal for clean lager fermentation.",
      },
      {
        image:malt,
        title: "Our malt",
        description:
          "A portion of beechwood-smoked malt brings classic rauchbier character.",
      },
      {
        image:hope,
        title: "Our hops",
        description:
          "Just enough noble hop bite for balance without overshadowing smoke.",
      },
      {
        image:yeast,
        title: "Our yeast",
        description:
          "Clean lager yeast to keep the focus on malt and subtle smoke.",
      },
    ],
    nutrition: [
      { label: "Fat", value: "< 0,5 g", sublabel: "of which saturated fatty acids", subvalue: "< 0,1 g" },
      { label: "Carbohydrates", value: "2,7 g", sublabel: "of which sugar", subvalue: "< 0,5 g" },
      { label: "Protein", value: "0,5 g", sublabel: "Salt", subvalue: "< 0,01 g" },
    ],
    notes: {
      title: "The right glass",
      description: "A sturdy mug or willibecher shows off the color and aroma.",
      points: [
        "Supports head retention for smoky aromatics.",
        "Comfortable clink-friendly base.",
        "Classic Bavarian pub feel.",
        "Brewmaster quality since 1691.",
      ],
    },
    url: "/beer/rauchbier",
  },
};

// ---- SIMPLE HELPERS -------------------------------------------------------
export const SLUGS = Object.keys(PRODUCTS);
export const PRODUCT_LIST = SLUGS.map((slug) => PRODUCTS[slug]);
