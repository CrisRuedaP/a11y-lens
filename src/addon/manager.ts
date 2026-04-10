import React from "react";
import { addons, types } from "@storybook/manager-api";
import { Panel } from "./panel/Panel";
import { mockDialogMissingName } from "./state/mockData";

const ADDON_ID = "a11y-lens";
const PANEL_ID = `${ADDON_ID}/panel`;

addons.register(ADDON_ID, () => {
  addons.add(PANEL_ID, {
    type: types.PANEL,
    title: "A11y Lens",
    render: ({ active }) => {
      if (!active) return null;
      // Phase 2 will replace this with real analysis data
      return React.createElement(Panel, mockDialogMissingName);
    },
  });
});
