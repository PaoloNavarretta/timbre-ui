import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import { Badge } from "./Badge";

const meta = {
  title: "Components/Feedback/Badge",
  component: Badge,
  args: { children: "Beta" },
} satisfies Meta<typeof Badge>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Hidden from the sidebar and the Docs page: these stories exist only as tests. */
const testOnly = ["!dev", "!autodocs"];

// States

export const Default: Story = {
  play: async ({ canvas }) => {
    const badge = canvas.getByText("Beta");

    await expect(badge).toHaveAttribute("data-tone", "neutral");
    await expect(badge).not.toHaveAttribute("data-dot");
  },
};

export const WithDot: Story = {
  args: { tone: "sage", dot: true, children: "Online" },
  play: async ({ canvas }) => {
    const badge = canvas.getByText("Online");

    await expect(badge).toHaveAttribute("data-tone", "sage");
    await expect(badge).toHaveAttribute("data-dot");
  },
};

// Overview

function BadgeGallery() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--timbre-space-3)" }}>
      <Badge>3 files</Badge>
      <Badge tone="primary">New</Badge>
      <Badge tone="sage" dot>
        Online
      </Badge>
      <Badge tone="lavender">Beta</Badge>
      <Badge tone="butter">Pending</Badge>
      <Badge tone="sky">Draft</Badge>
      <Badge tone="danger" dot>
        Recording
      </Badge>
    </div>
  );
}

export const Overview: Story = {
  render: () => <BadgeGallery />,
};

/** Forces the dark theme, so the a11y checks cover every tone in it. */
export const OverviewDark: Story = {
  globals: { theme: "dark" },
  render: () => <BadgeGallery />,
};

// Tests

export const MergesClassName: Story = {
  tags: testOnly,
  args: { className: "custom" },
  play: async ({ canvas }) => {
    const badge = canvas.getByText("Beta");

    await expect(badge).toHaveClass("custom");
    await expect(badge.classList.length).toBeGreaterThan(1);
  },
};

export const ForwardsRef: Story = {
  tags: testOnly,
  args: { ref: fn() },
  play: async ({ args, canvas }) => {
    await expect(args.ref).toHaveBeenCalledWith(canvas.getByText("Beta"));
  },
};
