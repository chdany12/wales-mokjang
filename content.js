/* =========================================================================
   웨일즈 목장 — 매주 바꾸는 파일은 이것 하나뿐입니다.
   - 텍스트는 ` (백틱) 사이에 그대로 붙여넣으면 됩니다.
   - 빈 줄 = 문단 나눔.   "- " 로 시작 = 글머리표.   **굵게**
   ========================================================================= */
window.MOKJANG = {
  // 사이트 내용은 구글 문서 네 개와 시트 하나에서 고쳐요. 못 읽거나 비어 있으면 아래 내용이 보여요.
  //   칼럼 문서: https://docs.google.com/document/d/1MX3gg4U6R2ufe1E5ZPflGKLtmcAFjZGkV77xMtPlPYs/edit
  //   찬양 문서: https://docs.google.com/document/d/1Qepdpo6d-4R0PlYrIdlrVnZxpSUVyqKVqjGWvlrnWk4/edit
  //   설교 문서: https://docs.google.com/document/d/1l8hX6BU-Ow32YmG0d_Xu-i_pPZRCmbP3e1zZlNaZbV4/edit
  //   광고 문서: https://docs.google.com/document/d/1ZwDMTxl6ugWBCZSPwfaQr5PWrSs7ceN4iseEHtilt2o/edit
  //   목자용 시트: https://docs.google.com/spreadsheets/d/1NRfxkgr7r-qTY9JmCsVMd7cRt4g_5sMOV8aZ9lgM1_w/edit
  sheets: { main: "1NRfxkgr7r-qTY9JmCsVMd7cRt4g_5sMOV8aZ9lgM1_w", columnDoc: "1MX3gg4U6R2ufe1E5ZPflGKLtmcAFjZGkV77xMtPlPYs", songDoc: "1Qepdpo6d-4R0PlYrIdlrVnZxpSUVyqKVqjGWvlrnWk4", sermonDoc: "1l8hX6BU-Ow32YmG0d_Xu-i_pPZRCmbP3e1zZlNaZbV4", newsDoc: "1ZwDMTxl6ugWBCZSPwfaQr5PWrSs7ceN4iseEHtilt2o" },
  name: "웨일즈 목장",
  nameEn: "Wales",                            // 첫 화면의 큰 영어 이름
  church: "오예교회",
  churchEn: "Only Jesus Presbyterian Church",
  week: "2026-12-13", // 이번 목장 날짜 (YYYY-MM-DD). 시트 날짜가 이보다 옛날이면 시트의 본문·설교는 안 써요

  // 영어 글에 한국어 이름이 있으면 영어 이름으로 바꿔 보여줘요 (문서에는 한국어 이름 그대로 써도 돼요)
  names: { "박주현": "Joseph", "김성래": "Julian", "한창헌": "Danny", "황다영": "Amanda" },

  /* 0. 이번주 광고 -------------------------------------------------------- */
  // 광고 문서가 있으면 그 내용이 보여요. 이건 문서를 못 읽을 때 보여요.
  news: {
    ko: `## 예배와 모임
- 주일 예배: 주일 오후 2시, Fraser Lands Church
- 웨일즈 목장: 매주 금요일 저녁 7시, 511 Ash Street

## 알림
- 잠언 말씀과 함께하는 "말씀 위에 내 영혼 세우기"에 함께합시다. 감사, 회개, 결단, 간구, 중보의 기도 잊지 마세요.
- 성탄절 이브에 선물 교환과 교제의 시간을 갖습니다. 파트락 음식과 $25 상당의 선물을 준비해 주세요.
- 박주현 목자님이 한국을 방문 중입니다.

## 이번 주일(12월 20일) 섬기는 사람들
- 기도: 김성래
- 주일 찬양 인도: 한창헌
- 오예 뉴스: 황다영
- 환영 안내: 김성래`,
    en: `## Services and meetings
- Sunday worship: Sundays at 2 pm, Fraser Lands Church
- Wales Mokjang: every Friday at 7 pm, 511 Ash Street

## Announcements
- Join us in "Building My Soul on the Word" with the book of Proverbs. Don't forget to pray with thanksgiving, repentance, resolve, petition and intercession.
- On Christmas Eve we'll have a gift exchange and time of fellowship. Please bring a potluck dish and a gift worth about $25.
- Mokja 박주현 is currently visiting Korea.

## Serving this Sunday (December 20)
- Prayer: 김성래
- Sunday worship leader: 한창헌
- 오예 News: 황다영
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
    ko: `박주현 목자님이 한국에 가 있는 관계로 말레이시아 목장에 참석했습니다. 이런 상황에서 가장 좋은 것은 말레이시아 목장에 있는 한 분이 임시로 목자를 하시는 것입니다. 하지만 상황이 그럴 수가 없습니다. 이런 때에는 목자를 대신할 수 있는 대행목자가 있으면 좋습니다. 목장이 잘 자라가고 목원들도 잘 성장해서 그렇게 되면 좋겠습니다. 그래도 저에게는 이런 저런 생각을 할 수 있는 시간이었습니다. 목원들을 집에 데려다 주는 동안 차 안에서 이루어지는 날것의 이야기를 들을 수 있어서 좋았습니다.

오직예수교회를 시작하기 전에 고등학생들과 함께하던 때가 생각이 났습니다. 그때는 지금보다 더 강도 높은 노동을 하는 직업을 가지고 있었습니다. 힘들게 일하고 돌아와서 잠깐 쉬다가 잠이 드는 경우도 있었습니다. 지금의 목장처럼 저녁식사를 했습니다. 그리고 나서는 성경공부를 했습니다. 우리 자녀들도 많이 어렸기 때문에 아내가 아이를 돌보고 저녁식사를 준비하는 금요일 저녁의 모임은 쉬운 일이 아니었습니다. 모임이 끝나고 작은 승용차에 꽉꽉 다 태우고는 UBC와 리치몬드를 돌아 집으로 돌아왔습니다. 돌아오면 12시가 넘었고 그 다음날 토요일에는 새벽기도를 갔습니다. 이번 말레이시아 목장 모임이 그때의 일을 기억하게 했습니다. 움직이는 동선이 많이 비슷해서였던 것 같습니다. 지금 생각해도 쉽지 않았고 고생스러웠습니다. 아내도 아이들도 그 모임 때문에 고생을 했습니다. 그 고생이 그 학생들을 모두 예수님께로 잘 인도했다고 하면 좋겠는데 잘 모르겠습니다. 그들이 지금 어디에 있는지도 잘 모릅니다. 헛수고라고 할지 모르겠습니다. 그 노력들을 하나님께서 조금이나마 사용하시기를 기도할 뿐입니다. 일을 이루시는 분은 우리 하나님이십니다.`,
    en: `With Mokja 박주현 away in Korea, I joined the Malaysia Mokjang. In a situation like this, the best thing would be for someone in the Malaysia Mokjang to step in as Mokja for the time being, but circumstances don't allow it. At times like this it is good to have an acting Mokja who can fill in. I hope the Mokjang grows well, and its members grow with it, so that this becomes possible. Even so, it gave me time to think about this and that. I was glad to hear the raw, unpolished stories people tell in the car while I drove the members home.

It reminded me of the days before we started Only Jesus Church, when I used to meet with high school students. Back then I had a job with much heavier labour than now. Some days I came home from hard work, sat down to rest for a moment and fell asleep. We ate dinner together, just as our Mokjang does today, and then we studied the Bible. Our own children were very young, so those Friday evenings, with my wife looking after the kids and preparing dinner, were not easy. When the meeting ended I packed everyone into a small car and drove around by UBC and Richmond before heading home. It was past midnight when I got back, and the next morning, Saturday, I went to early morning prayer. This gathering with the Malaysia Mokjang brought all of that back, perhaps because the route I drove was so similar. Looking back even now, it was not easy, and it was tiring. My wife and children went through hardship because of those meetings too. I would love to say that the hardship led every one of those students to Jesus, but I don't really know. I don't even know where they are now. Some might call it wasted effort. I only pray that God will use those efforts, even a little. The One who accomplishes the work is our God.`,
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
    ref: "누가복음 13:10-21",
    // bible.com에서 복사 (2026-12-16). 한 줄에 한 절, 앞에 절 번호. Message처럼 여러 절이 묶이면 "34-35 본문".
    새번역: `10 예수께서 안식일에 회당에서 가르치고 계셨다.
11 그런데 거기에 열여덟 해 동안이나 병마에 시달리고 있는 여자가 있었는데, 그는 허리가 굽어 있어서, 몸을 조금도 펼 수 없었다.
12 예수께서는 이 여자를 보시고, 가까이 불러서 말씀하시기를, “여자야, 너는 병에서 풀려났다” 하시고,
13 그 여자에게 손을 얹으셨다. 그러자 그 여자는 곧 허리를 펴고, 하나님께 영광을 돌렸다.
14 그런데 회당장은, 예수께서 안식일에 병을 고치신 것에 분개하여 무리에게 말하였다. “일을 해야 할 날이 엿새가 있으니, 엿새 가운데서 어느 날에든지 와서, 고침을 받으시오. 그러나 안식일에는 그렇게 하지 마시오.”
15 주님께서 그에게 대답하셨다. “너희 위선자들아, 너희는 저마다 안식일에도 소나 나귀를 외양간에서 풀어내어, 끌고 나가서 물을 먹이지 않느냐?
16 그렇다면, 아브라함의 딸인 이 여자가 열여덟 해 동안이나 사탄에게 매여 있었으니, 안식일에라도 이 매임을 풀어 주어야 하지 않겠느냐?”
17 예수께서 이 말씀을 하시니, 그를 반대하던 사람들은 모두 부끄러워하였고, 무리는 모두 예수께서 하신 모든 영광스러운 일을 두고 기뻐하였다.
18 예수께서 말씀하셨다. “하나님 나라는 무엇과 같은가? 그것을 무엇에다가 비길까?
19 그것은 겨자씨의 다음 경우와 같다. 어떤 사람이 겨자씨를 가져다가 자기 정원에 심었더니, 자라서 나무가 되어, 공중의 새들이 그 가지에 깃들였다.”
20 예수께서 다시 말씀하셨다. “하나님 나라를 무엇에다가 비길까?
21 그것은 누룩의 다음 경우와 같다. 어떤 여자가 누룩을 가져다가, 가루 서 말 속에 섞어 넣었더니, 마침내 온통 부풀어올랐다.”`,
    NIV: `10 On a Sabbath Jesus was teaching in one of the synagogues,
11 and a woman was there who had been crippled by a spirit for eighteen years. She was bent over and could not straighten up at all.
12 When Jesus saw her, he called her forward and said to her, “Woman, you are set free from your infirmity.”
13 Then he put his hands on her, and immediately she straightened up and praised God.
14 Indignant because Jesus had healed on the Sabbath, the synagogue leader said to the people, “There are six days for work. So come and be healed on those days, not on the Sabbath.”
15 The Lord answered him, “You hypocrites! Doesn’t each of you on the Sabbath untie your ox or donkey from the stall and lead it out to give it water?
16 Then should not this woman, a daughter of Abraham, whom Satan has kept bound for eighteen long years, be set free on the Sabbath day from what bound her?”
17 When he said this, all his opponents were humiliated, but the people were delighted with all the wonderful things he was doing.
18 Then Jesus asked, “What is the kingdom of God like? What shall I compare it to?
19 It is like a mustard seed, which a man took and planted in his garden. It grew and became a tree, and the birds perched in its branches.”
20 Again he asked, “What shall I compare the kingdom of God to?
21 It is like yeast that a woman took and mixed into about sixty pounds of flour until it worked all through the dough.”`,
    MSG: `10-13 He was teaching in one of the meeting places on the Sabbath. There was a woman present, so twisted and bent over with arthritis that she couldn’t even look up. She had been afflicted with this for eighteen years. When Jesus saw her, he called her over. “Woman, you’re free!” He laid hands on her and suddenly she was standing straight and tall, giving glory to God.
14 The meeting-place president, furious because Jesus had healed on the Sabbath, said to the congregation, “Six days have been defined as work days. Come on one of the six if you want to be healed, but not on the seventh, the Sabbath.”
15-16 But Jesus shot back, “You frauds! Each Sabbath every one of you regularly unties your cow or donkey from its stall, leads it out for water, and thinks nothing of it. So why isn’t it all right for me to untie this daughter of Abraham and lead her from the stall where Satan has had her tied these eighteen years?”
17 When he put it that way, his critics were left looking quite silly and red-faced. The congregation was delighted and cheered him on.
18-19 Then he said, “How can I picture God’s kingdom for you? What kind of story can I use? It’s like an acorn that a man plants in his front yard. It grows into a huge oak tree with thick branches, and eagles build nests in it.”
20-21 He tried again. “How can I picture God’s kingdom? It’s like yeast that a woman works into enough dough for three loaves of bread—and waits while the dough rises.”`,
  },

  /* 4. 이번주 설교 요약 --------------------------------------------------- */
  // 제목과 목차는 주보에서. "## 요약" 아래에 요약을 적어주세요 (한국어/영어 문단 수를 맞추면 짝지어 보입니다).
  sermon: {
    title: { ko: "작음과 숨김이 이루어가는 위대한 이야기들", en: "Great Stories Brought About by the Small and the Hidden" },
    // 사이트 전체 색은 이번 주 설교를 따라가요. 매주 설교에 어울리는 색 세 가지로 바꾸세요.
    //   main: 첫 화면 위쪽과 큰 띠 색 (글씨는 흰 종이색)
    //   second: 번갈아 나오는 띠 색 (글씨는 dark 색) — 밝은 편이 좋아요
    //   dark: 글씨, 양, 아래쪽 바 색 — 아주 어두운 색
    colors: { main: "#465420", second: "#d9a62e", dark: "#2b2010" },   // 겨자 나무 잎 · 겨자 · 겨자씨 (크림색 바탕은 누룩 넣은 반죽)
    art: "mustard",   // 이번 주 그림 (겨자씨와 겨자 나무). 이 파일의 week 주에만 보여요. 비우면 그림 없음
    preacher: "",
    ko: `## 비유를 말씀하시는 분
- 길에서 차를 고치던 정비사에게 한 노인이 도와주겠다고 했는데, 그 노인은 차를 설계한 헨리 포드였다는 이야기가 있습니다. 만든 사람이 가장 잘 압니다.
- 하나님 나라를 무엇에 비길지 말씀하시는 분은 그 나라를 이 땅에 가져오신 주인, 예수님이십니다([누가복음 13:18-21](https://www.biblegateway.com/passage/?search=Luke+13%3A18-21&version=RNKSV)).

## 너무 작아 보이는 시작
- 예수님이 오셨지만 사람들이 기대한 로마를 무너뜨리는 승리는 없었습니다. 세례 요한조차 "오실 그분이 선생님이십니까?" 하고 물었습니다([누가복음 7:18-23](https://www.biblegateway.com/passage/?search=Luke+7%3A18-23&version=RNKSV)).
- [[바리새인]]들은 계속 예수님과 다투었고, 이번에는 [[안식일]]에 병을 고치신 일이 문제가 되었습니다([누가복음 13:10-17](https://www.biblegateway.com/passage/?search=Luke+13%3A10-17&version=RNKSV)).
- 사람들은 1975년 북베트남 탱크가 [[대통령궁]] 문을 밀고 들어간 날 같은 승리를 기대했습니다. 하지만 하나님 나라는 그렇게 오지 않습니다.

## 겨자씨와 누룩
- [[겨자씨]]는 가장 작은 씨였지만 새들이 깃드는 나무가 됩니다. 성경에서 나무는 자주 한 나라를 나타냅니다([[나무와 나라]], [[다니엘서의 나라들]]).
- [[누룩]]은 보통 죄를 가리키지만, 여기서는 보이지 않게 온 반죽에 퍼지는 하나님 나라입니다.
- 둘 다 거의 보이지 않을 만큼 작지만, 계속 자라고 퍼집니다.

![겨자씨]

## 이미 자라고 있는 하나님 나라
- 그 열매는 이미 세상 곳곳에서 보입니다. 모든 대륙으로 퍼진 교회, 약한 사람을 돌본 병원과 고아원, 노예제 폐지와 교육, 그리고 한국의 학교와 병원까지([[세계로 퍼진 교회]], [[약한 사람을 돌본 교회]], [[노예제 폐지와 교육]], [[한국 교회의 열매]]).
- 우리 안에서도 마찬가지입니다. 우리는 한순간에 바뀌지 않고, 작은 것이 점점 자라고 강해집니다([[성화]]).
- 오순절, [[1907년 평양 대부흥]], [[애즈베리 부흥]] 같은 눈에 보이는 [[부흥]]도, 그 핵심은 기적보다 회개와 삶의 변화입니다([[조나단 에드워즈]]).

## 작아도 괜찮습니다
- 우리가 변하지 않는 것 같아도 하나님은 이미 우리 안에 겨자씨를 심으셨습니다. 우리 교회와 사역이 작아 보여도, 하나님은 정하신 일을 반드시 이루십니다.
- 예수님도 [[구유]]에서 태어나셨습니다. [[레슬리 뉴비긴]]이 전한 인도의 한 마을도, 우물 하나와 성경 한 권에서 시작해 온 마을이 예수님께 돌아왔습니다.
- 하나님은 작고 평범한 내 삶을 돌보시고, 그 안에서 그 나라를 이루고 계십니다. 그러니 오늘 하루 속에서 하나님의 뜻과 나라를 구합시다([마태복음 6:33](https://www.biblegateway.com/passage/?search=Matthew+6%3A33&version=RNKSV)).

## 더 알아보기
### 바리새인
예수님 당시 유대교에서 가장 영향력 있던 종교 운동입니다. 이름은 "구별된 사람들"이라는 뜻으로 봅니다.

율법을 철저히 지키려고 했고, 율법을 지키기 위한 세세한 규칙(장로들의 전통)을 덧붙였습니다. 식사 전에 손을 씻는 의식, 정해진 날 금식하는 일, 안식일에 하면 안 되는 일이 그런 예입니다([마가복음 7:1-5](https://www.biblegateway.com/passage/?search=Mark+7%3A1-5&version=RNKSV)).

### 안식일
일곱째 날, 하나님이 창조를 마치고 쉬신 것을 기억하며 일을 멈추고 쉬는 날입니다([출애굽기 20:8-11](https://www.biblegateway.com/passage/?search=Exodus+20%3A8-11&version=RNKSV)). 금요일 해 질 때부터 토요일 해 질 때까지입니다.

랍비들은 안식일에 하면 안 되는 "일"을 서른아홉 가지로 정리했고, 생명이 급하지 않은 병을 고치는 것도 일로 보았습니다.

예수님은 안식일에도 소와 나귀를 풀어 물을 먹이지 않느냐고 하시며, 하물며 18년 동안 매여 있던 아브라함의 딸을 안식일에 풀어주는 것이 마땅하다고 하셨습니다([누가복음 13:15-16](https://www.biblegateway.com/passage/?search=Luke+13%3A15-16&version=RNKSV)).

### 대통령궁
남베트남 사이공(지금의 호찌민시)에 있던 대통령궁(독립궁)입니다.

1975년 4월 30일, 북베트남군 탱크들이 이 궁의 문을 밀고 들어갔고, 그날 남베트남 정부가 항복하며 베트남 전쟁이 끝났습니다. 지금은 통일궁이라는 이름의 박물관이고, 그날의 사진이 전시되어 있습니다.

### 겨자씨
예수님 당시 갈릴리에서 기르던 겨자는 흑겨자(Brassica nigra)로 봅니다. 씨는 지름 1~2mm, 무게는 한 알에 1mg 남짓입니다.

"겨자씨만 하다"는 당시 유대인들이 아주 작은 것을 말할 때 쓰던 표현이었습니다. 그런데 이 한해살이 풀은 몇 달 만에 2~3m까지 자라, 새들이 가지에 앉고 그늘에 쉴 만큼 커집니다.

![겨자씨]

### 나무와 나라
성경은 나라와 왕을 자주 큰 나무로 그립니다.

- [에스겔 31장](https://www.biblegateway.com/passage/?search=Ezekiel+31%3A1-14&version=RNKSV): 앗시리아(와 이집트)를 하늘에 닿는 레바논의 백향목에 비유합니다. 모든 새가 그 가지에 깃들었지만, 교만 때문에 베임을 당합니다.
- [다니엘 4:10-12](https://www.biblegateway.com/passage/?search=Daniel+4%3A10-12&version=RNKSV): 느부갓네살 왕이 꿈에서 본 큰 나무는 바빌론 제국입니다. 새들이 깃들던 그 나무도 베임을 당합니다.
- [에스겔 17:22-23](https://www.biblegateway.com/passage/?search=Ezekiel+17%3A22-23&version=RNKSV): 하나님이 백향목 꼭대기에서 연한 가지 하나를 꺾어 높은 산에 심으시면, 그것이 큰 백향목이 되어 온갖 새가 깃듭니다. 하나님이 세우실 메시아의 나라입니다.

예수님의 겨자씨 비유에서 "새들이 가지에 깃들였다"는 말은 이 구절들을 떠올리게 합니다. 세상 나라들은 크게 시작해서 베임을 당하지만, 하나님 나라는 가장 작게 시작해서 모든 민족이 깃드는 나무가 됩니다.

### 다니엘서의 나라들
[다니엘 2장](https://www.biblegateway.com/passage/?search=Daniel+2%3A31-45&version=RNKSV)에서 느부갓네살 왕은 금 머리, 은 가슴, 놋 배, 쇠 다리, 쇠와 진흙이 섞인 발을 가진 큰 신상을 꿈에서 봅니다. 흔히 바빌론, 메대와 바사, 그리스, 로마로 이어지는 세상 나라들로 해석합니다.

그런데 사람의 손으로 다듬지 않은 돌 하나가 그 신상을 쳐서 부수고, 그 돌이 큰 산이 되어 온 땅에 가득합니다. 하나님이 세우실, 영원히 망하지 않을 나라입니다(2:44).

[다니엘 7장](https://www.biblegateway.com/passage/?search=Daniel+7%3A13-14&version=RNKSV)에서도 네 짐승으로 나타난 나라들 뒤에, "인자 같은 이"가 영원한 나라를 받습니다. "인자"는 예수님이 자신을 가장 자주 부르신 이름입니다.

### 누룩
누룩은 발효된 묵은 반죽 한 덩이로, 새 반죽에 조금 섞으면 온 덩이가 부풀어 오릅니다.

유월절에는 누룩을 집에서 없애고 누룩 없는 빵을 먹었습니다([출애굽기 12:15](https://www.biblegateway.com/passage/?search=Exodus+12%3A15&version=RNKSV)). 그래서 누룩은 성경에서 보통 조금씩 퍼지는 죄와 악을 가리킵니다. 적은 누룩이 온 덩이에 퍼진다는 말씀([고린도전서 5:6-8](https://www.biblegateway.com/passage/?search=1+Corinthians+5%3A6-8&version=RNKSV))과 바리새인들의 누룩, 곧 위선([누가복음 12:1](https://www.biblegateway.com/passage/?search=Luke+12%3A1&version=RNKSV))이 그 예입니다.

이 비유에서는 반대로 하나님 나라가 퍼지는 모습입니다. "가루 서 말"은 대략 20kg이 넘는 밀가루로, 100명 넘게 먹을 빵을 만들 수 있는 양입니다.

### 세계로 퍼진 교회
- 퓨 리서치 센터(2011)에 따르면, 사하라 이남 아프리카의 기독교인은 1910년 인구의 약 9%에서 2010년 약 63%로 늘었습니다.
- 기독교는 어느 한 지역에 몰려 있지 않은 가장 넓게 퍼진 종교입니다. 2010년 기준 기독교인은 아메리카에 약 37%, 유럽에 약 26%, 사하라 이남 아프리카에 약 24%, 아시아·태평양에 약 13% 살고 있습니다. 반면 불교인과 힌두교인은 거의 모두(99%), 무슬림은 약 62%가 아시아·태평양에 삽니다.
- 중국의 개신교인은 1949년 100만 명이 채 안 되었지만, 지금은 추정치마다 차이가 크지만 수천만 명으로 봅니다.
- 성경 전체가 번역된 언어는 700개가 넘습니다.

### 약한 사람을 돌본 교회
- 플루타르코스의 기록에 따르면, 스파르타에서는 장로들이 갓난아기를 살펴보고 약하거나 장애가 있는 아기를 산 아래 골짜기에 버렸습니다. 원치 않는 아기를 내다 버리는 일은 그리스·로마 세계에서 흔했습니다.
- 초대 교회는 이를 살인으로 여겨 금했고([디다케](https://en.wikipedia.org/wiki/Didache) 2장), 버려진 아기와 고아를 데려다 키웠습니다. 374년 로마 황제 발렌티니아누스는 영아 살해를 법으로 금했습니다.
- 4세기 가이사랴의 주교 바실리우스는 가난한 사람, 병자, 나병 환자를 위한 시설(바실레이아스)을 세웠습니다. 흔히 최초의 병원 가운데 하나로 꼽힙니다.
- 3세기 전염병이 돌 때, 알렉산드리아의 주교 디오니시우스는 다른 사람들이 아픈 가족까지 버리고 도망칠 때 그리스도인들은 위험을 무릅쓰고 병자를 돌보았다고 기록했습니다.
- 1527년 비텐베르크에 흑사병(페스트)이 돌자, 마르틴 루터는 "치명적인 역병을 피해 도망쳐도 되는가"라는 글에서 이웃을 돌볼 책임이 있는 사람은 남아서 돌보라고 썼고, 자신도 남아 병자를 돌보았습니다.

### 노예제 폐지와 교육
- 영국 국회의원 윌리엄 윌버포스(1759~1833)는 회심한 뒤 평생 노예 무역 폐지에 힘썼습니다. 1807년 노예 무역 폐지법이 통과되었고, 1833년 그가 세상을 떠나기 며칠 전 대영제국의 노예제 폐지법이 하원을 통과했습니다.
- 미국의 하버드(1636), 예일(1701), 프린스턴(1746)은 목회자와 지도자를 기르려고 청교도와 기독교인들이 세운 학교입니다.
- 영국의 주일학교 운동(1780년 로버트 레이크스)은 공장에서 일하던 가난한 아이들에게 글을 가르치는 일에서 시작되었습니다.

### 한국 교회의 열매
- 1885년 선교사 호러스 알렌이 세운 제중원(광혜원)은 한국 최초의 서양식 병원으로, 지금의 세브란스 병원과 연세대학교로 이어집니다.
- 1885년 아펜젤러가 배재학당을, 1886년 메리 스크랜턴이 한국 최초의 여학교인 이화학당을 세웠습니다.
- 의료 선교사 로제타 셔우드 홀은 1894년 평양에서 한글 점자를 만들어 시각장애 소녀를 가르쳤습니다. 한국 시각장애인 교육의 시작입니다. 그는 여성 의사를 기르는 학교도 세웠습니다.
- 1919년 3·1운동 민족대표 33인 가운데 16명이 기독교인이었습니다.

### 성화
하나님의 자녀로 점점 더 예수님을 닮아가는 과정입니다.

예수님을 믿을 때 우리는 단번에 의롭다 하심을 받지만(칭의), 삶이 바뀌는 성화는 평생에 걸쳐 성령님이 이루어 가시는 일입니다. 우리는 주님의 영광을 바라보며 점점 더 큰 영광으로, 주님과 같은 모습으로 변해 갑니다([고린도후서 3:18](https://www.biblegateway.com/passage/?search=2+Corinthians+3%3A18&version=RNKSV)).

그래서 바울은 우리 안에 선한 일을 시작하신 하나님이 그리스도 예수의 날까지 그 일을 끝까지 이루실 것을 확신한다고 말합니다([빌립보서 1:6](https://www.biblegateway.com/passage/?search=Philippians+1%3A6&version=RNKSV)).

### 부흥
부흥은 성령님이 한 공동체에 특별히 충만하게 일하셔서, 많은 사람이 한꺼번에 죄를 깨닫고 회개하며 하나님께 돌아오는 일입니다. 아래 조나단 에드워즈의 분별 기준을 함께 보세요.

### 조나단 에드워즈
미국 대각성 운동(1730~40년대)의 목사이자 신학자입니다(1703~1758).

1741년 「성령의 역사를 분별하는 표지」(The Distinguishing Marks of a Work of the Spirit of God)에서 요한일서 4장을 바탕으로 참된 부흥의 표지를 이렇게 정리했습니다.
- 예수님을 더 높이고 귀하게 여기게 된다.
- 죄를 미워하고 떠나게 된다.
- 성경을 더 사랑하고 존중하게 된다.
- 진리로 이끌린다.
- 하나님과 이웃을 향한 사랑이 커진다.

반대로 몸이 떨리거나 쓰러지는 일, 강한 감정, 놀라운 현상은 그 자체로 참된 부흥의 증거도 아니고, 가짜라는 증거도 아니라고 했습니다. 기준은 삶의 변화입니다. 더 깊이는 「신앙감정론」(Religious Affections, 1746)에서 다룹니다.

### 1907년 평양 대부흥
1907년 1월 평양 장대현교회의 사경회(성경 공부 모임)에서 시작되었습니다.

길선주 장로가 많은 사람 앞에서 자신의 죄를 고백하자, 사람들이 잇달아 울며 죄를 고백하고, 훔친 것을 돌려주고, 서로 화해했습니다. 이 부흥은 전국으로 퍼졌고, 흔히 "한국의 오순절"이라고 부릅니다. 그 앞에는 1903년 원산에서 선교사 하디가 자신의 교만을 고백하며 시작된 부흥이 있었습니다.

### 애즈베리 부흥
2023년 2월 8일, 미국 켄터키주 윌모어에 있는 애즈베리 대학교의 평범한 채플 예배가 끝난 뒤, 몇몇 학생이 남아 기도와 찬양을 이어갔습니다.

예배는 약 2주(16일) 동안 쉬지 않고 이어졌고, 5만 명이 넘는 사람이 찾아온 것으로 추산됩니다. 유명한 설교자나 특별한 행사 없이, 조용한 찬양과 죄의 고백, 기도가 중심이었습니다.

### 구유
짐승의 먹이를 담는 여물통입니다. 예수님은 태어나 강보에 싸여 구유에 누이셨습니다([누가복음 2:7](https://www.biblegateway.com/passage/?search=Luke+2%3A7&version=RNKSV)). 머물 방이 없었기 때문입니다.

### 레슬리 뉴비긴
스코틀랜드 출신 선교사이자 신학자입니다(1909~1998). 약 40년 가까이 인도에서 사역했고, 남인도교회의 마두라이 주교를 지냈습니다.

영국으로 돌아온 뒤에는 서구 사회도 선교지라고 말하며 복음과 문화에 관한 책을 많이 썼습니다. 대표작으로 「다원주의 사회에서의 복음」(The Gospel in a Pluralist Society, 1989)이 있습니다.`,
    en: `## The one telling the parable
- There's a story about a mechanic fixing his car by the road. An old man offered to help, and he turned out to be Henry Ford, who designed the car. The maker knows best.
- The one who tells us what the kingdom of God is like is its owner, Jesus, who brought it to earth ([Luke 13:18-21](https://www.biblegateway.com/passage/?search=Luke+13%3A18-21&version=NIV)).

## A start that looked far too small
- Jesus came, but there was no victory over Rome like people expected. Even John the Baptist asked, "Are you the one who is to come?" ([Luke 7:18-23](https://www.biblegateway.com/passage/?search=Luke+7%3A18-23&version=NIV)).
- The [[Pharisees]] kept fighting Jesus, and this time it was over healing on the [[Sabbath]] ([Luke 13:10-17](https://www.biblegateway.com/passage/?search=Luke+13%3A10-17&version=NIV)).
- People expected a victory like the day North Vietnamese tanks drove through the gates of the [[Presidential Palace]] in 1975. But the kingdom of God doesn't come like that.

## The mustard seed and the yeast
- The [[mustard seed]] was the smallest seed, yet it becomes a tree where birds nest. In the Bible a tree often stands for a nation ([[Trees and kingdoms]], [[The kingdoms in Daniel]]).
- [[Yeast]] usually stands for sin, but here it is the kingdom of God spreading unseen through the whole batch.
- Both are almost invisible, but they keep growing and spreading.

![mustard seed]

## A kingdom already growing
- Its fruit can already be seen around the world: a church on every continent, hospitals and orphanages for the weak, the end of slavery, education, and schools and hospitals in Korea ([[A church in every nation]], [[A church that cared for the weak]], [[Abolition and education]], [[Fruit in Korea]]).
- It's the same in us. We don't change in an instant; small things grow larger and stronger ([[Sanctification]]).
- Even revivals people can see, like Pentecost, the [[1907 Pyongyang Revival]] and the [[Asbury Revival]], are at heart about repentance and changed lives more than miracles ([[Revival]], [[Jonathan Edwards]]).

## It's okay to be small
- Even when it seems we aren't changing, God has already planted a mustard seed in us. Even if our church and ministry look small, God will bring to pass what He has decided.
- Jesus Himself was born in a [[manger]]. And in the Indian village [[Lesslie Newbigin]] told of, one well and one Bible led to the whole village coming to Jesus.
- God cares about my small, ordinary life and is bringing His kingdom in it. So let's seek His will and His kingdom in our everyday lives ([Matthew 6:33](https://www.biblegateway.com/passage/?search=Matthew+6%3A33&version=NIV)).

## Read more
### Pharisees
The most influential religious movement in Judaism in Jesus' day. The name probably means "the separated ones".

They tried to keep the Law strictly and added detailed rules to help keep it (the tradition of the elders): ritual hand washing before meals, fasting on set days, and what could not be done on the Sabbath ([Mark 7:1-5](https://www.biblegateway.com/passage/?search=Mark+7%3A1-5&version=NIV)).

### Sabbath
The seventh day, when people stop work and rest, remembering that God rested after creation ([Exodus 20:8-11](https://www.biblegateway.com/passage/?search=Exodus+20%3A8-11&version=NIV)). It runs from sunset on Friday to sunset on Saturday.

The rabbis listed thirty-nine kinds of "work" forbidden on the Sabbath, and treating an illness that was not life-threatening counted as work.

Jesus pointed out that they untied their ox or donkey to give it water on the Sabbath. How much more should this daughter of Abraham, bound for 18 years, be set free on the Sabbath ([Luke 13:15-16](https://www.biblegateway.com/passage/?search=Luke+13%3A15-16&version=NIV)).

### Presidential Palace
The Presidential Palace (Independence Palace) of South Vietnam in Saigon, today's Ho Chi Minh City.

On 30 April 1975, North Vietnamese tanks crashed through its gates, the South Vietnamese government surrendered that day, and the Vietnam War ended. It is now a museum called the Reunification Palace, with photos of that day on display.

### Mustard seed
The mustard grown in Galilee in Jesus' day is thought to be black mustard (Brassica nigra). Its seeds are 1-2 mm across and weigh about 1 mg each.

"As small as a mustard seed" was a Jewish saying for something tiny. Yet this annual plant grows to 2-3 m in a few months, big enough for birds to perch in its branches and rest in its shade.

![mustard seed]

### Trees and kingdoms
The Bible often pictures nations and kings as great trees.

- [Ezekiel 31](https://www.biblegateway.com/passage/?search=Ezekiel+31%3A1-14&version=NIV): Assyria (and Egypt) is pictured as a cedar of Lebanon reaching to the sky. All the birds nested in its branches, but it was cut down for its pride.
- [Daniel 4:10-12](https://www.biblegateway.com/passage/?search=Daniel+4%3A10-12&version=NIV): the great tree in King Nebuchadnezzar's dream is the Babylonian empire. Birds lived in it too, and it too was cut down.
- [Ezekiel 17:22-23](https://www.biblegateway.com/passage/?search=Ezekiel+17%3A22-23&version=NIV): God takes a tender shoot from the top of a cedar and plants it on a high mountain, and it becomes a splendid cedar where birds of every kind nest. This is the Messiah's kingdom God will set up.

When Jesus says the birds perched in the mustard tree's branches, He is echoing these passages. The kingdoms of the world start big and are cut down; the kingdom of God starts smallest of all and becomes a tree where every nation finds shelter.

### The kingdoms in Daniel
In [Daniel 2](https://www.biblegateway.com/passage/?search=Daniel+2%3A31-45&version=NIV), King Nebuchadnezzar dreams of a great statue with a head of gold, chest of silver, belly of bronze, legs of iron, and feet of iron mixed with clay. These are often read as the kingdoms of the world in turn: Babylon, Media-Persia, Greece and Rome.

Then a stone cut out without human hands strikes the statue and shatters it, and the stone becomes a great mountain that fills the whole earth: the kingdom God will set up, which will never be destroyed (2:44).

In [Daniel 7](https://www.biblegateway.com/passage/?search=Daniel+7%3A13-14&version=NIV) too, after kingdoms pictured as four beasts, "one like a son of man" receives an everlasting kingdom. "Son of Man" was the name Jesus used for Himself most often.

### Yeast
Yeast here means a lump of old fermented dough. Mix a little into new dough and the whole batch rises.

At Passover, yeast was cleared out of the house and only unleavened bread was eaten ([Exodus 12:15](https://www.biblegateway.com/passage/?search=Exodus+12%3A15&version=NIV)). So in the Bible yeast usually stands for sin and evil that spread little by little: a little yeast works through the whole batch ([1 Corinthians 5:6-8](https://www.biblegateway.com/passage/?search=1+Corinthians+5%3A6-8&version=NIV)), and the yeast of the Pharisees, which is hypocrisy ([Luke 12:1](https://www.biblegateway.com/passage/?search=Luke+12%3A1&version=NIV)).

In this parable it is the other way round: it pictures the kingdom of God spreading. "Three measures of flour" is over 20 kg of flour, enough to make bread for more than 100 people.

### A church in every nation
- According to the Pew Research Center (2011), Christians in sub-Saharan Africa grew from about 9% of the population in 1910 to about 63% in 2010.
- Christianity is the most widely spread religion, with no single centre. In 2010 about 37% of Christians lived in the Americas, 26% in Europe, 24% in sub-Saharan Africa and 13% in Asia-Pacific. By contrast, almost all Buddhists and Hindus (99%) and about 62% of Muslims live in Asia-Pacific.
- China had fewer than a million Protestants in 1949. Estimates vary widely, but today there are tens of millions.
- The whole Bible has been translated into more than 700 languages.

### A church that cared for the weak
- According to Plutarch, in Sparta the elders examined newborns, and weak or disabled babies were left in a ravine below the mountains. Abandoning unwanted babies was common across the Greek and Roman world.
- The early church called this murder and forbade it ([Didache](https://en.wikipedia.org/wiki/Didache) 2), and took in abandoned babies and orphans. In 374 the Roman emperor Valentinian made killing infants a crime.
- In the 4th century, Basil, bishop of Caesarea, built a complex (the Basiliad) for the poor, the sick and lepers. It is often counted among the first hospitals.
- During a plague in the 3rd century, Dionysius, bishop of Alexandria, wrote that while others fled and abandoned even their own sick, Christians risked their lives to nurse the sick.
- When the plague (the Black Death) hit Wittenberg in 1527, Martin Luther wrote "Whether One May Flee from a Deadly Plague", telling those responsible for their neighbours to stay and care for them, and he stayed to care for the sick himself.

### Abolition and education
- After his conversion, the British MP William Wilberforce (1759-1833) gave his life to ending the slave trade. The Slave Trade Act passed in 1807, and in 1833, days before he died, the act abolishing slavery in the British Empire passed the House of Commons.
- Harvard (1636), Yale (1701) and Princeton (1746) in America were founded by Puritans and other Christians to train ministers and leaders.
- The Sunday school movement in Britain (Robert Raikes, 1780) began by teaching poor children who worked in factories to read.

### Fruit in Korea
- Jejungwon (Gwanghyewon), founded in 1885 by the missionary Horace Allen, was Korea's first Western hospital. It became today's Severance Hospital and Yonsei University.
- Appenzeller founded Pai Chai School in 1885, and in 1886 Mary Scranton founded Ewha, Korea's first school for girls.
- In 1894 in Pyongyang, the medical missionary Rosetta Sherwood Hall made a Korean braille and taught a blind girl. It was the start of education for the blind in Korea. She also founded a school to train women doctors.
- In the March 1st Movement of 1919, 16 of the 33 national representatives were Christians.

### Sanctification
The process of becoming more and more like Jesus as God's children.

When we believe in Jesus, we are declared righteous once and for all (justification). But sanctification, a changed life, is the Holy Spirit's lifelong work in us. As we look at the Lord's glory, we are being changed into His likeness with ever-increasing glory ([2 Corinthians 3:18](https://www.biblegateway.com/passage/?search=2+Corinthians+3%3A18&version=NIV)).

That's why Paul says he is confident that God, who began a good work in us, will carry it on to completion until the day of Christ Jesus ([Philippians 1:6](https://www.biblegateway.com/passage/?search=Philippians+1%3A6&version=NIV)).

### Revival
Revival is when the Holy Spirit works in a community with special fullness, and many people at once realise their sin, repent and turn to God. See also Jonathan Edwards' marks for telling a true revival.

### Jonathan Edwards
An American pastor and theologian (1703-1758) of the Great Awakening of the 1730s and 1740s.

In The Distinguishing Marks of a Work of the Spirit of God (1741), working from 1 John 4, he set out the marks of a true revival:
- People honour Jesus more highly.
- People hate sin and turn from it.
- People love and respect the Scriptures more.
- People are led into truth.
- Love for God and for others grows.

On the other hand, he said trembling or fainting, strong emotions and striking experiences are in themselves neither proof of a true revival nor proof of a false one. The test is a changed life. He goes deeper in Religious Affections (1746).

### 1907 Pyongyang Revival
It began in January 1907 at a Bible study conference at Jangdaehyeon Church in Pyongyang.

When Elder Gil Seon-ju confessed his sin in front of the crowd, people one after another wept and confessed their sins, returned what they had stolen and made peace with each other. The revival spread across the country and is often called "Korea's Pentecost". Before it came the 1903 revival in Wonsan, which began when the missionary Robert Hardie confessed his own pride.

### Asbury Revival
On 8 February 2023, after an ordinary chapel service at Asbury University in Wilmore, Kentucky, a few students stayed behind to keep praying and singing.

Worship went on without a break for about two weeks (16 days), and an estimated 50,000 or more people came. There was no famous preacher or special event: just quiet worship, confession of sin and prayer.

### Manger
A trough that holds food for animals. When Jesus was born, He was wrapped in cloths and laid in a manger, because there was no room for them ([Luke 2:7](https://www.biblegateway.com/passage/?search=Luke+2%3A7&version=NIV)).

### Lesslie Newbigin
A Scottish missionary and theologian (1909-1998). He served in India for nearly forty years and was a bishop of the Church of South India in Madurai.

After returning to Britain he argued that the West itself was now a mission field, and wrote many books on the gospel and culture. His best-known is The Gospel in a Pluralist Society (1989).`,
  },

  /* 4-2. 나눔: 감정 단어 -------------------------------------------------- */
  // "# " = 큰 묶음, "## " = 작은 묶음, 그 아래는 "한국어 | English" 를 쉼표로 이어서 써요
  sharing: {
    caution: {
      ko: `느낌처럼 들리지만, 상대가 나에게 무엇을 했다고 생각하는지를 말하는 단어도 있습니다.
예: 무시당한, 거절당한, 조종당한, 배신당한, 오해받은`,
      en: `Some words sound like feelings but describe what you think someone did to you.
Examples: ignored, rejected, manipulated, betrayed, misunderstood`,
    },
    feelings: `# 마음이 채워졌을 때 | When my needs are met
## 행복 | Happy
행복한 | happy, 기쁜 | glad, 명랑한 | cheerful, 아주 기쁜 | delighted, 기쁨에 찬 | joyful, 흥겨운 | merry, 신이 난 | gleeful, 환호하는 | jubilant, 들뜬 | elated, 황홀한 | ecstatic, 기뻐서 어쩔 줄 모르는 | overjoyed, 더없이 행복한 | blissful
## 평온 | Calm
차분한 | calm, 평화로운 | peaceful, 고요한 | serene, 잔잔한 | tranquil, 긴장이 풀린 | relaxed, 느긋한 | mellow, 침착한 | composed, 편안한 | comfortable, 근심 없는 | carefree, 조용한 | quiet
## 만족 | Content
흡족한 | contented, 만족한 | satisfied, 충만한 | fulfilled, 보람 있는 | gratified, 마음에 드는 | pleased, 안도한 | relieved, 상쾌한 | refreshed
## 사랑 | Loving
다정한 | affectionate, 사랑스러운 마음이 드는 | loving, 애틋한 | tender, 따뜻한 | warm, 친근한 | friendly, 신뢰하는 | trusting
## 감사 | Grateful
감사한 | grateful, 고마운 | thankful, 고맙게 여기는 | appreciative, 감동한 | moved, 뭉클한 | touched
## 관심 | Interested
궁금한 | curious, 관심이 가는 | interested, 매료된 | fascinated, 흥미로운 | intrigued, 몰입한 | absorbed, 푹 빠진 | engrossed, 알고 싶은 | inquisitive, 넋을 잃은 | spellbound
## 활력 | Energized
신나는 | excited, 열정적인 | enthusiastic, 열의에 찬 | eager, 활기찬 | energetic, 살아 있음을 느끼는 | alive, 짜릿한 | exhilarated, 가슴 벅찬 | thrilled, 기운이 솟는 | invigorated, 의욕이 넘치는 | zestful, 모험심이 생기는 | adventurous
## 자신감 | Confident
자신 있는 | confident, 든든한 | secure, 자랑스러운 | proud, 희망찬 | hopeful, 낙관적인 | optimistic, 용기를 얻은 | encouraged, 영감을 받은 | inspired, 기대하는 | expectant
## 놀람 | Surprised
놀란 | surprised, 감탄하는 | amazed, 크게 놀란 | astonished, 눈부셔하는 | dazzled

# 마음이 채워지지 않았을 때 | When my needs are not met
## 화 | Angry
화난 | angry, 성난 | mad, 격분한 | furious, 노발대발하는 | irate, 적대적인 | hostile, 마음에 응어리진 | bitter, 원망스러운 | resentful
## 짜증 | Annoyed
짜증 나는 | annoyed, 신경질 나는 | irritated, 답답한 | frustrated, 분통 터지는 | exasperated, 조급한 | impatient, 약 오르는 | aggravated, 거슬리는 | irked, 성가신 | vexed, 언짢은 | cross, 불만스러운 | disgruntled
## 두려움 | Afraid
두려운 | afraid, 무서운 | scared, 겁먹은 | frightened, 공포에 질린 | terrified, 공황에 빠진 | panicky, 깜짝 놀라 불안한 | alarmed, 소름 끼치는 | horrified
## 불안 | Anxious
불안한 | anxious, 걱정되는 | worried, 긴장한 | nervous, 염려되는 | apprehensive, 마음이 불편한 | uneasy, 날이 선 | edgy, 안절부절못하는 | jittery, 가만있지 못하는 | restless, 마음이 어지러운 | troubled, 괴로운 | distressed
## 슬픔 | Sad
슬픈 | sad, 불행한 | unhappy, 침울한 | gloomy, 기가 죽은 | dejected, 우울한 | depressed, 절망적인 | despairing, 비참한 | miserable, 애도하는 | mournful, 비통한 | sorrowful, 풀이 죽은 | downcast
## 상처와 외로움 | Hurt and lonely
마음이 상한 | hurt, 외로운 | lonely, 가슴이 찢어지는 | brokenhearted, 쓸쓸한 | forlorn, 몹시 고통스러운 | anguished, 처참한 | wretched
## 실망 | Let down
실망한 | disappointed, 낙담한 | discouraged, 의욕을 잃은 | disheartened, 환상이 깨진 | disenchanted, 크게 당황한 | dismayed
## 부끄러움 | Ashamed
부끄러운 | ashamed, 죄책감이 드는 | guilty, 창피한 | embarrassed, 분하고 민망한 | chagrined, 미안한 | sorry
## 혼란 | Confused
혼란스러운 | confused, 어리둥절한 | puzzled, 난처한 | perplexed, 갈피를 못 잡는 | bewildered, 회의적인 | skeptical, 망설이는 | hesitant, 의심스러운 | suspicious
## 지침 | Tired
피곤한 | tired, 탈진한 | exhausted, 피로가 쌓인 | fatigued, 지친 | weary, 나른한 | lethargic, 무기력한 | listless, 졸린 | sleepy
## 단절 | Disconnected
무감각한 | numb, 거리감이 드는 | detached, 움츠러든 | withdrawn, 냉담한 | aloof, 무관심한 | indifferent, 아무 의욕 없는 | apathetic, 지루한 | bored, 차가운 | cold
## 벅참 | Overloaded
감당하기 벅찬 | overwhelmed, 무력한 | helpless, 쫓기는 | harried, 떨리는 | shaky, 불안해 흔들리는 | unnerved, 속상한 | upset
## 그 밖에 | Other
질투 나는 | jealous, 역겨운 | disgusted, 거부감이 드는 | repelled, 충격받은 | shocked, 화들짝 놀란 | startled, 아련한 | wistful, 내키지 않는 | reluctant`,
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
