=== BRAND ===
Tagline: "Your money, tracked. Your data, yours."
Tone: calm, supportive, simple, premium. Never scary. Never harsh red.

=== DESIGN TOKENS ===
navy #0B1B3A (text and dark sections), gold #D4A537 (CTAs, accents), cream #F7F5F0 (light sections), white #FFFFFF.
Status orb colors: mint #A8E6CF to #7FD1AE (on track), amber #F6C667 to #F2A93B (near limit), coral #F5A097 to #EE7F73 (over budget, soft, never harsh red).
Radius: cards 20px, buttons pill (999px), inputs 14px. 
Shadows: soft, layered, low opacity. Gold glow for primary CTAs on hover.
Fonts: Inter (all UI and headings, weights 400/500/600/700/800), Playfair Display (only for large step numerals 1-2-3 and the mobile menu links). Use next/font, self-hosted, display swap.
Spacing: 8px grid. Max content width 1200px. Section padding 96px desktop, 64px mobile.
Headings: tight tracking (-0.02em), H1 clamp(2.5rem, 6vw, 4.5rem), weight 800.
Section rhythm: cream, navy, cream, cream, navy... alternate for contrast.
Dark theme card: navy-lighter #12275A with 1px border rgba(212,165,55,0.35).

=== SINGLE PAGE STRUCTURE (one-page site plus 2 legal pages) ===
1 Header (sticky, blur on scroll): logo, nav (How it works, Features, Privacy, Pricing, FAQ), gold pill "Join the waitlist". Mobile: hamburger opens full-screen navy menu with serif links (see image 2).
2 Hero (cream, see image 12)
3 Trust strip: Private by design | Biometric lock | No ads, ever | Works in any currency
4 Problem (navy, see image 10)
5 How it works (cream, see image 9)
6 Features bento grid (cream, see image 8)
7 Privacy (see image 7)
8 Pricing (see image 6)
9 FAQ (see image 5)
10 Final CTA with email form (navy, see image 4)
11 Footer (navy, see image 3)
Plus: Success modal (image 1), mobile waitlist sheet (image 2), /privacy and /terms pages.

=== FINAL COPY (use exactly; keep all copy in /src/content/copy.ts) ===
Hero badge: "Coming soon to iOS and Android"
H1: "Know what's safe to spend, every day."
Sub: "Finaca tracks your money automatically, with voice or text. Private by design."
Primary CTA: "Join the waitlist"   Secondary CTA: "See how it works"
Microcopy: "Free to start. No ads. 3 months of Plus free for early members."
Platform note (small, under hero): "Auto-capture works on Android. On iOS, add spending by import, voice or text."
Problem eyebrow: "THE PROBLEM"; H2: "Most money apps get abandoned in 2 weeks."
 Cards: "Too much typing" / "Manual entry shouldn't feel like a second job." ; "Charts, but no answers" / "Lots of data and graphs, but zero actual insights." ; "Clutter and ads" / "Distracted by constant upsells, alerts, and offers."
 Closing line: "Finaca fixes all three."
How it works eyebrow "HOW IT WORKS"; H2 "Set up in 2 minutes."
 1 "Connect or import" (phone shows permission card: "Allow Finaca to read bank and UPI messages. We only read payment messages, never OTPs or personal chats. Nothing leaves your phone.")
 2 "Add by voice or text" (phone shows Monthly income ₹45,000, input "Add by voice or text" with mic, Fixed bills ₹12,000)
 3 "See what's safe to spend" (phone shows Fixed bills ₹12,000, Safe to spend today ₹820 with mint orb, "Live preview")
Features eyebrow "FEATURES"; H2 "Everything you need. Nothing you don't."
 Auto-capture: "Tracks your spending automatically." (dark navy large card, SMS+email icons to arrow to ₹ card)
 Voice entry: "Just say it to log it." (gold card with mic and waveform)
 Smart categories: "Automated sorting that makes sense." chips Food, Groceries, Bills, Transport
 Budgets that warn gently: "Friendly alerts before you overspend."
 Plain-language insights: "Financial health, explained simply." example bubble "You spent less on dining this week."
 Export and backup: "Take your data with you anytime."
