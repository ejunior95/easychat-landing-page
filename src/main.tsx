import { createRoot } from "react-dom/client";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import App from "./App.tsx";
import "./index.css";

// Depois de um deploy, uma aba aberta pode pedir um chunk (rota lazy) que não existe mais.
// Recarrega uma vez para buscar o index.html novo; o intervalo evita loop se o erro persistir.
window.addEventListener("vite:preloadError", (event) => {
  const KEY = "easychat-preload-reload";
  const last = Number(sessionStorage.getItem(KEY) ?? 0);
  if (Date.now() - last < 10_000) return;
  event.preventDefault();
  sessionStorage.setItem(KEY, String(Date.now()));
  window.location.reload();
});

createRoot(document.getElementById("root")!).render(<App />);
