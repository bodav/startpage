export interface LinkItem {
	title: string;
	url: string;
	icon: string;
}

export interface BackgroundImage {
	url: string;
}

/** Image pools per theme; one is picked at random on load and on theme change. */
export interface BackgroundConfig {
	light: BackgroundImage[];
	dark: BackgroundImage[];
}

export interface StartpageConfig {
	background: BackgroundConfig;
	links: LinkItem[];
}
