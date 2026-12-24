import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import { Checkbox } from "./Checkbox";

const meta = {
  title: "Components/Forms/Checkbox",
  component: Checkbox,
  args: { label: "Email me updates" },
} satisfies Meta<typeof Checkbox>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Hidden from the sidebar and the Docs page: these stories exist only as tests. */
const testOnly = ["!dev", "!autodocs"];

// States
export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const label = canvas.getByText("Email me updates");

    const checkbox = canvas.getByRole("checkbox", { name: "Email me updates" });

    await userEvent.click(label);

    await expect(checkbox).toBeChecked();
  },
};

export const Checked: Story = {
  args: { defaultChecked: true },
  play: async ({ canvas, userEvent }) => {
    const checkbox = canvas.getByRole("checkbox", { name: "Email me updates" });

    await userEvent.click(checkbox);

    await expect(checkbox).not.toBeChecked();
  },
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvas, userEvent }) => {
    const label = canvas.getByText("Email me updates");
    const checkbox = canvas.getByRole("checkbox", { name: "Email me updates" });

    await userEvent.click(label);

    await expect(checkbox).toBeDisabled();
    await expect(checkbox).not.toBeChecked();
  },
};

export const WithDescription: Story = {
  args: { description: "One email a month, no more." },
  play: async ({ canvas }) => {
    const checkbox = canvas.getByRole("checkbox", { name: "Email me updates" });

    await expect(checkbox).toHaveAccessibleDescription("One email a month, no more.");
  },
};

export const WithError: Story = {
  args: { label: "I accept the terms", error: "Accept the terms to continue." },
  play: async ({ canvas }) => {
    const checkbox = canvas.getByRole("checkbox", { name: "I accept the terms" });

    await expect(checkbox).toHaveAttribute("aria-invalid", "true");
    await expect(checkbox).toHaveAccessibleDescription("Accept the terms to continue.");
  },
};

export const Indeterminate: Story = {
  args: { label: "Select all", indeterminate: true },
  play: async ({ canvas }) => {
    const checkbox = canvas.getByRole("checkbox", { name: "Select all" });

    // Partially checked: the input's indeterminate property, announced as "mixed".
    await expect(checkbox).toBePartiallyChecked();
  },
};

// Overview

function CheckboxGallery() {
  return (
    <div style={{ display: "grid", gap: "var(--timbre-space-6)" }}>
      <Checkbox label="Email me updates" />
      <Checkbox label="Email me updates" defaultChecked />
      <Checkbox label="Email me updates" disabled />
      <Checkbox label="Email me updates" disabled defaultChecked />
      <Checkbox label="Select all" indeterminate />
      <Checkbox label="Select all" indeterminate disabled />
      <Checkbox label="Email me updates" description="One email a month, no more." />
      <Checkbox label="I accept the terms" error="Accept the terms to continue." />
    </div>
  );
}

export const Overview: Story = {
  render: () => <CheckboxGallery />,
};

/** Forces the dark theme, so the a11y checks cover every state in it. */
export const OverviewDark: Story = {
  globals: { theme: "dark" },
  render: () => <CheckboxGallery />,
};

// Tests
export const KeyboardToggle: Story = {
  tags: testOnly,
  play: async ({ canvas, userEvent }) => {
    const checkbox = canvas.getByRole("checkbox", { name: "Email me updates" });

    await userEvent.tab();

    await expect(checkbox).toHaveFocus();

    await userEvent.keyboard(" ");

    await expect(checkbox).toBeChecked();
  },
};

export const Controlled: Story = {
  tags: testOnly,
  args: { checked: true, onChange: fn() },
  play: async ({ args, canvas, userEvent }) => {
    const checkbox = canvas.getByRole("checkbox", { name: "Email me updates" });

    await userEvent.click(checkbox);

    await expect(args.onChange).toHaveBeenCalled();
    await expect(checkbox).toBeChecked();
  },
};

export const KeepsAppDescription: Story = {
  tags: testOnly,
  args: { "aria-describedby": "app-hint", description: "One email a month, no more." },
  render: (args) => (
    <>
      <Checkbox {...args} />
      <p id="app-hint">You can stop at any time.</p>
    </>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("checkbox")).toHaveAccessibleDescription(
      "You can stop at any time. One email a month, no more.",
    );
  },
};

// The class goes on the outer wrapper, which holds the label and the messages.
export const ClassNameOnWrapper: Story = {
  tags: testOnly,
  args: { className: "custom", description: "One email a month, no more." },
  play: async ({ canvas }) => {
    const checkbox = canvas.getByRole("checkbox", { name: "Email me updates" });
    const wrapper = checkbox.closest(".custom");

    await expect(checkbox).not.toHaveClass("custom");
    await expect(wrapper).toContainElement(canvas.getByText("Email me updates"));
    await expect(wrapper).toContainElement(canvas.getByText("One email a month, no more."));
  },
};

export const ForwardsRef: Story = {
  tags: testOnly,
  args: { ref: fn() },
  play: async ({ args, canvas }) => {
    const checkbox = canvas.getByRole("checkbox", { name: "Email me updates" });

    await expect(args.ref).toHaveBeenCalledWith(checkbox);
  },
};
