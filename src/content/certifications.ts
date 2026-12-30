export type Certification = {
  group: "Cisco Networking Academy" | "Digital Talent Program";
  title: string; provider: string; date?: string; description: string;
  signatory?: string; certId?: string; verifyUrl?: string; verifyLabel?: string;
};

const netacad = "Cisco Networking Academy" as const;
const verify = (id: string) => `https://www.netacad.com/recognitions/verify/${id}`;

const dtp = (title: string, date: string): Certification => ({
  group: "Digital Talent Program", title, date,
  provider: "Digital Talent Program: MINICT, IHS, Cornerstone and ICT Chamber",
  description: "Certificate of completion.",
  verifyUrl: "https://ihuzo.rw/verify/certificate", verifyLabel: "Verification page (iHUZO)",
});

// Newest first within each group.
export const certifications: Certification[] = [
  { group: netacad, title: "Endpoint Security", provider: "CyberHub Academy", date: "29 December 2026",
    signatory: "Instructor: Raymond NDACYAYISABA", certId: "570f79d9-3068-4acd-8314-e789035c386e",
    verifyUrl: verify("570f79d9-3068-4acd-8314-e789035c386e"),
    description: "Course completion covering endpoint protection and security fundamentals." },
  { group: netacad, title: "Cybersecurity Essentials", provider: "CyberHub Academy", date: "21 December 2026",
    signatory: "Instructor: Raymond NDACYAYISABA", certId: "1cd2ae87-4f4c-413c-b40c-a2b9b01461f6", verifyUrl: verify("1cd2ae87-4f4c-413c-b40c-a2b9b01461f6"),
    description: "Course completion covering core cybersecurity concepts and defences." },
  { group: netacad, title: "Networking Basics", provider: "CyberHub Academy", date: "23 November 2026",
    signatory: "Instructor: Raymond NDACYAYISABA", certId: "1d44473a-c5a3-4878-a857-a0e066d610ad", verifyUrl: "https://www.credly.com/badges/72a0bd18-c761-4b58-b504-6b4a21449ebc/public_url",
    description: "Course completion covering networking fundamentals." },
  { group: netacad, title: "DevNet Associate", provider: "October 6 University-ITPro", date: "6 May 2026",
    signatory: "Instructor: Abdelrahman Orafy", certId: "40348765-0312-48f9-aecc-bf2f1aa0fc63", verifyUrl: "https://www.credly.com/badges/4b13bf7c-6551-4ad6-ada0-0fd63263ef4f/public_url",
    description: "Course completion covering software development, APIs and network automation. Separate from Cisco's proctored certification exam." },
  { group: netacad, title: "Junior Cybersecurity Analyst Career Path Exam", provider: "Networking Academy", date: "19 February 2025",
    signatory: "Director: Lynn Bloomer", description: "Exam completion for the entry-level cybersecurity analyst career path." },
  { group: netacad, title: "Digital Awareness", provider: "Networking Academy", date: "12 February 2025",
    signatory: "Director: Lynn Bloomer", description: "Course completion." },
  { group: netacad, title: "Cyber Threat Management", provider: "Networking Academy", date: "27 December 2024",
    signatory: "Director: Lynn Bloomer", certId: "cf0fc913-2fcb-4fc9-95cf-46cb2719142b", verifyUrl: "https://www.credly.com/badges/e654d7e1-7600-43bc-a5ad-b1461639c03b/public_url",
    description: "Course completion covering how organisations manage cyber threats and risk." },
  { group: netacad, title: "Computer Hardware Basics", provider: "Cisco",
    description: "Course completion covering how computers and mobile devices work, with basic assembly, upgrading and troubleshooting.",
    verifyUrl: "https://www.credly.com/badges/e951ef6d-c6bc-4148-9b23-7c844857d2bf/public_url" },
  dtp("Cyber Security: Advanced", "15 December 2025"),
  dtp("Cyber Security: Intermediate", "15 December 2025"),
  dtp("Cyber Security: Beginner", "19 November 2025"),
  dtp("Cyber Security Risks and Social Media", "11 October 2025"),
];

export const pending = ["Introduction to Modern AI"];
