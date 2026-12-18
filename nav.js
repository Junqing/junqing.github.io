// Navigation state and dispatch. THE single source of truth for location —
// nothing anywhere may ask the DOM where it is.
//
// Loads last: it calls into recipes-ui.js and personal-ui.js.

// family is wired one-way: navigate() drives switchGen(), never the reverse.
// switchGen() itself does not call navigate() or touch location.hash — if it
// did, a gen-select change would loop switchGen -> navigate -> hash write ->
// hashchange -> navigate -> switchGen forever. Because the wiring is
// one-directional, NAV.family is trustworthy immediately after any
// navigate() call, even though the underlying loadGen()/activeGen switch
// (recipes-ui.js) may still be resolving asynchronously behind it.
const NAV = { section: 'home', view: null, subview: null, family: 'V' }

// Declared totals for the Home door stat — deliberately NOT derived from
// RECIPE_POOLS. RECIPE_POOLS only contains whatever families have been
// loaded so far (V is eager; every other family loads on demand), so a
// cold load initially contains only V; deriving totals from loaded pools
// would undercount. These counts are fixed data — recipes-*.js files are static and
// committed — so hardcoding them here is correct, not a shortcut: it needs
// no runtime probing and stays right even if load order changes. Update
// this list (and only this list) if a recipe family file gains/loses
// entries or a new family is added.
const RECIPE_FAMILIES = [
  { id: 'V',   label: 'X-Trans V',   count: 119 },
  { id: 'IV',  label: 'X-Trans IV',  count: 208 },
  { id: 'III', label: 'X-Trans III', count: 47 },
  { id: 'II',  label: 'X-Trans II',  count: 32 },
  { id: 'I',   label: 'X-Trans I',   count: 13 },
  { id: 'OM',  label: 'OM System',   count: 66 },
]

// section -> its views, first is the default
const NAV_VIEWS = {
  home:        [],
  photography: ['gallery', 'gear', 'setup', 'learn'],
  camera:      ['recipes', 'insights', 'explore', 'compare'],
}

// Two Camera Settings views keep an inner subtab bar. Flattening these into
// top-level views would put six items in the Camera Settings bar and bury the
// distinction between "a recipe list" and "a way of reading recipe data".
// First entry is the default.
const NAV_SUBVIEWS = {
  recipes:  ['list', 'keywords'],
  insights: ['settings', 'directions', 'correlations'],
}

// view -> the function that renders it. Views with subviews dispatch on
// NAV.subview.
const NAV_RENDER = {
  gallery:  () => renderGallery(),
  gear:     () => renderGear(),
  setup:    () => renderMyCustomSetup(),
  learn:    () => renderLearn(),
  explore:  () => initExplore(),
  compare:  () => initCompare(),
  recipes:  () => NAV.subview === 'keywords' ? renderClouds() : renderGrid(),
  insights: () => {
    if (NAV.subview === 'directions')   return renderDirections()
    if (NAV.subview === 'correlations') {
      // Preserve a typed keyword filter when returning to Correlations.
      const q = document.getElementById('corr-q')
      return renderCorrelations(q ? q.value : undefined)
    }
    return renderSettingsGuide()
  },
}

function renderCurrentView() {
  if (NAV.section === 'home') {
    if (typeof renderHome === 'function') renderHome()
    return
  }
  const fn = NAV_RENDER[NAV.view]
  if (fn) fn()
}

function navigate(section, view, subview, family) {
  if (!NAV_VIEWS[section]) section = 'home'
  const views = NAV_VIEWS[section]
  if (!views.includes(view)) view = views[0] || null
  const subs = NAV_SUBVIEWS[view]
  if (subs) { if (!subs.includes(subview)) subview = subs[0] }
  else subview = null
  NAV.section = section
  NAV.view = view
  NAV.subview = subview
  // Validate against RECIPE_FAMILIES (the declared, always-complete id list),
  // not RECIPE_POOLS — RECIPE_POOLS only gains an 'OM' key once loadGen('OM')
  // has actually resolved, so checking it here would reject a fresh #/f=OM
  // deep link before switchGen() ever gets the chance to load it. An
  // unrecognized family (e.g. f=ZZ) is silently ignored, leaving NAV.family
  // at whatever it already was.
  if (family && RECIPE_FAMILIES.some(f => f.id === family)) {
    NAV.family = family
  }
  applyNav()

  // One-way wiring, decided here to avoid the switchGen -> navigate -> hash
  // write -> hashchange -> navigate -> switchGen loop the brief warns about:
  // navigate() drives switchGen(), and switchGen() itself never calls
  // navigate() or touches location.hash. Only fires on an actual family
  // change, and only in the camera section, so switching between Recipes/
  // Insights/Explore/Compare (which re-navigate on every click) never
  // re-triggers switchGen()'s filter/search reset when the family hasn't
  // changed.
  if (NAV.section === 'camera' && typeof activeGen !== 'undefined' &&
      (NAV.family !== activeGen || (typeof familySwitchPending === 'function' && familySwitchPending())) &&
      typeof switchGen === 'function') {
    switchGen(NAV.family)
  }

  // Hash write, guarded against the hashchange it triggers: assigning
  // location.hash fires hashchange asynchronously, which re-parses via
  // applyHash() and calls navigate() again — but by then navToHash() already
  // matches location.hash, so that second pass is a single harmless no-op,
  // not a loop.
  //
  // push vs replace matters for the Back button. A plain `location.hash =`
  // always pushes a history entry, so canonicalising a URL the user did not
  // type (an absent hash on first load, or a correction like #/nonsense ->
  // #/) would leave a junk entry behind: pressing Back returns to the bad
  // URL, which corrects forward again, and Back appears broken. Worse, the
  // entry created by canonicalising an absent hash means a visitor's first
  // Back press — the one meant to leave the site — lands on the hash-less
  // entry and renders nothing. So only genuine user navigation pushes;
  // canonicalisation replaces.
  const newHash = navToHash()
  if (location.hash !== newHash) {
    if (navCanonicalising) history.replaceState(null, '', newHash)
    else location.hash = newHash
  }
}

