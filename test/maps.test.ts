import test from "node:test";
import assert from "node:assert/strict";
import { mapLinks } from "../web/maps.ts";

test("map links carry only the coordinates", () => {
  const links = mapLinks({ lat: 48.2082, lng: 16.3738 });
  assert.equal(links.length, 3);
  assert.equal(
    new URL(links[0].url).searchParams.get("query"),
    "48.2082,16.3738",
  );
  assert.equal(
    new URL(links[1].url).searchParams.get("viewpoint"),
    "48.2082,16.3738",
  );
});
test("a zero coordinate is a real position and a missing one is not", () => {
  assert.equal(mapLinks({ lat: 0, lng: 0 }).length, 3);
  assert.deepEqual(mapLinks({ lat: 45 }), []);
});
