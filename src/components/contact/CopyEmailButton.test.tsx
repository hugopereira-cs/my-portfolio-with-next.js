// @vitest-environment jsdom

import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CopyEmailButton } from "@/components/contact/CopyEmailButton";

const TEST_EMAIL = "hugo.pereira.codes@gmail.com";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("CopyEmailButton", () => {
  it("renders initial label 'Copiar e-mail'", () => {
    render(<CopyEmailButton email={TEST_EMAIL} />);

    expect(screen.getByRole("button", { name: "Copiar e-mail" })).toBeTruthy();
  });

  it("copies the email via clipboard, shows feedback, and resets after timeout", async () => {
    vi.useFakeTimers();

    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });

    render(<CopyEmailButton email={TEST_EMAIL} />);

    const button = screen.getByRole("button", { name: "Copiar e-mail" });

    await act(async () => {
      fireEvent.click(button);
      await Promise.resolve();
    });

    expect(writeText).toHaveBeenCalledTimes(1);
    expect(writeText).toHaveBeenCalledWith(TEST_EMAIL);
    expect(screen.getByRole("button", { name: "E-mail copiado!" })).toBeTruthy();
    expect(screen.getByRole("status").textContent).toContain("E-mail copiado");

    await act(async () => {
      vi.advanceTimersByTime(2500);
    });

    expect(screen.getByRole("button", { name: "Copiar e-mail" })).toBeTruthy();
    expect(screen.getByRole("status").textContent).toBe("");
  });
});
