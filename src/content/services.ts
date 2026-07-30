import type { Service } from "@/types/content";

export const services = [
  {
    id: "architectural-design",
    number: "01",
    title: "Mimari Tasarım ve Projelendirme",
    summary: "İhtiyaçları uygulanabilir mimari çözümlere dönüştüren tasarım süreci.",
    description: "Hizmet kapsamı müşteri içeriğiyle tamamlanacaktır.",
    scopes: [],
    projectCategory: "mimari-tasarim",
    isPlaceholder: true,
  },
  {
    id: "turnkey-decoration",
    number: "02",
    title: "Anahtar Teslim İç ve Dış Dekorasyon",
    summary: "Tasarım, malzeme ve uygulamayı tek noktadan yöneten dönüşüm hizmeti.",
    description: "Hizmet kapsamı müşteri içeriğiyle tamamlanacaktır.",
    scopes: [],
    projectCategory: "dekorasyon",
    isPlaceholder: true,
  },
  {
    id: "renovation",
    number: "03",
    title: "Konut ve İş Yeri Tadilat İşleri",
    summary: "Mevcut mekânları yeni ihtiyaçlara göre yenileyen planlı tadilat hizmeti.",
    description: "Hizmet kapsamı müşteri içeriğiyle tamamlanacaktır.",
    scopes: [],
    projectCategory: "tadilat",
    isPlaceholder: true,
  },
  {
    id: "facade-and-construction",
    number: "04",
    title: "Cephe Giydirme ve İnşaat Uygulamaları",
    summary: "Yapının görünümünü ve dayanımını birlikte ele alan uygulama hizmeti.",
    description: "Hizmet kapsamı müşteri içeriğiyle tamamlanacaktır.",
    scopes: [],
    projectCategory: "cephe-insaat",
    isPlaceholder: true,
  },
] as const satisfies readonly Service[];
