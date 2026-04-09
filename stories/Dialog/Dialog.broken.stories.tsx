import type { Meta, StoryObj } from "@storybook/react";

const BrokenDialog = () => (
  <div role="dialog">
    <p>Are you sure you want to delete this item?</p>
    <button>✕</button>
    <button>Cancel</button>
    <button>Delete</button>
  </div>
);

const meta: Meta = { title: "Dialog/Broken", component: BrokenDialog };
export default meta;

export const Default: StoryObj = {};
