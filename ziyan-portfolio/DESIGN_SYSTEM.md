# Design system

## Chapter colors
| Chapter | Ground | Type |
| --- | --- | --- |
| Opening | #121212 | #FAF9F6 |
| About | #EFE1C6 | #111111 |
| Services / Skills | #FAFAF8 | #111111 |
| Open to Work | #DFFF55 | #111111 |
| Work / Experience / Closing | #080808 | #FAF9F6 |

#F0F0EE is a neutral media surface. Lavender #D9BDF4 belongs to BugFlow's screenshot frame; violet #8B54E8 is available for optional media accents. Amber #D6A36A informs the photographic portrait background. The portrait is an image-generated edit of the supplied cutout, retaining the person’s identity and adding a black crew-neck shirt, cinematic amber rim lighting, dark neutral studio backdrop and chest-up framing. The edited image is stored as `public/images/portrait-cinematic.webp`.

## Typography and spacing
Inter Variable is the primary type family, generally weight 350 for oversized titles, 400 for body, and 550–600 for controls. Instrument Serif italic accents selected words. Display tracking is optically tightened, leading around .96–1.05; body uses 1.6 line height. Type and spacing scale with clamp(). Layout uses a fluid gutter (22px mobile, approximately 5.4vw desktop), a 1920px maximum container, and deliberate full-width section surfaces.

Breakpoints: 767px mobile, 1023px tablet. Mobile uses independent line breaks, one-column text and form layouts, a taller portrait crop, and static wrapped skills. Narrow screen tables are locally scrollable.

The hero uses an original arched portrait frame beside the oversized name. Project screenshots sit in varied rounded media frames; information uses thin rules and open rows, with a single grouped set of five meaningful statistic cards in About. Gallery images retain their original colors. BugFlow layers a secondary preview without obscuring the case-study action.

Header adapts its contrast to the current chapter. Focus indicators, semantic landmarks, readable alt text, reduced motion, and keyboard-accessible native controls are part of the design.
