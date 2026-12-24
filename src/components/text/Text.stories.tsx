import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import { Text } from "./Text";

const meta = {
  title: "Components/Content/Text",
  component: Text,
  args: { children: "Recordings are kept for 90 days." },
} satisfies Meta<typeof Text>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Hidden from the sidebar and the Docs page: these stories exist only as tests. */
const testOnly = ["!dev", "!autodocs"];

// States

export const Default: Story = {
  play: async ({ canvas }) => {
    const text = canvas.getByText("Recordings are kept for 90 days.");

    await expect(text.tagName).toBe("P");
    await expect(text).toHaveAttribute("data-size", "body");
    await expect(text).toHaveAttribute("data-tone", "default");
  },
};

export const Muted: Story = {
  args: { size: "body-sm", tone: "muted" },
  play: async ({ canvas }) => {
    const text = canvas.getByText("Recordings are kept for 90 days.");

    await expect(text).toHaveAttribute("data-size", "body-sm");
    await expect(text).toHaveAttribute("data-tone", "muted");
  },
};

// Overview

function TextGallery() {
  return (
    <div style={{ display: "grid", gap: "var(--timbre-space-3)", maxWidth: 420 }}>
      <Text size="body-lg">A warm, accessible component library.</Text>
      <Text>Recordings are kept for 90 days, then removed.</Text>
      <Text size="body-sm" tone="muted">
        Last edited by Ada, two hours ago.
      </Text>
      <Text size="caption" tone="muted">
        Version 0.3.0
      </Text>
    </div>
  );
}

export const Overview: Story = {
  render: () => <TextGallery />,
};

/** Forces the dark theme, so the a11y checks cover it too. */
export const OverviewDark: Story = {
  globals: { theme: "dark" },
  render: () => <TextGallery />,
};

// Tests

export const MergesClassName: Story = {
  tags: testOnly,
  args: { className: "custom" },
  play: async ({ canvas }) => {
    const text = canvas.getByText("Recordings are kept for 90 days.");

    await expect(text).toHaveClass("custom");
    await expect(text.classList.length).toBeGreaterThan(1);
  },
};

export const ForwardsRef: Story = {
  tags: testOnly,
  args: { ref: fn() },
  play: async ({ args, canvas }) => {
    await expect(args.ref).toHaveBeenCalledWith(
      canvas.getByText("Recordings are kept for 90 days."),
    );
  },
};
