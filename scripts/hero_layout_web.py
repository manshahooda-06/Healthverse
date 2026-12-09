#!/usr/bin/env python3
"""
The animated header's desktop layout, transcribed from Figma.

Source: "Health Verse Revamp_Sep26", node 1417:12231 "header/ animation-web",
1152x283. Every box comes from the `left`/`top`/`w`/`h` of
`get_design_context`'s generated markup.

THIS FILE USED TO BE A RECONSTRUCTION. Until Sep26 there was no desktop
frame, so the 1152 artwork was rebuilt by scaling the Jan25 mobile numbers
off a render — ring scale 320/180, tag scale 1.25, and a proof baseline that
was openly an assumption. All of that is gone: these are Figma's own figures,
and scripts/hero_layout_jan25.py, which existed only to feed that
derivation, has gone with it.

WHAT SEP26 CHANGED AT 1280:

  * The frame is 283 tall, not 380.
  * The four tag chips are gone, as they are on mobile, and with them the
    only thing the hero word alternated against. hero_motion.py no longer
    carries their tracks.
  * The word is static: "Welcome to" over "Health-verse", the two lines
    positioned independently rather than stacked in a column as mobile does.
  * The proof copy matches mobile's.

ONE RELATIONSHIP IS WORTH KNOWING, because it is exact rather than
coincidental: the proof lines are the mobile ones scaled by 1.15. Size
14 -> 16.1, leading 20 -> 23, and the travel in their motion tracks 8 -> 9.2.
The word is NOT on that scale — it is 59.4, which is Jan25's 44 at 1.35,
not Sep26 mobile's 32 at anything.
"""

import math

FRAME_WIDTH = 1152
FRAME_HEIGHT = 283

# Unlike the 360 frame, the desktop header has square corners.
BOTTOM_RADIUS = 0

# Figma: brand-blue/Gradients - Brand/Dark/900 -> 700 (45deg), the same fill
# as mobile. Verified against this node's exported raster: bottom-left samples
# #00296A and top-right #004FB6, both exact.
BACKGROUND = {
    "angle": 45,
    "from": ("brand-blue/900", "#00296a"),
    "to": ("brand-blue/700", "#004fb6"),
}

# Figma: node 1417:12232, transcribed from the exported ring.svg. Its left of
# 468 puts the centre at 575.5 against the frame's own 576 — Figma's rounding,
# carried rather than corrected, since half a pixel on a 7%-white stroke is
# not visible and inventing 468.5 would be the bigger lie.
RING = {
    "box": (468.0, 34.0, 215, 215),
    "outer": {"r": 104.242, "stroke_width": 6.51515, "opacity": 0.07},
    "inner": {"r": 84.8599, "stroke_width": 0.977273, "opacity": 0.14},
    "dot": {"cx": 107.5, "cy": 3.25758, "r": 3.25758, "opacity": 0.35},
}

# Figma: nodes 1417:12353 and 1417:12248. Both are `whitespace-nowrap` at
# `left: calc(50% - Npx)`, so they are stored full-width and centred rather
# than at Figma's computed left — it cannot drift if the rendered text
# measures a hair wider than Figma's N. Figma's own lefts, as the
# cross-check: 508 for the welcome line and 392 for the word.
#
# Note the welcome line's 64.8px leading on a 24px face. That is Figma's,
# not a typo of ours: the line box is the word's, so the two sit where the
# frame puts them rather than where a 24/32 line would.
TITLE = {
    "welcome": {
        "box": (0, 41, FRAME_WIDTH, 64.8),
        "text": "Welcome to",
    },
    "word": {
        "box": (0, 99, FRAME_WIDTH, 64.8),
        "text": "Health-verse",
        "shadow": "0 5.4px 0 #1b1b1b, 0 13.5px 24.3px rgb(0 0 0 / 0.35)",
    },
}

# Figma: nodes 1417:12239 / 12238 / 12237 / 12236, in phase order, all at
# top 183. Figma's own lefts: 391, 486, 500, 510 — which are 576 minus half
# of 370, 180, 152 and 132.
PROOF_Y = 183
PROOFS = [
    {"id": "1", "text": "Buy Fitpass, Cultfit and many more programs",
     "box": (0, PROOF_Y, FRAME_WIDTH, 23)},
    {"id": "2", "text": "at unbelievable prices",
     "box": (0, PROOF_Y, FRAME_WIDTH, 23)},
    {"id": "3", "text": "exclusively for you",
     "box": (0, PROOF_Y, FRAME_WIDTH, 23)},
    {"id": "4", "text": "with MediBuddy",
     "box": (0, PROOF_Y, FRAME_WIDTH, 23)},
]


def unrotate(box, degrees):
    """Kept so place() shares its signature with the mobile module. Nothing
    in this frame is rotated."""
    _x, _y, bw, bh = box
    c, s = abs(math.cos(math.radians(degrees))), abs(math.sin(math.radians(degrees)))
    det = c * c - s * s
    if abs(det) < 1e-9:
        raise ValueError(f"cannot unrotate a box at {degrees} degrees")
    return (bw * c - bh * s) / det, (bh * c - bw * s) / det


def place(box, degrees=0.0):
    """Return (left, top, width, height) for a node, in rendered coordinates."""
    x, y, bw, bh = box
    w, h = unrotate(box, degrees) if degrees else (bw, bh)
    cx, cy = x + bw / 2, y + bh / 2
    return cx - w / 2, cy - h / 2, w, h


def check():
    """Fail the build if the frame stops hanging together."""
    problems = []

    rx, ry, rw, rh = place(RING["box"])
    if abs(rw - rh) > 1e-6:
        problems.append(f"ring must be square, got {rw}x{rh}")
    # Half a pixel is Figma's own rounding; anything more is a transcription
    # slip, so the tolerance is tight rather than generous.
    if abs((rx + rw / 2) - FRAME_WIDTH / 2) > 0.51:
        problems.append(f"ring is not centred: cx {rx + rw / 2}")
    if ry < 0 or ry + rh > FRAME_HEIGHT:
        problems.append(f"ring leaves the frame: {ry}..{ry + rh}")

    for key in ("welcome", "word"):
        _x, y, w, h = place(TITLE[key]["box"])
        if w != FRAME_WIDTH:
            problems.append(f"{key} must be full-width to centre, got {w}")
        if y < 0 or y + h > FRAME_HEIGHT:
            problems.append(f"{key} leaves the frame: {y}..{y + h}")

    for proof in PROOFS:
        _x, y, _w, h = place(proof["box"])
        # 9.2 is the deepest any proof travels on its way out.
        if y - 9.2 < 0 or y + h > FRAME_HEIGHT:
            problems.append(f"proof {proof['id']} leaves the frame")

    return problems


if __name__ == "__main__":
    issues = check()
    print(f"{FRAME_WIDTH}x{FRAME_HEIGHT} frame, ring {RING['box'][2]}, "
          f"{len(PROOFS)} proof lines at y {PROOF_Y}")
    for line in issues:
        print("  FAIL", line)
    raise SystemExit(1 if issues else 0)
