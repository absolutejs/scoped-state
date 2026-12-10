import { describe, expect, test } from 'bun:test';
import { Type } from 'typebox';
import { Value } from 'typebox/value';
import { manifest } from '../src/manifest';

describe('manifest schemas are built with typebox 1.x', () => {
	test('settings is a typebox 1.x record schema', () => {
		expect(Type.IsRecord(manifest.settings)).toBe(true);
	});

	test('settings validate a scoped-state setup object', () => {
		expect(
			Value.Check(manifest.settings, {
				count: { value: 0 },
				theme: { preserve: true, value: 'dark' }
			})
		).toBe(true);
		expect(
			Value.Check(manifest.settings, { count: { preserve: 'yes' } })
		).toBe(false);
	});

	test('every tool input is a typebox 1.x object or union schema', () => {
		const tools = 'tools' in manifest ? manifest.tools : undefined;
		for (const [name, tool] of Object.entries(tools ?? {})) {
			expect({
				name,
				typebox: Type.IsObject(tool.input) || Type.IsUnion(tool.input)
			}).toEqual({ name, typebox: true });
		}
	});
});
