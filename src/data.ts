export const owner = "Gabril Cahya Lukita";
export const company = "PT AJ Central Asia Raya";
export const github = "https://github.com/gabrillukita1";
export const linkedin = "https://www.linkedin.com/in/gabrilcahyalukita/";
export const email = "gabrillukita@gmail.com";
export const sections = ["about", "experience", "skills", "projects"] as const;
export const projects = [
  {
    id: "cico",
    name: "CiCo",
    url: github + "/CiCo",
    stack: ["Flutter", "Dart", "Firebase"],
  },
  {
    id: "buku",
    name: "Buku Usaha Ibu",
    url: github + "/buku-usaha-ibu",
    stack: ["React", "Vite", "Tailwind CSS", "shadcn/ui", "i18next"],
  },
] as const;
