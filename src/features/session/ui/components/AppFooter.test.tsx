import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AppFooter } from "./AppFooter";

describe("AppFooter", () => {
  it("avisa que o site usa o Microsoft Clarity e não usa cookies", () => {
    render(<AppFooter />);
    const rodape = screen.getByRole("contentinfo");
    expect(rodape).toHaveTextContent("não usa cookies");
    expect(rodape).toHaveTextContent("Microsoft Clarity");
    expect(rodape).toHaveTextContent("O texto dos resumos não é gravado.");
  });
});
