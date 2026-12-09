/* =========================================================================
   웨일즈 목장 — 매주 바꾸는 파일은 이것 하나뿐입니다.
   - 텍스트는 ` (백틱) 사이에 그대로 붙여넣으면 됩니다.
   - 빈 줄 = 문단 나눔.   "- " 로 시작 = 글머리표.   **굵게**
   ========================================================================= */
window.MOKJANG = {
  // 사이트 내용은 구글 시트 세 개에서 고쳐요. 시트를 못 읽거나 칸이 비어 있으면 아래 내용이 보여요.
  //   칼럼 번역: https://docs.google.com/spreadsheets/d/1jOIYT0sSxpRwFHrdu5jGGWZQ_OA3mr5NIdcDYhoLWl8/edit
  //   찬양:      https://docs.google.com/spreadsheets/d/1WjElDgLVB0pjyTJYW4avKj69Kj2tuxU9P7DHqojX5dY/edit
  //   목자용:    https://docs.google.com/spreadsheets/d/1NRfxkgr7r-qTY9JmCsVMd7cRt4g_5sMOV8aZ9lgM1_w/edit
  sheets: { main: "1NRfxkgr7r-qTY9JmCsVMd7cRt4g_5sMOV8aZ9lgM1_w", column: "1jOIYT0sSxpRwFHrdu5jGGWZQ_OA3mr5NIdcDYhoLWl8", songs: "1WjElDgLVB0pjyTJYW4avKj69Kj2tuxU9P7DHqojX5dY" },
  name: "웨일즈 목장",
  nameEn: "Wales",                            // 첫 화면의 큰 영어 이름
  church: "오예교회",
  churchEn: "Only Jesus Presbyterian Church",
  week: "2026-12-06", // 이번 목장 날짜 (YYYY-MM-DD)

  /* 1. 목장 약속문 ------------------------------------------------------- */
  // 한국어와 영어의 문단 수(빈 줄로 나눔)가 같으면 "둘다"에서 항목끼리 짝지어 보입니다.
  // ko 는 약속문 이미지를 보고 옮겨 적은 것 — 원문과 한 번 대조해 주세요.
  pledge: {
    title: { ko: "함께 하고 싶은 오예’S 목장모임 약속문", en: "Only Jesus Presbyterian Church’s Mokjang Covenant" },
    subtitle: { ko: "오예’s 교회문화 세우기", en: "Building a Healthy Church Culture Together" },
    ko: `1. **함께하는 신앙 공동체, 가족 같은 사랑:** 우리는 신앙을 함께 살아내고 사랑을 나눌 수 있음에 감사하며, 예수 안에서 한 가족의 마음으로 서로를 섬기고 돌봅니다.

2. **존중과 사랑의 대화:** 우리는 존댓말을 사용해 존중을 표현합니다. 예수를 믿음으로 구원받아 하나님의 자녀가 된 우리는 서로를 ‘형제님’과 ‘자매님’으로 부르고, 예수 안에서 함께 하고 싶은 그 사람(들)에게는 ‘OO님’으로 호칭합니다.

3. **함께 세우는 모임:** 우리는 목장 모임이 즐겁게 진행되도록 각자의 은사와 마음을 기쁘게 나누며 역할을 감당합니다. #환영소개 #교회소식 #찬양 #말씀교사 #칼럼낭독 #선교지소식 #설거지 #간식 #라이드 #기타등등

4. **기도와 인사:** 우리는 모임 장소에 오면, 모임을 위한 감사와 축복의 기도로 먼저 하나님께 시선을 모으고, 사람들과 인사합니다.

5. **나의 이야기로 나누는 진솔함:** 우리는 타인에 대한 이야기보다, 내가 경험한 일과 나의 감정, 느낌, 생각, 깨달음, 통찰의 감사를 나눕니다.

6. **경청이 만드는 깊은 연결:** 우리는 서로의 삶을 들을 때, 조용히 경청하며 진심으로 반응합니다. #눈맞춤 #집중 #공감 #핸드폰휴식 #조용히경청 #경청후발언(위로/격려/인정/칭찬/지지의 말)

7. **지혜로운 말과 행동:** 우리는 다른 사람의 이야기에 대해 내 생각으로 판단하며 섣불리 조언/충고하는 것을 조심합니다. 필요한 경우, 모든 판단과 조언/충고는 지혜와 지식, 생명을 주는 말씀인 “성경”을 기준으로 사랑 안에서 전합니다. 또한 우리는 목장모임의 은혜로운 분위기를 위해, 건강한 웃음을 주는 농담은 환영하지만, 타인을 깎아내리거나 마음을 상하게 하는 지나친 말, 음주와 불건전한 오락은 자제합니다.

8. **신뢰를 세우는 비밀 지킴:** 우리는 목장모임 중에 알게 된 타인의 개인적 이야기나 어려움을 본인의 허락 없이는 외부에 공유하지 않습니다.

9. **기도로 든든히 세워가는 공동체:** 우리는 목장모임에서 나눈 기도제목으로 서로를 위해 일주일에 한 번 이상 기도합니다. (10PM Ready Prayer One 기도 모임 참석)

10. **서로를 지키는 건강한 만남의 선택:** 우리는 목장 밖 모임에서도, 서로의 믿음이 자라고 세워지는 건강한 만남을 선택하며, 술자리, 불건전한 오락, 덕이 되지 않는 유흥과 금전 거래는 삼갑니다.

11. **소통과 배려로 만드는 모임:** 우리는 참석이 어렵거나 늦을 때 미리 목자에게 알리고, 이어서 목장 단톡방에도 알려 서로에게 소통합니다.

12. **영혼구원의 기쁨:** 우리는 “예수 안에서 함께 하고 싶은 그 사람”이 구원자요 삶의 주인이 되시는 예수님을 인격적으로 만나기를 위해 기도하며 예수님의 사랑으로 섬깁니다.`,
    en: `1. **A Family-like Community of Faith and Love:** We are grateful that we can live out our faith and love together, and in Jesus we serve and care for one another with the heart of one family.

2. **Conversations of Respect and Love:** We express respect by using honorific speech. Having been saved through faith in Jesus and become children of God, we call one another “brother” and “sister,” and we address the person(s) we want to be with in Jesus as “OO-nim” (Mr./Ms. OO).

3. **A Gathering We Build Together:** So that our Mokjang gatherings go joyfully, we gladly share our gifts, offer our hearts, and take on roles. #Welcoming #ChurchAnnouncements #Praise #BibleTeacher #ColumnReading #MissionNews #Dishes #Snacks #Rides #Etc.

4. **Prayer and Greetings:** When we arrive, we first turn to God in prayer, giving thanks and asking His blessing on our time together, and then we greet one another.

5. **Sharing from My Own Story:** We speak about our own lives, not about other people. We share what I have experienced, and the feelings, thoughts, realizations, and gratitude that came with it.

6. **Deep Connection Through Attentive Listening:** When we hear one another’s lives, we listen quietly and respond sincerely. #EyeContact #ActiveListening #Empathy #PhonesDown #NoInterruption #LovingResponses (words of comfort / encouragement / affirmation / praise / support)

7. **Wise Words and Actions:** We are careful not to judge other people’s stories by our own opinions or rush to give advice or admonition. When it’s needed, we offer it in love, grounded in the Bible, the Word that gives wisdom, knowledge, and life. To keep our Mokjang a gracious place, we welcome humor that brings healthy laughter, but we steer clear of jokes that put others down or hurt feelings, as well as drinking and unwholesome entertainment.

8. **What’s Shared Here, Stays Here:** We don’t share anyone’s personal stories or struggles from Mokjang with people outside the group without their permission.

9. **A Community Strengthened by Prayer:** We pray for one another at least once a week using the prayer requests shared in our Mokjang. (Join the 10PM Ready Prayer One prayer meeting.)

10. **Choosing Healthy Meetings That Protect One Another:** Outside of Mokjang, too, we choose gatherings where our faith can grow and be built up together. We avoid drinking gatherings, unwholesome entertainment, and indulgent pastimes or financial dealings that don’t build one another up.

11. **Communication and Consideration:** When it is difficult to attend or know that you will be late, please let the Mokjang Leader know in advance, and then also let the others know through the Mokjang chat room.

12. **The Joy of Salvation:** We pray and serve with the love of Jesus so that “the person we want to be with in Jesus” may personally meet Jesus and accept Him as Lord and Savior.`,
  },

  /* 1-2. 이번주 칼럼 (주보의 목회자 칼럼) ---------------------------------- */
  // 한국어와 영어의 문단 수(빈 줄로 나눔)가 같으면 "둘다"에서 문단끼리 짝지어 보여줍니다.
  column: {
    title: { ko: "목회자 칼럼", en: "Pastor's Column" },
    author: "",
    note: "English: draft translation, not yet reviewed.",
    ko: `12월이 되었습니다. 이맘때가 되면 하게 되는 상투적인 표현이 있지요. "새해를 맞이한 게 엊그제 같은데…" 그래서 구글에 이 문구를 넣어 검색해 보았습니다. 그랬더니 다음과 같이 결과가 나오더군요. AI가 해주는 말입니다.

"정말 시간이 눈 깜짝할 사이에 지나가는 것 같죠! 2026년 새해를 맞이한 게 엊그제 같은데, 벌써 12월 초가 되었습니다. 올 한 해가 빠르게 느껴지신 만큼 바쁘고 알찬 시간들을 보내셨을 것 같아요. 남은 12월 동안 올 한 해를 차분히 돌아보며 따뜻하게 마무리하시길 바랍니다. 올 한 해를 마무리하면서 특별히 계획하고 계신 일이나 정리하고 싶은 목표가 있으신가요? 말씀해 주시면 함께 계획을 세우거나 아이디어를 드릴 수 있습니다."

지난 한 해를 되돌아보면 어떤 일들이 기억 속에 자리잡고 있을까요? AI가 말한대로 알찬 시간들을 보냈다면 감사할 수 있을 겁니다. 그렇지만 뭔가 잘 되지 않았어도 주님과 함께 했던 시간이기에 우리는 그 또한 감사할 수 있는 사람들입니다. 후회할 일이 있다면 오로지 우리 세 분 하나님과 우리 옆에 있는 형제 자매들과 더 사랑하지 못했던 것 뿐이라고 생각합니다. AI가 함께 계획을 세우거나 아이디어를 주겠다고 합니다. AI의 제안을 받아들이지는 않았지만 정말이지 새로운 세상입니다. 날마다 새로운 세상이라도 우리 삶은 계획한 대로 될 수도 있고 아닐 수도 있습니다. 요즘 우리가 읽고 있는 잠언은 우리에게 말합니다. 일을 이루시는 분은 하나님이시라고 합니다. 2026년을 주님과 함께 잘 마무리하시기를 그리고 주님과 함께 새로운 날을 맞이하시기를!`,
    en: `December is here. There is a line we always say around this time: "It feels like only yesterday that the new year began…" So I typed that phrase into Google, and this is what came back. These are the AI's words.

"Time really does fly by in the blink of an eye! It feels like only yesterday that 2026 began, and it is already early December. If the year felt fast, you must have spent it busy and full. I hope you can look back calmly over the rest of December and close the year warmly. Is there anything you are planning, or a goal you want to wrap up, as the year ends? Tell me, and I can help you make a plan or offer some ideas."

When you look back over this past year, what stays in your memory? If, as the AI said, the time was full, we can give thanks. But even where things did not go well, it was time spent with the Lord, so we are people who can give thanks for that too. If there is anything to regret, I think it is only that we did not love our triune God, and the brothers and sisters beside us, more. The AI offers to make plans with me and give me ideas. I did not take it up on the offer, but it truly is a new world. Even in a world that is new every day, our lives may go as planned, or they may not. Proverbs, which we are reading these days, tells us that the one who brings things to pass is God. May you finish 2026 well with the Lord, and greet the new days with the Lord!`,
  },

  /* 2. 이번주 찬양 ------------------------------------------------------- */
  // chart: Ultimate Guitar 에서 복사한 걸 그대로 붙여넣어도 됩니다.
  //   - 코드 줄 / 가사 줄 (위아래) 형식 OK
  //   - [G]가사 처럼 대괄호 인라인 형식도 OK
  //   - [Verse 1] [Chorus] 같은 줄은 섹션 제목
  // order: (선택) 진행 순서. 있으면 반복되는 섹션은 한 번만 보여주고 순서를 위에 칩으로 표시
  //   약어: I=Intro V1=Verse 1 PC=Pre-Chorus C=Chorus B=Bridge T=Tag O=Outro Inst=Instrumental
  songs: [
    {
      title: "Nothing Else",
      artist: "Cody Carnes",
      key: "C",
      bpm: 68,
      ref: "https://www.worshiptogether.com/songs/nothing-else-cody-carnes/",
      order: "",
      chart: ``,
    },
  ],

  /* 3. 이번주 성경 본문 --------------------------------------------------- */
  // ref 만 적으면 영어 이름과 성경 앱 링크는 자동으로 만들어집니다. (예: "누가복음 5:33-39")
  // 새번역 / NIV / MSG: 성경 앱(YouVersion)에서 복사해서 백틱 사이에 그대로 붙여넣기.
  //   - 한 줄에 한 절(맨 앞에 절 번호)이 제일 좋지만, 통째로 붙여넣어도 절 번호로 나눠줍니다.
  //   - 비워두면 그 번역은 "OO으로 보기" 링크 버튼으로 나옵니다.
  scripture: {
    ref: "누가복음 5:33-39",
    // bible.com에서 복사 (2026-12-08). 한 줄에 한 절, 앞에 절 번호. Message처럼 여러 절이 묶이면 "34-35 본문".
    새번역: `33 사람들이 예수께 말하였다. “요한의 제자들은 자주 금식하며 기도하고, 바리새파 사람의 제자들도 그렇게 하는데, 당신의 제자들은 먹고 마시는군요.”
34 예수께서 그들에게 말씀하셨다. “너희는 혼인 잔치의 손님들을, 신랑이 그들과 함께 있는 동안에 금식하게 할 수 있겠느냐?
35 그러나 신랑을 빼앗길 날이 올 터인데, 그 날에는 그들이 금식할 것이다.”
36 예수께서는 그들에게 또 비유를 말씀하셨다. “새 옷에서 한 조각을 떼어내서, 낡은 옷에다가 대고 깁는 사람은 없다. 그렇게 하면, 그 새 옷은 찢어져서 못 쓰게 되고, 또 새 옷에서 떼어낸 조각은 낡은 옷에 어울리지도 않을 것이다.
37 새 포도주를 낡은 가죽 부대에다가 넣는 사람은 없다. 그렇게 하면, 새 포도주가 그 가죽 부대를 터뜨릴 것이며, 그래서 포도주는 쏟아지고 가죽 부대는 못 쓰게 될 것이다.
38 새 포도주는 새 부대에 넣어야 한다.
39 묵은 포도주를 마시고 나서, 새 포도주를 원하는 사람은 없다. 묵은 포도주를 마신 사람은 묵은 것이 좋다고 한다.”`,
    NIV: `33 They said to him, “John’s disciples often fast and pray, and so do the disciples of the Pharisees, but yours go on eating and drinking.”
34 Jesus answered, “Can you make the friends of the bridegroom fast while he is with them?
35 But the time will come when the bridegroom will be taken from them; in those days they will fast.”
36 He told them this parable: “No one tears a piece out of a new garment to patch an old one. Otherwise, they will have torn the new garment, and the patch from the new will not match the old.
37 And no one pours new wine into old wineskins. Otherwise, the new wine will burst the skins; the wine will run out and the wineskins will be ruined.
38 No, new wine must be poured into new wineskins.
39 And no one after drinking old wine wants the new, for they say, ‘The old is better.’ ”`,
    MSG: `33 They asked him, “John’s disciples are well-known for keeping fasts and saying prayers. Also the Pharisees. But you seem to spend most of your time at parties. Why?”
34-35 Jesus said, “When you’re celebrating a wedding, you don’t skimp on the cake and wine. You feast. Later you may need to exercise moderation, but this isn’t the time. As long as the bride and groom are with you, you have a good time. When the groom is gone, the fasting can begin. No one throws cold water on a friendly bonfire. This is Kingdom Come!
36-39 “No one cuts up a fine silk scarf to patch old work clothes; you want fabrics that match. And you don’t put wine in old, cracked bottles; you get strong, clean bottles for your fresh vintage wine. And no one who has ever tasted fine aged wine prefers unaged wine.”`,
  },

  /* 4. 이번주 설교 요약 --------------------------------------------------- */
  // 제목과 목차는 주보에서. "## 요약" 아래에 요약을 적어주세요 (한국어/영어 문단 수를 맞추면 짝지어 보입니다).
  sermon: {
    title: { ko: "새 포도주와 새 가죽부대", en: "New Wine and New Wineskins" },
    // 사이트 전체 색은 이번 주 설교를 따라가요. 매주 설교에 어울리는 색 세 가지로 바꾸세요.
    //   main: 첫 화면 위쪽과 큰 띠 색 (글씨는 흰 종이색)
    //   second: 번갈아 나오는 띠 색 (글씨는 dark 색) — 밝은 편이 좋아요
    //   dark: 글씨, 양, 아래쪽 바 색 — 아주 어두운 색
    colors: { main: "#5c1530", second: "#b08050", dark: "#2a1712" },   // 포도주 · 가죽부대 · 짙은 포도 껍질
    preacher: "",
    ko: `## 목차
- 첫 번째 기적과 첫 번째 비유: 새로움
- 금식 논쟁
- 신랑: Paradigm Shifting Person
- 포도주와 가죽부대
- 목적과 수단
- 언제나 새로운 포도주와 새 부대

## 요약
(아직 올라오지 않았어요)`,
    en: `## Outline
- The first miracle and the first parable: newness
- The fasting debate
- The Bridegroom: a paradigm-shifting person
- Wine and wineskins
- Ends and means
- Always new wine, always new wineskins

## Summary
(Not added yet)`,
  },

  /* 5. 선교 소식 (한 달에 한 번) ------------------------------------------ */
  mission: {
    month: "2026-11",        // 이 달이 지나면 홈 화면에서 "지난 소식"으로 표시
    field: { ko: "영국 · 허향순 선교사", en: "United Kingdom · Missionary Heo Hyang-soon" },
    pdf: "missions/2026-11.pdf",   // missions 폴더에 PDF 넣고 경로 적기
    // 한국어: 선교사님 편지(PDF) 그대로. 영어: 초벌 번역, 아직 검토 전. 성경 구절 영어는 NIV.
    note: "English: draft translation, not yet reviewed.",
    ko: `내 양은 내 음성을 들으며 나는 그들을 알며 그들은 나를 따르느니라 (요한복음 10:27)

동역자님께, 주님 안에서 문안드립니다. 쌀쌀한 겨울 날씨에도 평안하신지요? 오늘도 주님을 기쁘게 따라가시는 모든 동역자님 되시기를 기도드립니다.

추운 날씨에도 복음은 언제나 영혼들의 마음을 뜨겁게 만지시고 주님의 사랑을 나타내심으로 인하여 감사를 드립니다. 방문 비자로 영국 잉글랜드에서 있었던 여름 사역을 위해 들어왔던 일정이 다 바뀌어지고 제가 계획하지도 않았고 생각지도 아니한 일들로 이끄셔서 이번 영국 방문 때는 웨일즈, 잉글랜드, 스코틀랜드, 남수단과 케냐, 새로운 한 지역-영국 펍 크리스챤 모임까지 다녀올 수 있었습니다. 이 모든 걸음은 저의 뜻과 다른 하나님의 인도하심이었습니다.

## 주님 앞에 나의 모든 자아를 굴복시킵니다

이러한 걸음 가운데서 실질적으로 부딪히게 되고 보게 되는 일들 가운데서 제 자신이 넘어지고 다시 일어나는 일들도 있었습니다. “나를 믿으라”, 때로는 세차게 다가오는 풍랑처럼 흔들리며 두려워하는 저에게 또다시 믿음으로 주님의 사랑 안에 거하게 하시는 손길이 있었습니다. 작은 믿음으로 흔들리는 저 자신을 주님 앞에서 다시금 주님의 임재 안에 거하는 산 제물이 되게 하시며 오직 주님의 기름부으심을 신뢰하며 저 깊은 바다로 저를 던지게 하셨습니다.

그러나 이 모든 일에 우리를 사랑하시는 이로 말미암아 우리가 넉넉히 이기느니라 (로마서 8:37)

## 웨일즈에서의 뜻밖의 만남과 기도

웨일즈는 하나님께서 3년 전, ‘영적인 실로의 대로를 다시 열라, 다시 세우라’는 감동으로 보내신 곳입니다. 그 땅에서 매주 화요일 저녁마다 제가 머물고 있는 웨일즈 여성의 집에서 영국인, 웨일즈인 선생님, 인도인, 베네수엘라 이민자와 함께 영국을 위해 기도하는 시간을 가졌습니다.

또한, 우리가 잘 알고 있는 중보기도자 리즈 하월즈가 세운 웨일즈 바이블 컬리지 기도실을 들어갔다가 혼자 성경책을 읽고 있는 화교 자매와 기도제목을 나누게 되고, 성령의 강력한 임재하심 가운데 함께 중보하며 기도하는 시간이 되었습니다. 자매의 직업은 변호사였으며, 천국을 직접 경험한 자매였고 곧 책을 출판한다고 하였습니다. 성령의 인도하심은 참으로 놀랍습니다!

## 스코틀랜드 어린이 & 청소년 가을 수련회

작년에도 섬겼던 스코틀랜드에서 다음세대를 예배자로 세우는 일, 그들에게 복음을 전하며 다시금 복음 앞에 엎드리며 함께 무릎 꿇고 기도하게 하신 은혜에 감사 드립니다. 청소년들과도 따로 시간을 떼어서 나눔을 가질 때, 그들의 삶에서 일하신 하나님을 고백하도록 이끄셨고 그들을 격려하며 좋은 교제의 시간을 가질 수 있었습니다. 이 기회를 주신 하나님과 신실함으로 격려해 주시는 글라스고 한인교회 목사님께 깊이 감사를 드립니다.

## 잉글랜드의 바닷가와 펍 크리스챤 모임

한국으로 귀국 전, 조용한 시간을 보내기 위해 아무도 모르는 곳에 방 하나를 얻어서 지내고 있었습니다. 그러던 중, 바닷가 옆에서 개척 그룹모임을 하고 있던 영국인 아내와 이탈리아 남편 부부를 만나게 되었습니다. 그들은 하나님의 비전에 따라 영국식 펍에서 수요일 저녁마다 크리스챤 그룹 모임을 하고 있었습니다. 다양한 나라의 사람들이 예수님에 대해 더 알고 싶고 성경에 대해 궁금해서 모인 모임이었습니다. 주님은 그곳에 저를 보내셔서 아직 성경에 대해 잘 모르고 있는 사람들에게 살아계신 하나님의 일하심을 나누게 하셨고 참 진리되신 주님을 전하게 하셨습니다.

또한, 제가 머물고 있었던 영국인 주인 여성 어르신에게도 한국 음식을 해 드리면서 복음 이야기를 자주 나누게 하셨습니다. 그런데, 마지막 그곳을 떠날 때, 주인 어르신에 대해서 알게 된 것은 이분이 크리스챤에게 부정적인 이미지도 가지고 있었고, 예수님이나 복음을 듣기 싫어하는 강력한 무신론자임을 알게 되었습니다. 3주 동안 함께 지내면서 제가 이분에 대해 먼저 알지 못하고 음식을 함께 먹으면서 주님의 살아계심을 나누게 하셨던 일이 너무나 감사한 마음이 들었습니다. 신실하신 하나님을 찬양합니다!

## 성령이 인도하시는 대로 따라갑니다, 주님의 뜻에 순종합니다

이제 방문 비자를 뒤로하고 이번주 한국으로 귀국합니다. 주님이 주신 이번 방문 기간동안 예상치 못한 뜻밖의 은혜속에서 제 자신을 다시 점검하고 하나님이 주신 사명을 다시금 붙잡는 시간을 주셨습니다. 전적인 하나님의 계획하심이었습니다. 믿음이 약하고 쉽게 흔들리고 무너지며 유혹에 빠지기도 하는 나약한 저를 깨우치사, 하나님의 부르심과 사명이 무엇인지 다시금 보여주시는 은혜의 시간이었습니다.

주님이 순종함으로 걸어가신 십자가의 길, 그 영광의 걸음으로 부르셨고, 부활의 생명을 품고 오직 예수님의 생명을 나타내라는 깨우침이었습니다. 그 빛을 열방에 전하도록 명령하신 주의 사명을 따라 주님의 사랑 안에서 주님의 약속을 품고 걸어갑니다. 모든 민족으로 제자를 삼아 진리를 가르쳐 지켜가도록 잃어버린 영혼들이 주님께 돌아올 때까지 하나님의 영광을 위해 섬기게 하심을 찬양합니다.

예수께서 이르시되 내 말이 네가 믿으면 하나님의 영광을 보리라 하지 아니하였느냐 하시니 돌을 옮겨 놓으니 예수께서 눈을 들어 우러러 보시고 이르시되 아버지여 내 말을 들으신 것을 감사하나이다 (요한복음 11:40-41)

저의 모든 생각과 길보다도 더 좋은 길을 예비하시고 아버지의 영광을 나타내시는 삼위일체 하나님께 모든 감사와 찬양과 영광을 올려드립니다. 앞으로의 걸음과 비자를 주님 손에 맡겨드립니다. 함께 기도해 주시고 후원해 주신 소중한 동역자님께 마음 깊이 감사드립니다. 동역자님의 삶에 주님의 평강이 가득하고 주님과 동행하는 기쁨이 넘치시길 기도드립니다.

2026년 11월 사랑하는 영국 땅에서, 허향순 선교사 올림

## 기도제목

- 앞으로의 걸음과 비자를 주님 손에 맡길 수 있도록`,
    en: `My sheep listen to my voice; I know them, and they follow me. (John 10:27)

Dear partners in ministry, greetings in the Lord. Are you keeping well in this chilly winter weather? I pray that each of you is following the Lord with joy today.

Even in the cold, I give thanks that the gospel always touches hearts with warmth and shows the Lord's love. I came to England on a visitor visa for a summer ministry, but every plan changed, and God led me into things I had neither planned nor imagined. On this visit to the UK I was able to go to Wales, England, Scotland, South Sudan and Kenya, and one new place: a Christian gathering in an English pub. Every one of these steps was God's leading, not my own will.

## I surrender my whole self before the Lord

Along the way, in what I actually ran into and saw, there were times I fell and got up again. "Trust me." When I shook and was afraid, as if a storm were rushing at me, His hand again led me by faith to stay in the Lord's love. He made my wavering self, with its small faith, a living sacrifice dwelling again in His presence, and had me throw myself into the deep sea, trusting only in His anointing.

No, in all these things we are more than conquerors through him who loved us. (Romans 8:37)

## An unexpected meeting and prayer in Wales

Wales is where God sent me three years ago with the stirring to "reopen and rebuild the spiritual highway to Shiloh." There, every Tuesday evening, at the home of the Welsh woman I stay with, we prayed for Britain together: English and Welsh teachers, an Indian, and a Venezuelan immigrant.

I also went into the prayer room of the Bible College of Wales, founded by the well-known intercessor Rees Howells. There I met a Chinese sister reading her Bible alone; we shared prayer requests and interceded together in the powerful presence of the Holy Spirit. She is a lawyer, has experienced heaven firsthand, and said she will soon publish a book. The Holy Spirit's leading is truly amazing!

## Children and youth autumn retreat in Scotland

I give thanks for the grace of serving again in Scotland, as I did last year: raising up the next generation as worshippers, sharing the gospel with them, and kneeling together to pray, bowing again before the gospel. When I set aside time to share with the teenagers, God led them to confess how He had worked in their lives, and we had a good time of fellowship and encouragement. I am deeply grateful to God for this opportunity and to the pastor of the Glasgow Korean Church for his faithful encouragement.

## The English seaside and a Christian gathering in a pub

Before returning to Korea, I rented a room in a place where no one knew me, to spend some quiet time. While there, I met a couple, an English wife and an Italian husband, who were leading a church-planting group by the sea. Following God's vision, they hold a Christian group meeting every Wednesday evening in an English pub. People from many countries come because they want to know more about Jesus and are curious about the Bible. The Lord sent me there to share how the living God works with people who do not yet know the Bible well, and to proclaim the Lord who is the truth.

He also let me share the gospel often with my landlady, an elderly Englishwoman, while I cooked Korean food for her. But when I was leaving, I learned that she held a negative view of Christians and was a strong atheist who did not want to hear about Jesus or the gospel. I was so thankful that during our three weeks together, before I knew this about her, God let me share that He is alive while we ate together. I praise our faithful God!

## I follow where the Holy Spirit leads; I obey the Lord's will

Now I leave my visitor visa behind and return to Korea this week. Through unexpected grace during this visit, the Lord gave me time to examine myself again and to take hold once more of the mission He has given me. It was entirely God's plan. It was a time of grace in which He woke me, weak in faith, easily shaken, falling and sometimes giving in to temptation, and showed me again what His calling and mission are.

He called me to the way of the cross that the Lord walked in obedience, that glorious path, and woke me to carry the resurrection life and show only the life of Jesus. Following the Lord's command to take that light to the nations, I walk on in His love, holding His promises. I praise Him for letting me serve for God's glory, making disciples of all nations and teaching them to keep the truth, until lost souls return to the Lord.

Then Jesus said, "Did I not tell you that if you believe, you will see the glory of God?" So they took away the stone. Then Jesus looked up and said, "Father, I thank you that you have heard me." (John 11:40-41)

I give all thanks, praise and glory to the triune God, who prepares a better way than all my thoughts and plans and reveals the Father's glory. I place my next steps and my visa in the Lord's hands. Thank you from the bottom of my heart, dear partners, for praying with me and supporting me. I pray that the Lord's peace fills your lives and that the joy of walking with Him overflows.

From the beloved land of Britain, November 2026, Missionary Heo Hyang-soon

## Prayer requests

- That I may entrust my next steps and my visa to the Lord`,
    offering: {
      email: "ch.dany12@gmail.com",
      ko: "선교헌금은 아래 이메일로 e-Transfer 해주세요. 메모에 \"선교헌금\"이라고 적어주세요.",
      en: "Please send your mission offering by e-Transfer to the email below. Write \"Mission\" in the memo.",
    },
  },
};
