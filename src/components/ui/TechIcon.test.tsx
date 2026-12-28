// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { SkillItem } from "@/components/about/SkillItem";
import { TechIcon } from "@/components/ui/TechIcon";
import { TechTag } from "@/components/ui/TechTag";
import { getTechnologies } from "@/lib/data";

afterEach(cleanup);

describe("TechIcon", () => {
  it("renders a valid dedicated hidden svg for all 18 technologies in technologies.json", () => {
    const technologies = getTechnologies();
    expect(technologies).toHaveLength(18);

    const { container: fallbackContainer, unmount: unmountFallback } = render(
      <TechIcon slug="unknown-future-tech" className="h-4 w-4" />
    );
    const fallbackMarkup = fallbackContainer.querySelector("svg")?.innerHTML;
    unmountFallback();

    for (const technology of technologies) {
      const { container, unmount } = render(
        <TechIcon slug={technology.slug} className="h-4 w-4" />
      );
      const svg = container.querySelector("svg");

      expect(svg, `Expected SVG for slug "${technology.slug}"`).not.toBeNull();
      expect(svg?.getAttribute("aria-hidden")).toBe("true");
      expect(svg?.getAttribute("class")).toContain("h-4 w-4");
      expect(svg?.innerHTML).not.toBe(fallbackMarkup);

      unmount();
    }
  });

  it("renders the dedicated Antigravity icon instead of the Code2 fallback", () => {
    const { container: antigravityContainer } = render(
      <TechIcon slug="antigravity" className="h-[18px] w-[18px]" />
    );
    const antigravitySvg = antigravityContainer.querySelector("svg");

    const { container: fallbackContainer } = render(
      <TechIcon slug="unknown-future-tech" className="h-[18px] w-[18px]" />
    );
    const fallbackSvg = fallbackContainer.querySelector("svg");

    expect(antigravitySvg).not.toBeNull();
    expect(antigravitySvg?.getAttribute("viewBox")).toBe("0 0 24 24");
    expect(antigravitySvg?.getAttribute("fill")).toBe("currentColor");
    expect(antigravitySvg?.getAttribute("class")).not.toContain("lucide-code");
    expect(antigravitySvg?.innerHTML).not.toBe(fallbackSvg?.innerHTML);
  });

  it("renders a fallback svg without throwing for unknown slugs", () => {
    const { container } = render(<TechIcon slug="unknown-future-tech" className="h-5 w-5" />);
    const svg = container.querySelector("svg");

    expect(svg).not.toBeNull();
    expect(svg?.getAttribute("aria-hidden")).toBe("true");
    expect(svg?.getAttribute("class")).toContain("h-5 w-5");
  });
});

describe("SkillItem", () => {
  it("renders the technology icon svg alongside its full name", () => {
    const reactTech = getTechnologies().find((item) => item.slug === "react");
    expect(reactTech).toBeDefined();

    if (!reactTech) {
      return;
    }

    const { container } = render(<SkillItem technology={reactTech} />);

    expect(screen.getByText("React")).toBeTruthy();
    expect(container.querySelector("svg")).not.toBeNull();
    expect(container.textContent).toBe("React");
  });
});

describe("TechTag", () => {
  it("renders the icon svg when slug is provided", () => {
    const { container } = render(<TechTag slug="nextjs" label="Next.js" />);

    expect(screen.getByText("Next.js")).toBeTruthy();
    expect(container.querySelector("svg")).not.toBeNull();
  });

  it("renders only the label when slug is omitted", () => {
    const { container } = render(<TechTag label="Custom Tag" />);

    expect(screen.getByText("Custom Tag")).toBeTruthy();
    expect(container.querySelector("svg")).toBeNull();
  });
});
