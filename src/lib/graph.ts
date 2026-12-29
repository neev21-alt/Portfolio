// The map behind the 3D scene. A skill is only wired to work that really used it.
export type Kind = "core" | "project" | "role" | "skill" | "proof";
export type Node = { id: string; label: string; kind: Kind; pos: [number, number, number]; stop?: string };

export const nodes: Node[] = [
  { id: "neev", label: "Neev Savla", kind: "core", pos: [0, 0, 0], stop: "intro" },
  { id: "election", label: "Election Guide India", kind: "project", pos: [17, 5, -8], stop: "election" },
  { id: "students", label: "Student Management", kind: "project", pos: [-16, -2, -13], stop: "students" },
  { id: "studio", label: "Kaven Web Studio", kind: "project", pos: [4, -10, -24], stop: "studio" },
  { id: "codesprint", label: "CodeSprint", kind: "role", pos: [-13, 9, 6], stop: "experience" },
  { id: "eduskills", label: "EduSkills and AICTE", kind: "role", pos: [-20, 5, 0], stop: "experience" },
  { id: "compete", label: "Hackathons and CTFs", kind: "proof", pos: [15, -8, 8], stop: "compete" },
  { id: "creds", label: "Credentials", kind: "proof", pos: [-4, 13, -16], stop: "creds" },

  { id: "react", label: "React", kind: "skill", pos: [21, 11, -5] },
  { id: "gemini", label: "Gemini API", kind: "skill", pos: [24, 3, -13] },
  { id: "speech", label: "Web Speech API", kind: "skill", pos: [19, -1, -3] },
  { id: "audio", label: "Web Audio API", kind: "skill", pos: [13, 10, -14] },
  { id: "java", label: "Java", kind: "skill", pos: [-22, -7, -10] },
  { id: "jdbc", label: "JDBC", kind: "skill", pos: [-19, 3, -18] },
  { id: "mysql", label: "MySQL", kind: "skill", pos: [-12, -9, -17] },
  { id: "responsive", label: "Responsive design", kind: "skill", pos: [-3, -12, -15] },
  { id: "javascript", label: "JavaScript", kind: "skill", pos: [-7, 12, 9] },
  { id: "git", label: "Git", kind: "skill", pos: [-16, 14, 2] },
  { id: "python", label: "Python", kind: "skill", pos: [-25, 9, 4] },
];

export const edges: [string, string][] = [
  ["neev", "election"], ["neev", "students"], ["neev", "studio"], ["neev", "codesprint"],
  ["neev", "eduskills"], ["neev", "compete"], ["neev", "creds"],
  ["election", "react"], ["election", "gemini"], ["election", "speech"], ["election", "audio"],
  ["students", "java"], ["students", "jdbc"], ["students", "mysql"],
  ["studio", "responsive"], ["codesprint", "responsive"],
  ["codesprint", "javascript"], ["codesprint", "git"], ["eduskills", "python"],
];
