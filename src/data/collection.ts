import foundry from "../assets/projects/desk.jpg";
import match from "../assets/projects/sea-match.jpg";
import puzzle from "../assets/projects/sea-puzzle.jpg";
import guest from "../assets/projects/sea-guest.jpg";
import deskMobile from "../assets/projects/desk-mobile.jpg";
import claim from "../assets/projects/claim.jpg";
import workspace from "../assets/projects/atlas.png";
import profiles from "../assets/projects/profiles.png";

export const stories: Record<string, {
  category:string; intro:string; insight:string; action:string;
  pictures:[src:string,label:string,caption:string,mobile?:string][];
}> = {
  chess: {
    category:"Multiplayer game",
    intro:"I built a chess game that lets a phone join a laptop over Wi-Fi.",
    insight:"The server pauses both clocks on disconnect and restores the match on return. Offline training includes 1,320 puzzles.",
    action:"Try a puzzle",
    pictures:[[match,"Match","The same match from both sides of the board.",guest],[puzzle,"Tactics","Offline tactics with a move history and difficulty rating."]]
  },
  recovery: {
    category:"Payments · Buildathon prototype",
    intro:"I built a retry policy for failed payments. In a simulation of 50 failures, it cut wasted retries from 31 to 18 while recovering the same 18 payments.",
    insight:"", action:"", pictures:[]
  },
  foundry: {
    category:"Campus lost and found",
    intro:"Foundry matches lost and found reports using the item description, location and time.",
    insight:"A unique private detail unlocks pickup. Ambiguous claims go to campus staff for review.",
    action:"Try a claim",
    pictures:[[foundry,"Desk","The campus recovery desk on desktop and mobile.",deskMobile],[claim,"Verification","Two similar bags. Which detail can only the owner confirm?"]]
  },
  workbench: {
    category:"Developer tools · Preview",
    intro:"I built a desktop workspace that keeps terminals running across project switches and reopens Codex chats under the right account.",
    insight:"I wrote tests for profile isolation and project history as part of a 14-test suite.",
    action:"Explore sessions",
    pictures:[[profiles,"Dashboard","Profile usage with sample data. Open for the full dashboard."],[workspace,"Terminal","Two coding profiles and a release check in the Atlas workspace."]]
  },
};
