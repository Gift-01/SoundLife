# Lifesound Production — Homepage Design Specification

**Status:** Approved as written on 22 December 2026. Implementation follows section 10.
**Direction:** Premium Technical Hybrid
**Scope:** The homepage (`src/app/page.tsx`) plus the shared header and footer it uses.

This specification is grounded in what the repository already holds: the content in `src/data/*`, the policies in `src/data/policies.ts`, the four audio files in `public/audio/`, and the existing components. Where the brief and the repository disagree, or where information is missing, that is called out rather than filled in.

> **Placeholder rule used throughout:** anything marked **[PLACEHOLDER]** is not genuine company content. It must render with a visible "Placeholder" label in the interface and be replaced before launch. Nothing in this document invents clients, projects, testimonials, statistics, years of experience or package inclusions.

---

## Contents

1. Design concept and rationale
2. Design system
3. Layout system and breakpoints
4. Section-by-section specification (12 sections)
5. Component breakdown
6. Interaction and animation specification
7. Photography and visual assets
8. Accessibility
9. Content requirements and missing information
10. Implementation order
11. Decisions needing approval

---

## 1. Design concept and rationale

### Concept: "The Console and the Room"

A sound engineer's work has two halves: the precise, technical half (the console, the meters, the waveform) and the human half (the singer, the congregation, the audience in the room). The homepage alternates between those two registers:

- **The room** — large authentic photography, warm ivory surfaces, generous editorial typography. This is where the visitor recognises their own situation: a song, a church service, an event, a building.
- **The console** — precise grids, hairline rules, real waveforms drawn from real audio, tabular numbers and timecodes. This is where Lifesound proves its competence.

Copper is the "signal light": it appears only where something is live or actionable (a primary button, the playhead, the active navigation item, focus). If copper is everywhere, nothing reads as live.

### Why this direction suits the business

| Business objective | Design response |
|---|---|
| Prove audio skill on a website, which is a visual medium | The audio showcase sits directly after the hero, and every waveform on the page is drawn from playable audio. |
| Serve four very different client groups equally | The hero's service indicators, the About section's client list and the final CTA's "Start from your situation" links each route the four groups to the right service. |
| Convert interest into enquiries, not confused bookings | Every CTA says "enquiry", "project" or "quote". The process section states plainly that an enquiry is not a booking. |
| Look established without inflating claims | Credibility comes from craft (typography, real audio, honest labels), not from invented numbers or logos. |

### Design principles

1. **Real or labelled.** Every image, sound, project and quote is either genuine or visibly labelled as a placeholder or demonstration.
2. **One accent, used with intent.** Copper marks action and playback, nothing else.
3. **Rules, not boxes.** Prefer hairline dividers and editorial columns to stacks of rounded, shadowed cards. Cards are used only where the content is genuinely a discrete, comparable object (services, projects, packages).
4. **Use the width.** Desktop layouts use a 1160px content width with asymmetric two-column compositions. No narrow single-column desktop sections.
5. **Calm motion.** Animation explains state (playing, open, selected). It never decorates.

### Challenges to the brief

These are recommendations; the brief's own choice stays the default until you decide (see section 11).

1. **Navigation CTA label.** "Book a Service" implies an instant, confirmed booking, which contradicts the brief's rule that an enquiry is not a booking. Recommendation: use **"Start a Project"** in the navigation, matching the hero's primary CTA. One label for one action.
2. **Copper buttons fail contrast.** White text on Muted Copper is 3.51:1 and charcoal on copper is 4.30:1; both fail WCAG AA (4.5:1) at button text sizes. Recommendation: add one darker copper shade for filled buttons and copper text (details in 2.1). The brand copper stays for everything that isn't text.
3. **Portfolio filters on the homepage.** With 3 featured projects, filters add interaction without value. Recommendation: no filters on the homepage until there are at least 6 real projects; filters live on `/portfolio`.
4. **Placeholder sections at launch.** A homepage showing three "Placeholder" testimonials or projects tells visitors the business has no track record. Recommendation: the Portfolio and Testimonials sections render only when genuine content exists (at least 3 projects; at least 2 testimonials). Labelled placeholders appear in development so the layout can be built and reviewed.
5. **"Before and after" audio.** The only audio in the repository was generated for the website and is not client work. A sample mix and a sample master exist, so a genuine A/B comparison of playable audio is possible, but it must be labelled "Demonstration audio created for this website". Real before/after material, such as a raw multitrack against the finished mix with the client's permission, should replace it.
6. **Section order (minor).** The brief places Testimonials between Pricing and How It Works. Pricing → Process → Testimonials → Final CTA would answer "how do I buy this?" immediately after "what does it cost?", and put social proof right before the ask. This is optional; the spec below follows the brief's order.

---

## 2. Design system

### 2.1 Colour

> **Updated 28 December 2026:** the official logo replaced copper with cyan, and the warm neutrals
> (ivory, stone, warm charcoal) became cool ones. The palette at the top of `src/app/globals.css` is the
> current source; the colours below are kept for history.

#### Brand palette (as supplied)

| Token | Name | Hex | Role |
|---|---|---|---|
| `--ivory` | Warm Ivory | `#F6F5F1` | Primary page background |
| `--stone` | Soft Stone | `#E9E6DE` | Alternate section backgrounds |
| `--copper` | Muted Copper | `#B77B59` | Accent for non-text elements: playhead, progress, active indicators, icons, rules |
| `--charcoal` | Deep Charcoal | `#252722` | Headings, body text, footer background |
| `--white` | Pure White | `#FFFFFF` | Cards, players, form surfaces |
| `--grey` | Muted Grey | `#B8B5AD` | Borders and secondary elements (never text on light surfaces) |

#### Functional additions (derived, needed for accessibility)

| Token | Hex | Why it is needed |
|---|---|---|
| `--copper-strong` | `#8F5A3C` | Filled primary buttons (white text 5.68:1) and copper text on ivory (5.21:1). It is the brand copper darkened, not a new hue. |
| `--copper-soft` | `#D19A7A` | Copper text and accents on the charcoal footer (6.19:1). |
| `--text-muted` | `#5F615A` | Secondary text: 5.76:1 on ivory, 5.04:1 on stone. |
| `--hairline` | `rgb(37 39 34 / 12%)` | Section and list dividers. |
| `--input-border` | `#8F8C85` | Form field outlines, which need 3:1 against their surface. |

#### Measured contrast

