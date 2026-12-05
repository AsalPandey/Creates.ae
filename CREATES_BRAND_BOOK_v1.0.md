# CREATES Design Studio — Brand Book v1.0
### Consolidated from: Website (creates.ae), GPT Design Direction Library (10 images), Portfolio Renders (Marina Blakely, Modern Classical, Modern Farmhouse, Masculine, Minimal Luxury), Brand Strategy Memory, Website Architecture Analysis
### Date: April 2026 | Status: Working Document

---

## NOTE ON SOURCE GAPS
The following files could not be read in this session due to missing system dependency (poppler-utils — required to render PDFs):
- `Creates Design Studio Portfolio 2025.pdf` (>100MB — also oversized)
- `CDS-3DVISUALS-MARINA APARTMENT-25-12-25.pdf`
- `MR-AMITABH-MUDONVILLA-DESIGNPORPOSALR1-27-02-2026.pdf`
- `CDS-1225-VILLA36-V3.pdf`
- `SAHEEL VILLA 10-R2-MR NARAYAN POKHREL-13-01-2026.pdf`
- `MARINA APARTMENT R03 ALL 3DS.pdf`

**Action required:** Install poppler (`brew install poppler`) then re-run PDF analysis to complete the editorial script gap analysis and proposal presentation style audit. The brand book sections marked `[PDF-PENDING]` will be updated once those files are readable.

---

## PART 1 — BRAND IDENTITY

### 1.1 Positioning Statement
CREATES is an integrated design studio based in Dubai, specialising in residential interiors that embody quiet luxury. The studio handles every phase of the design process — from initial concept through final handover — ensuring clarity, coordination, and consistent design intent throughout.

**Core idea:** Atmosphere over decoration. Spaces that are composed, not curated.

**One-line brand truth:** *"Where atmosphere finds its form."*

**What this means in practice:**
- Proportion and circulation are considered before surface or material
- Material language emerges naturally from spatial logic — not imposed
- Restraint is the design act. Every element earns its place.
- The result: spaces that feel warm, tactile, and softly luxurious — designed to be lived in, not just admired

---

### 1.2 Brand Personality
**What CREATES is:**
- Confident without being loud
- Technically rigorous without being cold
- Considered, not precious
- Premium anchored in property value and client outcome — not in ego or trend

**What CREATES is not:**
- Trendy, maximalist, or decorative for its own sake
- Generic agency language ("innovative solutions", "transforming spaces")
- Preachy about "quiet luxury" — the work speaks; the brand doesn't lecture
- Reactive or promotional in tone

**Analogy:** A financial professional who dresses impeccably but never mentions the brand. The quality is apparent. The confidence is quiet.

---

### 1.3 Voice & Tone

**In copy:**
- Short sentences. No filler.
- Specific over vague: "proportion, circulation, and light" not "great spaces"
- Present tense where possible
- No exclamation marks. No superlatives unless precise.
- Active voice. The studio leads; clients are co-authors, not subjects.

**Tone calibration by context:**

| Context | Tone |
|---|---|
| Website hero | Poetic, minimal, confident |
| Website body | Clear, specific, warm |
| Service descriptions | Technical but accessible |
| Proposals | Authoritative, co-author frame |
| Instagram captions | Atmospheric, brief, room-specific |
| WhatsApp / client comms | Direct, professional, warm |

**Words that work for CREATES:**
composed / restrained / considered / precise / spatial / material / tactile / warm / refined / intentional / light / proportion / handover / clarity / coherence

**Words to avoid:**
innovative / transformative / bespoke (overused in UAE market) / luxury (unless preceded by "quiet") / stunning / breathtaking / world-class / solutions / passion / vision (as a noun standing alone)

---

### 1.4 Brand Gap Analysis — Current vs Ideal

