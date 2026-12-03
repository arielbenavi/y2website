// One entry per garment. The grid shows the first color's front; /product/:slug shows
// front, back, the color picker and the size chart of the Tapstitch blank (see sizes.js).
// The first two files in a Tapstitch "Download mockups" zip are the front and the back.
const color = (name, hex, fileBase) => ({
  id: name.toLowerCase(),
  name,
  hex,
  front: `/images/${fileBase}-front.png`,
  back: `/images/${fileBase}-back.png`,
});

// `images` is one file base, or a list of color(...) entries.
const product = (slug, category, name, price, blank, images) => ({
  slug,
  category,
  name,
  price,
  blank,
  colors: Array.isArray(images) ? images : [color("", "", images)],
});

export const products = [
  // HOODIES
  product("lions-den", "hoodies", "LIONS DEN", "$60", "R00286", "lions-den"),
  product("columbia-crewneck", "hoodies", "COLUMBIA CREWNECK", "$50", "R00368", "columbia-crewneck"),
  product("puda-keter", "hoodies", "PUDA | KETER", "$60", "R00286", "puda-keter"),
  product("elite-b-side", "hoodies", "ELITE, B SIDE", "$60", "R00286", "elite-b-side"),
  product("top-dogs-heavyweight-460", "hoodies", "TOP DOGS Heavyweight 460", "$60", "MW0036", [
    color("Black", "rgb(38,38,42)", "top-dogs-heavyweight-460"),
    color("Charcoal", "rgb(57,57,57)", "top-dogs-heavyweight-460-charcoal"),
  ]),
  product("top-dogs-lighter", "hoodies", "TOP DOGS (lighter)", "$60", "R00286", "top-dogs-lighter"),
  product("elite-2", "hoodies", "ELITE 2.0", "$60", "R00286", "ELITE2"),
  product("raful-boyz", "hoodies", "RAFUL BOYZ", "$65", "R00286", "RAFUL_BOYZ"),
  product("top-dogs", "hoodies", "TOP DOGS", "$55", "R00286", "TOP_DOGS"),
  product("question-marks", "hoodies", "???", "$60", "R00286", "qqqmark"),
  product("adidas-ru", "hoodies", "АДИДАС", "$60", "R00286", "АДИДАС"),

  // T-SHIRTS
  product("may", "tshirts", "MAY", "$35", "R00227", "may"),
  product("oncle-sex", "tshirts", "ONCLE SEX", "$35", "R00131", "oncle-sex"),
  product("begin-kaplan-tee", "tshirts", "BEGIN / KAPLAN TEE 190", "$35", "R00131", [
    color("White", "rgb(243,244,245)", "begin-tee-190"),
    color("Black", "rgb(38,38,42)", "kaplan-tee-190-black"),
  ]),
  product("elite-b-side-t", "tshirts", "ELITE, B SIDE T", "$35", "R00227", "elite-b-side-t"),
  product("elit-naked", "tshirts", "ELIT, NAKED", "$35", "R00330", "elit-naked"),
  product("narkomanit", "tshirts", "NARKOMANIT", "$35", "R00227", [
    color("Brown", "rgb(66,52,32)", "T NARKOMANIT"),
    color("Black", "rgb(0,0,0)", "narkomanit-305"),
  ]),
  product("adidas-ru-t", "tshirts", "АДИДАС - T", "$35", "R00227", "adidas-ru-t"),
  product("roots-2", "tshirts", "ROOTS 2", "$35", "R00227", "roots-2"),
  product("falafel-dvora", "tshirts", "FALAFEL DVORA", "$35", "R00131", "falafel-dvora"),
  product("champ-305", "tshirts", "CHAMP 305", "$35", "R00227", "champ-305"),
  product("barcode", "tshirts", "BARCODE", "$35", "R00227", "BARCODE"),
  product("roots", "tshirts", "ROOTS", "$35", "RU0051", "ROOTS"),
  product("friend-2", "tshirts", "FRIEND 2", "$35", "R00227", "FRIEND-2"),
  product("friend-1", "tshirts", "FRIEND 1", "$35", "R00227", "FRIEND-1"),
  product("lucky", "tshirts", "LUCKY", "$35", "R00227", "LUCKY"),
  product("nun-of-your-business", "tshirts", "NUN OF YOUR BUSINESS", "$35", "RU0051", "T NUN OF YOUR BUSINESS"),
  product("pepe", "tshirts", "PEPE", "$40", "R00131", "T PEPE"),
  product("sarit", "tshirts", "SARIT", "$35", "R00131", "T SARIT"),
  product("micky", "tshirts", "MICKY", "$35", "R00131", "T MICKY"),
  product("msfit", "tshirts", "MSFIT", "$35", "R00131", "T MSFIT 2.0"),
  product("lag-baomer", "tshirts", "LAG BAOMER", "$35", "RU0042", "T LAG BAOMER"),
  product("falafel", "tshirts", "FALAFEL", "$35", "R00131", "T FALAFEL"),
  product("shawarma", "tshirts", "SHAWARMA", "$35", "R00227", "T SHAWARMA"),
];

// Old links to products that were merged into another one.
export const redirects = {
  "begin-tee-190": "/product/begin-kaplan-tee",
  "kaplan-tee-190-black": "/product/begin-kaplan-tee?color=black",
  "narkomanit-305": "/product/narkomanit?color=black",
  "shawarma-shabazi": "/product/shawarma",
};

export const productsIn = (category) =>
  products.filter((p) => p.category === category);

export const findProduct = (slug) => products.find((p) => p.slug === slug);
