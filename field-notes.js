// Authored teaching notes, not personal C-bank assignments or catalogue recipes.
// Shared artwork describes the light itself, not the rendering of either camera.
const FIELD_LIGHT_STUDIES = {
  midday: { title: 'Harsh midday sun', cue: 'Bright walls, short hard shadows, strong contrast.', alt: 'Bright façades and a crisp, short shadow across the pavement.', palette: ['#76b8df', '#d2e5e6', '#eac28c', '#bd6c4d', '#e1c076', '#a4a099', '#343d51'] },
  overcast: { title: 'Overcast', cue: 'Soft shadows, muted colours, little separation between tones.', alt: 'Grey clouds over muted façades with almost no cast shadow.', palette: ['#9aa8ae', '#ccd0cc', '#c3ab93', '#a98275', '#bdb493', '#949797', '#69777d'] },
  golden: { title: 'Golden hour', cue: 'Warm directional light and long shadows.', alt: 'Low sun, amber façades and a long diagonal shadow.', palette: ['#a98b91', '#ffd68e', '#ffc178', '#ca7156', '#e3a359', '#ae8078', '#4e4056'] },
  blue: { title: 'Blue hour', cue: 'Cool ambient light against warmer windows and lamps.', alt: 'Blue twilight around a row of buildings with amber windows.', palette: ['#343d7d', '#777eb4', '#636785', '#6f536e', '#717493', '#3f486d', '#252e55'] },
  rain: { title: 'Rain', cue: 'Dark wet surfaces, soft light and saturated reflections.', alt: 'Slanting rain and coloured reflections stretching across wet paving.', palette: ['#52666f', '#9ba8a3', '#be9b71', '#a35850', '#739586', '#3b5158', '#24363f'] },
  fog: { title: 'Fog and mist', cue: 'Low contrast, muted colour and a gradual loss of detail with distance.', alt: 'Pale mist partly hides the façades, with the nearest building easiest to see.', palette: ['#a4b4af', '#dce0d5', '#abb7ac', '#aca9a0', '#c0c6b5', '#9caeab', '#778e8b'] },
  neon: { title: 'Night streets and neon', cue: 'Bright signs against near-black surroundings; mixed colour temperatures.', alt: 'Magenta and cyan signs glow against dark façades and spill onto the pavement.', palette: ['#14162a', '#2f2948', '#4d4350', '#473240', '#363c57', '#222439', '#151623'] },
  cafe: { title: 'Indoor cafés and people', cue: 'Warm artificial light, gentle textures and skin tones.', alt: 'A person at a café table lit by a warm pendant lamp beside a cool window.' },
}

