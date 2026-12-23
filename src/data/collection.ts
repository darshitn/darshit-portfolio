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
    intro:"I built a local multiplayer chess game for laptops and phones on the same Wi-Fi.",
    insight:"The server pauses both clocks during a disconnect. Players can also train offline with 1,320 puzzles.",
    action:"Try a puzzle",
    pictures:[[match,"Match","The same match from both sides of the board.",guest],[puzzle,"Tactics","Offline tactics with a move history and difficulty rating."]]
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
    intro:"I built an Electron workspace that keeps terminals running as developers switch repositories.",
    insight:"Each saved Codex conversation reopens with its original account.",
    action:"Explore sessions",
    pictures:[[profiles,"Dashboard","Account usage and active projects with sample data."],[workspace,"Terminal","Two coding profiles and a release check in the Atlas workspace."]]
  },
};
