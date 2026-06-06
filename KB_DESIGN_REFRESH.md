# KB Pages — GreenBin-Inspired Design Refresh

Analysis of the GreenBin UI and a change-by-change spec to bring the same
colour scheme and design language to `/search`, `/summary`, and `/chat`.

---

## 1. Colour Palette

### GreenBin colours (extracted from screenshot)

| Role | Hex | Usage in GreenBin |
|---|---|---|
| **Primary green** | `#3A7D52` | Nav bar, active buttons, pill CTAs |
| **Medium green** | `#52A96E` | Hover states, progress fills, tags |
| **Light green bg** | `#D6EFE0` | Organic blob accents, tag chips |
| **Pale green surface** | `#F0FAF4` | Page background, card backgrounds |
| **Dark card** | `#1C1C1E` | Challenge/feature cards (inverted) |
| **White** | `#FFFFFF` | Input fields, main card surfaces |
| **Body text** | `#1A1A1A` | Headings and primary text |
| **Muted text** | `#6B7280` | Labels, metadata, placeholders |
| **Border** | `rgba(58,125,82,0.15)` | Card borders with green tint |

### Current KB → GreenBin mapping

| Current token | Current value | Replace with |
|---|---|---|
| Page background | `#f0ede6` (warm cream) | `#F0FAF4` (pale green) |
| Primary text | `#0f0f0f` | `#1A1A1A` |
| Primary button bg | `#0f0f0f` | `#3A7D52` |
| Primary button hover | `#333` | `#2D6241` |
| Active tag | `#0f0f0f` bg | `#3A7D52` bg |
| Nav background | `#f0ede6` | `#FFFFFF` |
| Nav border | `rgba(0,0,0,0.1)` | `rgba(58,125,82,0.15)` |
| Card background | `#fff` | `#FFFFFF` |
| Card border | `rgba(0,0,0,0.09)` | `rgba(58,125,82,0.12)` |
| Subtle divider | `#f0ede6` | `#E8F5ED` |
| Tag bg (inactive) | `#faf9f7` | `#F0FAF4` |
| Tag border (inactive) | `#e0ddd7` | `rgba(58,125,82,0.25)` |
| Tag text (inactive) | `#888` | `#3A7D52` |
| Accent dot (live) | `#1a8c52` | `#3A7D52` |
| Relevance bar fill | `#0f0f0f` | `#3A7D52` |
| Footer background | `#0f0f0f` | `#1C1C1E` |
| Footer bar | `#080808` | `#111111` |
| AI output box bg | `#0f0f0f` | `#1C1C1E` |
| Chat user bubble | `#0f0f0f` | `#3A7D52` |
| Chat send button | `#0f0f0f` | `#3A7D52` |

---

## 2. Typography

GreenBin uses a single rounded sans-serif (appears to be **Nunito** or **Poppins**) 
with heavy weights for headlines. Recommended change:

| Role | Current | Change to |
|---|---|---|
| Display headings | `DM Serif Display` (serif) | `Poppins` 700/800 (sans-serif) |
| Body / UI text | `DM Sans` | `Poppins` 300/400/500 |

**Google Fonts link to swap in `_document.tsx`:**
```html
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
```

**CSS changes in `kb.css`:**
```css
/* Replace all occurrences of */
font-family: 'DM Sans', sans-serif;
/* with */
font-family: 'Poppins', sans-serif;

/* Replace all occurrences of */
font-family: 'DM Serif Display', serif;
/* with */
font-family: 'Poppins', sans-serif;
/* and add font-weight: 700 or 800 on .kb-h1 */
```

---

## 3. Shape & Radius

GreenBin uses very generous rounding everywhere.

| Element | Current radius | GreenBin target |
|---|---|---|
| Cards / boxes | `16px` | `20px` |
| Buttons | `10px` | `50px` (pill) |
| Input boxes | `16px` (box) | `50px` (pill for search input row) |
| Tags / chips | `12px` | `50px` (full pill) |
| Stat cards | `12px` | `16px` |
| Doc thumbnail | `8px` | `12px` |
| Chat send button | `50%` circle | keep `50%` |
| Pagination buttons | `8px` | `50px` |

---

## 4. Background Organic Blobs

