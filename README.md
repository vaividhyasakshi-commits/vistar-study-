# Vistar Study — by Build With Vistar
React + Vite prototype. Node 20.19+ or 22.12+ recommended.

## Windows PowerShell
After downloading the ZIP:
```powershell
cd "$HOME\Downloads"
Expand-Archive .\Vistar_Study_NIOS_Phase1.zip -DestinationPath "$HOME\Desktop" -Force
cd "$HOME\Desktop\vistar-study"
npm install
npm run dev
```
Open the localhost address printed by Vite (usually http://localhost:5173).
Production: `npm run build`; preview: `npm run preview`.

## Scope
- Homepage, responsive header/footer, navigation, contact and about.
- NIOS, CBSE, IB, Cambridge, universities pathways. Only NIOS Secondary English 202 is enabled for real content preview.
- English 202: 27 lesson titles supplied by requester; all have separate lesson routes and display-only ₹29 price.
- Lesson 1 has original draft study resources, interactive MCQs, read-aloud (browser speech API), mind map, printable worksheets and quiz, accessible sequence activity, TMA guidance and sample exam-booster questions.
- Lessons 2–27 show module scaffolding and a clear unpublished state; their actual content needs source verification and authoring.
- Book/official course links included. No proprietary course material copied; no complete exam booster/TMA data imported.
- The price, access key dialog, and university pathways are prototype UI only. No real authentication, payment, key generation or mailing. Implement secure server-side paid entitlements per authenticated user in next phase; never use a browser-only key as a security boundary.
- Contact is the exact incomplete number supplied: 821 860 11. Replace with the full verified number in src/catalog.js before enabling telephone links or publishing.
- public/mark.svg is an original placeholder brand mark; replace with the official Build With Vistar logo as supplied later.
- Draft content requires educator review before public release.

## Structure
- src/catalog.js: boards, subject, chapters, feature modules, first lesson draft and sources
- src/App.jsx: UI, routes, interactive study tools
- src/styles.css: responsive layout and printable module styles
- public/mark.svg: placeholder logo
