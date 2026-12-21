<script lang="ts">
	import { onMount } from 'svelte';
	import LinkIcon from './LinkIcon.svelte';

	let input: HTMLInputElement;

	onMount(() => {
		// Press "/" anywhere to jump to the search bar.
		const onKeydown = (event: KeyboardEvent) => {
			const target = event.target as HTMLElement | null;
			const typing = target?.closest('input, textarea, [contenteditable="true"]');
			if (event.key === '/' && !typing && !event.metaKey && !event.ctrlKey && !event.altKey) {
				event.preventDefault();
				input.focus();
			}
		};
		window.addEventListener('keydown', onKeydown);
		return () => window.removeEventListener('keydown', onKeydown);
	});

	function onSubmit(event: SubmitEvent) {
		if (!input.value.trim()) {
			event.preventDefault();
			return;
		}
		// Let the form open Claude in a new tab, then clear the field for the next question.
		setTimeout(() => (input.value = ''));
	}
</script>

<form
	action="https://claude.ai/new"
	method="get"
	target="_blank"
	role="search"
	onsubmit={onSubmit}
	class="glass-menu flex w-full items-center gap-3 px-5 py-3 focus-within:ring-2 focus-within:ring-white/40"
>
	<LinkIcon icon="claude" class="h-5 w-5 shrink-0 fill-current opacity-70" />
	<input
		bind:this={input}
		name="q"
		type="text"
		autocomplete="off"
		enterkeyhint="send"
		placeholder="Ask Claude…"
		aria-label="Ask Claude"
		class="relative z-10 w-full bg-transparent text-sm outline-none placeholder:text-current placeholder:opacity-60"
	/>
	<kbd
		class="hidden rounded border border-current px-1.5 font-sans text-xs opacity-40 sm:inline"
		aria-hidden="true"
	>
		/
	</kbd>
</form>
