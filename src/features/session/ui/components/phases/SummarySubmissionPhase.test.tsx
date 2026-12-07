import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { SummarySubmissionPhase } from "./SummarySubmissionPhase";

describe("SummarySubmissionPhase", () => {
  it("marca o resumo para o Microsoft Clarity nunca gravar o texto", () => {
    render(<SummarySubmissionPhase onSubmit={vi.fn()} />);
    expect(screen.getByRole("textbox", { name: "O que você conquistou nesta sessão?" })).toHaveAttribute("data-clarity-mask", "true");
  });
});
