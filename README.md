# Travel Korea (트레블코리아) — Find Your Korean Destination with a Taste Quiz

Answer seven questions to find the best matches among 20 destinations in Korea. The quiz shows **scores for the top three destinations** and explains **why the first choice fits your trip**.
Compare saved destinations, explore a two-day itinerary, estimate your budget, and keep a packing checklist in one place.

- Live site: https://travel-korea-two.vercel.app
- GitHub: https://github.com/bubin040612-blip/travel-korea
- Planning document: [PRD.md](PRD.md) · AI development report: [AI_REPORT.md](AI_REPORT.md)

The website is in Korean because it is made for Korean domestic travelers. The documents are in English.

## Main Features

| Page | Features |
|---|---|
| **Home** `/` | Full-screen destination photo, photo shortcuts for 8 themes (sea, nature, history, food, and more), a preview of real quiz results, recommended destinations, list by region |
| **Taste quiz** `/quiz` | Answer seven questions one at a time, with a progress bar, a back button, and photo choices for scenery and interests. The top three cards show match scores. The first lists the reasons, while the other two show themes, budget level, and public transport access. A bar chart shows places 4–9. |
| **Browse** `/destinations` | Name search; filters for region, theme, season, budget, and public transport; sort by match, name, or budget. A theme button on the home page opens this page with the filter already set |
| **Destination details** `/destinations/[slug]` | For each of the 20 places: main photo, introduction, must-see places, 2-day itinerary (Day 1 / Day 2 tabs), local food, travel info, similar destinations |
| **My Trips** `/my-trips` | Comparison table for up to 3 saved places; trip plans (budget calculator based on the number of nights, group size, and lodging type, plus a packing checklist) |
| **Photo credits** `/credits` | Author, license, and source link for all 20 photos |

- Saved places, quiz results, and trip plans are stored in **localStorage**, so they remain after a refresh or a later visit.
- The layout is responsive from mobile (375px) to PC, and every feature works with the keyboard only.

## Tech Stack

- **Next.js 16** (App Router) · **React 19** · **TypeScript**
- **Tailwind CSS v4** (color tokens are in `@theme` in `src/app/globals.css`)
- Font: Pretendard (CDN) · Icons: lucide-react
- Images: `next/image` (resized for each screen; a blurred preview is shown before the full image)
- Deployment: GitHub → **Vercel** (every push to the main branch is deployed automatically)
- No external APIs, login, or database

## Running Locally

Node.js 20 or later is required.

```bash
npm install
npm run dev
```

Then open http://localhost:3000 in a browser.

> If Windows PowerShell says that `npm.ps1` cannot be loaded, use `npm.cmd` instead of `npm`.
> For example: `npm.cmd install`, `npm.cmd run dev`

| Command | Description |
|---|---|
| `npm run dev` | Start the development server (reloads when the code changes) |
| `npm run build` | Production build (generates 29 pages, including the 20 detail pages) |
| `npm run start` | Run the production build |
| `npm run lint` | Check the code with ESLint |
| `node scripts/build-pdf.mjs` | Convert PRD.md + AI_REPORT.md into the submission PDF (in the `submission/` folder). The author information in `submission/author.txt` goes only into the PDF and is not uploaded to the repository |
| `node scripts/build-tex.mjs` | Create a LaTeX version of the same documents for Overleaf (`submission/overleaf/main.tex`, compile with XeLaTeX) |

## Folder Structure

