<script lang="ts">
	import type { ResultRow } from "./results.mts";

	let { confidence }: { confidence: ResultRow["confidence"] } = $props();
</script>

<span class="badge" data-confidence={confidence}>{confidence}</span>

<style>
	[data-confidence="Confirmed"] {
		background: var(--confirmed-surface);
		color: var(--confirmed-ink);
	}
	[data-confidence="Likely"] {
		background: var(--likely-surface);
		color: var(--likely-ink);
	}
	[data-confidence="Possible"] {
		background: var(--warning-surface);
		color: var(--warning-ink);
	}
</style>
