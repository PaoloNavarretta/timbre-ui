import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import { Card } from "./Card";
import { Button } from "../button";

const meta = {
  title: "Components/Content/Card",
  component: Card,
  args: {
    children: (
      <>
        <h3 style={{ margin: 0 }}>Weekly review</h3>
        <p style={{ margin: 0 }}>Every Friday at 10:00, with the whole design team.</p>
      </>
    ),
  },
} satisfies Meta<typeof Card>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Hidden from the sidebar and the Docs page: these stories exist only as tests. */
const testOnly = ["!dev", "!autodocs"];

// States

export const Default: Story = {
  play: async ({ canvas }) => {
    // The card adds no role: the heading inside is what screen readers find.
    await expect(canvas.getByRole("heading", { name: "Weekly review" })).toBeInTheDocument();
  },
};

// Overview

function CardGallery() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
        gap: "var(--timbre-space-4)",
      }}
    >
      <Card>
        <h3 style={{ margin: 0 }}>Weekly review</h3>
        <p style={{ margin: 0 }}>Every Friday at 10:00, with the whole design team.</p>
      </Card>
      <Card>
        <h3 style={{ margin: 0 }}>Storage</h3>
        <p style={{ margin: 0 }}>18 of 20 GB used. Old recordings are removed after 90 days.</p>
        <div>
          <Button variant="primary">Upgrade</Button>
        </div>
      </Card>
    </div>
  );
}

export const Overview: Story = {
  render: () => <CardGallery />,
};

/** Forces the dark theme, so the a11y checks cover it too. */
export const OverviewDark: Story = {
  globals: { theme: "dark" },
  render: () => <CardGallery />,
};

// Tests

export const MergesClassName: Story = {
  tags: testOnly,
  args: { className: "custom" },
  play: async ({ canvas }) => {
    const card = canvas.getByRole("heading").parentElement;

    await expect(card).toHaveClass("custom");
    await expect(card?.classList.length).toBeGreaterThan(1);
  },
};

export const ForwardsNativeAttributes: Story = {
  tags: testOnly,
  // An app can make the card a landmark: role and name reach the <div>.
  args: { role: "region", "aria-label": "Weekly review" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("region", { name: "Weekly review" })).toBeInTheDocument();
  },
};

export const ForwardsRef: Story = {
  tags: testOnly,
  args: { ref: fn() },
  play: async ({ args, canvas }) => {
    await expect(args.ref).toHaveBeenCalledWith(canvas.getByRole("heading").parentElement);
  },
};
