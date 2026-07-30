import type { SiteConfig } from "@/types/content";

export const siteConfig = {
  name: "DekoDizayn Mimarlık İnşaat",
  shortName: "DekoDizayn",
  locale: "tr-TR",
  language: "tr",
  heroTitle: {
    value: "Mekânları Dönüştürüyoruz",
    isPlaceholder: true,
  },
  slogan: {
    value: "Mekânınızı fikirden anahtar teslim uygulamaya kadar dönüştürüyoruz.",
    isPlaceholder: true,
  },
  serviceArea: {
    value: "İstanbul ve çevresi",
    isPlaceholder: false,
  },
  navigation: [
    { href: "/", label: "Ana Sayfa" },
    { href: "/hizmetler", label: "Hizmetler" },
    { href: "/projeler", label: "Projeler" },
    { href: "/hakkimizda", label: "Hakkımızda" },
    { href: "/iletisim", label: "İletişim" },
  ],
  pages: {
    "/": {
      route: "/",
      title: "DekoDizayn Mimarlık İnşaat",
      description: "İstanbul ve çevresinde mimari tasarım, dekorasyon ve tadilat çözümleri.",
      isPlaceholder: true,
    },
    "/hizmetler": {
      route: "/hizmetler",
      title: "Hizmetler | DekoDizayn",
      description: "DekoDizayn mimari tasarım, dekorasyon, tadilat ve cephe uygulamaları.",
      isPlaceholder: true,
    },
    "/projeler": {
      route: "/projeler",
      title: "Projeler | DekoDizayn",
      description: "DekoDizayn tarafından tamamlanan seçili mimari ve dekorasyon projeleri.",
      isPlaceholder: true,
    },
    "/hakkimizda": {
      route: "/hakkimizda",
      title: "Hakkımızda | DekoDizayn",
      description: "DekoDizayn'ın çalışma yaklaşımı, işçilik anlayışı ve hizmet bölgesi.",
      isPlaceholder: true,
    },
    "/iletisim": {
      route: "/iletisim",
      title: "İletişim | DekoDizayn",
      description: "DekoDizayn ile WhatsApp, telefon veya e-posta üzerinden iletişime geçin.",
      isPlaceholder: true,
    },
  },
  contact: {
    whatsapp: {
      kind: "whatsapp",
      label: "WhatsApp",
      value: null,
      isPlaceholder: true,
    },
    phone: {
      kind: "phone",
      label: "Telefon",
      value: null,
      isPlaceholder: true,
    },
    email: {
      kind: "email",
      label: "E-posta",
      value: null,
      isPlaceholder: true,
    },
  },
  socialLinks: [],
} as const satisfies SiteConfig;
