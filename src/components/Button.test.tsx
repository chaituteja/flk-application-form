import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import Button from "./Button";

describe("Button Component", () => {
  it("Show children correctly", () => {
    render(<Button $variant="primary">Submit</Button>);
    expect(screen.getByText("Submit")).toBeInTheDocument();
  });

  it("Check primary variant", () => {
    const { container } = render(<Button $variant="primary">Primary</Button>);
    expect(container.firstChild).toHaveStyleRule("background-color", "#1561bb");
  });

  it("Check danger variant", () => {
    const { container } = render(<Button $variant="danger">Delete</Button>);
    expect(container.firstChild).toHaveStyleRule("background-color", "#dc3545");
  });

  it("Check onClick handler", () => {
    const onClick = vi.fn();
    render(
      <Button $variant="primary" onClick={onClick}>
        Click
      </Button>
    );

    screen.getByText("Click").click();
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
