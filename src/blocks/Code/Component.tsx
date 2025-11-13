import { Code } from './Component.client';

export type CodeBlockProps = {
	code: string;
	blockType: 'code';
	language?: string;
};

type Props = CodeBlockProps & {
	className?: string;
};

export const CodeBlock = ({ className, code, language }: Props) => {
	return (
		<div className={[className, 'not-prose'].filter(Boolean).join(' ')}>
			<Code code={code} language={language} />
		</div>
	);
};
