import { main } from "./index";

if (typeof main !== "function") {
  throw new Error("main must be a function");
}

console.log("smoke-test: pass");
