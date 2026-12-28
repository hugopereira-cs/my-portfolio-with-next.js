// @vitest-environment jsdom

import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { usePathname } = vi.hoisted(() => ({
  usePathname: vi.fn<() => string>(),
}));

vi.mock("next/navigation", () => ({
  usePathname,
}));

import { Header } from "@/components/layout/Header";

afterEach(cleanup);

beforeEach(() => {
  usePathname.mockReset();
  usePathname.mockReturnValue("/");
});

describe("Header", () => {
  it("renders the editorial signature and the 4 navigation links without decorative numbers", () => {
    render(<Header />);

    expect(screen.getByText("HP")).toBeTruthy();
    expect(screen.getByRole("link", { name: "Hugo Pereira" }).getAttribute("href")).toBe("/");

    const desktopNav = screen.getByRole("navigation", { name: "Navegação principal" });
    const links = within(desktopNav).getAllByRole("link");

    expect(links).toHaveLength(4);
    expect(links.map((link) => link.getAttribute("href"))).toEqual([
      "/",
      "/projects",
      "/about",
      "/contact",
    ]);
    expect(links.map((link) => link.textContent?.trim())).toEqual([
      "Home",
      "Projetos",
      "Sobre",
      "Contato",
    ]);
    expect(within(desktopNav).queryByText(/^(01|02|03|04)$/)).toBeNull();
  });

  it('marks only the active route with aria-current="page"', () => {
    usePathname.mockReturnValue("/projects");
    render(<Header />);

    const desktopNav = screen.getByRole("navigation", { name: "Navegação principal" });

    expect(
      within(desktopNav).getByRole("link", { name: "Projetos" }).getAttribute("aria-current")
    ).toBe("page");
    expect(
      within(desktopNav).getByRole("link", { name: "Home" }).getAttribute("aria-current")
    ).toBeNull();
    expect(
      within(desktopNav).getByRole("link", { name: "Sobre" }).getAttribute("aria-current")
    ).toBeNull();
    expect(
      within(desktopNav).getByRole("link", { name: "Contato" }).getAttribute("aria-current")
    ).toBeNull();
  });

  it("opens and closes the mobile navigation drawer via the menu button", async () => {
    const user = userEvent.setup();
    usePathname.mockReturnValue("/about");
    render(<Header />);

    const openButton = screen.getByRole("button", { name: "Abrir menu de navegação" });
    expect(openButton.getAttribute("aria-expanded")).toBe("false");
    expect(openButton.getAttribute("aria-controls")).toBe("mobile-nav");
    expect(screen.queryByRole("navigation", { name: "Navegação móvel" })).toBeNull();

    await user.click(openButton);

    const closeButton = screen.getByRole("button", { name: "Fechar menu de navegação" });
    expect(closeButton.getAttribute("aria-expanded")).toBe("true");

    const mobileNav = screen.getByRole("navigation", { name: "Navegação móvel" });
    expect(mobileNav.id).toBe("mobile-nav");
    const mobileLinks = within(mobileNav).getAllByRole("link");
    expect(mobileLinks).toHaveLength(4);
    expect(mobileLinks.map((link) => link.textContent?.trim())).toEqual([
      "Home",
      "Projetos",
      "Sobre",
      "Contato",
    ]);
    expect(within(mobileNav).queryByText(/^(01|02|03|04)$/)).toBeNull();
    expect(
      within(mobileNav).getByRole("link", { name: "Sobre" }).getAttribute("aria-current")
    ).toBe("page");

    await user.click(closeButton);

    expect(screen.queryByRole("navigation", { name: "Navegação móvel" })).toBeNull();
    expect(
      screen.getByRole("button", { name: "Abrir menu de navegação" }).getAttribute("aria-expanded")
    ).toBe("false");
  });

  it("closes the mobile navigation drawer when pressing Escape or clicking a link", async () => {
    const user = userEvent.setup();
    render(<Header />);

    await user.click(screen.getByRole("button", { name: "Abrir menu de navegação" }));
    expect(screen.getByRole("navigation", { name: "Navegação móvel" })).toBeTruthy();

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("navigation", { name: "Navegação móvel" })).toBeNull();

    await user.click(screen.getByRole("button", { name: "Abrir menu de navegação" }));
    const mobileNav = screen.getByRole("navigation", { name: "Navegação móvel" });
    await user.click(within(mobileNav).getByRole("link", { name: "Contato" }));

    expect(screen.queryByRole("navigation", { name: "Navegação móvel" })).toBeNull();
  });
});
