import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { carregarTags, lerEscolha } from "./lib/cookies";
import { guardarCanal } from "./lib/origem";

guardarCanal();
if (lerEscolha() === "aceito") carregarTags();

createRoot(document.getElementById("root")!).render(<App />);
