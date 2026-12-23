// Node boundary for the Promise API used by historical replays and smoke tests.
import * as NodeServices from "@effect/platform-node/NodeServices";
import * as Effect from "effect/Effect";
import { chromiumLayer } from "./browser.mts";
import { prepareRecipe, renderEffect } from "./render.mts";

export function prepare(recipe: Parameters<typeof prepareRecipe>[0]) {
	return Effect.runPromise(prepareRecipe(recipe).pipe(Effect.provide(NodeServices.layer)));
}

export function render(...args: Parameters<typeof renderEffect>) {
	return Effect.runPromise(
		renderEffect(...args).pipe(Effect.provide([NodeServices.layer, chromiumLayer])),
	);
}
