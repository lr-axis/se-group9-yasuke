# Design decisions

Record each significant decision: what we chose, the alternatives, and why. Lift these straight into the report.

| Date | Decision | Alternatives considered | Why |
|---|---|---|---|
| 2026-12-01 | Figure: Yasuke | Shackleton, Richard III, Ching Shih, Robert Johnson | Group vote |
| 2026-12-01 | Conversation: free typing plus suggested questions, matched to intents in our own JSON | Buttons only (guided), LLM as core (not allowed) | Mixes exploration with guidance; meets the brief and Ben Gorman's 26 Nov flow |
| 2026-12-01 | Unlocking topics via a "knowledge" state | Linear script | Earlier choices shape what opens next |
| 2026-12-01 | Matching hidden behind one function, `matchIntent` | Matching spread through the controller | Information hiding (week 10): the algorithm can be replaced without touching anything else |
