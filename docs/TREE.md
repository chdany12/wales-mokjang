# Gap tree: Is the 목장 website ready for 목원 to use?

Board: https://claude.ai/artifact/AEDW9LiNDmKHfRXUgkRizx (page 1: by priority, the tree; page 2 "By section": the same leaf boxes grouped by their Section line, a view only)

States, shown on the board by colour: `open` (yellow) ours to do; `pending` (blue) waiting on someone else; `closed` (green) answered or fixed.

Priorities, in order: 1 Visual, 2 No bugs (every button works), 3 Ease of use.

- **A** Is the 목장 website ready for 목원 to use? `open`
  Phone-first, only our 목장 knows the link
  From: No file (chat, 2026-12-06)
  - **A-1** Visual: does it look good on a phone? `open`
    Priority 1
    From: No file (chat, 2026-12-06)
    - **A-1a** Is the title page appealing, not AI-like? `open`
      Cover + whales + pasture; colours follow the sermon
      From: mokjang-site/taste/cs-lewis-covers/
      Section: 전체 공통
    - **A-1b** Does 약속문 scroll and read clearly? `open`
      Real 12 items in, KO + EN; scrolls to the end
      From: mokjang-site/content.js
      Section: 약속문
    - **A-1c** Does the 칼럼 page read clearly? `open`
      Built; this week's 칼럼 is in, KO + EN paired
      From: mokjang-site/index.html
      Section: 칼럼
    - **A-1d** Does the 본문 page read clearly? `open`
      Real text in; Message's grouped verses pair too
      From: mokjang-site/index.html
      Section: 본문
    - **A-1e** Are 찬양 chords readable at arm's length? `open`
      Bold crimson chords, font size buttons
      From: mokjang-site/index.html
      Section: 찬양
    - **A-1f** Does the 설교요약 page read clearly? `open`
      Headings + bullets, KO/EN paired
      From: mokjang-site/index.html
      Section: 설교요약
    - **A-1g** Do the 선교 page and PDF read clearly? `open`
      Nov letter + PDF in; EN is a draft
      From: mokjang-site/content.js
      Section: 선교
  - **A-2** No bugs: does every page and button work? `open`
    Priority 2
    From: No file (chat, 2026-12-06)
    - **A-2a** Does any page break? `open`
      Checked 375×812 + landscape; no console errors
      From: mokjang-site/index.html
      Section: 전체 공통
    - **A-2b** Are all six sections there? `closed`
      Yes: 칼럼 added, all six on the home page
      From: mokjang-site/index.html
      Section: 전체 공통
    - **A-2c** Do all pages have KR/ENG buttons? `open`
      Home and 찬양 pages have none
      From: mokjang-site/index.html
      Section: 전체 공통
    - **A-2d** Does 본문 show 새번역 / NIV / Message? `closed`
      Yes: all three pasted from bible.com, paired
      From: mokjang-site/index.html
      Section: 본문
    - **A-2e** Do all 찬양 buttons work? `open`
      Key, 가−/가+, 코드, 2단, 펼치기, auto-scroll
      From: mokjang-site/index.html
      Section: 찬양
    - **A-2f** Do 화면 켜두기 and 복사 work on real phones? `open`
      Live on https now; still to try on a real phone
      From: mokjang-site/index.html
      Section: 전체 공통
  - **A-3** Ease of use for everyone, not just me? `open`
    Priority 3
    From: No file (chat, 2026-12-06)
    - **A-3a** 찬양: all lyrics + chords on one screen? `open`
      Sample song already cut at Bridge on 375×812
      From: mokjang-site/index.html
      Section: 찬양
    - **A-3b** Can non-tech people (no Claude) update? `open`
      Google Sheet edits show on the site; content.js is the fallback
      From: https://docs.google.com/spreadsheets/d/1olXkC_OOzZz47mnubDxLfMil4LWHRnlKz5FVZ19NdTQ/edit
      - **A-3b1** 칼럼 person: easy KO + EN update? `open`
        Sheet 번역 tab: KO and EN side by side
        From: mokjang-site/content.js
        Section: 칼럼
      - **A-3b2** 설교요약 person: editable version / portal? `open`
        Sheet 번역 tab, 설교 요약 row
        From: No file (chat, 2026-12-06)
        Section: 설교요약
      - **A-3b3** 찬양 person: paste chords from UG easily? `open`
        edit.html: paste, preview, copy a row into the sheet
        From: mokjang-site/content.js
        Section: 찬양
      - **A-3b4** 본문 person: paste 새번역/NIV/Message easily? `open`
        Sheet 기본 tab, one verse per line
        From: mokjang-site/content.js
        Section: 본문
      - **A-3b5** 선교 person: news + PDF + translation monthly? `open`
        Text in the sheet; the PDF still needs a git push
        From: mokjang-site/content.js
        Section: 선교
      - **A-3b6** 약속문: who updates it, and how often? `open`
        Rarely changes; owner unknown
        From: No file (chat, 2026-12-06)
        Section: 약속문
      - **A-3b7** Can a chosen few fix AI translations? `open`
        Invite them to the sheet; 확인됨 hides the draft note
        From: https://docs.google.com/spreadsheets/d/1olXkC_OOzZz47mnubDxLfMil4LWHRnlKz5FVZ19NdTQ/edit
        Section: 전체 공통
    - **A-3c** Can 목원 open it in one tap, no login? `closed`
      Yes: chdany12.github.io/wales-mokjang
      From: https://github.com/chdany12/wales-mokjang
      Section: 전체 공통
