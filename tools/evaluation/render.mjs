// Node boundary for the Promise API used by historical replays and smoke tests.
import * as NodeServices from "@effect/platform-node/NodeServices";
import * as Effect from "effect/Effect";
import { chromiumLayer } from "./browser.mts";
import { prepareRecipe, renderEffect } from "./render.mts";

export function prepare(recipe) {
	return Effect.runPromise(prepareRecipe(recipe).pipe(Effect.provide(NodeServices.layer)));
}

export function render(ids, compiled, draft, diff) {
	return Effect.runPromise(
		renderEffect(ids, compiled, draft, diff).pipe(
			Effect.provide([NodeServices.layer, chromiumLayer]),
		),
	);
}