const FUJI_LIGHT_NOTE = {
  id: 'fuji',
  tone: { min: -2, max: 4, step: 0.5, highlights: -1, shadows: 0 },
  title: 'Read the light before choosing a Fujifilm recipe',
  subtitle: 'An X-E5 field guide to tone, colour and adapting a base recipe',
  tags: ['Fujifilm X-E5', 'JPEG recipes', 'Light & colour'],
  scenes: [
    { id: 'midday', settings: 'DR400 · Highlights −1 to −2 · Shadows −1 to −2 · Colour 0 to +1 · Auto WB',
      instinct: 'Soften the contrast already in the scene.' },
    { id: 'overcast', settings: 'DR100–200 · Highlights 0 to +1 · Shadows +1 to +2 · Colour +2 to +4 · Slightly warm WB',
      instinct: 'Add a little depth and colour if the scene feels flat.' },
    { id: 'golden', settings: 'DR200–400 if needed · Highlights −1 to −2 · Shadows 0 to +1 · Colour 0 to +2 · Daylight or Auto WB',
      instinct: 'Keep the warmth that is already there; don’t add orange by default.' },
    { id: 'blue', settings: 'DR200–400 if needed · Highlights −2 · Shadows −1 to 0 · Colour +1 to +2 · 4000–5000 K · FX Blue Weak',
      instinct: 'Preserve the warm/cool contrast. Don’t neutralise both sides.' },
    { id: 'rain', settings: 'DR200 · Highlights −1 · Shadows 0 to +1 · Colour +1 to +3 · Color Chrome Strong if colours can take it',
      instinct: 'Look for reflected colour before increasing saturation.' },
    { id: 'fog', settings: 'DR100 · Highlights 0 · Shadows −1 to 0 · Colour −2 to 0 · Clarity −2',
      instinct: 'Keep the atmosphere instead of trying to restore all the contrast.' },
    { id: 'neon', settings: 'DR200–400 if needed · Highlights −2 · Shadows −1 to 0 · Colour 0 to +2 · Auto WB or 3200–4500 K',
      instinct: 'Protect the signs you care about; let some areas stay black.' },
    { id: 'cafe', settings: 'DR100–200 · Highlights −1 · Shadows −1 · Colour −1 to +1 · Auto or custom WB · Clarity −2',
      instinct: 'Check faces first. Keep tonal transitions gentle.' },
  ],
  body: `
    <p>A recipe is a response to the light and colours already in front of you. A warm, contrasty look might give an overcast Copenhagen street exactly what it needs, then turn harsh and orange on the same street at golden hour. Start by naming what the light is doing, then decide what to keep or change.</p>

    <section class="learn-section">
      <h3>1. What each dial does</h3>
      <div class="field-table" role="region" aria-label="What each recipe dial does" tabindex="0"><table>
        <thead><tr><th scope="col">Setting</th><th scope="col">Raise it when…</th><th scope="col">Lower it when…</th></tr></thead>
        <tbody>
          <tr><th scope="row">Highlights</th><td>Bright tones need more snap</td><td>Sunlit whites look harsh</td></tr>
          <tr><th scope="row">Shadows</th><td>You want deeper blacks</td><td>Shadows already look too dense</td></tr>
          <tr><th scope="row">Colour</th><td>Muted colours need more saturation</td><td>Colours already look intense</td></tr>
          <tr><th scope="row">Dynamic range</th><td>Important highlights may clip</td><td>Light is even or highlight protection isn’t needed</td></tr>
          <tr><th scope="row">WB temperature</th><td>The image needs to look warmer</td><td>The image needs to look cooler</td></tr>
          <tr><th scope="row">WB red shift</th><td>Colours look too cyan</td><td>Skin or buildings look too red</td></tr>
          <tr><th scope="row">WB blue shift</th><td>Colours look too yellow</td><td>Colours look too blue</td></tr>
          <tr><th scope="row">Color Chrome Effect</th><td>Saturated colours need more tonal depth</td><td>Saturated colours look too dense</td></tr>
          <tr><th scope="row">Color Chrome FX Blue</th><td>Blues such as skies need more depth</td><td>Blues look unnaturally dark</td></tr>
          <tr><th scope="row">Clarity</th><td>You want more local contrast and texture</td><td>You want softer skin or a gentler atmosphere</td></tr>
        </tbody>
      </table></div>
      <p>Lowering Highlights changes the JPEG tone curve; it won’t recover detail that clipped at capture. Raising DR can give highlights more room at capture. Use the two controls for different jobs.</p>
    </section>

    <section class="learn-section">
      <h3>2. Read the scene</h3>
      <p>Start from a neutral recipe. The settings below are example dial values, not increments to apply on top of another recipe. The original illustrations show lighting cues, not camera output or before/after JPEGs.</p>
      <div class="field-scene-grid" data-field-scenes></div>
    </section>

    <section class="learn-section">
      <h3>3. See what Highlights and Shadows change</h3>
      <p>On Fujifilm, positive Shadows means <em>darker</em> shadows; negative Shadows lifts them. Negative Highlights softens bright tones. Try moving one slider at a time.</p>
      <div class="learn-demo field-tone" data-field-tone></div>
    </section>

    <section class="learn-section">
      <h3>4. Develop white balance instincts</h3>
      <p>Under the <em>same light</em>, raising the camera’s Kelvin setting makes the JPEG warmer, lowering it makes the JPEG cooler. The ranges below are approximate starting points for natural colour, not prescribed looks.</p>
      <div class="field-table" role="region" aria-label="White balance starting points" tabindex="0"><table>
        <thead><tr><th scope="col">Environment</th><th scope="col">Starting WB</th></tr></thead>
        <tbody><tr><th scope="row">Tungsten interior</th><td>2800–3500 K</td></tr><tr><th scope="row">Night street</th><td>3200–4500 K</td></tr><tr><th scope="row">Mixed indoor light</th><td>4000–5000 K</td></tr><tr><th scope="row">Direct daylight</th><td>5200–5600 K</td></tr><tr><th scope="row">Overcast</th><td>6000–6500 K</td></tr><tr><th scope="row">Open shade</th><td>6500–7500 K</td></tr></tbody>
      </table></div>
      <div class="field-wb" aria-label="White balance shift directions">
        <div><span>−R · more cyan</span><span>+R · more red</span></div>
        <div><span>−B · more yellow</span><span>+B · more blue</span></div>
      </div>
      <p>Start with Auto WB and small R/B shifts. R+1, B−2 adds red and reduces blue for a mild warm bias. Try fixed Kelvin when you want consistent colour across a series made under the same light.</p>
    </section>

    <section class="learn-section">
      <h3>5. Adapt Leica X without losing its identity</h3>
      <p>“Leica X” here is the working recipe from these notes, not a catalogue entry or a saved setup: Classic Chrome, Colour +4, Strong Color Chrome and FX Blue, Highlights −1, Auto WB with R+1/B−2, and Grain Off. Classic Chrome gives it a muted starting palette; +4 brings colour back, while the Chrome effects deepen saturated tones and blues.</p>
      <p>Overcast streets, colourful architecture and rainy streets are good places to start. It can also work in ordinary daylight, golden hour or blue hour. Watch for overpowering colour in harsh sun and neon, and try a gentler look for portraits or mist. These are subjective expectations, not controlled tests.</p>
      <div class="field-table" role="region" aria-label="Leica X adaptations" tabindex="0"><table>
        <thead><tr><th scope="col">Scene</th><th scope="col">Change from the base recipe</th></tr></thead>
        <tbody>
          <tr><th scope="row">Overcast Copenhagen</th><td>Keep the base settings</td></tr>
          <tr><th scope="row">Harsh sunshine</th><td>Colour +2, DR400, Shadows −1</td></tr>
          <tr><th scope="row">Golden hour</th><td>Colour +2, shift WB closer to R0/B0</td></tr>
          <tr><th scope="row">Rainy city</th><td>Keep the base, optionally Shadows +1</td></tr>
          <tr><th scope="row">Blue hour</th><td>FX Blue Weak, Highlights −2</td></tr>
          <tr><th scope="row">Neon night</th><td>Colour +2, Highlights −2, adjust WB for the key subject</td></tr>
          <tr><th scope="row">Portraits</th><td>Colour +1, Color Chrome Weak, Shadows −1</td></tr>
          <tr><th scope="row">Fog</th><td>Colour 0, FX Blue Off, Clarity −2</td></tr>
        </tbody>
      </table></div>
      <p>You don’t need eight saved recipes. Treat these as small corrections to the same base.</p>
    </section>

    <section class="learn-section">
      <h3>6. Choose DR for the highlights you need</h3>
      <div class="field-dr">
        <div><strong>DR100</strong><span>ISO 125 standard base</span><span>Standard headroom · Even light, fog, controlled interiors</span></div>
        <div><strong>DR200</strong><span>ISO 250 minimum</span><span>Up to 1 extra stop · A daytime street or travel starting point</span></div>
        <div><strong>DR400</strong><span>ISO 500 minimum</span><span>Up to 2 extra stops · Harsh sun, backlight, bright windows</span></div>
      </div>
      <p>The ISO figures are for the X-E5. Set D Range Priority to Off if you want to control DR and Tone Curve manually. DR400 may help with a bright night sign, but for an evenly dark scene DR100 is usually enough. Check exposure too: no DR setting rescues a highlight that already clipped.</p>
    </section>

    <section class="learn-section">
      <h3>7. A five-question field checklist</h3>
      <ol>
        <li><strong>Hard or soft light?</strong> Choose how much to soften or deepen the tones.</li>
        <li><strong>Colourful or muted?</strong> Decide whether to add saturation or tame dense colours.</li>
        <li><strong>Warm or cool light?</strong> Decide which cast to keep before adjusting WB.</li>
        <li><strong>Any bright areas I need to hold?</strong> Check exposure and DR.</li>
        <li><strong>What feeling should stay?</strong> Choose the film simulation, Clarity and grain accordingly.</li>
      </ol>
      <p><strong>Overcast street:</strong> soft, muted and cool → deepen Shadows a notch, add Colour and warm WB slightly. <strong>Sunny street:</strong> hard, bright and already colourful → try DR400, soften Highlights and lift Shadows.</p>
    </section>

    <section class="learn-section">
      <h3>8. Practise one variable at a time</h3>
      <p>These are three practice variants, <strong>not the C1–C3 or FS1–FS3 settings in My Setup</strong>. Try them manually or use spare banks. For all three, start with Classic Chrome, DR200, Auto WB, Clarity 0 and Grain Off. The softer variant renders contrast gently; it isn’t necessarily what flat, overcast light needs.</p>
      <div class="field-table" role="region" aria-label="Three practice variants" tabindex="0"><table>
        <thead><tr><th scope="col">Setting</th><th scope="col">Neutral</th><th scope="col">Leica X</th><th scope="col">Soft contrast</th></tr></thead>
        <tbody><tr><th scope="row">Highlights</th><td>0</td><td>−1</td><td>−2</td></tr><tr><th scope="row">Shadows</th><td>0</td><td>0</td><td>−2</td></tr><tr><th scope="row">Colour</th><td>0</td><td>+4</td><td>+1</td></tr><tr><th scope="row">WB shift</th><td>R0/B0</td><td>R+1/B−2</td><td>R0/B0</td></tr><tr><th scope="row">Color Chrome</th><td>Off</td><td>Strong</td><td>Weak</td></tr><tr><th scope="row">FX Blue</th><td>Off</td><td>Strong</td><td>Off</td></tr></tbody>
      </table></div>
      <p>Photograph the same scene with the three variants, holding aperture, shutter, ISO and framing fixed. That shows how the looks differ. To learn <em>why</em>, shoot RAW+JPEG and use <a href="https://www.fujifilm-x.com/global/products/software/x-raw-studio/">Fujifilm X RAW Studio</a> with the camera connected to change one JPEG setting at a time. Test DR with separate captures so you can compare the highlight detail actually recorded.</p>
      <p><strong>A six-week sequence:</strong> 1. Highlights/Shadows · 2. WB and shifts · 3. DR100/200/400 · 4. Colour and Color Chrome · 5. Film simulations · 6. Combine them deliberately.</p>
      <p>The same way of reading light transfers to the OM-3, PEN-F, Leica LUX and Lightroom, even when the controls don’t match. See the <a href="https://fujifilm-dsc.com/en/manual/x-e5/menu_shooting/image_quality_setting/">X-E5 image-quality manual</a> for camera-specific controls.</p>
    </section>`,
}

