import { Width } from '../Width';
import RichText from '@/components/RichText';

import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical';

export const Message = ({ message }: { message: DefaultTypedEditorState }) => {
	return (
		<Width className='my-12' width='100'>
			{message && <RichText data={message} />}
		</Width>
	);
};
