import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import ApplicantCard from "./ApplicantCard";

const mockApplicant = {
  firstName: "Teja",
  lastName: "Jajam",
  mobile: "0400000000",
  email: "teja@test.com",
  isPrimary: true,
};

describe("ApplicantCard component", () => {
  it("Show Correct Applicant heading", () => {
    render(
      <ApplicantCard
        applicant={mockApplicant}
        index={0}
        onChange={vi.fn()}
        onRemove={vi.fn()}
        onSetPrimary={vi.fn()}
        canRemove={false}
        errors={{}}
      />
    );

    expect(screen.getByText("Applicant 1")).toBeInTheDocument();
  });

  it("Show remove button conditionally", () => {
    render(
      <ApplicantCard
        applicant={mockApplicant}
        index={0}
        onChange={vi.fn()}
        onRemove={vi.fn()}
        onSetPrimary={vi.fn()}
        canRemove={true}
        errors={{}}
      />
    );

    expect(screen.getByRole("button", { name: /remove/i })).toBeInTheDocument();
  });

  it("Check onRemove with index is called when remove button clicked", async () => {
    const user = userEvent.setup();
    const handleRemove = vi.fn();

    render(
      <ApplicantCard
        applicant={mockApplicant}
        index={3}
        onChange={vi.fn()}
        onRemove={handleRemove}
        onSetPrimary={vi.fn()}
        canRemove={true}
        errors={{}}
      />
    );

    await user.click(screen.getByRole("button", { name: /remove/i }));
    expect(handleRemove).toHaveBeenCalledWith(3);
  });
});
