<script lang="ts">
	import { onMount } from 'svelte';

	// Null until mounted: the page is prerendered, so a server-side time would be the build time.
	let now = $state<Date | null>(null);

	const time = $derived(
		now?.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }) ?? ''
	);
	const date = $derived(
		now?.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }) ?? ''
	);
	const greeting = $derived.by(() => {
		if (!now) return '';
		const hour = now.getHours();
		if (hour < 5) return 'Good night';
		if (hour < 12) return 'Good morning';
		if (hour < 18) return 'Good afternoon';
		return 'Good evening';
	});

	onMount(() => {
		let timer: ReturnType<typeof setTimeout>;
		// Tick on the minute boundary so the display never lags the system clock.
		const tick = () => {
			now = new Date();
			timer = setTimeout(tick, 60_000 - (now.getSeconds() * 1000 + now.getMilliseconds()));
		};
		tick();
		return () => clearTimeout(timer);
	});
</script>

<div class="clock text-center text-black select-none dark:text-white" aria-live="off">
	<div class="text-6xl font-extralight tabular-nums sm:text-7xl">{time || '\u00a0'}</div>
	<div class="mt-1 text-sm font-light opacity-80 sm:text-base">
		{#if now}{greeting} · {date}{:else}&nbsp;{/if}
	</div>
</div>

<style>
	.clock {
		text-shadow: 0 1px 12px rgba(255, 255, 255, 0.5);
	}
	:global(.dark) .clock {
		text-shadow: 0 1px 12px rgba(0, 0, 0, 0.5);
	}
</style>
