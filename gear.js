// =============================================================
// gear.js — Your personal camera kit data for junqing.github.io
// =============================================================
// HOW TO EDIT FROM ANOTHER DEVICE:
//   1. Go to https://github.com/junqing/junqing.github.io
//   2. Click gear.js → pencil icon (Edit this file)
//   3. Make your changes, then click "Commit changes"
//   4. GitHub Pages rebuilds in ~1 minute — refresh the site to see updates.
//
// RECIPE NAMES: custom-slot and FS recipe_name values must exactly match
// a name in recipes-v.js. Browse Camera Settings → X-Trans V → Recipes
// and copy the name precisely. MY_RECIPES is an empty future-use reserve.
// =============================================================


// ─── YOUR CAMERAS ────────────────────────────────────────────
// Set system to "fuji" or "om" for the Gear tabs, including fixed-lens bodies.
const MY_CAMERAS = [
  {
    name: "Fujifilm X-M5",
    system: "fuji",
    subtitle: "Compact / content creator",
    icon: "📷",
    image: "images/gear/x-m5.jpg",
    specs: [
      ["Model",      "X-M5"],
      ["Sensor",     "26.1MP X-Trans CMOS 4"],
      ["Processor",  "X-Processor 5"],
      ["Mount",      "Fujifilm X"],
      ["IBIS",       "None"],
      ["EVF",        "None"],
      ["Released",   "November 2024"],
    ],
    notes: "Compact, lightweight vlog-friendly body. Great for everyday carry and travel — pairs beautifully with the pancake primes."
  },
  {
    name: "Fujifilm X-E5",
    system: "fuji",
    subtitle: "High-resolution rangefinder-style primary body",
    icon: "📷",
    image: "images/gear/x-e5.jpg",
    image_credit: "Product photo: Fujifilm",
    specs: [
      ["Model",      "X-E5"],
      ["Sensor",     "40.2MP X-Trans CMOS 5 HR"],
      ["Processor",  "X-Processor 5"],
      ["Mount",      "Fujifilm X"],
      ["IBIS",       "Up to 7.0 stops (center), 6.0 stops (periphery)"],
      ["EVF",        "Built-in, 2.36M-dot"],
      ["Film Sim Dial", "Yes — FS1–FS3 recipe memories"],
      ["Released",   "August 2025"],
    ],
    notes: "Replaces my X-T50. A compact rangefinder-style body with 40MP crop headroom, IBIS, and a film-simulation dial. My four C-bank looks and three FS recipes are listed in My Setup."
  },
  {
    name: "Fujifilm X70",
    system: "fuji",
    subtitle: "Fixed-lens wide-angle pocket camera · 28mm equiv.",
    icon: "📷",
    image: "images/gear/x70.jpg",
    image_credit: "Product photo: Fujifilm",
    specs: [
      ["Model",      "X70"],
      ["Sensor",     "16.3MP X-Trans CMOS II"],
      ["Processor",  "EXR Processor II"],
      ["Lens",       "Fixed 18.5mm f/2.8 (28mm equiv.)"],
      ["IBIS",       "None"],
      ["EVF",        "None"],
      ["Screen",     "Tilting touchscreen"],
      ["Released",   "February 2016"],
    ],
    notes: "A pocketable fixed-lens alternative for wide-angle everyday and street photography. It uses X-Trans II recipes, not the X-E5’s X-Trans V settings, and does not take interchangeable X-mount lenses."
  },
  {
    name: "Olympus PEN-F",
    system: "om",
    subtitle: "Retro-styled M43 body",
    icon: "📷",
    image: "images/gear/pen-f.jpg",
    image_credit: "Photo: 之乎 (Search255) / CC BY-SA 4.0, Wikimedia Commons",
    specs: [
      ["Model",      "PEN-F"],
      ["Sensor",     "20.3MP Live MOS"],
      ["Processor",  "TruePic VII"],
      ["Mount",      "Micro Four Thirds"],
      ["IBIS",       "5-axis"],
      ["EVF",        "Built-in, 2.36M-dot"],
      ["Released",   "January 2016"],
    ],
    notes: "Retro rangefinder-styled body with a dedicated front Color/Mono Creative dial — brings the same tactile recipe-dialing feel to the M43 side of the kit."
  },
  {
    name: "OM System OM-3",
    system: "om",
    subtitle: "Weather-sealed creative / computational M43 body",
    icon: "📷",
    image: "images/gear/om-3.jpg",
    image_credit: "Product photo: OM SYSTEM",
    specs: [
      ["Model",      "OM-3"],
      ["Sensor",     "20.4MP stacked BSI Live MOS"],
      ["Processor",  "TruePic X"],
      ["Mount",      "Micro Four Thirds"],
      ["IBIS",       "5-axis"],
      ["EVF",        "Built-in, 2.36M-dot"],
      ["Weather sealing", "IP53 (with a suitably sealed lens)"],
      ["Creative dial", "Color / Mono profiles, Art filters, Color Creator"],
      ["Custom modes", "C1–C5"],
      ["Released",   "February 2025"],
    ],
    notes: "Pairs with the existing M43 lenses. The Creative dial keeps color and monochrome looks tactile, while the CP button brings computational tools such as High Res Shot, Live ND, and Live GND within reach. Weather resistance depends on the lens too."
  },
];


