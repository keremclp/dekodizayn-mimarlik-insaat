import type { ProcessStep, TrustMetric } from "@/types/content";

export const processSteps = [
  {
    id: "discovery",
    number: "01",
    title: "Keşif ve İhtiyaç Analizi",
    description: "Süreç açıklaması müşteri içeriğiyle tamamlanacaktır.",
    isPlaceholder: true,
  },
  {
    id: "design",
    number: "02",
    title: "Tasarım ve Planlama",
    description: "Süreç açıklaması müşteri içeriğiyle tamamlanacaktır.",
    isPlaceholder: true,
  },
  {
    id: "implementation",
    number: "03",
    title: "Uygulama",
    description: "Süreç açıklaması müşteri içeriğiyle tamamlanacaktır.",
    isPlaceholder: true,
  },
  {
    id: "handover",
    number: "04",
    title: "Kontrol ve Teslim",
    description: "Süreç açıklaması müşteri içeriğiyle tamamlanacaktır.",
    isPlaceholder: true,
  },
] as const satisfies readonly ProcessStep[];

export const trustMetrics = [] as const satisfies readonly TrustMetric[];
