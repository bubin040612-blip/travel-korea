# PRD: Travel Korea (트레블코리아) — A Domestic Travel Recommendation Service Based on a Taste Quiz

- Deployment URL: https://travel-korea-two.vercel.app
- GitHub repository: https://github.com/bubin040612-blip/travel-korea

The website is in Korean because its users are Korean domestic travelers. Korean UI labels are given in parentheses where they help match this document to the site.

## 1. Product Overview

**Travel Korea** helps students plan short trips in Korea. A seven-question quiz ranks 20 destinations by how well they match the traveler's preferences. Users can compare their favorites, explore a two-day itinerary, estimate costs, and keep a packing checklist.

**Problem**
- Searching for where to go returns so many ads and posts that deciding becomes harder.
- Friends want different things (the sea or food, budget, car or no car), so agreeing on a place takes time.
- Itinerary, budget, and packing notes end up scattered, and things get forgotten.

**Value**
- Users can see how the top three places scored and why the first choice suits their trip.
- Filters, sorting, and a side-by-side comparison of up to 3 saved places make the choice easier.
- The itinerary, budget calculator, and checklist are in the same service, with no sign-up needed.

## 2. Target Users

| User | Needs and pain points | Usage scenario |
|---|---|---|
| **University students** (primary users) | Limited budget and often no car; hard to tell which places are easy to reach by public transport. | Look for a 2-day trip after exams or during a school break. |
| **People traveling with friends or a partner** | Different travel styles slow down the decision. | Decide together using the quiz results and the comparison table. |
| **People who find trip planning difficult** | Planning an itinerary, a budget, and packing is tedious. | Follow the suggested itinerary and use the budget calculator and checklist. |

## 3. Project Goals

1. **Decide within 3 minutes**: The 7-question quiz immediately shows the top 3 destinations.
2. **Explain the top match.** Show a score for each of the top three destinations and list the preferences that led to the first recommendation, such as a sea view or easy access by public transport.
3. **Enough content**: 20 destinations in 6 regions, each with an introduction, attractions, local food, a 2-day itinerary, best seasons, budget level, and public transport access.
4. **From choice to plan**: Save → compare → trip plan all happen inside the service, and the data stays after a refresh.
5. **Quality.** Fit screens from 375px to desktop width, pass `npm run build` and load every page on Vercel.

## 4. Core User Scenario

1. Minji, a university student, wants a 2-day trip with a friend after her final exams. On the home page, she presses **"Start the taste quiz" (취향 테스트 시작하기)**.
2. She answers 7 questions one at a time — "With friends" (친구와), "Summer" (여름), "Open sea" (탁 트인 바다), "See as much as possible" (알차게 둘러보기), "Local food" (맛집 탐방), "Moderate budget" (적당하게), and "By train or bus" (기차·버스로) — while a progress bar shows her step.
3. Minji sees **Busan (96%)**, Tongyeong (94%), and Mokpo (93%). Busan leads the list, and the site explains why. It has sea views, local food, and good public transport.
4. On the Busan detail page, she checks the attractions, food, and 2-day itinerary (Day 1 / Day 2 tabs) and presses **Save** (찜하기). She saves Tongyeong and Mokpo too.
5. On **My Trips** (내 여행), she compares the three places in a table, chooses Busan with her friend, and presses **Create a trip plan** (여행 계획 만들기).
6. She enters 2 people, 1 night, and a lodging type to see the cost per person, and ticks off the packing checklist. When she returns days later, everything is still there.

## 5. Feature List

| # | Feature | Description | Priority |
|---|---|---|---|
| F1 | Travel taste quiz | 7 questions, one step at a time, with a progress bar, back button, and retake | **Must-have** |
| F2 | Match scoring and results | Show the top three scores out of 100 (see 7.1) and explain the top match. Chart places 4–9. Suggest changing preferences if the best score is below 70%. | **Must-have** |
| F3 | Destination browsing | Cards for 20 places with name search and filters for region, theme, season, budget, and public transport | **Must-have** |
| F4 | Destination details | Introduction, attractions, local food, best seasons, budget level, public transport access, tips | **Must-have** |
| F5 | Shared navigation | Links to Home, Quiz, Destinations, and My Trips on every page, with the current page marked | **Must-have** |
| F6 | 2-day itinerary | Day 1 / Day 2 tabs with a plan for the morning, lunch, afternoon, and evening | **Should-have** |
| F7 | Sorting | By match (after the quiz), by name, or by lowest budget | **Should-have** |
| F8 | Save | Save from cards and detail pages; the saved count is shown in the navigation bar | **Should-have** |
| F9 | Compare destinations | Compare up to 3 saved places in a table | **Should-have** |
| F10 | Trip plan and budget calculator | People, nights, lodging type, food and transport costs → total and per-person cost | **Should-have** |
| F11 | Packing checklist | Default items; add, delete, and check items; progress bar | **Should-have** |
| F12 | Data persistence | Quiz results, saved places, and plans are stored in localStorage | **Should-have** |
| F13 | Similar destinations | 3 places with overlapping themes at the bottom of the detail page | **Nice-to-have** |
| F14 | Accessibility | Full keyboard use, button labels and selected states, skip-to-content link | **Nice-to-have** |

