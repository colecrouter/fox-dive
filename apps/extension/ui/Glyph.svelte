<script lang="ts">
	let { path }: { path: string } = $props();
</script>

<svg
	class="glyph"
	width="16"
	height="16"
	viewBox="0 0 20 20"
	fill="none"
	stroke="currentColor"
	stroke-width="1.6"
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden="true"
>
	<path d={path} />
</svg>

<style>
	.glyph {
		flex: none;
	}
</style>