GreenBin's signature look: large soft green circles in the top-left and 
top-right corners of the page. Add to `.kb-root`:

```css
.kb-root {
  position: relative;
  overflow-x: hidden;
}
.kb-root::before,
.kb-root::after {
  content: '';
  position: fixed;
  border-radius: 50%;
  pointer-events: none;
  z-index: 0;
  opacity: 0.45;
}
.kb-root::before {
  width: 380px;
  height: 380px;
  background: #B7DFC7;
  top: -120px;
  left: -120px;
}
.kb-root::after {
  width: 280px;
  height: 280px;
  background: #B7DFC7;
  top: -80px;
  right: -80px;
}
/* Ensure all page content sits above blobs */
.kb-nav, .kb-wrap, .kb-footer, .kb-footer-bar {
  position: relative;
  z-index: 1;
}
```

---

## 5. Navigation Bar

| Property | Current | GreenBin target |
|---|---|---|
| Background | `#f0ede6` | `#FFFFFF` with `box-shadow: 0 1px 12px rgba(58,125,82,0.08)` |
| Logo font | `DM Serif Display` | `Poppins 700` |
| Logo mark `✳` | keep | swap to a small leaf SVG icon |
| Active link indicator | `font-weight: 500` only | add `color: #3A7D52` + small green underline dot |
| "Classic search" pill | black border | `border: 1.5px solid #3A7D52; color: #3A7D52` |

---

## 6. Search Input Box

| Property | Current | GreenBin target |
|---|---|---|
| Outer container radius | `16px` | `20px` |
| Input row | flat | keep flat inside |
| Search icon | grey `#bbb` stroke | `#3A7D52` stroke |
| Search button | black pill | green pill `background: #3A7D52` with `border-radius: 50px` |
| Filter tags | `#faf9f7` bg, `#e0ddd7` border | `#F0FAF4` bg, `rgba(58,125,82,0.25)` border, `#3A7D52` text |
| Active tag | black | `#3A7D52` background |
| Sort select | `#faf9f7` | `#F0FAF4` |
| Meta row border | `#f0ede6` | `#E8F5ED` |

---

## 7. Search Results List

| Property | Current | GreenBin target |
|---|---|---|
| Container radius | `16px` | `20px` |
| Row hover | `#faf9f7` | `#F0FAF4` |
| Row divider | `#f5f3ef` | `#E8F5ED` |
| Type dot colours | `#1a2ccc`, `#e8394e`, `#1a8c52`, `#f5c542` | keep (already environmental) |
| Title colour | `#0f0f0f` | `#1A1A1A` |
| Snippet colour | `#999` | `#6B7280` |
| Arrow `→` | `#ddd` | `#3A7D52` at 40% opacity |
| Pagination active | black | `#3A7D52` background |

---

## 8. Summary Page

### Stats cards
| Property | Current | GreenBin target |
|---|---|---|
| Background | `#fff` with `rgba(0,0,0,0.08)` border | `#FFFFFF` with `rgba(58,125,82,0.15)` border |
| Stat number font | `DM Serif Display 22px` | `Poppins 700 22px` |
| Icon colour | `#0f0f0f` 35% opacity | `#3A7D52` |

### AI output box
| Property | Current | GreenBin target |
|---|---|---|
| Background | `#0f0f0f` (black) | `#1C1C1E` (GreenBin dark card) |
| Live dot | `#1a8c52` | `#52A96E` |
| Label text | `#444` | `#6B9E7A` |
| Body text | `#888` | `#A8C4B0` |
| Bold text | `#f0ede6` | `#FFFFFF` |
| Source pills | `#222` border, `#555` text | `rgba(82,169,110,0.2)` border, `#7DC49A` text |
| Action buttons | `#222` border, `#666` text | `rgba(82,169,110,0.3)` border, `#7DC49A` text |

### Section body text
| Property | Current | GreenBin target |
|---|---|---|
| Colour | `#555` | `#374151` |
| Section label bold | `#0f0f0f` | `#3A7D52` |