**Gap 1 — Typography inconsistency (CRITICAL)**
The website uses what appears to be Playfair Display for display text and a system sans for body. The proposal PDFs (based on naming conventions and prior context) appear to use different fonts entirely — likely Canva's default stack. The portfolio PDF is unknown.
**Result:** No unified type system across touchpoints. A client who sees the Instagram, visits the website, and receives a proposal encounters three different visual languages.
**Fix:** Lock Cormorant Garamond (display) + Inter (body) across all touchpoints. Apply to: website, proposals (Canva template), Instagram carousel templates, Remotion video lower-thirds.

**Gap 2 — Copy register drift (MODERATE)**
Website body copy ("Our studio begins with spatial clarity...") is excellent — genuinely on-brand. But service descriptions slide into generic agency language: "Comprehensive design services from concept to completion" is indistinguishable from any competitor. The service bullet points list capabilities, not outcomes.
**Fix:** Rewrite service descriptions using outcome + method framing. See Section 3.4 for rewritten versions.

**Gap 3 — Image presentation stratification (MODERATE)**
Two distinct asset types exist in the library:
- **Design Direction concepts** — CREATES' AI-generated style direction images (10 styles). These are CREATES' own creative output, representing the design vocabulary the studio offers clients. High resolution, art-directed, aspirational.
- **Executed project renders** — D5 renders from actual client projects (Marina Blakely, Modern Classical, Modern Farmhouse). Real work delivered. Resolution varies by project stage.

The website currently mixes these two types without clear framing. A visitor sees the Design Direction page (concepts) and the Gallery page (executed work) but the distinction between "this is our design language" and "this is a delivered project" is not communicated clearly enough.
**Fix:** Design Direction page = concepts, clearly framed as CREATES' design vocabulary. Gallery page = executed client work, labelled by project name and location. Both are equally CREATES' work — the framing just needs to be explicit so clients understand what they're looking at.

**Gap 4 — Missing editorial voice in 3D presentations [PDF-PENDING]**
Based on file naming (`CDS-3DVISUALS-MARINA APARTMENT`, `CDS-1225-VILLA36-V3`), the proposals appear to be visual-first PDFs generated in Canva or D5. The question of whether the editorial script (the written design narrative) matches the brand voice established on the website cannot be answered until those PDFs are readable.
**Action:** Once poppler is installed, run editorial audit on all proposal PDFs against the voice standards in Section 1.3.

**Gap 5 — No brand consistency in video [NOT YET BUILT]**
The Remotion content pipeline is planned but not yet executed. YouTube thumbnails on the Gallery page currently show the CREATES logo on a black field — no render, no room, no atmosphere. This is the weakest brand touchpoint on the entire site.
**Fix:** Build Remotion templates per the locked config (crossfade 0.8s, Ken Burns 1.02x, Cormorant Garamond lower-thirds). Replace YouTube thumbnails with actual stills from the video once produced.

**Gap 6 — Typo in live website copy (MINOR but visible)**
"Rennovation" appears twice — in the Our Process section and in the contact form service checklist. Fix before coded site launch.

**Gap 7 — Service naming inconsistency**
"Soft Furnishing / Holiday Homes" and "Soft Furnishings/Holiday Homes" and "Soft Furnishing / Holiday Homes Furnishing" — three different versions appear across the website in different sections.
**Fix:** Lock to: **"Soft Furnishing & Holiday Homes"** — no slash, no "Furnishing" at the end.

---

## PART 2 — VISUAL IDENTITY

### 2.1 Colour Palette

**Primary palette:**

| Token | Hex | Usage |
|---|---|---|
| `--black` | `#0D0D0D` | Logo, hero background, nav on dark, footer text |
| `--off-white` | `#F5F0EA` | Primary page background — light sections |
| `--warm-gold` | `#C9A96E` | Brand accent — section headings, hero highlights, hover states |
| `--deep-charcoal` | `#2A2A2A` | Footer, dark sections, nav post-scroll |
| `--linen` | `#EDE8DF` | Card surfaces, gallery grid backgrounds, subtle dividers |
| `--warm-taupe` | `#B8A898` | Body text on light, secondary labels, metadata |
| `--stone` | `#8C7B6B` | Tertiary text, decorative rules, inactive states |

**Accent / contextual:**

