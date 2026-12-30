// Turns a spoken sentence into one of the command line's commands.
const PHRASES: [RegExp, string][] = [
  [/election/, "election"], [/student/, "students"], [/studio|kaven/, "studio"], [/experience|intern/, "experience"],
  [/hackathon|capture/, "hackathons"], [/credential|certificate/, "credentials"], [/skill/, "skills"], [/contact/, "contact"],
  [/tour/, "tour"], [/match|job/, "match"], [/attack|game|defend/, "attack"], [/time ?line|history/, "timeline"],
  [/map|everything/, "map"], [/r[eé]sum[eé]/, "resume"], [/home|start/, "home"],
];
export const toCommand = (heard: string) => PHRASES.find(([re]) => re.test(heard.toLowerCase()))?.[1];
