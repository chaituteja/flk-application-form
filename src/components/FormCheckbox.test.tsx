import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import userEvent from "@testing-library/user-event";
import FormCheckbox from "./FormCheckbox";

describe("FormCheckbox", () => {
  it("Show label correctly", () => {
    render(
      <FormCheckbox
        id="checkbox"
        label="Primary Applicant"
        checked={false}
        onChange={() => {}}
      />
    );

    expect(screen.getByText("Primary Applicant")).toBeInTheDocument();
  });

  it("Check checked or unchecked state from props", () => {
    render(
      <>
        <FormCheckbox
          id="checkbox1"
          label="Check box 1"
          checked={true}
          onChange={() => {}}
        />

        <FormCheckbox
          id="checkbox2"
          label="Check box 2"
          checked={false}
          onChange={() => {}}
        />
      </>
    );

    const checkbox1 = screen.getByLabelText("Check box 1");
    const checkbox2 = screen.getByLabelText("Check box 2");
    expect(checkbox1).toBeChecked();
    expect(checkbox2).not.toBeChecked();
  });

  it("Check onChange is called when clicked", async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();

    render(
      <FormCheckbox
        id="checkbox1"
        label="Check box 1"
        checked={false}
        onChange={handleChange}
      />
    );

    await user.click(screen.getByText("Check box 1"));
    expect(handleChange).toHaveBeenCalledTimes(1);
  });
});
