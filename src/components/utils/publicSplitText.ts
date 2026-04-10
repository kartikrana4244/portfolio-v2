type SplitType = "chars" | "words" | "lines";

interface PublicSplitTextOptions {
  type?: string;
  linesClass?: string;
}

type SplitTarget = string | Element | Array<string | Element>;

function toElementArray(target: SplitTarget): HTMLElement[] {
  if (typeof target === "string") {
    return Array.from(document.querySelectorAll(target)).filter(
      (el): el is HTMLElement => el instanceof HTMLElement
    );
  }

  if (Array.isArray(target)) {
    return target.flatMap((item) => toElementArray(item));
  }

  return target instanceof HTMLElement ? [target] : [];
}

function parseTypes(typeValue?: string): SplitType[] {
  const types = (typeValue ?? "chars")
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean) as SplitType[];

  return types.length ? types : ["chars"];
}

function wrapByRegex(text: string, regex: RegExp): string[] {
  const matches = text.match(regex);
  return matches ? matches : [];
}

export class PublicSplitText {
  public chars: HTMLElement[] = [];
  public words: HTMLElement[] = [];
  public lines: HTMLElement[] = [];

  private originals = new Map<HTMLElement, string>();
  private targets: HTMLElement[];
  private types: SplitType[];

  constructor(target: SplitTarget, options: PublicSplitTextOptions = {}) {
    this.targets = toElementArray(target);
    this.types = parseTypes(options.type);
    this.split(options.linesClass ?? "split-line");
  }

  private split(linesClass: string) {
    this.targets.forEach((target) => {
      this.originals.set(target, target.innerHTML);
      const text = target.textContent?.replace(/\s+/g, " ").trim() ?? "";

      if (!text) {
        target.innerHTML = "";
        return;
      }

      let html = "";
      if (this.types.includes("chars")) {
        const chars = Array.from(text);
        html = chars
          .map((char) =>
            char === " "
              ? '<span class="split-char split-space">&nbsp;</span>'
              : `<span class="split-char">${char}</span>`
          )
          .join("");
      } else if (this.types.includes("words")) {
        const words = wrapByRegex(text, /\S+|\s+/g);
        html = words
          .map((word) =>
            /\s+/.test(word)
              ? '<span class="split-space">&nbsp;</span>'
              : `<span class="split-word">${word}</span>`
          )
          .join("");
      } else {
        html = `<span class="${linesClass}">${text}</span>`;
      }

      if (this.types.includes("lines")) {
        html = `<span class="${linesClass}">${html}</span>`;
      }

      target.innerHTML = html;
      this.chars.push(
        ...Array.from(target.querySelectorAll(".split-char")).filter(
          (el): el is HTMLElement => el instanceof HTMLElement
        )
      );
      this.words.push(
        ...Array.from(target.querySelectorAll(".split-word")).filter(
          (el): el is HTMLElement => el instanceof HTMLElement
        )
      );
      this.lines.push(
        ...Array.from(target.querySelectorAll(`.${linesClass}`)).filter(
          (el): el is HTMLElement => el instanceof HTMLElement
        )
      );
    });
  }

  revert() {
    this.targets.forEach((target) => {
      const original = this.originals.get(target);
      if (original !== undefined) {
        target.innerHTML = original;
      }
    });
    this.chars = [];
    this.words = [];
    this.lines = [];
  }
}
