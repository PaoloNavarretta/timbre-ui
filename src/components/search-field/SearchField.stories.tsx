import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import { SearchField } from "./SearchField";

const meta = {
  title: "Components/Forms/SearchField",
  component: SearchField,
  args: { label: "Search recordings", placeholder: "Name or date" },
} satisfies Meta<typeof SearchField>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Hidden from the sidebar and the Docs page: these stories exist only as tests. */
const testOnly = ["!dev", "!autodocs"];

// States

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    // type="search" gives the searchbox role.
    const search = canvas.getByRole("searchbox", { name: "Search recordings" });

    await userEvent.type(search, "weekly");

    await expect(search).toHaveValue("weekly");
  },
};

export const HiddenLabel: Story = {
  args: { hideLabel: true },
  play: async ({ canvas }) => {
    // Hidden from the eye, still the accessible name.
    await expect(canvas.getByRole("searchbox", { name: "Search recordings" })).toBeInTheDocument();
  },
};

// Overview

function SearchFieldGallery() {
  return (
    <div style={{ display: "grid", gap: "var(--timbre-space-6)", maxWidth: 320 }}>
      <SearchField label="Search recordings" placeholder="Name or date" />
      <SearchField label="Search recordings" placeholder="Name or date" hideLabel />
      <SearchField label="Search recordings" defaultValue="weekly" disabled />
    </div>
  );
}

export const Overview: Story = {
  render: () => <SearchFieldGallery />,
};

/** Forces the dark theme, so the a11y checks cover it too. */
export const OverviewDark: Story = {
  globals: { theme: "dark" },
  render: () => <SearchFieldGallery />,
};

// Tests

export const ClassNameOnWrapper: Story = {
  tags: testOnly,
  args: { className: "custom" },
  play: async ({ canvas }) => {
    const search = canvas.getByRole("searchbox");

    await expect(search).not.toHaveClass("custom");
    await expect(search.closest(".custom")).toContainElement(canvas.getByText("Search recordings"));
  },
};

export const ForwardsRef: Story = {
  tags: testOnly,
  args: { ref: fn() },
  play: async ({ args, canvas }) => {
    await expect(args.ref).toHaveBeenCalledWith(canvas.getByRole("searchbox"));
  },
};
