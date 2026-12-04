# Design notes

The portfolio uses a warm, dark interface with a restrained vermilion accent. Tokens are defined in `src/styles/_tokens.scss`: background `#15130f`, surface `#1e1b16`, text `#efe8da`, muted text `#9a9385`, accent `#d9482b`, stronger accent `#c23e22`, and accent text `#ee5a3c`.

Typography pairs Anton display headings with Instrument Serif italics for emphasis, Inter for body copy, and JetBrains Mono for labels and metadata.

Motion is supplementary: scroll reveals and small interactions respect the system reduced-motion preference and the MOTION toggle. The project marquee is a CSS animation with hover and focus pause behavior; visitors can also control it directly.

Intentionally left out of the final design are a preloader, WebGL or noise-based portrait assembly, a custom cursor, and pinned scroll-story scenes. Content and controls remain available without those effects.
