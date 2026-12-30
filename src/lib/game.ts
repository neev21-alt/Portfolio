import { edges, nodes } from "./graph";

// Each node's next hop towards the centre, found by walking outwards from it.
const parent = new Map<string, string>();
const queue = ["neev"];
while (queue.length) {
  const at = queue.shift()!;
  for (const [a, b] of edges) {
    const next = a === at ? b : b === at ? a : null;
    if (next && next !== "neev" && !parent.has(next)) { parent.set(next, at); queue.push(next); }
  }
}
const leaves = [...parent.keys()].filter((id) => ![...parent.values()].includes(id));

export const LENGTH = 30;
export type State = { time: number; health: number; infected: Record<string, number> };
export const start = (): State => ({ time: 0, health: 3, infected: {} });
export const over = (s: State) => s.health <= 0 || s.time >= LENGTH;

/** Advance one second. Breaches hop inwards, and get faster as time passes. */
export function tick(s: State): State {
  const time = s.time + 1;
  const hop = time < 12 ? 4 : time < 22 ? 3 : 2;
  const infected: Record<string, number> = {};
  let health = s.health;
  for (const [id, age] of Object.entries(s.infected)) {
    if (age + 1 < hop) infected[id] = age + 1;
    else if (parent.get(id) === "neev") health--;
    else infected[parent.get(id)!] = 0;
  }
  if (time % 3 === 1 && time < LENGTH - 3) infected[leaves[Math.floor(Math.random() * leaves.length)]] = 0;
  return { time, health, infected };
}

export const nameOf = (id: string) => nodes.find((n) => n.id === id)!.label;
