// Replaced by the owner at deploy time; it contains public routing only, never secrets.
// Preserve executor-injected configuration so real E2E can bind an isolated API.
globalThis.__PICAS_FIJAS_CONFIG__ = globalThis.__PICAS_FIJAS_CONFIG__ || {};
globalThis.__PICAS_FIJAS_CONFIG__.basePath ??= document.querySelector('base')?.getAttribute('href') || '/';
globalThis.__PICAS_FIJAS_CONFIG__.apiUrl ??= 'https://api.pilopia.com';
globalThis.__PICAS_FIJAS_CONFIG__.wsUrl ??= 'wss://api.pilopia.com';
