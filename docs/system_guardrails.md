# System Guardrails & Architecture Rules

**Scope**: Telha Clarke Portfolio Codebase  
**Enforcement**: Non-negotiable. Automated via CI.

This document defines the rules you must follow to prevent wrapper hell, styling inconsistencies, and performance regressions.

---

## 1) Motion Architecture Rules

### 🛑 Rule: Owning Components Only
Do not wrap components in layers of `<motion.div>` for single effects.  
Use Owning Components that encapsulate layout + motion internally.

✅ Correct:
```tsx
<ProjectCard project={p} index={i} />
// ProjectCard owns parallax + reveal + hover states.
```

❌ Forbidden:
```tsx
<Parallax>
  <Tilt>
    <FadeIn>
      <ProjectCard />
    </FadeIn>
  </Tilt>
</Parallax>
```

### 🛑 Rule: Canonical Motion Tokens
All animations must use tokens from:
`src/components/motion/system/MotionTokens.ts`

Do not hardcode duration/easing in components.

Timing: `MotionTokens.timing.fast` | `medium` | `long`
Easing: `MotionTokens.ease.architectural`

---

## 2) Theming & Styling Rules

### 🛑 Rule: Single Source of Truth
Theme tokens live exclusively in:
`src/styles/theme.css`

Components must use tokens:
✅ `bg-[var(--background)]` / `text-[var(--foreground)]`
✅ Tailwind utilities mapped to tokens (if configured)

Forbidden:
❌ hardcoded hex colors in TS/TSX
❌ JS theme logic (no injected classes for mood)

Allowed hex usage ONLY in:
1. `src/styles/theme.css`
2. `src/app/globals.css` (only for base utilities)

---

## 3) Global Effects Rules

### 🛑 Rule: Atmosphere Only
Do not mount Grain/Cursor/Sunlight/Aperture directly in layout or pages.

✅ Correct:
```tsx
<Atmosphere grain cursor sunlight />
```

❌ Forbidden:
```tsx
<GrainOverlay />
<CustomCursor />
```

Effects may exist ONLY inside:
`src/components/motion/system/Atmosphere.tsx`

---

## 4) Repo Hygiene Rules

### 🛑 Rule: No Build Artifacts
Never commit:
- `.next/`
- `node_modules/`
- `*.log`, `build_output*.txt`, `lint_output*.txt`

(Enforced via CI).

### 🛑 Rule: Hooks Safety
Do not call hooks inside `.map()` or conditionals.
Extract loop items into separate components.

---

## 5) Reduced Motion Policy
All motion components must check `useReducedMotion()`.

If reduced motion is enabled:
- Parallax → 0
- Transitions → opacity-only or instant
- Autoplay effects → disabled

---

## ✅ Checklist: Adding a New Feature
1. Use MotionTokens (no magic numbers).
2. Use theme tokens (no hardcoded colors).
3. Heavy effect? Add it to Atmosphere only.
4. Hover interaction? Provide mobile fallback.
5. Reduced motion behavior works.
