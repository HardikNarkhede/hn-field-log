export type CardItem = {
  title: string;
  text: string;
  label?: string;
  tags?: string[];
  link?: string;
  tone?: 1 | 2 | 3;
  media?: { src: string; alt: string; fit?: 'cover' | 'contain' };
};

export type HomeSection = {
  type: 'featured' | 'posts' | 'experience' | 'projects' | 'cards';
  code: string;
  anchor?: string;
  title: string;
  limit?: number;
  more?: { label: string; href: string };
  items?: CardItem[]; // only for type 'cards'
};

export const homeSections: HomeSection[] = [
  { type: 'featured', code: 'TOP', title: 'Featured projects', more: { label: 'All projects', href: 'projects/' } },
  { type: 'experience', code: 'OPS', title: 'Operations', anchor: 'experience' },
  // { type: 'posts', code: 'LOG', title: 'Latest entries', limit: 3, more: { label: 'All entries', href: 'blog/' } },

];
