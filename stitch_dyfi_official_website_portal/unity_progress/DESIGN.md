---
name: Unity & Progress
colors:
  surface: '#fcf9f8'
  surface-dim: '#dcd9d9'
  surface-bright: '#fcf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f2'
  surface-container: '#f0eded'
  surface-container-high: '#eae7e7'
  surface-container-highest: '#e5e2e1'
  on-surface: '#1c1b1b'
  on-surface-variant: '#5b403d'
  inverse-surface: '#313030'
  inverse-on-surface: '#f3f0ef'
  outline: '#8f6f6c'
  outline-variant: '#e4beba'
  surface-tint: '#ba1a20'
  primary: '#af101a'
  on-primary: '#ffffff'
  primary-container: '#d32f2f'
  on-primary-container: '#fff2f0'
  inverse-primary: '#ffb3ac'
  secondary: '#5d5f5f'
  on-secondary: '#ffffff'
  secondary-container: '#dfe0e0'
  on-secondary-container: '#616363'
  tertiary: '#ae1417'
  on-tertiary: '#ffffff'
  tertiary-container: '#d2312c'
  on-tertiary-container: '#fff2f0'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdad6'
  primary-fixed-dim: '#ffb3ac'
  on-primary-fixed: '#410003'
  on-primary-fixed-variant: '#930010'
  secondary-fixed: '#e2e2e2'
  secondary-fixed-dim: '#c6c6c7'
  on-secondary-fixed: '#1a1c1c'
  on-secondary-fixed-variant: '#454747'
  tertiary-fixed: '#ffdad6'
  tertiary-fixed-dim: '#ffb4ab'
  on-tertiary-fixed: '#410002'
  on-tertiary-fixed-variant: '#93000b'
  background: '#fcf9f8'
  on-background: '#1c1b1b'
  surface-variant: '#e5e2e1'
typography:
  display-lg:
    fontFamily: Hanken Grotesk
    fontSize: 4.5rem
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Hanken Grotesk
    fontSize: 3rem
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Hanken Grotesk
    fontSize: 2rem
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Hanken Grotesk
    fontSize: 2rem
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 1.25rem
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 1rem
    fontWeight: '400'
    lineHeight: '1.6'
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 0.75rem
    fontWeight: '500'
    lineHeight: '1.0'
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 4px
  xs: 0.5rem
  sm: 1rem
  md: 1.5rem
  lg: 3rem
  xl: 5rem
  container-max: 1280px
  gutter: 24px
---

## Brand & Style

The design system is engineered to project strength, inclusivity, and modern activism. It balances the revolutionary energy of a youth movement with the institutional credibility required for community development and social justice. The visual language is "Modern Activist"—eschewing the raw grit of traditional protest graphics for a refined, digital-first aesthetic that resonates with today’s youth.

The style combines **Minimalism** with **Glassmorphism**. High-density whitespace and a structured grid provide clarity, while frosted glass surfaces and subtle blurs introduce a contemporary, tech-forward feel. This juxtaposition symbolizes transparency and the forward-looking nature of the organization.

## Colors

The palette is rooted in the movement's identity, dominated by a "Strong Red" that signifies passion and courage. 

- **Primary (#D32F2F):** Used for key actions, brand identifiers, and primary headings.
- **Secondary (#FFFFFF):** Serves as the expansive canvas, ensuring the interface feels open and accessible.
- **Accent (#B71C1C):** A deeper red used for hover states, depth in gradients, and to emphasize critical information.
- **Neutrals:** A spectrum of grays (from #1A1A1A for text to #F5F5F5 for backgrounds) provides the necessary contrast and legibility for long-form content.

Glassmorphic elements should utilize a semi-transparent white (rgba(255, 255, 255, 0.7)) with a 10px to 16px backdrop blur to maintain readability over dynamic backgrounds.

## Typography

This design system utilizes **Hanken Grotesk** as the primary typeface. Its sharp, contemporary grotesque letterforms provide a professional yet urgent tone. For display and headlines, heavy weights and tight tracking evoke the impact of traditional posters.

**JetBrains Mono** is introduced as a utility font for labels, metadata, and technical indicators. This monospaced addition nods to modern organization, precision, and the digital literacy of the youth membership. All labels should be uppercase with slightly increased letter spacing for a disciplined, systematic look.

## Layout & Spacing

The layout follows a **Fixed-Fluid Hybrid** model. Content is contained within a 12-column grid at a maximum width of 1280px for desktop, while allowing background elements and glass panels to bleed or sit in flexible containers.

- **Desktop (1024px+):** 12 columns, 24px gutters, 80px side margins.
- **Tablet (768px - 1023px):** 8 columns, 16px gutters, 40px side margins.
- **Mobile (Up to 767px):** 4 columns, 16px gutters, 20px side margins.

Vertical rhythm is maintained through a base-4 increment system. Hero sections should utilize large padding (`xl`) to create a sense of importance and "breathing room" for bold statements.

## Elevation & Depth

Hierarchy is established through **Tonal Layering** and **Ambient Shadows**. Instead of heavy shadows, this design system uses low-opacity, large-radius blurs to create a soft "lift" from the background.

1. **Base Level (0):** The primary background (#FFFFFF or #F5F5F5).
2. **Card Level (1):** White surfaces with a 1px #EEEEEE border and a subtle 15% opacity primary-tinted shadow (e.g., `0 10px 30px rgba(211, 47, 47, 0.05)`).
3. **Glass Level (2):** Sticky navigation and floating action buttons. These use a semi-transparent backdrop blur (12px) and a white inner stroke (0.5px) to simulate a physical edge.
4. **Overlay Level (3):** Modals and dropdowns, using a stronger shadow to focus user attention.

## Shapes

The design system adopts a **Soft (0.25rem)** roundedness approach. This choice ensures the UI feels modern and approachable without losing the "architectural" and serious qualities of a political organization.

- **Standard Buttons & Inputs:** 0.25rem (4px).
- **Cards & Profile Modules:** 0.5rem (8px).
- **Glass Panels:** 0.75rem (12px) to enhance the "organic" feel of the blur.
- **Chips & Tags:** Fully rounded (pill) to distinguish them from actionable buttons.

## Components

### Sticky Navigation
The main navigation uses a glassmorphism effect. It should remain fixed at the top of the viewport, featuring a 0.5px border-bottom and a background blur of 16px. The logo sits on the left, with primary navigation links in `label-sm` typography on the right.

### Bold Hero Sections
Hero sections must lead with `display-lg` typography. Use a primary red background for high-impact announcements or a high-contrast image with a glassmorphic content overlay for human-centric stories.

### Animated Counters
Used for impact metrics (e.g., "50k+ Volunteers"). Use `headline-lg` in Primary Red. The animation should be a smooth numerical roll-up occurring once the component enters the viewport.

### Professional Profile Cards
Cards featuring local leaders or organizers. These utilize a vertical layout: a high-quality headshot at the top, followed by the name in `headline-md` and the role in `label-sm`. The card itself sits on Level 1 elevation with a subtle hover effect that increases the shadow depth.

### Buttons
- **Primary:** Solid #D32F2F with white text. No gradient.
- **Secondary:** Outline #D32F2F (1px) with red text.
- **Ghost:** Transparent background with red text, used for less critical actions within glass panels.