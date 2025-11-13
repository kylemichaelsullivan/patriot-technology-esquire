'use client';

import { useEffect, Fragment } from 'react';

import { useHeaderTheme } from '@/providers/HeaderTheme';

const PageClient = () => {
	/* Force the header to be dark mode while we have an image behind it */
	const { setHeaderTheme } = useHeaderTheme();

	useEffect(() => {
		setHeaderTheme('light');
	}, [setHeaderTheme]);
	return <Fragment />;
};

export default PageClient;
