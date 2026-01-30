import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import "katex/dist/katex.min.css";
import "./lib/firebase"; // Initialize Firebase

createRoot(document.getElementById("root")!).render(<App />);
