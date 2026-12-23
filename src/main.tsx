import { createRoot } from "react-dom/client";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "./styles/demos.css";
import "./styles/folio.css";
import "./styles/details.css";
import "./styles/collection.css";
import "./styles/clock.css";
import App from "./App";

createRoot(document.getElementById("root")!).render(<App />);

import "./styles/personal.css";
