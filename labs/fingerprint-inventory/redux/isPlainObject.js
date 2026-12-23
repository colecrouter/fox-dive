/**
 * @package redux
 * @version 5.0.1
 * @source https://unpkg.com/redux@5.0.1/dist/redux.mjs
 * @license MIT (see LICENSE.md)
 */
function isPlainObject(obj) {
  if (typeof obj !== "object" || obj === null)
    return false;
  let proto = obj;
  while (Object.getPrototypeOf(proto) !== null) {
    proto = Object.getPrototypeOf(proto);
  }
  return Object.getPrototypeOf(obj) === proto || Object.getPrototypeOf(obj) === null;
}
