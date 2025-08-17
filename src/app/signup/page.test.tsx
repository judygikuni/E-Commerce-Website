import React from "react";
import { render } from "@testing-library/react";
import "@testing-library/jest-dom";
import SignUp from "./page";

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


describe("SignUp Component", () => {
  it("renders without crashing", () => {
    render(<SignUp />);
  });
});