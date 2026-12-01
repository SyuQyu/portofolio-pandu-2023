# Pandu Utomo — Digital craft, in dimension

Updated 2026-10-21 following the owner's explicit choice of Lusion, combined with
the personal clarity and project presentation of Dennis Snellenberg and the
direct 3D demonstration of Bruno Simon.

## Direction

A contemporary personal studio: pale lavender daylight, graphite type,
cobalt as a single signal. Experience mode. A visitor first sees one concise
statement and a large interactive 3D study, then real shipped work. The name
lives in navigation, not in a second giant wordmark. No sidebar thumbnails or
metadata table in the hero. The site must remain understandable to a recruiter.

References inspected live: https://lusion.co/, https://dennissnellenberg.com/,
https://bruno-simon.com/. These inform staging and interaction; assets and copy
remain Pandu's own. The interactive sculpture is a new site-authored study, not
a client project or a claim about the existing Blender renders.

## Palette

Use the existing semantic CSS variables with paper #f1f0f8, ink #23242d,
cobalt #2536ed and accessible blue #1d2cbb. Dark mode uses graphite paper and
pale ink. The owner requested a substantially closer match to Lusion on
2026-10-21: cobalt, porcelain and lacquer-black sculptural connectors on a dark
stage replace the earlier orange rectangular portals. No gradient text or glow.

## Typography

Archivo for statements, headings, body and controls; Roboto Mono
only for actual counters and metadata. Hero statement is sentence case, medium
weight, clamp(1.5rem, 2.5vw, 2.5rem), line-height 1.1. Project headings are sentence
case. Body copy is left aligned, short, and secondary to the work. Large type
must not compete with the artwork.

## Composition and components

Shared content width 90vw with 5vw desktop gutters and 20px mobile gutters.
Wordmark, a three-line statement and compact controls align across one top row.
The artwork begins at 200px on a 1440px-wide viewport and fills the remainder
of the first screen, with a 50px caption strip. Navigation is a fixed floating
wordmark plus theme, contact and menu pills. A full-screen cobalt menu reveals
from the upper-right. No separate navbar row, location sidebar or demo controls.
One broad rounded visual stage (24px desktop, 16px mobile) leads the page.
Four small registration marks frame a centered scroll link below the artwork;
the first mark is an accessible rearrange button. Solid pill contact controls;
16px project image corners. These curves intentionally replace the previous
square printed-monograph framing. Captions remain outside images.

Selected work opens with four real projects in a spacious two-column grid.
Remaining client projects and GitHub entries are available through disclosure.
3D gallery follows work; About and expandable Experience follow the gallery.
Preserve every project, factual employment detail and contact destination.

Roblox Worlds sits between selected web projects and the 3D gallery. Four large
cover plates form a two-column grid, with disclosure revealing all seven worlds.
Hovering a plate reveals a circular Play control; titles link to each experience.
Keep the user's confirmed Builder and Developer / Scripter credits visible.
Label public Roblox covers accurately; owner-supplied gameplay screenshots can
join the same gallery later. Play links open the specific experience in a new
tab. Keep genre and publisher grounded in Roblox's public metadata.

## Motion and accessibility

The hero owns the main movement: volumetric six-way connectors tumble in a
packed, irregular cluster. Explicit pointer coordinates drive local repulsion
and drag response; damped pairwise separation keeps objects from lying on a grid.
Softbox environment reflections articulate cobalt, porcelain and black finishes.
Scroll changes camera and stage framing. A masked statement leads into a large
scroll-revealed transition with staggered word movement;
project plates drift subtly, and the mobile menu has a clipped reveal.
The hero statement types character by character after the intro curtain exits,
with a temporary cobalt caret and reserved line height. A fine cobalt orbit
draws and turns in the left background with document scroll; it stays behind
content and never receives pointer input. A broad upper-right curl, an asymmetric
lower-right loop and a drawn ribbon vary the background across the document;
their curves and rotation differ from the left spiral. No atom-like or nested
rectangular ornaments. Fine pointers have
a spring-driven three-point wake with expanded hover feedback. Sections settle
from 95% scale into full-size compositions on entry; project dialogs portal to
the body to escape these transforms. All effects respect reduced motion;
touch devices omit the cursor wake and use cropped peripheral background forms.
Theme changes use a synchronized 600ms viewport crossfade, including fixed
navigation, with a temporary color-transition fallback and immediate reduced-motion
switching. Avoid independent navbar/body color timing during snapshot transitions.
Stop continuous rendering offscreen; reduced-motion users get a still scene
with instant manual remix. Static owner-authored artwork is the
fallback for unavailable WebGL. The owner-requested intro uses a graphite screen,
cobalt progress bar, PU monogram and large three-digit milestone counter. It
waits for fonts and the first 3D frame, has a five-second ceiling, Skip/Escape,
and bypasses animation for reduced motion. A clipped upward exit reveals the page. All text is
visible by default. Controls have accessible names, focus outlines and 44px
targets. Native disclosure works with keyboard. Verify mobile, desktop, both
themes, project detail, section navigation and production build.
