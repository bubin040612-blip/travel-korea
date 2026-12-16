# PRD: Travel Korea (트레블코리아) — A Domestic Travel Recommendation Service Based on a Taste Quiz

- Deployment URL: https://travel-korea-two.vercel.app
- GitHub repository: https://github.com/bubin040612-blip/travel-korea

The website itself is in Korean because its target users are Korean domestic travelers. Where it helps to match this document with the site, the Korean UI label is given in parentheses.

## 1. Product Overview

**One-line summary**: After the user answers 7 questions, the service recommends the best-matching places among 20 destinations in Korea, with a match rate and the reasons for each recommendation. The user can then plan the trip in the same place with a 2-day itinerary, a budget calculator, and a packing checklist.

**Problem**
- When deciding where to go for a weekend or a school break, a web search returns so many ads and posts that deciding becomes harder.
- When traveling with friends, each person wants something different (the sea or food, budget, car or no car), so agreeing on a place takes time.
- Even after choosing a destination, the itinerary, budget, and packing list end up in different notes, and things get forgotten.

**Value**
- **Recommendations that help decide**: The quiz answers are turned into a score, and the top 3 destinations are shown with a match rate (%) and the reasons they were recommended.
- **Compare before choosing**: Users browse destinations with filters and sorting, and compare up to 3 saved destinations side by side.
- **Straight into planning**: Every destination has a 2-day itinerary, and the budget calculator and packing checklist complete the trip plan.
- No sign-up is needed. The service works on PC and mobile as soon as the link is opened.

## 2. Target Users

| User | Needs and pain points | Usage scenario |
|---|---|---|
| **University students** (primary users) | Limited budget, and often no car. Hard to tell which places are easy to reach by public transport. | Look for a 2-day trip after exams or before a school break. |
| **People planning a trip with friends or a partner** | Different travel styles slow down the decision. | Decide together by sharing the quiz results and the comparison table. |
| **People who find trip planning difficult** | Making an itinerary, estimating a budget, and packing are tedious. | Follow the suggested itinerary and prepare with the budget calculator and checklist. |

## 3. Project Goals

1. **Decide within 3 minutes**: After the 7-question quiz, the user immediately sees the top 3 recommendations.
2. **Explainable recommendations**: Every recommendation shows a match rate (%) and the conditions it matched, such as "sea view" (바다 풍경) or "easy to reach by public transport" (대중교통으로 가기 편함).
3. **Enough content**: For 20 destinations across 6 regions of Korea, the service provides an introduction, main attractions, local food, a 2-day itinerary, best seasons, budget level, and public transport access.
4. **From choice to plan**: Save → compare → trip plan (budget calculation, packing checklist) all happen inside the service. All data stays after a page refresh.
5. **Quality**: The layout does not break from mobile (375px) to PC, `npm run build` passes, and every page opens normally on Vercel.

## 4. Core User Scenarios

**Scenario 1 — Choosing a destination on the first visit**
1. Minji, a university student, opens the service to find a 2-day trip with a friend after her final exams.
2. She presses the **"Start the taste quiz" (취향 테스트 시작하기)** button on the home page.
3. She chooses "With friends" (친구와), "Summer" (여름), "Open sea" (탁 트인 바다), "See as much as possible" (알차게 둘러보기), "Local food" (맛집 탐방), "Moderate, about KRW 250,000 for 2 days" (적당하게), and "By train or bus" (기차·버스로). A progress bar shows which of the 7 steps she is on.
4. The result screen shows **1st Busan 96%**, 2nd Tongyeong, and 3rd Mokpo. Each card shows reasons such as "sea view, local food, easy to reach by public transport".
5. She opens the Busan card, checks the main attractions, food, and the **2-day itinerary** (Day 1 / Day 2 tabs) on the detail page, and presses **Save** (찜하기).

**Scenario 2 — Comparing with a friend and making a plan**
1. Minji also saves Tongyeong and Mokpo, then selects all three on the **My Trips** (내 여행) page to see the **comparison table**. Budget level, public transport access, best seasons, and match rate are shown at a glance.
2. After talking with her friend, she chooses Busan and presses **Create a trip plan** (여행 계획 만들기).
3. She enters the departure date, 2 people, 1 night, and the lodging type (motel/pension), then adds the round-trip transport cost. The **estimated cost per person** is calculated immediately.
4. Each time she checks an item on the packing checklist, the progress bar fills up. She adds "Swimsuit" (수영복) herself.
5. When she comes back a few days later, her saved places, plan, and checklist are all still there.

