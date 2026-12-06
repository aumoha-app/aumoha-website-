import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Button } from "./button";
import { TextField } from "./text-field";
describe("accessible controls", () => {
  it("does not submit a form by default and prevents duplicate busy actions", () => {
    render(
      <form>
        <Button busy>Save</Button>
      </form>,
    );
    const button = screen.getByRole("button", { name: "Save" });
    expect(button).toHaveAttribute("type", "button");
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-busy", "true");
  });
  it("associates the label, hint and validation message", () => {
    render(
      <TextField
        id="name"
        label="Name"
        hint="Use your preferred name"
        error="Enter a name"
        required
      />,
    );
    const input = screen.getByRole("textbox", { name: "Name (required)" });
    expect(input).toBeInvalid();
    expect(input).toHaveAccessibleDescription(
      "Use your preferred name Enter a name",
    );
  });
});
