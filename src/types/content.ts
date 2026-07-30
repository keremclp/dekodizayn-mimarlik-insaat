export type PublicRoute =
  | "/"
  | "/hizmetler"
  | "/projeler"
  | "/hakkimizda"
  | "/iletisim";

export type ProjectCategory =
  | "mimari-tasarim"
  | "dekorasyon"
  | "tadilat"
  | "cephe-insaat";

export type ContactKind = "whatsapp" | "phone" | "email";

export interface PlaceholderAware {
  isPlaceholder: boolean;
}

export interface ContentField<T> extends PlaceholderAware {
  value: T;
}

export interface NavigationItem {
  href: PublicRoute;
  label: string;
}

export interface PageMetadata extends PlaceholderAware {
  route: PublicRoute;
  title: string;
  description: string;
}

export interface ContactChannel extends PlaceholderAware {
  kind: ContactKind;
  label: string;
  value: string | null;
}

export interface SocialLink extends PlaceholderAware {
  label: string;
  href: string | null;
}

export interface SiteConfig {
  name: string;
  shortName: string;
  locale: "tr-TR";
  language: "tr";
  heroTitle: ContentField<string>;
  slogan: ContentField<string>;
  serviceArea: ContentField<string>;
  navigation: readonly NavigationItem[];
  pages: Readonly<Record<PublicRoute, PageMetadata>>;
  contact: Readonly<Record<ContactKind, ContactChannel>>;
  socialLinks: readonly SocialLink[];
}

export interface Service extends PlaceholderAware {
  id: string;
  number: `0${1 | 2 | 3 | 4}`;
  title: string;
  summary: string;
  description: string;
  scopes: readonly string[];
  projectCategory: ProjectCategory;
}

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Project extends PlaceholderAware {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  district: string;
  summary: string;
  image: ProjectImage;
  featured: boolean;
}

export interface ProcessStep extends PlaceholderAware {
  id: string;
  number: `0${1 | 2 | 3 | 4}`;
  title: string;
  description: string;
}

export interface TrustMetric extends PlaceholderAware {
  id: string;
  value: string;
  label: string;
}