## 5. Feature List

| # | Feature | Description | Priority |
|---|---|---|---|
| F1 | Travel taste quiz | 7 questions, one step at a time. Progress bar, back to the previous step, retake | **Must-have** |
| F2 | Match scoring and results | Scores each destination out of 100 by comparing the answers with its attributes (see 7.1). Shows the top 3 with match rates and reasons, and ranks 4th–9th as a bar chart. If the top match is below 70%, suggests changing some conditions | **Must-have** |
| F3 | Destination browsing | Card list of 20 places. Name search; filters for region, theme, season, budget, and public transport | **Must-have** |
| F4 | Destination details | Introduction, main attractions, local food, best seasons, budget level, public transport access, travel tips | **Must-have** |
| F5 | Shared navigation | Links to Home, Quiz, Destinations, and My Trips at the top of every page, with the current page marked | **Must-have** |
| F6 | 2-day itinerary | Day 1 / Day 2 tabs on the detail page with a plan for the morning, lunch, afternoon, and evening | **Should-have** |
| F7 | Sorting | Sort by match (after the quiz), by name, or by lowest budget | **Should-have** |
| F8 | Save | Save or unsave from cards and detail pages; the saved count is shown in the navigation bar | **Should-have** |
| F9 | Compare destinations | Choose up to 3 saved places and compare their attributes in a table | **Should-have** |
| F10 | Trip plan and budget calculator | Enter the number of people, nights, lodging type, food and transport costs to get the total and per-person cost | **Should-have** |
| F11 | Packing checklist | Default items; add, delete, and check items; progress shown | **Should-have** |
| F12 | Data persistence | Quiz results, saved places, and trip plans are stored in localStorage | **Should-have** |
| F13 | Similar destinations | 3 destinations with overlapping themes at the bottom of the detail page | **Nice-to-have** |
| F14 | Accessibility | Every feature works with the keyboard only; button labels and selected states; skip-to-content link | **Nice-to-have** |

## 6. Page Structure

| Path | Page | Main content | Related features |
|---|---|---|---|
| `/` | Home | Full-screen photo with a start button, photo shortcuts by theme, quiz result preview, recommended destinations, list by region | F5 |
| `/quiz` | Taste quiz | Intro screen, 7 questions (scenery and interests are chosen by photo), progress bar, results (top 3 with reasons, 4th–9th) | F1, F2 |
| `/destinations` | Browse destinations | Search, filters, sorting, destination cards | F3, F7, F8 |
| `/destinations/[slug]` | Destination details (20) | Main photo with credit, introduction, attractions, food, 2-day itinerary, travel info, similar destinations | F4, F6, F8, F13 |
| `/my-trips` | My Trips | Two tabs: (1) saved destinations and comparison table, (2) trip plans (budget calculator, checklist) | F9, F10, F11 |
| `/credits` | Photo credits | Author, license, and source link for all 20 photos | — |
| (unknown URL) | 404 | A message with buttons to Home and Browse destinations | — |

Every page has the shared navigation bar at the top and a footer at the bottom. On mobile, a menu button opens the list of links.

## 7. Technical Requirements

| Item | Choice | Reason |
|---|---|---|
| Framework | Next.js 16 (App Router) + React 19 | Page routing; the 20 detail pages are generated at build time (`generateStaticParams`) |
| Language | TypeScript | Catches typos in region, theme, and season values at build time |
| Styling | Tailwind CSS v4 + CSS variables | Responsive layout and consistent color tokens |
| Data | Static file `src/data/destinations.ts` | Works without a server or database |
| User data | Browser localStorage | Keeps quiz results, saved places, and plans without a login |
| Images | 20 freely licensed photos from Wikimedia Commons (CC BY-SA, CC0, KOGL Type 1), resized to 1920px wide, included in the project and shown with `next/image` | Shows what each place really looks like while following the license terms (author and license credit). Images are resized for each screen, and a blurred preview appears first |
| Icons and font | lucide-react icons, Pretendard font | Consistent line icons instead of emoji; a clean font for Korean text |
| Deployment | GitHub + Vercel (automatic deployment on push to main) | Free, and deploys Next.js without extra setup |

- No external APIs, login, or database are used.
- `npm run build` and `npm run lint` must pass without errors before deployment.

### 7.1 Recommendation Scoring (src/lib/quiz.ts)

The 7 answers are compared with each destination's attributes, and the points for each item are added up. The maximum is 100 points, and the score is used directly as the match rate (%).