// Set while applyHash() is reconciling the URL the browser gave us, so the
// hash write above replaces rather than pushes. Not re-entrant by design:
// applyHash() is only ever called from a hashchange or from init().
let navCanonicalising = false

// Hash routing, not pushState: GitHub Pages serves static files with no
// rewrite rules, so a real path like /camera/explore would 404 on refresh or
// deep link. Hash fragments never reach the server, so #/camera/explore
// always serves index.html and the client routes from there.
function navToHash() {
  const parts = ['#', NAV.section]
  if (NAV.view) parts.push(NAV.view)
  if (NAV.subview) parts.push(NAV.subview)
  if (NAV.section === 'camera' && NAV.family !== 'V') parts.push('f=' + NAV.family)
  return parts.join('/').replace('#/home', '#/')
}

// Family is tagged `f=` rather than positional: without it, #/camera/recipes/OM
// is ambiguous — OM could be a subview or a family, and both are optional.
function applyHash() {
  const raw = location.hash.replace(/^#\/?/, '')
  const segs = raw.split('/').filter(Boolean)
  const fam = segs.find(s => s.startsWith('f='))
  const rest = segs.filter(s => !s.startsWith('f='))
  const [section, view, subview] = rest
  // The camera guides moved from the retired Notes view to Learn.
  const targetView = section === 'photography' && view === 'notes' ? 'learn' : view
  // Anything we derive here came from the URL, not from a click, so the
  // resulting hash write is a canonicalisation — replace, never push.
  // An absent or unrecognised hash falls back to Home rather than leaving
  // every pane hidden; navigate() validates section/view/subview itself.
  navCanonicalising = true
  try {
    navigate(section || 'home', targetView, subview, fam && fam.slice(2))
  } finally {
    navCanonicalising = false
  }
}

// Toggles DOM classes to match NAV. Reads NAV; never the reverse.
function applyNav() {
  if (typeof prepareSiteNavigation === 'function') prepareSiteNavigation()
  document.querySelectorAll('[data-section]').forEach(el =>
    el.classList.toggle('on', el.dataset.section === NAV.section))
  document.querySelectorAll('[data-view]').forEach(el =>
    el.classList.toggle('on', el.dataset.view === NAV.view))
  document.querySelectorAll('[data-subview]').forEach(el =>
    el.classList.toggle('on', el.dataset.subview === NAV.subview))
  document.querySelectorAll('.pane').forEach(p =>
    p.classList.toggle('on', p.id === 'pane-' + (NAV.view || NAV.section)))
  document.querySelectorAll('.inner-pane').forEach(p =>
    p.classList.toggle('on', p.id === 'inner-' + NAV.view + '-' + NAV.subview))

  // Recipe/OM sidebar facets only mean anything in Camera Settings; the
  // Gallery view keeps its own album-only facet. Both are handled inside
  // syncSidebarFacets() (recipes-ui.js), keyed off NAV.view/activeGen — this
  // just decides whether the sidebar aisle is present at all. Gear/Setup/
  // Learn/Home have no facets, so the sidebar (and its mobile toggle) is
  // hidden outright rather than showing stale recipe chips next to gear specs.
  const albumCount = typeof GALLERY_ALBUMS !== 'undefined' ? GALLERY_ALBUMS.length : 0
  const sidebarRelevant = NAV.section === 'camera' || (NAV.view === 'gallery' && albumCount > 1)
  const sidebar = document.getElementById('sidebar')
  if (sidebar) sidebar.style.display = sidebarRelevant ? '' : 'none'
  const mobFilterBtn = document.getElementById('mob-filter-btn')
  if (mobFilterBtn) mobFilterBtn.style.display = sidebarRelevant ? '' : 'none'
  if (typeof syncSidebarFacets === 'function') syncSidebarFacets()
  if (NAV.section === 'camera' && typeof initChips === 'function') initChips()

  // Visual/Cheatsheet toggle only applies to the recipe grid.
  const viewToggle = document.getElementById('header-view-toggle')
  if (viewToggle) viewToggle.style.display = NAV.view === 'recipes' ? 'flex' : 'none'

  // renderGallery()/layoutGallery() are idempotent past the first build, but
  // the justified-row layout pass must re-run on every entry — the pane has
  // zero width while its .pane lacked '.on', so any layout computed while
  // hidden is wrong.
  if (NAV.view === 'gallery' && typeof layoutGallery === 'function') layoutGallery()

  renderCurrentView()
  if (typeof syncSiteShell === 'function') syncSiteShell()
  if (typeof restoreSiteScroll === 'function') restoreSiteScroll()
}
