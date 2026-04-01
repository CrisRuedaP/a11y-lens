import { addons, types } from "@storybook/manager-api";

const ADDON_ID = "a11y-lens";
const PANEL_ID = `${ADDON_ID}/panel`;

addons.register(ADDON_ID, () => {
  addons.add(PANEL_ID, {
    type: types.PANEL,
    title: "A11y Lens",
    render: ({ active }) => {
      if (!active) return null;
      return null; // Phase 1 lo reemplaza con el panel real
    },
  });
});
