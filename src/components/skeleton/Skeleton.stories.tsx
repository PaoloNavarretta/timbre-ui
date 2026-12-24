import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import { Skeleton } from "./Skeleton";

const meta = {
  title: "Components/Feedback/Skeleton",
  component: Skeleton,
} satisfies Meta<typeof Skeleton>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Hidden from the sidebar and the Docs page: these stories exist only as tests. */
const testOnly = ["!dev", "!autodocs"];

// States

export const Default: Story = {
  play: async ({ canvasElement }) => {
    // Hidden from screen readers, so it has no role to find it by.
    const skeleton = canvasElement.querySelector("[data-shape]");

    await expect(skeleton).toHaveAttribute("aria-hidden", "true");
    await expect(skeleton).toHaveAttribute("data-shape", "text");
  },
};

export const Circle: Story = {
  args: { shape: "circle", width: 48 },
  play: async ({ canvasElement }) => {
    const skeleton = canvasElement.querySelector<HTMLElement>("[data-shape]");
    const box = skeleton?.getBoundingClientRect();

    await expect(box?.width).toBe(box?.height);
  },
};

// Overview

function SkeletonGallery() {
  return (
    // The region that is loading says so; the shapes inside are decorative.
    <div aria-busy="true" aria-label="Loading recording" role="group" style={{ maxWidth: 360 }}>
      <div style={{ display: "flex", gap: "var(--timbre-space-3)", alignItems: "center" }}>
        <Skeleton shape="circle" />
        <div style={{ flex: 1, display: "grid", gap: "var(--timbre-space-2)" }}>
          <Skeleton width="60%" />
          <Skeleton width="40%" />
        </div>
      </div>
      <div style={{ marginTop: "var(--timbre-space-4)" }}>
        <Skeleton shape="rect" height={120} />
      </div>
    </div>
  );
}

export const Overview: Story = {
  render: () => <SkeletonGallery />,
};

/** Forces the dark theme, so the a11y checks cover it too. */
export const OverviewDark: Story = {
  globals: { theme: "dark" },
  render: () => <SkeletonGallery />,
};

// Tests

export const KeepsAppStyle: Story = {
  tags: testOnly,
  args: { width: 100, style: { marginTop: 8 } },
  play: async ({ canvasElement }) => {
    const skeleton = canvasElement.querySelector<HTMLElement>("[data-shape]");

    await expect(skeleton?.style.width).toBe("100px");
    await expect(skeleton?.style.marginTop).toBe("8px");
  },
};

export const ForwardsRef: Story = {
  tags: testOnly,
  args: { ref: fn() },
  play: async ({ args, canvasElement }) => {
    await expect(args.ref).toHaveBeenCalledWith(canvasElement.querySelector("[data-shape]"));
  },
};
