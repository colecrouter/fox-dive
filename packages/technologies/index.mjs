import { technologies as page } from "./generated.mjs";
export { plan, version } from "./generated.mjs";
export const technologies = {
	Toolkit: {
		id: "redux-toolkit",
		label: "Redux Toolkit",
		website: "https://redux-toolkit.js.org/",
	},
	Query: {
		id: "tanstack-query",
		label: "TanStack Query",
		website: "https://tanstack.com/query",
	},
	...page,
};
