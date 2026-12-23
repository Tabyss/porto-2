export interface Work {
  id: string;
  title: string;
  category: "WEB DEV" | "AI" | "IOT";
  tags: string[];
  tech: string[];
  shortDesc: string;
  fullDesc: string;
  hasImage: boolean;
  image: string
}

export const worksData: Work[] = [
  {
    id: "project-1",
    title: "ZENREADER",
    category: "WEB DEV",
    tags: ["WEB DEV", "AI"],
    tech: ["REACT JS", "NEXT JS"],
    shortDesc: "Aplikasi pembaca EPUB dengan penyimpanan lokal dan sinkronisasi cloud.",
    fullDesc: "Proyek ini bertujuan untuk menciptakan pengalaman membaca yang mulus tanpa interupsi, menggunakan teknologi web modern untuk performa yang setara dengan aplikasi native.",
    hasImage: true,
    image: "https://placehold.co/600x400"
  },
  {
    id: "project-2",
    title: "CARAVAN",
    category: "WEB DEV",
    tags: ["WEB DEV"],
    tech: ["REACT JS", "FASTAPI"],
    shortDesc: "Game simulasi web dengan sistem inventaris dan ekonomi dinamis.",
    fullDesc: "Sistem inventaris interaktif yang dibangun dengan drag-and-drop mechanics dan backend berbasis Python untuk kalkulasi pasar secara real-time.",
    hasImage: false,
    image: "https://placehold.co/600x400"
  },
  {
    id: "project-3",
    title: "PETASE AI",
    category: "AI",
    tags: ["AI"],
    tech: ["PYTHON", "PYTORCH"],
    shortDesc: "Pipeline AI untuk menemukan mutasi penstabil enzim pengurai plastik.",
    fullDesc: "Menggunakan Graph Neural Networks untuk memprediksi struktur protein dan stabilitas termodinamika pada mutasi spesifik.",
    hasImage: false,
    image: "https://placehold.co/600x400"
  },
  {
    id: "project-4",
    title: "SMART HUB",
    category: "IOT",
    tags: ["IOT", "WEB DEV"],
    tech: ["ESP32", "NODE JS"],
    shortDesc: "Dashboard pemantauan telemetri sensor secara real-time.",
    fullDesc: "Dashboard ini menerima data dari mikrokontroler melalui protokol MQTT dan menampilkannya dalam grafik interaktif.",
    hasImage: false,
    image: "https://placehold.co/600x400"
  },
  {
    id: "project-4",
    title: "SMART HUB",
    category: "IOT",
    tags: ["IOT", "WEB DEV"],
    tech: ["ESP32", "NODE JS"],
    shortDesc: "Dashboard pemantauan telemetri sensor secara real-time.",
    fullDesc: "Dashboard ini menerima data dari mikrokontroler melalui protokol MQTT dan menampilkannya dalam grafik interaktif.",
    hasImage: false,
    image: "https://placehold.co/600x400"
  },
  {
    id: "project-4",
    title: "SMART HUB",
    category: "IOT",
    tags: ["IOT", "WEB DEV"],
    tech: ["ESP32", "NODE JS"],
    shortDesc: "Dashboard pemantauan telemetri sensor secara real-time.",
    fullDesc: "Dashboard ini menerima data dari mikrokontroler melalui protokol MQTT dan menampilkannya dalam grafik interaktif.",
    hasImage: false,
    image: "https://placehold.co/600x400"
  },
  {
    id: "project-4",
    title: "SMART HUB",
    category: "IOT",
    tags: ["IOT", "WEB DEV"],
    tech: ["ESP32", "NODE JS"],
    shortDesc: "Dashboard pemantauan telemetri sensor secara real-time.",
    fullDesc: "Dashboard ini menerima data dari mikrokontroler melalui protokol MQTT dan menampilkannya dalam grafik interaktif.",
    hasImage: false,
    image: "https://placehold.co/600x400"
  },
];