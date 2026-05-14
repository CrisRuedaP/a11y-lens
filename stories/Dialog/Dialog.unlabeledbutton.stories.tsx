import type { Meta, StoryObj } from "@storybook/react";

const DialogUnlabeledButton = () => (
  <div role="dialog" aria-labelledby="dialog-title">
    <h2 id="dialog-title">Confirm deletion</h2>
    <button>✕</button>
    <p>Are you sure you want to delete this item?</p>
    <button>Cancel</button>
    <button>Delete</button>
  </div>
);

const meta: Meta = { title: "Dialog/UnlabeledButton", component: DialogUnlabeledButton, parameters: { a11yLens: { pattern: "dialog" } } };
export default meta;

export const Default: StoryObj = {};
