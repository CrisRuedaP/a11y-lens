import React from "react";
import { addons, types } from "@storybook/manager-api";
import { Panel } from "./panel/Panel";
import { mockProps } from "./state/mockData";

const ADDON_ID = "a11y-lens";
const PANEL_ID = `${ADDON_ID}/panel`;

addons.register(ADDON_ID, () => {
  addons.add(PANEL_ID, {
    type: types.PANEL,
    title: "A11y Lens",
    render: ({ active }) => {
      if (!active) return null;
      return React.createElement(Panel, mockProps);
    },
  });
});
