export interface Format {
  type: string; // e.g. Cassette, CD, Vinyl
  price: number; // USD
  stock: number;
}

export interface Release {
  id: string;
  artist: string;
  title: string;
  year?: number;
  catalog: string;
  imageUrl: string;
  description: string;
  bandcampUrl: string;
  spotifyUrl?: string;
  appleMusicUrl?: string;
  youtubeMusicUrl?: string;
  tidalUrl?: string;
  amazonMusicUrl?: string;
  discogsUrl?: string;
  formats: Format[];
  order: number; // higher shows first
}

export interface Post {
  id: string;
  title: string;
  slug: string;
  body: string; // lightweight markdown
  imageUrl?: string;
  published: boolean;
  createdAt: number; // epoch ms
}

export interface CartLine {
  releaseId: string;
  formatType: string;
  quantity: number;
}

export interface Order {
  id: string;
  email: string;
  name: string;
  amountTotal: number; // cents
  shipping: any;
  items: { releaseId: string; formatType: string; quantity: number; title: string }[];
  status: 'paid' | 'shipped';
  createdAt: number;
}

export interface Message {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: number;
}
