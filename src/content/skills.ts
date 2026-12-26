export type Level = "Learning" | "Developing" | "Practical Experience";
export type Skill = { name: string; level: Level; evidence?: string };

const repo = "Used in the network traffic analysis project";
const d = (name: string): Skill => ({ name, level: "Developing" });
const l = (name: string): Skill => ({ name, level: "Learning" });

/** Raise a level only when you can point to evidence. Docker and Wireshark are
 *  listed as "Learning": add them higher once a project demonstrates use. */
export const skillGroups: { name: string; skills: Skill[] }[] = [
  { name: "Networking", skills: [d("Computer networking"), d("TCP/IP"), d("Network infrastructure"), d("Network protocols"), { name: "Network troubleshooting", level: "Practical Experience", evidence: "Internship at King Faisal Hospital" }, d("Internet technologies")] },
  { name: "Cybersecurity", skills: [d("Network security"), d("Cybersecurity fundamentals"), d("Security analysis"), l("Threat detection fundamentals"), l("Endpoint security"), d("Information security"), { name: "Penetration testing fundamentals", level: "Practical Experience", evidence: "Internship at the National Cybersecurity Authority" }] },
  { name: "Programming", skills: [{ name: "Python", level: "Practical Experience", evidence: repo }, l("Bash fundamentals"), d("API development"), d("Software development fundamentals")] },
  { name: "Systems and tools", skills: [d("Linux"), l("Kali Linux"), { name: "Git and GitHub", level: "Practical Experience", evidence: "Public repository with commit history" }, l("PostgreSQL"), l("FastAPI"), l("Docker"), l("Wireshark")] },
];
