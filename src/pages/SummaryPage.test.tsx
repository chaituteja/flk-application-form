import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import SummaryPage from "./SummaryPage";

const mockData = [
  {
    firstName: "Teja",
    lastName: "Jajam",
    mobile: "0400000000",
    email: "teja@test.com",
    isPrimary: false,
  },
  {
    firstName: "Chaitu",
    lastName: "Teja",
    mobile: "0411111111",
    email: "chaitu@test.com",
    isPrimary: true,
  },
];

describe("SummaryPage", () => {
  it("Show applicants data correctly", () => {
    render(<SummaryPage data={mockData} onBack={vi.fn()} />);
    expect(screen.getByText("Form submitted successfully")).toBeInTheDocument();
    expect(
      screen.getByText("Applicant 2 - Primary Applicant")
    ).toBeInTheDocument();

    expect(screen.getByText("Applicant 1")).toBeInTheDocument();
    expect(screen.getByText("chaitu@test.com")).toBeInTheDocument();
  });

  it("Check onBack is called when New Form button is clicked", async () => {
    const user = userEvent.setup();
    const onBack = vi.fn();

    render(<SummaryPage data={mockData} onBack={onBack} />);
    await user.click(screen.getByRole("button", { name: /new form/i }));
    expect(onBack).toHaveBeenCalledTimes(1);
  });
});
