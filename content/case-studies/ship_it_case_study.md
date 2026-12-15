# Ship It!

**Role:** Creator, designer and builder  
**Company:** Tillhouse Ventures  
**Status:** Public since December 14, 2026. Free to play at [tillhouse.co/shipit](/shipit) and on [itch.io](https://tillhouse.itch.io/ship-it)  
**Built:** November 21 – December 14, 2026

## Overview
Ship It! is a 16-bit isometric business sim with two ways to play. Both start in a garage.

In **Agency Mode** you quit your job with a laptop and $2,000. You take small website gigs, plan each build, survive the incidents (and your own stress), hire a team, move into a real studio, and eventually take a whole office building.

In **Startup Mode** you build one product from an idea: a social network for sourdough starters, scheduling software for dental offices, or a note-taking app that works from your facial expressions. You start with $5,000, ship features, look for users who actually want what you're making, and decide whether to stay bootstrapped or take venture money (and the board opinions that come with it). It can end in an IPO, an acquisition, a quietly profitable company, or your own AI copilot taking over.

It plays in the browser, on a laptop or a phone, with no install and no account. It's wholesome and cozy, with light satire about agency and startup life: clients with vague briefs, the Cloud going down, Big Tech recruiters you can only fight off with the office bunny, and investors who want you to add AI, add a crypto wallet, or rebrand with fewer vowels.

## What I built
**Agency Mode**
- **Three phases of play.** The garage (solo, one desk, a cat), the Studio (a team of designers, developers, marketers and a PM, plus a bunny), and the Empire (a whole floor with a skyline view and a server room).
- **A full agency loop.** Lead cards, counter-offers, a build board with stack and scope trade-offs, a live forecast, mid-build levers (crunch, bug bash, demo, freelancer), launches with grades and client reviews, and a weekly P&L.
- **Things going wrong.** Ten external threats, including bot swarms, breaches, ransom notes, heat waves and cloud outages, each with choices and visible costs.
- **The boardroom.** Nine decisions with real consequences, from return-to-office policy to Big Tech poaching your best people.
- **138 client leads** across local businesses, startups, mid-market companies and enterprises, each with its own brief.

**Startup Mode**
- **Three products to build.** Loaf (a consumer phone app), Molar (a web app for dental offices) and Nod (a desktop app with a webcam). Each has its own deck of 55 to 58 feature cards, its own growth curve and its own way of making money.
- **Growth versus product.** A product-market fit meter tracks how well your users fit and how good the product is. Paid ads and influencer deals bring in people who don't fit, so pushing growth too hard raises churn, support load and bad reviews. You can pause growth and fix the product.
- **A product demo you can click around in.** The Demo button opens the product you're building in a pixel-art phone, browser or desktop window, made from the features you've shipped. Rushed features show placeholder text and broken images, bugs make the screen glitch, tech debt keeps the loading spinner going a beat too long, and investor requests look exactly as bolted-on as they are.
- **Bootstrap or raise.** Angels offer a pre-seed, a VC offers a seed round when you leave the garage, and later rounds follow. Raising brings a board with a mood, quarterly targets and its own feature requests, and it turns your paid ads up to a board-sized budget. The satire is in the rules.
- **Scaling up.** An Incubator and an HQ, Sales, Customer Success and QA hires, B2B deals with promises your salesperson shouldn't have made, add-on products, and a company card ("$X ARR · Valued at $Y") as the score.

**Both modes**
- **Hollr, the office team chat.** Channels for the team's chatter, wins and the cat, plus bots that report outages and a board that posts cheerfully passive-aggressive investor updates.
- **The founder's desk.** A pixel close-up of your desk that fills up with things you earn over a run. Click them: the cat wakes up and the duck squeaks.
- **Annex rooms.** A pitch room, a sales bullpen with a gong, a user research lab with a one-way mirror, and a rooftop.
- **A phone layout.** Upright on a phone the game stacks the office, the panel and a tab bar, cards fit the screen, the pixel art stays sharp at any screen density, and the phone's Back button closes whatever is on top.
- **More than one ending** in each mode. Where you end up depends on the choices you make along the way. No spoilers here.

## How I built it
I built Ship It! with **Claude Code** over about three and a half weeks: 150 commits on 11 working days between November 21 and December 14. 141 of those commits were made together with Claude, 131 with Claude Opus 5.5 and 10 with Claude Sonnet 5.5.

My job was the product and game director role: the design docs, the pacing targets, playtesting, and deciding what made the game more fun. Claude wrote the code, the content and the tests, and ran headless balance simulations after every change so I could tune the pacing with data instead of guesses.

It came together in stages:
- **Agency Mode in three days (November 21–23).** A design doc, then milestone by milestone (M1 Garage, M2 Studio, M3 Empire), with playtest fixes in between.
- **Startup Mode in two days (November 26–27).** First a separate design doc, then six milestones, from the shared foundations to a polish and humor pass, plus Hollr. Before Claude touched any shared code, it recorded full Agency games from fixed seeds as a golden test, so every change had to leave Agency Mode exactly as it was.
- **Playtesting and four rounds of work (December 1–2).** I played Startup Mode and logged 20 issues. Before fixing anything, Claude audited every screen in both modes for clutter, with no code changes, and I decided what to cut. Round 1 was the new interface: actions first, sections that fold away until they matter, and a quieter first day. Rounds 2 to 4 covered gameplay and balance, deeper feature decks with bugs you can see and squash, and a QA hire.
- **Phones (December 2).** Three passes: the layout, then the cards, then sharp pixel art, easier taps and sound.
- **Launch (December 8–14).** Link previews and sharing, the founder's desk, a build for game sites, player questions and play stats. It went public on December 14, here and on itch.io.

How the work ran:
- **One session and worktree per milestone.** Each milestone or round ran in its own Claude Code session on its own git worktree and branch, and was merged into main when it was done. Some ran side by side: the founder's desk was built while launch prep landed on main.
- **Written plans first.** Every stage started from something written down: a design doc, the playtest log or the audit. Claude worked through it in checkpoints and wrote up each one in the changelog.
- **Player feedback and play stats.** Since November 26 the game has sent anonymous play stats to tillhouse.co: play time, progress, which mode people pick and how far startups get. Since launch it also counts which hidden features players find. [Verdancy](/work/verdancy) asks players one short question at natural pauses (the pause menu, the first launch, leaving the garage, an ending) and never during play.

A few decisions mattered most:
- **A deterministic simulation.** Game logic is pure TypeScript with no rendering in it. The same seed and the same actions always give the same game, which made saving, testing, balancing and the golden test straightforward.
- **One engine, two modes.** Startup Mode is a new set of rules and content on the same engine, office, founder, team and build board, not a second game.
- **Balance by simulation.** Reference bots play hundreds of games headlessly. In Startup Mode a human-like bot, playing bootstrapped, survives the garage in 72% of Loaf runs, all Molar runs and 94% of Nod runs, and leaves the garage at about 10 minutes with every product.
- **Palette-locked pixel art, drawn in code.** Every sprite goes through a fixed 32-color palette, and a test fails if anything else reaches the screen.
- **No audio files.** Three original music tracks (lo-fi, thrift-store funk and robot disco) and every sound effect are synthesized live with the Web Audio API, so there's nothing to license.
- **No runtime AI.** Content was written at build time and committed as JSON, so the game has no API costs and no keys in the client.

## Tech stack
- **Claude Code** with **Claude Opus 5.5** (and Claude Sonnet 5.5 for two rounds) for design, code, content, tests and balance tuning
- **Phaser 3** for the isometric renderer and sprite animation
- **TypeScript** and **Vite**
- **Web Audio API** for generative music and sound effects
- **Vitest** for over 200 tests covering determinism, saves, the economy, content, the palette, the Agency golden test and Startup Mode's text lengths
- **Verdancy** for in-game player questions
- **Next.js on Vercel** to host the game at tillhouse.co/shipit and collect anonymous play stats
- About 24,000 lines of TypeScript and 7,100 lines of content JSON

## The trailer and screenshots
The teaser trailer was updated in December to show Startup Mode, the phone layout, Hollr, the product demo and the founder's desk alongside Agency Mode. The trailer and the screenshots on this page were also made with Claude Opus 5.5 in Claude Code. Claude scripted Chrome to stage each scene in the real game, added cinematic title cards and camera moves, and recorded live gameplay with the game's own soundtrack and sound effects. There is no video editing software involved: every frame is the actual game running.

## Why it matters
Ship It! is a test of how far one person can get with a strong AI coding partner when they act as the director: clear design intent, fast playtest loops, and tight feedback. Agency Mode went from an empty folder to three phases of playable, balanced game in three days. Startup Mode, a second way to play on the same engine, took two more. The rest of the time went to what makes something ready for other people: playtesting, cutting clutter, phones, and ways to hear from players once they're playing.
