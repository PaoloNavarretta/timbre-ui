import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import { Spinner } from "./Spinner";

const meta = {
  title: "Components/Feedback/Spinner",
  component: Spinner,
} satisfies Meta<typeof Spinner>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Hidden from the sidebar and the Docs page: these stories exist only as tests. */
const testOnly = ["!dev", "!autodocs"];

// States

export const Default: Story = {
  play: async ({ canvas }) => {
    // A status is not named by its content: screen readers read the content
    // when it appears. So the test checks the role, then the hidden text.
    const spinner = canvas.getByRole("status");

    await expect(spinner).toHaveTextContent("Loading");
    await expect(spinner).toHaveAttribute("data-size", "md");
  },
};

export const WithLabel: Story = {
  args: { label: "Loading recordings" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("status")).toHaveTextContent("Loading recordings");
  },
};

// Sizes

export const Small: Story = {
  args: { size: "sm" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("status")).toHaveAttribute("data-size", "sm");
  },
};

export const Large: Story = {
  args: { size: "lg" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("status")).toHaveAttribute("data-size", "lg");
  },
};

// Overview

function SpinnerGallery() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "var(--timbre-space-6)" }}>
      <Spinner size="sm" />
      <Spinner />
      <Spinner size="lg" />
      <span style={{ color: "var(--timbre-color-ink-muted)" }}>
        <Spinner label="Loading comments" />
      </span>
    </div>
  );
}

export const Overview: Story = {
  render: () => <SpinnerGallery />,
};

/** Forces the dark theme, so the a11y checks cover it too. */
export const OverviewDark: Story = {
  globals: { theme: "dark" },
  render: () => <SpinnerGallery />,
};

// Tests

export const MergesClassName: Story = {
  tags: testOnly,
  args: { className: "custom" },
  play: async ({ canvas }) => {
    const spinner = canvas.getByRole("status");

    await expect(spinner).toHaveClass("custom");
    await expect(spinner.classList.length).toBeGreaterThan(1);
  },
};

export const ForwardsRef: Story = {
  tags: testOnly,
  args: { ref: fn() },
  play: async ({ args, canvas }) => {
    await expect(args.ref).toHaveBeenCalledWith(canvas.getByRole("status"));
  },
};
