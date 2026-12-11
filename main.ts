import { health } from "./src/shared/health.js";

const { status, timestamp } = health();
console.log(`status: ${status}, timestamp: ${timestamp}`);
