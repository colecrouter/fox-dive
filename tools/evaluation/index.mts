// Retain the direct Node entry point used by research replays.
import * as NodeRuntime from "@effect/platform-node/NodeRuntime";
import * as NodeServices from "@effect/platform-node/NodeServices";
import * as Effect from "effect/Effect";
import { program } from "./cli.mts";

NodeRuntime.runMain(program.pipe(Effect.provide(NodeServices.layer)));