| Pair | Ratio | Use |
|---|---|---|
| Charcoal on ivory | 13.83 | All text |
| Charcoal on stone | 12.10 | All text |
| Text-muted on ivory / stone | 5.76 / 5.04 | Secondary text |
| White on copper-strong | 5.68 | Primary buttons |
| Copper-strong on ivory | 5.21 | Text links, active nav label (optional) |
| Copper on ivory / white | 3.21 / 3.51 | Non-text only (≥3:1 for UI graphics): playhead, progress bar, indicators |
| White on copper | 3.51 | **Fails for text.** Do not use. |
| Charcoal on copper | 4.30 | **Fails for normal text.** Do not use for button labels. |
| Muted grey on ivory | 1.88 | Decorative borders only. Never text, never the only boundary of a control. |
| Ivory on charcoal | 13.83 | Footer text |
| Muted grey on charcoal | 7.36 | Footer secondary text |
| Copper-soft on charcoal | 6.19 | Footer links on hover, footer accents |

#### Colour rules

- Section backgrounds are only ivory, stone, white (inside components) and charcoal (footer). No copper or gradient section backgrounds.
- Copper appears at most in: primary buttons, the active navigation indicator, playheads and progress, focus rings, small index numerals and the selected filter or toggle. If a screen shows copper in more than about four places at once, remove some.
- Placeholder labels use charcoal on a stone chip with a dashed border, not a colour, so they are understood without colour vision.

### 2.2 Typography

**Families:** Manrope (headings, numerals in prices) and Inter (body, UI, timecodes). Both are loaded with `next/font/google`, replacing the current Sora and DM Sans in `src/app/layout.tsx`. Use Inter's `tabular-nums` feature for prices, timecodes and step numbers.

**Weights loaded:** Manrope 600, 700. Inter 400, 500, 600. Nothing else.

| Style | Family / weight | Desktop (≥1024) | Mobile (<640) | Line height | Tracking | Use |
|---|---|---|---|---|---|---|
| Display | Manrope 700 | 68px (4.25rem) | 40px (2.5rem) | 1.04 | -0.035em | Hero H1 only |
| H2 | Manrope 700 | 48px (3rem) | 32px (2rem) | 1.1 | -0.03em | Section headings |
| H3 | Manrope 600 | 24px (1.5rem) | 21px (1.3125rem) | 1.25 | -0.015em | Card titles, sub-headings |
| H4 | Manrope 600 | 19px (1.1875rem) | 18px | 1.3 | -0.01em | List titles, package names |
| Price | Manrope 700 | 44px | 36px | 1 | -0.03em | Pricing amounts |
| Lead | Inter 400 | 20px (1.25rem) | 18px | 1.55 | 0 | Hero and section intros |
| Body | Inter 400 | 17px (1.0625rem) | 16px | 1.65 | 0 | Paragraphs |
| UI | Inter 500 | 15px | 15px | 1.4 | 0 | Navigation, buttons, filters |
| Small | Inter 400 | 14px | 14px | 1.5 | 0 | Meta, captions, card details |
| Label | Inter 600 | 12px | 12px | 1.3 | 0.12em, uppercase | Eyebrows, categories, badges (sparingly) |

Fluid sizes use `clamp()` between the mobile and desktop values, for example Display `clamp(2.5rem, 1.45rem + 3.4vw, 4.25rem)` and H2 `clamp(2rem, 1.5rem + 1.6vw, 3rem)`.

**Rules:**
- One H1 per page (the hero). Every section has exactly one H2.
- Headings use `text-wrap: balance`; paragraphs use `text-wrap: pretty`.
- Body text measure: 60 to 72 characters (about 620 to 680px at 17px).
- Eyebrows (small uppercase labels above H2s) are used as a technical index, such as `01 — Showcase`, only on sections where it helps navigation. Not on every section.

### 2.3 Spacing

Base unit 4px. Scale (in px): `4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 120`.

| Token | Mobile | Tablet | Desktop | Use |
|---|---|---|---|---|
| `section-y` | 72 | 96 | 120 | Top and bottom padding of each section |
| `section-head-gap` | 32 | 40 | 56 | Section heading block to content |
| `stack-lg` | 24 | 32 | 40 | Between major blocks inside a section |
| `stack-md` | 16 | 16 | 24 | Heading to paragraph, paragraph to actions |
| `stack-sm` | 8 | 8 | 12 | Label to title, title to meta |
| `grid-gap` | 16 | 24 | 32 | Card grids |
| `card-pad` | 20 | 24 | 32 | Inside cards and the player |

The hero uses its own top padding (desktop 72, mobile 40) so it doesn't feel empty.

### 2.4 Shape, borders and elevation

- **Radius:** 4px for buttons, inputs, chips and badges. 8px for cards, media and the player. Fully round only for circular play buttons. No pill-shaped buttons.
- **Borders:** 1px `--hairline` for dividers; 1px `--grey` for card outlines on ivory; cards on stone use a white fill with no border.
- **Shadows:** none by default. One shadow is allowed: the open mobile menu and dropdowns (`0 12px 32px rgb(37 39 34 / 12%)`). The sticky header gains a hairline bottom border on scroll, not a shadow.
- **Iconography:** Lucide (already installed), 1.5px stroke, 20px in UI and 24px in service indicators. Icons support labels; they never replace them.

### 2.5 Buttons and links

| Variant | Style | Use |
|---|---|---|
| Primary | `--copper-strong` fill, white text, 4px radius; hover darkens to `#7E4F35` | One per view: Start a Project |
| Secondary | Transparent, 1px charcoal border, charcoal text; hover is a stone fill | Explore Our Work, Contact Us, card enquiries |
| Text link | Charcoal text, 1px copper underline offset 4px; hover thickens the underline to 2px | Learn more, see all |
| Icon (play) | 48px circle, charcoal fill, ivory icon; when playing, copper ring | Audio |

Sizes: default height 48px with 20px horizontal padding; small 40px (cards, still a 40px visual with a 44px hit area). Labels are sentence case, Inter 500 at 15px.

---

## 3. Layout system and breakpoints

### Breakpoints (Tailwind defaults, already in the project)

| Name | Range | Columns | Gutter | Side padding |
|---|---|---|---|---|
| Mobile | < 640px | 4 | 16px | 20px |
| Large mobile | 640–767px | 4 | 16px | 24px |
| Tablet | 768–1023px | 8 | 24px | 32px |
| Desktop | 1024–1279px | 12 | 24px | 40px |
| Wide | ≥ 1280px | 12 | 32px | 40px (content width capped) |

### Containers

| Container | Max width | Use |
|---|---|---|
| `content` (default) | 1160px | All sections |
| `wide` | 1280px | Hero image bleed and the audio player panel |
| `prose` | 680px | Long paragraphs |

