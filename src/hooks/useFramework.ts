import { useCallback, useState } from "react";
import { isFramework, type Framework } from "@/config/snippets";

const STORAGE_KEY = "easychat-framework";

function readSaved(): Framework {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isFramework(saved)) return saved;
  } catch {
    // localStorage bloqueado (modo privado de alguns navegadores): fica no padrão
  }
  return "react";
}

/**
 * Framework escolhido no seletor, lembrado entre páginas: quem escolhe Vue no Playground e
 * assina vê o código em Vue na página de sucesso (a compra passa pelo Stripe, fora do app).
 */
export function useFramework() {
  const [framework, setFrameworkState] = useState<Framework>(readSaved);

  const setFramework = useCallback((next: Framework) => {
    setFrameworkState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // sem persistência: a escolha vale só nesta página
    }
  }, []);

  return [framework, setFramework] as const;
}
