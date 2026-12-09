#!/usr/bin/env python3
"""
The animated header's motion spec, transcribed from Figma.

Source: Figma "Health Verse Revamp_Jan25", node 1208:3049 "Header/ Animated",
via the Figma MCP `get_motion_context` tool (recursive). The tool returns
motion.dev snippets; each track below is a verbatim transcription of one
`animate` / `transition` pair:

    PROP: (values, times, easings)

`times` are fractions of the 16s loop. `easings` has one entry per segment
(len(values) - 1), or is a single string applied to every segment.

Two Figma conventions matter downstream:

  * `x` / `y` are DELTAS from the node's canvas position, not absolute
    coordinates. Confirmed by proof 2, whose canvas y is 302 and whose
    plateau delta is -8, landing it on y=294 beside proofs 3 and 4.
  * `rotate` is ABSOLUTE degrees. Confirmed because each node's bounding box
    in `get_metadata` equals its unrotated size rotated by its plateau value.

`scaleX` and `scaleY` are equal on every object, so they collapse to a single
uniform `scale`. The tags animate `scaleY` only.
"""

LOOP_SECONDS = 16

# Figma emits these motion.dev keywords; the CSS keywords are the same curves.
EASE_KEYWORDS = {
    "linear": "linear",
    "easeIn": "ease-in",       # cubic-bezier(0.42, 0, 1, 1)
    "easeOut": "ease-out",     # cubic-bezier(0, 0, 0.58, 1)
    "easeInOut": "ease-in-out",  # cubic-bezier(0.42, 0, 0.58, 1)
}

BEZIER = {
    "linear": None,
    "easeIn": (0.42, 0.0, 1.0, 1.0),
    "easeOut": (0.0, 0.0, 0.58, 1.0),
    "easeInOut": (0.42, 0.0, 0.58, 1.0),
}

# nodeId -> (layer name, role, {property: (values, times, easings)})
TRACKS = {
    "1208:3053": ("Ring", "ring", {
        "rotate": ([0, 360], [0, 1], "linear"),
    }),

    # --- proofs -------------------------------------------------------------
    # Timings are Figma's own, unchanged by the reframe: each line fades in
    # just after its tag and holds for that quarter of the loop. Only the
    # canvas position moved (hero_layout.PROOF_SHIFT); the y values here are
    # deltas from it, so they needed no adjustment.
    "1208:3111": ("proof 1", "proof", {
        "opacity": ([0, 0, 1, 1, 0, 0], [0, 0.0125, 0.035, 0.2325, 0.245, 1],
                    ["linear", "linear", "linear", (0.5, 0, 0.5, 1), "linear"]),
        "y": ([8, 8, 0, 0, -8, -8], [0, 0.0125, 0.035, 0.2325, 0.245, 1],
              ["linear", "easeOut", "linear", "linear", "linear"]),
    }),
    "1208:3098": ("proof 2", "proof", {
        "opacity": ([0, 0, 1, 1, 0, 0], [0, 0.26, 0.2825, 0.4825, 0.495, 1], "linear"),
        "y": ([0, 0, -8, -8, -16, -16], [0, 0.26, 0.2825, 0.4825, 0.495, 1],
              ["linear", "easeOut", "linear", "easeIn", "linear"]),
    }),
    "1208:3085": ("proof 3", "proof", {
        "opacity": ([0, 0, 1, 1, 0, 0], [0, 0.51, 0.5325, 0.7325, 0.745, 1], "linear"),
        "y": ([8, 8, 0, 0, -8, -8], [0, 0.51, 0.5325, 0.7325, 0.745, 1],
              ["linear", "easeOut", "linear", "easeIn", "linear"]),
    }),
    "1208:3072": ("proof 4", "proof", {
        "opacity": ([0, 0, 1, 1, 0, 0], [0, 0.76, 0.7825, 0.9825, 0.995, 1], "linear"),
        "y": ([8, 8, 0, 0, -8, -8], [0, 0.76, 0.7825, 0.9825, 0.995, 1],
              ["linear", "easeOut", "linear", "easeIn", "linear"]),
    }),

    # The sixteen object tracks went with the objects when the header shrank
    # to 265, and the four tag tracks went with the chips when Sep26 redrew
    # both frames — get_motion_context on 1398:19481 and on 1417:12231
    # returns a ring and four proof lines and nothing else. What remains is
    # the ring and the proofs, at two travel distances. Figma's own data for
    # the tags is recoverable from 1208:3049 if they ever return.
}


# --- the same four proofs, at 1152 ------------------------------------------
# Figma node 1417:12231 animates the desktop proof lines on identical times
# and easings, with the travel scaled: 8 -> 9.2 and 16 -> 18.4. That factor
# is the same 1.15 the desktop proof type carries (14 -> 16.1, 20 -> 23), so
# the tracks are DERIVED rather than transcribed a second time — the two
# cannot drift apart, and a change to a mobile time reaches both.
WEB_PROOF_SCALE = 1.15

#: Desktop node ids, by the mobile track they correspond to.
WEB_PROOF_NODES = {
    "proof 1": "1417:12239",
    "proof 2": "1417:12238",
    "proof 3": "1417:12237",
    "proof 4": "1417:12236",
}


def _web_proof_tracks():
    out = {}
    for name, node in WEB_PROOF_NODES.items():
        _mobile_name, _role, props = next(
            entry for entry in TRACKS.values() if entry[0] == name)
        values, times, eases = props["y"]
        out[node] = (name.replace("proof", "web proof"), "proof", {
            "opacity": props["opacity"],
            "y": ([round(v * WEB_PROOF_SCALE, 4) for v in values], times, eases),
        })
    return out


TRACKS.update(_web_proof_tracks())


def validate():
    """Each track must have one time per value and one easing per segment."""
    problems = []
    for node, (name, _role, props) in TRACKS.items():
        for prop, (values, times, eases) in props.items():
            if len(values) != len(times):
                problems.append(
                    f"{name} {prop}: {len(values)} values vs {len(times)} times")
            if not isinstance(eases, str) and len(eases) != len(times) - 1:
                problems.append(
                    f"{name} {prop}: {len(eases)} easings, expected {len(times) - 1}")
            if times[0] != 0 or times[-1] != 1:
                problems.append(f"{name} {prop}: times must span 0..1, got "
                                f"{times[0]}..{times[-1]}")
            if list(times) != sorted(times):
                problems.append(f"{name} {prop}: times not ascending")
    return problems


if __name__ == "__main__":
    issues = validate()
    print(f"{len(TRACKS)} animated nodes, {LOOP_SECONDS}s loop")
    if issues:
        for line in issues:
            print("  FAIL", line)
        raise SystemExit(1)
    print("  all tracks well-formed")
