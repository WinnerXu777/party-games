// A worker and node have no page; the quarters look for a button when they start.
globalThis.document ??= { getElementById: () => null, querySelector: () => null }; globalThis.location ??= { search: '' };