| Token | Hex | Usage |
|---|---|---|
| `--warm-white` | `#FAF7F4` | Form backgrounds, input fields |
| `--copper` | `#B5724A` | Occasional accent — Modern Classical renders show terracotta/copper in pillows; use sparingly in branded materials |
| `--forest` | `#4A5C47` | Appears in Urban Contemporary and Soft Contemporary renders as accent upholstery; not a primary brand colour but appears in work |

**Colour rules:**
- Gold (`--warm-gold`) is for highlights only — headlines, not body text, not large fills
- Never use pure white (`#FFFFFF`) — always `--off-white` or `--warm-white`
- Dark sections: `--deep-charcoal` background, `--warm-gold` headings, `--warm-taupe` body
- Light sections: `--off-white` background, `#2A2A2A` or `#0D0D0D` headings, `--warm-taupe` body

---

### 2.2 Typography System

**Display (headlines, page titles, section openers):**
- Font: **Cormorant Garamond** — Regular (400) and SemiBold (600)
- This is the upgrade from the current builder's Playfair Display. Cormorant is tighter at large sizes, more refined, more architectural in feel.
- Google Fonts: `Cormorant Garamond` — available free
- Usage: hero headlines, page titles, section headings (H1, H2)
- Sizing: Desktop H1 = 80–96px / H2 = 48–56px / H3 = 32–36px

**Body:**
- Font: **Inter** — Light (300) and Regular (400)
- Clean, neutral, does not compete with the serif
- Google Fonts: `Inter` — available free
- Usage: all body paragraphs, service descriptions, form labels, footer links
- Sizing: Body = 15–16px / Small/labels = 12–13px

**Label / Caps:**
- Same as body (Inter), but: `font-weight: 400`, `font-size: 11–12px`, `letter-spacing: 0.15–0.18em`, `text-transform: uppercase`
- Usage: section labels above headings ("OUR SERVICES", "DESIGN DIRECTION"), nav items, button text, metadata captions

**Line height:**
- Display: 1.0–1.1 (tight — architectural)
- Body: 1.7–1.8 (open — readable)
- Labels: 1.4

**Current website deviation:** The builder renders "DESIGN STUDIO" in the logo at what appears to be Cormorant or a similar serif, but body text is likely system/Lato. The coded site must lock both fonts via Google Fonts import.

---

### 2.3 Logo System

**Primary logo:** "creates / DESIGN STUDIO" — two-part logotype
- "creates" in lowercase display serif, large weight — the brand name dominates
- "DESIGN STUDIO" in tracked uppercase, smaller, below — descriptor, not identity
- Colour: `--off-white` on dark backgrounds / `#0D0D0D` on light backgrounds
- Never apply `--warm-gold` to the full logo — gold is reserved for accent elements

**Favicon:** Black circle, off-white serif "C" — confirmed asset exists at `04_MARKETING/04.9_ALL_Content/creates favicon.png`

**Logo file needed:** SVG version of the full logotype — the builder is almost certainly using a PNG. Before coding the site, export the logo as SVG for crisp rendering at all sizes.

**Logo clear space:** Minimum 1× the height of the "DESIGN STUDIO" text on all sides.

**Logo placement:**
- Top-left on all pages — nav position
- Centred on dark hero pages (Design Direction, Contact)
- Never placed over a busy image without a semi-transparent overlay

---

### 2.4 Imagery Standards

**What CREATES images look like — extracted from full asset library:**

All strong CREATES images share these characteristics:
1. **Dominant negative space** — walls, floors, fabric, sky. The room breathes.
2. **Warm neutral base** — off-white, linen, sand, travertine. The palette is quiet.
3. **One material anchor** — stone feature wall (Dark Elegance, Stone & Timber), wood panelling (Stone & Timber, Urban Contemporary), plaster (Wabi-Sabi, Desert Modern, Soft Contemporary, Coastal Restraint). Never multiple competing textures.
4. **Natural light from the left or rear** — diffuse, not dramatic. Curtains filter. Shadows are soft.
5. **Round forms in furniture** — marble drum coffee tables, round pendants, curved sofas. This is a recurring signature across GPT images, Marina renders, and Modern Classical.
6. **Controlled accent colour** — one warm terracotta or forest green accent in an otherwise neutral room. Never more than one.
7. **No people, no lifestyle props** — no books staged with spines out, no laptops, no fruit bowls. Objects that exist in the space: vessels, dried botanicals, minimal tableware.

