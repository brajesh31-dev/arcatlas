(function serializationModule(PM) {
  "use strict";

  function projectToJson(project) {
    const normalized = PM.normalizeProject(project);
    return JSON.stringify({
      schemaVersion: PM.SCHEMA_VERSION,
      appVersion: PM.APP_VERSION,
      map: normalized.map,
      settings: normalized.settings,
      routes: normalized.routes,
      points: normalized.points
    }, null, 2);
  }

  function parseProjectJson(text) {
    const parsed = JSON.parse(String(text || ""));
    if (!parsed || parsed.schemaVersion !== PM.SCHEMA_VERSION || !Array.isArray(parsed.points)) {
      throw new Error("Invalid clean ArcAtlas project");
    }
    // Project files carry embedded map images, not network or local-file references.
    // Reject rather than silently dropping the image and replacing the working project.
    const mapData = parsed.map?.dataUrl;
    if (mapData != null && mapData !== "" &&
        (typeof mapData !== "string" || !/^data:image\/[a-z0-9][a-z0-9.+-]*;base64,[a-z0-9+/]+=*$/i.test(mapData))) {
      throw new Error("ArcAtlas projects must embed their map as a base64 image");
    }
    return PM.normalizeProject(parsed);
  }

  PM.Serialization = {
    projectToJson,
    parseProjectJson
  };
})(globalThis.PM);
