import '@mantine/core/styles/baseline.css';
import '@mantine/core/styles/default-css-variables.css';
import '@mantine/core/styles/global.css';
import '@mantine/core/styles/UnstyledButton.css';
import '@mantine/core/styles/Center.css';
import '@mantine/core/styles/Grid.css';
import '@mantine/core/styles/Group.css';
import '@mantine/core/styles/Stack.css';
import "@/styles/globals.css";
import "@/styles/globalsMidnight.css";
import "@/styles/globalsDarkSand.css";
import "@/styles/globalsDark.css";
import "@/styles/globalsLight.css";
import "@/styles/globalsTerminalGreen.css";
import "@/styles/resume.css";

import type { AppProps } from "next/app";
import { MantineProvider } from "@mantine/core";

export default function App({ Component, pageProps }: AppProps) {
	return (
		<MantineProvider defaultColorScheme="light">
			<Component {...pageProps} />
		</MantineProvider>
	);
}
