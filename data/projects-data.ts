import type { ProjectData } from "@/types"

export const projectsData: ProjectData[] = [
  {
    title: "PASMA - Personalised AI-powered Smart Medical Assistant",
    description:
      "Built a full-stack medical assistant with RESTful APIs, machine-learning inference for disease prediction, personalized health workflows, and PostgreSQL storage for patient data and diagnostic results.",
    technologies: ["Python", "Flask", "PostgreSQL", "HTML", "CSS", "Machine Learning"],
    github: "https://github.com/raselhere/PASMA-Personalised-AI-Powered-Smart-Medical-Assistant-",
    image: "/images/githubProject.png",
  },
  {
    title: "Sign Language Detection System",
    description:
      "Developed a CNN-based hand-gesture recognition model with live video processing and real-time classification, exposed through a Flask API.",
    technologies: ["Python", "TensorFlow", "OpenCV", "Flask", "Computer Vision"],
    github: "https://github.com/raselhere/Sign_Language_Detection",
    image: "/images/githubProject.png",
  },
  {
    title: "Deepfake Detection System",
    description:
      "Developed and evaluated deep-learning models for manipulated and AI-generated facial media, comparing CNN and Vision Transformer architectures on image and video data.",
    technologies: ["Python", "PyTorch", "OpenCV", "CNN", "Vision Transformers"],
    github: "https://github.com/raselhere/Fake-Photo-Detection-using-Deep-Fake",
    image: "/images/githubProject.png",
  },
]
