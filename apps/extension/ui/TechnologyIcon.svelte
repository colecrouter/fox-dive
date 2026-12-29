<script lang="ts">
	import { fallbackIconPath } from "./icon-paths.mts";

	let { row, src }: { row: Parameters<typeof fallbackIconPath>[0]; src?: string } = $props();
	let failedSource = $state<string>();
</script>

{#key src}
	{#if src && src !== failedSource}
		<img {src} alt="" onerror={() => (failedSource = src)} />
	{:else}
		<svg viewBox="0 0 20 20" aria-hidden="true"><path d={fallbackIconPath(row)} /></svg>
	{/if}
{/key}

<style>
	img,
	svg {
		width: 20px;
		height: 20px;
		flex: none;
	}
	img {
		object-fit: contain;
	}
	svg {
		fill: none;
		stroke: var(--muted-ink);
		stroke-width: 1.5;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
</style>
