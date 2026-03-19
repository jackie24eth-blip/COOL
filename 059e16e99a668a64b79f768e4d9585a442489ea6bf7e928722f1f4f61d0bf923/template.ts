import { readFileSync } from "node:fs";
import { join } from "node:path";
import { Template } from "e2b";

const dockerfileContent = readFileSync(
  join(import.meta.dirname, "e2b.Dockerfile"),
  "utf8"
);

export const template = Template().fromDockerfile(dockerfileContent);
