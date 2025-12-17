import { defineConfig } from "vitest/config";

export default defineConfig({
	test: {
		environment: "node",
		globals: true,
		globalSetup: ["./test/setup.ts"],
		// Ensure tests run in order
		sequence: {
			shuffle: false,
		},
		testTimeout: 10000,
		hookTimeout: 10000,
	},
});
