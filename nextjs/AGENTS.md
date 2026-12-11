# AGENTS.md: fitness website template (Next.js)

Website for a fitness or sports training club with coaches, a weekly schedule and membership plans, as a Next.js 16 App Router project (TypeScript, static export: `npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). The scroll motion is CSS scroll-driven animations plus a small motion kit in `lib/motion/`. Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-enter` and `data-8b-part`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the interactive parts and scene scripts use:
  - `components/sections/Nav.tsx`: `.nav__bar` (gets `data-hidden` while scrolling down), `.nav__menu`, `.menu`, `.menu__close`
  - `components/ui/PausedStage.tsx`: `.op-s1` (gets `data-paused` off screen)
  - `components/ui/ContactForm.tsx`: `.ct-form`, `.ct-status`, `data-ok`, `data-error`
  - scenes: `.ds-grid` `.ds-tile` (disciplines), `.wk-stage` `.wk-view` `.wk-track` (week), `.fq-rail` `.fq-ball` (faq), `.ct-run` `.ct-title` (contact)
- `style={{ '--len': 'N' }}` = characters in that display line, spaces included: `Faster than` is 11, `your own` is 8, `shadow` is 6, `Breathe. Move. Repeat.` is 22. Set N to the new count when the text changes; a trailing ® counts as one ("arcline®" is 8, "Only forward®" is 13).
- The scroll scenes read these classes: opening `.op-s1` `.op-line` `.op-line--1` `.op-line--2` `.op-line--3` `.op-meta` `.op-photo` `.op-ring` `.op-slide` `.op-dim` `.op-ground` `.op-card` `.op-title2` `.op-orb`; method `.mt-gap` `.mt-chip` `.mt-after` inside the three `span` rows of `#method-title`; disciplines `.ds-grid` `.ds-tile`; lab `.lb-stage` `.lb-lens` `.lb-ring` and the `li` items of `.lb-notes`; week `.wk-stage` `.wk-view` `.wk-track` `.wk-progress`; recovery `.rc-window` `.rc-sun` `.rc-cool` `.rc-sea`; faq `.fq-list` `.fq-rail` `.fq-ball`; contact `.ct-run` `.ct-title` `.ct-line`.
- The spheres, orbit rings and slide corner marks are CSS and SVG, not images: recolour them through the CSS variables in the tokens file in `styles/`.
- The wordmark is written in lower case ("arcline") in the nav and the footer: a case-sensitive search for "Arcline" misses it.
- Colours and fonts are variables in the tokens file: `--color-1` #ffffff (white slides), `--color-2` #0b1019 (text and dark buttons), `--color-3` #1a2333 (navy slides), `--color-4` #dbe4ec (misty page background), `--color-5` #9db1c4 (blue-grey mist, rules, rings), `--color-6` #536477 (slate secondary text), `--color-7` #2f54e0 (cobalt blue for keyboard focus rings and focused form fields), `--color-8` #edf2f6 (pale panels and fields); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (favicon, phone, email, form, social) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove the row.
- Book a test buttons in the nav, the phone menu and the first screen, and "Book a lab test" in lab: now `#contact`; owner's target: your booking page, or keep `#contact` if the form takes bookings.
- Start Base / Start Build / Start Peak in membership: now `#contact`; owner's target: the sign-up or checkout URL of each plan.
- The form in `components/ui/ContactForm.tsx` (fields `name`, `email`, `sport`, `goal`) sends nothing: it checks the fields and shows a line. Post `new FormData(form)` to the owner's service (Formspree or similar) in `submit()`, or delete the form.
- The name Arcline (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (25, Unsplash: opening 2, method 3, disciplines 6, coaches 4, lab 1, week 7, stories 1, recovery 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Prices and plan terms: Base €89, Build €159, Peak €249 a month, "billed monthly, no joining fee, pause any time for injury or travel", the entry test included in every plan, and each plan's four inclusions (membership, FAQ "Can I pause my membership?").
- Retest cycle and test length: "Two hours in the lab", twelve-week blocks adjusted every Sunday, retest every twelve weeks on Base and Build and every eight weeks on Peak, "a report the same day" (method, lab, membership, FAQ).
- Lab equipment and claims: breath gas, blood lactate, force plates, video at 240 frames a second, a treadmill, bike and swimming flume (lab, FAQ "What happens in the lab test?").
- Coaches: Daniel Okafor, Maya Ferreira, Tomas Lindqvist, Ines Varga, their roles, and "Every coach holds a sport-science degree and a current race licence" (coaches, photo alt texts).
- Member quotes and results: Lena Brandt, half marathon 1:41 to 1:32; Samir Haddad, trail runner; Julia Moretti, club tennis (stories).
- The weekly schedule: session times, places and the lines "forty easy minutes", "groups of four", "Most members mix three sports in one week" (week).
- Facilities: the recovery suite (cold plunge, sauna, weekly physio slots, sleep coaching), "Bike racks, ten parking spaces and showers with towels" (recovery, FAQ, week).
- Address and hours: "Harbour Street 1, 1000 Copenhagen" (invented), "Mon-Fri 06:00-21:00, Sat-Sun 07:00-15:00", "Club and lab on the harbour in Copenhagen" (contact, footer).
- Phone and email (now +45 00 00 00 00 and lab@arcline.example), the promise "A coach will call within one working day" (the form's `data-ok` text) and "Call the club and a coach will answer" (FAQ).
- Registered trademark signs: "arcline®" (nav, footer) and "Only forward®" (opening); remove the ® unless the marks are registered.
- The five sports, "Most members start from three sessions a week or fewer" (FAQ), "a coach who has raced it" (disciplines), "© 2026 Arcline Performance Club" (footer), the title and meta description.

## Known limits
- Without JavaScript the phone menu button cannot open the overlay. On phones the footer links only Method, Lab, Week and Membership, and the first screen links Contact, Membership and Method; Sports and FAQ have no other link.
- Without scroll-driven animation support (Firefox today) or with reduced motion on, the page shows its finished layout: the tiles in their collage, the lens open with the four measures in place, and the week as a row that scrolls sideways by hand.
- The method heading moves exactly three rows through CSS `:nth-of-type` rules, and the slide of the words after the first two photo chips is a fixed share of those words' widths: after new words the motion starts from a slightly different place, and a fourth row would stay still unless the rules get a fourth entry.
- On phones the last tiles of the disciplines deck travel to places below the screen, so part of their path is out of view.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Arcline left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #ffffff, `primary` or `on-surface` #0b1019, `navy` #1a2333, `neutral` #dbe4ec, `mist` #9db1c4, `secondary` #536477, `tertiary` #2f54e0, `panel` #edf2f6. Fonts: `font-geist`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Membership.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`);
  - icon buttons: `.m-iconbtn`;
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__label`);
  - badges and tags: `.m-badge`, `.m-chip`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
