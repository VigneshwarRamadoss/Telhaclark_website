# Antigravity Loop Report: Telha Clarke Portfolio

## 1) EXECUTIVE SUMMARY
**Quality Rating**: 6.5/10
The site successfully achieves a "premium architectural" aesthetic in its static state, but the **system integrity** is brittle. The "patchy" feel arises from local overrides (hardcoded colors and magic motion values) that ignore the global design system. While animations are high-quality, they lack a unified "rhythm," revealing the underlying technical fragmentation.

### Biggest 3 Problems:
1. **Split Styling Truth**: Parallel styling systems (Tailwind hardcoded colors vs. CSS theme variables) cause theme-switching to feel incomplete and buggy.
2. **Motion Magic Numbers**: Hardcoded durations and delays prevent a consistent "stagger" feel across sections, making the reveal sequence feel disjointed.
3. **Wrapper Stack Fragmentation**: Redundant motion wrappers (FadeIn -> Parallax -> Tilt) increase DOM complexity and make it difficult to maintain a clean vertical spacing rhythm.

---

## 2) LOOP MAP: THE DESIGN-MISTAKE FEEDBACK LOOP

### Loop A: The Theme Split Truth Loop
- **Trigger**: Developer implements a "dark" section (e.g., Awards) and adds `bg-black`.
- **Patch**: They use `text-white` to make it legible.
- **Side Effect**: The section becomes immune to the Global Theme selector.
- **Conflict**: If the site switches to "Linen" or "Charcoal," the hardcoded black/white contrast clashes with the subtle semantic colors of the rest of the site.
- **Permanent Fix**: Force all backgrounds and text colors to use `var(--background)` and `var(--foreground)` via semantic component tokens (e.g., `--hero-fg`).

### Loop B: The Motion Magic Numbers Loop
- **Trigger**: Developer wants a "smooth reveal" on a Title.
- **Patch**: They add `transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}` locally.
- **Side Effect**: Another developer uses `duration: 0.5` for a subtitle.
- **New Bug**: The motion speed feels "nervous" and unsynchronized on scroll.
- **Permanent Fix**: Strict enforcement of `MotionTokens.ts`. All `duration` and `ease` props must map to a token key.

---

## 3) DESIGN BUG INVENTORY (UI/UX)

| Bug Name | Severity | Symptom | Affected File(s) | Fix Strategy |
| :--- | :--- | :--- | :--- | :--- |
| **Theme Immunity** | P0 | Awards section remains pitch black on light themes. | `HorizontalAwards.tsx` | Replace `bg-black` with `var(--background)`. |
| **Stagger Jitter** | P1 | Project headers reveal at arbitrary speeds. | `ProjectHero.tsx` | Standardize delays using `MotionTokens.delay.stagger`. |
| **Color Jump** | P1 | Text in Vision section jumps from white to black on resize. | `Vision.tsx` | Consolidate theme classes; use `mix-blend-mode` correctly. |
| **A11y Gap** | P1 | Infinite "Explore" indicator ignores reduced motion. | `Hero.tsx` | Wrap infinite animations in `useReducedMotion()` checks. |

---

## 4) CODE BUG INVENTORY (Engineering)

### Token Violations (High Frequency)
- **Hardcoded Colors**: 
  - `src/components/sections/ProjectHero.tsx:22`: `text-white`
  - `src/components/sections/HorizontalAwards.tsx:29`: `bg-black text-white`
  - `src/components/sections/Vision.tsx:30`: `text-white`
- **Magic Durations**:
  - `src/components/sections/ProjectHero.tsx:30`: `delay={0.2}` (Magic number)
  - `src/components/sections/HorizontalAwards.tsx:31`: `delay={0.2}` (Magic number)

### Layout Mounting Conflicts
- **Problem**: `SUNLIGHT_SHADERS` or `GRAIN` overlays found in local components.
- **Violation**: Guardrails forbid local mounting of global effects. They must live in `Atmosphere.tsx`.
- **Observed in**: `src/app/layout.tsx` (Previous versions attempted local mounting; currently safe but needs monitoring).

---

## 5) SYSTEM FIX PLAN (THE PERMANENT SOLUTION)

### A) Theme Engine Fix
- **Action**: Move all hardcoded `bg-black/text-white` into `theme.css` as semantic variables like `--section-dark-bg`.
- **Verify**: Component should have zero Tailwind color utility classes.

### B) Motion Engine Fix
- **Action**: Refactor `Reveal.tsx` to automatically inject `MotionTokens.delay.ui` as a base offset.
- **Verify**: `grep "delay={"` should only show multipliers of `MotionTokens.delay.stagger`.

### C) Effects Governance Fix
- **Action**: Enforce `Atmosphere.tsx` as the *only* component allowed to import `dynamic` effect shaders.
- **Verify**: `scripts/check-atmosphere.mjs` (To be implemented).

---

## 6) GUARDRAILS CHECKLIST (Automated Prevention)

- [x] **check:tokens**: No hex colors in TSX (Status: **FAILING** in `ProjectHero.tsx`).
- [ ] **check:layout**: Layout imports Atmosphere ONLY (Status: **MISSING** automated script).
- [x] **check:architecture**: No wrapper stacks (Status: **PASSING** after recent refactors).
- [ ] **check:reduced-motion**: All motion components use `useReducedMotion` (Status: **MISSING** lint rule).

---

## 7) SCORECARD + NEXT ACTIONS

| Category | Score | Notes |
| :--- | :--- | :--- |
| Layout | 8/10 | Recent grid refactors are strong. |
| Typography | 7/10 | Tracking consistency is improving. |
| Theme | 4/10 | Too many hardcoded black/white overrides. |
| Motion | 6/10 | Lacks unified rhythm due to magic numbers. |

### Top 3 ROI Fixes:
1. **Refactor ProjectHero** to use token colors and staggered MotionTokens (1 hour).
2. **Refactor HorizontalAwards** to accept theme background instead of `bg-black` (30 mins).
3. **Automate `check:tokens`** in CI to catch hardcoded colors before merge (2 hours).

**"8/10 in 1 Day" Plan**:
Focus exclusively on removing `text-white` and `bg-black` from the `src/components/sections` directory and mapping all transitions to `MotionTokens.ts`.
