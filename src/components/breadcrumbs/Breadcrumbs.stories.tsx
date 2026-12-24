import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import { Breadcrumbs } from "./Breadcrumbs";

const meta = {
  title: "Components/Navigation/Breadcrumbs",
  component: Breadcrumbs,
  args: {
    items: [
      { label: "Library", href: "#library" },
      { label: "Weekly reviews", href: "#weekly" },
      { label: "Friday, 24 May" },
    ],
  },
} satisfies Meta<typeof Breadcrumbs>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Hidden from the sidebar and the Docs page: these stories exist only as tests. */
const testOnly = ["!dev", "!autodocs"];

// States

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("navigation", { name: "Breadcrumb" })).toBeInTheDocument();
    await expect(canvas.getAllByRole("listitem")).toHaveLength(3);
    await expect(canvas.getByRole("link", { name: "Library" })).toHaveAttribute("href", "#library");

    // The current page is the last crumb: not a link, marked as current.
    const current = canvas.getByText("Friday, 24 May");
    await expect(current).toHaveAttribute("aria-current", "page");
    await expect(canvas.queryByRole("link", { name: "Friday, 24 May" })).not.toBeInTheDocument();
  },
};

// Overview

export const Overview: Story = {};

/** Forces the dark theme, so the a11y checks cover it too. */
export const OverviewDark: Story = {
  globals: { theme: "dark" },
};

// Tests

export const KeepsGivenLabel: Story = {
  tags: testOnly,
  args: { "aria-label": "You are here" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("navigation", { name: "You are here" })).toBeInTheDocument();
  },
};

export const ForwardsRef: Story = {
  tags: testOnly,
  args: { ref: fn() },
  play: async ({ args, canvas }) => {
    await expect(args.ref).toHaveBeenCalledWith(canvas.getByRole("navigation"));
  },
};
