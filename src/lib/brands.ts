export interface Brand {
  name: string;
  slug: string;
  category: string;
  description: string;
  url?: string;
  image?: string;
  imageStyle?: "cover" | "contain";
  status: "live" | "coming-soon" | "placeholder";
}

export const brands: Brand[] = [
  {
    name: "Cellar Lounge",
    slug: "cellar-lounge",
    category: "Arts & Culture",
    description:
      "A curated platform celebrating underground arts, music, and culture. Cellar Lounge connects creatives with audiences who crave authenticity.",
    url: "https://cellarlounge.com",
    image: "/cellar-lounge-logo.png",
    status: "live",
  },
  {
    name: "Bizmoon",
    slug: "bizmoon",
    category: "AI & Business",
    description:
      "AI-powered tools built to help small businesses grow smarter. Bizmoon brings together automation and strategy in one intuitive platform.",
    url: "https://bizmoon.ai",
    image: "/bizmoon-logo.png",
    imageStyle: "contain",
    status: "live",
  },
  {
    name: "Groove Lab",
    slug: "groove-lab",
    category: "Dance & Music",
    description:
      "Learn dances from around the world with a 3D teacher, free. Groove Lab breaks down Afrobeats, Amapiano, hip-hop, K-pop, and more, a few counts at a time.",
    url: "https://lemon-mud-0416d821e.3.azurestaticapps.net",
    image: "/groove-lab.jpg",
    status: "live",
  },
  {
    name: "The Beta Consumer",
    slug: "the-beta-consumer",
    category: "Tech & Media",
    description:
      "The verdict on new tech. The Beta Consumer makes AI make sense for everyday people with honest reviews, how-tos, and explainers.",
    url: "https://thebetaconsumer.com",
    image: "/the-beta-consumer-logo.png",
    status: "live",
  },
];
