import { spawn } from "node:child_process";

const procs = [
    spawn("npm", ["run", "dev", "-w", "backend"], { stdio: "inherit", shell: true }),
    spawn("npm", ["run", "dev", "-w", "frontend"], { stdio: "inherit", shell: true })
];

process.on("SIGINT", () => {
    procs.forEach((proc) => proc.kill());
    process.exit(0);
});