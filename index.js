import "@titanpl/node/globals";
import bcrypt from "bcryptjs";
import { log } from "@titanpl/native";

/**
 * TitanPL Extension Template
 * Simple, high-performance, and Node-compatible.
 */
export default class Extension {
  constructor(config = {}) {
    this.secret = config.secret || "default-secret";
    log("Extension: ready");
  }

  /** Hash a string synchronously using bcryptjs */
  hash(data) {
    return bcrypt.hashSync(data, 10);
  }

  /** Example method using Native logging */
  execute(input) {
    log(`Processing: ${input}`);
    return { result: input.toUpperCase(), status: "ok" };
  }
}