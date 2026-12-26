export const site = {
  name: "Fabrice MUHOZA",
  title: "Cybersecurity & Network Engineering",
  headline: "Building secure networks and dependable digital systems.",
  intro: "I'm Fabrice MUHOZA, an information technology student focused on cybersecurity, network security, and secure infrastructure. I use Python and Linux to investigate network activity, automate analysis, and build practical solutions for real-world environments.",
  availability: "Open to internships and entry-level opportunities",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  photo: { src: "/fabrice-muhoza.jpg", width: 1086, height: 1448, alt: "Portrait of Fabrice MUHOZA" },
  github: "https://github.com/Fabrice12-Muhoza",
  githubUser: "Fabrice12-Muhoza",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "fabricemuhoza005@gmail.com",
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://linkedin.com/in/muhoza-fabrice-48907627b",
  /** Put your CV in /public and set e.g. "/fabrice-muhoza-cv.pdf" */
  cvFile: "/fabrice-muhoza-cv.pdf" as string,
};

export const nav = [
  ["/", "Home"], ["/about", "About"], ["/skills", "Skills"], ["/certifications", "Certifications"],
  ["/projects", "Projects"], ["/lab", "Lab"], ["/experience", "Experience"], ["/blog", "Blog"], ["/contact", "Contact"],
] as const;
