# Jackpota brand accents for blog featured images

Repeating elements from the Jackpota brand kit, used in every blog featured image so the set stays consistent. The main scene of each image is designed from the post's content; these files are the accents.

- `logo.png`: official Jackpota wordmark
- `Coin-*.png`, `Group_216-000.png`: gold coins at various angles and a coin stack
- `App_Icon-*.png`: app icons

**Colors:** black `#000000` background, yellow `#FFCD36`, green `#1EE05C` / vivid green `#01FF41`, white `#FFFFFF`.
**Fonts:** Baby School Italic for headlines (not stored here; get it from dafont.com, "Baby School"), Ubuntu Bold for supporting text.
**Signature elements:** Baby School headline in white + yellow (+ green accents), glowing yellow outline box, gold coins, warm gold glow on black.

**Don't use on blog images:** green SC coins, prize amounts (GC/SC), Free Spins badges, Play Now / bonus CTAs (blog compliance rules).

See the main README's featured image rules for size and safe area.

## Character log (each character once)

| Post | Character | Source |
| --- | --- | --- |
| Hold & Win Slots Explained | Leprechaun (`char-leprechaun-4-pots-riches.png`) | Playson press art for 4 Pots Riches: Hold and Win, a game on Jackpota |
| What Makes a Social Casino Game Worth Coming Back To? | Owl (`char-owl.png`) | Jackpota brand kit promo banner (Preview Banner) |
| Wilds, Scatters and Multipliers | Wolf (`char-wolf.png`) | Jackpota brand kit promo banner (Lucky Drops Wheel) |
| How to Choose the Right Social Casino Game | Cartoon wolf and pig (`char-wolf-and-pig-cartoon.png`) | Jackpota brand kit pop-up (25% Extra Coins) |
| Why Social Casino Games Are More Accessible Today | No character; the app is the hero (live jackpota.com mobile lobby screenshot) | jackpota.com |
| How Gamification Makes Social Casino Games More Fun | No character; Level 25 shield, XP bar and Hot Game / New Game badges (gold glow) | Brand kit badges |
| How Free Spins Work in Social Casino Slot Games | Jackpota Roaring Tiger, robed (`char-roaring-tiger.png`) | Jackpota Roaring Tiger ad (brand kit) |
| Desktop vs. Mobile Casino Play | No character; desktop vs. mobile lobby screenshots with a VS badge (blue and purple) | jackpota.com |
| Inside Jackpota Manor (Halloween 2026 recap) | Pumpkin-headed host and the Sorceress (Jackpota Manor video art) | Jackpota YouTube, Jackpota Manor series |
| Live Dealer Social Casino Games | No character yet (dealer game tiles); to be redone | jackpota.com live dealer tiles |
| What Are Jackpot Slots? | No character yet (jackpot wheel); to be redone | Brand kit wheel |
| Why Hold & Win Slots Are Everywhere | No character yet (game tiles); to be redone | jackpota.com game tiles |
| The Jackpota App: How It Works, From the Lobby to Tournaments | No character; two iPhone 16 devices showing the real app lobby and tournament screens, with a gold trophy (electric blue) | Jackpota iOS app screenshots |
| Why Egyptian Slots Never Go Out of Style | Team lineup: Cleopatra (Cleopatra Wilds), golden pharaoh (Giza Fortunes), cartoon mummy (Magic Mummy Megaways), plus Scarab Temple pyramid and Coins of Ra coin (superhero poster, cyan/gold rim light) | jackpota.com game tiles |
| Blackjack Basics | Caped superhero (crimson glow) with ace, king and 21 tiles | Post's previous featured image, cut out |
| Are Social Casino Games Really Free to Play? | Mythological trio: bearded god with trident, warrior queen, hammer-wielding god (gold/purple) | Post's previous featured image, cut out |
| Best Mobile Slots at Jackpota | No character; phone with slot reels is the hero (teal) | Reels phone from the post's previous featured image |
| How to Keep Social Casino Games Fun | Pink JACKPOT slot machine with a gold stopwatch (magenta); green coins recolored gold | Post's previous featured image, cut out |
| Progressive Jackpot Slots: How One Jackpot Is Shared Across Many Games | Crowned gorilla (`char-chonky-kong.png`) behind a gold JACKPOT marquee sign, with a stack of game tiles (green glow); tile badge and cut edges hidden behind coins | Chonky Kong: Hold & Win game tile on jackpota.com |
| Jackpota Review: What the Community Has to Say | No character; five glossy gold stars over three review speech bubbles quoting real player reviews (purple glow) | Built in HTML/CSS from brand-kit coins and logo |
| Jackpota Promo Code 2027: How to Use JACKPOTA27 and What You Get | No character; a golden ticket carrying the code JACKPOTA27, with brand-kit coins (teal glow) | Built in HTML/SVG from brand-kit coins and logo |
| What Is a Social Casino? | No character; five game tiles (blackjack, roulette, crash, Cleopatra Wilds, 4 Pots Riches) fanned out (green) | jackpota.com game tiles |
| How Do Slots Work? | No character; gold and green slot machine with gears (black and gold) | Built in HTML/SVG |
| Slot Terms Glossary | No character; gold-framed A and Z tiles with term tiles (gold) | Built in HTML/CSS |

Character art from the brand kit's promo banners (owl, wolf, tiger, buffalo, fortune god, cupid, tiki, mariachi and others) can be cut out for future posts. Remove any baked-in badges, text and green SC bills.

## House style (approved): Jackpota promo-banner look

Reference: `templates/style-reference-wolf.html` / `.jpg`. Match Jackpota's own promo banners on jackpota.com:
- **Scene:** a full, bright, saturated background (electric blue, purple, green or gold) with light rays, sparkles and effects like lightning, fireworks, confetti or magic swirls. Darken only the text side.
- **Headline:** chunky glossy 3D Baby School lettering with a gradient fill, a thick dark brown outline and a drop extrusion, in white, gold and green lines.
- **Character:** big, glowing and filling about half the frame, interacting with the topic object.
- **Topic objects:** glossy gold-framed tiles or props.
- **Coins:** lots of them flying, some with motion blur.
- **Label:** a yellow pill as a subtitle (never a CTA).

**Lesson (post 7):** don't paste partial cutouts. If a character is cut off in the source art, either hide the cut behind an object or the frame edge, or skip the character and make the product, such as the app or game tiles, the hero.

**Lesson (post 9):**
- Compare every cutout with the original art. The character must keep its signature look, like the Roaring Tiger's red-and-gold robe.
- If `isnet-general-use` drops parts of a costume, try `u2net` or `isnet-anime`. (`birefnet-general` runs out of memory here.)
- Never fade a body into nothing. Let it run off the frame edge or hide it behind an object.
