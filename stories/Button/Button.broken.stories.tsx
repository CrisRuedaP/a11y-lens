import type { Meta, StoryObj } from "@storybook/react";

const BrokenButton = () => (
  <div>
    <button type="submit" onClick={() => alert("Submitted")} style={{ padding: "8px 16px", background: "blue", color: "white", border: "none", cursor: "pointer" }}>
      Submit
    </button>
    <button type="button" onClick={() => alert("Deleted")} style={{ padding: "8px 16px", background: "red", color: "white", border: "none", cursor: "pointer", marginLeft: "8px" }}>
      🗑
    </button>
  </div>
);

const meta: Meta = { title: "Button/Broken", component: BrokenButton };
export default meta;

export const Default: StoryObj = {};
