# NutriFit (Next.js 14)

Plateforme sport + nutrition avec landing NutriFit (hero, programmes d entrainement, modules IA open source et pipeline produit).
Stack: Next.js App Router + TypeScript + React Compiler + Tailwind.

## Demarrage
1) Installer les deps: `npm install`
2) Base SQLite (par defaut) + Prisma: `npm run db:push` puis `npm run db:seed` (hydrate programmes et meals)
   - Exemple `.env` (chemin absolu Windows pour eviter les espaces):  
     `DATABASE_URL="file:C:/Users/Mohamed Said Ben Ali/Documents/nutrifit/prisma/dev.db"`
   - PostgreSQL: remplace `DATABASE_URL` par l URI PG, puis `npm run db:push`
3) Lancer le dev: `npm run dev` puis ouvrir http://localhost:3000
4) Lint facultatif: `npm run lint`

## Pages actuelles
- `/` : landing NutriFit, sections programmes (push/pull/legs, upper/lower, full body) hydratees via Prisma, modules IA (vision, OCR, NLP, menus, chatbot), pipeline produit, formulaire macros (react-hook-form + zustand + composants shadcn-like).
- `/auth/signin` : page de connexion demo (Credentials demo@nutrifit.ai / demo) branchee sur NextAuth + Prisma adapter.

## API implantees (App Router)
- `POST /api/ingest` : create meal (name, calories, protein, carbs, fats, imageUrl?, source?)
- `POST /api/macros` : calcul macros (poids, objectif, split, activite)
- `POST /api/menus` : generation menu; si `OLLAMA_MODEL` est defini, appelle Ollama (`OLLAMA_HOST` optionnel), sinon fallback deterministic
- `POST /api/planning` : planning entrainement (ppl/ul/fb) avec heuristiques
- `POST /api/coach` : chatbot coach; utilise Ollama si `OLLAMA_MODEL` est defini sinon fallback
- `POST /api/vision` : stub YOLOv8/Tesseract; cree un repas et une visionJob en base (utiliser session ou `userEmail` pour lier). Supporte `detections` (label, bbox, calories...) et stocke les bounding boxes.
- Auth middleware: toutes les routes `/api/*` sont protegees (NextAuth cookie). `GET/POST /api/auth/*` restent publics pour le login.

## Composants/etat
- `MacroForm` (react-hook-form + zustand) + composants UI (button/input shadcn-like)
- Prisma singleton `lib/prisma.ts` + seed `prisma/seed.js`
- Auth NextAuth (Credentials demo): config dans `lib/auth.ts`, route `app/api/auth/[...nextauth]/route.ts`, middleware `middleware.ts`.

## Pistes suivantes
1) Auth prod: remplacer Credentials par Supabase Auth ou NextAuth email/OAuth (Google/GitHub). Ajouter un client login UI, rafraichir middleware selon roles.
2) Vision/OCR reelle: appeler un worker YOLOv8/Tesseract (Python) avec webhook: envoyer imageUrl/base64 -> parse detections -> POST /api/vision avec `detections` (bbox). Persister aussi les bboxes (string JSON) et l url S3 de l image.
3) LLM local: definir `OLLAMA_MODEL` (ex: `mistral`) et consommer `/api/menus` ou `/api/coach`. Open WebUI peut pointer sur le meme modele.
4) Stockage objet: utiliser S3/Supabase Storage pour les photos; stocker `imageUrl` dans Meal. En prod, passer `DATABASE_URL` PostgreSQL et utiliser Prisma migrate pour schemas.
