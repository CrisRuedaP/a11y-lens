import type { Meta, StoryObj } from "@storybook/react";

const FixedDialog = () => (
  <dialog aria-labelledby="dialog-title" open>
    <h2 id="dialog-title">Confirm deletion</h2>
    <button aria-label="Close dialog">✕</button>
    <p>Are you sure you want to delete this item?</p>
    <button>Cancel</button>
    <button>Delete</button>
  </dialog>
);

const meta: Meta = { title: "Dialog/Fixed", component: FixedDialog, parameters: { a11yLens: { pattern: "dialog" } } };
export default meta;

export const Default: StoryObj = {};
