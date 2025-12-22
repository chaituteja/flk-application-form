import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import userEvent from "@testing-library/user-event";
import FormInput from "./FormInput";
import React from "react";

function ControlledFormInput() {
  const [value, setValue] = React.useState("");

  return (
    <FormInput
      label="First Name"
      id="firstName"
      name="firstName"
      value={value}
      onChange={setValue}
    />
  );
}

describe("Form Input Component", () => {
  it("Show label and input correctly", () => {
    render(
      <FormInput
        label="Email"
        id="email"
        name="email"
        placeholder="Enter email"
        value=""
        onChange={() => {}}
      />
    );
    const input = screen.getByLabelText("Email");

    expect(input).toBeInTheDocument();
    expect(input).toHaveAttribute("id", "email");
    expect(input).toHaveAttribute("name", "email");
    expect(screen.getByPlaceholderText("Enter email")).toBeInTheDocument();
  });

  it("Show error message when error prop is provided", () => {
    render(
      <FormInput
        label="Email"
        id="email"
        name="email"
        value=""
        error="Email is required"
        onChange={() => {}}
      />
    );

    expect(screen.getByText("Email is required")).toBeInTheDocument();
  });

  it("Check onChange with the updated value", async () => {
    const user = userEvent.setup();
    render(<ControlledFormInput />);
    const input = screen.getByLabelText("First Name");
    await user.type(input, "Teja");
    expect(input).toHaveValue("Teja");
  });
});
