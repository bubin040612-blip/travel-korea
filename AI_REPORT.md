# AI-Assisted Development Report

- Project: Travel Korea (트레블코리아), a travel recommendation service
- Final deployment URL (Vercel): https://travel-korea-two.vercel.app
- GitHub repository: https://github.com/bubin040612-blip/travel-korea

## 1. AI Tools Used

I used Anthropic's **Claude Code** (the Code tab of the Claude desktop app, with the Claude Opus 5.5 model) for this project. Claude Code does more than answer questions in a chat. It creates and edits files in the project folder on my computer, runs terminal commands, and opens the site in a browser inside the app to check how it works. Because of this, writing code, testing, and preparing the deployment were all done with the same tool.

## 2. Tasks the AI Helped With

The work went through planning, implementation, testing, and deployment and documentation. The tasks given to the AI at each stage were as follows.

| Stage | Tasks given to the AI |
|---|---|
| Planning | Summarizing the assignment requirements and grading criteria, drafting the PRD, writing the introduction, attractions, food, and 2-day itinerary for the 20 destinations |
| Implementation | Writing the Next.js pages and components, the quiz scoring, and the save, compare, budget calculator, and checklist features |
| Photos and design | Finding and selecting freely licensed destination photos, reducing their file size, redesigning every screen |
| Testing | Checking PC and mobile layouts in the browser, testing features, fixing the bugs it found |
| Deployment and documents | Fixing development environment errors, guiding the GitHub and Vercel deployment, drafting the README and this report in Korean and translating them into English, building the submission PDF |

I decided the service topic and name, whether the repository is public, and the direction of the design changes. I also logged in to GitHub and Vercel and created the Vercel project myself. After the first deployment, I used the site myself, found that it had no destination photos and that the design looked awkward, and asked for changes. I also decided to keep my name and student ID out of the public repository and to put the author information only in the submission PDF.

## 3. Representative Prompts

The prompts below are copied exactly as I typed them in Korean, followed by an English translation.

### 3.1 Analyzing the assignment

> (과제 PDF 첨부) 이게 과제인데 만점 받을수있게 해주라 부탁해.
> English: (Assignment PDF attached) This is the assignment. Please help me get full marks.

I gave the AI the assignment PDF and asked it to work out what had to be done according to the grading criteria. The AI summarized the grading items for the PRD (40%), website (45%), and AI report (15%) and the required submissions (PRD PDF, GitHub, Vercel, README), and turned conditions such as "at least three pages", "a meaningful JavaScript interaction", and "the website must match the PRD" into a checklist. The rest of the work followed this checklist.

### 3.2 Changing the topic

> 오늘 뭐먹지는 저번에 한거잖아. 이거보다 훨씬 퀄리티 높게 travel recommendation이나 그런거로 해주라 과제 파일에 쓰여있는거 중에서 가장 좋은거로
> English: We already did "What should I eat today" last time. Make something much higher quality, like a travel recommendation, the best one among the examples in the assignment file.

At first the AI suggested improving a food recommendation site I had made before. Since I had already done that topic, I had it switch to a travel recommendation service, one of the examples in the assignment. Instead of only listing destinations, the AI proposed a flow from a taste quiz to recommendation reasons, comparison, and trip planning, and organized the site into 5 pages: Home, Quiz, Browse, Destination Details (20), and My Trips. The PRD was written first, and the features were then built in the order of the feature list (F1–F14).

### 3.3 Renaming the service

> 사이트 이름 트레블코리아 로 해주라
> English: Name the site 트레블코리아 (Travel Korea).

I had the first name, "어디갈래" ("Where shall we go?"), changed to "트레블코리아". The logo, browser tab title, footer, and PRD title were updated together.

### 3.4 Fixing development environment errors

> 터미널 왜 자꾸 오류나 / PATH에 추가해줘 / 이거 다른사람들도 볼수있게 만드려면 어케해
> English: Why does the terminal keep showing errors? / Add it to PATH. / How do I make this so other people can see it?

The AI explained why commands were not running in the terminal (PATH settings and the PowerShell execution policy), and the PATH was updated. After that, I was guided step by step through the deployment: installing and logging in to the GitHub CLI, creating the GitHub repository, and connecting Vercel.

### 3.5 Adding real photos and improving the design

> 근데 들어가보니까 여행지사진이없던데 실제 사진들 넣어서 웹사이트 더 발전시켜주라..그리고 너무 AI가만든거같아 실제 웹사이트처럼 고급지게 깔끔하게 만들어줘
> English: When I opened the site, there were no destination photos. Please add real photos and improve the website. Also, it looks too much like AI made it. Make it premium and clean like a real website.

After the first deployment, I opened the site and saw color-gradient cards and emoji instead of destination photos, so it did not look like a real service. I therefore asked for real photos and a cleaner design.

The AI searched Wikimedia Commons for 10–18 freely licensed photo candidates per destination, compared them on one screen, and chose one for each place. For Gangneung, Tongyeong, and Yangyang, where unrelated photos came up, it searched again with landmark names such as Gyeongpoho Lake, Dongpirang, and Uisangdae. The chosen photos were resized to 1920px wide and added to the project. To avoid copyright problems, only CC BY-SA, CC0, and KOGL Type 1 photos were used. Following the license terms, each photo shows its author and license, and a separate photo credits page (`/credits`) was added.

