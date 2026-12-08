export type Product = {
  slug: string;
  title: string;
  price: number;
  image: string;
  detail: string;
};

export const products: Product[] = [
  { slug: "ceramic-mug", title: "Ceramic Mug", price: 18, image: "/images/ceramic-mug.svg", detail: "Handmade in small batches." },
  { slug: "linen-apron", title: "Linen Apron", price: 32, image: "/images/linen-apron.svg", detail: "Handmade in small batches." },
  { slug: "oak-cutting-board", title: "Oak Cutting Board", price: 45, image: "/images/oak-cutting-board.svg", detail: "Handmade in small batches." },
  { slug: "copper-kettle", title: "Copper Kettle", price: 60, image: "/images/copper-kettle.svg", detail: "Handmade in small batches." },
];
