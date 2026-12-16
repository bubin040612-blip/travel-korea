# AI-Assisted Development Report

- Project: Travel Korea (트레블코리아), a travel recommendation service
- Final deployment URL (Vercel): https://travel-korea-two.vercel.app
- GitHub repository: https://github.com/bubin040612-blip/travel-korea

## 1. AI Tools Used

I used Anthropic's **Claude Code** (the Code tab of the Claude desktop app, with the Claude Opus 5.5 model). It edits files in the project folder, runs terminal commands, and opens the site in a built-in browser, so coding, testing, and deployment preparation were all done with one tool.

## 2. Tasks the AI Helped With

| Stage | Tasks given to the AI |
|---|---|
| Planning | Summarizing the assignment and grading criteria, drafting the PRD, writing the content for the 20 destinations |
| Implementation | Next.js pages and components, quiz scoring, saving, comparison, budget calculator, and checklist |
| Photos and design | Finding and selecting freely licensed photos, compressing them, redesigning every screen |
| Testing | Checking layouts and features on PC and mobile in the browser, and fixing the bugs found |
| Deployment and documents | Fixing environment errors, guiding the GitHub and Vercel deployment, drafting the README and this report (in Korean, then translated into English), building the PDF |

I chose the topic and the name, made the repository public, and decided the design direction. I logged in to GitHub and Vercel and created the Vercel project myself. After the first deployment, I used the site, found that it had no photos and looked AI-made, and asked for the redesign.

## 3. Representative Prompts

The prompts are quoted exactly as I typed them in Korean, followed by an English translation.

### 3.1 Changing the topic

> 오늘 뭐먹지는 저번에 한거잖아. 이거보다 훨씬 퀄리티 높게 travel recommendation이나 그런거로 해주라 과제 파일에 쓰여있는거 중에서 가장 좋은거로
> English: We already did "What should I eat today" last time. Make something much higher quality, like a travel recommendation, the best one among the examples in the assignment file.

The AI first suggested improving my earlier food recommendation site, but I had already done that topic, so I had it switch to a travel recommendation service, one of the assignment's examples. It proposed a flow from a taste quiz to reasons, comparison, and planning, wrote the PRD first, and then built the 5 pages in the order of the feature list (F1–F14).

### 3.2 Adding real photos and improving the design

> 근데 들어가보니까 여행지사진이없던데 실제 사진들 넣어서 웹사이트 더 발전시켜주라..그리고 너무 AI가만든거같아 실제 웹사이트처럼 고급지게 깔끔하게 만들어줘
> English: When I opened the site, there were no destination photos. Please add real photos and improve the website. Also, it looks too much like AI made it. Make it premium and clean like a real website.

The first version used color-gradient cards and emoji instead of photos. The AI compared 10–18 freely licensed Wikimedia Commons photos per destination and chose one for each, searching again by landmark name when the results were unrelated. It resized the photos to 1920px and added the author and license to each photo and on a `/credits` page. It also simplified the design to a white background, one accent color, the Pretendard font, and lucide icons, and made the quiz's scenery and interest questions photo-based.

### 3.3 Checking the documents against the assignment

> 너무긴데 14페이지 나와. 과제 안내에 분량제한은 없었나? 그리고 필수내용말고 부가적인거 너무 많진않은지 확인좀
> English: It's too long, it comes out to 14 pages. Was there no length limit in the assignment instructions? Also check whether there is too much extra content beyond what is required.

When the Overleaf version of these documents came out at 14 pages, I asked the AI to compare them with the assignment. It found no page limit, but noted that the assignment asks for a "clear and concise" PRD and a "short" AI report, and listed the sections that were not required (non-functional requirements, out of scope, acceptance criteria, detailed test results) and the parts beyond the minimum (5 prompts where 3 are required, a 10-row change table). After I approved the plan, it removed or condensed those parts while keeping every required item, and the submission PDF went from 12 to 8 pages.

## 4. What Was Modified or Improved

I pointed out the missing photos and the awkward design after using the deployed site; the AI found the other problems while testing in the browser.

| Item | Problem in the first result | Fix |
|---|---|---|
| Recommendation score | The score only checked whether a theme was present, so there were many ties. With friends, summer, sea, food, and public transport, Mokpo ranked first instead of Busan. | Themes are now listed from the best match down, and earlier themes earn more points. The same answers now give Busan 96%, Tongyeong 94%, and Mokpo 93%. |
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
