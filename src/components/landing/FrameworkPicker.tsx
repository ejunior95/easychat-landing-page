import { siAngular, siHtml5, siReact, siVuedotjs, type SimpleIcon } from "simple-icons";
import { BrandIcon } from "@/components/brand/BrandIcon";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useLanguage } from "@/contexts/LanguageContext";
import { FRAMEWORKS, isFramework, type Framework } from "@/config/snippets";
import { cn } from "@/lib/utils";

const ICONS: Record<Framework, SimpleIcon> = {
  react: siReact,
  vue: siVuedotjs,
  angular: siAngular,
  html: siHtml5,
};

interface FrameworkPickerProps {
  value: Framework;
  onChange: (framework: Framework) => void;
  className?: string;
}

/** Seletor de framework dos trechos de código (Playground e página de sucesso). */
export const FrameworkPicker = ({ value, onChange, className }: FrameworkPickerProps) => {
  const { t } = useLanguage();

  return (
    <ToggleGroup
      type="single"
      value={value}
      // Clicar no item já ativo manda "": o seletor nunca fica vazio
      onValueChange={(next) => {
        if (isFramework(next)) onChange(next);
      }}
      aria-label={t("framework.label")}
      className={cn("grid grid-cols-2 gap-2 sm:grid-cols-4", className)}
    >
      {FRAMEWORKS.map(({ id, label }) => (
        <ToggleGroupItem
          key={id}
          value={id}
          className="h-10 gap-2 border bg-background/60 font-mono text-sm text-muted-foreground hover:bg-accent hover:text-foreground data-[state=on]:border-primary/50 data-[state=on]:bg-primary/10 data-[state=on]:text-foreground [&[data-state=on]_svg]:text-primary"
        >
          <BrandIcon icon={ICONS[id]} className="h-4 w-4 shrink-0" />
          {label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
};
