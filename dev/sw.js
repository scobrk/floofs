// Floofs offline worker. Written into the build by tools/offline/plugin.mjs, which fills in the version and the file list: do not edit the copy in dist.
// Every version keeps its own complete set of files, and a page only ever gets files of one version (many pictures keep the same name from build to build, so mixing would break the game).
const VERSION = "a16968ab28a9";
const FILES = [["assets/alps-panorama-1.png","2b05717c1e65"],["assets/alps-panorama-2.png","1d7075489199"],["assets/bag/bag.json","17399d131f8b"],["assets/bag/bag.png","ba6249629536"],["assets/balcony/cats.json","dd1113e591ce"],["assets/balcony/cats.png","1ae9cac53f1a"],["assets/balcony/plants.json","eab790065c90"],["assets/balcony/plants.png","4590dcbac949"],["assets/balcony/set.json","792bc608b4e7"],["assets/balcony/set.png","2957904e3d43"],["assets/balcony/sky.json","483669be506e"],["assets/balcony/sky.png","b52cd75eeaad"],["assets/beaconsfield/ent.png","a97044f21b6c"],["assets/beaconsfield/first.png","8a57c7929026"],["assets/beaconsfield/house.png","b9ae5e1857f8"],["assets/beaconsfield/top.png","fcc8fc381791"],["assets/camera/art.json","f4cdd7537fd0"],["assets/camera/art.png","1f299bc7a89c"],["assets/cats/acts-ginger.png","9fdaec5f62d2"],["assets/cats/acts-tabby1.png","983c13ab70ba"],["assets/cats/acts-tabby2.png","8b0d33aad16a"],["assets/cats/props.png","5c3109414efa"],["assets/cats/ui.png","6f3b94215a11"],["assets/cattower/cats.json","6e012539521d"],["assets/cattower/cats.png","9786f567d489"],["assets/cattower/hall.png","990a6276154a"],["assets/cattower/props.json","cc2637a23f41"],["assets/cattower/props.png","d76311631aa7"],["assets/cattower/tower-back.png","63a80c981bd5"],["assets/cattower/tower-front.png","9710a126ebaa"],["assets/characters/cat-ginger.png","61a2718f91ce"],["assets/characters/cat-simba.png","4c7e0cf06194"],["assets/characters/cat-street.png","4c640a95323c"],["assets/characters/cat-tabby1.png","3f67299ce43c"],["assets/characters/cat-tabby2.png","07c05b0b437d"],["assets/characters/hero-bike-ginger.png","356b01dcd915"],["assets/characters/hero-bike-tabby1-ginger.png","b95696c9fe6f"],["assets/characters/hero-bike-tabby1-tabby2.png","b9c2df5442a5"],["assets/characters/hero-bike-tabby1.png","893b6e0ddbd6"],["assets/characters/hero-bike-tabby2-ginger.png","d6ef6210e837"],["assets/characters/hero-bike-tabby2.png","13d757a55f2f"],["assets/characters/hero-bike.png","4320eec2e197"],["assets/characters/hero-blade.png","b38e20ea4361"],["assets/characters/hero-parka.png","6ace8e643e05"],["assets/characters/hero.png","71e67f5cbe16"],["assets/characters/npc-bikeshop.png","5ebdf779d6fe"],["assets/characters/npc-busker.png","32ae32f3b73b"],["assets/characters/npc-cook.png","fb3862639b91"],["assets/characters/npc-jp-busker.png","a6c20d161a8e"],["assets/characters/npc-jp-chef.png","54d759a8dd27"],["assets/characters/npc-jp-granny.png","fed4c23e3264"],["assets/characters/npc-jp-office.png","e696e099008c"],["assets/characters/npc-jp-priest.png","6dbbb06e049f"],["assets/characters/npc-jp-puller.png","be41c914ac87"],["assets/characters/npc-jp-salaryman.png","70eaebec7bbe"],["assets/characters/npc-jp-shopkeeper.png","687082abc73c"],["assets/characters/npc-jp-student.png","e80cbe8a26c7"],["assets/characters/npc-jp-tourist.png","96e4a79f440b"],["assets/characters/npc-jp-tout.png","7ab1f4cb4539"],["assets/characters/npc-mum.png","e3f532d601e2"],["assets/characters/npc-neighbour.png","d7657de8156d"],["assets/characters/npc-passer-a.png","55e5cfef4214"],["assets/characters/npc-passer-b.png","a7b48aadf8cc"],["assets/characters/npc-pusher.png","4bcf8e9bc9e5"],["assets/characters/npc-ranger.png","b27d6b2c5a32"],["assets/characters/npc-ryan.png","cd65c66113ae"],["assets/characters/npc-scott.png","faf56c2f1bac"],["assets/characters/npc-surfer.png","0a47050c8507"],["assets/characters/npc-visitor.png","65126f2a5c7a"],["assets/charliehome/decor.json","9ebd2d092d2d"],["assets/charliehome/decor.png","e477ebc08bfb"],["assets/charliehome/ent.png","a0dd889f7c84"],["assets/charliehome/map-1.png","f32ccc50fa4e"],["assets/charliehome/map-2.png","ae4134348416"],["assets/collections/icons.json","ff53e11a0c53"],["assets/collections/icons.png","3391efb43e4d"],["assets/credits/vignettes.json","5890ab68a62d"],["assets/credits/vignettes.png","cb20f65a5a79"],["assets/darwinintro/set.json","afb78bb9b5d9"],["assets/darwinintro/set.png","ddc54c6fbf3f"],["assets/daylife/sheet.png","b1a193e3376c"],["assets/decor/barracks.json","ebfaa0d21793"],["assets/decor/barracks.png","cc6fb87891ab"],["assets/decor/common.json","18d78d0a7254"],["assets/decor/common.png","64939919997e"],["assets/decor/germany.json","3d65073d54da"],["assets/decor/germany.png","7cb37ce02bc4"],["assets/decor/japan.json","0eb908eb367a"],["assets/decor/japan.png","9504cf4a2a36"],["assets/decor/mascot.json","67642ff66515"],["assets/decor/mascot.png","0a89cc839e1e"],["assets/decor/road.json","133e0df8ea76"],["assets/decor/road.png","57bd7f3e5166"],["assets/decor/rosebery-1.json","bf081022ad35"],["assets/decor/rosebery-1.png","6a2babf942a7"],["assets/decor/rosebery-2.json","b9e3190bead3"],["assets/decor/rosebery-2.png","e63bf14d3b92"],["assets/decor/wollongong.json","86b290a76a17"],["assets/decor/wollongong.png","8129ae4eef18"],["assets/easter-au.json","e2f065f0cd8e"],["assets/easter-au.png","b0bb3017504b"],["assets/easter-de.json","fe345ab0039d"],["assets/easter-de.png","30cd88a27e13"],["assets/edges.png","3c379b5d4ce1"],["assets/europe-decor/bled.json","167369f8d2df"],["assets/europe-decor/bled.png","8df745a6fb97"],["assets/europe-decor/hallstatt.json","ca45bd826e0b"],["assets/europe-decor/hallstatt.png","dc94f044fd3b"],["assets/europe-decor/jasna.json","d0f415426a82"],["assets/europe-decor/jasna.png","cfb6965421b8"],["assets/europe-decor/ljubljana.json","db9e6cf88c46"],["assets/europe-decor/ljubljana.png","b32c9c486fda"],["assets/faces.png","273be582e50b"],["assets/fleas/cats.png","e5c72f7dde6a"],["assets/fleas/decor.json","51a06065ce45"],["assets/fleas/decor.png","80ef165b71fd"],["assets/fleas/ent-basket.png","07fdbe932d2a"],["assets/fleas/ent-mouse.png","2e755f975d2c"],["assets/fleas/ent-tree.png","00d02ba57826"],["assets/fleas/ent-vac.png","ef1da7a982f8"],["assets/fleas/ui.json","6d482e9e343c"],["assets/fleas/ui.png","fa1ab96fb07c"],["assets/furniture/furniture.json","b3043c296b9e"],["assets/furniture/furniture.png","1793268da3c0"],["assets/goanna.png","33b2574d5ee4"],["assets/ground-worker-D7_BH-J9.js","24bbd169007b"],["assets/honey/decor.json","c59740d6d89a"],["assets/honey/decor.png","ec0f6f85ef00"],["assets/honey/ent.png","19591e4d90b1"],["assets/honey/home.png","491e164d54fc"],["assets/honey/npc-a.png","0b67856cdccb"],["assets/honey/npc-b.png","9bc5099d287e"],["assets/honey/npc-c.png","d0f9ad39d128"],["assets/honey/office.png","43d406a45a3c"],["assets/honey/ui.json","a19b7ba696c8"],["assets/honey/ui.png","3bb5188d1e17"],["assets/index-Br7Y2337.js","67e790df24af"],["assets/job/decor.json","1662bb11c56b"],["assets/job/decor.png","00b3bbfc9700"],["assets/job/hall.png","2e0ef5cfb2ec"],["assets/job/lobby.png","4517bd67c177"],["assets/job/npc-barista.png","fcfd06743cdc"],["assets/job/npc-hoodie-a.png","f5ac38db68bb"],["assets/job/npc-hoodie-b.png","e4e0ccf8c319"],["assets/job/npc-hoodie-c.png","5e8b70281301"],["assets/job/npc-hoodie-d.png","9da9bd6eace0"],["assets/job/npc-hoodie-e.png","337bc8fff4a3"],["assets/job/npc-hoodie-f.png","50a962613ca0"],["assets/job/npc-hoodie-g.png","617097550457"],["assets/job/npc-hoodie-h.png","94680e84468e"],["assets/job/npc-hoodie-i.png","4ec751e9457e"],["assets/job/npc-hoodie-j.png","2d047c1dfdfb"],["assets/job/npc-receptionist.png","8fc9e97db9be"],["assets/job/npc-staff.png","46ed22a9634f"],["assets/job/npc-traveller-a.png","a845b7b7f8f0"],["assets/job/npc-traveller-b.png","2bca33ec14dd"],["assets/job/npc-traveller-c.png","234ea74aea49"],["assets/leafblower/far.png","ffc0415d61ef"],["assets/leafblower/leaves.png","5ed7e924244a"],["assets/leafblower/man.png","008f7fcb8b0d"],["assets/leafblower/mid.png","63b0a383b4a9"],["assets/leafblower/near.png","e0a961d92def"],["assets/leafblower/scott.png","1176f7946e27"],["assets/leafblower/sky.png","c3d07ca32823"],["assets/molly/cat.png","d1b0503da918"],["assets/molly/decor.json","ff890f33508b"],["assets/molly/decor.png","00fe8cdc9d5e"],["assets/molly/ent-blanket.png","55871cfa1c7a"],["assets/molly/ent-bowl.png","723536185ac8"],["assets/molly/ent-carrier-full.png","e8be45c81df7"],["assets/molly/ent-carrier.png","fdff025ddf57"],["assets/molly/ent-door.png","51db42b33769"],["assets/molly/npc-staff-a.png","7224503c6a77"],["assets/molly/npc-staff-b.png","8be4c9ccc408"],["assets/molly/npc-staff-c.png","0fb8e18ca3ea"],["assets/molly/ui.json","e1414d17e278"],["assets/molly/ui.png","c7d508bf30ad"],["assets/music/alps.m4a","124cb6eca6e5"],["assets/music/alps.ogg","2d417246ad3c"],["assets/music/coast.m4a","ba465876f3d6"],["assets/music/coast.ogg","5d45d84b5367"],["assets/music/evening.m4a","484ffb37a357"],["assets/music/evening.ogg","71f187415443"],["assets/music/finale.m4a","57e30f3d5ae3"],["assets/music/finale.ogg","7529e156f887"],["assets/music/germany.mp3","2657861d5107"],["assets/music/home.m4a","27c6986801a2"],["assets/music/home.ogg","21dfdcc43e1f"],["assets/music/market.m4a","a2e0d628a532"],["assets/music/market.ogg","ebf4ff0e370e"],["assets/music/road.m4a","56e7ae2b4530"],["assets/music/road.ogg","a777be9a4340"],["assets/music/streets.m4a","972a6b24a95a"],["assets/music/streets.ogg","70854f8cb2ff"],["assets/music/title.m4a","c6a25c169134"],["assets/music/title.ogg","c4d132089791"],["assets/props.png","201b964255b9"],["assets/roach/apartment-tiles.json","a6600d9084f3"],["assets/roach/apartment-tiles.png","a33924c98c62"],["assets/roach/charlie-side.json","e581fc5aa267"],["assets/roach/charlie-side.png","1236cef3f283"],["assets/roach/roach-ui.json","62cd37767247"],["assets/roach/roach-ui.png","a635ca99fe56"],["assets/roach/roaches.json","485b309bd4f5"],["assets/roach/roaches.png","779f8ee1fee9"],["assets/roadlife/sheet.png","5a73e22105cb"],["assets/rosebery-move/bed.png","4df94e9d9ea8"],["assets/rosebery-move/ent.png","7c91c629a780"],["assets/rosebery-move/flat-up.png","003a3f893ddf"],["assets/rosebery-move/flat.png","da4092279209"],["assets/rosebery-move/van.png","fbf194aee574"],["assets/shelf/games.png","2401766ecba5"],["assets/sides-au/art.json","565cd87cd038"],["assets/sides-au/art.png","d0e87ac6bb38"],["assets/sides-germany-decor.json","6708d36fb155"],["assets/sides-germany-decor.png","96449e8448e1"],["assets/sides-germany.png","66dc906388e7"],["assets/sides-road/art.json","a595f694b649"],["assets/sides-road/art.png","dcf09b92f4d5"],["assets/sides-road/ent.png","00d26f549b5f"],["assets/sides-rosebery/big.png","cdad3cf0273f"],["assets/sides-rosebery/ent.png","73e9c5ec40d8"],["assets/simba/cat-matted.png","0dc7cff74ab6"],["assets/simba/cat-patchy.png","79a37b372e17"],["assets/simba/cat-smooth.png","16fe4a366849"],["assets/simba/decor.json","0cb0f5ec8084"],["assets/simba/decor.png","6d2db91ba5d4"],["assets/simba/ent-board-poster.png","6f715936e9fd"],["assets/simba/ent-board.png","1b90c8c9dfd3"],["assets/simba/ent-carrier-full.png","01d93494b3fe"],["assets/simba/ent-carrier.png","ff5dc2a4ffe8"],["assets/simba/ent-vet-door.png","f4abd0751601"],["assets/simba/npc-family-a.png","6d193efab03e"],["assets/simba/npc-family-b.png","4e1c8cc142bf"],["assets/simba/npc-vet.png","98179d8638ba"],["assets/simba/ui.json","9ca3b90adaa2"],["assets/simba/ui.png","4bed507d9431"],["assets/swing/hall.png","c3937b9e18de"],["assets/swing/swing.json","6737ac4c5c2e"],["assets/swing/swing.png","612bff83a3f4"],["assets/tiles.png","82e2737f3370"],["assets/train/ailyn.json","a01b0db049d7"],["assets/train/ailyn.png","af0851e41733"],["assets/train/car-1.png","80d20b21bb37"],["assets/train/car-2.png","b823173f2d92"],["assets/train/car-3.png","a0a77bd4c3ae"],["assets/train/car-4.png","2bae4215047d"],["assets/train/car-5.png","2d87c8837809"],["assets/train/car-6.png","be5f35e423ea"],["assets/train/props.json","b7fbc252f21c"],["assets/train/props.png","3e8ccdc507ea"],["assets/train/scenery.json","79311a737d65"],["assets/train/scenery.png","b61352f2bb6d"],["assets/training/acts.png","38597815f804"],["assets/training/perch-ginger.png","ef49218deca0"],["assets/training/perch-tabby1.png","b7dd41930ee8"],["assets/training/perch-tabby2.png","ef666993e23c"],["assets/training/tricks.png","072a70723de8"],["assets/travel/sheet.png","9de61a64beae"],["assets/trees.png","41370a59fb4c"],["assets/vet/clinic.png","e980810cb8df"],["assets/vet/decor.json","b94f37004d2e"],["assets/vet/decor.png","72c95cb2afde"],["assets/vet/ent.png","0fb75d4fef86"],["assets/vet/npc-desk.png","5f66c7b7fa57"],["assets/vet/npc-owner-a.png","2a0439afdcaa"],["assets/vet/npc-owner-b.png","0fa1a1dabd13"],["assets/vet/npc-vet.png","a2784338e092"],["assets/vet/ui.json","09098802391f"],["assets/vet/ui.png","92f44d0236a7"],["assets/wollongong/art.json","5c97386f8abd"],["assets/wollongong/art.png","64dedd0e4db5"],["assets/wollongong/ent.png","e749d34ba1d2"],["icons/icon-180.png","2bdfca448bdf"],["icons/icon-192.png","4421795f5cdf"],["icons/icon-512.png","19bb1925d676"],["index.html","690b4dacd141"],["manifest.webmanifest","88dbdfb7ed75"]]; // [path, content hash]
const SCOPE = self.registration.scope; // works from any sub-path
const PREFIX = 'floofs|' + SCOPE + '|';
const CACHE = PREFIX + VERSION;
const url = (p) => new URL(p, SCOPE).href;
const LIST = url('__floofs-files.json');
const PAGE = url('index.html');
const KNOWN = new Set(FILES.map((f) => url(f[0])));
// The music (most of the build's size) is not part of the installation: the game is ready offline without it, and the tunes follow one by one afterwards (later()).
const LATER = (path) => path.startsWith('assets/music/');
// Most tunes are there twice, .m4a and .ogg. Only the kind this device plays is kept: .m4a (or .mp3), unless the page said it has no AAC (the note WITH_OGG). An .ogg the game asks for by itself
// (its .m4a would not play) is kept too.
const PATHS = new Set(FILES.map((f) => f[0]));
const WITH_OGG = url('__floofs-ogg');
const twin = (path) => { const t = path.endsWith('.ogg') ? path.replace(/\.ogg$/, '.m4a') : path.replace(/\.m4a$/, '.ogg'); return t !== path && PATHS.has(t) ? t : null; };
const wanted = (path, ogg) => !twin(path) || path.endsWith('.ogg') === ogg;

