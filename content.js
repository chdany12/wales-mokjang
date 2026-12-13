/* =========================================================================
   웨일즈 목장 — 매주 바꾸는 파일은 이것 하나뿐입니다.
   - 텍스트는 ` (백틱) 사이에 그대로 붙여넣으면 됩니다.
   - 빈 줄 = 문단 나눔.   "- " 로 시작 = 글머리표.   **굵게**
   ========================================================================= */
window.MOKJANG = {
  // 사이트 내용은 구글 문서 네 개와 시트 하나에서 고쳐요. 못 읽거나 비어 있으면 아래 내용이 보여요.
  //   칼럼 문서: https://docs.google.com/document/d/1MX3gg4U6R2ufe1E5ZPflGKLtmcAFjZGkV77xMtPlPYs/edit
  //   찬양 문서: https://docs.google.com/document/d/1Qepdpo6d-4R0PlYrIdlrVnZxpSUVyqKVqjGWvlrnWk4/edit
  //   설교 문서: https://docs.google.com/document/d/1GXixkpE4rl-ja7KNlwpWTVEECqGM006oRWKbjvdy6-4/edit
  //   광고 문서: https://docs.google.com/document/d/1m1C0blKH22zjb9u6bgSCSISevY5PVNC2sna9RIvoVoo/edit
  //   목자용 시트: https://docs.google.com/spreadsheets/d/1NRfxkgr7r-qTY9JmCsVMd7cRt4g_5sMOV8aZ9lgM1_w/edit
  sheets: { main: "1NRfxkgr7r-qTY9JmCsVMd7cRt4g_5sMOV8aZ9lgM1_w", columnDoc: "1MX3gg4U6R2ufe1E5ZPflGKLtmcAFjZGkV77xMtPlPYs", songDoc: "1Qepdpo6d-4R0PlYrIdlrVnZxpSUVyqKVqjGWvlrnWk4", sermonDoc: "1GXixkpE4rl-ja7KNlwpWTVEECqGM006oRWKbjvdy6-4", newsDoc: "1m1C0blKH22zjb9u6bgSCSISevY5PVNC2sna9RIvoVoo" },
  name: "웨일즈 목장",
  nameEn: "Wales",                            // 첫 화면의 큰 영어 이름
  church: "오예교회",
  churchEn: "Only Jesus Presbyterian Church",
  week: "2026-12-06", // 이번 목장 날짜 (YYYY-MM-DD)

  /* 0. 이번주 광고 -------------------------------------------------------- */
  // 광고 문서가 있으면 그 내용이 보여요. 이건 문서를 못 읽을 때 보여요.
  news: {
    ko: `## 예배와 모임
- 주일 예배: 주일 오후 2시, Fraser Lands Church
- 웨일즈 목장: 매주 금요일 저녁 7시, 511 Ash Street

## 알림
- 잠언 말씀과 함께하는 "말씀 위에 내 영혼 세우기"에 함께합시다. 감사, 회개, 결단, 간구, 중보의 기도 잊지 마세요.
- 12월 6일 주일 저녁에 초원모임이 있습니다.
- 박주현 목자님이 한국을 방문하십니다.
- 성탄절 이브에 선물 교환과 교제의 시간을 갖습니다. 파트락 음식과 $25 상당의 선물을 준비해 주세요.

## 이번 주일(12월 13일) 섬기는 사람들
- 기도: 한창헌
- 주일 찬양 인도: 한창헌
- 오예 뉴스: 김성래
- 환영 안내: 김성래`,
    en: `## Services and meetings
- Sunday worship: Sundays at 2 pm, Fraser Lands Church
- Wales Mokjang: every Friday at 7 pm, 511 Ash Street

## Announcements
- Join us in "Building My Soul on the Word" with the book of Proverbs. Don't forget to pray with thanksgiving, repentance, resolve, petition and intercession.
- There is a 초원 (Chowon) gathering on Sunday evening, December 6.
- Mokja 박주현 is visiting Korea.
- On Christmas Eve we'll have a gift exchange and time of fellowship. Please bring a potluck dish and a gift worth about $25.

## Serving this Sunday (December 13)
- Prayer: 한창헌
- Sunday worship leader: 한창헌
- 오예 News: 김성래
- Welcome: 김성래`,
  },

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
  // 찬양 가사 뜻: 곡 제목 → 부분 이름 → 그 부분이 무슨 뜻인지 (번역이 아니라 풀이)
  // 찬양 페이지 오른쪽 "가사 뜻" 탭에 나와요. 부분 이름은 악보의 Chorus, Verse 1 … 과 같게.
  songMeaning: {
    "Nothing Else": {
      "Chorus": "주님의 임재 안에 머무는 것 자체가 기쁨이라는 고백이에요. 축복을 받으려고 온 게 아니라, 주님이 해주실 수 있는 어떤 일보다 주님 한 분을 원한다고 노래해요.",
      "Verse 1": "마음 없이 습관처럼 예배하고 노래만 불렀던 것을 회개해요. 처음 주님을 만났던 그 자리로 돌아가 마음을 다시 열겠다는 고백이에요.",
      "Verse 2": "내 계획과 목적을 들고 주님께 나아갔던 것, 주님 한 분으로 충분하다는 걸 잊었던 것을 회개해요. 그리고 다시 처음 자리로 돌아가 마음을 엽니다.",
      "Bridge": "다른 무엇도 주님을 대신할 수 없다는 짧은 고백을 반복하며, 오직 주님만을 원한다고 노래해요.",
    },
  },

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
    ko: `## 배경
- 이 본문 바로 앞에서 [[바리새인]]과 종교 지도자들은 계속 예수님께 시비를 걸며, 논리로 함정에 빠뜨리려 했습니다.
- 예수님은 [[세리]]와 죄인들과 함께 식사하셨는데, 바리새인들은 그것을 "부정하고" 율법에 어긋나는 일로 여겼습니다.
- 그들이 "왜 죄인들과 함께 먹습니까?" 하고 따지자, 예수님은 "건강한 사람에게는 의사가 필요 없다. 나는 죄인을 부르러 왔다"고 답하셨습니다.
- 같은 이야기가 [[마태복음]] 9장과 마가복음 2장에도 나옵니다.

## 금식 논쟁
- 이번에는 예수님의 제자들이 금식하지 않는다고 트집을 잡습니다.
- 바리새인들은 적어도 일주일에 한 번, 정말 경건한 사람은 일주일에 두 번 금식했습니다.
- 그런데 구약 어디에도 매주 금식하라는 말씀은 없습니다.
- 율법이 분명하게 명령한 금식은 일 년에 한 번, [[욤 키푸르]](대속죄일)뿐입니다.
- 예수님이 금식을 안 하신 것도 아닙니다. 광야에서 40일 동안 금식하셨습니다.

## 새 포도주
- 그래서 예수님은 포도주와 가죽부대 비유를 꺼내십니다.
- 여기서 포도주는 "새로움"을 나타낸다고 볼 수 있습니다. 예수님의 첫 번째 기적은 물을 포도주로 바꾸신 일이고([요한복음 2장](https://www.biblegateway.com/passage/?search=John+2&version=RNKSV)), 누가복음에 나오는 첫 번째 비유가 바로 이 포도주와 가죽부대 비유이기 때문입니다.

## 신랑 되신 예수님, 패러다임을 깨는 분
- "신랑이 함께 있는데 그 친구들을 금식하게 할 수 있느냐?"
- 당시 유대 사람들에게 결혼식은 마을에서 가장 크고 기쁜 잔치였습니다. 결혼식이 기쁘지 않으면 온 마을의 수치였습니다.
- 금식하던 바리새인들도 결혼식 때는 금식하지 않았습니다.
- 더 중요한 것은, 예수님이 자신을 신랑이라고 부르시며 자신을 하나님의 자리에 두신다는 점입니다. 구약 선지서 곳곳에서 하나님은 자신을 신랑으로, 그 백성을 신부로 나타내십니다([이사야 54:4-5](https://www.biblegateway.com/passage/?search=Isaiah+54%3A4-5&version=RNKSV), [이사야 62:4-5](https://www.biblegateway.com/passage/?search=Isaiah+62%3A4-5&version=RNKSV), [호세아 2:16-20](https://www.biblegateway.com/passage/?search=Hosea+2%3A16-20&version=RNKSV)).
- 예수님의 말씀은 이렇습니다: 너희가 만든 전통과 교리는 내려놓아라. 내가 신랑이고, 내가 지금 여기 있다.
- "신랑을 빼앗길 날이 오리니"는 십자가를 말씀하십니다. 십자가는 어떤 의미에서 온 인류를 위한 [[욤 키푸르]]입니다.

## 포도주와 가죽부대
- 낡고 굳은 가죽부대는 새 포도주가 들어와 발효하고 부글거리며 움직이면 터집니다.
- 포도주는 예수님, 곧 하나님, 성령님, 복음, 그분의 나라입니다. 복음은 늘 새롭고, 역동적이고, 살아 있습니다.
- 가죽부대는 이 포도주를 담는 모든 것입니다. 우리 자신, 교회, 그리고 예배 순서나 예식도 그렇습니다.
- 예수님이 물으십니다: 너는 정체되고 죽고 굳어 버린 낡은 부대인가, 아니면 날마다 새로워지고 있는가?
- 가죽부대는 그릇일 뿐 아니라 세상과 포도주 사이의 경계이기도 합니다. 그래서 밖에서 오는 압력과 안에서 오는 압력 모두에 유연해야 합니다.
- 그럼 무엇을 해야 할까요? 먼저 포도주(복음)를 알아야 하고, 가죽부대로서 그것을 세상에 어떻게 전할지 묵상해야 합니다.
- 15년 전 잠옷을 계속 입을 수 없는 것처럼, 우리도 변화에 맞춰 새로워져야 합니다.

## 가장 중요한 것을 가장 중요하게
- 바리새인들의 문제는 목적과 수단을 뒤바꾼 것이었습니다.
- 목적은 하나님을 알고 더 사랑하는 것이어야 했고, 금식은 그 목적을 위한 수단 가운데 하나였습니다.
- 그런데 금식(그리고 그것을 자랑하는 것)이 목적이 되었고, 하나님을 사랑하는 일은 사라졌습니다.
- 여러분은 어떻습니까? 가장 중요한 것을 가장 중요하게 지키고 있나요?

## 더 알아보기
### 마태복음
신약의 네 복음서 가운데 첫 번째 책입니다. 전통적으로 예수님의 열두 제자 중 한 사람인 마태가 썼다고 봅니다. 마태는 세리였는데, 예수님이 세관에 앉아 있던 그를 부르셨습니다(마태복음 9:9, 누가복음에서는 '레위').

주로 유대인 독자를 생각하며 쓰여서, 예수님이 구약에서 약속된 메시아이자 다윗의 자손이심을 보여 줍니다. "선지자를 통해 하신 말씀을 이루려는 것"이라는 표현이 자주 나옵니다. 산상수훈(5–7장)을 비롯한 다섯 개의 큰 가르침이 중심에 있습니다.

이번 주 금식과 새 포도주 이야기는 [마태복음 9:14-17](https://www.biblegateway.com/passage/?search=Matthew+9%3A14-17&version=RNKSV), 마가복음 2:18-22, 누가복음 5:33-39에 모두 나옵니다.
### 바리새인
예수님 시대 유대교의 대표적인 신앙 운동입니다. 이름은 '구별된 사람들'이라는 뜻으로 여겨집니다. 대부분 제사장이 아닌 평신도 교사들이었고, 백성에게 존경을 받았습니다.

모세의 율법을 아주 철저하게 지키려 했고, 율법을 생활에 적용하려고 '장로들의 전통'이라는 세부 규칙을 더했습니다. 정결, 안식일, 십일조, 금식 규칙이 대표적입니다. 일주일에 두 번 금식한다고 자랑하는 바리새인의 기도가 [누가복음 18:12](https://www.biblegateway.com/passage/?search=Luke+18%3A9-14&version=RNKSV)에 나옵니다(전통적으로 월요일과 목요일).

예수님이 비판하신 것은 율법 자체가 아니라, 사람이 만든 전통을 하나님의 마음보다 앞세우고 겉모습으로 경건을 드러내려는 태도였습니다(마태복음 23장).


## 요즘으로 치면: 원칙주의자
- 바리새인들을 요즘 시대에 비유하자면 원칙주의자입니다.
- 예 1: 베트남에 있을 때 한 호텔에 갔는데, 정문 앞에 로터리가 있고 "No Parking"이라고 쓰여 있었습니다. 친구를 픽업하려고 그 앞에 서 있는데, 경비원이 나와서 여기 주차하면 안 된다고 했습니다. 그런데 거기에는 다른 차가 한 대도 없었습니다. 그래서 따졌더니, 그냥 로터리를 빙빙 돌라고 하더군요. No Parking 규칙은 호텔 앞에서 차를 타고 내리는 사람들이 방해받지 않게 하려고 만든 것일 텐데, 오히려 제 친구가 차를 타는 것을 방해하는 상황이 되었습니다.
- 예 2 (김규진 목사님이 들려주신 예화): 옛날 한 수도원에서 예배를 드릴 때 고양이가 시끄럽게 굴어서, 예배 전에 고양이를 묶어 놓기 시작했습니다. 그런데 그 고양이가 죽자, 예배 전에는 고양이를 묶어 놓아야 하니 새 고양이를 사서 나무에 묶어 놓았다고 합니다. 목적과 수단이 바뀐 셈이죠.
### 세리
로마 제국(갈릴리에서는 헤롯 안티파스)을 위해 세금과 통행세를 거두던 유대인들입니다. 정해진 금액보다 더 거둔 만큼이 자기 몫이 되었기 때문에, 많은 세리가 사람들에게 바가지를 씌웠습니다.

그래서 유대 사람들은 세리를 동족을 팔아넘긴 배신자이자 부정한 사람으로 여겼고, '죄인'과 한데 묶어 불렀습니다. 함께 밥을 먹는 것조차 꺼렸습니다.

마태(레위)와 삭개오가 세리였습니다. 예수님이 이런 사람들과 함께 식사하신 것은 당시로서는 충격적인 일이었습니다.
### 욤 키푸르
'대속죄일'이라는 뜻으로, 유대력 7월 10일(지금 달력으로 9–10월)에 지키는 일 년 중 가장 거룩한 날입니다([레위기 16장](https://www.biblegateway.com/passage/?search=Leviticus+16&version=RNKSV), 레위기 23:26-32).

율법은 이날 "스스로 괴롭게 하라"고 명령하는데, 유대인들은 이것을 금식으로 지켰습니다. 율법이 분명하게 명령한 금식은 이날 하루뿐입니다.

이날 대제사장은 일 년에 단 한 번 지성소에 들어가 제물의 피로 백성의 죄를 속했고, 염소 한 마리에 백성의 죄를 지워 광야로 보냈습니다. 히브리서는 예수님이 대제사장이자 제물로서 단번에 영원한 속죄를 이루셨다고 말합니다([히브리서 9:11-12](https://www.biblegateway.com/passage/?search=Hebrews+9%3A11-12&version=RNKSV)).`,
    en: `## The context
- Just before this passage, the [[Pharisees]] and religious leaders kept picking fights with Jesus, trying to trap Him with logic.
- Jesus had been eating with [[tax collectors]] and sinners, people the Pharisees considered "unholy" and against the Law.
- They challenged Him: "Why do you eat with sinners?" Jesus answered: "The healthy don't need a doctor. I came for the sinners."
- The same story is told in the [[Gospel of Matthew]] (chapter 9) and in Mark 2.

## The fast
- Now they pick on Jesus' disciples for not fasting.
- The Pharisees fasted at least once a week, and the really devout fasted twice a week.
- But nowhere in the Old Testament does it say you must fast every week.
- The only fast the Law explicitly commands is on [[Yom Kippur]], once a year.
- And it's not that Jesus didn't fast: He fasted 40 days in the wilderness.

## New wine
- So Jesus brings out the parable of the wine and the wineskins.
- We can say wine stands for "newness": Jesus' first miracle was turning water into wine ([John 2](https://www.biblegateway.com/passage/?search=John+2&version=NIV)), and His first parable in Luke is this one, the wine and the wineskins.

## Jesus the Bridegroom, the paradigm breaker
- "Can you make the friends of the bridegroom fast while he is with them?"
- For the Jewish people of that time, a wedding was the biggest, most joyful event in the community. A wedding that wasn't joyful was a disgrace to the whole village.
- Even the Pharisees who fasted did not fast during a wedding.
- More importantly, by calling Himself the Bridegroom, Jesus is putting Himself in God's place. Throughout the Prophets, God reveals Himself as the bridegroom and His people as His bride ([Isaiah 54:4-5](https://www.biblegateway.com/passage/?search=Isaiah+54%3A4-5&version=NIV), [Isaiah 62:4-5](https://www.biblegateway.com/passage/?search=Isaiah+62%3A4-5&version=NIV), [Hosea 2:16-20](https://www.biblegateway.com/passage/?search=Hosea+2%3A16-20&version=NIV)).
- Jesus is saying: forget the traditions and dogma you created. I am the Bridegroom, and I am here.
- "The time will come when the bridegroom will be taken from them": He is talking about the Cross, which is, in a sense, [[Yom Kippur]] for all of humanity.

## Wine and the wineskins
- An old, rigid wineskin bursts when new wine comes in and ferments, bubbles and moves around.
- The wine is Jesus: God, the Holy Spirit, the gospel, His kingdom. The gospel is always renewing: dynamic and alive.
- The wineskin is anything that carries this wine: us, the church, liturgy, ceremonies.
- Jesus is asking: are you an old wineskin, static, dead and rigid, or are you being renewed every day?
- The wineskin is not only a container. It is also the boundary between the world and the wine, so it must flex under pressure from both outside and inside.
- So what must we do? First get to know the wine (the gospel), then meditate on how to carry it to the world as wineskins.
- Just as you can't keep wearing the pajamas you had 15 years ago, we must adapt to change.

## Keeping the main thing the main thing
- The Pharisees mixed up the means and the end (목적과 수단).
- The goal should have been knowing God and loving Him more, and fasting was one of the means to that.
- But fasting (and bragging about it) became the goal, and loving God went nowhere.
- How about you? Are you keeping the main thing the main thing?

## Read more
### Gospel of Matthew
The first of the four Gospels in the New Testament. Church tradition says it was written by Matthew, one of the twelve disciples. Matthew was a tax collector: Jesus called him from his tax booth (Matthew 9:9; Luke calls him "Levi").

It was written with Jewish readers in mind, showing that Jesus is the Messiah promised in the Old Testament and the Son of David. It often says things happened "to fulfill what was spoken through the prophet". At its heart are five long teachings of Jesus, starting with the Sermon on the Mount (chapters 5–7).

This week's story about fasting and new wine is told in [Matthew 9:14-17](https://www.biblegateway.com/passage/?search=Matthew+9%3A14-17&version=NIV), Mark 2:18-22 and Luke 5:33-39.
### Pharisees
The best-known religious movement in Judaism in Jesus' day. The name probably means "the separated ones". Most were lay teachers rather than priests, and ordinary people respected them.

They worked hard to keep the Law of Moses exactly, and added detailed rules, "the tradition of the elders", to apply it to daily life: purity, the Sabbath, tithing, fasting. In [Luke 18:12](https://www.biblegateway.com/passage/?search=Luke+18%3A9-14&version=NIV) a Pharisee boasts in prayer that he fasts twice a week (by tradition, on Mondays and Thursdays).

What Jesus criticized was not the Law itself, but putting human traditions above God's heart, and showing off piety on the outside (Matthew 23).


## Today's Pharisees: rule-sticklers
- In today's terms, the Pharisees were rule-sticklers: people who keep the rule even when it defeats its own purpose.
- Example 1: When I was in Vietnam, I went to a hotel with a roundabout at its front entrance and a "No Parking" sign. I was waiting there to pick up a friend when a security guard came out and told me I couldn't park there, though there were no other cars at all. When I pushed back, he told me to just keep driving around the roundabout. The No Parking rule was surely made so that people getting in and out of cars at the hotel wouldn't be blocked. Instead, it ended up getting in the way of my friend getting into the car.
- Example 2 (an illustration from Pastor Aaron): Long ago, a cat at a monastery kept making noise during worship, so the monks began tying it up before each service. When the cat died, they bought a new cat and tied it to a tree before worship, because the cat had to be tied up before worship. The means had become the end.
### Tax collectors
Jews who collected taxes and tolls for Rome (in Galilee, for Herod Antipas). Whatever they collected above the set amount was theirs to keep, so many of them overcharged people.

So other Jews saw them as traitors to their own people and as unclean, and lumped them together with "sinners". People avoided even eating with them.

Matthew (Levi) and Zacchaeus were tax collectors. Jesus eating with people like this was shocking at the time.
### Yom Kippur
"The Day of Atonement", the holiest day of the Jewish year, on the 10th day of the seventh month (September or October today) ([Leviticus 16](https://www.biblegateway.com/passage/?search=Leviticus+16&version=NIV); Leviticus 23:26-32).

The Law tells the people to "deny yourselves" on this day, which Jews kept by fasting. It is the only fast the Law explicitly commands.

Once a year, on this day only, the high priest entered the Most Holy Place and made atonement for the people's sins with the blood of a sacrifice, and a goat carrying the people's sins was sent away into the wilderness. Hebrews says Jesus, as both high priest and sacrifice, made atonement once for all, forever ([Hebrews 9:11-12](https://www.biblegateway.com/passage/?search=Hebrews+9%3A11-12&version=NIV)).`,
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