`Container` currently uses `max-w-7xl` (1280px). It becomes 1160px plus side padding, with a `size="wide"` option.

### Desktop composition patterns

- **Split 6/6 or 7/5** for hero, About and Final CTA: text on one side, image or actions on the other.
- **Heading rail 4/8** for editorial sections (Why Choose, How It Works): the H2 and intro sit in a left column that stays in view (`position: sticky`) while the content scrolls in the right column.
- **Grid 2 / 3** for cards: services in 2 columns, projects, packages and testimonials in 3.

---

## 4. Section-by-section specification

### Page rhythm

| # | Section | Background |
|---|---|---|
| 1 | Navigation | Ivory (sticky) |
| 2 | Hero | Ivory |
| 3 | Audio Showcase | Stone |
| 4 | About Lifesound | Ivory |
| 5 | Services | Stone, white cards |
| 6 | Portfolio | Ivory |
| 7 | Why Choose Lifesound | Ivory, with a hairline above |
| 8 | Pricing | Stone, white cards |
| 9 | Testimonials | Ivory |
| 10 | How It Works | Ivory, with a hairline above |
| 11 | Final CTA | Stone |
| 12 | Footer | Charcoal |

Two adjacent ivory sections are always separated by a full-width hairline. Stone alternates often enough to pace the page without becoming stripes.

---

### Section 1 — Navigation

**Purpose:** Orientation and a constant route to enquiry.

**Content:** Logo · Home · About · Services · Our Work · Pricing · Contact · CTA (recommended label "Start a Project"; brief label "Book a Service").
Note: `mainNavigation` in `src/data/site.ts` says "Our Works"; change it to "Our Work".

**Layout**
- Desktop: 72px tall, `content` container. Logo left; links centred in the remaining space (gap 4px, each link 44px tall with 12px horizontal padding); CTA right (primary, height 44px).
- Tablet and mobile (< 1024px): 64px tall. Logo left; CTA (small) and menu button right. Below 400px the CTA hides from the bar and moves into the menu.

**Visual hierarchy:** Logo, then CTA, then links. Links are Inter 500 at 15px in charcoal; the CTA is the only copper on the bar.

**Active state:** The current page link carries `aria-current="page"`, weight 600 and a 2px copper bar under the label (inset to the text width). Hover shows a 1px charcoal underline. Because the homepage sections link to separate pages, there is no scroll-spy.

**Mobile menu:** A full-height sheet from the right (existing `sheet.tsx` and `MobileNav.tsx`), ivory background. Links at 24px Manrope 600 with 56px rows and hairline dividers. Primary CTA full-width at the bottom, followed by contact shortcuts (email, WhatsApp) when those details exist.

**Interactions**
- Sticky at the top. Transparent hairline at rest; a hairline bottom border appears after 8px of scroll (150ms).
- The menu button is labelled "Open menu" / "Close menu" with `aria-expanded`. The sheet traps focus, closes on Escape and on link selection, and returns focus to the button.
- Sections that are anchor targets use `scroll-margin-top: 88px` so the sticky header doesn't cover their headings.

---

### Section 2 — Hero

**Purpose:** In five seconds, say what Lifesound does, who it serves and what to do next.

