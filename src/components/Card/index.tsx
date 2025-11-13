'use client';

import Link from 'next/link';

import { cn } from '@/utilities/ui';
import useClickableCard from '@/utilities/useClickableCard';

import { Media } from '@/components/Media';

import type { Page } from '@/payload-types';

export type CardPostData = Pick<Page, 'slug' | 'meta' | 'title'>;

export const Card = (props: {
	alignItems?: 'center';
	className?: string;
	doc?: CardPostData;
	relationTo?: 'pages';
	showCategories?: boolean;
	title?: string;
}) => {
	const { card, link } = useClickableCard({});
	const { className, doc, relationTo, showCategories, title: titleFromProps } = props;

	const { slug, meta, title } = doc || {};
	const { description, image: metaImage } = meta || {};

	const hasCategories = false; // Pages don't have categories
	const titleToUse = titleFromProps || title;
	const sanitizedDescription = description?.replace(/\s/g, ' '); // replace non-breaking space with white space
	const href = `/${relationTo}/${slug}`;

	return (
		<article
			className={cn(
				'overflow-hidden rounded-lg border border-border bg-card hover:cursor-pointer',
				className
			)}
			ref={card.ref}
		>
			<div className='relative w-full'>
				{!metaImage && <div className=''>No image</div>}
				{metaImage && typeof metaImage !== 'string' && <Media resource={metaImage} size='33vw' />}
			</div>
			<div className='p-4'>
				{titleToUse && (
					<div className='prose'>
						<h3>
							<Link className='not-prose' href={href} ref={link.ref}>
								{titleToUse}
							</Link>
						</h3>
					</div>
				)}
				{description && <div className='mt-2'>{description && <p>{sanitizedDescription}</p>}</div>}
			</div>
		</article>
	);
};
