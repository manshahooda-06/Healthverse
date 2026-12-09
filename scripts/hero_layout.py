#!/usr/bin/env python3
"""
The animated header's static layout, transcribed from Figma.

Source: "Health Verse Revamp_Sep26", node 1398:19481 "Header/ Animated",
360x190 — the header as the Sep26 landing page (1398:19477) embeds it. Every
box below comes from the `left`/`top`/`w`/`h` of `get_design_context`'s
generated markup.

There is a near-identical standalone node, 1418:12730, at 360x201 with a 127
ring. It is NOT this frame: it draws no nav, and its artwork sits ~5px lower
throughout. This file follows the one the page actually uses.

WHAT SEP26 CHANGED, against the Jan25 frame this replaced:

  * The four coloured tag chips are gone, and with them their motion. The
    ring and the four proof lines keep the same 16s tracks, unchanged to the
    millisecond — `get_motion_context` on this node returns the same numbers
    hero_motion.py already held.
  * The ring shrank 180 -> 106. Figma now exports it as a real SVG, so the
    three circles below are transcribed rather than derived, which finally
    pins down the stroke opacities that were previously read off a
    contrast-boosted screenshot. They came out at exactly the 7% / 14% / 35%
    that was assumed.
  * The hero word is no longer animated or a bare noun: it is a static block
    reading "Welcome to" over "Health-verse", and it dropped 44px -> 32px.
  * The proof copy is all new.
  * The frame gained 24px bottom corners.

THE STATUS BAR. This node's Top Nav is 28px of device status bar over the
nav row, the same arrangement Jan25 had. Jan25 subtracted those 28px from
every y (TOP_INSET) and shortened the frame to match, because a web page
cannot draw a real status bar. Sep26 does NOT: the frame is kept at its full
190 and the artwork at its authored y, on instruction. The nav row is still
drawn at the top of the frame rather than 28px down, so it sits where the
status bar would have been and the artwork keeps Figma's spacing below it.

Sep26 now has a desktop frame too (1417:12231), so hero_layout_web.py is a
transcription rather than a reconstruction and no longer derives anything
from these numbers. hero_layout_jan25.py, which existed only to feed that
derivation, has been deleted.
"""

import math

FRAME_WIDTH = 360
TOP_INSET = 0           # this node has no status bar; kept so place() reads the same
FRAME_HEIGHT = 190

# Figma: the frame's own rounded corners, radius-4xl.
BOTTOM_RADIUS = 24

# Figma: brand-blue/Gradients - Brand/Dark/900 -> 700 (45deg) — the same fill
# as Jan25. Re-verified against this node's exported raster: bottom-left
# samples #00296B and top-right #014EB4, matching brand-blue/900 and /700 to
# within the 1/255 the PNG round-trip costs.
BACKGROUND = {
    "angle": 45,
    "from": ("brand-blue/900", "#00296a"),
    "to": ("brand-blue/700", "#004fb6"),
}

# Figma: node 1398:19482, transcribed from the exported ring.svg. Placed at
# left 127 and `top: calc(50% + 26px)` with a -50% translate, so its centre
# sits at y = 190/2 + 26 = 121 and the box starts at 68. Centred
# horizontally: 127 + 106/2 = 180. It clears the bottom edge at 174.
RING = {
    "box": (127.0, 68.0, 106, 106),
    "outer": {"r": 51.3939, "stroke_width": 3.21212, "opacity": 0.07},
    "inner": {"r": 41.8379, "stroke_width": 0.481818, "opacity": 0.14},
    "dot": {"cx": 52.9987, "cy": 1.60606, "r": 1.60606, "opacity": 0.35},
}

# Figma: node 1398:19490 — a centred column with NO gap between the lines;
# the word's own 43.2px leading is the whole of the spacing. The word is
# 32px at leading 1.35 and -0.96px tracking, which is Jan25's 44/48/-1.32
# scaled down: both are -0.03em. .hero-word-bold carries those metrics.
TITLE = {
    "box": (43, 75.5, 273, 63.2),   # 20 + 43.2, no gap
    "gap": 0,
    "welcome": "Welcome to",        # M-Title/M-semibold, 14/20
    "word": "Health-verse",         # Lexend Deca Bold 32/43.2, tracking -0.96
    "shadow": "0 4px 0 #1b1b1b, 0 10px 18px rgb(0 0 0 / 0.35)",
}

