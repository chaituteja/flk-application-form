import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import FormPage from "./FormPage";

describe("FormPage ", () => {
  it("Show initial applicant card", () => {
    render(<FormPage onSubmit={vi.fn()} />);
    expect(screen.getByText(/Applicant Information/i)).toBeInTheDocument();
    expect(screen.getByTestId("applicant-card-0")).toBeInTheDocument();
  });

  it("Check a new applicant is added when clicked on Add applicant button", async () => {
    const user = userEvent.setup();
    render(<FormPage onSubmit={vi.fn()} />);
    await user.click(screen.getByText(/Add Applicant/i));
    expect(screen.getByTestId("applicant-card-1")).toBeInTheDocument();
  });

  it("Check an applicant is removed when clicked on Remove button", async () => {
    const user = userEvent.setup();
    render(<FormPage onSubmit={vi.fn()} />);
    await user.click(screen.getByText(/Add Applicant/i));
    expect(screen.getByTestId("applicant-card-1")).toBeInTheDocument();
    await user.click(screen.getAllByText("Remove")[1]);
    expect(screen.queryByTestId("applicant-card-1")).not.toBeInTheDocument();
  });

  it("Check form validations and submission", async () => {
    const user = userEvent.setup();
    const handleSubmit = vi.fn();

    render(<FormPage onSubmit={handleSubmit} />);

    await user.type(screen.getByPlaceholderText("Enter First Name"), "Teja");
    await user.type(screen.getByPlaceholderText("Enter Last Name"), "Jajam");
    await user.click(screen.getByRole("button", { name: /Submit/i }));

    // Should not submit due to validation errors
    expect(handleSubmit).not.toHaveBeenCalled();

    await user.type(
      screen.getByPlaceholderText("Enter Mobile Number"),
      "040000000"
    );
    await user.type(screen.getByPlaceholderText("Enter Email"), "teja@test");
    await user.click(screen.getByRole("button", { name: /Submit/i }));
    expect(handleSubmit).not.toHaveBeenCalled();
    await user.type(
      screen.getByPlaceholderText("Enter Email"),
      "teja@test.com"
    );
    await user.click(screen.getByRole("button", { name: /Submit/i }));
    expect(handleSubmit).toHaveBeenCalled();
  });
});
