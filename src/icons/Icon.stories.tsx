import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { SearchIcon } from "./SearchIcon";

const meta = {
  title: "Components/Content/Icon",
  component: SearchIcon,
} satisfies Meta<typeof SearchIcon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Decorative: Story = {
  play: async ({ canvasElement }) => {
    const svg = canvasElement.querySelector("svg");

    await expect(svg).toHaveAttribute("aria-hidden", "true");
    await expect(svg).toHaveAttribute("width", "20");
  },
};

export const Labelled: Story = {
  args: { "aria-label": "Search", size: 24 },
  play: async ({ canvas }) => {
    const svg = canvas.getByRole("img", { name: "Search" });

    await expect(svg).not.toHaveAttribute("aria-hidden");
    await expect(svg).toHaveAttribute("width", "24");
  },
};

// The name comes from another element on the page, through its id.
export const LabelledBy: Story = {
  args: { "aria-labelledby": "search-title" },
  render: (args) => (
    <>
      <span id="search-title">Search</span>
      <SearchIcon {...args} />
    </>
  ),
  play: async ({ canvas }) => {
    const svg = canvas.getByRole("img", { name: "Search" });

    await expect(svg).not.toHaveAttribute("aria-hidden");
  },
};
