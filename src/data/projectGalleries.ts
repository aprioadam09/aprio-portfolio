import type { ProjectGalleryItem } from "@/types/portfolio";

export const PROJECT_GALLERIES: Record<string, ProjectGalleryItem[]> = {
  "cacnet-edge": [
    {
      src: "/projects/cacnet-edge.webp",
      caption: {
        en: "Before (input), KCM composition heatmap, and Auto-Cropped output pipeline.",
        id: "Alur Before (input), heatmap KCM komposisi, dan hasil Auto-Crop.",
      },
    },
    {
      src: "/projects/gallery/cacnet-semhas-arch.webp",
      caption: {
        en: "Lightweight CACNet architecture replacing VGG-16 with edge CNN backbones.",
        id: "Arsitektur Lightweight CACNet mengganti VGG-16 dengan backbone CNN ringan.",
      },
    },
    {
      src: "/projects/gallery/cacnet-semhas-bench.webp",
      caption: {
        en: "Quantization and edge deployment benchmarks across Laptop, Raspberry Pi 5, and Android.",
        id: "Benchmark kuantisasi dan deployment edge di Laptop, Raspberry Pi 5, dan Android.",
      },
    },
    {
      src: "/projects/gallery/cacnet-4panel.webp",
      caption: {
        en: "4-panel composition evaluation showing input, KCM heatmap, crop box, and cropped result.",
        id: "Evaluasi 4 panel menampilkan input, heatmap KCM, kotak crop, dan hasil akhir.",
      },
    },
  ],
  "sibi-detector": [
    {
      src: "/projects/sibi-detector.webp",
      caption: {
        en: "Live SIBI hand gesture recognition interface predicting letters into sentences.",
        id: "Antarmuka deteksi gestur tangan SIBI real-time yang merangkai huruf jadi kalimat.",
      },
    },
    {
      src: "/projects/gallery/sibi-aprio-demo-2.webp",
      caption: {
        en: "Web camera demo with adjustable confidence threshold, cooldown, and guide toggles.",
        id: "Demo kamera web dengan pengatur threshold kepercayaan, jeda, dan mode tuntun.",
      },
    },
    {
      src: "/projects/gallery/sibi-dataset-collage.webp",
      caption: {
        en: "Preview of the custom SIBI A-Z hand gesture dataset published on Kaggle.",
        id: "Preview dataset gestur tangan SIBI A-Z buatan tim yang dipublikasikan di Kaggle.",
      },
    },
  ],
  "facial-attribute-bot": [
    {
      src: "/projects/facial-attribute-bot.webp",
      caption: {
        en: "Autonomous ROPI robot deployed live at Pluit Village Mall during competition testing.",
        id: "Robot otonom ROPI beroperasi langsung di Pluit Village Mall saat pengujian lomba.",
      },
    },
    {
      src: "/projects/gallery/ropi-award-stage.webp",
      caption: {
        en: "2nd Place awarding stage at AI & Robotic Innovation Expo 2024 (IAIS & Sari Teknologi).",
        id: "Panggung penyerahan Juara 2 di AI & Robotic Innovation Expo 2024 (IAIS & Sari Teknologi).",
      },
    },
    {
      src: "/projects/gallery/ropi-metrics.webp",
      caption: {
        en: "Training accuracy and confusion heatmaps for gender, age, and emotion CNN models.",
        id: "Grafik akurasi dan heatmap evaluasi model CNN untuk gender, usia, dan emosi.",
      },
    },
  ],
  "corporate-spy": [
    {
      src: "/projects/corporate-spy.webp",
      caption: {
        en: "Multiplayer lobby screen supporting 4-letter room codes and moderator controls.",
        id: "Layar lobby multiplayer dengan kode room 4 huruf dan mode moderator.",
      },
    },
  ],
  "11th-intake": [
    {
      src: "/projects/11th-intake.webp",
      caption: {
        en: "Hero Polaroid wall showcasing the 11th Intake SMAN Sumatera Selatan digital yearbook.",
        id: "Dinding Polaroid utama buku tahunan digital 11th Intake SMAN Sumatera Selatan.",
      },
    },
    {
      src: "/projects/gallery/11th-intake-collage.webp",
      caption: {
        en: "House profile collage and alumni archive gallery deployed live on Vercel.",
        id: "Kolase profil house dan galeri arsip alumni yang live di Vercel.",
      },
    },
  ],
  "iot-weather-station": [
    {
      src: "/projects/iot-weather-station.webp",
      caption: {
        en: "Live Node-RED dark weather station dashboard monitoring campus sensor telemetry.",
        id: "Dashboard gelap Node-RED memantau telemetri sensor cuaca kampus secara real-time.",
      },
    },
    {
      src: "/projects/gallery/iot-forecast-history.webp",
      caption: {
        en: "Weather forecast map and historical temperature/humidity charts stored in SQLite on AWS EC2.",
        id: "Peta prakiraan cuaca dan grafik historis suhu/kelembapan tersimpan di SQLite pada AWS EC2.",
      },
    },
    {
      src: "/projects/gallery/iot-architecture.webp",
      caption: {
        en: "End-to-end IoT architecture connecting ESP32 sensors, MQTT broker, Node-RED, and cloud storage.",
        id: "Arsitektur IoT end-to-end menghubungkan sensor ESP32, broker MQTT, Node-RED, dan cloud.",
      },
    },
  ],
  "remotion-video": [
    {
      src: "/projects/remotion-video.webp",
      caption: {
        en: "Code-driven VS Code lyric motion graphic rendered at 60fps with Remotion and Shiki.",
        id: "Animasi video lirik bergaya VS Code yang di-render 60fps dengan Remotion dan Shiki.",
      },
    },
    {
      src: "/projects/gallery/remotion-recap-2026.webp",
      caption: {
        en: "Automated vertical 60fps year-in-review story composition rendered programmatically.",
        id: "Komposisi video recap tahunan vertikal 60fps yang di-render secara programatik.",
      },
    },
  ],
  "plc-codesys": [
    {
      src: "/projects/plc-codesys.webp",
      caption: {
        en: "CODESYS PLC ladder visualization for the Automatic Gate & Garage control system.",
        id: "Visualisasi ladder PLC CODESYS untuk sistem kontrol Gerbang & Garasi Otomatis.",
      },
    },
    {
      src: "/projects/gallery/plc-codesys-uas.webp",
      caption: {
        en: "Industrial Crusher & Railway Crossing PLC simulation linked with Arduino Modbus TCP.",
        id: "Simulasi PLC Crusher Industri & Palang Kereta terhubung ke Arduino lewat Modbus TCP.",
      },
    },
  ],
  "find-your-4": [
    {
      src: "/projects/find-your-4.webp",
      caption: {
        en: "Physical hardware Connect-4 traffic rule quiz built with Arduino, NeoPixel LEDs, and DFPlayer.",
        id: "Perangkat fisik kuis rambu lalu lintas Connect-4 berbasis Arduino, NeoPixel LED, dan DFPlayer.",
      },
    },
  ],
  "pacman-oop": [
    {
      src: "/projects/pacman-oop.webp",
      caption: {
        en: "Original Processing (Java) 2D Pac-Man OOP clone with 25x23 maze and 272 coins.",
        id: "Game 2D Pac-Man OOP asli berbasis Processing (Java) dengan labirin 25x23 dan 272 koin.",
      },
    },
  ],
  "socket-world-data": [
    {
      src: "/projects/socket-world-data.webp",
      caption: {
        en: "Python TCP server and client terminal querying world-data-2023.csv over localhost:8080.",
        id: "Terminal server dan client Python TCP yang melakukan query world-data-2023.csv di localhost:8080.",
      },
    },
  ],
};