# Figma: nodes 1418:12738 / 12737 / 12736 / 12735, in phase order. Each is
# `whitespace-nowrap` at `left: calc(50% - Npx)`, i.e. centred on the frame,
# so they are stored full-width and centred rather than at Figma's computed
# left — the same shape WEB_PROOFS already uses, and it cannot drift if the
# rendered text measures a hair wider than Figma's N.
#
# Figma's own lefts, as the cross-check: 19, 102, 114, 123, which are
# 180 - half of 322, 156, 132 and 114.
#
# THE ONE FIGURE THAT IS NOT THE CODE EXPORT'S. 152 is by instruction.
# Figma disagrees with itself here: get_design_context puts all four at
# 143.5, while get_metadata and the Figma inspector read ~153. The gap is
# almost exactly the +8 these lines carry as their entry offset — 143.5 + 8
# = 151.5 — so the two sources are likely the resting and the entry position
# of the same node. 152 is taken as given; set this to 143.5 to follow the
# code export instead, which would sit the lines 8.5px higher.
#
# CAUTION: this is the AUTHORED y. Proof 2 is the one whose motion track
# plateaus at -8 rather than 0, so it comes to rest 8px above the other
# three. Setting all four to 152 does not change that.
PROOF_Y = 152

# hero_motion's proof 2 track holds at y = -8 while the rest hold at 0, so
# proof 2 comes to rest at PROOF_Y - 8. Jan25 compensated by authoring that
# node 8px lower; Sep26 does not, and the instruction to put all four at 152
# was about the authored y. Set this to 8 to line all four up on screen.
PROOF_2_COMPENSATION = 0

PROOFS = [
    {"id": "1", "text": "Buy Fitpass, Cultfit and many more programs",
     "box": (0, PROOF_Y, FRAME_WIDTH, 20)},
    {"id": "2", "text": "at unbelievable prices",
     "box": (0, PROOF_Y + PROOF_2_COMPENSATION, FRAME_WIDTH, 20)},
    {"id": "3", "text": "exclusively for you",
     "box": (0, PROOF_Y, FRAME_WIDTH, 20)},
    {"id": "4", "text": "with MediBuddy",
     "box": (0, PROOF_Y, FRAME_WIDTH, 20)},
]

# Jan25's sixteen floating objects were removed with the 265 reframe and have
# not come back.
OBJECTS: list[dict] = []


def unrotate(box, degrees):
    """Recover a node's true size from its axis-aligned bounding box.

    Nothing in the Sep26 frame is rotated, so this only ever runs with
    degrees=0; it is kept because place() shares its signature with the
    Jan25 module and the web one.
    """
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
    cx, cy = x + bw / 2, y + bh / 2 - TOP_INSET
    return cx - w / 2, cy - h / 2, w, h


def check():
    """Fail the build if the frame stops hanging together.

    The ring is deliberately NOT required to fit: at 190 it reaches past the
    bottom edge and the header clips it, which is the frame's own behaviour
    rather than a fault. What must hold is that it stays centred and that the
    text stays readable and on screen. notes() reports the rest.
    """
    problems = []

    rx, ry, rw, rh = place(RING["box"])
    if abs(rw - rh) > 1e-6:
        problems.append(f"ring must be square, got {rw}x{rh}")
    if abs((rx + rw / 2) - FRAME_WIDTH / 2) > 0.51:
        problems.append(f"ring is not centred: cx {rx + rw / 2}")
    if not 0 <= ry + rh / 2 <= FRAME_HEIGHT:
        problems.append(f"ring centre is outside the frame: cy {ry + rh / 2}")

    tx, ty, tw, _th = place(TITLE["box"])
    if abs((tx + tw / 2) - FRAME_WIDTH / 2) > 0.51:
        problems.append(f"title block is not centred: cx {tx + tw / 2}")

    for proof in PROOFS:
        _x, y, _w, h = place(proof["box"])
        # A proof riding over "Welcome to" would be unreadable; overlapping
        # the word's line box below it is only the leading, and is fine.
        if y < ty + 20:
            problems.append(f"proof {proof['id']} rides over the title's first line")
        # -8 is the deepest any proof travels on its way out.
        if y - 8 < 0 or y + h > FRAME_HEIGHT:
            problems.append(f"proof {proof['id']} leaves the frame")

    return problems


def notes():
    """Facts worth stating out loud, none of them failures."""
    out = []
    _rx, ry, _rw, rh = place(RING["box"])
    clipped = (ry + rh) - FRAME_HEIGHT
    if clipped > 0:
        out.append(f"ring is clipped {clipped:g}px at the bottom edge")

    _tx, ty, _tw, th = place(TITLE["box"])
    overlap = (ty + th) - (PROOF_Y)
    if overlap > 0:
        out.append(f"hero word's line box overlaps the proof line by {overlap:g}px "
                   "(leading, not glyphs — but its text-shadow reaches into it)")

    if PROOF_2_COMPENSATION == 0:
        out.append(f"proof 2 rests at {PROOF_Y - 8:g}, 8px above the other three")
    return out


if __name__ == "__main__":
    issues = check()
    print(f"{FRAME_WIDTH}x{FRAME_HEIGHT} frame, ring {RING['box'][2]}, "
          f"{len(PROOFS)} proof lines at y {PROOF_Y}")
    for line in notes():
        print("  note:", line)
    for line in issues:
        print("  FAIL", line)
    raise SystemExit(1 if issues else 0)
