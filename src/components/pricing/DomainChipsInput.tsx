import { useState, type KeyboardEvent } from "react";
import { Plus, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLanguage } from "@/contexts/LanguageContext";
import { isLocalHost, normalizeDomain } from "@/lib/domain";

interface DomainChipsInputProps {
  id: string;
  domains: string[];
  onChange: (domains: string[]) => void;
  max: number;
  planName: string;
  /** Avisa quem chamou que ainda há texto digitado e não adicionado. */
  onPendingChange?: (pending: string) => void;
  describedBy?: string;
}

/** Campo de domínios em "chips": Enter, vírgula, espaço ou o botão adicionam; validação local. */
export const DomainChipsInput = ({
  id,
  domains,
  onChange,
  max,
  planName,
  onPendingChange,
  describedBy,
}: DomainChipsInputProps) => {
  const { t } = useLanguage();
  const [draft, setDraft] = useState("");
  const [error, setError] = useState<string | null>(null);
  const full = domains.length >= max;

  const setDraftValue = (value: string) => {
    setDraft(value);
    onPendingChange?.(value);
  };

  /** Tenta adicionar o texto digitado; devolve se deu certo (ou se não havia nada). */
  const commit = (): boolean => {
    const raw = draft.trim().replace(/,$/, "");
    if (!raw) return true;
    // "www.loja.com" vira "loja.com": a licença vale para o domínio e todos os subdomínios
    // (o back casa `host.endsWith('.' + domínio)`), então o www não deixa o site raiz de fora
    const domain = normalizeDomain(raw)?.replace(/^www\.(?=[^.]+\.)/, "") ?? null;
    if (!domain) {
      setError(t("checkout.error.invalid"));
      return false;
    }
    if (isLocalHost(domain)) {
      setError(t("checkout.error.local"));
      return false;
    }
    if (domains.includes(domain)) {
      setError(t("checkout.error.duplicate"));
      return false;
    }
    if (full) {
      setError(t("checkout.error.limit", { plan: planName, max }));
      return false;
    }
    onChange([...domains, domain]);
    setDraftValue("");
    setError(null);
    return true;
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" || event.key === "," || event.key === " ") {
      // Enter com o campo vazio segue para o envio do formulário
      if (event.key === "Enter" && !draft.trim()) return;
      event.preventDefault();
      commit();
    } else if (event.key === "Backspace" && !draft && domains.length > 0) {
      onChange(domains.slice(0, -1));
    }
  };

  const errorId = `${id}-error`;

  return (
    <div className="space-y-2">
      {domains.length > 0 && (
        <ul className="flex flex-wrap gap-2">
          {domains.map((domain) => (
            <li key={domain}>
              <Badge variant="outline" className="gap-1 py-1 pl-2.5 pr-1 font-mono text-xs font-normal">
                {domain}
                <button
                  type="button"
                  onClick={() => onChange(domains.filter((d) => d !== domain))}
                  aria-label={t("checkout.domains.remove", { domain })}
                  className="rounded-sm p-0.5 text-muted-foreground hover:bg-accent hover:text-foreground"
                >
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              </Badge>
            </li>
          ))}
        </ul>
      )}
      <div className="flex gap-2">
        <Input
          id={id}
          value={draft}
          onChange={(e) => {
            setDraftValue(e.target.value);
            if (error) setError(null);
          }}
          onKeyDown={onKeyDown}
          onBlur={() => draft.trim() && commit()}
          placeholder={t("checkout.domains.placeholder")}
          disabled={full}
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          inputMode="url"
          aria-invalid={error ? true : undefined}
          aria-describedby={[describedBy, error ? errorId : null].filter(Boolean).join(" ") || undefined}
          className="font-mono text-sm"
        />
        <Button type="button" variant="outline" onClick={commit} disabled={full || !draft.trim()}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span className="sr-only sm:not-sr-only sm:ml-1">{t("checkout.domains.add")}</span>
        </Button>
      </div>
      {error && (
        <p id={errorId} role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
};
