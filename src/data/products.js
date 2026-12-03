// One entry per garment. The grid shows `front`; /product/:slug shows `front` and `back`.
// The first two files in a Tapstitch "Download mockups" zip are the front and the back.
const img = (file) => `/images/${file}`;

const product = (slug, category, name, price, fileBase) => ({
  slug,
  category,
  name,
  price,
  front: img(`${fileBase}-front.png`),
  back: img(`${fileBase}-back.png`),
});

export const products = [
  // HOODIES
  product("lions-den", "hoodies", "LIONS DEN", "$60", "lions-den"),
  product("columbia-crewneck", "hoodies", "COLUMBIA CREWNECK", "$50", "columbia-crewneck"),
  product("puda-keter", "hoodies", "PUDA | KETER", "$60", "puda-keter"),
  product("elite-b-side", "hoodies", "ELITE, B SIDE", "$60", "elite-b-side"),
  product("top-dogs-heavyweight-460", "hoodies", "TOP DOGS Heavyweight 460", "$60", "top-dogs-heavyweight-460"),
  product("top-dogs-lighter", "hoodies", "TOP DOGS (lighter)", "$60", "top-dogs-lighter"),
  product("elite-2", "hoodies", "ELITE 2.0", "$60", "ELITE2"),
  product("raful-boyz", "hoodies", "RAFUL BOYZ", "$65", "RAFUL_BOYZ"),
  product("top-dogs", "hoodies", "TOP DOGS", "$55", "TOP_DOGS"),
  product("question-marks", "hoodies", "???", "$60", "qqqmark"),
  product("adidas-ru", "hoodies", "АДИДАС", "$60", "АДИДАС"),

  // T-SHIRTS
  product("may", "tshirts", "MAY", "$35", "may"),
  product("oncle-sex", "tshirts", "ONCLE SEX", "$35", "oncle-sex"),
  product("begin-tee-190", "tshirts", "BEGIN TEE 190", "$35", "begin-tee-190"),
  product("kaplan-tee-190-black", "tshirts", "KAPLAN TEE 190 BLACK", "$35", "kaplan-tee-190-black"),
  product("elite-b-side-t", "tshirts", "ELITE, B SIDE T", "$35", "elite-b-side-t"),
  product("elit-naked", "tshirts", "ELIT, NAKED", "$35", "elit-naked"),
  product("narkomanit-305", "tshirts", "NARKOMANIT 305", "$35", "narkomanit-305"),
  product("adidas-ru-t", "tshirts", "АДИДАС - T", "$35", "adidas-ru-t"),
  product("roots-2", "tshirts", "ROOTS 2", "$35", "roots-2"),
  product("falafel-dvora", "tshirts", "FALAFEL DVORA", "$35", "falafel-dvora"),
  product("shawarma-shabazi", "tshirts", "SHAWARMA SHABAZI", "$35", "shawarma-shabazi"),
  product("champ-305", "tshirts", "CHAMP 305", "$35", "champ-305"),
  product("barcode", "tshirts", "BARCODE", "$35", "BARCODE"),
  product("roots", "tshirts", "ROOTS", "$35", "ROOTS"),
  product("friend-2", "tshirts", "FRIEND 2", "$35", "FRIEND-2"),
  product("friend-1", "tshirts", "FRIEND 1", "$35", "FRIEND-1"),
  product("lucky", "tshirts", "LUCKY", "$35", "LUCKY"),
  product("nun-of-your-business", "tshirts", "NUN OF YOUR BUSINESS", "$35", "T NUN OF YOUR BUSINESS"),
  product("pepe", "tshirts", "PEPE", "$40", "T PEPE"),
  product("sarit", "tshirts", "SARIT", "$35", "T SARIT"),
  product("micky", "tshirts", "MICKY", "$35", "T MICKY"),
  product("msfit", "tshirts", "MSFIT", "$35", "T MSFIT 2.0"),
  product("narkomanit", "tshirts", "NARKOMANIT", "$35", "T NARKOMANIT"),
  product("lag-baomer", "tshirts", "LAG BAOMER", "$35", "T LAG BAOMER"),
  product("falafel", "tshirts", "FALAFEL", "$35", "T FALAFEL"),
  product("shawarma", "tshirts", "SHAWARMA", "$35", "T SHAWARMA"),
];

export const productsIn = (category) =>
  products.filter((p) => p.category === category);

export const findProduct = (slug) => products.find((p) => p.slug === slug);
