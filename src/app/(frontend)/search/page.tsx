import { Card, CardPostData } from '@/components/Card';
import configPromise from '@payload-config';
import { getPayload } from 'payload';
import PageClient from './page.client';
import { Search } from '@/search/Component';

import type { Metadata } from 'next/types';

type Args = {
	searchParams: Promise<{
		q: string;
	}>;
};

export default async function Page({ searchParams: searchParamsPromise }: Args) {
	const { q: query } = await searchParamsPromise;
	const payload = await getPayload({ config: configPromise });

	const pages = await payload.find({
		collection: 'search',
		depth: 1,
		limit: 12,
		select: {
			title: true,
			slug: true,
			meta: true,
		},
		// pagination: false reduces overhead if you don't need totalDocs
		pagination: false,
		...(query ?
			{
				where: {
					or: [
						{
							title: {
								like: query,
							},
						},
						{
							'meta.description': {
								like: query,
							},
						},
						{
							'meta.title': {
								like: query,
							},
						},
						{
							slug: {
								like: query,
							},
						},
					],
				},
			}
		:	{}),
	});

	return (
		<div className='pb-24 pt-24'>
			<PageClient />
			<div className='container mb-16'>
				<div className='prose max-w-none text-center dark:prose-invert'>
					<h1 className='mb-8 lg:mb-16'>Search</h1>

					<div className='mx-auto max-w-[50rem]'>
						<Search />
					</div>
				</div>
			</div>

			{pages.totalDocs > 0 ?
				<div className='container'>
					<div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'>
						{pages.docs.map(page => (
							<Card key={page.slug} doc={page as CardPostData} relationTo='pages' />
						))}
					</div>
				</div>
			:	<div className='container'>No results found.</div>}
		</div>
	);
}

export function generateMetadata(): Metadata {
	return {
		title: `Search for Patriot Technology, Esquire`,
	};
}
