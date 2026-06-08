// Dependency-free so it can be imported from both middleware (edge) and
// server modules without pulling in the DB / server-only code.
export const SESSION_COOKIE = "persona_uid";