The design was simplified to a white background, black text, and one accent color, with Pretendard as the only font and lucide for all icons. A large photo of Donggung Palace and Wolji Pond in Gyeongju was placed at the top of the home page, and the scenery and interest questions in the quiz were changed so that users choose by looking at photos.

## 4. What Was Modified or Improved

The following problems in the AI's first results were found and fixed. I pointed out the missing photos and awkward design after looking at the deployed site; the AI found the other problems while testing in the browser and fixed them.

| Item | Problem in the first result | Fix |
|---|---|---|
| Recommendation score | The score only checked whether a theme was present, so there were many ties. With friends, summer, sea, food, and public transport, Mokpo came first instead of Busan because of how ties were broken. | Each destination's themes are now listed from the best match down, and themes listed earlier earn more points. With the same answers, the ranking became Busan 96%, Tongyeong 94%, Mokpo 93%. |
| Low match rate | For rare combinations (e.g., alone, winter, night view, activity), even the top result was about 55%, with no explanation. | If the top match is below 70%, a message suggests changing the season or the transport. |
| Link to the trip plan | Pressing "Create a trip plan" on a detail page opened the Saved tab of My Trips, so the new plan was not visible. | The link now adds `?trip=<plan id>` to the URL. The page reads this value, opens the Trip Plans tab, and scrolls to that plan. |
| Overall design | Gradient cards and emoji made the site look AI-generated rather than like a real service. | Added 20 real photos and unified the colors, font, and icons. |
| Photo choice | The first Tongyeong photo (a Dongpirang mural) looked like a cartoon on the card and did not fit with the other photos. | Replaced it with a photo of Tongyeong Port. |
| Photo captions | The Yeosu and Chuncheon captions named specific bridges, but the names could not be confirmed from the original photo information. | To avoid unverified information, the captions now describe only what is visible: "night sea and bridge lights" (밤바다와 다리 야경) and "lakeside bridge view" (호반의 다리 풍경). |
| Korean particles | Sentences used the wrong Korean particles, such as "친구과 함께" and "경주은 이런 곳이에요". | Wrote separate reason phrases for each companion type, and made a `josa()` function that checks whether a place name ends in a final consonant to choose the right particle (은/는, 을/를). |
| Mobile layout | A gray scrollbar appeared under the filter row, and only the last character of the home heading wrapped to a second line. | Hid the scrollbar, shortened the heading, and adjusted the font size on mobile. |
| Comparison table | Column widths changed with the length of the text, so the photos had different sizes. | Fixed the column widths so that all photos have the same size. |
| Personal information | Writing my name and student ID in the documents would also publish them in the public GitHub repository. | Removed the author line from the repository documents; it is added only when the submission PDF is built. |

## 5. Bugs, Errors, and Limitations

### 5.1 Errors during development

| Error | Cause | Fix |
|---|---|---|
| The terminal could not find the `claude` and `gh` commands | The install folders were not in PATH, and terminals that were already open did not pick up the changed PATH. | Added the install paths to the user PATH and ran the commands in a new terminal. |
| Error saying `npm.ps1` cannot be loaded | The Windows PowerShell execution policy blocked scripts. | Used `npm.cmd` and `npx.cmd` instead, without changing the security setting. |
| The photo search stopped midway | Too many requests in a short time made the Wikimedia API refuse them with `429 Too Many Requests`. | Added a pause between requests and retried after waiting when a request was refused. Results already received were saved so that the search could continue. |
| Confusion over the deployment URL | `travel-korea.vercel.app` was someone else's site, and `travel-korea-yubin9.vercel.app` required a Vercel login. | Found the real public URL (`travel-korea-two.vercel.app`) in the Vercel dashboard and confirmed that it opens without logging in. |
| The submission PDF was not updated right away | The PDF script finished before the browser (Edge) had finished writing the file. | Changed the script to wait until the new PDF file appears. |

### 5.2 Limitations

1. Saved places and trip plans are stored only in the browser's localStorage, so they cannot be seen on another device and are lost when browser data is cleared. Adding a login and a database would solve this.
2. The destination information is static data prepared for this project, so opening hours and prices may differ from reality, and there are no real-time prices or maps.
3. The default amounts in the budget calculator are only examples, so users need to change them.
4. Recommendations come from fixed scoring rules, so they do not reflect user reviews or popularity.
5. Because the photos had to be chosen from freely licensed images, each destination has only one photo, and it may not show the best season or angle.

## 6. Test Results

The following items were checked after implementation. Browser tests were run in Claude Code's built-in browser.

- `npm run build` generated 29 pages without errors, and `npm run lint` reported no errors.
- In the quiz, choosing friends, summer, sea, see as much as possible, local food, moderate budget, and public transport recommended Busan 96%, Tongyeong 94%, and Mokpo 93%, in that order.
- In Browse, the sea theme filter showed 11 places. Adding winter, public transport, and the Jeju region one at a time reduced the results to 4, 2, and 0. When there were no results, a message was shown.
- In the budget calculator, entering 3 people, 1 night, a hotel, and KRW 50,000 of transport per person gave a total of KRW 780,000 and KRW 260,000 per person, the same as a manual calculation.
- Saved places, the comparison table, trip plans, and the checklist all remained after a refresh.
- The layout did not break on PC (1440px) or mobile (375px), and the browser console showed no errors.
- On the deployed site, every page (including the 20 destination pages and the photo credits page) opened without a login, and an unknown URL led to the 404 page.
