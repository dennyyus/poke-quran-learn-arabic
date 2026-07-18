# Product

## Register

product

## Users

Sarah, age 5, the builder's daughter. Same user as the sibling project `sarah-poke-learning`. She's on a tablet or laptop, guided loosely by a parent nearby, in a Bahasa Indonesia household. She can't read fluently yet, so audio and icons carry more weight than paragraphs of text. Session length is short (a few minutes at a time), attention is easily lost to friction or confusion.

## Product Purpose

Teach the 28 Arabic hijaiyah letters by pairing each one with a Pokemon. A lesson shows the letter, its sound, and example words, then a short interaction confirms recognition. Success looks like: Sarah returns to it on her own, finishes lessons without an adult unblocking her, and can recognize letters outside the app over time. There is no losing state — wrong answers are just another try.

## Brand Personality

Playful, game-like, adventure-driven — matching `sarah-poke-learning`'s FireRed-style energy so the two apps feel like they belong to the same world rather than two unrelated "Pokemon apps" built at different times. Bright, exploratory, reward-driven: progress should feel like advancing through a game, not completing a worksheet.

## Anti-references

The current build reads as default Lovable/shadcn scaffolding: uniform `rounded-2xl` card grid, generic blue/purple palette (`pokemon-blue`/`pokemon-purple` as literal token names), no visual identity beyond the component library defaults. Redesign should not lean on identical card grids, default shadcn spacing/radii, or a palette picked by convention rather than intent.

## Design Principles

1. **One world, not two apps.** Visual language should feel like a sibling of `sarah-poke-learning`'s adventure framing, not a separate generic product.
2. **Feel like a game, not a form.** Every screen reads as part of a quest (choosing a letter, meeting a Pokemon, catching it) — not a settings panel or a lesson picker UI.
3. **Reward the catch.** Finishing a letter is an event — a Pokédex-style collection moment — not a silent checkmark.
4. **Legible at arm's length.** A 5-year-old reads large, high-contrast Arabic letters and short words on a tablet from a normal seated distance — no fine print, no dense grids.
5. **No dead ends.** Every screen has one obvious next action. No generic empty states, no unstyled fallback screens.

## Accessibility & Inclusion

- Touch targets sized for a child's fingers on a tablet, not mouse-precision desktop defaults.
- High contrast; this is used by a 5-year-old, not an adult power user.
- Arabic letters must render correctly (proper Arabic font, correct shaping/joining forms where used), since letter recognition is the entire point of the product.
- Minimal reliance on reading fluency — audio and Pokemon-visual cues do the work text can't yet.
