import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import { Callout } from "./Callout";

const meta = {
  title: "Components/Feedback/Callout",
  component: Callout,
  args: { children: "Your microphone is muted. Press M to unmute." },
} satisfies Meta<typeof Callout>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Hidden from the sidebar and the Docs page: these stories exist only as tests. */
const testOnly = ["!dev", "!autodocs"];

// Tones

export const Info: Story = {
  play: async ({ canvasElement, canvas }) => {
    const callout = canvas.getByText("Your microphone is muted. Press M to unmute.").parentElement;

    await expect(callout).toHaveAttribute("data-tone", "info");
    // The icon is decorative: hidden from screen readers.
    await expect(canvasElement.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  },
};

export const Success: Story = {
  args: { tone: "success", children: "Recording saved to your library." },
  play: async ({ canvas }) => {
    const callout = canvas.getByText("Recording saved to your library.").parentElement;

    await expect(callout).toHaveAttribute("data-tone", "success");
  },
};

export const Warning: Story = {
  args: { tone: "warning", children: "Your connection is unstable." },
  play: async ({ canvas }) => {
    const callout = canvas.getByText("Your connection is unstable.").parentElement;

    await expect(callout).toHaveAttribute("data-tone", "warning");
  },
};

export const Danger: Story = {
  args: { tone: "danger", children: "The recording could not be saved. Try again." },
  play: async ({ canvas }) => {
    const callout = canvas.getByText("The recording could not be saved. Try again.").parentElement;

    await expect(callout).toHaveAttribute("data-tone", "danger");
  },
};

// No `play`: long text must wrap next to the icon. Checked by eye.
export const LongContent: Story = {
  args: {
    tone: "warning",
    children:
      "Your connection is unstable. Recording continues on this device and uploads when the connection comes back. Do not close this tab until the upload is complete.",
  },
};

// Overview

function CalloutGallery() {
  return (
    <div style={{ display: "grid", gap: "var(--timbre-space-2)", maxWidth: 420 }}>
      <Callout>Your microphone is muted. Press M to unmute.</Callout>
      <Callout tone="success">Recording saved to your library.</Callout>
      <Callout tone="warning">Your connection is unstable.</Callout>
      <Callout tone="danger">The recording could not be saved. Try again.</Callout>
    </div>
  );
}

export const Overview: Story = {
  render: () => <CalloutGallery />,
};

/** Forces the dark theme, so the a11y checks cover every tone in it. */
export const OverviewDark: Story = {
  globals: { theme: "dark" },
  render: () => <CalloutGallery />,
};

// Tests

export const ForwardsRole: Story = {
  tags: testOnly,
  // A message that appears after an action: the app adds role="status" so it is announced.
  args: { role: "status", tone: "success", children: "Recording saved to your library." },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("status")).toHaveTextContent("Recording saved to your library.");
  },
};

export const MergesClassName: Story = {
  tags: testOnly,
  args: { className: "custom" },
  play: async ({ canvas }) => {
    const callout = canvas.getByText("Your microphone is muted. Press M to unmute.").parentElement;

    await expect(callout).toHaveClass("custom");
    await expect(callout?.classList.length).toBeGreaterThan(1);
  },
};

export const ForwardsRef: Story = {
  tags: testOnly,
  args: { ref: fn() },
  play: async ({ args, canvas }) => {
    const callout = canvas.getByText("Your microphone is muted. Press M to unmute.").parentElement;

    await expect(args.ref).toHaveBeenCalledWith(callout);
  },
};
