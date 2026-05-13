# Global Hire — Full Website Redesign Prompt for Claude Code

Paste this entire prompt into Claude Code to generate the complete redesigned website.

---

## CONTEXT: SCRAPED WEBSITE DATA

The existing website at https://global-hire.in has 4 pages:
- Home, Services, About Us, Contact Us
- Plus: Login/Sign Up modal, WhatsApp floating button, newsletter subscription

**Brand:** Global Hire — a career enablement & recruitment platform for students, freshers, and early-career professionals in India, connecting them to national and international job opportunities.

**Contact Info (real — preserve exactly):**
- Email: Info@global-hire.in
- Phone: +91 79846 84508
- Address: 7901 4th St N, STE 300, St. Petersburg, FL 33702
- Socials: Facebook, Twitter, Youtube, Pinterest

---

## TASK

Build a complete, professional multi-page website for Global Hire using HTML, CSS, and JavaScript (no frameworks required). Create 4 separate HTML files linked together:

1. `index.html` — Home
2. `services.html` — Services
3. `about.html` — About Us
4. `contact.html` — Contact Us

Plus shared: `style.css` and `script.js`

---

## DESIGN DIRECTION

**Aesthetic:** Premium corporate-minimalist. Think LinkedIn meets a top consulting firm — clean, trustworthy, modern, aspirational. Dark navy and white with a vivid electric blue accent. Feels global and professional, yet approachable for students.

**Color Palette (CSS variables):**
```css
--primary: #0A1628        /* Deep navy */
--accent: #2563EB         /* Electric blue */
--accent-light: #3B82F6
--gold: #F59E0B            /* Amber — for highlights/badges */
--white: #FFFFFF
--off-white: #F8FAFC
--gray-100: #F1F5F9
--gray-400: #94A3B8
--gray-700: #334155
--text: #1E293B
```

**Typography:**
- Display/headings: `Syne` (Google Fonts) — bold, geometric
- Body: `DM Sans` (Google Fonts) — clean, readable
- Accent labels: `DM Mono` — for badges, stats, labels

**Motion:**
- Fade+slide-up on scroll (IntersectionObserver)
- Smooth hover transitions (0.25s ease)
- Counter animation on stats
- Page transitions (fade)
- Sticky nav with blur backdrop on scroll

---

## SHARED COMPONENTS (in all pages)

### Navigation Bar
- Logo: SVG globe icon + "Global Hire" in Syne bold. Logo links to index.html
- Nav links: Home | Services | About Us | Contact Us
- Right side: "Login" text button + "Get Started" CTA (accent blue, rounded pill)
- On scroll: nav gets `backdrop-filter: blur(12px)` + subtle border-bottom
- Mobile: hamburger menu with slide-down drawer
- Active page link has underline accent

