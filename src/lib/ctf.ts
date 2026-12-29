// A three-step puzzle for visitors. It runs in the browser, so it is a game, not real security.
export const stages = [
  { task: "Level 1 of 3. Decode this Base64: cGFja2V0", answer: "packet", hint: "Your browser console has atob()." },
  { task: "Level 2 of 3. This one is ROT13: sverjnyy", answer: "firewall", hint: "Move every letter 13 places along the alphabet." },
  { task: "Level 3 of 3. Read the hex: 72 6f 6f 74", answer: "root", hint: "ASCII: 72 is r." },
];