// ─── YOUR LENSES ─────────────────────────────────────────────
const MY_LENSES = [
  {
    name: "XF 23mm f/2.8 R WR",
    subtitle: "Pancake wide prime · 35mm equiv.",
    icon: "🔭",
    image: "images/gear/xf23f28.jpg",
    mount: "X",
    specs: [
      ["Focal length",   "23mm (35mm equiv.)"],
      ["Max aperture",   "f/2.8"],
      ["Type",           "Prime — pancake"],
      ["Weather sealed", "Yes"],
      ["Filter thread",  "39mm"],
      ["Weight",         "90g"],
    ],
    notes: "Featherweight pancake that barely adds any size to either body. Great walk-around lens when you want to travel light."
  },
  {
    name: "XF 27mm f/2.8 R WR",
    subtitle: "Pancake standard prime · 41mm equiv.",
    icon: "🔭",
    image: "images/gear/xf27f28.jpg",
    mount: "X",
    specs: [
      ["Focal length",   "27mm (41mm equiv.)"],
      ["Max aperture",   "f/2.8"],
      ["Type",           "Prime — pancake"],
      ["Weather sealed", "Yes"],
      ["Filter thread",  "39mm"],
      ["Weight",         "84g"],
    ],
    notes: "The flattest lens in the kit — virtually disappears on the X-M5. A natural field-of-view close to how the eye sees."
  },
  {
    name: "XF 23mm f/2 R WR",
    subtitle: "Compact wide prime · 35mm equiv.",
    icon: "🔭",
    image: "images/gear/xf23f2.webp",
    mount: "X",
    specs: [
      ["Focal length",   "23mm (35mm equiv.)"],
      ["Max aperture",   "f/2"],
      ["Type",           "Prime"],
      ["Weather sealed", "Yes"],
      ["Filter thread",  "43mm"],
      ["Weight",         "180g"],
    ],
    notes: "One stop faster than the f/2.8 pancake with only a modest size increase. Good balance for low-light street work."
  },
  {
    name: "XF 35mm f/2 R WR",
    subtitle: "Compact standard prime · 53mm equiv.",
    icon: "🔭",
    image: "images/gear/xf35f2.webp",
    mount: "X",
    specs: [
      ["Focal length",   "35mm (53mm equiv.)"],
      ["Max aperture",   "f/2"],
      ["Type",           "Prime"],
      ["Weather sealed", "Yes"],
      ["Filter thread",  "43mm"],
      ["Weight",         "170g"],
    ],
    notes: "Versatile and sharp from wide open. Reaches a classic portrait field-of-view and handles casual street and food shots equally well."
  },
  {
    name: "XF 35mm f/1.4 R",
    subtitle: "Classic fast prime · 53mm equiv.",
    icon: "🔭",
    image: "images/gear/xf35f14.webp",
    mount: "X",
    specs: [
      ["Focal length",   "35mm (53mm equiv.)"],
      ["Max aperture",   "f/1.4"],
      ["Type",           "Prime"],
      ["Weather sealed", "No"],
      ["Filter thread",  "52mm"],
      ["Weight",         "187g"],
    ],
    notes: "The OG Fuji lens with that distinctive creamy rendering. Slower to focus but the character at f/1.4–f/2 is unmatched in the kit."
  },
  {
    name: "XF 50mm f/2 R WR",
    subtitle: "Compact portrait prime · 76mm equiv.",
    icon: "🔭",
    image: "images/gear/xf50f2.jpg",
    image_credit: "Product photo: Fujifilm",
    mount: "X",
    specs: [
      ["Focal length",   "50mm (76mm equiv.)"],
      ["Max aperture",   "f/2"],
      ["Type",           "Prime"],
      ["Weather sealed", "Yes"],
      ["Filter thread",  "46mm"],
      ["Weight",         "200g"],
    ],
    notes: "A small short-telephoto prime for portraits and details. Adds more subject separation and working distance than the 23mm and 35mm primes without a bulky lens."
  },
  {
    name: "XF 16-50mm f/2.8-4.8 R LM WR",
    subtitle: "Standard zoom · 24-76mm equiv.",
    icon: "🔭",
    image: "images/gear/xf16-50.jpg",
    mount: "X",
    specs: [
      ["Focal length",   "16-50mm (24-76mm equiv.)"],
      ["Max aperture",   "f/2.8-4.8"],
      ["Type",           "Zoom"],
      ["Weather sealed", "Yes"],
      ["Filter thread",  "58mm"],
      ["Weight",         "240g"],
    ],
    notes: "Kept from the X-T50 kit. Surprisingly capable — covers wide through short tele and is compact enough not to feel burdensome on the X-E5 or X-M5."
  },
  {
    name: "XF 18-55mm f/2.8-4 R LM OIS",
    subtitle: "Standard zoom with OIS · 27-84mm equiv.",
    icon: "🔭",
    image: "images/gear/xf18-55.webp",
    mount: "X",
    specs: [
      ["Focal length",   "18-55mm (27-84mm equiv.)"],
      ["Max aperture",   "f/2.8-4"],
      ["Type",           "Zoom"],
      ["Weather sealed", "No"],
      ["OIS",            "Yes (4-stop)"],
      ["Filter thread",  "58mm"],
      ["Weight",         "310g"],
    ],
    notes: "The tried-and-true X-mount kit zoom. Slightly longer reach than the 16-50, and the OIS helps on the X-M5 which lacks IBIS."
  },
  {
    name: "M.Zuiko Digital ED 12-45mm f/4.0 PRO",
    subtitle: "Compact weather-sealed standard zoom · 24-90mm equiv.",
    icon: "🔭",
    image: "images/gear/zuiko12-45f4.webp",
    image_credit: "Product photo: OM SYSTEM",
    mount: "M43",
    specs: [
      ["Focal length",   "12-45mm (24-90mm equiv.)"],
      ["Max aperture",   "f/4 (constant)"],
      ["Type",           "Zoom"],
      ["Weather sealed", "Dust / splash / freeze resistant"],
      ["OIS",            "None — uses body stabilization"],
      ["Filter thread",  "58mm"],
      ["Weight",         "254g"],
    ],
    notes: "Compact everyday PRO zoom for the OM-3, from wide landscapes to portraits and close-up details. A sealed lens complements the OM-3 body; the PEN-F itself remains unsealed."
  },
  {
    name: "Lumix G Vario 14-140mm f/3.5-5.6 II ASPH. POWER O.I.S.",
    subtitle: "All-in-one travel zoom · 28-280mm equiv.",
    icon: "🔭",
    // Add a local product photo here when one is available.
    mount: "M43",
    specs: [
      ["Focal length",   "14-140mm (28-280mm equiv.)"],
      ["Max aperture",   "f/3.5-5.6"],
      ["Type",           "Zoom — 10×"],
      ["Weather sealed", "Dust / splash resistant (II version)"],
      ["OIS",            "POWER O.I.S."],
      ["Filter thread",  "58mm"],
      ["Weight",         "265g"],
    ],
    notes: "A single-lens travel option with much more telephoto reach than the standard zooms. This is the II version (H-FSA14140). Panasonic Dual I.S. is not an OM/Olympus feature — choose and test lens OIS versus body stabilization rather than assuming synchronized operation."
  },
  {
    name: "M.Zuiko Digital ED 14-42mm f/3.5-5.6 EZ",
    subtitle: "Pancake kit zoom · 28-84mm equiv.",
    icon: "🔭",
    image: "images/gear/zuiko14-42.jpg",
    mount: "M43",
    specs: [
      ["Focal length",   "14-42mm (28-84mm equiv.)"],
      ["Max aperture",   "f/3.5-5.6"],
      ["Type",           "Zoom — power pancake"],
      ["Weather sealed", "No"],
      ["Filter thread",  "37mm"],
      ["Weight",         "93g"],
    ],
    notes: "Motorized power-zoom pancake — collapses flat against the PEN-F for a genuinely pocketable everyday kit."
  },
  {
    name: "Lumix G 20mm f/1.7 ASPH",
    subtitle: "Fast standard pancake · 40mm equiv.",
    icon: "🔭",
    image: "images/gear/lumix20f17.jpg",
    image_credit: "Photo: Ermell / CC BY-SA 4.0, Wikimedia Commons",
    mount: "M43",
    specs: [
      ["Focal length",   "20mm (40mm equiv.)"],
      ["Max aperture",   "f/1.7"],
      ["Type",           "Prime — pancake"],
      ["Weather sealed", "No"],
      ["Filter thread",  "46mm"],
      ["Weight",         "100g"],
    ],
    notes: "The original (not the II) — a bit slower to autofocus than newer designs, but the rendering is still a favorite for low-light and everyday shooting."
  },
  {
    name: "M.Zuiko Digital 17mm f/2.8",
    subtitle: "Wide pancake prime · 34mm equiv.",
    icon: "🔭",
    image: "images/gear/zuiko17f28.jpg",
    image_credit: "Photo: Melv_L / CC BY-SA 2.0, Wikimedia Commons",
    mount: "M43",
    specs: [
      ["Focal length",   "17mm (34mm equiv.)"],
      ["Max aperture",   "f/2.8"],
      ["Type",           "Prime — pancake"],
      ["Weather sealed", "No"],
      ["Filter thread",  "37mm"],
      ["Weight",         "71g"],
    ],
    notes: "Ultra-thin pancake prime, similar footprint to the XF 27mm on the Fuji side. Simple, fast to focus, easy to always have on the body."
  },
  {
    name: "M.Zuiko Digital 17mm f/1.8",
    subtitle: "Fast wide prime · 34mm equiv.",
    icon: "🔭",
    image: "images/gear/zuiko17f18-ii.jpg",
    image_credit: "Photo: Sam Trenholme / CC BY 4.0, Wikimedia Commons",
    mount: "M43",
    specs: [
      ["Focal length",   "17mm (34mm equiv.)"],
      ["Max aperture",   "f/1.8"],
      ["Type",           "Prime"],
      ["Weather sealed", "No"],
      ["Filter thread",  "46mm"],
      ["Weight",         "120g"],
    ],
    notes: "A full stop faster than the f/2.8 pancake with a metal focus-clutch barrel for manual-focus feel. The go-to fast wide prime on the M43 side."
  },
];


