import * as Console from "effect/Console";
import * as Effect from "effect/Effect";
import { CliOutput } from "effect/cli";
// Keep help text out of stdout on invalid JSON invocations.
export const presenter = CliOutput.layerPresenter({
	present: (event) =>
		event._tag === "InvalidInvocation"
			? Effect.gen(function* () {
					const formatter = yield* CliOutput.Formatter;
					yield* Console.error(formatter.formatErrors(event.errors));
				})
			: CliOutput.defaultPresenter.present(event),
});