**The Modern Classical renders (actual CREATES work) show:**
- Panel moulding on walls — consistent across bedroom and living
- Herringbone parquet flooring
- Brass/gold hardware in fixtures and pendants
- Cream upholstery, terracotta and pattern mix in accent chairs
- Compact dining with round marble table

**The Marina Blakely renders show:**
- Warm timber TV wall panel — flush, integrated, no visible fixings
- Stone-effect island in kitchen — waterfall edge
- White fluted panels in bedroom (ribbed texture, wall-to-ceiling)
- Pendant lighting as sculpture — globe pendants in living, sputnik in living room 2

**The Design Direction images (AI-generated by CREATES)** represent the studio's design vocabulary — the 10 style directions CREATES offers to clients. These are CREATES' own creative output, produced and published by the studio. They communicate design intent and aesthetic range, not a specific executed project.

**The D5 project renders** represent delivered client work — spaces that have been designed, specified, and built under CREATES' direction.

Both are equally legitimate CREATES output. The distinction is: one is "this is our design language" and the other is "this is our built work."

**Image usage rules:**
- Design Direction images: Design Direction page and sub-pages — labelled by style name
- Project renders: Gallery + Services pages — always labelled with project name and location
- Hero images across the site: either asset type is appropriate — choose for quality and atmosphere
- Never place either type without context framing — visitors should always know what they're looking at

---

### 2.5 Design Direction Library — Complete

| # | Style Name | Slug | Palette | Material Anchor | Dominant Mood |
|---|---|---|---|---|---|
| 1 | Dark Elegance | `/dark-elegance` | Charcoal, warm grey, bronze | Dark stone feature wall, walnut timber | Intimate, controlled, masculine |
| 2 | Stone and Timber | `/stone-and-timber` | Sand, warm white, oak | Travertine + warm timber TV wall | Grounded, premium, organic |
| 3 | Modern Classical | `/modern-classical` | Cream, brass, warm white | Panel moulding, herringbone parquet | Timeless, proportioned, restrained European |
| 4 | Urban Contemporary | `/urban-contemporary` | Mid-grey, dark charcoal, forest green | Dark cabinetry, concrete-effect wall | City-facing, precise, cool-warm balance |
| 5 | Warm Minimalism | `/warm-minimalism` | Linen, sand, oat | Plaster wall, natural textiles | Calm, tactile, liveable |
| 6 | Modern Minimalism | `/modern-minimalism` | Near-white, limestone, light oak | Travertine coffee table, linear pendant | Disciplined, architectural, refined |
| 7 | Coastal Restraint | `/coastal-restraint` | Bleached white, pale sand, natural oak | Paper lantern pendant, woven textures | Light, airy, understated coastal |
| 8 | Soft Contemporary | `/soft-contemporary` | Cream, warm beige, sage | Arched niche, curved sofa, stone | Romantic, gentle, rounded forms |
| 9 | Wabi-Sabi Modern | `/wabi-sabi-modern` | Raw linen, sand, weathered oak | Raw edge coffee table, plaster wall | Organic, imperfect, serene |
| 10 | Desert Modern | `/desert-modern` | Warm sand, terracotta accent, amber | Pendant cluster, stone shelf niche | Dubai-anchored, sun-warm, material-honest |

**Visual consistency across all 10:**
- Every image uses the same round/organic coffee table form (different material each time)
- Sectional sofa in cream or warm grey — always the same orientation (left-facing L or U-shape)
- Natural light from the side, not above
- This consistency is a CREATES brand signal — the round table is a visual signature

---

## PART 3 — WEBSITE ARCHITECTURE & COPY

### 3.1 Navigation Structure (Locked)

```
Home  |  About  |  Design Direction  |  Gallery  |  Services  |  Contact
```

