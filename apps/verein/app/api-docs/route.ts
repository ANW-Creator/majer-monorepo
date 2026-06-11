import { ApiReference } from "@scalar/nextjs-api-reference";
import fs from "fs";
import path from "path";

const specPath = path.join(
  process.cwd(),
  "..",
  "..",
  "Verein Digitale Bildung und Medienkompetenzen",
  "50-Technik",
  "openapi.yaml"
);
const spec = fs.readFileSync(specPath, "utf-8");

export const GET = ApiReference({
  spec: { content: spec },
  theme: "default",
  pageTitle: "MAJER Digitale Bildung — API",
  metaData: {
    title: "MAJER Digitale Bildung — API",
    description: "REST API für die Vereinsplattform MAJER Digitale Bildung e.V., Berlin-Wedding.",
  },
  hideDownloadButton: false,
});
