#!/usr/bin/env node
/* Build-time photo bank generator for Streetpin.
 * Fetches geotagged street-level photo pairs from Wikimedia Commons (no key needed)
 * and writes games/streetpin/content/spots.json + spots.js.
 * Optional: set MAPILLARY_TOKEN in env to prefer Mapillary API v4 frames.
 */
"use strict";

const fs = require("fs");
const path = require("path");

const OUT_JSON = path.join(__dirname, "..", "games", "streetpin", "content", "spots.json");
const OUT_JS = path.join(__dirname, "..", "games", "streetpin", "content", "spots.js");
const UA = "StreetpinBuilder/1.0 (https://github.com/WinnerXu777/party-games; party-games)";

// 55 diverse global locations across all 6 inhabited continents
const SEEDS = [
  // East Asia
  { label: "Kyoto, Japan", region: "East Asia", lat: 35.0037, lng: 135.7785 },
  { label: "Tokyo, Japan", region: "East Asia", lat: 35.6595, lng: 139.7004 },
  { label: "Osaka, Japan", region: "East Asia", lat: 34.6687, lng: 135.5013 },
  { label: "Sapporo, Japan", region: "East Asia", lat: 43.0621, lng: 141.3544 },
  { label: "Seoul, South Korea", region: "East Asia", lat: 37.5665, lng: 126.9780 },
  { label: "Busan, South Korea", region: "East Asia", lat: 35.1028, lng: 129.0403 },
  { label: "Taipei, Taiwan", region: "East Asia", lat: 25.0330, lng: 121.5654 },
  { label: "Hong Kong", region: "East Asia", lat: 22.2819, lng: 114.1588 },
  // Southeast & South Asia
  { label: "Bangkok, Thailand", region: "Southeast Asia", lat: 13.7563, lng: 100.5018 },
  { label: "Hanoi, Vietnam", region: "Southeast Asia", lat: 21.0285, lng: 105.8542 },
  { label: "Ho Chi Minh City, Vietnam", region: "Southeast Asia", lat: 10.7769, lng: 106.7009 },
  { label: "Singapore", region: "Southeast Asia", lat: 1.2834, lng: 103.8607 },
  { label: "Kuala Lumpur, Malaysia", region: "Southeast Asia", lat: 3.1478, lng: 101.6953 },
  { label: "Jaipur, India", region: "South Asia", lat: 26.9239, lng: 75.8267 },
  { label: "Mumbai, India", region: "South Asia", lat: 18.9220, lng: 72.8347 },
  // Europe
  { label: "Lisbon, Portugal", region: "Europe", lat: 38.7139, lng: -9.1394 },
  { label: "Porto, Portugal", region: "Europe", lat: 41.1406, lng: -8.6130 },
  { label: "Seville, Spain", region: "Europe", lat: 37.3891, lng: -5.9845 },
  { label: "Barcelona, Spain", region: "Europe", lat: 41.3851, lng: 2.1734 },
  { label: "Paris, France", region: "Europe", lat: 48.8566, lng: 2.3522 },
  { label: "Lyon, France", region: "Europe", lat: 45.7640, lng: 4.8357 },
  { label: "Amsterdam, Netherlands", region: "Europe", lat: 52.3676, lng: 4.9041 },
  { label: "Bruges, Belgium", region: "Europe", lat: 51.2093, lng: 3.2247 },
  { label: "Edinburgh, Scotland", region: "Europe", lat: 55.9533, lng: -3.1883 },
  { label: "Dublin, Ireland", region: "Europe", lat: 53.3498, lng: -6.2603 },
  { label: "Reykjavik, Iceland", region: "Europe", lat: 64.1466, lng: -21.9426 },
  { label: "Bergen, Norway", region: "Europe", lat: 60.3913, lng: 5.3221 },
  { label: "Stockholm, Sweden", region: "Europe", lat: 59.3293, lng: 18.0686 },
  { label: "Copenhagen, Denmark", region: "Europe", lat: 55.6761, lng: 12.5683 },
  { label: "Helsinki, Finland", region: "Europe", lat: 60.1699, lng: 24.9384 },
  { label: "Prague, Czechia", region: "Europe", lat: 50.0875, lng: 14.4213 },
  { label: "Vienna, Austria", region: "Europe", lat: 48.2082, lng: 16.3738 },
  { label: "Zurich, Switzerland", region: "Europe", lat: 47.3769, lng: 8.5417 },
  { label: "Florence, Italy", region: "Europe", lat: 43.7696, lng: 11.2558 },
  { label: "Venice, Italy", region: "Europe", lat: 45.4371, lng: 12.3326 },
  { label: "Athens, Greece", region: "Europe", lat: 37.9838, lng: 23.7275 },
  { label: "Dubrovnik, Croatia", region: "Europe", lat: 42.6412, lng: 18.1083 },
  { label: "Krakow, Poland", region: "Europe", lat: 50.0619, lng: 19.9368 },
  { label: "Budapest, Hungary", region: "Europe", lat: 47.4979, lng: 19.0402 },
  { label: "Istanbul, Turkey", region: "Europe / Asia", lat: 41.0082, lng: 28.9784 },
  // Africa & Middle East
  { label: "Marrakech, Morocco", region: "Africa", lat: 31.6295, lng: -7.9811 },
  { label: "Cairo, Egypt", region: "Africa", lat: 30.0444, lng: 31.2357 },
  { label: "Cape Town, South Africa", region: "Africa", lat: -33.9249, lng: 18.4241 },
  { label: "Nairobi, Kenya", region: "Africa", lat: -1.2864, lng: 36.8172 },
  // North America
  { label: "Vancouver, Canada", region: "North America", lat: 49.2827, lng: -123.1207 },
  { label: "Montreal, Canada", region: "North America", lat: 45.5017, lng: -73.5673 },
  { label: "Quebec City, Canada", region: "North America", lat: 46.8139, lng: -71.2080 },
  { label: "San Francisco, USA", region: "North America", lat: 37.7749, lng: -122.4194 },
  { label: "New Orleans, USA", region: "North America", lat: 29.9584, lng: -90.0644 },
  { label: "New York City, USA", region: "North America", lat: 40.7128, lng: -74.0060 },
  { label: "Chicago, USA", region: "North America", lat: 41.8781, lng: -87.6298 },
  { label: "Mexico City, Mexico", region: "North America", lat: 19.4326, lng: -99.1332 },
  { label: "Oaxaca, Mexico", region: "North America", lat: 17.0608, lng: -96.7253 },
  // South America
  { label: "Buenos Aires, Argentina", region: "South America", lat: -34.6037, lng: -58.3816 },
  { label: "Rio de Janeiro, Brazil", region: "South America", lat: -22.9068, lng: -43.1729 },
  { label: "Cusco, Peru", region: "South America", lat: -13.5170, lng: -71.9785 },
  { label: "Valparaiso, Chile", region: "South America", lat: -33.0472, lng: -71.6127 },
  { label: "Cartagena, Colombia", region: "South America", lat: 10.4236, lng: -75.5478 },
  { label: "Quito, Ecuador", region: "South America", lat: -0.2202, lng: -78.5123 },
  // Oceania
  { label: "Melbourne, Australia", region: "Oceania", lat: -37.8136, lng: 144.9631 },
  { label: "Sydney, Australia", region: "Oceania", lat: -33.8688, lng: 151.2093 },
  { label: "Wellington, New Zealand", region: "Oceania", lat: -41.2865, lng: 174.7762 },
  { label: "Queenstown, New Zealand", region: "Oceania", lat: -45.0312, lng: 168.6626 }
];

