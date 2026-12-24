# Design

Design read: one person's project page, for people who might use the tools. A
short start, the three projects to read first in full colour, then everything
else as a list.

Dials: ENERGY 2 / RHYTHM 3 / MOTION 1.

## Look

| Decision | Reason |
|---|---|
| Small header: name, one line, links | The projects are the page. Nothing in it sells. |
| Full-width flat bands: lavender for temmo, orange for oncebitten, dark green for HAL-Predictor | Lavender is temmo's button colour, orange is oncebitten's cookie, and green matches HAL's cards. The colour says which project you are on. |
| The same colour heads the project's own page and sits behind its pictures | It ties the home page and the project page together. |
| Every other project, the blog and the 404 page use one neutral | Three colours are enough to tell apart. |
| Other projects are a compact list by section, three across, then two, then one | They can be scanned in one screen or two. |
| Only the three bands have a picture on the home page | The other pictures and all videos are on the project pages, where there is room. |
| Pictures are cropped between two elements, never through a line of text | A cut line looks like a mistake. |
| The cookie is one dark brown on orange (a CSS filter on the project's own file) | The logo's gold would vanish on the orange. |
| Familjen Grotesk for everything | One plain family with a few odd letter shapes. Size and weight do the rest. |
| No cards, shadows, gradients or pills | Colour and type carry the page. |
| The only icons are the GitHub, LinkedIn and email logos, beside their names | They are easy to spot, and the name still says where the link goes. |
| Dark only, with no theme button | The owner's choice. The text on the three colours is dark (light on HAL's green). |
| A diagram that has a dark version uses it | It reads well on every band colour. |
| On a phone, pictures on project pages sit on a band that reaches both edges | The picture stays as large as the screen allows. |
| Pictures come from the project's own repository where it has one that shows it working | The project already chose how to show itself. Promotion cards and text too small to read stay out. |
| On project pages a project's own GIF plays while it is on screen, with a Pause button | The movement is the demo. It stops off screen, on pause, and never starts under reduced motion. Its poster is a full frame, so it also works as a still. |
| Longer videos wait for the reader to press play | They need attention from the start. |

Structure borrowed from sites the owner likes (no artwork, text or code):
antfu.me/projects (many projects in small named groups, tight grid, one short
line each), tonsky.me and jvns.ca (flat confident colour, plain dense list),
rauno.me (very large plain type with room around it), leerob.com, mitchellh.com
and jarredsumner.com (a short first-person start).

Text meets WCAG AA
(checked by the build), and links and buttons that stand alone are 44 px high on phones.

## Voice

The text is the owner's, in the first person, to one reader.

- Plain words and Canadian spelling. Full sentences with contractions and the odd
  parenthesis; no fragments and no strings of short sentences.
- Say what the thing is and why you'd want it. State a real limit once, flatly.
- No aphorisms, apologies or put-downs of the work, and no sentence about the page itself.
- Hedge when unsure.
- No slogans, no headline claims, no paired phrases, no lists of three for rhythm.
- Every fact comes from the project's repository or from the owner. When a line
  needs something only the owner knows, leave it out and ask.
