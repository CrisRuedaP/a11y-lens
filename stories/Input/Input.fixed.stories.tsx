import type { Meta, StoryObj } from "@storybook/react";

const FixedInput = () => (
  <div>
    <label htmlFor="email">Email</label>
    <input id="email" type="email" placeholder="Enter your email" />
    <br />
    <label htmlFor="password">Password</label>
    <input id="password" type="password" placeholder="Enter your password" />
  </div>
);

const meta: Meta = { title: "Input/Fixed", component: FixedInput, parameters: { a11yLens: { pattern: "input" } } };
export default meta;

export const Default: StoryObj = {};
