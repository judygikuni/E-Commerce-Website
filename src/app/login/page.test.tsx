import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import SignIn from "./page"; 

jest.mock("next/navigation", () => {
  const mockPush = jest.fn();
  return {
    __esModule: true,
    useRouter: () => ({
      push: mockPush,
    }),
  };
});

jest.mock("next/link", () => ({
  __esModule: true,
  default: ({ children, ...props }: React.PropsWithChildren<any>) => <a {...props}>{children}</a>,
}));

jest.mock("next/image", () => ({
  __esModule: true,
  default: (props: any) => {
    const { priority, ...rest } = props;
    return <img {...rest} alt={props.alt || ""} />;
  },
}));

describe("SignIn Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    render(<SignIn />);
  });



  it("renders inputs and buttons", () => {
    expect(screen.getByPlaceholderText("Email or Phone Number")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Password")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Log In" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Forget Password?" })).toBeInTheDocument();
  });

  it("renders the create account link", () => {
    expect(screen.getByRole("link", { name: "Create account" })).toBeInTheDocument();
  });

  it("can change input values", () => {
    const emailInput = screen.getByPlaceholderText("Email or Phone Number");
    const passwordInput = screen.getByPlaceholderText("Password");

    fireEvent.change(emailInput, { target: { value: "test@example.com" } });
    fireEvent.change(passwordInput, { target: { value: "mypassword" } });

    expect(emailInput).toHaveValue("test@example.com");
    expect(passwordInput).toHaveValue("mypassword");
  });

  it("submits the form and calls router.push", () => {
    const logSpy = jest.spyOn(console, "log").mockImplementation(() => {});
    const emailInput = screen.getByPlaceholderText("Email or Phone Number");
    const passwordInput = screen.getByPlaceholderText("Password");
    const submitButton = screen.getByRole("button", { name: "Log In" });

    fireEvent.change(emailInput, { target: { value: "user@email.com" } });
    fireEvent.change(passwordInput, { target: { value: "pass123" } });
    fireEvent.click(submitButton);

    expect(logSpy).toHaveBeenCalledWith("Form submitted:", {
      email: "user@email.com",
      password: "pass123",
    });

    const { useRouter } = require("next/navigation");
    expect(useRouter().push).toHaveBeenCalledWith("/");

    logSpy.mockRestore();
  });
});