import { readdirSync, readFileSync, writeFileSync } from "fs";

const inputDirectory = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inputDirectory)[0];
const data = readFileSync(inputDirectory + "/" + name);
const answers = [];
const stack = new Uint8Array(1000000);
let top = 0;
let balanced = true;

for (let i = 0; i < data.length; i++) {
  const byte = data[i];
  if (byte === 10) {
    answers.push(balanced && top === 0 ? "true" : "false");
    top = 0;
    balanced = true;
  } else if (!balanced) {
    continue;
  } else if (byte === 40 || byte === 91 || byte === 123) {
    stack[top] = byte;
    top++;
  } else if (byte === 41 || byte === 93 || byte === 125) {
    const opening = byte === 41 ? 40 : byte - 2;
    if (top === 0 || stack[top - 1] !== opening) {
      balanced = false;
    } else {
      top--;
    }
  }
}

const output = answers.length === 0 ? "" : answers.join("\n") + "\n";
writeFileSync(outputDirectory + "/" + name.replace(/\.in$/, ".out"), output);