All navigation items: Inter 400, 12px, letter-spacing 0.12em, uppercase. No bold on hover — colour shift from `--warm-taupe` to `--off-white` (on dark nav) or `--stone` to `--black` (on light nav).

Active page: `--warm-gold` underline, 1px, offset below.

---

### 3.2 Page Structure Summary

**Home** — Single scroll. 7 sections:
1. Hero (full viewport, dark, headline + CTA)
2. Our Essence (split: image + editorial copy)
3. Integrated Design & Execution (4 pillars, light background)
4. Our Process (5-step horizontal timeline)
5. Services teaser (4 cards → `/services`)
6. Start Your Project (contact form)
7. Footer

**About** — 4 sections:
1. Hero (full-bleed image, page title)
2. Studio story (3-paragraph editorial)
3. Our Values (dark, 4+1 values)
4. CTA strip → `/contact`

**Design Direction** — 2 sections:
1. Hero (dark, typographic — "DESIGN / DIRECTION" all-caps)
2. Style grid (10 cards, 2-column, each links to sub-page)

**Design Direction Sub-pages (×10)** — 3 sections each:
1. Hero (full-bleed GPT image)
2. Style description (name + 2 paragraphs + mood line)
3. Related renders gallery + CTA → `/contact`

**Gallery** — 3 sections:
1. Hero (dark, "Gallery" in display serif)
2. Render grid (masonry, filter row: All / Villas / Apartments)
3. Walkthroughs (YouTube embeds, titled section below grid)

