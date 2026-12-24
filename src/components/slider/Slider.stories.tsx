import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fireEvent, fn } from "storybook/test";
import { Slider } from "./Slider";

const meta = {
  title: "Components/Forms/Slider",
  component: Slider,
  args: { label: "Volume", defaultValue: 60, showValue: true },
} satisfies Meta<typeof Slider>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Hidden from the sidebar and the Docs page: these stories exist only as tests. */
const testOnly = ["!dev", "!autodocs"];

// States

export const Default: Story = {
  play: async ({ canvas }) => {
    const slider = canvas.getByRole("slider", { name: "Volume" });

    // user-event cannot press keys on a range input, so the test sets the value as
    // the browser does after a drag or a key. The keys themselves are native.
    fireEvent.change(slider, { target: { value: "25" } });

    await expect(slider).toHaveValue("25");
    // The number on screen follows the slider.
    await expect(canvas.getByText("25")).toBeInTheDocument();
  },
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("slider", { name: "Volume" })).toBeDisabled();
  },
};

// Overview

function SliderGallery() {
  return (
    <div style={{ display: "grid", gap: "var(--timbre-space-6)", maxWidth: 320 }}>
      <Slider label="Volume" defaultValue={60} showValue />
      <Slider label="Playback speed" min={0.5} max={2} step={0.25} defaultValue={1} showValue />
      <Slider label="Volume" defaultValue={30} disabled />
    </div>
  );
}

export const Overview: Story = {
  render: () => <SliderGallery />,
};

/** Forces the dark theme, so the a11y checks cover it too. */
export const OverviewDark: Story = {
  globals: { theme: "dark" },
  render: () => <SliderGallery />,
};

// Tests

export const Controlled: Story = {
  tags: testOnly,
  args: { value: 40, defaultValue: undefined, onChange: fn() },
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: "Volume" });

    fireEvent.change(slider, { target: { value: "10" } });

    await expect(args.onChange).toHaveBeenCalled();
    // The app keeps 40: the slider and the number on screen stay there.
    await expect(slider).toHaveValue("40");
    await expect(canvas.getByText("40")).toBeInTheDocument();
  },
};

export const ForwardsRef: Story = {
  tags: testOnly,
  args: { ref: fn() },
  play: async ({ args, canvas }) => {
    await expect(args.ref).toHaveBeenCalledWith(canvas.getByRole("slider"));
  },
};
