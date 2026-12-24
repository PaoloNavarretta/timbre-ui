import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import { Progress } from "./Progress";

const meta = {
  title: "Components/Feedback/Progress",
  component: Progress,
  args: { label: "Uploading recording", value: 40 },
} satisfies Meta<typeof Progress>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Hidden from the sidebar and the Docs page: these stories exist only as tests. */
const testOnly = ["!dev", "!autodocs"];

// States

export const Default: Story = {
  play: async ({ canvas }) => {
    // A native <progress> has the progressbar role, named by its label.
    const bar = canvas.getByRole<HTMLProgressElement>("progressbar", {
      name: "Uploading recording",
    });

    await expect(bar.value).toBe(40);
    await expect(bar.max).toBe(100);
  },
};

export const WithValue: Story = {
  args: { showValue: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("40%")).toBeInTheDocument();
  },
};

export const Indeterminate: Story = {
  args: { label: "Preparing transcript", value: undefined, showValue: true },
  play: async ({ canvas }) => {
    const bar = canvas.getByRole<HTMLProgressElement>("progressbar", {
      name: "Preparing transcript",
    });

    // Without a value, position is -1: the browser treats the bar as indeterminate.
    await expect(bar.position).toBe(-1);
    // No percentage to show.
    await expect(canvas.queryByText(/%$/)).not.toBeInTheDocument();
  },
};

// Overview

function ProgressGallery() {
  return (
    <div style={{ display: "grid", gap: "var(--timbre-space-6)", maxWidth: 360 }}>
      <Progress label="Uploading recording" value={40} showValue />
      <Progress label="Storage used" value={18} max={20} showValue />
      <Progress label="Preparing transcript" />
    </div>
  );
}

export const Overview: Story = {
  render: () => <ProgressGallery />,
};

/** Forces the dark theme, so the a11y checks cover it too. */
export const OverviewDark: Story = {
  globals: { theme: "dark" },
  render: () => <ProgressGallery />,
};

// Tests

export const ClassNameOnWrapper: Story = {
  tags: testOnly,
  args: { className: "custom" },
  play: async ({ canvas }) => {
    const bar = canvas.getByRole("progressbar");

    await expect(bar).not.toHaveClass("custom");
    await expect(bar.closest(".custom")).toContainElement(canvas.getByText("Uploading recording"));
  },
};

export const ForwardsRef: Story = {
  tags: testOnly,
  args: { ref: fn() },
  play: async ({ args, canvas }) => {
    await expect(args.ref).toHaveBeenCalledWith(canvas.getByRole("progressbar"));
  },
};
