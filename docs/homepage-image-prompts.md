# Homepage images: inventory and generation prompts

No image or video generator is connected to this project, so these images have to be generated
elsewhere (ChatGPT, Gemini, Midjourney or similar) and saved into `public/images/home/` with the
exact filenames below. The site checks for each file when it is built: a file that is present
appears in its place, and one that is missing leaves that place as it is today (the drawings and
the moving-light hero). No code change is needed to add them.

Save the generated files (PNG, JPEG or WebP) in any folder outside the project, using the
filenames below, then run `npm run images:home -- "C:/path/to/folder"`. It crops each one to its
slot, resizes it, saves a real WebP in `public/images/home/` and clears Next's image cache, so a
replaced picture is not hidden by the old one. Reload the page, or rebuild for production.

## Shared art direction (paste before every prompt)

> Photorealistic professional interior photography of a premium recording studio, as if from one
> photoshoot for an international audio production company. Dark charcoal and black interior,
> cool-white practical lighting with subtle cyan accents, no gold, amber or orange light, realistic reflections, natural
> lens, shallow depth of field where appropriate, clean and uncluttered. No text, no logos, no
> watermarks, no brand names on equipment or screens, no cartoon or illustrated look, no
> futuristic or distorted equipment, no neon.

## Inventory

| # | File | Size | Where it appears on the homepage |
|---|---|---|---|
| 1 | `lifesound-hero-studio.webp` | 2400 × 1350 (16:9) | Hero background, text over the right half. In place: 1672 × 941 |
| 2 | `lifesound-mixing-console.webp` | 1600 × 1200 (4:3) | Work grid: Music Mixing and Mastering tile |
| 3 | `lifesound-vocal-booth.webp` | 1600 × 1200 (4:3) | Work grid: Live Multitrack Recording tile |
| 4 | `lifesound-audio-engineering.webp` | 1600 × 1200 (4:3) | Work grid: Live Sound Reinforcement tile |
| 5 | `lifesound-studio-equipment.webp` | 1600 × 1200 (4:3) | Work grid: Audio Systems tile |
| 6 | `lifesound-studio-atmosphere.webp` | 2400 × 1350 (16:9) | Behind the dark "Hear the difference" tile |
| 7 | `lifesound-production-process.webp` | 1600 × 1200 (4:3) | "Inside Lifesound" section, under the text |
| 8 | `lifesound-engineer-portrait.webp` | 1200 × 1500 (4:5) | "Meet the Engineer" section. A real photograph, never generated |

Images 2 to 5 also illustrate the same services on the Services page.

No videos: image 1 settles into place once and image 6 loops with a slow CSS push-in, so no MP4 is
needed. Both stay still for visitors who prefer reduced motion. Add real footage
later only if it is genuine Lifesound footage.

## Prompts

**1. Hero studio (16:9).** A wide-angle view of a modern recording studio control room. A
large-format mixing console is prominent in the centre-right, with high-end studio monitors on
stands, headphones resting naturally on the desk, acoustic wall panels, and a condenser microphone
visible through the glass of a vocal booth behind. Subtle cyan LED strip lighting built into the
architecture. The left third is darker and calm, as negative space for a headline. On desktop the
audio player covers the middle of the right half, so equipment and light must also reach the top,
bottom and right edges. Strong depth. No people.

**2. Mixing console (4:3).** A close-up of a professional mixing console: rows of faders and
illuminated rotary controls in sharp focus, studio monitors softly out of focus behind. Cool-white
light raking across the controls. No people.

**3. Vocal booth (4:3).** A professional vocal booth seen through a glass partition from the
control room: a large-diaphragm condenser microphone on a stand with a pop filter, closed-back
headphones hanging on the stand, acoustic foam and charcoal slatted panels. Cool-white, controlled light
inside the booth, faint cyan reflections on the glass. No people.

**4. Audio engineering (4:3).** An audio engineer seen from behind and to the side, seated at a
mixing console, one hand on a fader, wearing headphones around the neck, face not visible.
Editorial, natural working moment. Realistic hands. The person must not be recognisable.

**5. Studio equipment (4:3).** A still life on a dark desk: studio headphones, a condenser
microphone in a shock mount, neatly coiled XLR cables and a small audio interface. Minimal dark
background, cool-white side light, strong attention to texture.

**6. Studio atmosphere (16:9).** The control room at night from the back of the room: the mixing
desk and monitors in silhouette against low cyan light, a faint cool glow from a screen, deep
shadows. Very dark overall, for use behind light text.

**7. Production process (4:3).** A clean workstation: a computer screen showing a generic
multitrack waveform editing view (no logos, no readable text), a MIDI keyboard, a small mixer and
headphones, cool-white desk light. No people.

## Honesty rules for these images

- They are AI-generated. They are used as atmosphere and as service illustrations only, never
  presented as Lifesound's own studio, staff or client work.
- Image 4 shows an unidentifiable person on purpose. It must not be used in a "Meet the engineer"
  section; that section needs a real portrait of Lifesound's engineer.
- Replace any of them with genuine Lifesound photographs as soon as those exist.
