// The funniest one-line excuse a Wi-Fi router can give for dropping your call.
// Prints exactly one line, at most 160 characters. Run: node main.ts
const line =
  "Sorry, I dropped your call — your neighbour's microwave confessed its love for me on 2.4 GHz, and I panicked and eloped with the toaster.";
if (line.length > 160) throw new Error("line too long: " + line.length);
console.log(line);
