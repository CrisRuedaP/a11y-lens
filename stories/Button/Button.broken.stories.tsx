import type { Meta, StoryObj } from "@storybook/react";

const BrokenButton = () => (
  <div>
    <div onClick={() => alert("Submitted")} style={{ cursor: "pointer", padding: "8px 16px", background: "blue", color: "white", display: "inline-block" }}>
      Submit
    </div>
    <div onClick={() => alert("Deleted")} style={{ cursor: "pointer", padding: "8px 16px", background: "red", color: "white", display: "inline-block", marginLeft: "8px" }}>
      🗑
    </div>
  </div>
);

const meta: Meta = { title: "Button/Broken", component: BrokenButton };
export default meta;

export const Default: StoryObj = {};
