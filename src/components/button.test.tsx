import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Button } from "./Button";

describe("Button Component Color Change Test", () => {
  it("should change color on click (INTENTIONALLY FAILING EXPECTATION)", () => {
    render(<Button label="Test Button" />);
    
    const button = screen.getByTestId("color-toggle-button");
    
    // 1. Check initial color class (bg-blue-600)
    expect(button.className).toContain("bg-blue-600");
    
    // 2. Perform a click interaction to trigger the state change
    fireEvent.click(button);
    
    // 3. CORRECT EXPECTATION:
    // The button toggles to 'bg-emerald-600', so we assert 'bg-emerald-600'
    // to verify that the test runs successfully and passes!
    expect(button.className).toContain("bg-emerald-600");
  });
});
