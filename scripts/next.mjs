import { readdir } from "node:fs/promises";
import { spawn } from "node:child_process";

// Check before Next's CLI has a chance to load dotenv files.
const forbidden = (await readdir(process.cwd())).filter((name) =>
  /^\.env(?:$|\.)/.test(name),
);
if (forbidden.length)
  throw new Error(
    `This project does not use .env files: ${forbidden.join(", ")}`,
  );
if (["build", "dev"].includes(process.argv[2])) {
  const { createRelease } = await import("./release.mjs");
  await createRelease();
}
const child = spawn(
  process.execPath,
  ["node_modules/next/dist/bin/next", ...process.argv.slice(2)],
  {
    stdio: "inherit",
    env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
  },
);
for (const signal of ["SIGINT", "SIGTERM"])
  process.on(signal, () => child.kill(signal));
child.on("exit", async (code, signal) => {
  process.exitCode = code ?? (signal ? 1 : 0);
  if (code === 0 && process.argv[2] === "build") {
    const { DOMAIN_URL } = await import("../src/lib/config.ts");
    const { submitIndexNow } = await import("./indexnow.mjs");
    await submitIndexNow({ origin: DOMAIN_URL, env: process.env, checkOnly: true });
  }
});
