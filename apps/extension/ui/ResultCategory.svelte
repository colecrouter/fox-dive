<script lang="ts">
	import type { Snippet } from "svelte";

	let {
		id,
		label,
		count,
		compact,
		order,
		children,
	}: {
		id: string;
		label: string;
		count: number;
		compact: boolean;
		order: number;
		children: Snippet;
	} = $props();
</script>

<section class={["category", { compact }]} aria-labelledby={"heading-" + id} style:--order={order}>
	<h2 id={"heading-" + id}>{label}<span>{count}</span></h2>
	{@render children()}
</section>

<style>
	h2 {
		position: sticky;
		top: 0;
		z-index: 1;
		display: flex;
		align-items: center;
		gap: var(--space-6);
		margin: 0;
		padding: var(--space-6) var(--space-14);
		border-top: 1px solid var(--line);
		color: var(--muted-ink);
		background: var(--panel);
		font:
			var(--weight-strong) var(--text-small)/18px system-ui,
			sans-serif;
		letter-spacing: 0.07em;
		text-transform: uppercase;
	}
	h2 span {
		font-weight: var(--weight-regular);
		letter-spacing: normal;
		font-variant-numeric: tabular-nums;
	}
	.compact h2 {
		padding-block: var(--space-4);
	}
	@media (prefers-reduced-motion: no-preference) {
		.category {
			animation: appear 180ms ease-out calc(var(--order) * 24ms) backwards;
		}
	}
	@keyframes appear {
		from {
			opacity: 0;
			transform: translateY(5px);
		}
	}
</style>
