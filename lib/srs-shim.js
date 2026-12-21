// `srs` (1.x) hasn't been touched since ~2013 and its native deps don't
// build on modern Node. millstone only calls srs.parse(...).proj4 and
// srs.jsonCrs(...), both just to produce a string for Mapnik's own `srs`
// attribute -- it never needs an actual coordinate transform here, that
// happens later inside Mapnik/PROJ. Modern PROJ (>= 6) accepts WKT,
// "AUTHORITY:CODE" (e.g. "EPSG:4326"), and proj4 strings interchangeably
// via its generic CRS-string parsing, so this shim normalizes a couple of
// legacy quirks and passes the rest straight through rather than trying
// to hand-convert WKT to a proj4 string.
function normalize(input) {
    if (!input) return input;
    input = String(input).trim();
    // The old `srs` package used an "ESRI::" prefix (see millstone.js's
    // `srs.parse('ESRI::' + data)` fallback) to flag ESRI-dialect WKT.
    // PROJ doesn't need or understand that marker.
    if (input.indexOf('ESRI::') === 0) input = input.slice('ESRI::'.length);
    return input;
}

exports.parse = function(input) {
    var normalized = normalize(input);
    if (!normalized) throw new Error('srs-shim: cannot parse empty SRS string');
    return { proj4: normalized };
};

// GeoJSON's (deprecated but still common in the wild) top-level "crs"
// member: {"type": "name", "properties": {"name": "urn:ogc:def:crs:..."}}
// or the older/rarer "link" form ({"properties": {"href": "..."}}).
exports.jsonCrs = function(json) {
    if (!json || !json.crs || !json.crs.properties) return '';
    var props = json.crs.properties;
    return props.name || props.href || '';
};
