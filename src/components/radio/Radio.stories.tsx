import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import { Radio } from "./Radio";
import { RadioGroup } from "./RadioGroup";

const options = (
  <>
    <Radio label="Standard" value="standard" />
    <Radio label="High" value="high" />
    <Radio label="Lossless" value="lossless" />
  </>
);

const meta = {
  title: "Components/Forms/Radio",
  component: RadioGroup,
  args: { legend: "Recording quality", children: options },
} satisfies Meta<typeof RadioGroup>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Hidden from the sidebar and the Docs page: these stories exist only as tests. */
const testOnly = ["!dev", "!autodocs"];

// States

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    // The fieldset is a group named by its legend.
    await expect(canvas.getByRole("group", { name: "Recording quality" })).toBeInTheDocument();

    await userEvent.click(canvas.getByText("High"));

    await expect(canvas.getByRole("radio", { name: "High" })).toBeChecked();
    await expect(canvas.getByRole("radio", { name: "Standard" })).not.toBeChecked();
  },
};

export const WithDescription: Story = {
  args: { description: "Higher quality uses more storage." },
  play: async ({ canvas }) => {
    const group = canvas.getByRole("group", { name: "Recording quality" });

    await expect(group).toHaveAccessibleDescription("Higher quality uses more storage.");
  },
};

export const WithError: Story = {
  args: { error: "Choose a recording quality." },
  play: async ({ canvas }) => {
    const group = canvas.getByRole("group", { name: "Recording quality" });

    await expect(group).toHaveAccessibleDescription("Choose a recording quality.");
    await expect(group).toHaveAttribute("data-invalid");
  },
};

export const Disabled: Story = {
  // `disabled` on the fieldset disables every radio inside it: native behaviour.
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("radio", { name: "Standard" })).toBeDisabled();
    await expect(canvas.getByRole("radio", { name: "High" })).toBeDisabled();
    await expect(canvas.getByRole("radio", { name: "Lossless" })).toBeDisabled();
  },
};

// Overview

function RadioGallery() {
  return (
    <div style={{ display: "grid", gap: "var(--timbre-space-8)" }}>
      <RadioGroup legend="Recording quality" description="Higher quality uses more storage.">
        <Radio label="Standard" value="standard" />
        <Radio label="High" value="high" defaultChecked />
        <Radio label="Lossless" value="lossless" disabled />
      </RadioGroup>
      <RadioGroup legend="Recording quality" error="Choose a recording quality.">
        {options}
      </RadioGroup>
      <RadioGroup legend="Recording quality" disabled>
        <Radio label="Standard" value="standard" defaultChecked />
        <Radio label="High" value="high" />
      </RadioGroup>
    </div>
  );
}

export const Overview: Story = {
  render: () => <RadioGallery />,
};

/** Forces the dark theme, so the a11y checks cover every state in it. */
export const OverviewDark: Story = {
  globals: { theme: "dark" },
  render: () => <RadioGallery />,
};

// Tests

export const ArrowKeys: Story = {
  tags: testOnly,
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole("radio", { name: "Standard" })).toHaveFocus();

    // Native radios in one group: an arrow moves the focus and the choice together.
    await userEvent.keyboard("{ArrowDown}");
    await expect(canvas.getByRole("radio", { name: "High" })).toBeChecked();
  },
};

export const SharesOneName: Story = {
  tags: testOnly,
  args: { name: "quality" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("radio", { name: "Standard" })).toHaveAttribute(
      "name",
      "quality",
    );
    await expect(canvas.getByRole("radio", { name: "High" })).toHaveAttribute("name", "quality");
    await expect(canvas.getByRole("radio", { name: "Lossless" })).toHaveAttribute(
      "name",
      "quality",
    );
  },
};

const radioRef = fn();

export const ForwardsRef: Story = {
  tags: testOnly,
  args: { children: <Radio label="Standard" value="standard" ref={radioRef} /> },
  play: async ({ canvas }) => {
    await expect(radioRef).toHaveBeenCalledWith(canvas.getByRole("radio", { name: "Standard" }));
  },
};
