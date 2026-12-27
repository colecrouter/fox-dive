<script lang="ts">
	import type { ResultRow } from "./results.mts";

	let { confidence }: { confidence: ResultRow["confidence"] } = $props();
</script>

<span class="badge" data-confidence={confidence}>{confidence}</span>

<style>
	.badge {
		flex: none;
		border-radius: 6px;
		font:
			600 11px/20px system-ui,
			sans-serif;
		padding: 0 7px;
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
	[data-confidence="Observed"] {
		background: var(--neutral-surface);
		color: var(--neutral-ink);
	}
</style>
