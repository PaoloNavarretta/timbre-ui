import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import { Textarea } from "./Textarea";

const meta = {
  title: "Components/Forms/Textarea",
  component: Textarea,
  args: { label: "Notes" },
} satisfies Meta<typeof Textarea>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Hidden from the sidebar and the Docs page: these stories exist only as tests. */
const testOnly = ["!dev", "!autodocs"];

// States

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const textarea = canvas.getByRole("textbox", { name: "Notes" });

    await userEvent.type(textarea, "First line{Enter}Second line");

    // Enter adds a line instead of submitting a form.
    await expect(textarea).toHaveValue("First line\nSecond line");
    await expect(textarea).toHaveAttribute("rows", "3");
  },
};

export const WithDescription: Story = {
  args: { description: "Only you can see your notes." },
  play: async ({ canvas }) => {
    const textarea = canvas.getByRole("textbox", { name: "Notes" });

    await expect(textarea).toHaveAccessibleDescription("Only you can see your notes.");
  },
};

export const WithError: Story = {
  args: {
    description: "Only you can see your notes.",
    error: "Keep notes under 500 characters.",
  },
  play: async ({ canvas }) => {
    const textarea = canvas.getByRole("textbox", { name: "Notes" });

    await expect(textarea).toHaveAttribute("aria-invalid", "true");
    await expect(textarea).toHaveAccessibleDescription(
      "Only you can see your notes. Keep notes under 500 characters.",
    );
  },
};

export const Disabled: Story = {
  args: { defaultValue: "Recorded on Friday.", disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("textbox", { name: "Notes" })).toBeDisabled();
  },
};

// Overview

function TextareaGallery() {
  return (
    <div style={{ display: "grid", gap: "var(--timbre-space-6)", maxWidth: 360 }}>
      <Textarea label="Notes" placeholder="What happened in the meeting?" />
      <Textarea label="Notes" description="Only you can see your notes." />
      <Textarea
        label="Notes"
        description="Only you can see your notes."
        error="Keep notes under 500 characters."
      />
      <Textarea label="Notes" defaultValue="Recorded on Friday." disabled />
    </div>
  );
}

export const Overview: Story = {
  render: () => <TextareaGallery />,
};

/** Forces the dark theme, so the a11y checks cover every state in it. */
export const OverviewDark: Story = {
  globals: { theme: "dark" },
  render: () => <TextareaGallery />,
};

// Tests

export const KeepsGivenRows: Story = {
  tags: testOnly,
  args: { rows: 6 },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("textbox")).toHaveAttribute("rows", "6");
  },
};

export const ClassNameOnWrapper: Story = {
  tags: testOnly,
  args: { className: "custom" },
  play: async ({ canvas }) => {
    const textarea = canvas.getByRole("textbox", { name: "Notes" });

    await expect(textarea).not.toHaveClass("custom");
    await expect(textarea.closest(".custom")).toContainElement(canvas.getByText("Notes"));
  },
};

export const Controlled: Story = {
  tags: testOnly,
  args: { value: "Recorded on Friday.", onChange: fn() },
  play: async ({ args, canvas, userEvent }) => {
    const textarea = canvas.getByRole("textbox", { name: "Notes" });

    await userEvent.type(textarea, "x");

    await expect(args.onChange).toHaveBeenCalled();
    await expect(textarea).toHaveValue("Recorded on Friday.");
  },
};

export const ForwardsRef: Story = {
  tags: testOnly,
  args: { ref: fn() },
  play: async ({ args, canvas }) => {
    await expect(args.ref).toHaveBeenCalledWith(canvas.getByRole("textbox"));
  },
};
