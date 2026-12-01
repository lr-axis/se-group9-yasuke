# Test log

Ben Gorman (26 Nov): "Test both expected and unexpected interactions." Automated tests: `cd server && npm test`.

| ID | What we tested | Steps | Expected | Result | Requirement |
|---|---|---|---|---|---|
| T1 | Known question | Type "who are you?" | Yasuke introduces himself | Pass (automated) | FR1.1 |
| T2 | Nonsense input | Type "pizza" | In-character fallback with suggestions | Pass (automated) | FR1.2 |
| T3 | Locked topic | Ask about Honno-ji at the start | "Learn more first" hint | Pass (automated) | FR2.1 |
| T4 | Empty message | POST an empty message | 400 with friendly error | Pass (automated) | NFR |
| T5 | Phone layout | 390px wide screen | Chat readable, no sideways scroll | Pass (screenshot 1 Dec) | NFR1.1 |