| Item | Points | Calculation |
|---|---|---|
| Scenery | 25 | 25 if it is the destination's 1st theme, 20 if 2nd, 12.5 if listed later |
| Must-have experience | 20 | 20 if it is among the first two themes, 16 if 3rd, 12 if listed later |
| Travel style | 15 | "Relaxed" and "Packed" are compared with the destination's travel pace; "Activity" is checked against its themes |
| Season | 15 | 15 if the season is one of the best seasons |
| Companion | 10 | 10 if 1st in the list of suitable companions, 7 if 2nd, 5 if listed later |
| Budget | 10 | 10 if the destination's budget level is at or below the user's, 5 if one level higher |
| Transport | 5 | 5 for car. For public transport, 5 if access is "easy" and 3 if "average" |

- Themes and companions are listed from the best match down. Points depend on the position, so similar destinations still get different ranks.
- Ties are sorted by name, so the same answers always give the same result (there is no randomness).
- For every item that earns points, a reason such as "sea view" or "easy to reach by public transport" is collected and shown on the result card.

## 8. Design Requirements

- **Mood**: A clean, photo-first look like a real travel service. White background (`#ffffff`), near-black text (`#16181d`), light gray section background (`#f5f4f1`), and one accent color (red-orange `#d4472b`) used only for important things such as match rates and saves.
- **Photos**: One main photo per destination. The top of the home page and of each detail page is a full-width photo with text on a dark gradient. The author and license are always shown with each photo.
- **Destination cards**: A 4:3 photo, followed by region and themes, name, a one-line introduction, and budget and transport. No decoration such as shadows, borders, or emoji; only the photo and text. The photo zooms in slightly on hover.
- **Font and icons**: One font, Pretendard, with hierarchy shown only by weight. All icons are lucide line icons.
- **Layout**: Maximum width of 1200px with generous spacing. Responsive grid (1 column on mobile → 2 on tablet → 3 on PC).
- **Navigation**: A fixed bar at the top. On the home page it is transparent over the photo and turns white when the page scrolls. The current page is underlined, and a badge shows the saved count. On mobile, a menu button opens the links.
- **UX principles**
  - One question per screen: the quiz shows one question at a time and always shows the progress.
  - Every recommendation has a reason: the site shows why a place matches, not only a score.
  - Guide the next action: buttons lead from results → details → save → compare → plan.
  - Empty states (no saved places or plans) show a button that tells the user what to do next.
  - The budget calculator states that its default values are only examples, and the user can change them.

## 9. Non-functional Requirements

- Every feature can be used with the keyboard only, and buttons have proper labels.
- Quiz results, saved places, and trip plans remain after a refresh.
- Each page has its own title and description (metadata).

## 10. Out of Scope

- Sign-up, login, and sharing data between users
- Real-time transport or lodging prices, booking, map APIs
- Destinations outside Korea

## 11. Milestones

| Stage | Work | Done when | Date |
|---|---|---|---|
| M1. PRD | Problem definition, target users, feature and page design | First draft of this document is complete | 2026-12-10 |
| M2. First prototype | Data for 20 destinations, quiz and scoring (F1, F2) | The quiz returns results | 2026-12-10 |
| M3. Features and testing | Browse, detail, and My Trips pages; comparison, budget calculator, checklist. Browser testing on PC and mobile | All pages work and `npm run build` passes | 2026-12-10 |
| M4. Deployment | Create the GitHub repository and connect Vercel | All pages open at the deployment URL | 2026-12-10 |
| M5. Design update | Real photos for the 20 destinations, full redesign, photo credits page | Every page has photos; checked on PC and mobile | 2026-12-10 |
| M6. Documentation and submission | README, final PRD, AI development report PDF | Submission is ready | 2026-12-16 |
| Deadline |  |  | 2026-12-17 |

## 12. Acceptance Criteria

- [x] All 5 pages (Home, Quiz, Browse, Details, My Trips) work and can be reached from the navigation
- [x] Finishing the quiz shows the top 3 with match rates and reasons
- [x] Filters, search, and sorting work, and a message appears when there are no results
- [x] Saving, comparison, and trip plans (budget and checklist) work and remain after a refresh
- [x] The layout does not break on a mobile screen (375px)
- [x] All 20 destinations have real photos, and each photo shows its author and license
- [x] `npm run build` and `npm run lint` finish without errors
- [x] The site opens normally at the Vercel deployment URL