const OM_LIGHT_NOTE = {
  id: 'om',
  tone: { min: -3, max: 3, step: 1, highlights: -1, shadows: 1, midtones: 0 },
  title: 'Read the light with the OM System OM-3',
  subtitle: 'A field guide to the Creative Dial, selective colour and three-zone tone control',
  tags: ['OM System OM-3', 'Creative Dial', 'Light & colour'],
  scenes: [
    { id: 'midday', settings: 'Highlights −2 · Shadows +1 · Midtones 0 · Daylight or Auto WB',
      instinct: 'Expose for textured whites first. Lift deep shadows only if they contain something you want to see.' },
    { id: 'overcast', settings: 'Highlights +1 · Shadows −1 · Try Orange or Red +1 on a dull façade',
      instinct: 'Add some depth, then boost only the colour that carries the scene.' },
    { id: 'golden', settings: 'Highlights −1 · Shadows 0 · Daylight WB · Orange 0, or −1 if already strong',
      instinct: 'Leave the warm light visible without turning every face and wall orange.' },
    { id: 'blue', settings: 'Highlights −1 · Shadows 0 · Blue 0 or −1 · Try fixed WB around 4500 K',
      instinct: 'Keep the contrast between warm windows and cool streets; don’t neutralise both.' },
    { id: 'rain', settings: 'Highlights −1 · Shadows 0 or −1 · Boost just the dominant reflected hue by +1 if needed',
      instinct: 'Wet surfaces often supply enough colour. Adjust one hue, not the whole wheel.' },
    { id: 'fog', settings: 'Highlights 0 · Shadows 0 or +1 · Wheel at 0 · Contrast −1 if needed',
      instinct: 'Keep the distance haze. If the mist looks too grey, try Midtones +1 after checking exposure.' },
    { id: 'neon', settings: 'Highlights −2 · Shadows 0 · Try Magenta or Cyan −1 if that sign is too loud · Auto WB first',
      instinct: 'Check an actual test frame for clipped sign details and banding. Leave unimportant shadows dark.' },
    { id: 'cafe', settings: 'Highlights −1 · Midtones +1 if faces look dim · Orange 0 · Auto WB, then test Keep Warm Color',
      instinct: 'Judge skin first. In mixed light, choose the face’s light source rather than chasing a neutral room.' },
  ],
  body: `
    <p>On the OM-3, decide what you want to preserve before turning the Creative Dial. An overcast street may need deeper shadows and a boost to one façade colour. A bright café window may need less exposure, while a face just needs brighter midtones. Those are different jobs.</p>

    <section class="learn-section">
      <h3>1. Start with COLOR or MONO</h3>
      <p>Turn the Creative Dial to <strong>COLOR</strong> or <strong>MONO</strong> in still-photo live view. Use the rear dial or left/right arrows to choose a profile. Use up/down to select its detailed settings. Edits are stored in the selected profile, so note your existing values before experimenting. The exercises here are <strong>not saved settings, C-bank assignments, or replacements for My Setup</strong>.</p>
      <div class="field-table" role="region" aria-label="What each OM-3 control does" tabindex="0"><table>
        <thead><tr><th scope="col">Control</th><th scope="col">Use it for</th></tr></thead>
        <tbody>
          <tr><th scope="row">COLOR wheel</th><td>Saturate or mute a particular hue. There are 12 channels, each from −5 to +5 on the OM-3. Raising Blue makes existing blues more saturated; it does not tint the whole image blue.</td></tr>
          <tr><th scope="row">Highlights</th><td>Lower for gentler bright tones; raise for more snap when whites are safe.</td></tr>
          <tr><th scope="row">Shadows</th><td>Raise to open dark areas; lower for deeper blacks.</td></tr>
          <tr><th scope="row">Midtones</th><td>Raise for a dim face or grey-looking mist; lower for more weight in the middle of the tonal range.</td></tr>
          <tr><th scope="row">Contrast / Sharpness</th><td>Contrast changes overall tonal separation; Sharpness emphasises edges. Leave both at 0 while learning the tone controls.</td></tr>
          <tr><th scope="row">White balance</th><td>Correct or preserve an overall colour cast. Use this before changing individual wheel channels if the whole frame looks off.</td></tr>
          <tr><th scope="row">MONO filter / Grain</th><td>Change how subject colours separate into greys, or add texture. Keep Grain Off when comparing filters.</td></tr>
          <tr><th scope="row">Shading</th><td>Change brightness around the edges of the frame. Leave it at 0 until the main tones are where you want them.</td></tr>
        </tbody>
      </table></div>
    </section>

    <section class="learn-section">
      <h3>2. Read the scene</h3>
      <p>Start from a neutral COLOR baseline, like factory COLOR 1 if yours is unchanged. Numbers are example dial values, not increments to apply to a saved look. The shared lighting illustrations show what to look for; they aren’t OM-3 JPEGs.</p>
      <div class="field-scene-grid" data-field-scenes></div>
    </section>

    <section class="learn-section">
      <h3>3. See what Highlight &amp; Shadow Control changes</h3>
      <p>On the OM-3, <strong>positive Shadows brightens shadows; negative Shadows darkens them</strong>. Highlights up and Shadows down makes a stronger S-curve. In the profile’s Highlight &amp; Shadow Control screen, cycle the areas with INFO and adjust using the dials. Try Midtones by itself: it can lift a face without flattening every shadow. The demo uses a small practice range, not the camera’s full adjustment scale.</p>
      <div class="learn-demo field-tone" data-field-tone></div>
    </section>

    <section class="learn-section">
      <h3>4. Decide between white balance and the colour wheel</h3>
      <p><strong>Everything looks green?</strong> Start with white balance. The OM-3 uses <strong>Amber–Blue (A/B)</strong> and <strong>Green–Magenta (G/M)</strong> axes. Nudge toward M to offset a green cast, or toward B to cool an over-warm frame. Test <strong>Keep Warm Color</strong> with Auto WB under incandescent light: On keeps more lamp warmth; Off is the more neutral starting point. Use fixed Kelvin or one-touch WB when you need consistency under the same light.</p>
      <div class="field-wb field-wb-om" aria-label="OM-3 white balance compensation directions">
        <div><span>A · warmer</span><span>B · cooler</span></div><div><span>G · greener</span><span>M · more magenta</span></div>
      </div>
      <p><strong>Only the foliage looks loud?</strong> Try Green −1 or −2, leaving the rest of the wheel alone. In <strong>Color/Vivid</strong>, use the front dial to select a hue and the rear dial to adjust saturation. INFO toggles individual hues and <strong>Color All</strong>; check which mode you’re in before turning the dial.</p>
      <p><strong>Working in MONO?</strong> Compare the same blue-sky scene with no filter, then a yellow or red filter at low strength. Yellow usually darkens blue gently; red can separate clouds from the sky much more strongly. Keep exposure and the tone curve fixed for that comparison.</p>
    </section>

    <section class="learn-section">
      <h3>5. Protect detail before styling the JPEG</h3>
      <p>Lowering Highlights softens how bright tones render; it cannot restore detail that clipped at capture. Use the histogram and playback highlight warning as guides, dial back exposure if important whites or signs are blown, and check a frame. Aim to protect textured detail, not every bare bulb or pinpoint reflection.</p>
      <div class="field-dr">
        <div><strong>Single exposure</strong><span>Default for street and people. Protect the highlights that matter and keep a shutter speed that suits the subject.</span></div>
        <div><strong>Live GND</strong><span>Try for a static landscape with a bright region you can separate with a graduated boundary. Start at 1 EV and position the transition. Watch for movement or objects crossing the boundary.</span></div>
        <div><strong>HDR1</strong><span>Try for a still scene with bright and dark detail spread throughout the frame. It combines multiple exposures into a JPEG; moving subjects can ghost.</span></div>
      </div>
      <p>Live GND and HDR have shooting restrictions. They are deliberate capture choices, not settings to leave on as part of an everyday colour profile.</p>
    </section>

    <section class="learn-section">
      <h3>6. A quick checklist and a practice plan</h3>
      <ol>
        <li><strong>What must retain detail?</strong> Set exposure before styling highlights.</li>
        <li><strong>Is the subject too dark, or only the deepest tones?</strong> Try Midtones for the first, Shadows for the second.</li>
        <li><strong>Whole-frame cast or one loud hue?</strong> Choose WB or one wheel sector.</li>
        <li><strong>Would colour or tonal separation tell the story better?</strong> Compare COLOR and MONO instead of defaulting to extra saturation.</li>
      </ol>
      <p>Choose a street corner with a face or neutral object, deep shade, and something brightly coloured. Shoot <strong>RAW+JPEG</strong> at the same aperture, shutter speed, ISO and framing. First compare Highlights 0 against −2; return to neutral and compare Midtones 0 against +1; then repeat with a single wheel hue at 0 and +2. Keep other settings fixed. On a later walk, try the MONO filter comparison.</p>
      <p>For tone or WB comparisons from one original, open an OM-3 RAW in playback, press OK and choose <strong>RAW Data Edit → Custom1 or Custom2</strong>. Save JPEG copies for side-by-side comparison. For wheel comparisons, separate captures make it easy to verify exactly what changed.</p>
      <p><strong>OM-3 manual:</strong> <a href="https://my.omsystem.com/consumer/manuals/cameras/OM-3_MANUAL_EN.pdf#page=219">Creative Dial and profile controls (pp. 219–229)</a> · <a href="https://my.omsystem.com/consumer/manuals/cameras/OM-3_MANUAL_EN.pdf#page=233">White balance (pp. 233–239)</a> · <a href="https://my.omsystem.com/consumer/manuals/cameras/OM-3_MANUAL_EN.pdf#page=250">Live GND (pp. 250–253)</a> · <a href="https://my.omsystem.com/consumer/manuals/cameras/OM-3_MANUAL_EN.pdf#page=257">HDR (pp. 257–258)</a> · <a href="https://my.omsystem.com/consumer/manuals/cameras/OM-3_MANUAL_EN.pdf#page=325">RAW Data Edit (pp. 325–327)</a></p>
    </section>`,
}
