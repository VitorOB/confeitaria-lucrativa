import { creator } from "../data/content";
import { useContent } from "../i18n/lang";
import { Fill } from "../components/Text";

export function Footer() {
  const { c, t } = useContent();
  const { footer } = c;
  const link = creator.portfolio.trim();
  const name = creator.name.trim() || t.namePlaceholder;
  return (
    // No celular, o espaço extra no fim reserva o lugar da barra de compra fixa.
    <footer className="border-t border-line pb-[calc(88px+env(safe-area-inset-bottom))] md:pb-0">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-3 px-4 py-10 text-sm text-muted sm:px-8 md:flex-row md:items-center md:justify-between">
        <p>{footer.line}</p>
        <p>
          {footer.creditBefore} <Fill>{name}</Fill> — {footer.creditQuestion}{" "}
          {link ? (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center font-semibold text-pink underline underline-offset-4"
            >
              {footer.creditLink}
              <span className="sr-only"> {t.newTab}</span>
            </a>
          ) : (
            <span className="font-semibold text-ink">
              <Fill>{`[${footer.creditLink}]`}</Fill>
            </span>
          )}
        </p>
      </div>
    </footer>
  );
}
