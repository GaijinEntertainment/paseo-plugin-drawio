import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { selectViewerSurface } from "../../client/surface";

describe("viewer surface selection", () => {
  it("keeps the browser iframe path on web even without HtmlFrame", () => {
    assert.equal(selectViewerSurface("web", false), "browser");
    assert.equal(selectViewerSurface("web", true), "browser");
  });

  it("uses Paseo's HtmlFrame on native when the app provides it", () => {
    for (const platform of ["ios", "android"]) {
      assert.equal(selectViewerSurface(platform, true), "frame");
    }
  });

  it("keeps the native notice on apps that do not provide HtmlFrame", () => {
    for (const platform of ["ios", "android"]) {
      assert.equal(selectViewerSurface(platform, false), "notice");
    }
  });

  it("keeps the declared minimum Paseo requirement for older clients", () => {
    const manifest = JSON.parse(readFileSync(new URL("../../paseo-plugin.json", import.meta.url), "utf8"));
    assert.equal(manifest.requirements.paseo, ">=0.15.0");
  });
});