// A file of this version. What the page has just loaded is still in the browser's own cache and is taken from there, whatever its age, IF its contents are the right ones (the hash in the list);
// anything else is downloaded anew.
const HEX = (b) => Array.from(new Uint8Array(b), (n) => n.toString(16).padStart(2, '0')).join('');
async function fresh(path, hash) {
  const u = url(path);
  try {
    const r = await fetch(u, { cache: 'force-cache' });
    if (r.ok) {
      const b = await r.arrayBuffer();
      if (HEX(await crypto.subtle.digest('SHA-256', b)).startsWith(hash)) return new Response(b, { headers: { 'Content-Type': r.headers.get('Content-Type') || '' } });
    }
  } catch (err) { /* asked again below */ }
  const r = await fetch(u, { cache: 'reload' });
  if (!r.ok) throw new Error(path + ' ' + r.status);
  return clean(r);
}

// A page that came through a redirect may not answer a navigation: keep its body only.
const clean = async (r) => (r.redirected ? new Response(await r.blob(), { status: r.status, headers: r.headers }) : r);
const mine = async () => (await caches.keys()).filter((k) => k.startsWith(PREFIX));

async function install() {
  const cache = await caches.open(CACHE);
  // files that did not change are taken from the version already here instead of being downloaded again
  const old = [];
  for (const k of await mine()) {
    if (k === CACHE) continue;
    const c = await caches.open(k), l = await c.match(LIST);
    if (l) old.push([c, new Map(await l.json())]);
  }
  const one = async ([path, hash]) => {
    const u = url(path);
    if (await cache.match(u)) return; // an earlier try got this far
    for (const [c, l] of old) if (l.get(path) === hash) { const r = await c.match(u); if (r) return cache.put(u, r); }
    if (LATER(path)) return; // a tune that is not here yet is not waited for
    await cache.put(u, await fresh(path, hash));
  };
  // six at a time. When one fails nothing new is begun, and the others are waited for: the next try finds everything that came in, and nobody still downloading beside it
  const todo = FILES.slice(), failed = [];
  await Promise.all(Array.from({ length: 6 }, async () => { while (todo.length && !failed.length) { try { await one(todo.shift()); } catch (err) { failed.push(err); } } }));
  if (failed.length) throw failed[0];
  await cache.put(LIST, new Response(JSON.stringify(FILES)));
}

