import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import { Avatar } from "./Avatar";

const meta = {
  title: "Components/Content/Avatar",
  component: Avatar,
  args: { name: "Ada Lovelace" },
} satisfies Meta<typeof Avatar>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Hidden from the sidebar and the Docs page: these stories exist only as tests. */
const testOnly = ["!dev", "!autodocs"];

// States

export const Initials: Story = {
  play: async ({ canvas }) => {
    const avatar = canvas.getByRole("img", { name: "Ada Lovelace" });

    await expect(avatar).toHaveTextContent("AL");
  },
};

export const WithImage: Story = {
  // An image from Storybook's static files, served at /logos.
  args: { src: "./logos/monogram-small.svg", size: "lg" },
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByRole("img", { name: "Ada Lovelace" })).toBeInTheDocument();
    // The inner image is decorative: the avatar already has the name.
    await expect(canvasElement.querySelector("img")).toHaveAttribute("alt", "");
  },
};

export const BrokenImage: Story = {
  args: { src: "./does-not-exist.png" },
  play: async ({ canvas }) => {
    // When the image fails, the initials take its place.
    await expect(await canvas.findByText("AL")).toBeInTheDocument();
  },
};

// Overview

function AvatarGallery() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "var(--timbre-space-3)" }}>
      <Avatar name="Ada Lovelace" size="sm" />
      <Avatar name="Grace Hopper" />
      <Avatar name="Alan Turing" size="lg" />
      <Avatar name="Timbre" src="./logos/monogram-small.svg" size="lg" />
    </div>
  );
}

export const Overview: Story = {
  render: () => <AvatarGallery />,
};

/** Forces the dark theme, so the a11y checks cover it too. */
export const OverviewDark: Story = {
  globals: { theme: "dark" },
  render: () => <AvatarGallery />,
};

// Tests

export const OneWordName: Story = {
  tags: testOnly,
  args: { name: "ada" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("img", { name: "ada" })).toHaveTextContent("A");
  },
};

export const ForwardsRef: Story = {
  tags: testOnly,
  args: { ref: fn() },
  play: async ({ args, canvas }) => {
    await expect(args.ref).toHaveBeenCalledWith(canvas.getByRole("img"));
  },
};