### Footer
- Dark navy background (#0A1628)
- 4 columns: About blurb | Quick Links | Services | Contact Details
- Social icons: Facebook, Twitter, YouTube, Pinterest (SVG icons)
- Bottom bar: "© 2026 Global Hire. All Rights Reserved."
- WhatsApp floating button (bottom-right): green circle, WhatsApp SVG icon, links to `https://wa.me/917984684508`

### Login/Sign Up Modal
- Triggered by clicking "Login" in nav
- Modal overlay with card
- Tabs: "Login" / "Sign Up"
- Login form: Email, Password, Remember Me checkbox, Forgot Password link, Sign In button
- Sign Up form: Name, Email, Password, Subscribe to newsletter checkbox, Sign Up button
- Close button (×)
- Forgot Password section: Email field + "Send Reset Link" button

---

## PAGE 1: index.html (Home)

### Hero Section
- Full-width, dark navy background with subtle geometric grid pattern (CSS)
- Badge label: "YOUR GATEWAY TO GLOBAL OPPORTUNITIES" (DM Mono, electric blue)
- H1: "Build Your Career With Global Opportunities"
- Subtext: "From resume building to global job access, Global Hire supports students and job seekers at every step of their career journey."
- Two CTAs: "Start Your Career Today" (blue filled) | "Explore Services" (outline white)
- Right side: stacked profile cards (3 cards with gradient overlays, rotated slightly) — use CSS-styled placeholder cards with icons instead of images
- Hero contact form card (floating card): Name, Email, Phone Number, Message, Send button — card has white background, shadow

### Stats Bar
- Full-width light gray band
- 4 animated counters: `500+` Placements | `30+` Countries | `200+` Students Helped | `15+` Industry Partners
- Counters animate from 0 when scrolled into view

### About Section
- Two-column layout
- Left: badge "ABOUT OUR AGENCY", H2 "Your Career Partner for Students & Job Seekers", body text, 4 bullet points (Career-focused support, Global job exposure, Transparent process, Continuous guidance), two feature cards at bottom (Career Guidance + Global Job Access)
- Right: large visual card (dark navy bg, decorative SVG globe/network pattern, white text overlay)

### Why Choose Us Section
- Label: "WHY STUDENTS CHOOSE GLOBAL HIRE"
- H2: "We Help You Get Job‑Ready & Get Hired"
- 3 feature blocks with icons: Career Mentorship | Job-Ready Training | Verified Job Access
- Below: 3 icon+text cards: Personal Career Support | Global Job Opportunities | Placement Assistance

### Services Section (preview — links to services.html)
- H2: "Our Services"
- 3 cards in a row:
  1. Resume Building & Profile Branding — "Professional, ATS-friendly resumes designed to increase interview calls."
  2. Training & Skill Development — "Structured training to help you meet global job requirements."
  3. Global Job Access — "Get access to verified national and international job opportunities."
- Each card: icon, title, description, "Learn more →" link to services.html
- Cards have hover lift + blue top-border accent

### Testimonials Section
- Label: "STUDENT SUCCESS STORIES"
- H2: "What Our Students Say About Global Hire"
- Auto-playing carousel (JS), 3 testimonials:
  1. Priya M. — "Great guidance and genuine job access. Highly recommended for students." — 5 stars
  2. Aman K. — "Resume + interview support really helped me gain confidence." — 5 stars
  3. Neha P. — "They guided me step by step until interviews." — 5 stars
- Dot navigation below

### CTA Banner
- Electric blue background
- H2: "Let's Build Your Career Together"
- Body: "Get resume support, skill training, interview guidance, and access to verified global job opportunities—all designed for students and freshers."
- Button: "Start My Career" → links to contact.html

### FAQ Section
- Label: "QUESTIONS ANSWERED"
- H2: "We address the most common questions businesses ask."
- Accordion (JS toggle):
  1. "Is Global Hire for students and freshers?" → "Yes, we support students, freshers, and early-career professionals."
  2. "Do you provide real job opportunities?" → "Yes, we share verified job openings and support placement."
  3. "Do I need experience?" → "No. We provide training and resume support to help beginners."

### Blog Section
- Label: "HR INSIGHTS & ARTICLES"
- H2: "Our Blog"
- 3 blog cards (placeholder):
  1. "Hello World!" 
  2. "Building web layouts for dual foldable devices"
  3. "Top 10 Most Popular Google Chrome Apps"
- Cards: category tag, title, "Read More →" link

### Final CTA Section
- Dark navy background
- H2: "Start Your Career Journey With Global Hire"
- Body text
- Button: "Talk to Career Advisor" → contact.html

---

## PAGE 2: services.html

### Page Hero
- Dark navy with breadcrumb: Home > Services
- Badge: "EXECUTIVE SEARCH"
- H1: "Services"
- Subtitle: "Everything You Need to Get Hired."

### Services Detail Section
5 full-width alternating service blocks (left text / right icon card):

**1. Resume Building & Profile Branding**
Icon: document/pencil SVG
"Professional, ATS-friendly resumes designed to increase interview calls."
Features: Skill-focused resumes | Industry-specific formatting | LinkedIn & profile optimization

**2. Training & Skill Development**
Icon: graduation cap SVG
"Structured training to help you meet global job requirements."
Features: Technical skills | Communication & soft skills | Interview preparation | Job-readiness programs

**3. Global Job Access**
Icon: globe SVG
"Get access to verified national and international job opportunities."
Features: Global job listings | Remote & onsite roles | Regular job updates

**4. Candidate Portal**
Icon: dashboard/grid SVG
"A dedicated platform to manage your career."
Features: Profile management | Job applications | Recruiter communication | Application tracking

**5. Placement & Career Support**
Icon: handshake SVG
"We guide you until placement and beyond."
Features: Career guidance | Interview scheduling | Placement coordination

### Service CTA Banner
Same style as home page — blue background, "Ready to Get Started?" with contact link

---

## PAGE 3: about.html

### Page Hero
- Same style as services page
- Badge: "ABOUT US"
- H1: "Recruitment solutions that support growth and business success."

### About Content Section
- Same two-column layout as homepage about section
- Full text: "Global Hire is a career enablement and recruitment platform designed for students, freshers, and professionals looking to grow their careers. We focus on making candidates job-ready and connecting them with verified global opportunities. We don't just share jobs—we prepare you to get hired."
- 4 bullet points: Career-focused support | Global job exposure | Transparent process | Continuous guidance
- Feature cards: Career Guidance | Global Job Access

### Values/Mission Section
- 3 cards: Our Mission | Our Vision | Our Values
- Clean icon + title + text layout

### Partner CTA Banner
- Label: "PARTNER WITH US"
- H2: "Start your journey toward building a stronger workforce by partnering with our agency."
- Button: "Contact Us Now" → contact.html

---

## PAGE 4: contact.html

### Page Hero
- Badge: "CONTACT US"
- H1: "We are here to support your business with workforce solutions."
- Subtitle: "Connect directly with our recruitment specialists and receive personalized support."

### Contact Section (two columns)
**Left — Contact Form:**
Fields: Name, Phone Number, Email, Message (textarea)
Submit button: "Send Message" (blue, full width)
Form validation: all fields required, email format check, show success message on submit

**Right — Contact Info:**
- Section label: "GET IN TOUCH"
- H3: "Reach out to our team today to discuss your hiring challenges."
- Location card: 📍 7901 4th St N, STE 300, St. Petersburg, FL 33702
- Email card: ✉ Info@global-hire.in
- Phone card: 📞 +91 79846 84508

### Google Maps Embed
Full-width iframe:
`https://maps.google.com/maps?q=7901%204th%20St%20N%2C%20STE%20300%20St.%20Petersburg%2C%20FL%2033702&t=m&z=10&output=embed&iwloc=near`
Height: 400px, border-radius: 12px

---

## JAVASCRIPT FEATURES (script.js)

1. **Sticky nav** — adds `.scrolled` class after 50px scroll; applies blur + shadow
2. **Mobile hamburger** — toggles nav drawer
3. **Login modal** — open/close, tab switching between Login/Sign Up, forgot password toggle
4. **Scroll animations** — IntersectionObserver fades in elements with `.animate-on-scroll` class
5. **Counter animation** — animates stat numbers from 0 to target value over 2s on scroll
6. **Testimonial carousel** — auto-plays every 4s, manual dot navigation
7. **FAQ accordion** — click to expand/collapse answers, smooth height transition
8. **Form validation** — validates contact forms, shows inline error messages, shows success toast
9. **WhatsApp button** — always visible, smooth pulse animation
10. **Active nav link** — highlights current page link based on filename

---

## TECHNICAL REQUIREMENTS

- Semantic HTML5 (header, main, section, article, footer, nav)
- CSS custom properties for entire design system
- Mobile-first responsive (breakpoints: 768px, 1024px, 1280px)
- Google Fonts: `Syne` (400,700,800) + `DM Sans` (400,500) + `DM Mono` (400)
- All SVG icons inline (no external icon libraries needed)
- No external JS libraries (vanilla JS only)
- Accessible: aria-labels, semantic roles, keyboard navigation for modal/accordion
- Custom scrollbar styling (navy/blue theme)
- Smooth scroll behavior
- All internal links work correctly between the 4 pages

---

## OUTPUT

Generate all 6 files:
- `index.html`
- `services.html`
- `about.html`
- `contact.html`
- `style.css`
- `script.js`

Make the design production-ready, visually stunning, and professional. Every section should feel intentional and polished.
