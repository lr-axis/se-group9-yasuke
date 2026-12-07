# Test log

Ben Gorman (26 Nov): "Test both expected and unexpected interactions." Automated tests: `cd server && npm test`.

| ID | What we tested | Steps | Expected | Result | Requirement |
|---|---|---|---|---|---|
| T1 | Known question | Type "who are you?" | Yasuke introduces himself | Pass (automated) | FR1.1 |
| T2 | Nonsense input | Type "pizza" | In-character fallback with suggestions | Pass (automated) | FR1.2 |
| T3 | Locked topic | Ask about Honno-ji at the start | "Learn more first" hint | Pass (automated) | FR1.5 |
| T4 | Empty message | POST an empty message | 400 with friendly error | Pass (automated) | FR3.3 |
| T5 | Phone layout | 390px wide screen | Chat readable, no sideways scroll | Pass (screenshot 1 Dec) | NFR1.1 |
| T6 | Phone layout at 375px (NFR1.1) | DevTools device mode, 375 × 584, sent a message | No horizontal page scroll; all content readable | Pass. Note: suggestion chips scroll sideways within their row, so the third chip is partly hidden | NFR1.1 |
| T7 | Automated accessibility audit (NFR1.2) | Lighthouse, Accessibility only, Desktop, /chat | No contrast or other automated failures | Pass: score 100/100. 10 manual checks listed, covered by T8 and T10 | NFR1.2 |
| T8 | Keyboard-only use (NFR1.3) | Mouse unused; Tab through page, Enter on a chip, typed question + Enter, Tab to Restart + Enter | Every control reachable and usable, focus always visible | Pass: all controls reachable in logical order with visible focus outline | NFR1.3 |
| T11 | Reply time on deployed site (NFR2.1) | Live site, DevTools Network tab, 5 different questions, Time column for each POST /api/chat | Each reply under 1000 ms | Pass: 126–146 ms, mean 136 ms; all 200 OK | NFR2.1 |
| T9 | Target size (NFR1.4) | DevTools inspect tool, hover each control | All interactive targets ≥ 44 × 44 CSS px | Pass: smallest is Restart at 44 × 44; Send 56 × 48; chips 142 × 44. Chip text contrast measured at 7.09:1 (exceeds AA 4.5:1). Send shows as not focusable while disabled (empty input), as intended | NFR1.4 |
| T10 | Screen reader (NVDA) (NFR1.5) | NVDA on, Tab to text box, typed "who are you", Enter | Status and reply announced automatically | Pass: NVDA announced "Yasuke is speaking" / "Yasuke is thinking", then read the reply without manual navigation | NFR1.5 |