## 6. Page Structure

| Path | Page | Main content | Features |
|---|---|---|---|
| `/` | Home | Full-screen photo with a start button, theme shortcuts, quiz result preview, recommended destinations, list by region | F5 |
| `/quiz` | Taste quiz | Intro, 7 questions (scenery and interests chosen by photo), progress bar, results | F1, F2 |
| `/destinations` | Browse | Search, filters, sorting, destination cards | F3, F7, F8 |
| `/destinations/[slug]` | Details (20 pages) | Photo with credit, introduction, attractions, food, 2-day itinerary, travel info, similar places | F4, F6, F8, F13 |
| `/my-trips` | My Trips | Tab 1: saved places and comparison table. Tab 2: trip plans with budget calculator and checklist | F9–F11 |
| `/credits` | Photo credits | Author, license, and source link for all 20 photos | — |

Every page shares the top navigation bar and the footer. An unknown URL shows a 404 page with links back to Home and Browse.

## 7. Technical Requirements

| Item | Choice | Reason |
|---|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript | Page routing, the 20 detail pages generated at build time (`generateStaticParams`), and type checks that catch typos in the data |
| Styling | Tailwind CSS v4 with CSS variables, Pretendard font, lucide-react icons | Responsive layout with consistent colors, font, and icons |
| Data | Static file `src/data/destinations.ts`; user data in browser localStorage | Works without a server, database, or login |
| Images | 20 freely licensed Wikimedia Commons photos (CC BY-SA, CC0, KOGL Type 1), resized to 1920px and shown with `next/image` | Real photos used under their license terms (author and license shown), resized for each screen |
| Deployment | GitHub + Vercel (automatic deployment on push to main) | Free and needs no extra setup |

No external APIs, login, database, or booking features are used. `npm run build` and `npm run lint` must pass before deployment.

### 7.1 Recommendation Scoring (src/lib/quiz.ts)

The quiz scores each destination out of 100. Scenery is worth 25 points and the experience the traveler most wants is worth 20. Travel style and season each count for 15, companion and budget for 10 each, and transport for 5. The site rounds the total to the nearest whole number and breaks ties by Korean name.

**Why Busan scores 96%.** In Minji's example, the sea is Busan's first theme, so it earns all 25 scenery points. Local food is its third theme, so it earns 80% of 20, or 16 points. The other five answers earn full credit. The total is 25 + 16 + 15 + 15 + 10 + 10 + 5 = 96. This percentage measures how closely the city matches her answers.

## 8. Design Requirements

- **Style and colors**: Clean and photo-first, like a real travel service. White background (`#ffffff`), near-black text (`#16181d`), light gray sections (`#f5f4f1`), and one red-orange accent (`#d4472b`) used only for match rates and saves.
- **Photos and cards**: Full-width photos at the top of the home and detail pages, with text on a dark gradient and the photo credit always shown. Cards have a 4:3 photo, region and themes, name, a one-line introduction, and budget and transport, with no shadows, borders, or emoji.
- **Font and icons**: Pretendard only, with hierarchy shown by weight; lucide line icons throughout.
- **Layout**: Maximum width of 1200px; a grid of 1 column on mobile, 2 on tablet, and 3 on PC.
- **Navigation**: A fixed top bar, transparent over the home photo and white after scrolling. The current page is underlined, and a badge shows the saved count. On mobile, a menu button opens the links.
- **User experience.** Show one question at a time and indicate progress. Explain the top match. Let users move from the results to a destination, save it, compare their choices, and create a plan. When a list is empty, show how to get started.

## 9. Milestones

| Stage | Work | Done when | Date |
|---|---|---|---|
| M1. PRD | Problem, target users, features, and pages | First draft of this document | 2026-12-10 |
| M2. First prototype | Data for 20 destinations, quiz and scoring (F1, F2) | The quiz returns results | 2026-12-10 |
| M3. Full implementation | Browse, details, and My Trips; comparison, budget calculator, checklist; PC and mobile testing | All pages work and `npm run build` passes | 2026-12-10 |
| M4. Vercel deployment | GitHub repository and Vercel connection | All pages open at the deployment URL | 2026-12-10 |
| M5. Design update | Real photos, full redesign, photo credits page | Photos on every page, checked on PC and mobile | 2026-12-10 |
| M6. Submission | README, final PRD, AI development report | Submission ready | 2026-12-16 |

### Results page in the final version (F2)

The earlier PRD described a list of reasons for each of the top three places. On the deployed site, the first card lists the reasons. The next two cards show the match percentage, themes, budget level, and public transport access. The feature list and scenario in this version reflect what users see on the site.
