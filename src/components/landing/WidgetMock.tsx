import { useLayoutEffect, useRef, type CSSProperties } from "react";
import { ArrowUp, X } from "lucide-react";
import { cn } from "@/lib/utils";

/*
 * Réplica do widget `@ejunior95/easy-chat` para ilustrações (demo do hero). Usa as classes
 * públicas `ec-*` e as variáveis `--ec-*` do CSS da lib, já importado no App: o visual é o do
 * widget real e acompanha a lib quando ela muda. A marcação segue `ChatHeader`, `MessageList`,
 * `MessageBubble` e `Composer` da lib; os ajustes de ilustração (janela, campo, animações)
 * ficam em `.widget-mock`, no `index.css`. Ao atualizar a lib, confira a demo do hero.
 */

export interface WidgetMockMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
}

interface WidgetMockProps {
  title: string;
  subtitle: string;
  placeholder: string;
  poweredBy: string;
  messages: WidgetMockMessage[];
  /** Mensagem do assistente que ainda está chegando: ganha o cursor piscando da lib. */
  streamingId?: string | null;
  /** Três pontinhos de "digitando". */
  typing?: boolean;
  /** Texto no campo; vazio mostra o placeholder. */
  draft?: string;
  /** Resposta em andamento: o botão de enviar vira "parar". */
  busy?: boolean;
  /** Toca a animação de saída da janela. */
  closing?: boolean;
  className?: string;
}

/**
 * Cores do EasyBot: tema escuro e ciano da marca. O widget calcula a cor do texto sobre a
 * primária (preto, para o ciano); aqui ela vem do token equivalente.
 */
const THEME = {
  "--ec-primary-color": "hsl(var(--primary))",
  "--ec-primary-text-color": "hsl(var(--primary-foreground))",
} as CSSProperties;

/** Ícone padrão do EasyChat (avatar), o mesmo `ChatIcon` da lib. */
const ChatIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.7 8.7 0 0 1-3.6-.8L3 21l1.9-5.1A8.4 8.4 0 0 1 3 11.5 8.5 8.5 0 0 1 12 3a8.5 8.5 0 0 1 9 8.5Z" />
  </svg>
);

/** Botão de parar a resposta, o mesmo `StopIcon` da lib. */
const StopIcon = () => (
  <svg viewBox="0 0 24 24" width={16} height={16} fill="currentColor">
    <rect x="6.5" y="6.5" width="11" height="11" rx="2.5" />
  </svg>
);

const Avatar = ({ className }: { className?: string }) => (
  <span className={cn("ec-avatar", className)}>
    <ChatIcon />
  </span>
);

/** Cursor do campo: pisca parado e fica fixo enquanto o texto é digitado. */
const Caret = ({ typing }: { typing: boolean }) => (
  <span
    className={cn(
      "inline-block h-[1.15em] w-[1.5px] bg-[color:var(--ec-text-color)] align-[-0.2em]",
      typing ? "ml-px" : "mr-px animate-caret",
    )}
  />
);

export const WidgetMock = ({
  title,
  subtitle,
  placeholder,
  poweredBy,
  messages,
  streamingId = null,
  typing = false,
  draft = "",
  busy = false,
  closing = false,
  className,
}: WidgetMockProps) => {
  const listRef = useRef<HTMLDivElement>(null);

  // Como no widget real, a conversa acompanha a última mensagem
  useLayoutEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  });

  return (
    <div
      className={cn("widget-mock widget-mock-window ec-theme-dark", className)}
      data-state={closing ? "closing" : "open"}
      style={THEME}
      aria-hidden="true"
    >
      <div className="ec-header">
        <Avatar className="ec-avatar-header" />
        <div className="ec-header-text">
          <p className="ec-title">{title}</p>
          <p className="ec-subtitle">
            <span className="ec-status-dot" />
            {subtitle}
          </p>
        </div>
        <span className="ec-close-btn">
          <X size={20} />
        </span>
      </div>

      <div className="ec-body">
        <div ref={listRef} className="ec-messages">
          <div className="ec-log">
            {messages.map((message, index) =>
              message.role === "user" ? (
                <div key={message.id} className="ec-row ec-row-user">
                  <div className="ec-message ec-message-user">{message.text}</div>
                </div>
              ) : (
                <div key={message.id} className="ec-row ec-row-assistant">
                  {/* Avatar só na última mensagem de uma sequência do assistente (regra da lib) */}
                  <span className="ec-avatar-slot">{messages[index + 1]?.role !== message.role && <Avatar />}</span>
                  <div className={cn("ec-message ec-message-assistant", message.id === streamingId && "ec-streaming")}>
                    <div className="ec-markdown">
                      <p>{message.text}</p>
                    </div>
                  </div>
                </div>
              ),
            )}
          </div>

          {typing && (
            <div className="ec-row ec-row-assistant">
              <span className="ec-avatar-slot">
                <Avatar />
              </span>
              <div className="ec-message ec-message-assistant ec-typing">
                <span className="ec-typing-dot" />
                <span className="ec-typing-dot" />
                <span className="ec-typing-dot" />
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="ec-footer">
        <div className="ec-input-wrapper">
          <span className="ec-input" data-placeholder={draft ? undefined : ""}>
            {draft ? (
              <>
                {draft}
                <Caret typing />
              </>
            ) : (
              <>
                <Caret typing={false} />
                {placeholder}
              </>
            )}
          </span>
          <span className="ec-send-btn" data-disabled={busy || draft ? undefined : ""}>
            {busy ? <StopIcon /> : <ArrowUp size={18} />}
          </span>
        </div>
        <div className="ec-labels-footer-container">
          <span className="ec-char-counter" />
          <span className="ec-label-company">{poweredBy}</span>
        </div>
      </div>
    </div>
  );
};
