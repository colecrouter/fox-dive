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

<section
	class={["category", { compact }]}
	data-category={id}
	aria-labelledby={"heading-" + id}
	style:--order={order}
>
	<h2 id={"heading-" + id}>{label}<span>{count}</span></h2>
	{@render children()}
</section>

<style>
	.category {
		--category-ink: var(--neutral-ink);
		--category-surface: var(--neutral-surface);
	}
	[data-category="client"] {
		--category-ink: #284f81;
		--category-surface: #e9f0fc;
	}
	[data-category="server"] {
		--category-ink: #674159;
		--category-surface: #f6ebf2;
	}
	[data-category="content"] {
		--category-ink: #6c511d;
		--category-surface: #f8efd9;
	}
	[data-category="integration"] {
		--category-ink: #7c3829;
		--category-surface: #fbede6;
	}
	[data-category="build"] {
		--category-ink: #544879;
		--category-surface: #f0ecfa;
	}
	[data-category="infrastructure"] {
		--category-ink: #36593c;
		--category-surface: #eaf3e7;
	}
	[data-category="network"] {
		--category-ink: #215a60;
		--category-surface: #e4f3f3;
	}
	[data-category="document"] {
		--category-ink: #5d5142;
		--category-surface: #f3eee6;
	}
	h2 {
		position: sticky;
		top: 0;
		z-index: 1;
		display: flex;
		align-items: center;
		gap: 7px;
		margin: 0;
		padding: 5px 14px;
		border-top: 1px solid var(--line);
		color: var(--category-ink);
		background: var(--category-surface);
		font:
			700 11px/18px system-ui,
			sans-serif;
		letter-spacing: 0.07em;
		text-transform: uppercase;
	}
	h2 span {
		font-weight: 500;
		letter-spacing: normal;
		font-variant-numeric: tabular-nums;
	}
	.compact h2 {
		padding-block: 3px;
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