### Document cards
| Property | Current | GreenBin target |
|---|---|---|
| Thumb placeholder bg | `#e4e1da` | `#D6EFE0` |
| Title colour | `#0f0f0f` | `#1A1A1A` |
| Meta text | `#bbb` | `#6B7280` |
| Relevance bar bg | `#e4e1da` | `#D6EFE0` |
| Relevance bar fill | `#0f0f0f` | `#3A7D52` |
| Topic tag bg | `#faf9f7` | `#F0FAF4` |
| Topic tag border | `#e0ddd7` | `rgba(58,125,82,0.25)` |
| Topic tag text | `#888` | `#3A7D52` |
| Card divider | `#f0ede6` | `#E8F5ED` |

---

## 9. Chat Page

| Property | Current | GreenBin target |
|---|---|---|
| Sidebar bg | `#fff` | `#FFFFFF` |
| Sidebar active item | `#f0ede6` | `#F0FAF4` |
| Sidebar hover | `#f5f3ef` | `#E8F5ED` |
| "New" button | `#e0ddd7` border | `rgba(58,125,82,0.3)` border, `#3A7D52` text |
| Scope chips active | black | `#3A7D52` |
| Live dot | `#1a8c52` | `#3A7D52` |
| Chat main bg | `#fff` | `#FFFFFF` |
| Top bar border | `#f5f3ef` | `#E8F5ED` |
| AI bubble bg | `#f7f5f0` | `#F0FAF4` |
| AI bubble text | `#333` | `#1A1A1A` |
| User bubble bg | `#0f0f0f` | `#3A7D52` |
| User bubble text | `#e4e1da` | `#FFFFFF` |
| Citation chips | `#e8e5df` border, `#aaa` text | `rgba(58,125,82,0.2)` border, `#3A7D52` text |
| Suggestion chips | `#e0ddd7` border | `rgba(58,125,82,0.25)` border, `#3A7D52` text |
| Send button | `#0f0f0f` | `#3A7D52` |
| Input divider | `#f5f3ef` | `#E8F5ED` |
| Typing dots | `#bbb` | `#3A7D52` at 60% opacity |

---

## 10. Footer

| Property | Current | GreenBin target |
|---|---|---|
| Background | `#0f0f0f` | `#1C1C1E` |
| Brand name | `DM Serif Display` | `Poppins 700` |
| Brand italic span | `#555` | `#52A96E` |
| Footer bar | `#080808` | `#111111` |
| Link hover | `#fff` | `#52A96E` |

---

## 11. Implementation Order

1. **CSS variables** — Add CSS custom properties at the top of `kb.css` for all
   colour tokens (enables one-place swap):
   ```css
   :root {
     --kb-bg: #F0FAF4;
     --kb-surface: #FFFFFF;
     --kb-primary: #3A7D52;
     --kb-primary-hover: #2D6241;
     --kb-primary-light: #D6EFE0;
     --kb-pale: #F0FAF4;
     --kb-border: rgba(58,125,82,0.15);
     --kb-divider: #E8F5ED;
     --kb-text: #1A1A1A;
     --kb-muted: #6B7280;
     --kb-dark-card: #1C1C1E;
     --kb-tag-bg: #F0FAF4;
     --kb-tag-border: rgba(58,125,82,0.25);
     --kb-tag-text: #3A7D52;
   }
   ```

2. **Fonts** — Swap Google Fonts link in `_document.tsx` to Poppins

3. **Blobs** — Add `::before` / `::after` pseudo-elements on `.kb-root`

4. **Radius** — Global find-replace: `border-radius: 10px` → `50px` (buttons),
   `16px` → `20px` (cards), `12px` → `16px` (stat cards)

5. **Colours** — Replace hex values throughout `kb.css` using the mapping table
   in section 1

6. **Per-page tweaks** — Apply component-specific changes from sections 6–10

---

## 12. Files to Change

| File | Changes |
|---|---|
| `src/pages/_document.tsx` | Swap Google Fonts URL to Poppins |
| `src/styles/kb.css` | All colour, font, radius, blob changes |
| `src/components/KnowledgeNav/index.tsx` | Logo icon, active link style |
| `src/pages/search.tsx` | No logic changes; CSS drives it |
| `src/pages/summary.tsx` | No logic changes; CSS drives it |
| `src/pages/chat.tsx` | No logic changes; CSS drives it |
