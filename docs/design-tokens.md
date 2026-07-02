# Design Tokens

Two token modules drive the visual + motion language across the site.
Every new component **must** consume these instead of hard-coding
Tailwind arbitrary values or per-file easing curves.

- `src/lib/design-tokens.ts` — typography + spacing class strings
- `src/lib/motion-tokens.ts`  — framer-motion easing, durations, variants

If a value you need isn't in a token, **add it to the token module first**,
then consume it. Never inline a raw `text-[10px]`, `tracking-[0.3em]`,
`py-24 lg:py-32`, `max-w-[1200px]`, or a new easing array in a component.

---

## Typography — `TYPO`

```ts
import { TYPO } from "@/lib/design-tokens";
```

| Token             | Use for                                                                 |
| ----------------- | ----------------------------------------------------------------------- |
| `eyebrow`         | Small caps micro-label ("01 — Onboarding", "CASE STUDY · Propease")    |
| `eyebrowLoose`    | Wider-tracked eyebrow used in the hero "Reviewed on" strip              |
| `sectionHeading`  | Section H2 (CTA footer, long-form section titles)                       |
| `bodyLg`          | Long-form body copy inside sections                                     |
| `navLink`         | Nav / back-link label style (TopBar)                                    |

Color is intentionally **not** baked into `TYPO.eyebrow` — apply
`text-muted-foreground`, `text-background/60`, etc. at the call site
so the same token works on light and dark tones:

```tsx
<span className={`${TYPO.eyebrow} text-muted-foreground`}>
  01 — Discovery
</span>
```

## Spacing — `SPACING`

```ts
import { SPACING } from "@/lib/design-tokens";
```

| Token              | Value                       | Use for                            |
| ------------------ | --------------------------- | ---------------------------------- |
| `sectionY`         | `py-24 lg:py-32`            | Standard section vertical rhythm   |
| `sectionYLg`       | `py-28 lg:py-36`            | Closing CTA blocks, hero sections  |
| `gutterX`          | `px-6`                      | Horizontal page gutter             |
| `container`        | `mx-auto max-w-[1200px]`    | Default 1200px content container   |
| `containerWide`    | `mx-auto max-w-[1400px]`    | TopBar / edge-to-edge chrome       |
| `containerNarrow`  | `mx-auto max-w-3xl`         | Prose column inside CTAFooter      |

```tsx
<section className={`${SPACING.gutterX} ${SPACING.sectionY}`}>
  <div className={SPACING.container}>{children}</div>
</section>
```

Prefer the `<Section>` primitive (`src/components/case-study/Section.tsx`)
over composing the tokens directly — it already wires `gutterX`,
`sectionY`, and `container` together and adds tone variants.

---

## Motion — `EASE_OUT_EXPO`, `DURATION`, variants

```ts
import {
  EASE_OUT_EXPO,
  DURATION,
  fadeUp,
  staggerContainer,
  staggerItem,
} from "@/lib/motion-tokens";
```

### Easing

`EASE_OUT_EXPO = [0.16, 1, 0.3, 1]` — the **only** easing curve used on
the site. Every reveal, hover, and stagger lands on this curve so the
whole product shares one motion feel.

Re-exports exist for legacy import paths — do not add new ones:

- `src/components/portfolio/hero/tokens.ts` → `easeOutExpo`
- `src/components/case-study/tokens.ts` → `ease`, `fadeUp`

### Duration scale (seconds)

| Token              | Value | Use for                                    |
| ------------------ | ----- | ------------------------------------------ |
| `DURATION.fast`    | 0.35  | Hover, tap, small hint moves               |
| `DURATION.base`    | 0.7   | Default reveal / stagger item duration     |
| `DURATION.slow`    | 0.9   | Hero headline lines, case-study fade-ups   |
| `DURATION.ambient` | 4     | Rotating badge, background pans            |

Never inline `duration: 0.5` or a bespoke bezier — pick the closest
token; add a new one if nothing fits.

### Shared variants

- **`fadeUp`** — opacity 0→1 + `y: 24 → 0`. Used by every `<Reveal>` on
  case-study pages. Pair with `viewport={{ once: true, margin: "-80px" }}`.
- **`staggerContainer`** + **`staggerItem`** — parent/child pair that
  staggers children by 80ms with a 50ms delay.

```tsx
<motion.ul variants={staggerContainer} initial="hidden" whileInView="show">
  {items.map(i => (
    <motion.li key={i.id} variants={staggerItem}>{i.label}</motion.li>
  ))}
</motion.ul>
```

### Prefers-reduced-motion

Every animated primitive must respect `useReducedMotion()` from
framer-motion. Follow the `<Reveal>` pattern:

```tsx
const reduce = useReducedMotion();
<motion.div
  variants={reduce ? undefined : fadeUp}
  initial={reduce ? undefined : "hidden"}
  whileInView={reduce ? undefined : "show"}
/>
```

---

## Adding a new token

1. Add the entry to `TYPO` / `SPACING` / `DURATION` with a JSDoc line
   describing when to use it.
2. Migrate at least two existing call sites so the token isn't
   speculative.
3. If it's a one-off, keep it inline instead — tokens are for
   repetition, not every value.
