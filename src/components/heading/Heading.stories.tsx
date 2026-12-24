import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import { Heading } from "./Heading";

const meta = {
  title: "Components/Content/Heading",
  component: Heading,
  args: { level: 2, children: "Recordings" },
} satisfies Meta<typeof Heading>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Hidden from the sidebar and the Docs page: these stories exist only as tests. */
const testOnly = ["!dev", "!autodocs"];

// States

export const Default: Story = {
  play: async ({ canvas }) => {
    const heading = canvas.getByRole("heading", { level: 2, name: "Recordings" });

    // h2 looks like a title by default.
    await expect(heading).toHaveAttribute("data-size", "title");
  },
};

export const LevelAndSizeApart: Story = {
  // An h2 that looks like a small heading, for a sidebar: the outline stays right.
  args: { size: "heading" },
  play: async ({ canvas }) => {
    const heading = canvas.getByRole("heading", { level: 2 });

    await expect(heading).toHaveAttribute("data-size", "heading");
  },
};

// Overview

function HeadingGallery() {
  return (
    <div style={{ display: "grid", gap: "var(--timbre-space-4)" }}>
      <Heading level={1}>Weekly review</Heading>
      <Heading level={2}>Recordings</Heading>
      <Heading level={3}>Shared with you</Heading>
    </div>
  );
}

export const Overview: Story = {
  render: () => <HeadingGallery />,
};

/** Forces the dark theme, so the a11y checks cover it too. */
export const OverviewDark: Story = {
  globals: { theme: "dark" },
  render: () => <HeadingGallery />,
};

// Tests

export const MergesClassName: Story = {
  tags: testOnly,
  args: { className: "custom" },
  play: async ({ canvas }) => {
    const heading = canvas.getByRole("heading");

    await expect(heading).toHaveClass("custom");
    await expect(heading.classList.length).toBeGreaterThan(1);
  },
};

export const ForwardsRef: Story = {
  tags: testOnly,
  args: { ref: fn() },
  play: async ({ args, canvas }) => {
    await expect(args.ref).toHaveBeenCalledWith(canvas.getByRole("heading"));
  },
};
