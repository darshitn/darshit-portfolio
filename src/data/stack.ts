export const stackCopy = {
  title: "Skills & learning",
  hint: "Pick a learning goal or see where a tool appears in my projects.",
  groups: [
    { title: "What I want to learn", learning: true, ids: ["reading", "debugging", "testing"] },
    { title: "Tools in my projects", ids: ["typescript", "react", "electron", "javascript", "nodejs", "postgres"] },
  ],
  used: "Project exposure",
  learning: "Learning goal",
} as const;

export const technologies = {
  reading: ["Reading code", "I want to read a short function and predict what it will return before I run it."],
  debugging: ["Debugging", "When a program gives the wrong answer, I want to trace the values until I find the first one I didn’t expect."],
  testing: ["Testing", "I want to learn how to test the cases that are easy to miss, like an empty list or a form submitted twice."],
  typescript: ["TypeScript", "Agent Workbench uses TypeScript to describe the data that connects projects, accounts and chats."],
  javascript: ["JavaScript", "JavaScript handles the steps for reporting and collecting a lost item in Foundry."],
  react: ["React", "React updates the chessboard as players make moves."],
  electron: ["Electron", "Electron lets Agent Workbench run as a desktop app with access to local terminal sessions."],
  nodejs: ["Node.js", "In Foundry, Node.js runs the server that handles lost-item reports and pickup requests."],
  postgres: ["PostgreSQL", "Foundry records when a pickup code has been used so it can’t be redeemed twice."],
  github: ["GitHub", "Project repositories"],
} as const;

export type TechId = keyof typeof technologies;