// ─── HISTORICAL X-T50 CUSTOM SLOTS C1–C7 ─────────────────────
// Retained as an archive for the authored scenario notes. Not an active camera
// setup: current X-E5 assignments live in MY_CUSTOM_SETUPS below.
// type "multi"  → one set of base settings shared across all film simulations.
//                 Rotate the film dial or change Film Sim in the menu to explore each look.
// type "single" → one recipe per slot; settings listed below.
const MY_CUSTOM_SLOTS = [
  {
    slot: "C1",
    camera: "Fujifilm X-T50",
    name: "X-T50 Film Dial — Universal Recipe",
    source_url: "https://fujixweekly.com/2024/05/16/fujifilm-x-t50-film-dial-settings-14-new-film-simulation-recipes-yes-14/",
    type: "multi",
    description: "One base configuration used across all 14 film simulations via the X-T50's physical Film Dial. Base settings are warm-leaning (Auto WB White Priority, Color +3) — designed so each simulation looks good without per-sim tweaking. Spinning the dial mid-shoot is instant and tactile, making it easy to experiment on the fly.",
    usage: "Best in natural and golden-hour light — the warm base (Auto WB White Priority, R+2/B−4, Color +3) pushes most sims into warm-balanced territory. Good for travel, outdoor events, people, and casual street where you want rich, flattering colour without thinking. Avoid in artificial or mixed indoor light where Auto WB can drift warm unpredictably.",
    pros: [
      "Physical dial makes switching simulations instant — no menu diving",
      "Warm color tuning (R+2/B−4) works well in natural light and golden hour",
      "Covers both color and B&W in a single saved slot",
      "Relatively forgiving — Auto WB adapts to mixed indoor/outdoor light",
    ],
    cons: [
      "X-T50 only — not usable on X-M5 (no film dial)",
      "Color +3 can clip saturation in vivid sims like Velvia — meter carefully",
      "Some sims (Sepia, Reduced Bleach) are rarely useful day-to-day",
      "Auto WB can shift noticeably between shots in changing light",
    ],
    base_settings: [
      ["Dynamic Range", "DR400"],
      ["Grain", "Weak, Small"],
      ["CCE", "Strong"],
      ["CCE Blue", "Weak"],
      ["White Balance", "Auto White Priority  R+2 / B−4"],
      ["Highlight", "−1.5"],
      ["Shadow", "−1"],
      ["Color", "+3"],
      ["Sharpness", "−1"],
      ["Clarity", "−2"],
      ["ISO Max", "6400"],
      ["Exposure", "0 to +1"],
    ],
    simulations: [
      { film_sim: "Provia/STD",          label: "Standard Film",           recipe_name: "Standard Film (X-T50 Film Dial)", character: "Bright, warm, slightly Fujichrome Provia 100F with a warming filter feel." },
      { film_sim: "Velvia/Vivid",         label: "Velvia Film",             recipe_name: "Velvia Film (X-T50 Film Dial)", character: "Vibrant reversal film rendering. Avoid for portraits." },
      { film_sim: "Astia/Soft",           label: "Astia Summer",            recipe_name: "Astia Summer (X-T50 Film Dial)", character: "High saturation with flat tonality — between Provia and Velvia." },
      { film_sim: "Classic Chrome",       label: "Kodak Film",              recipe_name: "Kodak Film (X-T50 Film Dial)", character: "Contrasty, muted Kodak palette. Versatile including portraits." },
      { film_sim: "Reala Ace",            label: "Fujicolor PRO 160C Warm", recipe_name: "Fujicolor PRO 160C Warm (X-T50 Film Dial)", character: "Warm professional color negative. Works in multiple situations." },
      { film_sim: "Classic Negative",     label: "Superia Negative",        recipe_name: "Superia Negative (X-T50 Film Dial)", character: "Lower saturation, higher contrast. Excels in low-contrast lighting." },
      { film_sim: "Nostalgic Neg.",       label: "Nostalgic Film",          recipe_name: "Nostalgic Film (X-T50 Film Dial)", character: "Warmest option. 1970s Kodak retro rendering." },
      { film_sim: "PRO Neg. Hi",          label: "PRO Negative Hi",         recipe_name: "Fujicolor PRO Film (X-T50 Film Dial)", character: "Balanced professional rendering, slightly more saturated than Reala Ace." },
      { film_sim: "PRO Neg. Std",         label: "PRO Negative Std",        recipe_name: "Fujicolor PRO 160S (X-T50 Film Dial)", character: "Lower saturation than Hi. Particularly strong for portraiture." },
      { film_sim: "Eterna/Cinema",        label: "Cinematic Film",          recipe_name: "Cinematic Film (X-T50 Film Dial)", character: "Lowest saturation, softest quality. Tames overly bright conditions." },
      { film_sim: "Eterna Bleach Bypass", label: "Reduced Bleach",          recipe_name: "Reduced Bleach (X-T50 Film Dial)", character: "Highest contrast, minimal color. Unique cinematic appearance." },
      { film_sim: "Acros",               label: "Neopan Negative",         recipe_name: "Neopan Negative (X-T50 Film Dial)", character: "Low-contrast monochrome. Best in high-contrast scenes." },
      { film_sim: "Monochrome",           label: "Monochrome",              recipe_name: "Monochrome Film (X-T50 Film Dial)", character: "Standard grayscale. Best with high-contrast subjects." },
      { film_sim: "Sepia",               label: "Sepia Print",             recipe_name: "Sepia Print (X-T50 Film Dial)", character: "Warm brown tone. Rarely used but available." },
    ],
  },
  {
    slot: "C2",
    camera: "both",
    name: "Universal Negative 14",
    source_url: "https://fujixweekly.com/2025/03/28/universal-negative-14-fujifilm-x100vi-x-trans-v-film-simulation-recipes-yes-14/",
    type: "multi",
    description: "14 distinct looks sharing one set of base settings — dial-style exploration without saving 14 separate recipes. Settings are tuned for a negative-film character: pulled contrast, restrained color, DR400 highlight protection and softer Shadow −2 rendering. Rotate through simulations to find the right mood; the base settings hold across all of them.",
    usage: "Versatile across lighting conditions — the muted, neutral-to-cool base (Color −2, 4000K) keeps most sims flat and analogue-pulled rather than vivid. Reach for it in overcast, indoor natural light, golden hour, or mixed light where a neutral character works in your favour. Not the first choice for punchy sunny scenes or portraits where warm skin tones matter.",
    pros: [
      "Single recipe to remember — only the Film Sim changes",
      "Covers the entire tonal spectrum from punchy color to gritty B&W",
      "DR400 + Shadow −2 gives excellent dynamic range for backlit or tricky light",
      "Great for learning what each simulation actually does side-by-side",
    ],
    cons: [
      "14 options is a lot to keep in mind — takes time to internalize which to reach for",
      "Eterna and Sepia sims have narrow situational use and are easy to forget",
      "Color −2 means saturated subjects may look a bit muted — may want +⅔ EV more",
      "Not optimized for portraits (cooler WB and reduced color can flatten skin tones)",
    ],
    base_settings: [
      ["Dynamic Range", "DR400"],
      ["Grain", "Strong, Small"],
      ["CCE", "Strong"],
      ["CCE Blue", "Strong"],
      ["White Balance", "4000K  R0 / B−5"],
      ["Highlight", "0"],
      ["Shadow", "−2"],
      ["Color", "−2"],
      ["Sharpness", "−2"],
      ["ISO Max", "6400"],
      ["Exposure", "−⅓ to +⅔"],
    ],
    simulations: [
      { film_sim: "Provia/STD",          label: "Universal Provia",        recipe_name: "Universal Provia", character: "Balanced, true-to-life with a slight analog vibe. Versatile in daylight." },
      { film_sim: "Velvia/Vivid",         label: "Velvia 100F",             recipe_name: "Velvia 100F", character: "Vibrant without being garish. Best for colorful scenes in sunny or golden light." },
      { film_sim: "Astia/Soft",           label: "Indoor Astia",            recipe_name: "Indoor Astia", character: "Soft tones, favorite for indoor natural light. Works across varied lighting." },
      { film_sim: "Classic Chrome",       label: "Elite Chrome",            recipe_name: "Elite Chrome", character: "Kodak slide film feel. Best in direct sunny daylight." },
      { film_sim: "Reala Ace",            label: "Retro Negative",          recipe_name: "Retro Negative", character: "Evokes 1980s–90s color negative. Excellent at golden hour and blue hour." },
      { film_sim: "PRO Neg. Hi",          label: "Fuji Negative",           recipe_name: "Fuji Negative", character: "General Fujicolor negative character. Performs well in overcast conditions." },
      { film_sim: "PRO Neg. Std",         label: "Pulled Negative",         recipe_name: "Pulled Negative", character: "Low-contrast, mimics film pull processing. Ideal for artificial light." },
      { film_sim: "Classic Negative",     label: "Fujicolor Superia 200",   recipe_name: "Fujicolor Superia 200", character: "Author's favorite. Indoor natural and artificial light. Versatile workhorse." },
      { film_sim: "Nostalgic Neg.",       label: "Americana Film",          recipe_name: "Americana Film", character: "Warmest option. Modeled after American New Color photography from the 1970s." },
      { film_sim: "Eterna/Cinema",        label: "Eterna Film",             recipe_name: "Eterna Film", character: "Soft, cinematic. Tames high-contrast scenes. Limited but effective use cases." },
      { film_sim: "Eterna Bleach Bypass", label: "Chrome City",             recipe_name: "Chrome City", character: "High contrast, low saturation. Reminiscent of LomoChrome Metropolis film." },
      { film_sim: "Acros",               label: "Acros Negative",          recipe_name: "Acros Negative", character: "Low-contrast B&W. Thrives in high-contrast scenes." },
      { film_sim: "Monochrome",           label: "B&W Negative",            recipe_name: "B&W Negative", character: "Harsher tonality than Acros. Benefits from filter adjustments." },
      { film_sim: "Sepia",               label: "B&W Sepia",               recipe_name: "B&W Sepia", character: "Reddish-brown toning for stylistic or archival aesthetics." },
    ],
  },
  {
    slot: "C3",
    camera: "both",
    name: "Reggie's Portra",
    source_url: "https://fujixweekly.com/2022/06/11/fujifilm-x-trans-iv-film-simulation-recipe-reggies-portra/",
    type: "single",
    recipe_name: "Reggie's Portra",
    description: "Emulates Kodak Portra 400 processed at Richard Photo Lab — not a clinical Portra clone, but a warm and slightly saturated take on what premium C-41 looks like with a skilled developing lab. Classic Chrome + CCE Strong lifts midtones and adds depth without going full slide-film punchy. Auto WB keeps it usable anywhere.",
    usage: "Everyday carry. Portraits, street, travel, casual events. Auto WB keeps it consistent across mixed lighting.",
    pros: [
      "Auto WB means you can leave it on all day without thinking",
      "Flattering for portraits — warm tones and −1 shadow lift skin tones nicely",
      "Soft sharpness (−2) hides harsh edges and makes files feel more filmic",
      "Classic Chrome gives a slight muted quality without losing saturation",
    ],
    cons: [
      "Not a faithful Portra clone — more like a 'Portra-inspired' interpretation",
      "Color +2 can push already-saturated subjects (sunsets, flowers) a bit far",
      "Auto WB can vary between scenes; check consistency across a series of portraits",
      "DR Auto may underexpose highlights in tricky high-contrast scenes; consider DR200",
    ],
    settings: [
      ["Film Sim",       "Classic Chrome"],
      ["Dynamic Range",  "DR Auto"],
      ["Grain",          "Weak, Small"],
      ["CCE",            "Strong"],
      ["CCE Blue",       "Weak"],
      ["White Balance",  "Auto  R+2 / B−4"],
      ["Highlight",      "−1"],
      ["Shadow",         "−1"],
      ["Color",          "+2"],
      ["Sharpness",      "−2"],
      ["ISO Max",        "6400"],
    ],
  },
  {
    slot: "C4",
    camera: "both",
    name: "Kodachrome 64",
    recipe_name: "Kodachrome 64",
    source_url: "https://fujixweekly.com/2022/11/28/kodachrome-64-fujifilm-x-t5-x-trans-v-film-simulation-recipe/",
    type: "single",
    description: "Mimics the third era of Kodachrome (1974–2009) — that specific ISO 64 emulsion with its warm skin tones, cyan-shifted skies, and moderately punchy contrast. Clarity +3 and Sharpness +1 give it the crisp, defined quality that made Kodachrome a standard for photojournalism and National Geographic. Strictly a daylight recipe.",
    usage: "Sunny outdoor only. Landscapes, gardens, desert, city architecture, travel. Use Daylight WB — avoid indoors.",
    pros: [
      "Iconic cyan-blue sky rendering — looks instantly like classic Kodachrome slides",
      "Clarity +3 + Sharpness +1 gives excellent micro-contrast and edge definition",
      "DR200 handles midday contrast well without blown highlights",
      "Daylight WB means consistent color across all sunny shots",
    ],
    cons: [
      "Strictly sunny daylight only — falls apart quickly in overcast, shade, or indoors",
      "Warm skin tones from the WB shift can look ruddy on some complexions",
      "Sharpness +1 makes noise more visible at higher ISO — keep it at base ISO",
      "Low-ISO nature means less latitude in exposure; nail it in-camera",
    ],
    settings: [
      ["Film Sim",       "Classic Chrome"],
      ["Dynamic Range",  "DR200"],
      ["Grain",          "Weak, Small"],
      ["CCE",            "Strong"],
      ["CCE Blue",       "Off"],
      ["White Balance",  "Daylight  R+2 / B−5"],
      ["Highlight",      "0"],
      ["Shadow",         "+0.5"],
      ["Color",          "+2"],
      ["Sharpness",      "+1"],
      ["Clarity",        "+3"],
      ["ISO Max",        "6400"],
      ["Exposure",       "0 to +⅔"],
    ],
  },
  {
    slot: "C5",
    camera: "both",
    name: "Kodak Gold 200",
    recipe_name: "Kodak Gold 200",
    source_url: "https://fujixweekly.com/2023/10/24/kodak-gold-200-fujifilm-x-t5-x-trans-v-film-simulation-recipe/",
    type: "single",
    description: "Emulates Kodak Gold 200 (introduced 1986) — that consumer-tier color negative with its characteristic warm, slightly yellow-shifted look and dense shadows. R+4/B−5 is an extreme WB push that makes sunlit scenes glow; the strong grain and defined shadows give it the slightly rough, memory-photo quality that defines Gold 200's character.",
    usage: "Sunny daylight — beach, travel, nature, outdoor events. Lean into the warmth; expose a stop above camera meter.",
    pros: [
      "Authentic Kodak Gold warmth — sunlit scenes have a rich, nostalgic glow",
      "Strong, Small grain adds texture that feels genuinely filmic",
      "Shadow +0.5 gently deepens dark tones; DR400 protects highlights rather than lifting shadows",
      "Works beautifully on film-centric subjects: people at the beach, summer events",
    ],
    cons: [
      "Extreme WB shift (R+4/B−5) makes indoor or artificial-light shots very yellow",
      "Color +3 + Highlight −1.5 means oversaturated subjects (red flowers, neon signs) may clip",
      "Not for portraits where accurate skin tone matters",
      "Requires EV +⅔ to +1 — easy to underexpose if you forget to dial it in",
    ],
    settings: [
      ["Film Sim",       "Classic Chrome"],
      ["Dynamic Range",  "DR400"],
      ["Grain",          "Strong, Small"],
      ["CCE",            "Weak"],
      ["CCE Blue",       "Off"],
      ["White Balance",  "Daylight  R+4 / B−5"],
      ["Highlight",      "−1.5"],
      ["Shadow",         "+0.5"],
      ["Color",          "+3"],
      ["Sharpness",      "−2"],
      ["Clarity",        "−2"],
      ["ISO Max",        "6400"],
      ["Exposure",       "+⅔ to +1"],
    ],
  },
  {
    slot: "C6",
    camera: "both",
    name: "Pacific Blues",
    recipe_name: "Pacific Blues",
    source_url: "https://fujixweekly.com/2022/12/06/pacific-blues-fujifilm-x-t5-x-trans-v-film-simulation-recipe/",
    type: "single",
    description: "Inspired by Lucy Laucht's Spirit of Summer series — warm and ethereal, with stronger shadow contrast (Shadow +3) and soft clarity that make the image feel like memory rather than documentation. Classic Negative + CCE Strong gives depth without harshness. Despite the dreamy look it's unusually versatile: Laucht's original samples span fog, desert, interiors, and portraits.",
    usage: "Golden hour, beach, garden, dreamy portraits, overcast or foggy days. Try it in more situations than you'd expect — it adapts.",
    pros: [
      "Shadow +3 adds depth while Clarity −3 softens micro-contrast — a deliberately textured combination",
      "Surprisingly versatile — handles soft light, overcast, and even night portraits well",
      "Large grain adds tactile film texture without looking gritty",
      "Classic Negative has the most filmic tonal roll-off of all Fuji sims",
    ],
    cons: [
      "Shadow +3 deepens dark tones; check important shadow detail in high-contrast light",
      "Large grain can look excessive at high ISO; best at ISO 400 or below",
      "Color +4 may oversaturate vivid subjects (tropical flowers, neon lights)",
      "5800K WB shift can cast warm on skin in mixed/cool indoor lighting",
    ],
    settings: [
      ["Film Sim",       "Classic Negative"],
      ["Dynamic Range",  "DR400"],
      ["Grain",          "Strong, Large"],
      ["CCE",            "Strong"],
      ["CCE Blue",       "Weak"],
      ["White Balance",  "5800K  R+1 / B−3"],
      ["Highlight",      "−2"],
      ["Shadow",         "+3"],
      ["Color",          "+4"],
      ["Sharpness",      "−2"],
      ["Clarity",        "−3"],
      ["ISO Max",        "6400"],
      ["Exposure",       "+⅔ to +1"],
    ],
  },
  {
    slot: "C7",
    camera: "both",
    name: "Kodak Tri-X 400",
    source_url: "https://fujixweekly.com/2020/06/18/fujifilm-x100v-film-simulation-recipe-kodak-tri-x-400/",
    type: "single",
    recipe_name: "Kodak Tri-X 400",
    description: "Emulates Kodak Tri-X 400 — the definitive high-grain documentary B&W film. The extreme WB shift (R+9/B−9) manipulates tonal rendering so that the Acros simulation responds more like Tri-X's warm-tonality silver halide base. Clarity +4 and Shadow +3 together give bold shadow separation with crisp micro-contrast. ISO is intentionally high to generate grain as the creative element, not something to suppress.",
    usage: "Street, documentary, journalism, gritty urban. Shoot at ISO 1600–6400. Let the grain breathe — this is not a clean B&W recipe.",
    pros: [
      "Authentic Tri-X grain texture — looks genuinely like scanned film at ISO 3200",
      "Clarity +4 + Shadow +3 gives excellent tonal separation in flat or low-light scenes",
      "Acros simulation has the best B&W tonal rendering in the Fuji lineup",
      "The extreme WB shift is part of the published recipe; retain it when comparing tonal renderings",
    ],
    cons: [
      "Extreme R+9/B−9 WB shift looks wrong in color preview mode — disorienting until you commit to JPEG/film",
      "Grain Effect is active at low ISO too; higher ISO adds noise and changes the intended texture",
      "Grain can mask fine detail, but good focus and sound lens technique still matter",
      "Acros Standard filter chosen; other filters (Y/R/G) would change sky/skin tones — worth experimenting later",
    ],
    settings: [
      ["Film Sim",       "Acros (Standard — no filter)"],
      ["Dynamic Range",  "DR200"],
      ["Grain",          "Strong, Large"],
      ["CCE",            "Strong"],
      ["CCE Blue",       "Off"],
      ["White Balance",  "Daylight  R+9 / B−9"],
      ["Highlight",      "0"],
      ["Shadow",         "+3"],
      ["Sharpness",      "+1"],
      ["Clarity",        "+4"],
      ["ISO",            "1600–12800"],
      ["Exposure",       "+⅓ to +1"],
    ],
    filter_variants: [
      {
        filter: "Standard",
        active: true,
        summary: "Neutral, balanced tonality. No color adjustment applied.",
        best_for: "Any subject. A reliable baseline for indoor, outdoor, and mixed light.",
      },
      {
        filter: "+Y  Yellow",
        active: false,
        summary: "Slightly darkens blue sky, gentle contrast boost.",
        best_for: "Everyday urban and street photography. Natural-looking with a mild punch.",
      },
      {
        filter: "+R  Red",
        active: false,
        summary: "Dramatically darkens sky, water, and blue tones. Strong graphic contrast. Lightens warm/skin tones.",
        best_for: "Dramatic skies, architectural photography, bold clouds.",
      },
      {
        filter: "+G  Green",
        active: false,
        summary: "Lightens foliage and skin tones, slightly darkens sky and red tones.",
        best_for: "Outdoor portraits and nature photography with lots of greenery.",
      },
    ],
  },
];