// The tunes that are not kept yet, one at a time, while the game is open. A tune that fails is tried again the next time something is asked for; until it is kept, it plays from the network.
let filling = null, failedAt = 0;
function later(asked) {
  if (!filling && !asked && Date.now() - failedAt < 60000) return Promise.resolve(false); // no connection a moment ago: not on every request
  if (!filling) filling = (async () => {
    const cache = await caches.open(CACHE);
    const ogg = !!(await cache.match(WITH_OGG)), sums = new Map(FILES);
    const keep = async (path) => { const u = url(path); if (!(await cache.match(u))) await cache.put(u, await fresh(path, sums.get(path))); };
    for (const [path] of FILES) {
      if (!LATER(path) || !wanted(path, ogg)) continue;
      try { await keep(path); } catch (err) { if (ogg || !twin(path)) throw err; await keep(twin(path)); } // an .m4a that will not load: its .ogg
    }
  })().then(() => true, () => { filling = null; failedAt = Date.now(); return false; });
  return filling;
}

// A new version takes over as soon as it is fully kept: it does not wait to be chosen (a fix must reach a game that is only ever reloaded).
self.addEventListener('install', (e) => e.waitUntil(install().then(() => self.skipWaiting && self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(mine().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients && self.clients.claim())));
self.addEventListener('message', (e) => { if (e.data === 'floofs-update') self.skipWaiting(); else if (e.data === 'floofs-music' || e.data === 'floofs-music-ogg') { const p = kind(e.data === 'floofs-music-ogg').then(() => later(true)); if (e.waitUntil) e.waitUntil(p); } });
// Which kind of tune this device plays, remembered between runs of the worker.
async function kind(ogg) {
  const cache = await caches.open(CACHE), was = !!(await cache.match(WITH_OGG));
  if (was === ogg) return;
  if (ogg) await cache.put(WITH_OGG, new Response('1')); else await cache.delete(WITH_OGG);
  if (filling) { await filling; filling = null; }
}

// The page: network first (a slow line gets 2.5 s), the kept copy otherwise. A page of ANOTHER version is not handed out, because the kept files belong to this one:
// the kept page is used, and the browser fetches the new version in the background (the title screen then says so).
async function page() {
  const kept = await (await caches.open(CACHE)).match(PAGE);
  let t;
  try {
    const r = await Promise.race([fetch(PAGE, { cache: 'no-cache' }), new Promise((_, no) => { t = setTimeout(() => no(new Error('slow')), kept ? 2500 : 30000); })]);
    if (r.ok) {
      if (!kept || (await r.clone().text()).includes('content="' + VERSION + '"')) return clean(r);
      self.registration.update().catch(() => {});
    }
  } catch (err) { if (!kept) throw err; } finally { clearTimeout(t); }
  return kept;
}

// Everything else in the build: the kept copy first.
async function file(req, u, e) {
  const cache = await caches.open(CACHE), r = await cache.match(u);
  if (!r) {
    const f = u.endsWith('.ogg') && FILES.find(([p]) => url(p) === u);
    if (f && e.waitUntil) e.waitUntil(fresh(f[0], f[1]).then((c) => cache.put(u, c)).catch(() => {})); // the game wants this one after all
    return fetch(req);
  }
  const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.get('range') || ''); // Safari asks for sound in pieces
  if (!range) return r;
  const b = await r.blob(), from = Number(range[1]), to = range[2] ? Math.min(Number(range[2]), b.size - 1) : b.size - 1; // (a blob: only the piece asked for is read)
  if (from > to) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + b.size } });
  return new Response(b.slice(from, to + 1), { status: 206, headers: { 'Content-Type': r.headers.get('Content-Type') || '', 'Content-Length': String(to - from + 1), 'Content-Range': 'bytes ' + from + '-' + to + '/' + b.size } });
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = req.url.split(/[?#]/)[0];
  if (req.mode === 'navigate' && (u === SCOPE || u === PAGE)) e.respondWith(page());
  else if (KNOWN.has(u)) e.respondWith(file(req, u, e));
  if (KNOWN.has(u) && e.waitUntil) e.waitUntil(later());
});
