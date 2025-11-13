'use client';

import type { Header as HeaderType } from '@/payload-types';

import { CMSLink } from '@/components/Link';
import Link from 'next/link';
import { SearchIcon } from 'lucide-react';

export const HeaderNav = ({ data }: { data: HeaderType }) => {
	const navItems = data?.navItems || [];

	return (
		<nav className='flex items-center gap-3'>
			{navItems.map(({ link }, i) => {
				return <CMSLink key={i} {...link} appearance='link' />;
			})}
			<Link href='/search'>
				<span className='sr-only'>Search</span>
				<SearchIcon className='w-5 text-primary' />
			</Link>
		</nav>
	);
};