```
src/
├─ app/                         Pages (folder name = URL)
│  ├─ layout.tsx                Shared by all pages: font, navigation, footer, metadata
│  ├─ page.tsx                  Home
│  ├─ quiz/page.tsx             Taste quiz
│  ├─ destinations/page.tsx     Browse destinations
│  ├─ destinations/[slug]/      Destination details (20 pages generated at build time)
│  ├─ my-trips/page.tsx         My Trips
│  ├─ credits/page.tsx          Photo credits
│  ├─ not-found.tsx             404 page
│  └─ globals.css               Color and font tokens, animations
├─ components/                  UI components
│  ├─ NavBar.tsx                Top menu (current page marked, saved count badge)
│  ├─ QuizFlow.tsx              Quiz steps and result screen
│  ├─ Explorer.tsx              Search, filters, sorting
│  ├─ DestinationPhoto.tsx      Destination photo + author credit (PhotoCredit)
│  ├─ DestinationCard.tsx       Destination card
│  ├─ ItineraryTabs.tsx         2-day itinerary tabs
│  ├─ MyTrips.tsx               My Trips tabs (saved and compare / trip plans)
│  ├─ CompareTable.tsx          Destination comparison table
│  ├─ TripPlanner.tsx           Budget calculator + packing checklist
│  └─ SaveButton, PlanButton, MatchBadge
├─ assets/destinations/         20 destination photos (JPG, resized to 1920px wide)
├─ data/
│  ├─ destinations.ts           Data for the 20 destinations
│  └─ photos.ts                 Photo files with author and license information
└─ lib/
   ├─ quiz.ts                   Questions and match scoring
   ├─ trip.ts                   Trip plan types, budget calculation
   ├─ storage.ts                localStorage read/write (saved places, quiz results, plans)
   ├─ josa.ts                   Picks the right Korean particle after a place name (부산은 / 경주는)
   └─ ui.ts                     Shared styles for buttons, chips, and inputs
scripts/build-pdf.mjs           Builds the submission PDF
scripts/build-tex.mjs           Builds the Overleaf (LaTeX) version
```

## How the Code Works

### 1. Destination data — `src/data/destinations.ts`
Each destination is an object with a name, region, themes, best seasons, suitable companions, budget level (1–3), public transport access (1–3),
travel pace, 4 attractions, 3 local foods, a 2-day itinerary, and tips.
Theme and season values are defined as TypeScript types, so a typo causes an error at build time.

### 2. Recommendation score — `src/lib/quiz.ts`
`scoreDestination(destination, answers)` compares the 7 answers with the destination's attributes and adds up the points.

| Scenery | Must-have | Style | Season | Companion | Budget | Transport |
|---|---|---|---|---|---|---|
| 25 | 20 | 15 | 15 | 10 | 10 | 5 |

Each destination lists its themes in order. For example, a sea view earns 25 scenery points if the sea is the first theme and 20 if it is the second.
In [Minji's example](PRD.md#4-core-user-scenario), Busan earns 16 of the 20 experience points because local food is its third theme. It earns full credit for the other six answers, giving it 96%.
`rankDestinations()` sorts the 20 places by rounded score and breaks ties by Korean name. Only the top result displays a list of reasons. See [the travel mode comparison](AI_REPORT.md#54-how-one-answer-changes-the-recommendation) for an example of how a single answer affects the scores.

### 3. Browser storage — `src/lib/storage.ts`
`createLocalStore(key)` creates a small store that reads and writes a localStorage value, and React's `useSyncExternalStore`
connects it to the UI. When a place is saved on a detail page, the saved count badge in the top menu changes immediately,
and changes made in another tab are reflected too. Three hooks are used: `useSaved()`, `useQuizAnswers()`, and `useTrips()`.

### 4. Budget calculation — `src/lib/trip.ts`
`calcBudget(plan)` adds up lodging (guesthouses are priced per person; motels and hotels per room for 2 people, times the number of nights),
food and admission (daily amount per person × people × days), and transport (round trip per person × people)
to get the total and the cost per person. The result is recalculated whenever an input changes and is shown with a bar chart.

### 5. Photos — `src/data/photos.ts`, `src/components/DestinationPhoto.tsx`
Freely licensed photos (CC BY-SA, CC0, KOGL Type 1) were chosen from Wikimedia Commons, resized to 1920px wide, compressed,
and placed in `src/assets/destinations/`. Because `photos.ts` imports the image files, Next.js automatically creates the size information
and a blurred preview. `DestinationPhoto` shows each photo at the right size for the screen with `next/image`, and
`PhotoCredit` shows the author and license as the license requires. The full list is on the `/credits` page.

### 6. How the pages are generated
- The 20 detail pages are generated at build time with `generateStaticParams()`. Unknown slugs show a 404 page through `notFound()`.
- Interactive parts such as search, filters, and saving are separate `"use client"` components.
- URL values such as `?theme=바다`, `?sort=match`, and `?trip=…` connect Home → Browse, quiz results → Browse, and details → My Trips.

## About the Data

The destination information is reference data prepared for this project from commonly known facts. Opening hours, prices, and transport
should be checked before visiting. The default amounts in the budget calculator are also examples and can be changed.

The copyright of each destination photo belongs to its author. Authors and licenses are listed on the site's
[photo credits](https://travel-korea-two.vercel.app/credits) page and in `src/data/photos.ts`.
