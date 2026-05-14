import type { Meta, StoryObj } from "@storybook/react";

const DialogMissingName = () => (
  <div role="dialog">
    <h2>Confirm deletion</h2>
    <p>Are you sure you want to delete this item?</p>
    <button aria-label="Close dialog">✕</button>
    <button>Cancel</button>
    <button>Delete</button>
  </div>
);

const meta: Meta = { title: "Dialog/MissingName", component: DialogMissingName, parameters: { a11yLens: { pattern: "dialog" } } };
export default meta;

export const Default: StoryObj = {};