// ─── My Custom Setup (camera-aware) ───
// "fuji-slots" cameras render MY_CUSTOM_SLOTS with the shared Fuji visual standard.
// "fuji-recipes" cameras list confirmed C-bank and FS recipe assignments (X-E5).
// Recipe settings come from recipes-v.js, not duplicated personal settings tables.
// "om-dial" cameras render shooting modes + creative color/mono profiles via buildOmVisual().
// "fuji-recipes" also covers X-M5 (recipe_family "IV") and X70 ("II").
// "empty" cameras show a placeholder until the user fills in real data.
const MY_CUSTOM_SETUPS = {
  "Fujifilm X-E5": {
    type: "fuji-recipes",
    intro: "My X-E5 recipe assignments: four color looks in C1–C4, plus two everyday color recipes and a monochrome option on FS1–FS3. Only C1–C4 are documented here.",
    control_note: "C-bank recall does not move the physical shutter dial, aperture ring/dial or S/C/M focus selector. The film-simulation dial’s C position is not itself a numbered C bank. ISO and exposure compensation below are recipe guidance, not a record of my saved exposure settings.",
    instructions: [
      "Use the film-simulation dial’s C position for the C-bank looks, then recall C1–C4 through SELECT CUSTOM SETTING. Their image-quality reference settings are shown below; save deliberate edits through EDIT/SAVE CUSTOM SETTING and verify them in EDIT/CHECK.",
      "Under FILM SIMULATION DIAL SETTING, assign FS1 = Classic Chrome, FS2 = Classic Negative, and FS3 = ACROS (standard/no filter). Enable FS RECIPE for each position and register the full image-quality settings, not just the simulation name.",
      "Keep D Range Priority Off so the recipes’ DR and tone settings remain available. Use JPEG rather than HEIF if you want the published Clarity settings. High ISO NR -4 is published recipe guidance, not confirmation of an additional saved personal setting.",
      "Check the C banks and FS positions after saving: C banks can include film-simulation-dial settings, so do not assume all C/FS combinations are independent. AUTO UPDATE CUSTOM SETTING = DISABLE is an optional way to prevent accidental changes; use SAVE THE CHANGES for intentional edits.",
      "Choose exposure and focus for the subject. On the X-E5, DR200 requires at least ISO 250 and DR400 at least ISO 500. Nonzero Clarity can add a processing pause. Recipe ISO ceilings and compensation are starting points, not automatic FS recalls.",
    ],
    sources: [
      ["X-E5: FS dial and FS RECIPE", "https://fujifilm-dsc.com/en/manual/x-e5/about_this_camera/parts/#fs_dial"],
      ["X-E5: custom banks / image quality", "https://fujifilm-dsc.com/en/manual/x-e5/menu_shooting/image_quality_setting/"],
      ["X-E5: Auto ISO", "https://fujifilm-dsc.com/en/manual/x-e5/taking_photo/iso/"],
    ],
    // C1–C4 follow the order supplied by the author. Exact dataset names are
    // used for references; display_name preserves the author's shorthand.
    recipeSlots: [
      { id: "C1", recipe_name: "Kodak Portra 400 v2", role: "Warm daylight / golden hour / color-negative look" },
      { id: "C2", recipe_name: "Kodachrome 64", role: "Classic slide-film color / sunny travel scenes" },
      { id: "C3", recipe_name: "Kodak Gold 200", role: "Warm nostalgic color / sunny daylight" },
      { id: "C4", recipe_name: "Pacific Blues", display_name: "Pacific Blue", role: "Moody coastal color / outdoor scenes" },
    ],
    filmSlots: [
      {
        id: "FS1", recipe_name: "Reggie's Portra", role: "Everyday color / people / adaptable Auto WB",
        exposure_guidance: "Judge each exposure individually; Reggie does not prescribe a fixed compensation.",
        notes: ["Keep Color Chrome FX Blue Weak for the original recipe. Off is an optional X-Trans V matching tweak, not a confirmed personal change."],
        extra_source_url: "https://fujixweekly.com/2025/12/03/reggies-portra-in-x-trans-v-cameras/",
      },
      {
        id: "FS2", recipe_name: "Reggies Superia", display_name: "Reggie's Superia", role: "Everyday Fujicolor / moodier, grainier color / Auto WB",
        notes: ["Classic Negative, Auto WB and Clarity 0 make this a responsive everyday alternative to FS1, with moodier color and more pronounced grain."],
      },
      {
        id: "FS3", recipe_name: "Kodak Tri-X 400", display_name: "Tri-X-400", role: "Gritty monochrome / street / documentary",
        iso_guidance: "DR200 needs at least ISO 250. For the intended Tri-X texture, try ISO 1600–3200 for cleaner grain or 6400–12800 for rougher grain; FS3 does not raise ISO automatically.",
        notes: ["ACROS standard/no filter matches the dataset. Yellow/red/green filtration is a deliberate variation, not an assumed saved setting. Clarity +4 can slow response."],
      },
    ],
  },
  "Olympus PEN-F": {
    type: "om-dial",
    modes: [
      {
        slot: "C1", name: "Street",
        purpose: ["General walkaround", "Street photography", "Discreet shooting", "Everyday scenes"],
        settings: [["Exposure mode","M + Auto ISO"], ["Shutter speed","1/250"], ["Aperture","f/4"],
                   ["Auto ISO ceiling","ISO 3200"], ["AF mode","S-AF"], ["AF area","Small / Single"],
                   ["Face/Eye Priority","Off"], ["Drive mode","Single"], ["Shutter","Silent"],
                   ["Stabilization","S-IS AUTO"], ["Metering","ESP"]],
        why: ["1/250 is fast enough for normal pedestrian movement.", "f/4 gives useful depth of field.",
              "Small AF lets you choose the subject instead of having face detection grab random people.",
              "Silent shutter makes this the default discreet walkaround mode."],
        shortcut: "C1 = normal life moving slowly",
      },
      {
        slot: "C2", name: "Action",
        purpose: ["Cyclists", "Kids", "Dogs", "Running people", "Events", "General movement"],
        settings: [["Exposure mode","M + Auto ISO"], ["Shutter speed","1/1000"], ["Aperture","f/2.8–f/4"],
                   ["Auto ISO ceiling","ISO 6400"], ["AF mode","C-AF"], ["AF area","Group"],
                   ["Face/Eye Priority","Off"], ["Drive mode","Sequential L"], ["Shutter","Mechanical"],
                   ["Stabilization","S-IS AUTO"], ["Metering","ESP"]],
        why: ["1/1000 freezes most casual action.", "C-AF tracks moving subjects.",
              "Sequential L is preferable to Sequential H when you want AF to continue updating between frames."],
        shortcut: "C2 = things moving quickly",
      },
      {
        slot: "C3", name: "People",
        purpose: ["Portraits", "Friends and family", "Environmental portraits", "People encountered while walking around"],
        settings: [["Exposure mode","A"], ["Aperture","f/1.8–f/2.8"], ["Auto ISO ceiling","ISO 3200"],
                   ["AF mode","S-AF"], ["AF area","All Targets"], ["Face/Eye Priority","On"],
                   ["Eye priority","Nearest eye"], ["Drive mode","Single"], ["Shutter","Mechanical"],
                   ["Stabilization","S-IS AUTO"], ["Metering","ESP"]],
        why: ["Aperture priority makes depth of field the primary decision.",
              "Face/Eye AF lets the camera handle focus placement.",
              "All Targets gives face detection the whole frame to work with."],
        shortcut: "C3 = the human face matters",
      },
      {
        slot: "C4", name: "Night / Low Light",
        purpose: ["Evening streets", "Cafés", "Restaurants", "Museums", "Interiors", "Night walkaround", "Low-light events"],
        settings: [["Exposure mode","M + Auto ISO"], ["Shutter speed","1/125"], ["Aperture","Wide open, typically f/1.8–f/2.8"],
                   ["Auto ISO ceiling","ISO 6400"], ["AF mode","S-AF"], ["AF area","Small / Single"],
                   ["Face/Eye Priority","On"], ["Drive mode","Single"], ["Shutter","Mechanical"],
                   ["Stabilization","S-IS AUTO"], ["Metering","ESP"]],
        why: ["For people: stay around 1/125–1/250.", "For static subjects: lower to 1/60, 1/30, or slower when stabilization allows.",
              "Let Auto ISO absorb most lighting changes."],
        shortcut: "C4 = the light has disappeared",
      },
    ],
    colorProfiles: [
      {
        id: "COLOR 1", name: "Soft Negative", role: "Portra-ish / warm negative / everyday color",
        best_for: ["People", "Travel", "Everyday photography", "Soft daylight", "Skin tones"],
        recipe_type: "COLOR",
        color_wheel: { yellow:-1, orange:1, orangeRed:1, red:0, magenta:-1, violet:-1, blue:-1, blueCyan:-1, cyan:-2, greenCyan:-2, green:-2, yellowGreen:-2 },
        shadows: -1, midtones: 2, highlights: -1, contrast: -1, sharpness: -1,
        white_balance: "Auto", wb_amber_offset: null, wb_green_offset: null,
        character: ["Warm colors remain alive.", "Greens and blues are restrained.", "Contrast is slightly softer.",
                    "Intended as a Portra-like role rather than an exact Portra reproduction."],
        good_combos: ["C3 People + COLOR 1", "C1 Street + COLOR 1 for warmer everyday scenes"],
        shortcut: "COLOR 1 = Soft",
      },
      {
        id: "COLOR 2", name: "Reportage", role: "Classic-Chrome-ish / documentary / muted street color",
        best_for: ["Street", "Architecture", "Trains", "Cafés", "Rainy weather", "Urban scenes", "Documentary photography"],
        recipe_type: "COLOR",
        color_wheel: { yellow:-2, orange:0, orangeRed:0, red:-2, magenta:-2, violet:-2, blue:-2, blueCyan:-2, cyan:-3, greenCyan:-3, green:-3, yellowGreen:-3 },
        shadows: 4, midtones: 0, highlights: -1, contrast: 1, sharpness: -1,
        white_balance: "Auto", wb_amber_offset: null, wb_green_offset: null,
        character: ["Most colors are desaturated.", "Reds and oranges retain more presence.",
                    "Stronger shadow character.", "Designed as a documentary / reportage look."],
        good_combos: ["C1 Street + COLOR 2", "C4 Night + COLOR 2"],
        shortcut: "COLOR 2 = Muted",
      },
      {
        id: "COLOR 3", name: "Punchy Slide", role: "Vivid slide-film style / colorful daylight",
        best_for: ["Summer", "Blue skies", "Flowers", "Seaside", "Colorful buildings", "Travel", "Strong sunlight", "Landscapes"],
        recipe_type: "COLOR",
        color_wheel: { yellow:1, orange:3, orangeRed:5, red:5, magenta:5, violet:5, blue:4, blueCyan:4, cyan:4, greenCyan:2, green:1, yellowGreen:0 },
        shadows: -4, midtones: 0, highlights: 4, contrast: 0, sharpness: -1,
        white_balance: "Auto", wb_amber_offset: null, wb_green_offset: null,
        character: ["Strong color separation.", "Punchy reds, blues and magentas.",
                    "Bright, energetic daylight rendering.", "Think slide film rather than negative film.",
                    "If it feels too intense: reduce the +5 values to roughly +3 before changing the rest of the recipe."],
        good_combos: ["C1 Street + COLOR 3 on sunny days", "C3 People + COLOR 3 for colorful environmental portraits"],
        shortcut: "COLOR 3 = Punch",
      },
    ],
    monoProfiles: [
      {
        id: "MONO 1", name: "Clean", role: "Neutral / clean / fine monochrome",
        best_for: ["Portraits", "Quiet scenes", "Architecture", "Timeless everyday photography", "Situations where grain would be distracting"],
        recipe_type: "MONO",
        monochrome_profile: "None", monochrome_color: null, monochrome_color_strength: 0,
        film_grain: "Off/Low", monochrome_vignetting: null,
        shadows: 0, midtones: 0, highlights: 0, contrast: 0, sharpness: 0,
        character: ["Clean tonal rendering.", "Minimal stylistic intervention.", "Useful as the neutral B&W baseline."],
        good_combos: ["C3 People + MONO 1", "C1 Street + MONO 1 for quieter B&W"],
        shortcut: "MONO 1 = Clean",
      },
      {
        id: "MONO 2", name: "Tri-X Street", role: "Classic B&W film / reportage / street",
        best_for: ["Street", "People", "Night", "Documentary work", "Gritty urban scenes"],
        recipe_type: "MONO",
        monochrome_profile: "Factory Mono 2", monochrome_color: "Yellow", monochrome_color_strength: 1,
        film_grain: "Medium", monochrome_vignetting: "Dark 1",
        shadows: 0, midtones: 0, highlights: 0, contrast: 0, sharpness: 0,
        character: ["Classic black-and-white film feel.", "Medium grain adds texture without overwhelming the image.",
                    "Yellow filtration gives gentle separation and remains usable with people.",
                    "Contrast and Highlight/Shadow kept at factory initially."],
        good_combos: ["C1 Street + MONO 2", "C4 Night + MONO 2", "C3 People + MONO 2 for grittier portraits"],
        shortcut: "MONO 2 = Film",
      },
      {
        id: "MONO 3", name: "Drama", role: "Dramatic / infrared-inspired / graphic B&W",
        best_for: ["Buildings", "Clouds", "Strong skies", "Hard sunlight", "Graphic compositions", "Deep shadows", "Architectural scenes"],
        recipe_type: "MONO",
        monochrome_profile: "Mono 3", monochrome_color: "Red", monochrome_color_strength: 2,
        film_grain: "Low", monochrome_vignetting: "Dark 1",
        shadows: 0, midtones: 0, highlights: 0, contrast: 1, sharpness: 0,
        character: ["Darker blue skies.", "Stronger cloud separation.", "More graphic contrast.",
                    "Designed to be deliberately dramatic rather than general purpose."],
        good_combos: ["C1 Street + MONO 3 for architecture", "C4 Night + MONO 3 for graphic night scenes"],
        shortcut: "MONO 3 = Drama",
      },
    ],
  },
  "OM System OM-3": {
    type: "om-dial",
    intro: "Suggested starter setup — not a record of settings already saved on the camera. Five photo C modes separate shooting situations; four COLOR and four MONO profiles separate visual styles. Start with Auto WB, A0/G0, Keep Warm Color Off, and RAW+JPEG. Test each combination before relying on it at an event.",
    instructions: [
      "Set the photo/movie dial to photo, then configure a mode in P/A/S/M. Save via MENU → photo tab → 1. Basic Settings/Image Quality → Custom Mode → C1–C5 → Assign → Set. Assign overwrites that slot.",
      "Name each slot under Custom Mode Name. Keep Save Settings at Reset for a repeatable baseline; Hold retains changes made while shooting in that C mode.",
      "For the looks below, select COLOR or MONO on the Creative dial and select the numbered profile. Reset that profile first (hold OK on the profile screen), then enter the listed adjustments. These are suggested custom looks, not factory preset values or exact film emulations.",
      "After saving, switch away and recall every C mode. Check exposure, AF, drive, WB and the selected Creative profile. Do not assume a C mode excludes picture/profile settings; verify the dial/profile combination on the camera.",
    ],
    source_url: "https://my.omsystem.com/consumer/manuals/cameras/OM-3_MANUAL_EN.pdf",
    source_label: "OM-3 manual — custom modes pp. 78–84; Creative profiles pp. 220–229",
    modes: [
      {
        slot: "C1", name: "Street / Everyday",
        purpose: ["Walkaround", "Street", "Travel", "People in their environment"],
        settings: [["Exposure mode","M + Auto ISO"], ["Shutter speed","1/250"], ["Aperture","f/4"],
                   ["Auto ISO ceiling","ISO 6400"], ["AF mode","S-AF"], ["AF target","Small"],
                   ["Subject Detection","Off"], ["Drive / shutter","Single / Mechanical"],
                   ["Stabilization","S-IS AUTO"], ["Metering","ESP"]],
        why: ["1/250 is a useful starting point for walking people; raise it for faster movement.",
              "Use mechanical shutter under artificial light to reduce electronic-shutter banding risk; switch to silent when discretion matters."],
        shortcut: "C1 = everyday movement · try COLOR 2",
      },
      {
        slot: "C2", name: "Action",
        purpose: ["Kids", "Dogs", "Cyclists", "Casual sports"],
        settings: [["Exposure mode","M + Auto ISO"], ["Shutter speed","1/1000"], ["Aperture","Widest useful aperture"],
                   ["Auto ISO ceiling","ISO 12800"], ["AF mode","C-AF"], ["AF target","Group"],
                   ["Subject Detection","Off; select Dogs & Cats for pets"], ["Drive / shutter","Sequential L / Mechanical"],
                   ["Stabilization","S-IS AUTO"], ["Metering","ESP"]],
        why: ["Start at 1/1000 for movement and raise it if motion still blurs.",
              "Continuous AF and a modest burst make timing easier. Only enable a detection category that matches the subject."],
        shortcut: "C2 = things moving quickly · try COLOR 3",
      },
      {
        slot: "C3", name: "People",
        purpose: ["Portraits", "Friends and family", "Environmental portraits"],
        settings: [["Exposure mode","A + Auto ISO"], ["Aperture","f/1.8–f/2.8, lens permitting"],
                   ["Auto ISO ceiling","ISO 6400"], ["AF mode","S-AF"], ["AF target","All"],
                   ["Subject Detection","Human"], ["Drive / shutter","Single / Mechanical"],
                   ["Stabilization","S-IS AUTO"], ["Metering","ESP"]],
        why: ["Use human/eye detection and confirm the intended eye is in focus.",
              "Watch the actual shutter speed: aim for at least 1/125–1/250 with people; switch to M + Auto ISO when you need a guaranteed floor."],
        shortcut: "C3 = the person matters · try COLOR 1 or MONO 1",
      },
      {
        slot: "C4", name: "Night / Low Light",
        purpose: ["Evening streets", "Cafés", "Interiors", "Available-light portraits"],
        settings: [["Exposure mode","M + Auto ISO"], ["Shutter speed","1/125 for people"],
                   ["Aperture","Wide open"], ["Auto ISO ceiling","ISO 12800"], ["AF mode","S-AF"],
                   ["AF target","Small"], ["Subject Detection","Off; Human for portraits"],
                   ["Drive / shutter","Single / Mechanical"], ["Stabilization","S-IS AUTO"], ["Metering","ESP"]],
        why: ["IBIS steadies the camera, not a moving person. Raise the shutter to 1/250 when needed.",
              "For static subjects, try 1/30 or slower with a steady stance. Protect bright signs using the histogram and exposure compensation."],
        shortcut: "C4 = light is scarce · try MONO 2",
      },
      {
        slot: "C5", name: "Landscape / CP Tools",
        purpose: ["Architecture", "Static landscapes", "Water", "Computational experiments"],
        settings: [["Exposure mode","A"], ["Aperture","f/4–f/5.6"], ["ISO","200 baseline"],
                   ["AF mode","S-AF"], ["AF target","Small"], ["Subject Detection","Off"],
                   ["Drive","Single; 2s self-timer on tripod"], ["Stabilization","S-IS AUTO handheld; Off on a stable tripod"],
                   ["CP features","Off at recall; enable the required tool deliberately"]],
        why: ["Keep the recalled mode ordinary so a computational setting does not surprise you on the next shot.",
              "Use High Res Shot for suitable static detail, Live ND for deliberate motion blur, or Live GND for a bright sky. Check each tool’s mode/lens restrictions in the manual."],
        shortcut: "C5 = compose slowly · try COLOR 3 or MONO 3",
      },
    ],
    colorProfiles: [
      {
        id: "COLOR 1", name: "Soft Everyday", role: "Suggested custom look · warm colors, restrained foliage",
        recipe_type: "COLOR",
        color_wheel: { yellow:-1, orange:1, orangeRed:1, red:0, magenta:-1, violet:-1, blue:-1, blueCyan:-1, cyan:-1, greenCyan:-2, green:-2, yellowGreen:-1 },
        shadows: -1, midtones: 1, highlights: -1, shading_effect: 0, contrast: -1, sharpness: -1,
        white_balance: "Auto", wb_amber_offset: 0, wb_green_offset: 0,
        best_for: ["People", "Soft daylight", "Travel"],
        character: ["Gentle tones without a fixed warm WB cast. Start here for skin-focused scenes."],
        good_combos: ["C3 People + COLOR 1", "C1 Street + COLOR 1"], shortcut: "COLOR 1 = Soft",
      },
      {
        id: "COLOR 2", name: "Muted Reportage", role: "Suggested custom look · quiet documentary color",
        recipe_type: "COLOR",
        color_wheel: { yellow:-2, orange:0, orangeRed:0, red:-1, magenta:-2, violet:-2, blue:-2, blueCyan:-2, cyan:-3, greenCyan:-3, green:-3, yellowGreen:-2 },
        shadows: -2, midtones: 0, highlights: 1, shading_effect: 0, contrast: 1, sharpness: -1,
        white_balance: "Auto", wb_amber_offset: 0, wb_green_offset: 0,
        best_for: ["Street", "Architecture", "Overcast urban scenes"],
        character: ["Subdued colors and darker shadows. On OM, shadows down / highlights up increases tonal separation."],
        good_combos: ["C1 Street + COLOR 2", "C4 Night + COLOR 2"], shortcut: "COLOR 2 = Muted",
      },
      {
        id: "COLOR 3", name: "Daylight Slide", role: "Suggested custom look · vivid, not an exact film match",
        recipe_type: "COLOR",
        color_wheel: { yellow:1, orange:2, orangeRed:3, red:3, magenta:2, violet:2, blue:3, blueCyan:2, cyan:2, greenCyan:1, green:1, yellowGreen:0 },
        shadows: -2, midtones: 0, highlights: 2, shading_effect: 0, contrast: 0, sharpness: -1,
        white_balance: "Auto", wb_amber_offset: 0, wb_green_offset: 0,
        best_for: ["Seaside", "Flowers", "Colorful buildings", "Landscapes"],
        character: ["A moderate saturation boost. Reduce boosted channels if reds or blues become too loud."],
        good_combos: ["C5 Landscape + COLOR 3", "C2 Action + COLOR 3 outdoors"], shortcut: "COLOR 3 = Vivid",
      },
      {
        id: "COLOR 4", name: "Neutral Reference", role: "Suggested custom look · reset then zero the adjustments",
        recipe_type: "COLOR",
        color_wheel: { yellow:0, orange:0, orangeRed:0, red:0, magenta:0, violet:0, blue:0, blueCyan:0, cyan:0, greenCyan:0, green:0, yellowGreen:0 },
        shadows: 0, midtones: 0, highlights: 0, shading_effect: 0, contrast: 0, sharpness: 0,
        white_balance: "Auto", wb_amber_offset: 0, wb_green_offset: 0,
        best_for: ["Comparing custom looks", "Scenes where restraint matters"],
        character: ["An unembellished comparison point. This replaces the softer factory COLOR 4 preset; it is not a description of that preset."],
        good_combos: ["Any C mode + COLOR 4 to compare against a styled look"], shortcut: "COLOR 4 = Reference",
      },
    ],
    monoProfiles: [
      {
        id: "MONO 1", name: "Clean", role: "Suggested custom look · start from reset MONO 1",
        recipe_type: "MONO", monochrome_profile: "MONO 1", monochrome_color: "None", monochrome_color_strength: 0,
        film_grain: "Off", shading_effect: 0, shadows: 0, midtones: 0, highlights: 0, contrast: 0, sharpness: 0,
        white_balance: "Auto", wb_amber_offset: 0, wb_green_offset: 0,
        best_for: ["Portraits", "Quiet scenes", "Architecture"], character: ["Clean monochrome without added grain or filtration."],
        good_combos: ["C3 People + MONO 1"], shortcut: "MONO 1 = Clean",
      },
      {
        id: "MONO 2", name: "Grainy Street", role: "Suggested custom look · reset MONO 2, then set the values below",
        recipe_type: "MONO", monochrome_profile: "MONO 2", monochrome_color: "Yellow", monochrome_color_strength: 1,
        film_grain: "Medium", shading_effect: 0, shadows: -1, midtones: 0, highlights: 1, contrast: 0, sharpness: -1,
        white_balance: "Auto", wb_amber_offset: 0, wb_green_offset: 0,
        best_for: ["Street", "Night", "Documentary scenes"], character: ["Visible texture and gentle yellow filtration; not an exact Tri-X emulation."],
        good_combos: ["C1 Street + MONO 2", "C4 Night + MONO 2"], shortcut: "MONO 2 = Texture",
      },
      {
        id: "MONO 3", name: "Graphic Sky", role: "Suggested custom look · reset MONO 3, then set the values below",
        recipe_type: "MONO", monochrome_profile: "MONO 3", monochrome_color: "Red", monochrome_color_strength: 2,
        film_grain: "Low", shading_effect: 0, shadows: -2, midtones: 0, highlights: 2, contrast: 1, sharpness: 0,
        white_balance: "Auto", wb_amber_offset: 0, wb_green_offset: 0,
        best_for: ["Clouds", "Buildings", "Hard sunlight"], character: ["Red filtration darkens blue skies. Watch highlights; this is deliberately contrasty."],
        good_combos: ["C5 Landscape + MONO 3"], shortcut: "MONO 3 = Drama",
      },
      {
        id: "MONO 4", name: "Soft Grey", role: "Suggested custom look · reset MONO 4, then set the values below",
        recipe_type: "MONO", monochrome_profile: "MONO 4", monochrome_color: "None", monochrome_color_strength: 0,
        film_grain: "Off", shading_effect: 0, shadows: 1, midtones: 1, highlights: -1, contrast: -1, sharpness: -1,
        white_balance: "Auto", wb_amber_offset: 0, wb_green_offset: 0,
        best_for: ["Overcast light", "Gentle portraits", "Quiet interiors"], character: ["Lifted shadows and restrained highlights; a softer alternative to MONO 2/3."],
        good_combos: ["C3 People + MONO 4", "C4 Night + MONO 4 for static scenes"], shortcut: "MONO 4 = Gentle",
      },
    ],
  },
  // X-Trans IV counterparts of the X-E5 looks, confirmed by Jin (Dec 2026).
  "Fujifilm X-M5": {
    type: "fuji-recipes",
    recipe_family: "IV",
    intro: "My X-M5 setup: four color and monochrome looks in the C1–C4 mode-dial positions, chosen as the X-Trans IV counterparts of the X-E5 looks, plus three film-simulation assignments on the FS1–FS3 dial positions.",
    control_note: "C1–C4 sit on the mode dial, so recalling a look also selects that custom shooting mode. There is no IBIS: with an unstabilized lens, keep shutter speeds faster than on the X-E5. ISO and exposure compensation below are recipe guidance, not a record of saved exposure settings.",
    labels: {
      guide: "X-M5 custom mode and film-dial checks",
      banks: "C1–C4 · Mode-Dial Custom Settings",
      banks_desc: "My C1–C4 assignments, in order. Published X-Trans IV settings are shown as the recipe reference.",
      fs: "FS1–FS3 · Film Simulation Dial",
      fs_desc: "On the X-M5 these positions store a film simulation (and filter) only, not a full recipe. Grain, Color Chrome, WB and tone still come from the current settings or the active C mode.",
    },
    instructions: [
      "Build each look under IMAGE QUALITY SETTING, then save it with EDIT/SAVE CUSTOM SETTING into C1–C4. Recall it by turning the mode dial to C1–C4.",
      "Use CUSTOM MODE SETTING to decide what each C position stores for shooting mode, and check AUTO UPDATE CUSTOM SETTING: Disable prevents accidental edits from overwriting a bank.",
      "Under FILM SIMULATION DIAL SETTING, assign FS1–FS3. Turning the film dial changes the simulation on top of whatever else is active, so check how the dial interacts with a recalled C mode before relying on it.",
      "Keep D RANGE PRIORITY Off so the recipes’ DR and tone settings stay available. Use JPEG rather than HEIF for the published Clarity values.",
      "Base ISO is 160: DR200 needs at least ISO 320 and DR400 at least ISO 640. Nonzero Clarity adds a short processing pause after each shot.",
    ],
    sources: [
      ["X-M5: image quality / custom settings", "https://fujifilm-dsc.com/en-int/manual/x-m5/menu_shooting/image_quality_setting/"],
    ],
    recipeSlots: [
      { id: "C1", recipe_name: "Reggie's Portra", role: "Everyday color / people / Auto WB — the X-Trans IV original of the X-E5’s FS1" },
      { id: "C2", recipe_name: "Kodachrome 64", role: "Classic slide-film color / sunny travel scenes — X-Trans IV version of the X-E5’s C2" },
      { id: "C3", recipe_name: "Kodak Gold v2", role: "Warm nostalgic color / sunny daylight — X-Trans IV stand-in for the X-E5’s Kodak Gold 200" },
      { id: "C4", recipe_name: "Kodak Tri-X 400", role: "Gritty monochrome / street / documentary — matches the X-E5’s FS3" },
    ],
    filmSims: [
      { id: "FS1", film_sim: "Classic Chrome", role: "Quick switch to the Kodak-style base most C looks use" },
      { id: "FS2", film_sim: "Classic Negative", role: "Moodier Superia-style color" },
      { id: "FS3", film_sim: "Eterna", role: "Soft, low-saturation cinematic look" },
    ],
  },
  // DRAFT — Jin runs FujiMod (unofficial SD-card firmware) on the X70, which
  // adds a recipe LIBRARY with FAVORITES pinned to C1–C7, extra film sims
  // (Classic Neg., Nostalgic Neg., Reala Ace, Eterna…), grain, Color Chrome
  // and Clarity. The slots below are stock X-Trans II placeholders until Jin
  // shares the real FAVORITES list.
  "Fujifilm X70": {
    type: "fuji-recipes",
    recipe_family: "II",
    draft_note: "This X70 runs FujiMod, so its real favourites may use film simulations and effects the stock X70 lacks. The slots below are placeholder X-Trans II recipes until I list my actual C1–C7 favourites.",
    intro: "My X70 runs FujiMod, an unofficial firmware that loads from the SD card. It adds a recipe library with seven FAVORITES pinned to C1–C7, extra film simulations such as Classic Neg., Nostalgic Neg., Reala Ace and Eterna, plus grain, Color Chrome and Clarity controls.",
    control_note: "FAVORITES change image settings only; aperture, shutter and focus stay where you set them. No IBIS, so keep handheld speeds around 1/60 s or faster at 28mm equivalent. FujiMod is unofficial: keep a backup of the camera’s calibration data and expect behaviour to change between builds.",
    labels: {
      guide: "FujiMod recipe library and FAVORITES checks",
      banks: "C1–C7 · FujiMod FAVORITES",
      banks_desc: "Recipes pinned to C1–C7. Published X-Trans II settings are shown as the recipe reference.",
      features: "What FujiMod adds to the X70",
      features_desc: "A reminder of what this X70 can do beyond the stock firmware, taken from the FujiMod manual (December 2026). FujiMod is still in active development, so features and menu names may change between builds.",
    },
    instructions: [
      "Recipes live on the SD card. Open EDIT/SAVE CUSTOM SETTING → LIBRARY to browse them by name, film simulation or author, and FAVORITES for the seven pinned to C1–C7.",
      "SAVE ALL writes the current settings into the selected recipe. Turn AUTO-UPDATE CURRENT off if you don’t want shooting changes to overwrite a recipe.",
      "Grain, Color Chrome, Clarity, D Range Priority and FujiMod’s other effects can be stored per recipe or kept global. Decide this per setting so a favourite always recalls the same look.",
      "Hidden film simulations (Monochrome, ACROS, Sepia) can be shown again under HIDE FILMS if a recipe needs them. Card films installed from the SD card appear alongside the built-in ones.",
      "Base ISO is 200: DR200 needs at least ISO 400 and DR400 at least ISO 800. RECIPE IN EXIF records the recipe name in each photo, which helps when sorting later.",
    ],
    features: [
      { title: "Film simulations", items: [
        "New built-in sims: Classic Neg., Nostalgic Neg., Reala Ace, Eterna/Cinema, Eterna Bleach Bypass and Neutral.",
        "Card films: install extra simulations from the SD card; HIDE FILMS shows or hides any of them (Monochrome, ACROS and Sepia are hidden by default).",
        "EDIT/SAVE FILM SIMULATION: create and tweak your own film simulations.",
        "FILM SIMULATION BKT: pick three sims to record from each shot.",
      ] },
      { title: "Recipes", items: [
        "A recipe LIBRARY on the SD card, browsable by name, film sim or author, with seven FAVORITES pinned to C1–C7.",
        "Per-setting choice of whether Grain, Color Chrome, Clarity, Halation, Light Leaks, D Range Priority, Borders, Negative and Date Stamp belong to the recipe or stay global.",
        "RECIPE IN EXIF writes the recipe name into each photo. Recipes can also be shared by QR code.",
        "CUSTOM SETTINGS BKT records several looks at once; DISPOSABLE shoots a fixed-length “roll”.",
      ] },
      { title: "Image quality controls", items: [
        "GRAIN EFFECT: Off / Weak / Strong, Small or Large, with selectable texture.",
        "CLARITY: −5 to +5. Color Chrome and selectable noise reduction are also added.",
        "TONE CURVE with half steps (±0.5, ±1.5) for highlights and shadows, plus D RANGE PRIORITY (Auto / Weak / Strong).",
        "White balance shift, an ULTRA FINE JPEG quality and in-camera RAW CONVERSION.",
      ] },
      { title: "Film effects", items: [
        "Halation: Weak to Ultra, warm / neutral / red, three sizes.",
        "Light leaks (Subtle / Strong; warm, red or rainbow) with an Expired option for faded blacks and a colour cast.",
        "Film borders (35mm negative, 35mm slide, instant, thin black, 35-to-120) burned into the JPEG.",
        "Negative mode (orange-base colour negative) and an orange-LED style date stamp.",
      ] },
      { title: "Shooting", items: [
        "More aspect ratios, including a 65:24 panoramic crop, with framing guides and a choice of surround view.",
        "HIGHLIGHT metering, snap focus and smarter AF-S that retries before falling back to contrast detection.",
        "Digital teleconverter, SOFTWARE ND (averaged long exposure) and an INTERVAL TIMER.",
      ] },
      { title: "Video, controls & system", items: [
        "F-Log recording, anamorphic desqueeze and clean HDMI output.",
        "Button/dial reassignment, HUD layout, menu style, overlay opacity and touch menus.",
        "Date-named folders, custom SD card names, power management and in-camera update checks.",
        "Boots from the SD card rather than replacing the firmware; remove the battery to return to stock. Back up the camera’s internal data first.",
      ] },
    ],
    sources: [
      ["FujiMod manual", "https://fujimod.com/docs/manual/"],
      ["FujiMod: custom settings & recipes", "https://fujimod.com/docs/manual/edit-save-custom-setting/"],
      ["FujiMod: film simulations", "https://fujimod.com/docs/manual/film-simulation/"],
    ],
    recipeSlots: [
      { id: "C1", recipe_name: "Classic Kodak Chrome", guess: true, role: "Everyday street color / Auto WB — written on the X70" },
      { id: "C2", recipe_name: "Kodak Color Negative", guess: true, role: "Warm Portra-style negative / people / daylight" },
      { id: "C3", recipe_name: "Kodachrome 64 (X-Trans II)", guess: true, role: "Slide-film color for sunny travel, like the X-E5’s C2" },
      { id: "C4", recipe_name: "Fujichrome Slide", guess: true, role: "Vibrant but restrained Provia slide look" },
      { id: "C5", recipe_name: "Pro Film", guess: true, role: "Soft negative look for bright sun" },
      { id: "C6", recipe_name: "CineStill 800T", guess: true, role: "After dark / artificial light" },
      { id: "C7", recipe_name: "Monochrome Red", guess: true, role: "Dramatic black and white / skies and architecture" },
    ],
  },
};


