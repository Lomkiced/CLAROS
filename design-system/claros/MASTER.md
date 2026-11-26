# Claros Design System — MASTER

Single source of truth for every Claros surface. Read this before creating or editing any component. Page-specific deviations live in `design-system/claros/pages/<page>.md` and override this file only where they say so.

- **Style:** Flat, typographic luxury minimalism (Obsidian Black · Charcoal Gray · Gold-Yellow). Hierarchy comes from type, whitespace and 1px hairlines. No shadows, no gradients, no glass.
- **Surface modes** (Impeccable): marketing pages are *Persuade*; dashboard, kit viewer and tools are *Operate* (scanability and consistency over expression).
- **Tokens:** every color, font and radius is a CSS variable in `src/app/globals.css`. Components use the semantic Tailwind classes below, never raw hex values.

---

## 1. Color

### Surfaces and text

| Role | Tailwind class | CSS variable | Dark (Default) | Light |
|---|---|---|---|---|
| Canvas (page background) | `bg-background` | `--background` | `#202025` | `#F4F4F5` |
| Elevated surface (header, cards, inputs, popovers) | `bg-card` / `bg-popover` | `--surface` | `#0B0B0E` | `#FFFFFF` |
| Hairline border | `border-border` | `--border` | `#32323A` | `#D4D4D8` |
| Form control border | `border-input` | `--input` | `#71717A` | `#71717A` |
| Primary text | `text-foreground` | `--foreground` | `#FAFAFA` | `#09090B` |
| Secondary text | `text-muted-foreground` | `--muted-foreground` | `#B4B4BE` | `#52525B` |
| Hover / selected neutral fill | `bg-secondary` `bg-muted` `bg-accent` | `--secondary` `--muted` `--accent` | `#2B2B33` | `#E4E4E7` |

### Brand and semantic accents

| Role | Tailwind class | CSS variable | Dark (Default) | Light | Allowed use |
|---|---|---|---|---|---|
| **Brand: Luxury Gold-Yellow** | `bg-primary` `text-primary-foreground` | `--primary` (`#EAB308`) / `--primary-foreground` (`#09090B`) | `#EAB308` / `#09090B` | `#EAB308` / `#09090B` | Primary buttons, active-tab/nav indicators, selected mode border. Nothing else. |
| **Focus ring** | `ring-ring` `outline-ring` | `--ring` | `#EAB308` | `#854D0E` | Visible `:focus-visible` outlines only. |
| **Success: Emerald** | `bg-success` `text-success-foreground` | `--success` | `#10B981` | `#10B981` | Completed checklist items and correct quiz answers only. |
| Error | `text-destructive` | `--destructive` | `#F87171` | `#DC2626` | Validation and failure messages only. Not a brand color. |

**Rules**

1. Luxury Gold-Yellow (`#EAB308`) is the only brand color, paired with Obsidian Black ink (`#09090B`) on filled buttons. Do not introduce a second brand accent or gradient.
2. Emerald appears only on a completed state, and always with a check glyph. Never use it as decoration, as a category color or for text.
3. Links and body emphasis are `text-foreground` with an underline. Never put bright yellow text directly on light backgrounds.
4. Badges, tags and mode labels are neutral (`border-border` outline or `bg-secondary`). One badge style, never several colors.
5. Charcoal Gray canvas (`#202025`) with Obsidian Black cards and headers (`#0B0B0E`) is the default theme (`next-themes`, `class` strategy); neutral stone-gray light mode (`#F4F4F5`) is supported via the footer appearance toggle. Check both themes independently.

### Contrast (WCAG, computed)

| Pair | Dark (Default) | Light |
|---|---|---|
| Primary text on canvas | 15.5:1 | 18.1:1 |
| Primary text on elevated surface | 18.8:1 | 19.9:1 |
| Secondary text on canvas / surface | 7.9 / 9.6:1 | 7.0 / 7.7:1 |
| Obsidian ink (`#09090B`) on Gold-Yellow (`#EAB308`) | 10.4:1 | 10.4:1 |
| Focus ring (`--ring`) on canvas | 8.5:1 | 6.2:1 |
| `--success-foreground` (`#022C22`) on emerald | 6.0:1 | 6.0:1 |
| Form control border on surface | 4.1:1 | 4.8:1 |
| Emerald on surface (indicator only) | 7.8:1 | 2.5:1 |

**Known deviations (accepted, mitigated):** the light-mode emerald indicator (2.5:1) sits below the 3:1 non-text target. Completion is always signaled by a check glyph and struck-through text, never by color alone.

---

## 2. Typography

Loaded with `next/font/google` in `src/app/layout.tsx`.

| Font | Variable | Tailwind | Use |
|---|---|---|---|
| **Plus Jakarta Sans** | `--font-jakarta` | `font-sans` (default), `font-heading` | Headings, body, all UI |
| **JetBrains Mono** | `--font-jetbrains-mono` | `font-mono` | **Only** timestamps (`04:12`) and code or tool snippets |
| **Syne** | `--font-brand` | `font-brand` (`uppercase`, `600`) | **Only** the all-caps `CLAROS` brand wordmark when rendered as text |

