// ── Single source of truth for projects (home shows the first 3) ──
export interface Project {
  name: string;
  year: string;
  desc: string;
  tags: string[];
  repo?: string | null;
  live?: string | null;
}

// newest first
export const PROJECTS: Project[] = [
  {
    name: "CarbonTrace",
    year: "2026",
    desc: "My final-year project: upload electricity and fuel records, calculate Scope 1 and Scope 2 emissions, and export a BRSR Core-aligned PDF report.",
    tags: ["React", "FastAPI", "PostgreSQL"],
    repo: "https://github.com/PlatypusPus/CarbonMonitor",
    live: null,
  },
  {
    name: "SHROOMCAST",
    year: "2026",
    desc: "Flood forecasts for 109 South Florida places up to 24 hours ahead. It explains what drives each forecast, ranks where to respond first, and sends email or WhatsApp alerts. Won the Coastal Intelligence Track at Singularity Hackathon 2026.",
    tags: ["Python", "LightGBM", "SHAP"],
    repo: "https://github.com/PlatypusPus/MushroomEmpire",
    live: null,
  },
  {
    name: "WADR",
    year: "2026",
    desc: "A search engine for documents shared in WhatsApp chats: PDFs, Office files, photographed pages and voice notes. Hybrid BM25 and dense search, with OCR and Whisper transcription.",
    tags: ["Python", "PostgreSQL", "Whisper"],
    repo: "https://github.com/PlatypusPus/Whatsapp-Document-Retrival",
    live: null,
  },
  {
    name: "MusicBot",
    year: "2026",
    desc: "A Discord music bot with slash commands. Plays from YouTube and accepts Spotify or Apple Music links.",
    tags: ["discord.js", "Lavalink", "Docker"],
    repo: "https://github.com/PlatypusPus/MusicBot",
    live: null,
  },
  {
    name: "Medical Image Reasoning",
    year: "2026",
    desc: "A teaching tool for Digital Image Processing: 15 classical DIP techniques you can run on your own images, plus retinal disease classification from a model that runs in the browser.",
    tags: ["OpenCV", "TensorFlow", "HTML"],
    repo: "https://github.com/PlatypusPus/DIpPBL",
    live: "https://dippbl.onrender.com/",
  },
  {
    name: "Schizo Chat",
    year: "2024",
    desc: "An experimental real-time chat app with a deliberately unconventional interface, built for loose, fast conversation. Won 1st place at GDSC Tech Winter Break.",
    tags: ["ReactJS", "NodeJS", "MongoDB"],
    repo: "https://github.com/PlatypusPus/Tech-Winter-Break-app",
    live: "https://schizo-vuhd.onrender.com/",
  },
];
