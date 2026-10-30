/** Dev-only timing helpers — set DEBUG_TIMING=1 to always log. */
export function timed(label, fn) {
  const enabled =
    process.env.DEBUG_TIMING === "1" || process.env.NODE_ENV === "development";

  if (!enabled) return fn();

  const start = performance.now();
  const done = (result) => {
    const ms = Math.round(performance.now() - start);
    if (ms >= 50) {
      console.info(`[timing] ${label}: ${ms}ms`);
    }
    return result;
  };

  try {
    const out = fn();
    if (out && typeof out.then === "function") {
      return out.then(done, (err) => {
        done(null);
        throw err;
      });
    }
    return done(out);
  } catch (err) {
    done(null);
    throw err;
  }
}
