import type { AiLabDemoId, TemPadAppId } from "@/context/TemPadContext";
import { profileData } from "@/data/profile";
import { projectArchiveItems } from "@/data/projects";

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

  return {
    lines: [`Unknown command: "${input}". Type "help" for available commands.`],
    sfx: "beep",
  };
}
