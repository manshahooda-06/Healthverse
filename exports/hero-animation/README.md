# Animated header — exported assets

The header loop is not an asset in this codebase: it is live DOM driven by CSS
keyframes (`src/app/hero-animation.css`, generated from `scripts/hero_motion.py`,
which is Figma's own motion export). These files were rendered **from the
running app**, so they are the shipped animation rather than a redraw of it.

One loop is **16 seconds**. All files cover exactly one loop and repeat seamlessly.

| File | What it is |
|---|---|
| `header-animated-360.gif` | Mobile, 360×237, 1.5 MB |
| `header-animated-360.json` | Mobile Lottie (bodymovin v5) |
| `header-animation-web-1152.gif` | Desktop, 1152×380, 5.9 MB |
| `header-animation-web-1152.json` | Desktop Lottie (bodymovin v5) |
| `header-animation-web-576.gif` | Desktop at half size, 1.7 MB — for email, decks, anywhere 5.9 MB is too much |
| `header-animation.spec.json` | The loop as plain data: geometry plus Figma's motion tracks. Not a Lottie. |

Names follow the Figma frames: `Header/ Animated` (node 1208:3049) and
`header/ animation-web`.

## The GIFs

200 frames at 80ms — 12.5fps. Captured by pausing every `hv-*` CSS animation
and setting its `currentTime`, so the frames are sampled exactly rather than
grabbed off a running clock.

Two things worth knowing:

- **They include the nav row** (back arrow, "Bengaluru"), because that is what
  the landing page shows. The Lottie files do not.
- **GIF is 256 colours.** The brand gradient is dithered. One palette is used
  for the whole clip, so it does not shimmer between frames, but a gradient
  this smooth is the format's worst case. Prefer the Lottie wherever it plays.

## The Lottie files

Roughly 150 KB each against the GIFs' 1.5–5.9 MB, with real alpha and no
banding.

- **Vector:** the background gradient and the ring. Both are exactly
  describable, so they are real Lottie shapes.
- **Raster:** the tags, the hero word and the proof lines, captured at 3× on a
  transparent ground and embedded as base64 PNGs. Lottie text layers would need
  the player to have Lexend Deca, and still could not reproduce the word's
  two-part `text-shadow` or the tags' elevation shadow. Baking the type keeps it
  pixel-identical to what ships. The trade: they are sharp to about 3× and no
  further.
- **The motion is data either way.** Every keyframe comes from
  `scripts/hero_motion.py`, with CSS timing functions converted to Lottie
  beziers, so timings stay editable.
- **No nav row**, and the background gradient is its own bottom layer — delete
  that layer if you want the artwork over your own background.

Verified by re-reading each file, re-evaluating every keyframe independently and
compositing the result, then diffing against the browser capture: the gradient
matches to the byte at all four corners, and the whole frame to a mean of
~1.1%, which is antialiasing on the ring and type edges.

## Re-exporting

These are a snapshot. Change the animation and they go stale — nothing
regenerates them. The scripts that made them were not kept; ask and they can be
added to `scripts/`.
