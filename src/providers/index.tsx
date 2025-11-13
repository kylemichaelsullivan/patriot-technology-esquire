import { HeaderThemeProvider } from './HeaderTheme';
import { ThemeProvider } from './Theme';

export const Providers = ({ children }: { children: React.ReactNode }) => {
	return (
		<ThemeProvider>
			<HeaderThemeProvider>{children}</HeaderThemeProvider>
		</ThemeProvider>
	);
};
