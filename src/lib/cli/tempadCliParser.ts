import type { AiLabDemoId, TemPadAppId } from "@/context/TemPadContext";
import { profileData } from "@/data/profile";
import { projectArchiveItems } from "@/data/projects";
import { WORLD_DATA_2023 } from "@/data/worldData2023";

export interface CliResult {
  lines: string[];
  clear?: boolean;
  switchApp?: TemPadAppId;
  switchDemo?: AiLabDemoId;
  downloadCv?: boolean;
  sfx?: "confirm" | "beep" | "prune";
}

export function executeTempadCommand(rawInput: string): CliResult {
  const input = rawInput.trim();
  const cmd = input.toLowerCase();

  if (!cmd) return { lines: [] };

  if (cmd === "clear" || cmd === "cls") {
    return { lines: [], clear: true, sfx: "beep" };
  }

  if (cmd === "help" || cmd === "?") {
    return {
      lines: [
        "AVAILABLE COMMANDS:",
        "  help          Show this command reference",
        "  whoami        Display variant designation and role",
        "  ls projects   List all archived project files",
        "  open cacnet   Launch CACNet ONNX in AI Lab",
        "  open sibi     Launch SIBI MediaPipe in AI Lab",
        "  open rag      Launch Local RAG Simulator in AI Lab",
        "  open files    Open Archive Explorer",
        "  open dossier  Open CV & Contact sheet",
        "  open config   Open System Audio & CRT settings",
        "  socket <name> Query World Data 2023 TCP server (add 'detail' for full metrics)",
        "  socket list   List sample indexed countries (195 total)",
        "  cv            Trigger CV PDF download",
        "  clear         Clear terminal output",
      ],
      sfx: "beep",
    };
  }

  if (cmd === "whoami") {
    return {
      lines: [
        `DESIGNATION : ${profileData.fullName}`,
        `SERIAL      : ${profileData.serial}`,
        `ROLE        : ${profileData.role.en}`,
        `LOCATION    : ${profileData.location}`,
        `EMAIL       : ${profileData.email}`,
      ],
      sfx: "confirm",
    };
  }

  if (cmd === "ls" || cmd === "ls projects" || cmd === "dir") {
    return {
      lines: [
        "INDEXED PROJECT ARCHIVES:",
        ...projectArchiveItems.map(
          (p) =>
            `  ${p.fileCode}  [${p.tier.toUpperCase().padEnd(8)}]  ${p.title.en}`,
        ),
      ],
      sfx: "beep",
    };
  }

  if (cmd === "open cacnet") {
    return {
      lines: ["ROUTING TO AI LAB -> FILE-01 LIGHTWEIGHT CACNET..."],
      switchApp: "ai-lab",
      switchDemo: "cacnet",
      sfx: "confirm",
    };
  }

  if (cmd === "open sibi") {
    return {
      lines: ["ROUTING TO AI LAB -> FILE-02 SIBI DETECTOR..."],
      switchApp: "ai-lab",
      switchDemo: "sibi",
      sfx: "confirm",
    };
  }

  if (cmd === "open rag") {
    return {
      lines: ["ROUTING TO AI LAB -> FILE-03 LOCAL RAG SIMULATOR..."],
      switchApp: "ai-lab",
      switchDemo: "rag",
      sfx: "confirm",
    };
  }

  if (cmd === "open files" || cmd === "open archive") {
    return {
      lines: ["OPENING ARCHIVE EXPLORER..."],
      switchApp: "files",
      sfx: "confirm",
    };
  }

  if (cmd === "open dossier") {
    return {
      lines: ["OPENING VARIANT DOSSIER..."],
      switchApp: "dossier",
      sfx: "confirm",
    };
  }

  if (cmd === "open config" || cmd === "open settings") {
    return {
      lines: ["OPENING SYSTEM CONFIG..."],
      switchApp: "config",
      sfx: "confirm",
    };
  }

  if (cmd === "cv" || cmd === "download cv") {
    return {
      lines: ["DISPATCHING CV_Aprio_Adam_Triansyah.pdf..."],
      downloadCv: true,
      sfx: "confirm",
    };
  }

  if (cmd === "616" || cmd === "616-004116-015236") {
    return {
      lines: [
        "EASTER EGG UNLOCKED // SERIAL 616-004116-015236",
        "  616    -> Sacred Main Universe",
        "  004116 -> Endgame 0:41:16 ('I love you 3000')",
        "  015236 -> Multiverse of Madness 1:52:36 ('I love you in every universe')",
      ],
      sfx: "confirm",
    };
  }

  if (cmd === "prune") {
    return {
      lines: [
        "RESET CHARGE ARMED... PRUNING BRANCH...",
        "ERROR: Prime portfolio timeline cannot be pruned. For All Time. Always.",
      ],
      sfx: "prune",
    };
  }

  if (cmd === "socket" || cmd === "socket help" || cmd === "worlddata") {
    return {
      lines: [
        "PYTHON TCP SOCKET DEMO // world-data-2023.csv (localhost:8080)",
        "  socket Indonesia          Query general country profile (TX: 2|1|Indonesia)",
        "  socket Japan detail       Query detailed telemetry + GDP/Life/CO2 (TX: 2|2|Japan)",
        "  socket list               Show sample indexed countries (195 total)",
      ],
      sfx: "beep",
    };
  }

  if (cmd === "socket list") {
    const sample = WORLD_DATA_2023.slice(0, 18)
      .map((r) => r.country)
      .join(", ");
    return {
      lines: [
        `[TCP 127.0.0.1:8080] CONNECTED -> TX: 1|1|ALL`,
        `INDEXED COUNTRIES (${WORLD_DATA_2023.length} total):`,
        `  ${sample}, ...`,
        `Try: socket Indonesia | socket Germany detail | socket Singapore`,
        `[TCP 127.0.0.1:8080] RX: END_OF_DATA`,
      ],
      sfx: "confirm",
    };
  }

  if (cmd.startsWith("socket ")) {
    const rest = input.slice(7).trim();
    const isDetail = /\s+detail$/i.test(rest);
    const queryName = rest.replace(/\s+detail$/i, "").trim();
    const qLower = queryName.toLowerCase();

    const exact = WORLD_DATA_2023.find((r) => r.country.toLowerCase() === qLower);
    const match =
      exact ??
      WORLD_DATA_2023.find((r) => r.country.toLowerCase().startsWith(qLower)) ??
      WORLD_DATA_2023.find((r) => r.country.toLowerCase().includes(qLower));

    if (!match) {
      return {
        lines: [
          `[TCP 127.0.0.1:8080] CONNECTED -> TX: 2|${isDetail ? "2" : "1"}|${queryName}`,
          `[SERVER] RX: "Data not found" -> END_OF_DATA`,
          `Tip: run "socket list" or try "socket Indonesia".`,
        ],
        sfx: "beep",
      };
    }

    const lines = [
      `[TCP 127.0.0.1:8080] CONNECTED -> TX: 2|${isDetail ? "2" : "1"}|${match.country}`,
      `[SERVER] Selected: One country | Type: ${isDetail ? "Details" : "General"}`,
      `  Country        : ${match.country}`,
      `  Capital        : ${match.capital}`,
      `  Region         : ${match.region} (${match.subRegion})`,
      `  Language       : ${match.language}`,
      `  Population     : ${match.population}`,
      `  Density        : ${match.density} /Km2`,
      `  Land Area      : ${match.landArea} Km2`,
      `  Calling / Curr : +${match.callingCode} | ${match.currency}`,
      `  Coordinates    : ${match.lat}, ${match.lon}`,
    ];
    if (isDetail) {
      lines.push(
        `  GDP            : ${match.gdp}`,
        `  Life Expect.   : ${match.lifeExpectancy} yrs`,
        `  CO2 Emissions  : ${match.co2}`,
      );
    }
    lines.push(`[TCP 127.0.0.1:8080] RX: END_OF_DATA`);
    return { lines, sfx: "confirm" };
  }

  return {
    lines: [`Unknown command: "${input}". Type "help" for available commands.`],
    sfx: "beep",
  };
}
