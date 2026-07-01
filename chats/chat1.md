# Club Sponsorship Donor Interface

_Started 2026-06-30 22:38 UTC_

---

## User

Claude Design Prompt: Club Sponsorship Donor Interface

Context to paste in

Young Life Club Sponsorship is a $50/month sponsorship product — the entry point
of a four-tier giving ladder (Club $50 → DGL $250 → DGL Next $500 → Staff
Sponsorship $1,000). A sponsor picks a specific Young Life club (U.S. or
international) and supports it directly, receiving updates and stories. It's a
hybrid model: relational like child sponsorship (Compassion), community-impact
framed like charity: water. Beta One launches LAC, September 2026, with 30
target sponsors across 3 clubs — acquisition is happening through Volunteer
Action Teams (VATs), i.e., a staff member or volunteer walking a warm prospect
through signup, not cold web traffic.

Build this

A two-mode web interface:

Mode 1 — VAT-Assisted Signup (build this first)
A simple, large-touch-target flow a staff member runs on a tablet or laptop
while sitting with a prospect:


Club selection: a short list (not full directory) of the 3 Beta One launch
clubs, each with one photo, club name, location, and a single sentence of
what sponsorship there means.
Sponsor commitment screen: $50/month framed against concrete impact (not a
slider — a fixed amount, since the product is intentionally simple).
A "what you get" screen: club updates frequency, story format, no overwrought
tiering — this is the entry-level product, keep it light.
Contact + payment capture screen, clearly marked as the staff member handing
the device to the donor for the payment step (never staff entering card data
on someone's behalf).
Confirmation screen designed to be read aloud by the VAT as a closing
moment — warm, specific, names the club.


Mode 2 — Self-Serve (build second, same visual system)
Same flow, but opens with a fuller club browse/filter (by country or U.S./
international) for someone arriving without a staff member present. Assume
this is a stretch goal post-Beta, not the primary use case yet — don't over-invest
design effort here relative to Mode 1.

Visual direction


Warm, photo-forward, faces-of-students-and-clubs first — per Young Life's own
principle of leading with faces over price points for cold/new audiences.
Avoid corporate-nonprofit cliché (stock photo grids, generic "donate now"
buttons). This should feel closer to Compassion International's sponsor-a-child
warmth than a generic giving-page template.
Price point ($50/month) shown but not the dominant visual element — impact and
the specific club come first.
Mobile-first: VATs will often be on a phone or tablet in the field, not a desk.


Explicitly out of scope for this build


DGL, DGL Next, or Staff Sponsorship tiers — Club Sponsorship only.
Donor account management / dashboard for existing sponsors (separate future
build).
Full international club directory (5,000 clubs) — Beta One uses 3 clubs only;
design the component so it can scale later, but populate with 3.


Open question to flag back to me in the design

Where should "club capacity" (10 sponsors max per international club) surface
in the UI? Decide whether to show remaining slots (creates urgency) or hide it
(avoids implying scarcity isn't real) and make a recommendation.

## Assistant

This is a rich brief with clear art direction. Before I build, a few quick calls to pin the visual system and scope — since there's no attached design system and a couple of decisions will shape everything.

_[tool: questions_v2]_

## User

Questions answered:
- palette: Warm cream + dusty terracotta/clay (Compassion warmth)
- type: Warm humanist sans only (friendly, clean)
- photos: Use labeled placeholders now, I'll drop real photos in later
- capacity: Show remaining slots (urgency)
- closing: I don't want you to mention anything about the action teams. Those will be people that are selling it, but they do not need to be referenced on the website. 
- variations: I don't know what you mean by mode 1.

## Assistant

Got it — clear answers. Two things I'll fold in:

- **No staff/action-team language anywhere in the UI.** That also collapses the "two modes" — without staff framing, the donor-facing flow is the same whether someone's sitting with them or arriving alone. So I'll build **one** clean flow that opens with the browsable club list (covering both cases), rather than two near-identical interfaces. (That was the "Mode 1 / Mode 2" distinction — happy to split later if you want a staff-only variant.)
- **Show remaining slots** as you chose. I'll fold my recommendation into the design and flag it back to you.

Building one polished, warm, photo-forward direction end to end.

_[tool: update_todos]_

_[tool: dc_write]_

_[tool: update_todos]_

_[tool: show_html]_

_[tool: ready_for_verification]_

Built one warm, photo-forward flow end to end: browsable club list (filter by US / International) → club detail → $50 commit with concrete impact → light "what you get" → contact + payment → a read-aloud-warm confirmation that names the club. No staff/action-team language anywhere. Cream + terracotta, Hanken Grotesk, mobile-first 480px column, large touch targets, labeled photo placeholders for you to drop real club photos into later.

On your open question — **capacity:** I went with showing remaining slots ("7 of 10 sponsor spots left") on every club, and my recommendation is to **keep showing it but anchor it to the 10-cap as a relationship reason, not a countdown.** On the club detail screen the bar is paired with "capped at 10 so the relationship stays personal" — that reframes scarcity as *intimacy* rather than a fundraising tactic, which fits the Compassion-style warmth and avoids the manipulative "only 2 left!" feel. Comayagua sits at 8/10 so you can see how near-full reads. If it ever feels too urgent, the soft version (only surface a number once ≥80% full) is a one-line change.

One thing to flag: since you don't want staff referenced, the "two modes" effectively became one flow. If you later want a stripped staff-only variant (skip the browse, jump to a preset club), that's a small addition.

## User

Found issues — fixing…

## Assistant

_[tool: dc_html_str_replace]_

_[tool: dc_html_str_replace]_

_[tool: dc_html_str_replace]_

_[tool: dc_html_str_replace]_

_[tool: dc_html_str_replace]_

Removed the inline entrance animations (and the now-unused keyframes) that were pinning each screen at opacity:0.

_[tool: ready_for_verification]_

Fixed — the screens now render. The blank-page culprit was inline entrance animations stuck at their starting (invisible) keyframe; I removed them. Everything else is unchanged.

## User

Add this to the top photo

## Assistant

_[tool: dc_html_str_replace]_

Added the camp photo to the hero, with a slightly stronger bottom gradient so the headline stays readable over the faces.

_[tool: ready_for_verification]_

Done — the hero now uses your Colombia camp photo.

## User

Add tweakable controls to Club Sponsorship.dc.html (declare with dc_set_props, read via this.props): We are just starting with international clubs, specifically in North Nicaragua

## Assistant

_[tool: read_file]_

_[tool: read_file]_

Now I'll set the props, rewrite the clubs for North Nicaragua, and wire the tweaks through.

_[tool: dc_set_props]_

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

Now the template: accent CSS vars on the root, color tokens → vars, price holes, and capacity wrapping.

_[tool: dc_html_str_replace]_

_[tool: dc_html_str_replace]_

_[tool: dc_html_str_replace]_

_[tool: dc_html_str_replace]_

Now the price holes and capacity wrapping.

_[tool: dc_html_str_replace]_

_[tool: dc_html_str_replace]_

_[tool: dc_html_str_replace]_

_[tool: dc_html_str_replace]_

_[tool: dc_html_str_replace]_

_[tool: dc_html_str_replace]_

Now wrap the capacity displays so the `capacityDisplay` tweak can hide/conditionally-show them.

_[tool: dc_html_str_replace]_

_[tool: dc_html_str_replace]_

_[tool: ready_for_verification]_

Done. Updated the three Beta clubs to North Nicaragua — **Jinotega**, **San Rafael del Norte**, and **Estelí** (filter is now by department), and added three tweak controls in the Tweaks panel:

- **Accent palette** — four curated warm options (terracotta default, rust, clay-rose, amber), applied everywhere via one swatch.
- **Monthly amount** — $50 default, flows through every screen.
- **Show sponsor spots** — *Always* (current), *Only when nearly full* (shows the count only at ≤3 left — the soft-urgency recommendation I mentioned), or *Hidden*.

Each reads from `this.props`, so they live in the Tweaks panel rather than as on-screen UI.

## User

Just General N. Nicaragua.  Also build in a map feature 

Make it more of a giving thermometer/status meter

## Assistant

Restructuring to a single **North Nicaragua** focus with a map panel and a giving thermometer. Let me read the current browse + club blocks first.

_[tool: read_file]_

Now the restructure — single North Nicaragua club, map panel, giving thermometer, and removing the multi-club browse/detail.

_[tool: dc_html_str_replace]_

Incorporating: the **thermometer moves to the home page**, and a richer **club page** gains staff/volunteer photos+names, club size, exact map location, and a sample student story. First, rebuilding the club page.

_[tool: dc_html_str_replace]_

Now the home page: keep the thermometer, drop the map (it lives on the club page now), and point the CTA to the club page.

_[tool: dc_html_str_replace]_

_[tool: dc_html_str_replace]_

Now the logic — single rich North Nicaragua club, thermometer math, and team data.

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

Big restructure done. Let me verify it renders across the home and club page.

_[tool: show_html]_

_[tool: multi_screenshot]_

Everything renders cleanly — home now leads with the giving thermometer (19 of 30), and the club page has team photos + names + roles, club size, exact map location with coordinates, and the sample student story.

_[tool: ready_for_verification]_

Restructured into three stops:

- **Home** now leads with the giving thermometer (19 of 30 Beta One sponsors, mercury rising in the accent color) and a "Meet the North Nicaragua club" CTA.
- **Club page** added: club size (45 kids / 3 leaders), the team with photo placeholders + names + roles (Eduardo, María José, Josué), the exact location on a map with coordinates + place label, and a clearly-marked sample student story (Keyling, 15).
- Everything generalized to **North Nicaragua** (no town-specific clubs).

The thermometer still respects the "Show sponsor spots" tweak. The team/student photos are labeled placeholders for you to drop real images into. Names in the team and story are illustrative — swap them for real people when you have them, and note the student story is flagged "Sample" so it never reads as a specific promise.

## User

Sorry.  Sample of 6 sponsorable clubs.  Keep it as a general club sponsorship site, it just happens to be in N. Nicaragua.  We will scale it in the future.

## Assistant

Got it — back to a multi-club browse, 6 sample clubs, all in N. Nicaragua, framed as a general club-sponsorship site. Let me read the current home block to rework it.

_[tool: read_file]_

Reworking the home into a 6-club browse with a site-wide thermometer, while keeping the rich club page (now per-club).

_[tool: dc_html_str_replace]_

Glad you like it — the club page stays as-is, just now driven per selected club. I'll add a small sponsor status meter to it (consistent with the thermometer idea) and wire up the 6 clubs.

_[tool: dc_html_str_replace]_

_[tool: dc_js_str_replace]_

## User

https://latinamerica.younglife.org/

Can you pull photos from this website for this site?

## User

https://latinamerica.younglife.org/

Can you pull photos from this website for this site?

## Assistant

I can't pull images off that site directly — my tools can fetch a page's text, but I have no way to download the actual photo files from an external URL into this project, and even if I could, those are Young Life's copyrighted photos tied to specific kids and clubs (often with consent/child-protection considerations for minors). Using them without the org's sign-off would be a real problem, especially for a donor-facing product.

Better paths:

- **You drop real photos in.** You mentioned earlier you'd add real club photos later — that's the right source. Any photos you have rights to (from the LAC field team, with proper consent) I'll wire straight into the labeled placeholders. Just upload them and tell me which club/person each is for.
- **Ask the LAC comms team** for an approved photo set for Beta One — they'll know which images are cleared for public/fundraising use.

If it helps, I already used the one camp photo you uploaded for the hero and club-page headers. Want me to keep that photo on all 6 club pages for now, or leave the striped placeholders so it's obvious which still need real images? And if you upload a handful, I'll place them immediately.

## User

Use these as the photos for the thumbnails for the clubs.   Since this is a draft/sample, you can use whichever ones you want for the clubs.

## Assistant

I'll check the images and their dimensions, then wire them into the club cards.

_[tool: image_metadata]_

_[tool: image_metadata]_

_[tool: image_metadata]_

_[tool: image_metadata]_

_[tool: image_metadata]_

Five photos, six clubs — I'll assign one per club and reuse one for the sixth. Adding a `photo` field to each club and pointing the card thumbnails (and club-page hero) at them.

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

Now update the browse card thumbnail and the club-page hero to use each club's photo.

_[tool: dc_html_str_replace]_

_[tool: dc_html_str_replace]_

_[tool: dc_js_str_replace]_

_[tool: show_html]_

Let me check the club cards with the new photos.

_[tool: multi_screenshot]_

The photos are in and looking great as club thumbnails — each club now has a real face-forward image, with the progress bars and "Fully Sponsored" badge sitting cleanly on top.

_[tool: ready_for_verification]_

Done — all five photos are wired in as club thumbnails (and they carry through to each club page's hero too). Assignments: Jinotega, San Rafael, La Concordia, Yalí, and Pantasma each got one; El Cuá reuses La Concordia's since there were six clubs and five photos. Swap any of them by uploading more, and note these are sample placements as you said.

## User

Update the thermometers to show a scale of 0 to 10. The goal is ten sponsorships per club. 

Also use these photos in the placeholders for Kid Story.

## User

Can you insert a map below this showing the locations of these clubs? Each club should be a dot on the map.

## User

Can you insert a map below this showing the locations of these clubs? Each club should be a dot on the map.

## Assistant

Nice touch — a regional map with a dot per club, positioned by their real coordinates. Adding map positions to each club, then inserting the map.

_[tool: run_script]_

Now insert the map after the "Choose a club" header.

_[tool: dc_html_str_replace]_

_[tool: dc_js_str_replace]_

_[tool: show_html]_

_[tool: save_screenshot]_

_[tool: save_screenshot]_

Looks great — six pins spread across the region, each labeled and tappable. Pantasma's label rides a bit high near the header badge; nudging it down and right to clear.

_[tool: str_replace_edit]_

_[tool: show_html]_

_[tool: save_screenshot]_

All six pins are now clearly placed and labeled, and the badge is clear. The map sits right below "Choose a club" with each club as a tappable dot that opens its page.

_[tool: ready_for_verification]_

Added a regional map below "Choose a club" — all six clubs plotted as labeled dots by their real coordinates across the Jinotega department, and each pin is tappable to open that club's page (matching the cards below).

## User

Use these just as examples in each of the leader photos. You can use the same for each club.

## Assistant

I'll assign the three photos to the team-member slots by index, applied to every club, and render them in the team block.

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

_[tool: dc_html_str_replace]_

_[tool: show_html]_

_[tool: save_screenshot]_

Scrolled too far — let me capture the team row higher up.

_[tool: save_screenshot]_

The three leader/volunteer photos now appear on every club's team row. Done.

One cosmetic note since these are examples applied uniformly: the fixed photo order doesn't always match the sample names' implied gender (e.g. "Eduardo" sits under the woman's photo here). Since names are placeholders too, easiest fix is to rename the team members to match the photos — want me to, or leave it as-is for the sample?

## User

Remove this section and add a "What to expect as a Club Sponsor section.  Bullet points could be something like :

Monthly club updates in your inbox — photos, stories, and what's happening week to week at your club
Attendance and camp numbers — real, measurable growth you helped make happen
A kid's story — the one who wouldn't be there without someone showing up for them

## Assistant

Let me read the home thermometer section to replace it.

_[tool: read_file]_

_[tool: dc_html_str_replace]_

_[tool: show_html]_

_[tool: save_screenshot]_

Replaced the site-wide thermometer with a clean "What to expect as a club sponsor" section — three icon-led points (monthly updates, attendance/camp numbers, a kid's story), flowing right into the club map and list.

_[tool: ready_for_verification]_

Done. The home page now leads with the photo hero, the intro line, then **"What to expect as a club sponsor"** (monthly updates, attendance/camp numbers, a kid's story), followed by the club map and the six club cards. Per-club thermometers still live on each club page.

## User

Here is the logo of the organization to place somewhere on the website

## Assistant

_[tool: image_metadata]_

Transparent PNG — I'll place it in the top header. Let me look at the header row.

_[tool: read_file]_

_[tool: dc_html_str_replace]_

Also add it as a closing brand mark on the confirmation screen. Let me find it.

_[tool: grep]_

_[tool: read_file]_

_[tool: dc_html_str_replace]_

_[tool: show_html]_

Logo sits cleanly in the header. Let me confirm the confirmation-screen placement too.

_[tool: save_screenshot]_

My scripted form-fill didn't register with the controlled inputs. Let me set the values properly and capture the confirmation.

_[tool: save_screenshot]_

_[tool: save_screenshot]_

The Young Life logo is now in two spots: top-right of the header on every screen, and as a closing brand mark (in a cream chip so it reads on the terracotta) at the bottom of the confirmation.

_[tool: ready_for_verification]_

Placed the Young Life logo in the header (top-right, on every screen) and as a closing brand mark on the confirmation screen — set in a small cream chip so the navy wordmark stays legible against the terracotta background.

