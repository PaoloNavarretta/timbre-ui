import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import { Select } from "./Select";

const options = (
  <>
    <option value="">Choose a language</option>
    <option value="en">English</option>
    <option value="it">Italiano</option>
    <option value="de">Deutsch</option>
  </>
);

const meta = {
  title: "Components/Forms/Select",
  component: Select,
  args: { label: "Transcript language", children: options },
} satisfies Meta<typeof Select>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Hidden from the sidebar and the Docs page: these stories exist only as tests. */
const testOnly = ["!dev", "!autodocs"];

// States

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: "Transcript language" });

    await userEvent.selectOptions(select, "Italiano");

    await expect(select).toHaveValue("it");
  },
};

export const WithDescription: Story = {
  args: { description: "Used for captions and search." },
  play: async ({ canvas }) => {
    const select = canvas.getByRole("combobox", { name: "Transcript language" });

    await expect(select).toHaveAccessibleDescription("Used for captions and search.");
  },
};

export const WithError: Story = {
  args: { error: "Choose a language for the transcript." },
  play: async ({ canvas }) => {
    const select = canvas.getByRole("combobox", { name: "Transcript language" });

    await expect(select).toHaveAttribute("aria-invalid", "true");
    await expect(select).toHaveAccessibleDescription("Choose a language for the transcript.");
  },
};

export const Disabled: Story = {
  args: { defaultValue: "en", disabled: true },
  play: async ({ canvas }) => {
    const select = canvas.getByRole("combobox", { name: "Transcript language" });

    await expect(select).toBeDisabled();
    await expect(select).toHaveValue("en");
  },
};

// Overview

function SelectGallery() {
  return (
    <div style={{ display: "grid", gap: "var(--timbre-space-6)", maxWidth: 320 }}>
      <Select label="Transcript language">{options}</Select>
      <Select label="Transcript language" description="Used for captions and search.">
        {options}
      </Select>
      <Select label="Transcript language" error="Choose a language for the transcript.">
        {options}
      </Select>
      <Select label="Transcript language" defaultValue="en" disabled>
        {options}
      </Select>
    </div>
  );
}

export const Overview: Story = {
  render: () => <SelectGallery />,
};

/** Forces the dark theme, so the a11y checks cover every state in it. */
export const OverviewDark: Story = {
  globals: { theme: "dark" },
  render: () => <SelectGallery />,
};

// Tests

export const ClassNameOnWrapper: Story = {
  tags: testOnly,
  args: { className: "custom" },
  play: async ({ canvas }) => {
    const select = canvas.getByRole("combobox", { name: "Transcript language" });

    await expect(select).not.toHaveClass("custom");
    await expect(select.closest(".custom")).toContainElement(
      canvas.getByText("Transcript language"),
    );
  },
};

export const Controlled: Story = {
  tags: testOnly,
  args: { value: "en", onChange: fn() },
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: "Transcript language" });

    await userEvent.selectOptions(select, "Deutsch");

    await expect(args.onChange).toHaveBeenCalled();
    await expect(select).toHaveValue("en");
  },
};

export const ForwardsRef: Story = {
  tags: testOnly,
  args: { ref: fn() },
  play: async ({ args, canvas }) => {
    await expect(args.ref).toHaveBeenCalledWith(canvas.getByRole("combobox"));
  },
};
