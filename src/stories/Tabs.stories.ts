import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { Tabs, Tab } from '../components'

const meta: Meta<typeof Tabs> = {
  component: Tabs,
  render: () => ({
    components: { Tabs, Tab },
    template: `
      <Tabs modelValue="first">
        <Tab label="First" />
        <Tab label="Second" />
      </Tabs>
    `,
  }),
}

export default meta
type Story = StoryObj<typeof Tabs>

export const Default: Story = {}