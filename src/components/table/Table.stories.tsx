import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import { Table } from "./Table";

const meta = {
  title: "Components/Content/Table",
  component: Table,
  args: {
    children: (
      <>
        <caption>Recent recordings</caption>
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Length</th>
            <th scope="col">Recorded</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Weekly review</td>
            <td>42:10</td>
            <td>Friday</td>
          </tr>
          <tr>
            <td>Design critique</td>
            <td>1:05:32</td>
            <td>Wednesday</td>
          </tr>
          <tr>
            <td>Onboarding call</td>
            <td>18:47</td>
            <td>Monday</td>
          </tr>
        </tbody>
      </>
    ),
  },
} satisfies Meta<typeof Table>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Hidden from the sidebar and the Docs page: these stories exist only as tests. */
const testOnly = ["!dev", "!autodocs"];

// States

export const Default: Story = {
  play: async ({ canvas }) => {
    // A native table: named by its caption, with real column headers.
    await expect(canvas.getByRole("table", { name: "Recent recordings" })).toBeInTheDocument();
    await expect(canvas.getAllByRole("columnheader")).toHaveLength(3);
    await expect(canvas.getAllByRole("row")).toHaveLength(4);
  },
};

// Overview

export const Overview: Story = {
  render: (args) => (
    <div style={{ maxWidth: 520 }}>
      <Table {...args} />
    </div>
  ),
};

/** Forces the dark theme, so the a11y checks cover it too. */
export const OverviewDark: Story = {
  globals: { theme: "dark" },
  render: (args) => (
    <div style={{ maxWidth: 520 }}>
      <Table {...args} />
    </div>
  ),
};

// Tests

export const ForwardsRef: Story = {
  tags: testOnly,
  args: { ref: fn() },
  play: async ({ args, canvas }) => {
    await expect(args.ref).toHaveBeenCalledWith(canvas.getByRole("table"));
  },
};
