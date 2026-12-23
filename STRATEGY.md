# SheltrX Instagram strategy

Account: @sheltrx (Instagram Professional), posted through the Windsor.ai connector.
Audience: everyone, Zomato-style. Relate everyday life to where people live: PG, hostel, flat, housing society, gate, guard, neighbours, deliveries, visitors. Brand page, not an information page.
Approval: nothing is posted without Dhiraj's explicit "approve" in the Claude app.

## UPDATE 24 Dec 2026 (locked with Dhiraj). Overrides everything below.
- NICHE: "Ullu mat bano". Promise: "Roz koi na koi tumhe ullu banata hai. Hum pehle bata dete hain." Topics: SCAM (main), TUMHARE HAQ, PHONE KA RAAZ (rare). Goal: people remember the SheltrX name as the one that keeps them from being fooled. The name is in every piece, the product never is.
- Test: does it end with "ab tum ye karo"? If not, it is not a SheltrX topic. "How things work" and historical true stories belong to his other page, Underlens Films. No PG, flat, landlord or roommate content.
- Story and comedy first, the useful fact in the last seconds. Hero: Bunty. Reels numbered "Case #N". Last line: "SheltrX. Ullu mat bano." Footer "sheltrx · ullu mat bano".
- WEEK: Mon reel (scam), Wed reel (haq), Fri reel (scam), Sat one save-worthy post. Each gets a story right after posting. Nothing on Tue, Thu, Sun. Starts Fri 25 Dec 2026.
- APPROVAL: made from 6 AM, sent 9 AM, posted 7 PM only after his OK. No OK by 6 PM = one reminder, no post. No weekly topic list; Claude picks topics.
- FESTIVAL STORIES: approval at 6 PM the day before, posted at 12 AM only after his OK.
  Look (LOCKED, Dhiraj 24 Dec: "perfect"): a premium photorealistic scene of the festival's own icons (Christmas = Santa beside a glowing tree in snow), calm empty sky or space at the top for the wish, one short English wish in Great Vibes script (cream), SheltrX logo + name bottom right (37 px high, 66 px from the bottom), blended into the photo with blend_logo.py so it is readable on a phone but does not look pasted on. Nothing else: no second line, tagline, mascot or scam message. He rejected flat cartoon and plain-background designs.
  How: ONE image with the ElevenLabs MCP tool creative_generate_image (model bytedance-seedream-5-pro, model_parameters {"aspect_ratio":"9:16"}, generations_count 1, about 409 credits, say "no text, no letters, no logo" in the prompt), then in samples/festival-story/: swap scene.jpg and the wish in nologo.html, screenshot nologo.html and mask.html at 1080x1920, and run `python3 blend_logo.py nologo.png mask.png out.jpg`. Never let the image model write the text.
  SHELTRX STAMP (Dhiraj, 24 Dec: it must feel like SheltrX's story, not a downloaded picture). In every festival story: (1) the SheltrX "S" mark is part of the scene as its main light (Christmas: it replaces the star on the tree; New Year: the biggest firework or a lit rooftop sign; choose one natural light per festival, never a deity, idol, flag or sacred symbol), (2) the night is graded to the brand's purple-navy. Both are done by `python3 brand_scene.py scene.jpg scene_brand.jpg CX CY HEIGHT` before the wish and corner logo; look at the mark close up: its cuts must stay clear. Ask the image model for a scene with one clear light in the upper middle that the mark can replace. Other than festival stories, ElevenLabs credits are for voices only.
- VOICE: ElevenLabs Bunty, always, with background music.
- Keep this niche for 3 weeks (9 reels), then judge by the numbers: follows per 1,000 views, shares, saves, by topic.

## UPDATE 23 Dec 2026, night (Dhiraj: "reels banane ke baad approval le lena, main ek baar dekh lunga; jis din upload plan hai us din subah 11 baje notification bhej dena"). Overrides the "no per-post approval" line below.
- Content choices stay with Claude (topic, niche, style, pace). But every reel goes to Dhiraj for approval at 11:00 AM IST on upload days (Mon/Wed/Fri); post at 7 PM only after his OK in the session. No OK by 6 PM = no post, one reminder.

## UPDATE 23 Dec 2026, evening (Dhiraj: "mujhse mt puchna kuch khudse krlo ... mujhe grow krna hai followers ... topic change or everything tum manage karo"). Overrides everything below.
- Claude runs the page fully: topics, niche, styles, pace, scripts. No per-post approval any more: post at 7 PM IST on its own, send Dhiraj the reel + script + caption in the morning so he can still say "skip" or "badlo" before 7 PM, and a push after posting.
- VOICE: ElevenLabs "Bunty" (voice_id FZkK3TvQ0pjyDmT8fzIW, model eleven_v4) through the ElevenLabs MCP connector (Starter plan, commercial licence). Flow: tools/eleven_mcp_voice.py docstring. Needs elevenlabsusercontent.com allowed in network settings to download the audio. NEVER post a reel without voice (Dhiraj, 23 Dec: captions-only reel was wrong, asked to delete it). If the voice can't be made, don't post; push Dhiraj what's blocking. Never Kokoro.
- What the numbers say (16-21 Dec reels): avg watch 5.6-15.5 s on 29-45 s reels, skip 41-64%. The roommate step short held best (41% skip). So: 25-35 s, picture + situation in the very first second, payoff early, steps fast, tag/send ask at the end. Carousels reach only followers.

## UPDATE 23 Dec 2026 (Dhiraj: "free hand diya hu, learn karo, bas views and followers lane hai, content/reels jaisa chahiye banao"). Overrides everything below.
- Goal: views and followers. Claude picks topics, genres, format, style and length itself, and changes them based on the numbers in LEARNINGS.md. Stick-story is no longer locked: it is the current best performer (only format reaching non-followers), so it stays the default while new reel styles are tested.
- Still unchanged: Dhiraj approves every post in the session before it goes out (no answer by 6 PM = no post); no product pitch; no politics/religion/tragedy jokes; facts checked with 2 sources.
- VOICE: Kokoro (hm_omega and the other Kokoro Hindi voices) is DROPPED: Dhiraj finds it forced/robotic. New voice = ElevenLabs on a PAID plan (commercial licence; the free plan cannot be used for this page). Script: tools/eleven_voice.py (same outputs as hindi_voice.py). Needs ELEVENLABS_API_KEY (+ ELEVENLABS_VOICE_ID or script.json "eleven_voice") in the cloud environment and api.elevenlabs.io allowed in network settings. Until that works: captions-only reels (estimate.py) with the music bed, and say so in the approval message.

## CURRENT PLAN (16 Dec 2026, Dhiraj gave Claude a free hand). This section overrides everything below it.

Dhiraj was not enjoying the news-page format. Claude now runs @sheltrx as the page's own social media team: it decides the genres, topics, formats and the weekly mix, posts, measures, and learns what works. Dhiraj only approves each day's post.

### Positioning
- Bio (written by Dhiraj): "Your unofficial guide to adulting · DM us your worst landlord story · Also solving the PG mess, but shhh".
- Page = "ghar se door rehne walon ka dost": for 18-30 year olds living away from home (PG, hostel, flat, first job). Voice of a big brother/sister who has lived in PGs and flats for years: warm, sharp, practical, a bit witty. Hinglish.
- Start with Pune (pilot city), then all of India.
- No news-page format by default. Big news only when it directly changes renters' or young earners' lives, and then through a genre below.
- SheltrX product is still not pitched. Footer: "sheltrx · adulting ka unofficial guide". A reveal ("Ye page kaun chalata hai?") only when Dhiraj says so (target around 1,000 followers), later tied to app features (Pass On, rewards, EatClub giveaways).

### Genres being tested (17-30 Dec), each about twice
1. PG KA SACH: expectation vs reality of PG/flat life, specific not generic (reel)
2. EK GALTI, EK SABAK: adulting mistakes and checklists (deposit, agreement, first salary, moving) (carousel or reel, save-worthy). Sample: samples/reel-ek-galti/
3. KAUNSA WALA HO TUM: roommate/PG-people types, tag-a-friend (carousel)
4. SHEHAR KI KEEMAT: Pune vs Bangalore vs Delhi etc: PG rent, thali, auto, with real verified numbers (carousel)
5. GHAR KI YAAD: emotional, mom's food, late-night calls, festivals away from home (reel or single image)
6. KYA AAP JAANTE HO: tenant rights and useful facts, verified with 2 sources (reel)
7. LANDLORD KI KAHANIYAN: from DMs (only if the sender clearly wants it shared; always anonymised) or publicly reported cases (carousel)
After the test, keep the top 3 genres by score, plus 1 new genre being tested each week. Rotate so the same genre never runs two days in a row.

### Rules
- Never a generic meme or a line that could be posted any week without a specific insight; every post gives the reader something (a check, a fact, a feeling they recognise precisely, or a number).
- Politics: never sides, never elections/parties/religion. No jokes on tragedies. Every fact and number verified with 2 reliable sources; sources go in the caption or last slide.
- Carousels 4-6 slides. Reels 15-30 s, 4-7 scenes, made with tools/make_reel.py (no sources slide; sources in caption). Hook in the first scene: specific and surprising.
- Captions: hook line under 125 characters, 1-3 short lines, one easy question, 3-5 specific hashtags incl. one Pune/city tag where it fits, no links.

### Schedule (IST)
| What | When |
| --- | --- |
| Approval request (1 main option + 1 backup) | Every day, by 10:00 AM |
| Feed post (reel or carousel) | Every day at 7:00 PM, only if Dhiraj approved; otherwise nothing |
| Story | Right after every post: the post's first slide/scene via tools/story_from_slide.py (for reels use cover.jpg) |
| Comment replies | Every day at 9:00 PM, in the page voice; hide spam/abuse; never argue |
| Weekly learning report | Every Monday with the approval message |
| Festival stories | Claude picks the occasions itself each month and posts the story at 12:00 AM without approval; Dhiraj gets a notification after |
Dhiraj gets a push notification after every post and story.

### Learning loop
- Score per post (from Windsor media insights after 48 h): follows x5 + shares x3 + saves x2 + comments x2 + non-follower reach / 10.
- Log every post in LEARNINGS.md (date, genre, format, topic, hook, reach, non-follower reach, saves, shares, follows, score) and write 1-2 lessons each week.


### LOCKED FORMAT: STICK STORY SHORTS (17 Dec 2026, Dhiraj: "isi tarah ka shorts chahiye, final hai, lock karo")
- All reels/shorts for @sheltrx use the faceless-shorts skill, style **stick-story** (ink-black stick people with acting eyes,
  flat rooms day/night, gold numbered step cards, red cross / green check, cinema bars only on the scary beat,
  one picture per clause = cut every 1.5-3 s, 2-4 word captions on a dark bar with ONE gold word, built-in music bed + soft pops/whooshes).
- Reference short: shorts/deposit-room/ (script.json + shots.js). Start new ones from the skill's stick-story example
  (new_video.sh stick-story <name>), copy the SheltrX bits from the reference: Hinglish narration, PG/hostel/flat situations,
  end shot with the "sheltrx" pill + "adulting ka unofficial guide" pill.
- Length 30-45 s, ~95-110 words, Hinglish written like a friend talking. Topics: PG/hostel/flat life, room hunting, deposits,
  roommates, landlord situations, money and adulting tips. No product pitch. Facts checked; no legal claims without sources.
- VOICE (LOCKED 17 Dec 2026): Kokoro AI voice **hm_omega** (male Hindi), free, in the cloud. Every line in script.json gets a "speak" field in Devanagari; run ~/.faceless-shorts/venv/bin/python tools/hindi_voice.py <project> (needs the faceless-shorts setup.sh once per machine). Fallback: Dhiraj records the script on his phone (or exports from VoiceStudio), one take, ~0.5 s pause between lines.
  python3 tools/align_recording.py <project> <recording> splits it by pauses and re-times the video (no Whisper needed).
  No recording yet -> captions-only (estimate.py --wps 3.0), still post-ready.
- Always QA with the contact sheet before rendering (see skill section 4).

### Animated reels (17 Dec 2026, Dhiraj: text-slide reels don't work, make animated shorts like trending pages)
- tools/make_reel.py now renders ANIMATED shorts by default via tools/make_short.py (Shelu bounces/blinks/waves stick, words pop in, numbers spin, confetti, progress bar). Output still reel.mp4 + cover.jpg. Prefer reels over carousels for most days now.
- Keep scenes short (1 idea, max ~14 words each), 6-8 scenes, 25-35 s. Set per-slide "mood" for Shelu to match the beat.
- Free path only (no paid credits). Voice will come from VoiceStudio on Dhiraj's PC (his cloned voice, commercial-licence engine) once set up.

### Reel audio (17 Dec 2026)
- Every reel gets ORIGINAL background music from tools/make_music.py (no copyright). Set "music" in spec.json: lofi (default), upbeat, warm (GHAR KI YAAD), curious (KYA AAP JAANTE HO); "seed" changes the tune.
- Voiceover: if a voice/ folder next to spec.json has scene_01.mp3, scene_02.mp3 ... each scene lasts as long as its line and the music ducks under the voice. Voice files come from a TTS tool once Dhiraj connects one (ElevenLabs connector or Sarvam API); until then reels are music-only.
- Voice script rules: Hinglish, one short line per scene (max ~12 words), spoken like a friend, not a newsreader.

## HISTORY: LOCKED PLAN (27 Nov 2026, confirmed by Dhiraj). This section overrides everything below it.

### Positioning
- Page promise: "Har khabar ka ghar ka pata" (shown on every slide). Motive: "ye page smart hai".
- Every post takes a big news story and shows, as a chain, how it reaches the reader's home: kitchen, rent, electricity, EMI, salary, PG food. The reader leaves understanding the story and able to explain it.
- Topic mix: about 70% close to home (rent, food prices, electricity and water, safety, moving cities for work, PG/hostel/housing rules, budget/GST effects); about 30% big world stories (war, oil, tech), always ending at the home.
- Bio from day 1: "Har khabar ka ghar ka pata · by SheltrX". Product never pitched. A reveal post ("Ye page kaun chalata hai?") around month 3, only when Dhiraj says so.

### Guardrails
- Politics only as EFFECT (budget, GST, rent laws, tariffs). No posts about elections, politicians, parties or religion.
- No jokes about tragedies, deaths, disasters, attacks.
- Zero wrong facts: every number from 2 reliable sources; last slide lists sources; Dhiraj sees source links with each approval. If a mistake is found, post a correction openly.
- No generic memes or one-line jokes. Humour only when it comes naturally inside a smart post.

### Formats (Mon, Wed, Fri, Sun)
| Day | Format | What |
| --- | --- | --- |
| Mon | GHAR TAK | 4-5 slides MAX (Dhiraj, 27 Nov: 8 was too many): cover hook, what happened, 2-3 verified numbers, the chain to the home, "Yaad rakhna" takeaway, sources |
| Wed | SACH YA JHOOTH | a viral claim of the week checked: claim, verdict stamp (SACH / JHOOTH / AADHA SACH), what is actually true, sources |
| Fri | GHAR TAK | second one of the week, also 4-5 slides |
Pick stories people will actually care about (surprising, personal, close to the home). Dry policy stories (e.g. tariff proposals) were rejected as boring.
| Sun | EK NUMBER | 2-3 slides: one striking number of the week, what it means for the home, source |
Each carousel is written so it can later become a reel (same slides + voiceover).

### Look (LOCKED)
- Editorial carousel, 1080x1350, built ONLY with tools/make_carousel.py (see its docstring for the spec). Paper #F6F4EE slides, navy #18293D cover and takeaway, purple #6856E6 emphasis, Poppins headlines, Inter body, series tag + slide number + rule at top, "sheltrx · har khabar ka ghar ka pata" at bottom.
- Mascot Shelu is SMALL and only a signature: wearing round glasses and holding a teacher's pointer stick (tools/shel.py teacher_svg). Only on the cover and the takeaway slide. Never the hero of the post, never a joke character.
- Reference sample: samples/ghar-tak-hormuz/.
- tools/make_post.py and the old 2D joke posts are retired.

### Schedule (IST)
| What | When | Approval |
| --- | --- | --- |
| Feed carousel | Mon, Wed, Fri, Sun at 7:00 PM | Options sent by 12:00 noon the same day; Dhiraj must approve |
| Post story | Right after every feed post goes live (7 PM) | Covered by the post approval; the story is ONLY the post's first slide, made with tools/story_from_slide.py (slide shrunk and centred on 1080x1920 so nothing is cropped), saved as story.jpg |
| Festival stories | Only on approved special occasions, live at 12:00 AM (midnight) | List approved at the start of the month; each story design sent for approval at 12:00 noon the day before |
| Monthly occasions list | 1st of every month | Dhiraj approves which days |
Nothing is published without Dhiraj's explicit approval; if not approved by 7 PM (posts) or by midnight (stories), nothing goes out.

## HISTORY: DIRECTION RESET (20 Nov 2026, decided by Dhiraj)

The 2D flat character posts were judged childish and dated. Posting is PAUSED (the "Shelu post approval" scheduled task is disabled) until the new direction is final.

- Motive: "Ye page smart hai". The page explains what the news actually means for an ordinary person, sharp and direct, like a clever friend. Insight first; humour only if it comes naturally.
- Look: a modern 3D / clay version of the character. This cannot be rendered with tools/shel.py; it needs an AI image tool or a designer. tools/shel.py and tools/make_post.py are the OLD look and must not be used for new posts.
- Everything below this section (character as a 2D drawing, one-line jokes) is superseded where it conflicts.

## Content: the character (LOCKED, old 2D version)

Every post stars **Shelu**, the purple character drawn by `tools/shel.py`. Do not redesign him; reference sheet: `brand/shel_character_sheet.jpg`.

- He is 24, an office guy with a daily 9-to-5 and everyday problems.
- Each post: something happening in the world (trend, big news, geopolitics, viral story, a wild fact) shown through how it hits HIS ordinary life.
- The SheltrX product is never shown or pitched. Only the small "sheltrx" name on each post. The page should make people curious about what SheltrX is.
- Language: Hinglish.

### What Shelu reacts to
Anything that touches everyday India: cricket and other sport, festivals and pooja, office life, mehngai and money, politics and geopolitics (effect on his life only), tech outages, viral stories, wild facts. Posts and stories are rendered with `tools/make_post.py`.

### Hard rule: no generic memes
Every post must hang on a REAL event from the last 1-3 days (news, outage, match, launch, festival, viral story). A line that could be posted any week ("Monday blues", "Sunday scaries") is rejected. Research must cover world news too (tech outages, aviation, markets, geopolitics), India news, sport, and what is trending on X; pick the biggest story people are already talking about and show its effect on Shelu's life. Verify with 2 sources; drop viral claims that turn out false.

### Research checklist (do this BEFORE designing any post)
Search first, design second. Every run checks all of these for the last 1-3 days and lists what it found:
1. India: top national news, anything everyone is talking about.
2. World: big global stories that reach India (tech outages, flights, wars' effect on prices, markets, big launches).
3. Cricket and other sport: yesterday's result, today's match, upcoming big game, squad news.
4. Money: petrol, prices, rupee, salaries, layoffs, tax.
5. Viral: what is trending on X and Instagram in India, viral videos and stories.
6. Calendar: festivals, exams, results, long weekends.
Pick by importance and how many people already know the story, not by how easy the joke is.

### Who Shelu is
- Name on his office ID: Shailesh. Everyone calls him Shelu (boss says "Shailesh", mummy says "Shelu").
- 24, first job, 9-to-5 in an office, lives away from home in a city, salary gone by the 20th.
- Personality: hopeful every Monday, defeated by Wednesday; overthinks at 2 AM; never mean, never preachy; the joke is always on him, never on a group of people.
- His world (people are heard or implied, never drawn in detail): Boss, Mummy (on phone), flatmate, landlord, the office chai.
- Voice: short spoken Hinglish, one line per post where possible. He reacts; he does not explain the news.
- Signature: every post carries the small lowercase "sheltrx" wordmark. Colours: purple #6856E6, navy #18293D, off-white #F4F2FF.
- Never: product pitch, taking political or religious sides, jokes on tragedies, punching down.

Guardrails (confirmed by Dhiraj):
- No taking sides on parties, politicians or religion; only the effect of news on his life.
- No jokes about tragedies, deaths or disasters.
- Every news item and fact is verified against a source before posting; the source link goes to Dhiraj with the approval request.
- On trend days, the 4 PM run offers 2-3 options; Dhiraj picks one.

## Schedule (all times IST)

| What | When | Approval request sent |
| --- | --- | --- |
| Feed post (carousel or single image, no reels for now) | Mon, Wed, Fri, Sun at 7:00 PM | Same day, by 12:00 noon |
| Story of that post (9:16 cover + "Naya post feed par") | Right after the post goes live | Together with the post |
| Festival / special-day story from SheltrX | 7:00 AM on the day | 12:00 AM (midnight) the night before |
| Monthly list of festivals and special days | Start of every month | Dhiraj approves the list |

## Rules

- If a post is not approved by 7:00 PM, it is not posted that day.
- 4 posts a week. Reels later, when a social media person joins.
- Story via the API cannot share the feed post or carry link/mention stickers; it is an image only.
- Images: JPEG, 1080x1350 for posts, 1080x1920 for stories, hosted in this repo under `posts/YYYY-MM-DD/`.
- Slides are built with `tools/make_slides.py`.