Privacy eyebrow "PRIVACY FIRST"; H2 "Your data stays yours."
 Bullets: "Processed on your phone" / "No ads. Never sold." / "We never read OTPs or chats" / "Export or delete anytime"; link button "Read our privacy promise".
Pricing H2: "Free to start. Upgrade when you're ready."
 Free ($0): Auto-capture, Voice and text entry, Budgets, Smart categories. Button "Join the waitlist".
 Plus (badge MOST POPULAR; $4.99/month; "Yearly $39.99, save 33%"): Unlimited accounts, Cloud backup (optional), PDF reports, Priority support. Button "Join the waitlist". Under it: "Waitlist members get 3 months of Plus free at launch."
 Prices and currency live in /src/content/pricing.ts so they can be changed in one place.
FAQ H2 "Questions, answered." (accordion, one open at a time, first open by default)
 1 "Is my data safe?" A: "Your spending is processed on your phone. We only read payment messages, never OTPs or personal chats, and you can export or delete your data anytime."
 2 "Which countries does it work in?" A: "Finaca works in any currency. Bank and UPI message capture launches first in India."
 3 "Does it work on iPhone?" A: "Yes. iOS supports import, voice and text entry. Automatic message capture is Android-only because of platform rules."
 4 "Will it really be free?" A: "Yes. The Free plan covers everything you need to track spending. Plus adds extras like unlimited accounts and PDF reports."
 5 "When does it launch?" A: "We're opening early access in waves. Join the waitlist and we'll email you first."
 6 "What does 'You can opt out anytime' mean?" A: "Every email we send has an unsubscribe link, and you can ask us to delete your email at any time."
Final CTA H2: "Be first to try Finaca."; sub "Join the waitlist and get 3 months of Plus free at launch."; input placeholder "Enter your email"; button "Join the waitlist"; microcopy "No spam. Unsubscribe anytime."
Success modal: title "You're on the list!"; body "We'll email you when Finaca launches."; primary "Share with a friend"; secondary text button "Close".
Mobile waitlist sheet: shield icon, "Join the Finaca Waitlist.", "Be the first to get early access to automated tracking. We only read payment messages, never OTPs. Nothing leaves your phone.", input, button "Join Waitlist", "You can opt out anytime."
Footer: tagline; columns Product (Features, Pricing, FAQ), Company (About, Contact), Legal (Privacy Policy, Terms); social icons X, Instagram, LinkedIn, YouTube (gold, link to # placeholders in config); "© 2026 Finaca. All rights reserved."
Use ₹820 for "Safe to spend today" everywhere. Never write ₹68. Never write "DTPs".
Do NOT include Log in / Sign in anywhere. Do NOT claim "bank-grade", "256-bit", "fully secure" or "100% secure".
Do NOT include the small four-point sparkle watermark star seen in the bottom-right of the images. It is an AI-tool watermark, not part of the design.

=== TECH STACK (fixed, do not substitute) ===
Next.js 14 App Router, TypeScript strict, Tailwind CSS, Framer Motion, @react-three/fiber + @react-three/drei + three, Zod, Supabase JS (with local JSON fallback), Playwright, @axe-core/playwright, ESLint, Prettier.
Package manager: npm. Node 20.
No placeholder lorem ipsum. No broken links. No console errors or warnings. No TODOs left in code.

=== GLOBAL QUALITY BAR ===
Lighthouse mobile: Performance >= 90, Accessibility >= 95, Best Practices >= 95, SEO = 100.
WCAG AA contrast. Full keyboard navigation. Visible focus rings (gold). prefers-reduced-motion respected.
Responsive at 360, 390, 768, 1024, 1280, 1536 widths with no horizontal scroll.
Every phase ends with a TEST GATE. You must run it, fix failures, and print a PHASE COMPLETE report (what was built, commands run, results). Never start the next phase on your own.
