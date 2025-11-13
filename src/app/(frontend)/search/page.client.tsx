'use client';

import { useHeaderTheme } from '@/providers/HeaderTheme';
import { useEffect, Fragment } from 'react';

const PageClient = () => {
	/* Force the header to be dark mode while we have an image behind it */
	const { setHeaderTheme } = useHeaderTheme();

	useEffect(() => {
		setHeaderTheme('light');
	}, [setHeaderTheme]);
	return <Fragment />;
};

export default PageClient;
