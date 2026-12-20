// Builds the two inline SVG maps used in before-independence.html from Natural
// Earth data (public domain, via the world-atlas package).
//
//   cd tools && npm install --no-save world-atlas@2 d3-geo@3 topojson-client@3
//   node maps.mjs
//
// It writes map-africa.svg and map-togoland.svg next to this file. Paste each
// one over the matching <svg class="map"> in before-independence.html.
// Historical boundaries (British Togoland, the Ewe heartland) are hand-placed
// approximations: see the brTogo and ewe arrays below.
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { geoMercator, geoPath, geoBounds } from "d3-geo";
const inBox = (f, [x0, y0, x1, y1]) => { const [[a, b], [c, d]] = geoBounds(f); return !(c < x0 || a > x1 || d < y0 || b > y1); };
import { feature, mesh } from "topojson-client";

const require = createRequire(import.meta.url);
const load = (res) => JSON.parse(readFileSync(require.resolve(`world-atlas/countries-${res}.json`)));
const r = (s) => s.replace(/(\d+)\.\d+/g, "$1");

// ---------- Map 1: Germany's four African territories ----------
{
    const topo = load("110m");
    const countries = feature(topo, topo.objects.countries).features.filter((f) => inBox(f, [-20, -37, 54, 39]));
    const W = 600, H = 640;
    const africa = { type: "MultiPoint", coordinates: [[-18, -35], [52, -35], [52, 37.5], [-18, 37.5]] };
    const proj = geoMercator().fitExtent([[10, 10], [W - 10, H - 10]], africa).clipExtent([[0, 0], [W, H]]);
    const path = geoPath(proj);
    const german = {
        "768": "togo", "120": "kamerun", "516": "dswa", "834": "doa", "646": "doa", "108": "doa",
    };
    let out = `<svg class="map" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="map1-title map1-desc">\n`;
    out += `<title id="map1-title">Germany's four African colonies, shown on modern borders</title>\n`;
    out += `<desc id="map1-desc">A map of Africa. Shaded areas mark the approximate extent of German Togoland (today Togo and part of eastern Ghana), German Kamerun (today Cameroon), German South-West Africa (today Namibia) and German East Africa (today mainland Tanzania, Rwanda and Burundi). The British Gold Coast, today Ghana, is outlined.</desc>\n`;
    out += `<rect class="map__sea" width="${W}" height="${H}"/>\n<g class="map__land">`;
    for (const c of countries) {
        const d = path(c);
        if (!d) continue;
        const cls = german[c.id] ? `map__german map__german--${german[c.id]}` : c.id === "288" ? "map__goldcoast" : "map__country";
        out += `<path class="${cls}" d="${r(d)}"/>`;
    }
    out += `</g>\n`;
    const label = (lon, lat, dx, dy, lines, anchor = "start") => {
        const [x, y] = proj([lon, lat]);
        const tx = x + dx, ty = y + dy;
        let s = `<g class="map__label"><line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${tx.toFixed(1)}" y2="${ty.toFixed(1)}"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3"/>`;
        s += `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="${anchor}">`;
        lines.forEach((l, i) => { s += `<tspan x="${tx.toFixed(1)}" dy="${i ? "1.15em" : "0.35em"}"${i ? ' class="map__sub"' : ""}>${l}</tspan>`; });
        return s + `</text></g>\n`;
    };
    out += label(1.0, 8.5, -30, -85, ["German Togoland", "1884–1914"], "middle");
    out += label(-1.5, 7.5, -40, 60, ["Gold Coast", "British"], "middle");
    out += label(12.5, 5.5, 60, -40, ["Kamerun", "1884–1916"], "start");
    out += label(17.5, -22, -70, 40, ["German South-", "West Africa", "1884–1915"], "end");
    out += label(35, -6, 18, 70, ["German East", "Africa", "1885–1918"], "start");
    out += `</svg>\n`;
    writeFileSync(new URL("./map-africa.svg", import.meta.url), out);
}