**Services** — 5 sections:
1. Page header (light, "Our Services" + descriptor)
2. Service 1: Interior Design Solutions (#interior-design)
3. Service 2: Soft Furnishing & Holiday Homes (#soft-furnishing)
4. Service 3: Bespoke Furnishing (#bespoke-furnishing)
5. Service 4: Renovation Guidance (#renovation-guidance)
6. FAQ accordion (5 questions — see 3.5)
7. Footer

**Contact** — 3 sections:
1. Hero (dark, full-bleed premium interior image, "Contact" title)
2. Get in Touch (split: image left, form right)
3. Footer (with email + hours + social)

---

### 3.3 Locked Copy — Hero & Core Sections

**Homepage Hero:**
Headline: *"Where Atmosphere finds its form"*
Subheading: *"Quiet Luxury Interiors Shaped By Thoughtful Design"*
CTA: *"About Us"* → `/about`

**Our Essence (keep verbatim — strongest copy on site):**
*"Our studio begins with spatial clarity. We consider proportion, circulation, and how light moves through a space before addressing surface or detail. This foundation allows material language to emerge naturally, rather than being imposed.*

*We practice restraint. Each element is considered for its contribution to the whole. The result is interiors that feel composed rather than decorated, where atmosphere is shaped by thoughtful decisions rather than accumulated gestures."*
CTA: *"Explore Concepts"* → `/design-direction`

**About CREATES (keep verbatim):**
*"CREATES is an integrated design studio based in Dubai, specialising in residential interiors that embody quiet luxury. We handle every phase of the design process, from initial concept through to final handover, ensuring clarity, coordination, and consistent design intent.*

*Our approach begins with spatial clarity. We consider proportion, circulation, and how light moves through a space before addressing surface or detail. This foundation allows material language to emerge naturally, rather than being imposed.*

*We practice restraint in our work, allowing each element to contribute meaningfully to the whole. Our work is characterised by thoughtful material selection, attention to detail, and a commitment to technical excellence. The result is spaces that feel warm, tactile, and softly luxurious — designed to be lived in, not just admired."*

---

### 3.4 Service Copy — Rewritten (Outcome + Method Frame)

**Interior Design Solutions:**
*We take a project from empty floor plan to finished interior — coordinating every decision so nothing is left to chance. Spatial planning, material specification, custom furniture, lighting, and full technical documentation. One point of contact from brief to keys.*

**Soft Furnishing & Holiday Homes:**
*A furnished space requires the same design intelligence as a built one. We source and specify furniture, textiles, lighting, and objects that cohere as a complete interior — with particular experience in holiday homes where durability and aesthetic longevity matter equally.*

**Bespoke Furnishing:**
*When standard pieces don't serve the space, we design and fabricate them. Each piece is drawn to dimension, specified in material, and produced through skilled craftsmen — arriving as the room intended it, not as a compromise.*

**Renovation Guidance:**
*Renovation projects fail when design intent dissolves at the contractor interface. Our involvement ensures the concept survives execution — from initial feasibility through to final inspection, with full technical documentation and site coordination throughout.*

---

### 3.5 FAQ Copy (Services Page)

**Q: Do you work on apartments as well as villas?**
A: Yes. Our portfolio includes both — Dubai Marina apartments, Arabian Ranches villas, and everything between. Scale changes the scope; the approach doesn't change.

**Q: What areas of Dubai do you cover?**
A: All of Dubai. For larger projects we're available across the UAE.

**Q: How long does a typical project take?**
A: Consultation to handover is typically 10–20 weeks, depending on scope and the complexity of any renovation work involved. We give you a realistic programme at brief stage — not one we can't keep.

**Q: Do you manage the contractors?**
A: Yes. Contractor coordination is part of the core service, not an optional add-on. Design intent maintained through execution is the reason clients engage us.

**Q: Can I bring my own preferences to the process?**
A: Always. Your lifestyle, how you use each room, what matters to you — that's the foundation. We lead the interpretation, the material logic, and the spatial coherence. You feel heard. The design holds together.

---

## PART 4 — ASSET INVENTORY

### 4.1 Confirmed Assets (readable, in folder)

**Design Direction (GPT) — all 10 confirmed:**
`04_MARKETING/04.9_ALL_Content/GPT/`
- Dark Elegance_gpt.jpg ✓
- Modern classical_gpt.jpg ✓
- Warm Minimalism_gpt.jpg ✓
- Stone and timber_gpt.jpg ✓
- Wabi sabi modern_gpt.jpg ✓
- Coastal restraint_gpt.jpg ✓
- Desert modern_gpt.jpg ✓
- Soft contemporary_gpt.jpg ✓
- Urban contemporary_gpt.jpg ✓
- Modern Minimalism_gpt.jpg ✓

**Marina Blakely Tower renders — 14 confirmed:**
`04_MARKETING/04.9_ALL_Content/Marina - Blakely Tower/`
Living 1, Living 2, Entrance 1, 2, 3, Kitchen, Kitchen 2, Dining 1, Dining 2, MBR 1, 2, 3, MBR_Closet, Powder ✓

**Modern Classical — 7 confirmed:**
`04_MARKETING/04.9_ALL_Content/Modern Classical/`
Focus, Living, Dining, Dining 2, TV, Coffee table, Arc ✓

**Modern Farmhouse — 7 confirmed:**
`04_MARKETING/04.9_ALL_Content/Modern Farmhouse/`
Image(1–3), Image-2, Farmhouse bed, Farm House bed 2, Farmhouse bed 3 ✓

**Other renders:**
- Masculine Bed.png ✓
- Masculine bed 2.png ✓
- Minimal Luxury.png ✓

**Brand assets:**
- creates favicon.png ✓ (black circle, off-white C)
- 4a7afef2... .png (unknown — appears to be a large image, name suggests a hash — likely a Canva export or Instagram image; review and rename) ✓ needs audit

---

### 4.2 Assets Needed

| Asset | Status | Action |
|---|---|---|
| Logo SVG (full logotype) | Unknown — not found as SVG | Export from original Canva file or recreate |
| Logo PNG @3x (for retina) | Unknown | Export alongside SVG |
| "Our Essence" background image (linen/fabric still life) | Unknown origin — may be Hostinger stock | If stock: confirm licence or replace with owned asset |
| Contact page hero image | Currently uses what looks like stock interior | Replace with Marina Living 1 or Modern Classical Living |
| Services page hero | No dedicated hero visible | Use Marina Entrance 1 (light-filled, premium feel) |
| Renovation section image | Currently B&W construction site stock photo | Acceptable as-is — contextually appropriate |
| Blakely Tower B-roll for video | Exists as renders | Feed to Remotion pipeline when built |

---

## PART 5 — CODED WEBSITE SPECS

### 5.1 Tech Stack Decision

- **HTML5 + CSS3 + vanilla JS** — no framework required. The site is largely static with minimal interactivity (nav scroll, gallery lightbox, FAQ accordion, form).
- **Hosting:** Hostinger PHP/HTML upload — confirmed option in Hostinger panel (screenshot: April 2026)
- **Fonts:** Google Fonts CDN — Cormorant Garamond + Inter
- **Lightbox:** GLightbox (~8kb) — for gallery image expansion
- **No build step required** — single HTML file per page, one shared CSS, one shared JS

### 5.2 CSS Design Tokens (ready to paste into `:root`)

```css
:root {
  /* Colours */
  --black:         #0D0D0D;
  --off-white:     #F5F0EA;
  --warm-white:    #FAF7F4;
  --warm-gold:     #C9A96E;
  --deep-charcoal: #2A2A2A;
  --linen:         #EDE8DF;
  --warm-taupe:    #B8A898;
  --stone:         #8C7B6B;
  --copper:        #B5724A;

  /* Typography */
  --font-display: 'Cormorant Garamond', Georgia, serif;
  --font-body:    'Inter', system-ui, sans-serif;

  /* Font sizes */
  --text-h1:      clamp(52px, 7vw, 96px);
  --text-h2:      clamp(36px, 4.5vw, 56px);
  --text-h3:      clamp(24px, 3vw, 36px);
  --text-body:    16px;
  --text-small:   13px;
  --text-label:   11px;

  /* Spacing */
  --space-xs:     8px;
  --space-sm:     16px;
  --space-md:     32px;
  --space-lg:     64px;
  --space-xl:     120px;
  --space-2xl:    180px;

  /* Motion */
  --ease-standard: cubic-bezier(0.25, 0.1, 0.25, 1.0);
  --ease-out:      cubic-bezier(0.0, 0.0, 0.2, 1.0);
  --duration-fast: 0.2s;
  --duration-std:  0.4s;
  --duration-slow: 0.8s;

  /* Layout */
  --max-width:     1280px;
  --content-width: 960px;
  --nav-height:    72px;
}
```

### 5.3 Scroll Behaviour & Animation Rules

```css
/* Smooth scroll — one line */
html { scroll-behavior: smooth; }

/* Fade-in on scroll — base class */
.reveal {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity var(--duration-slow) var(--ease-out),
              transform var(--duration-slow) var(--ease-out);
}
.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}
```

JS IntersectionObserver attaches `.visible` when element enters viewport. Stagger delay via `transition-delay` on child elements.

**Rules:**
- No slide-from-left or slide-from-right — only vertical fade-up
- No bounce easing — only ease-out
- Image parallax only on homepage hero — nowhere else
- Nav transition: transparent → solid `--deep-charcoal` after 80px scroll, `transition: background 0.3s`

### 5.4 Folder Structure for Repo

```
creates-website/
├── index.html              ← Home
├── about.html
├── design-direction.html
├── gallery.html
├── services.html
├── contact.html
├── design-direction/
│   ├── dark-elegance.html
│   ├── stone-and-timber.html
│   ├── modern-classical.html
│   ├── urban-contemporary.html
│   ├── warm-minimalism.html
│   ├── modern-minimalism.html
│   ├── coastal-restraint.html
│   ├── soft-contemporary.html
│   ├── wabi-sabi-modern.html
│   └── desert-modern.html
├── assets/
│   ├── css/
│   │   └── main.css
│   ├── js/
│   │   └── main.js
│   ├── images/
│   │   ├── logo/
│   │   │   ├── creates-logo.svg
│   │   │   └── creates-favicon.png
│   │   ├── hero/
│   │   ├── direction/     ← 10 GPT images
│   │   ├── marina/        ← 14 project renders
│   │   ├── modern-classical/
│   │   └── gallery/       ← all render exports for gallery grid
│   └── fonts/             ← optional local font files if not using CDN
├── CLAUDE.md               ← Claude Code context file (see Part 6)
└── README.md
```

---

## PART 6 — CLAUDE.md (Website Repo Context File)

*This is the file that goes in the `creates-website/` repo root. Claude Code reads it automatically on session open.*

```markdown
# CREATES Design Studio — Website Project

## What this is
Coded website for creates.ae. Replacing the Hostinger builder site.
Stack: HTML5 + CSS3 + vanilla JS. No framework. No build step.
Deploy: Hostinger PHP/HTML upload.

## Brand context
Studio: Dubai-based residential interior design. Quiet luxury positioning.
Tone: Confident, restrained, specific. No superlatives. No generic agency language.
Brand truth: "Where atmosphere finds its form."

## Fonts (Google Fonts)
Display: Cormorant Garamond (400, 600)
Body: Inter (300, 400)
Labels: Inter 400, letter-spacing 0.15em, uppercase, 11px

## Colour tokens — see assets/css/main.css :root
Key: --warm-gold #C9A96E (accent only), --off-white #F5F0EA (primary bg),
--deep-charcoal #2A2A2A (dark sections/footer), --black #0D0D0D (logo/hero)

## Pages
index.html, about.html, design-direction.html, gallery.html, services.html, contact.html
+ 10 design direction sub-pages in /design-direction/

## Image assets
All in assets/images/. GPT direction images = direction/ folder (10 files).
Marina project renders = marina/ folder (14 files).
Modern Classical = modern-classical/ folder (7 files).
Logo SVG = logo/creates-logo.svg

## Motion rules
- Fade-up on scroll only (.reveal class + IntersectionObserver)
- No slide-from-side. No bounce.
- Parallax on homepage hero only.
- Nav: transparent → --deep-charcoal after 80px scroll.
- All transitions: ease-out, 0.4–0.8s duration.

## Layout rules
- Max content width: 1280px, centred
- Nav height: 72px
- Section padding: 120px top/bottom desktop, 64px mobile
- Never use pure white (#FFFFFF) — always --off-white or --warm-white

## Anchor IDs on Services page
#interior-design, #soft-furnishing, #bespoke-furnishing, #renovation-guidance
These are linked from homepage service cards and footer quick links.

## Known fixes needed
- "Rennovation" → "Renovation" (appears in process section and form)
- Service name: "Soft Furnishing & Holiday Homes" (no slash, consistent everywhere)
- Footer: add copyright line © 2026 CREATES Design Studio

## What not to do
- Do not use Bootstrap, Tailwind, or any CSS framework
- Do not use React or any JS framework — vanilla only
- Do not reference assets by absolute macOS path — use relative paths only
- Do not invent copy — all copy is in CREATES_BRAND_BOOK_v1.0.md
- Do not change colour values without checking brand book tokens
```

---

## PART 7 — WHAT REMAINS [PDF-PENDING]

Once `brew install poppler` is run on the machine and PDFs become readable:

1. **Portfolio 2025 audit** — extract layout grid, font usage, section order, cover design, how renders are captioned. Does the portfolio presentation style match the website brand? Does the editorial copy in the proposals use the brand voice from Section 1.3?

2. **Marina 3D Visuals PDF** — confirm whether the D5 renders sent to the client match the web-ready exports in the marketing folder, or if higher-res versions exist only in the PDF.

3. **Mudon Design Proposal R1** — audit editorial script. Check: does the concept narrative section use outcome + method framing? Does the tone match? Are there words/phrases that breach the voice rules in Section 1.3?

4. **Alvorada Villa 36 / Aseel Villa 10 proposals** — same audit as above.

5. **Once audited:** Update service copy, proposal Canva template language, and Instagram caption style guide to align all touchpoints to a single voice standard.

---

*Brand Book v1.0 — April 2026*
*Source: Full visual sweep of CREATES Design Studio iCloud folder + website screenshots + brand strategy memory*
*Next version trigger: PDF audit complete OR first coded site review*
