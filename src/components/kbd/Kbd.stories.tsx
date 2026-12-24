import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import { Kbd } from "./Kbd";

const meta = {
  title: "Components/Content/Kbd",
  component: Kbd,
  args: { children: "M" },
} satisfies Meta<typeof Kbd>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Hidden from the sidebar and the Docs page: these stories exist only as tests. */
const testOnly = ["!dev", "!autodocs"];

// States

export const Default: Story = {
  play: async ({ canvas }) => {
    // A native <kbd>: the meaning "keyboard input" is in the element.
    await expect(canvas.getByText("M").tagName).toBe("KBD");
  },
};

// Overview

function KbdGallery() {
  return (
    <p style={{ margin: 0, fontSize: "var(--timbre-text-body-size)" }}>
      Press <Kbd>M</Kbd> to unmute, or <Kbd>⌘</Kbd> <Kbd>K</Kbd> to search.
    </p>
  );
}

export const Overview: Story = {
  render: () => <KbdGallery />,
};

/** Forces the dark theme, so the a11y checks cover it too. */
export const OverviewDark: Story = {
  globals: { theme: "dark" },
  render: () => <KbdGallery />,
};

// Tests

export const ForwardsRef: Story = {
  tags: testOnly,
  args: { ref: fn() },
  play: async ({ args, canvas }) => {
    await expect(args.ref).toHaveBeenCalledWith(canvas.getByText("M"));
  },
};
