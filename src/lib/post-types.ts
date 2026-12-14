export interface FAQ {
  question: string;
  answer: string;
}

export interface ContentBlock {
  type:
    | "h2"
    | "h3"
    | "p"
    | "ul"
    | "ol"
    | "callout"
    | "faq-group"
    | "image"
    | "table";
  id?: string;
  heading?: string;
  text?: string;
  items?: string[];
  faqs?: FAQ[];
  src?: string;
  alt?: string;
  caption?: string;
  width?: number;
  height?: number;
  headers?: string[];
  rows?: string[][];
}

export interface PostContent {
  slug: string;
  intro: string;
  blocks: ContentBlock[];
  relatedSlugs: string[];
}
