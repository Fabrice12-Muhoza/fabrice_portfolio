export type Project = {
  slug: string; title: string; org?: "Mildev"; status: string; summary: string; role: string;
  overview: string[]; stack: string[]; architecture: string[]; repo?: string;
  implemented: string[]; planned: string[]; lessons: string[];
  /** Put images in /public/projects and list them here. */
  screenshots: { src: string; alt: string; width: number; height: number }[];
  output?: string; why?: string; contributions?: string[];
};

const mildevRole = "I represent Mildev and, as part of the team, contributed to the work listed under My contribution.";
const contributions = ["Architecture design", "Backend and API development", "Interface development", "Hosting and monitoring setup", "Security testing", "Documentation", "Presenting the project to partners"];

export const projects: Project[] = [
  { slug: "network-traffic-analysis", title: "Network Traffic Analysis", status: "In development",
    summary: "A Python tool that reads packet exports and reports protocols, ports and the busiest addresses.",
    role: "Author. Independent project.",
    overview: [
      "The analyzer reads a CSV export of packet fields (the format TShark produces) and writes a Markdown report: packet and byte totals, protocol mix, top source and destination addresses, and observed transport ports.",
      "It summarises traffic. It does not decide whether traffic is malicious.",
    ],
    stack: ["Python 3.9.6", "csv / collections (standard library)", "unittest", "TShark CSV format", "Git"],
    architecture: ["Packet capture", "TShark CSV export", "analyze_csv(): parse and count", "create_report(): write Markdown"],
    repo: "https://github.com/Fabrice12-Muhoza/cybersecurity-engineering-portfolio/tree/main/projects/01-network-traffic-analysis",
    implemented: ["CSV column validation", "Packet and byte totals", "Protocol distribution", "Top source and destination addresses", "Port counts", "Markdown report", "5 unit tests"],
    planned: ["Traffic visualisation", "Suspicious-traffic indicators", "DNS and HTTP analysis", "More sample datasets"],
    lessons: [
      "A dominant-source test needed extra debugging during development. The published test for it now passes.",
      "Stating what a report cannot conclude is part of the analysis.",
      "Small known samples make results easy to check by hand.",
    ],
    screenshots: [
      {
        src: "/projects/network-traffic-analysis/12-login.png",
        alt: "CYBERWOLF SOC dashboard login screen",
        width: 1560,
        height: 1220,
      },
      {
        src: "/projects/network-traffic-analysis/13-authenticated-overview.png",
        alt: "CYBERWOLF SOC authenticated network traffic analysis overview",
        width: 1560,
        height: 1220,
      },
    ],
    output: "Total packets: 4\nTotal captured bytes: 420\nProtocols: DNS 2, TCP 2\nTop source: 192.168.1.10 (3 packets)" },
  { slug: "rwanda-health-information-exchange", why: "Care suffers when health records cannot follow the patient. Exchanging them safely means knowing who is asking, limiting what they see and being able to audit it, which is why identity and monitoring belong in the design from the start.", title: "Rwanda Health Information Exchange", org: "Mildev", contributions, status: "Mildev initiative",
    summary: "A healthcare information exchange initiative designed around secure interoperability.",
    role: "Developed by the Mildev development team. " + mildevRole,
    overview: ["RHIE is a Mildev team project exploring how health information can be exchanged securely between systems. It is an initiative; this page does not claim a live deployment or any official adoption."],
    stack: ["FastAPI", "Keycloak", "PostgreSQL", "Redis", "Prometheus", "Grafana"],
    architecture: ["API layer (FastAPI)", "Identity and access (Keycloak)", "Data and cache (PostgreSQL, Redis)", "Monitoring (Prometheus, Grafana)"],
    implemented: [], planned: ["Feature status to be confirmed by the Mildev team"], lessons: [], screenshots: [] },
  { slug: "stockflow", why: "Hotels lose time and money when stock records and shelves disagree. A shared, current view of what came in, what was used and what is running low helps staff act before something runs out.", title: "StockFlow", org: "Mildev", contributions, status: "Feature status to be confirmed",
    summary: "Hotel inventory management, initially targeting Epic Hotel Nyagatare.",
    role: "Developed under Mildev. " + mildevRole,
    overview: ["StockFlow is aimed at helping hotels keep track of stock. The initial target is Epic Hotel Nyagatare, Rwanda, with possible expansion to other hotels. A target is not a confirmed customer or deployment."],
    stack: [], architecture: [], implemented: [],
    planned: ["Inventory management", "Stock monitoring", "Product tracking", "Inventory dashboards", "Reporting and operational insights"],
    lessons: [], screenshots: [] },
  { slug: "freshchain", why: "Food moves through many hands. Recording where a product is and how long it has been there can help reduce waste and make problems easier to trace.", title: "FreshChain", org: "Mildev", contributions, status: "Concept",
    summary: "A food supply chain visibility initiative.", role: "Mildev initiative. " + mildevRole,
    overview: ["FreshChain explores better visibility of food as it moves through a supply chain."],
    stack: [], architecture: [], implemented: [],
    planned: ["Supply chain visibility", "Product tracking", "Inventory management", "Digital dashboards", "Operational monitoring"],
    lessons: [], screenshots: [] },
  { slug: "mildsec-ai", why: "AI can help organise testing work and explain findings, but authorisation, scope and human review must stay in charge. A tool like this is only useful if it is safe to trust.", title: "MildSec AI", org: "Mildev", contributions, status: "Under development",
    summary: "An initiative exploring AI-assisted penetration testing.", role: "Mildev initiative. " + mildevRole,
    overview: ["MildSec AI explores how AI can assist authorised penetration testing. It is under development and is not a finished commercial product."],
    stack: [], architecture: [], implemented: [], planned: ["AI-assisted support for authorised penetration testing workflows"], lessons: [], screenshots: [] },
];
