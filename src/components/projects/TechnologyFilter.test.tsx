// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { push } = vi.hoisted(() => ({
  push: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
}));

import { TechnologyFilter } from "@/components/projects/TechnologyFilter";
import type { Technology } from "@/types";

const TECHNOLOGIES: Technology[] = [
  {
    slug: "react",
    name: "React",
    category: "frontend",
    showInSkills: true,
  },
  {
    slug: "typescript",
    name: "TypeScript",
    category: "language",
    showInSkills: true,
  },
  {
    slug: "python",
    name: "Python",
    category: "language",
    showInSkills: true,
  },
];

afterEach(cleanup);

beforeEach(() => {
  push.mockReset();
});

describe("TechnologyFilter", () => {
  it("renders 'Todas' and technology chips with accurate aria-pressed state", () => {
    render(
      <TechnologyFilter
        technologies={TECHNOLOGIES}
        selectedTech=""
        projectCounts={{ react: 4, typescript: 5, python: 0 }}
        totalProjects={6}
      />
    );

    const allChip = screen.getByRole("button", { name: "Todas" });
    const reactChip = screen.getByRole("button", { name: "React" });
    const tsChip = screen.getByRole("button", { name: "TypeScript" });

    expect(allChip.getAttribute("aria-pressed")).toBe("true");
    expect(reactChip.getAttribute("aria-pressed")).toBe("false");
    expect(tsChip.getAttribute("aria-pressed")).toBe("false");
    expect(allChip.textContent).toContain("6");
    expect(reactChip.textContent).toContain("4");
    expect(tsChip.textContent).toContain("5");
    expect(screen.queryByRole("button", { name: "Python" })).toBeNull();
  });

  it("marks the selected technology chip as pressed", () => {
    render(<TechnologyFilter technologies={TECHNOLOGIES} selectedTech="react" />);

    expect(screen.getByRole("button", { name: "Todas" }).getAttribute("aria-pressed")).toBe(
      "false"
    );
    expect(screen.getByRole("button", { name: "React" }).getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByRole("button", { name: "TypeScript" }).getAttribute("aria-pressed")).toBe(
      "false"
    );
  });

  it("navigates immediately when clicking a technology chip", async () => {
    const user = userEvent.setup();
    render(<TechnologyFilter technologies={TECHNOLOGIES} selectedTech="" />);

    await user.click(screen.getByRole("button", { name: "React" }));

    expect(push).toHaveBeenCalledWith("/projects?tech=react", { scroll: false });
  });

  it("clears the filter when clicking the currently active chip", async () => {
    const user = userEvent.setup();
    render(<TechnologyFilter technologies={TECHNOLOGIES} selectedTech="react" />);

    await user.click(screen.getByRole("button", { name: "React" }));

    expect(push).toHaveBeenCalledWith("/projects", { scroll: false });
  });

  it("navigates to all projects when clicking 'Todas'", async () => {
    const user = userEvent.setup();
    render(<TechnologyFilter technologies={TECHNOLOGIES} selectedTech="typescript" />);

    await user.click(screen.getByRole("button", { name: "Todas" }));

    expect(push).toHaveBeenCalledWith("/projects", { scroll: false });
  });

  it("shows 'Limpar filtro' only when a filter is active and clears it on click", async () => {
    const user = userEvent.setup();
    const { rerender } = render(<TechnologyFilter technologies={TECHNOLOGIES} selectedTech="" />);

    expect(screen.queryByRole("button", { name: "Limpar filtro" })).toBeNull();

    rerender(<TechnologyFilter technologies={TECHNOLOGIES} selectedTech="react" />);

    await user.click(screen.getByRole("button", { name: "Limpar filtro" }));

    expect(push).toHaveBeenCalledWith("/projects", { scroll: false });
  });
});
