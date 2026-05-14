import type { Meta, StoryObj } from "@storybook/react";

const BrokenInput = () => (
  <div>
    <span>Email</span>
    <input type="text" placeholder="Enter your email" />
    <br />
    <span>Password</span>
    <input type="text" placeholder="Enter your password" />
  </div>
);

const meta: Meta = { title: "Input/Broken", component: BrokenInput, parameters: { a11yLens: { pattern: "input" } } };
export default meta;

export const Default: StoryObj = {};
