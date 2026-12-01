# User stories and requirements

Owner: (requirements and report owner). Ben Gorman (26 Nov): "If you've not got any user stories, that's a bad sign." Write these FIRST; they drive the design.

## Who is it for? (context of use)
- Target users: (for example GCSE or A level history students studying Japan or global history; museum visitors; curious adults)
- Their goal:
- Where and on what device:
- What they get that reading Wikipedia does not:

## User stories
Format: As a [user], I want [goal] so that [reason].

| ID | User story | Priority (MoSCoW) |
|---|---|---|
| US1 | As a history student, I want to ask Yasuke about his life in my own words so that I learn by conversation rather than reading. | Must |
| US2 | | |

## Functional requirements

| ID | Requirement | Priority | Rationale | How we verify |
|---|---|---|---|---|
| FR1.1 | The user can type a message and receive an in-character reply. | Must | Core experience | API test, manual test |
| FR1.2 | Unrecognised messages receive an in-character fallback with suggested questions. | Must | Handles unexpected input | Unit test |
| FR2.1 | Some topics unlock only after earlier topics are explored. | Should | Earlier choices shape later options | Unit test |

## Non-functional requirements

| ID | Requirement | Priority | Rationale | How we verify |
|---|---|---|---|---|
| NFR1.1 | Usable on a 375px-wide phone screen with no horizontal scrolling. | Must | Context of use | Manual test, screenshot |
| NFR2.1 | Text contrast meets WCAG 2.2 AA (4.5:1). | Should | Accessibility | Contrast checker |
| NFR3.1 | Replies appear within 1 second on a normal connection. | Should | Chat apps feel instant | Manual timing |
