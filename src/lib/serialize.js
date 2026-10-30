/**
 * Convert Mongo/lean docs into plain JSON-safe values for Client Components.
 * ObjectId / Date / Buffer → string/number that React can serialize.
 */
export function serialize(value) {
  if (value === undefined) return null;
  return JSON.parse(JSON.stringify(value));
}
