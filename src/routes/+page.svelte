<script lang="ts">
	import { onMount } from 'svelte';
	import { fade } from 'svelte/transition';
	import config from '#lib/config.json';
	import type { StartpageConfig } from '#lib/types/config.ts';
	import Header from '#lib/components/Header.svelte';
	import LinkGrid from '#lib/components/LinkGrid.svelte';
	import Clock from '#lib/components/Clock.svelte';
	import ClaudeSearch from '#lib/components/ClaudeSearch.svelte';

	const startpageConfig = config as StartpageConfig;

	let backgroundUrl = $state('');

	function pick(isDark: boolean, current: string): string {
		const pool = (isDark ? startpageConfig.background.dark : startpageConfig.background.light).map(
			(image) => image.url
		);
		const candidates = pool.length > 1 ? pool.filter((url) => url !== current) : pool;
		return candidates[Math.floor(Math.random() * candidates.length)] ?? '';
	}

	function applyBackground(isDark: boolean) {
		const url = pick(isDark, backgroundUrl);
		if (!url) return;
		// Preload so the crossfade never shows a half-loaded image.
		const img = new Image();
		img.onload = img.onerror = () => (backgroundUrl = url);
		img.src = url;
	}

	onMount(() => {
		const root = document.documentElement;
		let isDark = root.classList.contains('dark');
		applyBackground(isDark);

		// Swap to an image from the matching pool whenever the theme is toggled.
		const observer = new MutationObserver(() => {
			const nowDark = root.classList.contains('dark');
			if (nowDark !== isDark) {
				isDark = nowDark;
				applyBackground(isDark);
			}
		});
		observer.observe(root, { attributes: true, attributeFilter: ['class'] });
		return () => observer.disconnect();
	});
</script>

<div
	id="backgroundWrapper"
	class="fixed h-full w-full overflow-auto bg-neutral-300 dark:bg-neutral-900"
>
	{#key backgroundUrl}
		{#if backgroundUrl}
			<div
				class="fixed inset-0 bg-cover bg-center bg-no-repeat"
				style="background-image: url({backgroundUrl})"
				transition:fade={{ duration: 800 }}
			></div>
		{/if}
	{/key}
	<div id="container" class="relative z-10 grid h-full grid-rows-[auto_1fr] p-4">
		<div class="row-start-1">
			<Header />
		</div>
		<div class="row-start-2 flex flex-col items-center justify-center gap-8 pb-24 sm:pb-32">
			<Clock />
			<!-- w-fit sizes this column to the grid, so the search bar matches its width -->
			<div class="flex w-fit flex-col gap-8 sm:gap-10">
				<ClaudeSearch />
				<LinkGrid />
			</div>
		</div>
	</div>
</div>
