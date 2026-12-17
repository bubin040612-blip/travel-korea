# AI-Assisted Development Report

- Project: Travel Korea (트레블코리아), a travel recommendation service
- Final deployment URL (Vercel): https://travel-korea-two.vercel.app
- GitHub repository: https://github.com/bubin040612-blip/travel-korea

## 1. AI Tools Used

I used **Claude Code** (Claude Opus 5.5) in the Claude desktop app to edit project files, run terminal commands, and test the site in a browser. I later used **ChatGPT** to check the live site and scoring code against the PRD and to revise the report.

## 2. Tasks the AI Helped With

| Stage | Tasks given to the AI |
|---|---|
| Planning | Summarizing the assignment and grading criteria, drafting the PRD, writing the content for the 20 destinations |
| Implementation | Next.js pages and components, quiz scoring, saving, comparison, budget calculator, and checklist |
| Photos and design | Finding and selecting freely licensed photos, compressing them, redesigning every screen |
| Testing | Checking layouts and features on PC and mobile in the browser, and fixing the bugs found |
| Deployment and documents | Fixing environment errors, guiding the GitHub and Vercel deployment, drafting the README and this report (in Korean, then translated into English), building the PDF |

I chose the topic and the name Travel Korea, made the GitHub repository public, and created the Vercel project. When I tried the first version, I had to choose between destinations without seeing a single photo. I asked Claude to replace the colored cards with real photos so travelers could see what each place was like.

## 3. Representative Prompts

I wrote the first two prompts in Korean. In 3.1, I paraphrase my original request and illustrate it with examples from the final quiz. Section 3.2 is a lightly edited translation, and 3.3 keeps my exact wording.

### 3.1 Helping students choose where to go

> Build a site for students who know what kind of trip they want but haven't decided where to go in Korea. Let them choose what they'd like to see and do, how much they can spend, and how they'll get around. Use those choices to recommend a few destinations. For example, if two friends want sea views and local food but neither can drive, which places would you suggest and why?

Searching for "things to do in Busan" assumes you already have Busan in mind. I wanted to help students decide which city to look up in the first place. Claude suggested a quiz and a comparison table, then drafted the PRD. The quiz ranks 20 destinations using seven answers. In Section 5.4, switching from public transport to a car raises Tongyeong's score from 94% to 96%, tying it with Busan.

### 3.2 Adding real photos and improving the design

> I checked the deployed site, and it has no photos of the destinations. Add real photos of each place and develop the website further. The current design also looks obviously AI-generated, so redesign it to look premium and clean, like a real travel website.

The first version used color-gradient cards and emoji instead of photos. The AI compared 10–18 freely licensed Wikimedia Commons photos per destination and chose one for each, searching again by landmark name when the results were unrelated. It resized the photos to 1920px and added the author and license to each photo and on a `/credits` page. It also simplified the design to a white background, one accent color, the Pretendard font, and lucide icons, and made the quiz's scenery and interest questions photo-based.

### 3.3 Testing on a phone-sized screen

> Test every page of the deployed site on a phone-sized screen, and fix any layout or usability problems you find.

The AI opened every page of the deployed site in the built-in browser at 375px, went through the quiz, saving, comparison, and trip-plan flows, and measured tap targets and input font sizes. It found five problems. Pressing "Retake the quiz" (테스트 다시 하기) at the bottom of the results left the first question above the screen, so the page looked blank. The comparison table had a fixed 600px width, so only one of two places was visible without scrolling sideways. The sort menu used 14px text, which makes iPhones zoom in when it is tapped. Several links were only 17–20px tall, and one budget legend label broke across two lines. The AI made the quiz scroll to the top on every step, put each comparison label on its own row on phones so that 2–3 places fit side by side, and fixed the other three problems, then checked the same flows again at 375px and 1280px.

## 4. What Was Modified or Improved

I pointed out the missing photos and the awkward design after using the deployed site; the AI found the other problems while testing in the browser.

| Item | Problem in the first result | Fix |
|---|---|---|
| Recommendation score | The first version gave equal credit to any place that listed a theme. A city known for its beaches could tie with one where the sea was a minor attraction. | The score now considers the order of each city's themes. For a traveler who picks the sea, a first-place listing earns 25 points and a second-place listing earns 20. |
| Link to the trip plan | "Create a trip plan" on a detail page opened the Saved tab of My Trips, so the new plan was not visible. | The link adds `?trip=<plan id>`, and the page opens the Trip Plans tab and scrolls to that plan. |
| Overall design | Gradient cards and emoji made the site look AI-generated. | Added 20 real photos and unified the colors, font, and icons. |
| Photo captions | Two captions named specific bridges that could not be confirmed from the photo information. | Rewrote them to describe only what is visible. |
| Korean particles | Sentences used wrong particles, such as "친구과 함께" and "경주은". | Wrote reason phrases for each companion type and added a `josa()` function that picks 은/는 or 을/를 from the last syllable of a place name. |

## 5. Bugs, Errors, and Limitations

### 5.1 Errors during development

| Error | Cause | Fix |
|---|---|---|
| `claude` and `gh` commands not found | The install folders were not in PATH, and open terminals kept the old PATH. | Added them to the user PATH and opened a new terminal. |
| `npm.ps1` cannot be loaded | The PowerShell execution policy blocked scripts. | Used `npm.cmd` and `npx.cmd` without changing the security setting. |
| Photo search stopped midway | The Wikimedia API refused rapid requests with `429 Too Many Requests`. | Added pauses and retries, and saved the results so the search could resume. |
| Wrong deployment URL | `travel-korea.vercel.app` was someone else's site, and `travel-korea-yubin9.vercel.app` required a login. | Took the public URL (`travel-korea-two.vercel.app`) from the Vercel dashboard and confirmed that it opens without logging in. |

### 5.2 Limitations

1. Saved places and plans are kept only in the browser's localStorage, so they do not carry over to other devices. A login and a database would solve this.
2. The destination data is static, so opening hours and prices may be out of date, and there are no maps or real-time prices.
3. Recommendations follow fixed scoring rules and do not reflect reviews or popularity.

### 5.3 Testing

`npm run build` (29 pages) and `npm run lint` passed without errors. The quiz, filters, saving, comparison, budget calculator, and checklist were tested in Claude Code's built-in browser on PC (1440px) and mobile (375px), and every page of the deployed site opened without a login.

### 5.4 How one answer changes the recommendation

I used ChatGPT to check how a single change in Minji's answers affected the results on the live site. The first test used her seven answers from Section 4 of the PRD. The second kept the first six answers and changed only the last one, from public transport to a car.

| Travel mode | Busan | Tongyeong | Mokpo |
|---|---|---|---|
| Train or bus | 96% | 94% | 93% |
| Car | 96% | 96% | 93% |

Only Tongyeong's score changed among the top three. Its public transport rating earns 3 out of 5 points, while traveling by car earns all 5. Busan and Mokpo already earned 5 points for public transport. Busan stays first in the second test because the code sorts tied destinations by name in Korean.

### 5.5 Budget and saved trip check

For two people staying one night in Busan, the default room, food, and activity costs came to KRW 300,000. Entering a round-trip fare of KRW 50,000 per person brought the total to KRW 400,000, or KRW 200,000 each. After a refresh, the three saved places, the fare, and the checked item on the packing list were still there.
