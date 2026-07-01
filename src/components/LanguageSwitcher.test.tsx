import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import LanguageSwitcher from "@/components/LanguageSwitcher";

const refresh = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh }),
}));

describe("LanguageSwitcher", () => {
  beforeEach(() => {
    refresh.mockClear();
    document.cookie = "NEXT_LOCALE=; path=/; max-age=0";
  });

  afterEach(() => {
    cleanup();
  });

  it("highlights the current locale", () => {
    render(<LanguageSwitcher currentLocale="fr" />);
    expect(screen.getByRole("button", { name: "FR" })).toHaveAttribute(
      "aria-pressed",
      "true"
    );
    expect(screen.getByRole("button", { name: "EN" })).toHaveAttribute(
      "aria-pressed",
      "false"
    );
  });

  it("sets NEXT_LOCALE cookie on click", async () => {
    const user = userEvent.setup();
    render(<LanguageSwitcher currentLocale="en" />);

    await user.click(screen.getByRole("button", { name: "FR" }));

    expect(document.cookie).toContain("NEXT_LOCALE=fr");
    expect(refresh).toHaveBeenCalled();
  });
});
