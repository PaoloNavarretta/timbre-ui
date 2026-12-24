import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import { Link } from "./Link";

const meta = {
  title: "Components/Actions/Link",
  component: Link,
  args: { href: "#settings", children: "Recording settings" },
} satisfies Meta<typeof Link>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Hidden from the sidebar and the Docs page: these stories exist only as tests. */
const testOnly = ["!dev", "!autodocs"];

// States

export const Default: Story = {
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: "Recording settings" });

    await expect(link).toHaveAttribute("href", "#settings");
    await expect(link).not.toHaveAttribute("target");
  },
};

export const External: Story = {
  args: { href: "https://www.w3.org/WAI/", children: "Web accessibility", external: true },
  play: async ({ canvas }) => {
    // The hidden text is part of the name: screen readers hear about the new tab.
    const link = canvas.getByRole("link", { name: "Web accessibility (opens in a new tab)" });

    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
  },
};

// Overview

function LinkGallery() {
  return (
    <p style={{ margin: 0, maxWidth: 420, fontSize: "var(--timbre-text-body-size)" }}>
      Change the microphone in <Link href="#settings">recording settings</Link>, or read the{" "}
      <Link href="https://www.w3.org/WAI/" external>
        accessibility guidelines
      </Link>{" "}
      we follow.
    </p>
  );
}

export const Overview: Story = {
  render: () => <LinkGallery />,
};

/** Forces the dark theme, so the a11y checks cover it too. */
export const OverviewDark: Story = {
  globals: { theme: "dark" },
  render: () => <LinkGallery />,
};

// Tests

export const KeepsAppTarget: Story = {
  tags: testOnly,
  // The app's own target and rel win over the ones `external` sets.
  args: { external: true, target: "docs", rel: "noopener" },
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link");

    await expect(link).toHaveAttribute("target", "docs");
    await expect(link).toHaveAttribute("rel", "noopener");
  },
};

export const MergesClassName: Story = {
  tags: testOnly,
  args: { className: "custom" },
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link");

    await expect(link).toHaveClass("custom");
    await expect(link.classList.length).toBeGreaterThan(1);
  },
};

export const ForwardsRef: Story = {
  tags: testOnly,
  args: { ref: fn() },
  play: async ({ args, canvas }) => {
    await expect(args.ref).toHaveBeenCalledWith(canvas.getByRole("link"));
  },
};
