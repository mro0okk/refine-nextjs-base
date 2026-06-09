/**
 * Runtime import that the bundler does NOT analyze, so an optional peer dep that isn't
 * installed can't break `next build` / typecheck (§G). Returns a rejected promise at
 * runtime when the module is absent — callers show an "install X" hint.
 *
 * After installing the dep for production, prefer a normal static `import` in your own
 * code so the bundler can tree-shake/optimize it (see each module's README).
 */
export async function optionalImport<T = unknown>(specifier: string): Promise<T> {
  // eslint-disable-next-line no-new-func
  const runtimeImport = new Function("s", "return import(s)") as (
    s: string,
  ) => Promise<T>;
  return runtimeImport(specifier);
}
