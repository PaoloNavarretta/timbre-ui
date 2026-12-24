import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import { Switch } from "./Switch";

const meta = {
  title: "Components/Forms/Switch",
  component: Switch,
  args: { label: "Noise reduction" },
} satisfies Meta<typeof Switch>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Hidden from the sidebar and the Docs page: these stories exist only as tests. */
const testOnly = ["!dev", "!autodocs"];

// States

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const label = canvas.getByText("Noise reduction");
    const toggle = canvas.getByRole("switch", { name: "Noise reduction" });

    await userEvent.click(label);

    await expect(toggle).toBeChecked();
  },
};

export const On: Story = {
  args: { defaultChecked: true },
  play: async ({ canvas, userEvent }) => {
    const toggle = canvas.getByRole("switch", { name: "Noise reduction" });

    await userEvent.click(toggle);

    await expect(toggle).not.toBeChecked();
  },
};

export const WithDescription: Story = {
  args: { description: "Filters out keyboard and fan noise." },
  play: async ({ canvas }) => {
    const toggle = canvas.getByRole("switch", { name: "Noise reduction" });

    await expect(toggle).toHaveAccessibleDescription("Filters out keyboard and fan noise.");
  },
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvas, userEvent }) => {
    const toggle = canvas.getByRole("switch", { name: "Noise reduction" });

    await userEvent.click(canvas.getByText("Noise reduction"));

    await expect(toggle).toBeDisabled();
    await expect(toggle).not.toBeChecked();
  },
};

// Overview

function SwitchGallery() {
  return (
    <div style={{ display: "grid", gap: "var(--timbre-space-6)" }}>
      <Switch label="Noise reduction" />
      <Switch label="Noise reduction" defaultChecked />
      <Switch label="Noise reduction" disabled />
      <Switch label="Noise reduction" disabled defaultChecked />
      <Switch label="Noise reduction" description="Filters out keyboard and fan noise." />
    </div>
  );
}

export const Overview: Story = {
  render: () => <SwitchGallery />,
};

/** Forces the dark theme, so the a11y checks cover every state in it. */
export const OverviewDark: Story = {
  globals: { theme: "dark" },
  render: () => <SwitchGallery />,
};

// Tests

export const KeyboardToggle: Story = {
  tags: testOnly,
  play: async ({ canvas, userEvent }) => {
    const toggle = canvas.getByRole("switch", { name: "Noise reduction" });

    await userEvent.tab();
    await expect(toggle).toHaveFocus();

    await userEvent.keyboard(" ");
    await expect(toggle).toBeChecked();
  },
};

export const Controlled: Story = {
  tags: testOnly,
  args: { checked: true, onChange: fn() },
  play: async ({ args, canvas, userEvent }) => {
    const toggle = canvas.getByRole("switch", { name: "Noise reduction" });

    await userEvent.click(toggle);

    await expect(args.onChange).toHaveBeenCalled();
    await expect(toggle).toBeChecked();
  },
};

export const ClassNameOnWrapper: Story = {
  tags: testOnly,
  args: { className: "custom" },
  play: async ({ canvas }) => {
    const toggle = canvas.getByRole("switch", { name: "Noise reduction" });

    await expect(toggle).not.toHaveClass("custom");
    await expect(toggle.closest(".custom")).toContainElement(canvas.getByText("Noise reduction"));
  },
};

export const ForwardsRef: Story = {
  tags: testOnly,
  args: { ref: fn() },
  play: async ({ args, canvas }) => {
    await expect(args.ref).toHaveBeenCalledWith(canvas.getByRole("switch"));
  },
};