// ---------- Map 2: Togoland divided ----------
{
    const topo = load("50m");
    const countries = feature(topo, topo.objects.countries).features.filter((f) => inBox(f, [-4, 4, 3, 12]));
    const W = 600, H = 720;
    const box = { type: "MultiPoint", coordinates: [[-3.6, 4.6], [2.6, 4.6], [2.6, 11.4], [-3.6, 11.4]] };
    const proj = geoMercator().fitExtent([[0, 0], [W, H]], box).clipExtent([[0, 0], [W, H]]);
    const path = geoPath(proj);
    const pt = (lon, lat) => proj([lon, lat]).map((v) => v.toFixed(1)).join(",");
    const poly = (coords) => "M" + coords.map(([a, b]) => pt(a, b)).join("L") + "Z";
    const ids = new Set(countries.map((c) => c.id));
    const ghana = countries.find((c) => c.id === "288");
    const togo = countries.find((c) => c.id === "768");

    // APPROXIMATE western edge of British Togoland (the pre-1914 Gold Coast–German
    // Togo boundary). Clipped to modern Ghana, so the eastern edge is the 1919 line,
    // which today's Ghana–Togo border largely follows.
    const brTogo = [[0.75, 6.22], [0.35, 6.35], [0.15, 6.75], [0.05, 7.2], [-0.2, 7.6], [-0.25, 8.3],
        [-0.35, 8.9], [-0.4, 9.5], [-0.35, 10.0], [-0.25, 10.6], [-0.08, 11.1], [2, 11.4], [2, 6.22]];
    // APPROXIMATE Ewe-speaking heartland: south-east Ghana, southern Togo, western edge of Benin.
    const ewe = [[0.6, 5.7], [0.35, 6.2], [0.15, 6.8], [0.25, 7.3], [0.8, 7.6], [1.5, 7.35], [1.8, 6.7], [1.75, 6.1], [1.2, 5.85]];

    let out = `<svg class="map" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="map2-title map2-desc">\n`;
    out += `<title id="map2-title">How Togoland was divided, shown on modern borders</title>\n`;
    out += `<desc id="map2-desc">A map of present-day Ghana and Togo. A strip along Ghana's eastern side marks the approximate area of British Togoland, which joined Ghana after the 1956 plebiscite. Togo is shaded as former French Togoland. A hatched area across south-eastern Ghana and southern Togo marks the Ewe-speaking homeland, which the colonial boundary cut through.</desc>\n`;
    out += `<defs><clipPath id="clip-ghana"><path d="${r(path(ghana))}"/></clipPath>`;
    out += `<clipPath id="clip-land">${countries.filter((c) => ["288", "768", "204"].includes(c.id)).map((c) => `<path d="${r(path(c))}"/>`).join("")}</clipPath>`;
    out += `<pattern id="ewe-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8"/></pattern></defs>\n`;
    out += `<rect class="map__sea" width="${W}" height="${H}"/>\n<g class="map__land">`;
    for (const c of countries) {
        const d = path(c);
        if (!d) continue;
        const cls = c.id === "288" ? "map__goldcoast-fill" : c.id === "768" ? "map__frtogo" : "map__country";
        out += `<path class="${cls}" d="${r(d)}"/>`;
    }
    out += `</g>\n`;
    out += `<path class="map__brtogo" clip-path="url(#clip-ghana)" d="${poly(brTogo)}"/>\n`;
    out += `<path class="map__ewe" clip-path="url(#clip-land)" d="${poly(ewe)}"/>\n`;
    out += `<path class="map__border" d="${r(path(mesh(topo, topo.objects.countries, (a, b) => a !== b && ids.has(a.id) && ids.has(b.id))))}"/>\n`;
    const place = (lon, lat, name, dx = 7, anchor = "start") => {
        const [x, y] = proj([lon, lat]);
        return `<g class="map__place"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.5"/><text x="${(x + dx).toFixed(1)}" y="${y.toFixed(1)}" dy="0.35em" text-anchor="${anchor}">${name}</text></g>\n`;
    };
    out += place(-0.19, 5.56, "Accra", -7, "end");
    out += place(-1.62, 6.69, "Kumasi");
    out += place(1.22, 6.13, "Lomé");
    out += place(0.47, 6.6, "Ho", -7, "end");
    out += place(0.63, 6.9, "Kpalimé");
    out += place(-0.01, 9.44, "Yendi", -7, "end");
    out += place(-0.85, 9.4, "Tamale", -7, "end");
    const area = (lon, lat, lines, cls = "") => {
        const [x, y] = proj([lon, lat]);
        let s = `<text class="map__area ${cls}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle">`;
        lines.forEach((l, i) => { s += `<tspan x="${x.toFixed(1)}" dy="${i ? "1.15em" : 0}">${l}</tspan>`; });
        return s + `</text>\n`;
    };
    out += area(-1.9, 8.1, ["GOLD COAST", "→ Ghana, 1957"]);
    out += area(1.25, 9.3, ["FRENCH", "TOGOLAND", "→ Togo, 1960"]);
    out += area(-1.15, 10.75, ["BRITISH TOGOLAND", "joined Ghana, 1957"], "map__area--red");
    out += area(-0.9, 5.05, ["Gulf of Guinea"], "map__area--sea");
    out += `</svg>\n`;
    writeFileSync(new URL("./map-togoland.svg", import.meta.url), out);
}
console.log("ok");