**Content**
- H1: "Sound that moves. Engineering that delivers." (set as two lines)
- Lead: "Professional audio production and sound engineering for music, live events, churches and organisations."
- Primary CTA: Start a Project → `/booking`
- Secondary CTA: Explore Our Work → `/portfolio`
- Service indicators (four): Mixing & Mastering · Live Sound · Multitrack Recording · Audio Systems. Each links to its service card on the page (`#service-mixing-mastering` and so on).
- Photograph: an authentic Lifesound image (preferred subject: an engineer's hands on a console during a live event, with the room visible behind).

**Layout — desktop (≥1024px)**
- 12-column grid. Text in columns 1–6 (max 620px). Photo in columns 7–12, bleeding to the `wide` container edge, aspect 4:5, 8px radius.
- Height: content-driven, between 600px and 760px. Not 100vh.
- Vertical order: H1 → 24px → lead (max 560px) → 40px → CTA row (gap 12px) → 48px → hairline → 20px → service indicators in a 2×2 grid (or a single row at ≥1280px).
- Each indicator: a 24px Lucide icon in charcoal, the label in Inter 500 15px, and an arrow that appears on hover. Hairlines separate them, so they read as an index, not as badges.

**Layout — tablet:** Single column. Text first (max 620px), then the photo full-width at 16:10, then the indicators in a 2×2 grid below the photo.

**Layout — mobile:** H1 at 40px, lead at 18px, full-width stacked CTAs (primary first), then the photo at 4:3, then the indicators as a vertical list of four 56px rows with hairlines. The photo comes after the CTAs so the action is above the fold on a 667px-tall screen.

**Visual hierarchy:** H1 → primary CTA → photo → lead → secondary CTA → indicators.

**Fallback when no hero photograph exists:** Use the existing multitrack visual (`HeroSession`'s four-track waveform) as the right-hand composition, drawn from real stem data. It must not be presented as a photograph, and it must not duplicate the Audio Showcase player directly below: in this fallback it is static (no play button), with a "Listen below ↓" link to Section 3.

**Interactions:** CTA hover and focus states; indicator hover moves the arrow 4px to the right. On load the H1, lead and CTAs fade up once (see section 6). The photo is `preload`ed with no animation.

---

### Section 3 — Audio Showcase

**Purpose:** Proof by ear. This is the only section a competitor's stock website cannot fake.

**Heading:** "Hear the Difference."
**Intro (proposed):** "Switch between the mix and the master while it plays. Same moment, same song, different finish."

**Available audio (all generated for the website, not client work):**

| File | Content |
|---|---|
| `sample-mix.wav` | Mix (10s) |
| `sample-master.wav` | Master of the same piece (10s) |
| `sample-live-recording.wav` | Live recording sample (10s) |
| `sample-live-sound.wav` | Live sound sample (10s) |

**Component: A/B comparison player** (new, built on the existing `Waveform` and `claimPlayback`)
- A white panel (8px radius, 32px padding) in the `wide` container.
- Top row: track title ("Demonstration track"), a **Mix / Master** segmented toggle, and the label **"Demonstration audio created for this website — not client work"** as a visible chip.
- Centre: a large waveform (desktop 160px tall, mobile 96px) drawn from `waveforms.sampleMix` or `sampleMaster`. Played portion in charcoal; unplayed at 25% charcoal; copper playhead 2px wide.
- Bottom row: play/pause (48px circle), elapsed and total time (`0:04 / 0:10`, tabular numbers), and a loop indicator (on by default, because the clips are 10 seconds).
- **Switching** from Mix to Master keeps the current time: both files are preloaded once the user first presses play, and the inactive one is muted and kept in sync. The waveform cross-fades between the two shapes over 200ms, so the change in density is visible as well as audible. This is the "aha".
- Beneath the panel, a row of two smaller "More samples" players (Live recording, Live sound): a play button, a compact waveform, the title and time, with the same demonstration label.

**Layout**
- Desktop: the H2 and intro on the left (4 columns), with a short note on the right (8 columns) explaining what to listen for: "Listen for the low end and the overall loudness." Below, the full-width player; below that, the two small players side by side.
- Tablet: heading stacked above the player; the small players side by side.
- Mobile: the toggle becomes full-width above the waveform (two 44px segments); the small players stack.

**Visual hierarchy:** waveform → play button → toggle → heading.

**Interactions**
- No autoplay. Audio loads only on the first press (`preload="none"`), to protect mobile data.
- Only one player on the page plays at a time (the existing `claimPlayback` in `src/lib/audio.ts`).
- The waveform is a seek control: click or drag to seek; with keyboard focus, ←/→ seeks 1 second, Home/End jumps to the start or end, and Space toggles play.
- While loading, the play button shows a spinner ring (copper) and the label "Loading".

**Later:** When genuine before/after material is supplied with the client's permission (raw vs mixed, or the stems alone vs the finished mix), it replaces the demonstration and the label changes to the project credit.

---

### Section 4 — About Lifesound

**Purpose:** Establish who Lifesound is and show each client group that it belongs here.

**Heading:** "From a single vocal to a full room, we make it sound right."
**Body:** The existing approved introduction from `src/data/about.ts` and `CompanyIntro.tsx` (audio production and sound solutions company; mixing and mastering, live sound, multitrack recording, systems; serving clients in Nigeria and internationally). No founding year, team size or statistics until they are supplied.

**Client groups block:** Four rows, each with the group name and the services that fit it. These pairings come from the existing service descriptions:

| Client group | Relevant services |
|---|---|
| Recording artists and musicians | Mixing and mastering, multitrack recording |
| Churches and ministries | Live sound, multitrack recording, audio systems |
| Event organisers | Live sound, multitrack recording |
| Businesses and organisations | Audio systems, live sound |

Each service name links to its card in Section 5.

**Layout**
- Desktop: 5/7 split. Left: a portrait photograph at 4:5 (preferably a team or founder photograph at work) **[PLACEHOLDER until supplied]**. Right: the H2, then the body (max 620px), then the four-row client table with hairlines, then the text link "About the company" → `/about`.
- Tablet: the H2 full-width, then a 1:1 split of photo and body, then the table full-width.
- Mobile: H2 → body → photo at 4:3 → client rows (each row stacks the group name over its services) → link.

**Visual hierarchy:** H2 → photo → client rows → body.

**Interactions:** Hover underlines the service links. No other motion.

---

### Section 5 — Services

**Purpose:** Let every visitor identify their service and take the next step for it.

**Heading:** "Complete Audio Solutions."
**Intro:** "From studio production to live sound and professional audio installations, we bring clarity, precision and expertise to every project."

**Cards (copy as in the brief; it matches `src/data/services.ts` in substance):**

| Service | Enquiry CTA | Learn more → | Extra line |
|---|---|---|---|
| Music Mixing and Mastering | "Enquire about a mix" → `/booking?service=mixing-mastering` | `/services#mixing-mastering` | "From $250 per song · Attach MP3 or WAV with your enquiry" |
| Live Sound Reinforcement | "Enquire about an event" → `/booking?service=live-sound` | `/services#live-sound` | "Quoted per event" |
| Live Multitrack Recording | "Enquire about a recording" → `/booking?service=live-recording` | `/services#live-recording` | "Quoted per session" |
| Audio Systems Consultation and Installation | "Enquire about a system" → `/booking?service=audio-systems` | `/services#audio-systems` | "Quoted per project" |

"Quoted per …" follows the package units in `pricing.ts` (event day, session, none for systems: "per project" needs confirmation).

**Card anatomy:** image (3:2, 8px top radius, full-bleed in the card) → 24px → index numeral in copper ("01") with the title as H3 → 12px → description (Body, text-muted, max 3 lines) → 16px → extra line (Small) → 24px → actions row: secondary button (enquiry) and a text link (Learn more), left-aligned. White fill on the stone section, no border, no shadow. Each card has `id="service-<id>"` for the hero indicators.

**Layout**
- Desktop: the heading on a 6/6 split with the intro on the right, aligned to the H2's baseline. A 2×2 grid with a 32px gap; all four cards are equal height, with the actions pinned to the bottom.
- Tablet: 2×2 with a 24px gap; image 16:10.
- Mobile: single column. The image drops to 16:9; the actions stack, with the enquiry button full-width and Learn more underneath.

**Visual hierarchy:** image → title → enquiry button → description → Learn more.

**Interactions:** The card is not one big link (two actions sit inside it). On hover, the image scales to 1.02 over 400ms, clipped. Buttons have their standard states.

**Imagery:** an authentic photograph per service (list in section 7). Until then, a technical illustration per service drawn in charcoal line work on stone (the existing `ServiceVisual.tsx` is the place for it): a waveform for mixing, a stage and loudspeaker plot for live sound, stacked tracks for multitrack, and a room plan with coverage arcs for systems.

---

### Section 6 — Portfolio

**Purpose:** Show real, verifiable work and let visitors hear it.

**Heading:** "The Work Speaks for Itself."
**Action:** "View all work" text link → `/portfolio` (top right on desktop; bottom on mobile).

**Content per project (from the `Project` type):** artwork or photograph, category label (Label style), title (H3), artist, client or venue (Small, text-muted), description (2 lines, clamped), and an inline player when `audio` exists (play button, compact waveform, time). Audio Systems projects show the installation photograph and no player.

**Rules**
- Only projects with `featured: true` and `isPlaceholder: false` appear in production. Show 3 (one row), at most 6.
- In development, placeholder projects render with a dashed outline and a "Placeholder project" chip. **The sample audio is not attached to placeholder project cards**: generated audio on a card titled as a project reads as client work. The demonstration audio lives only in Section 3.
- Stock photography is never used on a project card.
- If fewer than 3 genuine projects exist, the section does not render (decision 11.4).

**Filters:** Not on the homepage while it shows 6 or fewer projects (see Challenge 3). The `/portfolio` page has category filters (All, Mixing, Mastering, Live Recording, Live Sound, Audio Systems) as a single-select toggle group.

**Layout**
- Desktop: a 3-column grid with a 32px gap. Media 4:3 when there is a photograph; square artwork for releases.
- Tablet: 2 columns; a third item spans the full width as a horizontal card (media left, text right).
- Mobile: single column; or, if there are 4 or more items, a horizontal scroll-snap row with the next card peeking 32px. Recommendation: single column until there are 4 or more items.

**Visual hierarchy:** media → title → play → category → description.

**Interactions:** The card title links to the project on `/portfolio#<id>`. The play button only toggles audio (it is a separate control, not inside the link). The playhead and keyboard behave as in Section 3.

---

### Section 7 — Why Choose Lifesound Production?

**Purpose:** Turn general trust into specific reasons, without unverifiable claims.

**Heading:** "Why Choose Lifesound Production?"
**Content:** The six differentiators from the brief, using the existing copy in `WhyChooseUs.tsx` (approval needed, see section 9):

1. Professional engineering experience
2. Attention to detail
3. Quality-focused production
4. Reliable project delivery
5. Technical expertise
6. Client-focused service

**Layout — editorial, no cards**
- Desktop: a 4/8 heading rail. The left column holds the H2 and a one-line intro, sticky at `top: 120px`. The right column holds a 2×3 list: each item has a copper index numeral ("01") in Label style, the title (H4) and two lines of text-muted body, with a hairline above each item. 40px column gap; 32px row padding.
- Tablet: the H2 full-width above; the 2-column list below.
- Mobile: a single-column list with hairlines and the numerals inline before the titles.

**Optional enhancement:** a slim authentic detail photograph (21:9, such as console faders) spanning the right column beneath the list. Only if a real image exists; otherwise omit.

**Visual hierarchy:** H2 → item titles → numerals → text.

**Interactions:** None beyond the one-time reveal of the list.

---

### Section 8 — Pricing

**Purpose:** Make mixing and mastering prices transparent and easy to compare, and route every other service to a quotation.

**Heading:** "Packages to Get Started."
**Intro (proposed):** "Mixing and mastering are priced per song. Live sound, recording and installations are quoted for each project."

**Comparison data — only what the repository and policies state:**

| Row | Standard Mix | Mix + Master Bundle | Express Mix Bundle |
|---|---|---|---|
| Price | **$250** per song | **$300** per song | **$400** per song |
| What it is | A full stereo mix of your recorded tracks | Mixing and mastering together, from recorded tracks to finished song | For urgent releases that cannot wait for the standard queue |
| Song length | Up to 10 minutes | Up to 10 minutes | Up to 10 minutes |
| Before work starts | — **[CONFIRM: see 9.2]** | 7-day waiting period after files are received and the deposit is paid | 24-hour waiting period after files are received and the deposit is paid |
| Turnaround | Typically 5 business days per song | **[CONFIRM]** | 2 to 3 working days per song |
| Revisions | **[CONFIRM: 2 or 3]** included; then $50 each; requests within 7 days of receiving the mix | Same | Same |
| Delivered | WAV for distribution, MP3, standard stems (on full payment) | Same | Same |

The sources: `pricing.ts` for the packages, and the Terms, Refund and Revision policies in `policies.ts` for the rest.

**Limitations (shown once, under the cards, as a compact list):** from `extraCharges` in `pricing.ts`:
- Songs over 10 minutes: $20 for each extra minute
- Songs of 20 minutes or longer: charged as two songs
- Replacing audio files after mixing has started: $10 per file
- Revisions beyond those included: $50 each

Plus: "A deposit is required before work begins. Final files are delivered on full payment." (Refund policy.) A link reads "Read the revision and delivery policies".

**Quotation strip:** below the limitations, a full-width white band split into three: Live Sound · Multitrack Recording · Audio Systems, each with "Quoted for each project" and a "Request a quote" secondary button → `/booking?service=<id>`.

**Card anatomy:** package name (H4) → price (Manrope 700, 44px, tabular) with "per song" (Small) → description → hairline → comparison rows as a definition list (label in Small text-muted, value in Body) → CTA "Enquire about this package" (secondary) → `/booking?package=<id>`.
- The rows use CSS subgrid so each row aligns across all three cards; this is what makes comparison easy.
- No "Most popular" badge: there is no data to support one. If you name a recommended package, the card gets a 2px charcoal top border and a "Recommended" label, nothing louder.

**Layout**
- Desktop: the heading on a 6/6 split with the intro; 3 cards in a row (32px gap); limitations in 2 columns below; then the quotation strip.
- Tablet: the 3 cards stay side by side down to 900px with 20px padding; below 900px they stack as on mobile. No horizontal scrolling: comparison needs every card visible.
- Mobile: cards stack, full-width, each keeping its row labels so it reads on its own.

**Visual hierarchy:** price → package name → turnaround and waiting rows → CTA → limitations.

**Interactions:** Button states only. The `NGN/USD` currency switch that exists elsewhere is **not** shown on the homepage, because no NGN prices are published (`defaultCurrency` is USD with NGN null).

**Note on the "Mastering" package ($75):** it exists in `pricing.ts` but not in the brief's three. Recommendation: one line under the cards: "Already mixed? Mastering only is $75 per song." (Decision 11.6.)

---

### Section 9 — Testimonials

**Purpose:** Social proof from each client group.

**Heading:** "What Clients Say."

**Content per testimonial:** the quote (Lead size, Manrope 600 for the opening sentence is optional), the client's name (H4 size, Inter 600), and the client category (Label style: "Recording artist", "Church or ministry", "Event organiser", "Organisation"). Optional: the project or service it refers to, and a link to that project.

**Current data:** three placeholders in `src/data/testimonials.ts` (`isPlaceholder: true`). They render in development with a dashed border, a "Placeholder testimonial" chip and their placeholder wording ("A quote from … will go here."). They must never be styled as real quotes (no large quotation marks, no names).

**Layout**
- Desktop: 3 columns, no card boxes: each testimonial sits between hairlines with a 3px copper rule above the quote (24px long). If there are exactly 1–2 real testimonials: one large featured quote (8 columns) and, if a second exists, a smaller one (4 columns).
- Tablet: 2 columns; the third spans the full width.
- Mobile: single column with hairlines. No carousel: carousels hide content and add controls.

**Visual hierarchy:** quote → name → category.

**Interactions:** none.

**Launch rule:** hidden until at least 2 genuine testimonials exist, each with the client's permission (decision 11.4).

---

### Section 10 — How It Works

**Purpose:** Remove uncertainty about what happens after an enquiry, and set the expectation that an enquiry is not a booking.

**Heading:** "A Straightforward Process."

**Steps (brief wording, with detail drawn from the policies):**

| # | Step | Detail |
|---|---|---|
| 1 | Submit an enquiry | Choose the service that fits. For mixing and mastering, you can attach MP3 or WAV files. |
| 2 | Tell us about your project | Your song, event or space: dates, scope and anything we should hear or see. |
| 3 | We review the requirements | Lifesound checks the details and asks questions if anything is unclear. |
| 4 | Receive a quotation | A clear price and timeline for the agreed scope. |
| 5 | Approve the project | Accept the quotation and pay the deposit. Your project is confirmed at this point. |
| 6 | Production and delivery | Work begins, you review and request revisions, and final files are delivered on full payment. |

Steps 5 and 6 use the deposit and payment terms in the Refund policy. Step 1 response time ("We reply within …") is omitted until a response time is confirmed.

**The booking notice (required):** a distinct callout placed between step 2 and step 3 on desktop, and right after the list on mobile:
> **An enquiry is not a booking.** Your date or slot is confirmed only after you approve the quotation and the deposit is received.

Style: white surface, 1px charcoal left border 3px wide, an info icon, Body text. Not copper, not red.

**Layout**
- Desktop: a 4/8 heading rail (as Section 7). The right column holds a numbered grid of 2 columns × 3 rows, read left to right, row by row. Each step has a large index numeral (Manrope 700, 32px, charcoal), the title (H4) and the detail (Body, text-muted), with a hairline above. No scroll-linked highlighting of the "current" step.
- Tablet: the heading above; 2 columns of steps.
- Mobile: a vertical timeline: numerals in a 32px left column joined by a 1px vertical line; title and detail to the right.

**Visual hierarchy:** step titles → numerals → the notice → details.

**Interactions:** none beyond the reveal. CTA at the end: text link "Start your enquiry" → `/booking`.

---

### Section 11 — Final CTA

**Purpose:** Convert. Give each client group a one-click start.

**Heading:** "Tell Us What You're Working On."
**Supporting text:** "Share the details of your song, event or space, and let us help you find the right audio solution."
**Buttons:** Start a Project (primary) → `/booking`; Contact Us (secondary) → `/contact`.

**"Start from your situation" links (recommended):** four text links that pre-select the service:
- "I have a song to mix or master" → `/booking?service=mixing-mastering`
- "I'm planning an event" → `/booking?service=live-sound`
- "I want a performance recorded" → `/booking?service=live-recording`
- "I need a sound system for a space" → `/booking?service=audio-systems`

**Layout**
- Desktop: a 7/5 split on stone. Left: the H2 (at H2 size, max 620px), the supporting text and the two buttons. Right: the four situation links as a hairline-divided list with arrows. A faint full-width waveform (drawn from `waveforms.sampleMix`, 8% charcoal, 64px tall) sits along the bottom edge of the section as the only decoration.
- Tablet: stacked; the situation links in 2 columns.
- Mobile: stacked; full-width buttons; situation links as 56px rows.

**Visual hierarchy:** H2 → primary button → situation links → secondary button.

**Interactions:** the arrows on the situation links shift 4px on hover.

---

### Section 12 — Footer

**Purpose:** Reference and reassurance: contact, services, policies, legal.

**Background:** charcoal `#252722`, ivory text, muted grey for secondary text, `--copper-soft` for link hover and a single 24px copper rule above the column headings.

**Content**
- Logo (ivory version) and description: "Professional audio production and sound engineering for music, live events, churches and organisations." plus the coverage line "Serving clients in Nigeria and internationally." (from `site.ts`).
- Navigate: Home, About, Services, Our Work, Pricing, Contact, FAQ.
- Services: the four services, linking to `/services#<id>`.
- Contact: email, phone, WhatsApp and address. **All are currently null in `site.ts`.** Each null value is omitted in production; in development the existing `PlaceholderNote` shows what is missing.
- Social: Instagram, YouTube, Facebook. **URLs are null**; omit until supplied. Icons with visible or `aria-label` names.
- Policies: Terms, Privacy, Refunds and Cancellations, Revision Policy, Project Delivery Policy (`policyNavigation`).
- Business information: **[CONFIRM]** registered business name, registration number (if you want it shown) and business hours.
- Bottom bar: "© {year} Lifesound Production. All rights reserved." (existing `CopyrightYear`) and the tagline.

**Layout**
- Desktop: a 4/8 split: brand block left; three link columns right (Navigate, Services, Contact & social). Policies and copyright in a bottom bar divided by a hairline (ivory at 14%).
- Tablet: brand full-width, then 3 columns.
- Mobile: brand; then Navigate and Services side by side (2 columns); then Contact full-width; then policies as a wrapped inline list; then copyright.

**Interactions:** link hover turns copper-soft with an underline. Focus rings use ivory outlines on charcoal.

---

## 5. Component breakdown

### Existing components to keep and restyle

| Component | Change |
|---|---|
| `layout/Container` | 1160px content width; add `size: "content" | "wide" | "prose"` |
| `layout/Section` | Add `tone: "ivory" | "stone"` (exists) plus a `divider` option for the hairline between ivory sections; responsive `section-y` padding |
| `layout/Section` → `SectionHeading` | Add an optional `eyebrow`, an `action` slot (such as "View all work") and a `layout: "stacked" | "split"` prop |
| `layout/Header`, `NavLinks`, `MobileNav` | Active state, scroll hairline, CTA label |
| `layout/Footer` | New column structure; hide null contact fields |
| `layout/Logo` | Ivory variant for the footer; swap for the official logo file when supplied |
| `layout/ButtonLink`, `ui/button` | Primary uses `--copper-strong`; add the `secondary` and `link` variants as specified |
| `layout/TextLink` | Copper underline style |
| `layout/PlaceholderNote` | Reused for every placeholder label |
| `portfolio/Waveform` | Reused for all waveforms; add a `progress` prop instead of clipping two copies |
| `portfolio/AudioPlayer` | Becomes `CompactPlayer` for cards; keyboard seeking |
| `portfolio/ProjectCard` | New anatomy; no audio on placeholders |
| `pricing/PricingCard` | Subgrid comparison rows |
| `sections/ServiceVisual` | The four technical illustrations |
| `sections/Testimonials`, `sections/FinalCta`, `home/*` | Restructured per section 4 |

### New components

| Component | Purpose |
|---|---|
| `home/AudioShowcase` | Section 3 |
| `audio/ABPlayer` | Synchronised two-source player with the Mix/Master toggle |
| `audio/useAudioPlayer` (hook) | Shared play/pause/seek/time logic for `ABPlayer` and `CompactPlayer`, with `claimPlayback` |
| `audio/WaveformScrubber` | The waveform as an accessible slider (`role="slider"`) |
| `home/ServiceIndicators` | Hero service index |
| `home/ServiceCard` | Section 5 card |
| `home/ClientGroups` | About section client/service table |
| `home/ProcessSteps` and `BookingNotice` | Section 10 |
| `pricing/QuoteStrip` | Quotation band for the other services |
| `ui/badge` | Category and placeholder chips (shadcn Badge, added by hand from the official source) |
| `ui/toggle-group` | Mix/Master toggle and portfolio filters (shadcn Toggle Group, Base UI version, added by hand) |
| `MediaFrame` | `next/image` wrapper with the aspect ratio, radius, illustration fallback and optional caption |

**shadcn/ui note:** the project uses the Base UI flavour of shadcn components (`@base-ui/react`). Badge and Toggle Group are copied by hand from the official Base UI component source, not installed with the CLI, consistent with the existing `ui/` folder.

### Content and type changes

- `SiteImage` gains `source: "lifesound" | "stock" | "illustration"` and optional `credit`. The portfolio only accepts `"lifesound"`; stock images carry a visible credit where the licence requires one.
- `site.ts`: "Our Works" → "Our Work"; add service anchors.
- No backend, database or new integrations.

---

## 6. Interaction and animation specification

### Motion tokens

| Token | Value | Use |
|---|---|---|
| `--ease-out` | `cubic-bezier(0.2, 0, 0, 1)` | Entrances, hovers |
| `--ease-in-out` | `cubic-bezier(0.4, 0, 0.2, 1)` | Toggles, cross-fades |
| `--dur-fast` | 150ms | Colour, underline, border |
| `--dur-base` | 200ms | Toggles, menu items, waveform cross-fade |
| `--dur-slow` | 400ms | Image hover scale, section reveals |

### Catalogue

| Element | Behaviour |
|---|---|
| Section reveal | Heading block and content group fade in and rise 12px, 400ms, once, when 15% is visible (`IntersectionObserver`). No per-card stagger beyond 60ms, and only for the 2–3 items in a row. |
| Hero entrance | H1, lead and CTAs fade up in sequence (0, 80, 160ms). The image does not animate. |
| Buttons | Background or border colour 150ms. No scale, no shadow. |
| Text links | Underline 1px → 2px, 150ms. |
| Arrows | Translate 4px right on hover, 200ms. |
| Service card image | Scale 1.02 on card hover, 400ms, clipped. |
| Header | Hairline fades in after 8px of scroll. |
| Mobile menu | Slides in from the right, 250ms ease-out; the backdrop fades to 40% charcoal. |
| Playhead | Follows `currentTime` with `requestAnimationFrame` while playing (as `HeroSession` does now). |
| Mix/Master switch | Waveform shapes cross-fade, 200ms; the audio switches instantly. |
| Play button | Icon swaps instantly; a copper ring appears while playing. |

**Not used:** parallax, scroll-jacking, auto-advancing carousels, animated gradients, continuously moving decorative waveforms, count-up numbers.

**Reduced motion:** with `prefers-reduced-motion: reduce`, reveals and transforms are off (content appears immediately); colour transitions remain; the playhead still moves, because it conveys state. The existing global rule in `globals.css` already shortens durations.

---

## 7. Photography and visual assets

There are currently **no photographs** in `public/images/`, and the `siteImages` and service `image` values are all null.

### Shot list (authentic Lifesound photography, in priority order)

| # | Use | Subject | Orientation and minimum size |
|---|---|---|---|
| 1 | Hero | Engineer at the console during a live event, with the room or stage visible | Portrait 4:5, 1600×2000 |
| 2 | About | Founder or team at work (not posed to camera) | Portrait 4:5, 1200×1500 |
| 3 | Service: Mixing and Mastering | Studio desk, monitors and DAW session | Landscape 3:2, 1800×1200 |
| 4 | Service: Live Sound | Front-of-house position or stage monitors during an event | 3:2, 1800×1200 |
| 5 | Service: Multitrack Recording | Stage box, recording interface or multitrack session on screen | 3:2, 1800×1200 |
| 6 | Service: Audio Systems | An installed system in a church or venue | 3:2, 1800×1200 |
| 7 | Portfolio | One image per real project: release artwork (with permission) or event/installation photographs | 4:3 or 1:1, 1600 on the long edge |
| 8 | Why Choose (optional) | Close-up detail: faders, patch bay, cable labelling | 21:9, 2400×1030 |

**Art direction:** natural or venue light; warm tones that sit well with ivory and copper; people at work rather than posing; real equipment, real rooms. Avoid heavy colour grading, neon stage wash and empty "stock studio" scenes. Process photographs consistently (slight warmth, lifted blacks no more than 3%).

### Stock photography rules

- Allowed only for the hero, About and service images, and only until authentic photographs exist.
- Never used in the portfolio or next to a testimonial, and never captioned or described as Lifesound's work, equipment, venue or client.
- Recorded in data with `source: "stock"` and a credit, so it can be found and replaced.
- Licensed for commercial web use.

### Illustrations and graphics

- Waveforms are always drawn from measured peak data (`src/data/waveforms.ts`) or computed from real audio. No invented waveforms.
- Service illustrations: charcoal line work, 1.5px stroke, on stone. Technical rather than cartoon (room plans, signal flow, track stacks).
- Logo: currently a text wordmark with a generated bar mark (`Logo.tsx`). An official logo in SVG (and an ivory version for the footer) is needed.

### Technical

- `next/image` for everything, with `sizes` set per layout; the hero image is `preload`ed. AVIF/WebP are served automatically.
- Supply originals at least 2× the displayed size. Alt text describes the scene ("Engineer adjusting the front-of-house console during a church service"), written per image.

---

## 8. Accessibility

Target: **WCAG 2.2 AA**.

- **Contrast:** use the measured pairs in 2.1. Copper is never used for text on light backgrounds except `--copper-strong`. White on brand copper is not used.
- **Keyboard:** every interactive element is reachable in a logical order; a "Skip to content" link exists (`layout.tsx`). The existing focus style (charcoal outline with a copper ring) stays.
- **Target size:** at least 44×44px for nav links, buttons, play buttons, toggles and footer links (24px minimum spacing where visually smaller).
- **Landmarks and headings:** `header`, `nav[aria-label="Main"]`, `main`, `footer`. One H1; one H2 per section with `aria-labelledby` on each `section`.
- **Navigation:** `aria-current="page"` on the active link; the menu button has `aria-expanded` and `aria-controls`; the sheet traps focus and restores it.
- **Audio:**
  - No autoplay, ever.
  - Play buttons are labelled with the track name ("Play demonstration track, mix version").
  - The waveform scrubber is `role="slider"` with `aria-valuemin`, `aria-valuemax`, `aria-valuenow` and `aria-valuetext="4 seconds of 10"`.
  - The Mix/Master toggle is a radio group (Toggle Group, single) with a visible label, and the change is announced through a polite live region ("Now playing: master").
  - Only one source plays at a time.
  - Short instrumental clips need no transcript; if spoken-word clips are added later, they need one.
- **Placeholders and status:** shown as text ("Placeholder"), not only by a dashed border or colour.
- **Motion:** respects `prefers-reduced-motion` (section 6).
- **Images:** meaningful `alt` for photographs; `alt=""` with `aria-hidden` for decorative waveforms and illustrations.
- **Forms (enquiry path):** out of scope for this page, but every CTA's destination label matches what happens ("enquiry", not "booking").
- **Zoom and reflow:** usable at 320px width and at 200% zoom with no horizontal scrolling, except deliberate scroll rows.

---

## 9. Content requirements and missing information

### 9.1 Missing information

| Item | Where it is needed | Current state |
|---|---|---|
| Authentic photographs | Hero, About, Services, Portfolio | None in the repository |
| Official logo (SVG, dark and light) | Header, footer | Text wordmark |
| Email, phone, WhatsApp, address | Footer, Contact | All `null` |
| Social media URLs | Footer | All `null` |
| Business information (registered name, registration number, hours) | Footer | Not supplied |
| Real projects (title, artist/client, category, description, artwork, audio, permission) | Portfolio | 5 placeholders |
| Real testimonials (quote, name, category, permission) | Testimonials | 3 placeholders |
| Genuine before/after audio (with permission) | Audio Showcase | Generated demonstration audio only |
| Company background, mission, vision, founder biography | About (homepage uses only the introduction) | Placeholders in `about.ts` |
| Approval of the "Why choose" copy | Section 7 | Existing draft copy |
| Typical response time to enquiries | How It Works step 1 (optional) | Not supplied |
| NGN prices | Pricing (currency) | USD only |

### 9.2 Conflicts and ambiguities in the supplied terms

1. **Included revisions:** the Refund policy says 3 and the Terms say 2 (`includedRevisions` is `null` in `policies.ts`). Pricing cannot state the number until this is settled.
2. **Waiting period wording:** the Terms say "The Standard Mix and Master Bundle includes a 7-day waiting period". This can be read as (a) the Mix + Master Bundle only, or (b) the Standard Mix *and* the Mix + Master Bundle. `pricing.ts` currently applies it to the bundle only.
3. **Mix + Master Bundle turnaround:** the waiting period is stated; the turnaround after it is not.
4. **Deliverables per package:** the Terms describe a "Master Pack" (WAV, MP3, standard stems) for all clients. Confirm that the Standard Mix (no mastering) delivers the same set.
5. **Instant booking:** the existing booking form offers an "instant" path for fixed-price packages (`canBookInstantly`). The brief says an enquiry never confirms a booking. Confirm whether instant booking should remain; this spec routes every homepage CTA to the quotation path either way.
6. **Mastering-only package ($75):** in the data, not in the brief.

### 9.3 Copy to be written or approved

- Audio Showcase intro and listening note (proposed in Section 3).
- Pricing intro (proposed in Section 8).
- Process step details (drafted in Section 10 from the policies).
- Final CTA situation links (proposed in Section 11).
- Footer description (proposed from the hero lead).
- Alt text for every photograph, once supplied.

---

## 10. Recommended implementation order

Each step ends in a reviewable state; the homepage stays working throughout.

1. **Foundations** — palette tokens and functional colours in `globals.css`; Manrope and Inter in `layout.tsx`; type scale utilities; spacing and section tokens; `Container` widths. Update button variants for contrast.
2. **Primitives** — `Section`, `SectionHeading`, `ButtonLink`, `TextLink`, `MediaFrame`, and hand-added shadcn `Badge` and `Toggle Group`.
3. **Header and footer** — active states, mobile sheet, scroll hairline, footer columns with null-safe contact data.
4. **Hero** — layout, service indicators, photograph or illustration fallback.
5. **Services** — `ServiceCard`, anchors, enquiry links, `ServiceVisual` illustrations.
6. **Audio Showcase** — `useAudioPlayer`, `WaveformScrubber`, `ABPlayer`, compact players. The riskiest interactive piece, built early enough to test on real phones.
7. **About** — split layout and client groups.
8. **Pricing** — subgrid comparison cards, limitations, quotation strip (once 9.2 items 1–4 are answered; until then they render as visible "To be confirmed").
9. **How It Works and Final CTA** — process steps, booking notice, situation links.
10. **Why Choose** — editorial list with sticky heading rail.
11. **Portfolio and Testimonials** — cards with placeholder handling and the launch rule.
12. **Motion pass** — reveals and hovers, reduced-motion check.
13. **QA** — keyboard and screen reader pass (NVDA and VoiceOver), contrast audit, 320px/768px/1024px/1440px checks, real-device audio test (iOS Safari is the strictest), `npm run lint`, `npm run typecheck`, `npm run build`, Lighthouse.

---

## 11. Decisions needing approval

| # | Decision | Recommendation |
|---|---|---|
| 11.1 | Navigation CTA label | "Start a Project" (brief: "Book a Service") |
| 11.2 | Add `--copper-strong` `#8F5A3C` for buttons and copper text | Yes; required for AA contrast |
| 11.3 | Section order | The brief's order (optional swap: How It Works before Testimonials) |
| 11.4 | Hide Portfolio / Testimonials until genuine content exists | Yes (3+ projects, 2+ testimonials); placeholders show only in development |
| 11.5 | Demonstration audio in the Audio Showcase, clearly labelled | Yes, until real before/after material is supplied |
| 11.6 | Show "Mastering only, $75 per song" under the pricing cards | Yes, as one line |
| 11.7 | Homepage portfolio filters | No, until there are more than 6 projects; filters on `/portfolio` |
| 11.8 | Keep the instant booking path for fixed-price packages | Your call (see 9.2 item 5) |
| 11.9 | Answers to 9.2 items 1–4 (revisions, waiting period, bundle turnaround, deliverables) | Needed before pricing can be finalised |
