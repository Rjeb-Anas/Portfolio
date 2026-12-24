export const presentations = [
  {
    id: "net", title: "L’essentiel des réseaux", field: "Réseaux",
    description: "Suivre un paquet, calculer un sous-réseau IPv4 ou IPv6 et comprendre les ports avec 24 leçons et 8 ateliers interactifs.",
    tech: ["TCP/IP", "IPv6", "VLAN"],
    demo: "https://rjeb-anas.github.io/Reseaux-Essentiels/", repo: "Reseaux-Essentiels",
  },
  {
    id: "crypto", title: "Hachage & chiffrement", field: "Cryptographie",
    description: "Vérifier l’intégrité d’un fichier et chiffrer un message dans un cours interactif avec quatre simulations et six exercices corrigés.",
    tech: ["Web Crypto", "SHA-256", "AES-GCM"],
    demo: "https://rjeb-anas.github.io/Hachage-Chiffrement/", repo: "Hachage-Chiffrement",
  },
  {
    id: "ssh", title: "SSH & Telnet", field: "Sécurité réseau",
    description: "Comparer les échanges en clair de Telnet aux échanges chiffrés de SSH et apprendre à vérifier l’identité du serveur.",
    tech: ["React", "SSH", "Telnet"],
    demo: "https://rjeb-anas.github.io/SSH-Telnet-Protocols/", repo: "SSH-Telnet-Protocols",
  },
  {
    id: "stp", title: "Simulateur VLAN & STP", field: "Réseaux",
    description: "Observer comment les commutateurs évitent les boucles et réagissent à une panne grâce à quatre simulations interactives.",
    tech: ["JavaScript", "VLAN", "STP"],
    demo: "https://rjeb-anas.github.io/STP-Protocol/", repo: "STP-Protocol",
  },
];

export const selected = [
  {
    id: "fic", title: "File Integrity Checker", field: "Cybersécurité",
    description: "Cet outil compare les empreintes SHA-256 de deux fichiers et signale toute différence, même si un seul octet a changé.",
    tech: ["PHP", "JavaScript", "SHA-256"],
    demo: "https://fic.ct.ws/", repo: "FIC",
  },
  {
    id: "patrimoine", title: "Patrimoine", field: "Développement web",
    description: "Ce catalogue permet de filtrer les monuments par ville, pays ou catégorie, puis de consulter la fiche illustrée de chaque lieu.",
    tech: ["PHP", "MySQL", "JavaScript"],
    demo: "https://patrimoine.ct.ws/", repo: "Patrimoine",
  },
];

export const others = [
  {
    title: "ClubConnect", description: "Découverte des clubs et des activités étudiantes de la FST de Fès.",
    demo: "https://clubconnect.site.je/",
  },
  {
    title: "ESC", description: "Portail de conférence scientifique sous WordPress, avec programme et espace de soumission.",
    demo: "https://studora.site.je/",
  },
  {
    title: "Portfolio personnel", description: "Ce site, développé avec React et Vite, puis publié sur GitHub Pages.",
    repo: "Portfolio",
  },
];
