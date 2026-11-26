export type ArtKind = "tee" | "hoodie" | "mug" | "tote";

export interface Product {
  slug: string;
  name: string;
  category: string;
  price: string;
  art: ArtKind;
}

// Reemplaza con tu catálogo real. Cuando tengas fotos, cambia ProductArt por <img>.
export const products: Product[] = [
  {
    slug: "camiseta-clasica",
    name: "Camiseta clásica",
    category: "Camisetas",
    price: "1$",
    art: "tee",
  },
  {
    slug: "hoodie-oversize",
    name: "Hoodie oversize",
    category: "Hoodies",
    price: "2$",
    art: "hoodie",
  },
  {
    slug: "taza-ceramica",
    name: "Taza de cerámica",
    category: "Tazas",
    price: "3$",
    art: "mug",
  },
  {
    slug: "tote-bag",
    name: "Tote bag",
    category: "Tote bags",
    price: "4$",
    art: "tote",
  },
];
