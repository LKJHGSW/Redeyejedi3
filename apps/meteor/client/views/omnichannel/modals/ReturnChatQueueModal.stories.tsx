import type { Meta, StoryFn } from '@storybook/react';
import { fn } from '@storybook/test';

import ReturnChatQueueModal from './ReturnChatQueueModal';

export default {
	component: ReturnChatQueueModal,
	parameters: {
		layout: 'fullscreen',
	},
	args: {
		onMoveChat: fn(),
		onCancel: fn(),
	},
} satisfies Meta<typeof ReturnChatQueueModal>;

export const Default: StoryFn<typeof ReturnChatQueueModal> = (args) => <ReturnChatQueueModal {...args} />;
