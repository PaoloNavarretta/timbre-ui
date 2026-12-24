import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import { Separator } from "./Separator";

const meta = {
  title: "Components/Content/Separator",
  component: Separator,
} satisfies Meta<typeof Separator>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Hidden from the sidebar and the Docs page: these stories exist only as tests. */
const testOnly = ["!dev", "!autodocs"];

// States

export const Default: Story = {
  play: async ({ canvas }) => {
    // A native <hr> has the separator role.
    await expect(canvas.getByRole("separator")).toBeInTheDocument();
  },
};

// Overview

function SeparatorGallery() {
  return (
    <div style={{ display: "grid", gap: "var(--timbre-space-4)", maxWidth: 420 }}>
      <p style={{ margin: 0 }}>Recordings</p>
      <Separator />
      <p style={{ margin: 0 }}>Shared with you</p>
    </div>
  );
}

export const Overview: Story = {
  render: () => <SeparatorGallery />,
};

/** Forces the dark theme, so the a11y checks cover it too. */
export const OverviewDark: Story = {
  globals: { theme: "dark" },
  render: () => <SeparatorGallery />,
};

// Tests

export const ForwardsRef: Story = {
  tags: testOnly,
  args: { ref: fn() },
  play: async ({ args, canvas }) => {
    await expect(args.ref).toHaveBeenCalledWith(canvas.getByRole("separator"));
  },
};