// ─── SCENARIO CASES ──────────────────────────────────────────
// Real-world shooting situations with gear + recipe recommendations.
// Add new entries as you encounter noteworthy scenarios.
const MY_SCENARIOS = [
  {
    id: "wedding-dk-jul-2026",
    title: "Wedding in DK — July '26",
    date: "2026-07-18",
    tags: ["event", "outdoor", "indoor", "overcast"],
    background: "Historical X-T50 setup note — the C-slot numbers below refer to that camera, not my current X-E5. Small wedding (~30 guests) in Denmark. Church ceremony followed by villa garden reception. Weather: mostly overcast with occasional sun. Mixed lighting conditions — dim church interior, then soft diffuse outdoor light.",
    recommendations: [
      {
        slot: "C3",
        recipe: "Reggie's Portra",
        label: "Primary — all day",
        reason: "Auto WB adapts across church interior → overcast garden without any manual adjustment. Flattering skin tones (Classic Chrome, Shadow −1, Sharpness −2). DR Auto is fine in most situations; bump to DR200 if shooting backlit against bright windows.",
      },
      {
        slot: "C6",
        recipe: "Pacific Blues",
        label: "Garden reception — overcast",
        reason: "Overcast light is ideal for this recipe. Shadow +3 adds dark-tone depth while Clarity −3 softens local contrast; that combination can work well on candids and relaxed group shots. 5800K WB runs warm outdoors which is flattering in soft garden light. Switch back to C3 for portraits where skin accuracy matters.",
      },
      {
        slot: "C1",
        recipe: "X-T50 Film Dial — Universal Recipe",
        label: "Church — situational",
        reason: "Use selectively when the church offers interesting light (stained glass, candles, shafts of sun). Dial to PRO Neg. Std for soft flattering portraits or Classic Chrome for atmosphere. Avoid under flat tungsten — Auto WB White Priority can cast orange.",
      },
    ],
    settings_to_watch: [
      { dial: "Exposure compensation", note: "Most critical dial. Church interiors: start at +⅔. Overcast garden: +⅓. Don't let the camera guess." },
      { dial: "Auto ISO", note: "Confirm minimum shutter is fast enough for moving subjects (~1/125 for candids)." },
      { dial: "Film Sim (C1 only)", note: "PRO Neg. Std for skin-focused shots; Classic Chrome for atmospheric frames." },
      { dial: "DR override", note: "C3 uses DR Auto — switch to DR200 manually when shooting backlit subjects against bright windows." },
      { dial: "AF mode", note: "Face/Eye AF for portraits and group shots; Zone for candid documentary moments." },
    ],
    skip: ["C4 (Kodachrome 64 — strictly sunny direct sun)", "C5 (Kodak Gold 200 — extreme yellow WB shift needs direct sun)", "C7 (Tri-X — B&W only, narrow use at events)"],
  },
];

// ─── YOUR SAVED RECIPES (7 custom slots) ─────────────────────
// recipe_name: must EXACTLY match the name in the dataset (Grid tab).
// camera:      which of your bodies this is saved on.
// slot:        C1–C7 (the camera's custom setting slot).
// usage:       when/why you reach for this recipe (shown prominently).
// personal_notes: freeform observations (optional).
const MY_RECIPES = [];

// ─── RECIPE METADATA PATCHES ─────────────────────────────────
// Override computed badge labels for specific recipes without touching RECIPES.
// Keys must exactly match RECIPES[].name.
const RECIPE_META_PATCHES = {
  // "Recipe Name": { warmth_override: "warm", punch_override: "flat" }
  //
  // warmth_override: "warm" | "neutral" | "cool"
  // punch_override:  "punchy" | "balanced" | "flat"
};