Do not use mono for labels, badges, numbers in prose or "technical flavor", and do not use `font-brand` outside the `CLAROS` wordmark.

### Scale

| Token | Class | Size / line-height | Weight | Tracking | Use |
|---|---|---|---|---|---|
| Display | `text-4xl sm:text-5xl` | 36–48 / 1.1 | 600 | `tracking-tight` | Landing H1 only |
| H2 | `text-2xl` | 24 / 1.25 | 600 | `tracking-tight` | Section headings |
| H3 | `text-base` | 16 / 1.4 | 600 | normal | Item and card titles |
| Lead | `text-base sm:text-lg` | 16–18 / 1.6 | 400 | normal | Hero supporting text |
| Body | `text-sm` | 14 / 1.6 | 400 | normal | Default UI and reading text |
| Caption | `text-xs` | 12 / 1.5 | 500 | normal | Metadata, helper text |

- Weights in use: **400, 500, 600**. No bold (700+), no light.
- Headings use `text-balance`. Reading text stays within 65–75ch (`max-w-prose` or narrower).
- Numerals in data and counts use `tabular-nums`.

---

## 3. Spacing, radius, borders

- **Base unit:** 4px. Prefer 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96.
- **Section rhythm (landing):** `py-14 sm:py-16` between sections, `py-12 sm:py-16` for the hero. More space above a heading than below it.
- **Container:** `mx-auto max-w-6xl px-4 sm:px-6`. Text blocks cap at `max-w-2xl` or `max-w-3xl`.
- **Radius:** `--radius: 0.5rem`. Cards, inputs and buttons use `rounded-lg` (8px) or `rounded-md`.
- **Borders:** 1px `border-border`. Never thicker. No colored side-borders.
- **Elevation:** none. Popovers and menus are distinguished by `border` and `bg-popover`, not shadows.

---

## 4. Components

| Component | Rule |
|---|---|
| **Card** | `bg-card` + 1px `border-border`, `rounded-lg`. Identical everywhere: no tint, no colored border, no gradient, no shadow. Never nest cards. Prefer hairline-divided lists to grids of cards. |
| **Button** | One primary (`bg-primary text-primary-foreground`) per view. Secondary is `outline`; tertiary is plain text. Label names the action ("Generate action kit"). No leading decorative icon. |
| **Input** | `bg-card`, `border-input`, `rounded-lg`, focus ring `--ring`. Always has a label (visible or `sr-only`). |
| **Tabs** | `line` variant. Active tab: foreground text with a 2px gold-yellow underline. No pill fill. |
| **Badge** | Neutral only. Used for status, never for decoration or category color. |
| **Checklist item** | Complete: emerald check, struck-through muted text. Incomplete: empty 1px circle. Timestamp in `font-mono`. |
| **Quiz option** | Correct answer: emerald check plus the word "Correct". Wrong: `destructive` text plus "Incorrect". |
| **Skeleton / progress** | Neutral `bg-muted`; progress fill is `bg-primary` (or `bg-success` on completed checklists/decks). |
| **Toast** | Neutral surface, no rich colors. |

---

## 5. Icons

Library: `lucide-react`, 16px (`size-4`), default stroke. Decorative icons beside visible text get `aria-hidden`; icon-only buttons get an accessible name.

**Allowed (functional + official brand mark):** play / pause, copy, export / download, check (completion), close, mobile menu toggle, chevrons for expand or step, external-link marker when leaving the site, plus the transparent `Claros` monogram (`/claros-logo.png`) in navigation headers.

**Not allowed:** an icon beside every heading, an icon on every feature card, sparkle or "AI" glyphs, decorative arrows on links and buttons, emoji or unicode glyphs as icons.

---

## 6. Motion and interaction

- Transitions: `150ms ease-out` on color, border and opacity. No layout-shifting hover effects.
- One purposeful animation per view at most. Respect `prefers-reduced-motion` (globally handled in `globals.css`).
- Every clickable element has `cursor-pointer`, a hover state and a visible `:focus-visible` indicator (2px focus outline, 2px offset).
- Touch targets ≥ 44px tall for primary actions on mobile.

---

## 7. Anti-patterns (do not ship)

- Rainbow cards, multi-colored badges, tinted gradient boxes, gradient text.
- Eyebrow labels above headings; numbered sections without meaning.
- Grids of identical icon + heading + text cards as page structure.
- Drop shadows, glassmorphism, blur used as decoration.
- Raw hex values or one-off Tailwind palette colors (`bg-emerald-500/10`, `text-blue-600`) in components.
- A third UI font, or monospace used as a costume.

---

## 8. Pre-delivery checklist

- [ ] Only semantic token classes; no raw hex or palette colors
- [ ] One neutral card style with 1px hairline; no shadows
- [ ] Gold-yellow only on primary buttons, active tab/nav indicator and focus ring; emerald only on completed states
- [ ] Icons only where functional
- [ ] Fonts: Jakarta everywhere, JetBrains Mono only for timestamps and code
- [ ] Dark (default) and light both checked; contrast ≥ 4.5:1 for text
- [ ] Keyboard focus visible; labels on all controls
- [ ] Checked at 375px, 768px, 1280px
- [ ] `impeccable detect` run over changed UI files
