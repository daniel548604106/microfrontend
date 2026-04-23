const { spawn } = require("child_process");
const path = require("path");
const os = require("os");

const confFile = path.resolve(process.argv[2]);

const isWindows = os.platform() === "win32";
const nginxBin = isWindows
  ? path.join(__dirname, "nginx", "windows", "nginx.exe")
  : "nginx";

const nginx = spawn(nginxBin, ["-c", confFile], {
  stdio: "inherit",
  cwd: isWindows ? path.join(__dirname, "nginx", "windows") : undefined,
});

nginx.on("error", (err) => {
  console.error("Failed to start nginx:", err.message);
  process.exit(1);
});

nginx.on("exit", (code) => {
  process.exit(code || 0);
});

process.on("SIGINT", () => nginx.kill("SIGINT"));
process.on("SIGTERM", () => nginx.kill("SIGTERM"));
