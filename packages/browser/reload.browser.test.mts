import { assert, test, vi } from "vitest";
import { beginReload, takeInterruption } from "../../apps/extension/browser/reload.mts";
test("reload hints are tab-scoped, single-use and expire even after an abrupt close", (t) => {
	const storage = window.localStorage;
	const previous = storage.getItem("pendingReload");
	t.onTestFinished(() => {
		vi.restoreAllMocks();
		if (previous === null) storage.removeItem("pendingReload");
		else storage.setItem("pendingReload", previous);
	});
	const finish = beginReload(1);
	beginReload(2);
	finish();
	assert.equal(takeInterruption(1), false);
	assert.equal(takeInterruption(2), true);
	assert.equal(takeInterruption(2), false);

	storage.setItem("pendingReload", "2/" + (Date.now() - 1));
	assert.equal(takeInterruption(2), false);
	assert.isNull(storage.getItem("pendingReload"));
	vi.spyOn(window, "localStorage", "get").mockImplementation(() => {
		throw Error("blocked");
	});
	beginReload(3)();
	assert.equal(takeInterruption(3), false);
});
