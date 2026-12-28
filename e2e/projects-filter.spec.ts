import { expect, test } from "@playwright/test";

test.describe("filtro de projetos", () => {
  test("filtra projetos pela tecnologia escolhida", async ({ page }) => {
    await page.goto("/projects");

    const tsChip = page.getByRole("button", { name: "TypeScript" });
    await tsChip.click();

    await expect(page).toHaveURL(/\/projects\?tech=typescript$/);
    await expect(tsChip).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByRole("heading", { name: "Site Países da Copa" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Calculadora React" })).toHaveCount(0);
    await expect(page.getByRole("article")).toHaveCount(5);
  });

  test("limpa o filtro e volta a exibir todos os projetos", async ({ page }) => {
    await page.goto("/projects?tech=typescript");

    await expect(page.getByRole("article")).toHaveCount(5);
    await page.getByRole("button", { name: "Limpar filtro" }).click();

    await expect(page).toHaveURL(/\/projects$/);
    await expect(page.getByRole("button", { name: "Todas" })).toHaveAttribute(
      "aria-pressed",
      "true"
    );
    await expect(page.getByRole("article")).toHaveCount(6);
    await expect(page.getByRole("heading", { name: "Login com React e TypeScript" })).toBeVisible();
  });

  test("mostra o estado vazio para uma tecnologia sem projetos", async ({ page }) => {
    await page.goto("/projects?tech=tecnologia-inexistente");

    await expect(page.getByText("Nenhum projeto encontrado para essa tecnologia.")).toBeVisible();
    await expect(page.getByRole("article")).toHaveCount(0);

    await page.getByRole("link", { name: "Ver todos os projetos" }).click();
    await expect(page).toHaveURL(/\/projects$/);
    await expect(page.getByRole("article")).toHaveCount(6);
  });
});
