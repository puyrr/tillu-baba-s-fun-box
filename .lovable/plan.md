# Surprise Site for Tillu Baba 🎀

A super cute, masti-vibe surprise website for your sister Shanya — pink plaid backdrop, torn-paper cards, kawaii stickers, and playful mini-games leading to a final sweet message.

## Look & Feel
- Pink + cream plaid background, torn-paper card panels, pressed-flower & sticker accents
- Handwritten script font for headings, soft serif for body
- Gentle bounce/wobble animations, sparkles on clicks
- Fun, masti tone (not heavy emotional) — lots of "tillu baba", teasing nicknames, emojis

## Pages / Flow

**1. Welcome — `/`**
- Big "Hi Tillu Baba 🎀" with her name Shanya
- Subtitle: "I made something silly for you 🤭"
- Yes / No buttons — the "No" button runs away / shrinks on hover so she has to click Yes
- Yes → goes to the surprise hub

**2. Surprise Hub — `/hub`**
- Torn-paper board with 3 envelope cards, each opens a game:
  - "Scratch me 🪙" → Scratch card
  - "Match me 🐱" → Memory match
  - "Spin me 🎡" → Compliment wheel
- Each game shows a ✓ sticker once played
- After all 3 done → big "Open final surprise 💌" button unlocks

**3. Scratch Card — `/scratch`**
- Canvas-based scratch overlay revealing the uploaded photo of you two
- Caption underneath: "us being iconic 💅 — love you tillu baba"
- "Done ✨" button returns to hub

**4. Memory Match — `/match`**
- 4×3 grid (6 cute pairs: 🐻🐼🐱🌸🍓🌈)
- Flip-to-match with cute card backs
- On win: confetti + "tillu baba you're too smart 🧠✨"

**5. Spin the Wheel — `/spin`**
- Colorful wheel with ~10 funny + sweet messages, e.g.:
  - "you're my favourite drama queen 👑"
  - "tillu baba = certified pagal 🤪"
  - "best sister in the whole multiverse 🌌"
  - "okay fine, you're slightly cool 😤"
- Spin button → animated rotation → lands on a message in a torn-paper card

**6. Final Surprise — `/surprise`** (locked until 3 games played)
- Opening envelope animation
- Sweet but playful letter to Shanya from you, signed "— your favourite sibling 😎"
- Floating hearts + sparkles
- "Replay everything 🔁" button back to home

## Assets
- Use the uploaded photo of you two as the scratch-card reveal image (copied into `src/assets/`)
- Other 5 reference screenshots are inspiration only — not embedded
- Plaid background + torn-paper + sticker visuals built with CSS / SVG (no extra image dependencies)

## Game Completion State
- Stored in `localStorage` so progress persists across refreshes
- Final surprise route checks all 3 flags before unlocking; otherwise redirects to hub with a cute "play the games first 🙈" toast

## Technical Notes
- TanStack Start file-based routes: `index.tsx`, `hub.tsx`, `scratch.tsx`, `match.tsx`, `spin.tsx`, `surprise.tsx`
- Scratch card via HTML canvas + pointer events
- Confetti via lightweight `canvas-confetti` package
- Google Fonts: "Caveat" (handwritten) + "Fraunces" (serif)
- No backend / database needed — fully client-side
