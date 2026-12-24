import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import { Accordion, AccordionItem } from "./Accordion";

const meta = {
  title: "Components/Content/Accordion",
  component: Accordion,
  args: {
    children: (
      <>
        <AccordionItem title="Who can see my recordings?">
          Only you, until you share a recording with someone.
        </AccordionItem>
        <AccordionItem title="How long are recordings kept?">
          90 days. Download the ones you want to keep for longer.
        </AccordionItem>
        <AccordionItem title="Can I record without a microphone?">
          Yes: screen recordings work without one.
        </AccordionItem>
      </>
    ),
  },
} satisfies Meta<typeof Accordion>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Hidden from the sidebar and the Docs page: these stories exist only as tests. */
const testOnly = ["!dev", "!autodocs"];

// States

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const answer = canvas.getByText("90 days. Download the ones you want to keep for longer.");

    // Closed: the content is hidden until the summary is clicked.
    await expect(answer).not.toBeVisible();

    await userEvent.click(canvas.getByText("How long are recordings kept?"));

    await expect(answer).toBeVisible();
  },
};

export const OpenByDefault: Story = {
  args: {
    children: (
      <AccordionItem title="Who can see my recordings?" open>
        Only you, until you share a recording with someone.
      </AccordionItem>
    ),
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByText("Only you, until you share a recording with someone."),
    ).toBeVisible();
  },
};

// Overview

export const Overview: Story = {
  render: (args) => (
    <div style={{ maxWidth: 480 }}>
      <Accordion {...args} />
    </div>
  ),
};

/** Forces the dark theme, so the a11y checks cover it too. */
export const OverviewDark: Story = {
  globals: { theme: "dark" },
  render: (args) => (
    <div style={{ maxWidth: 480 }}>
      <Accordion {...args} />
    </div>
  ),
};

// Tests

export const ReachableByKeyboard: Story = {
  tags: testOnly,
  play: async ({ canvas, userEvent }) => {
    // A native summary is in the Tab order. Enter and Space then toggle it in the
    // browser; user-event does not simulate that, so it is checked by hand.
    await userEvent.tab();

    await expect(canvas.getByText("Who can see my recordings?").parentElement).toHaveFocus();
  },
};

export const ForwardsRef: Story = {
  tags: testOnly,
  args: { ref: fn() },
  play: async ({ args, canvasElement }) => {
    await expect(args.ref).toHaveBeenCalledWith(canvasElement.firstElementChild);
  },
};