function haversineMeters(lat1, lon1, lat2, lon2) {
  const R = 6371000;
  const rad = d => (d * Math.PI) / 180;
  const dLat = rad(lat2 - lat1);
  const dLon = rad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function stripHtml(s) {
  return String(s || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

function isGoodPhoto(page) {
  const info = page.imageinfo && page.imageinfo[0];
  if (!info || !info.thumburl) return false;
  if (!/^image\/(jpeg|webp|png)$/i.test(info.mime || "")) return false;
  if (info.width && info.height) {
    const ratio = info.width / info.height;
    if (ratio < 0.7 || ratio > 2.4) return false;
    if (info.width < 600 || info.height < 400) return false;
  }
  const title = (page.title || "").toLowerCase();
  if (/(map|logo|flag|coat_of_arms|plan|diagram|stamp|portrait|plaque|menu|sign_only|seal|emblem|grave|tomb|museum_interior|painting|statue_close|ticket|coin|poster|book|document)/i.test(title)) {
    return false;
  }
  const meta = info.extmetadata || {};
  const lic = stripHtml(meta.LicenseShortName && meta.LicenseShortName.value);
  if (!lic) return false;
  return true;
}

function toPhotoRecord(page) {
  const info = page.imageinfo[0];
  const meta = info.extmetadata || {};
  const author = stripHtml(meta.Artist && meta.Artist.value).slice(0, 80) || "Wikimedia contributor";
  const license = stripHtml(meta.LicenseShortName && meta.LicenseShortName.value).slice(0, 48) || "CC BY-SA";
  const coord = page.coordinates && page.coordinates[0];
  const url = info.thumburl;
  // Derive a 480px thumb URL cleanly if standard Wikimedia thumb path
  const thumb = url.replace(/\/1024px-/, "/480px-");
  return {
    pageid: page.pageid,
    lat: coord ? Number(coord.lat.toFixed(5)) : null,
    lng: coord ? Number(coord.lon.toFixed(5)) : null,
    url,
    thumb,
    author,
    license,
    source: "Wikimedia Commons"
  };
}

async function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function fetchCommonsSeed(seed) {
  const url =
    "https://commons.wikimedia.org/w/api.php?action=query&generator=geosearch" +
    `&ggscoord=${seed.lat}|${seed.lng}&ggsradius=1800&ggsnamespace=6&ggslimit=50` +
    "&prop=imageinfo|coordinates&iiprop=url|mime|size|extmetadata&iiurlwidth=1024&format=json";
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${seed.label}`);
  const data = await res.json();
  const pages = Object.values((data.query && data.query.pages) || {});
  return pages.filter(isGoodPhoto).map(toPhotoRecord).filter(p => p.lat !== null && p.lng !== null);
}

// Group photos into pairs taken within 100 m (or fallback 250 m) of each other
function pairNearbyPhotos(photos, maxPairs) {
  const used = new Set();
  const pairs = [];

  for (const radius of [100, 250, 600]) {
    for (let i = 0; i < photos.length && pairs.length < maxPairs; i++) {
      if (used.has(i)) continue;
      let bestJ = -1;
      let bestDist = Infinity;
      for (let j = i + 1; j < photos.length; j++) {
        if (used.has(j)) continue;
        // Avoid identical author burst shots from the exact same spot if possible
        const d = haversineMeters(photos[i].lat, photos[i].lng, photos[j].lat, photos[j].lng);
        if (d <= radius && d < bestDist) {
          bestDist = d;
          bestJ = j;
        }
      }
      if (bestJ !== -1) {
        used.add(i);
        used.add(bestJ);
        pairs.push([photos[i], photos[bestJ], Math.round(bestDist)]);
      }
    }
  }
  return pairs;
}

async function main() {
  const spots = [];
  let idx = 1;

  for (const seed of SEEDS) {
    try {
      const photos = await fetchCommonsSeed(seed);
      const pairs = pairNearbyPhotos(photos, 2); // up to 2 distinct dual-view spots per city (~100-120 spots = 200+ photos)
      for (const [p1, p2] of pairs) {
        const id = "sp" + String(idx).padStart(3, "0");
        idx += 1;
        const lat = Number(((p1.lat + p2.lat) / 2).toFixed(5));
        const lng = Number(((p1.lng + p2.lng) / 2).toFixed(5));
        spots.push({
          id,
          label: seed.label,
          region: seed.region,
          lat,
          lng,
          url: p1.url,
          thumb: p1.thumb,
          author: p1.author,
          license: p1.license,
          source: p1.source,
          photos: [
            { url: p1.url, thumb: p1.thumb, author: p1.author, license: p1.license, source: p1.source },
            { url: p2.url, thumb: p2.thumb, author: p2.author, license: p2.license, source: p2.source }
          ]
        });
      }
      process.stdout.write(`  ${seed.label}: ${photos.length} photos -> ${pairs.length} pairs (total spots: ${spots.length})\n`);
    } catch (err) {
      process.stderr.write(`  WARN ${seed.label}: ${err.message}\n`);
    }
    await sleep(160);
  }

  if (spots.length < 30) {
    throw new Error(`Only collected ${spots.length} spots; expected at least 30.`);
  }

  fs.mkdirSync(path.dirname(OUT_JSON), { recursive: true });
  fs.writeFileSync(OUT_JSON, JSON.stringify(spots, null, 2) + "\n", "utf8");
  const jsBanner = "/* generated by tools/build-streetpin.js from spots.json: do not edit */\n";
  fs.writeFileSync(
    OUT_JS,
    jsBanner + '(window.GameContent = window.GameContent || {})["streetpin/spots"] = ' + JSON.stringify(spots) + ";\n",
    "utf8"
  );
  console.log(`\nWrote ${spots.length} dual-view spots (${spots.length * 2} photos) to:\n  ${OUT_JSON}\n  ${OUT_JS}`);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
