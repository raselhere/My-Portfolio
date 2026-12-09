import type { PublicationData } from "@/types"

export const publicationsData: PublicationData[] = [
  {
    title: "A Resource-Efficient Deepfake Images Detection Pipeline Utilizing Lightweight CNNs",
    status: "Accepted, 2026",
    authors:
      "Rasel Ahmed Raju, Zeba Tashin Oeeshee, MD. Rakibul Islam Reshad, and Muhammad Shafayat Oshman",
    description:
      "Fine-tuned an 11.1M-parameter ResNet-18 on 190,000 facial images using PyTorch, achieving 98.2% fake recall, 84.06% test accuracy, and 0.9288 AUC-ROC. The verification pipeline uses a Gradio interface and delivers approximately 40 ms GPU inference per image.",
  },
]
