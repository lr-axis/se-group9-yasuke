# User stories and requirements

Owner: (requirements and report owner). Ben Gorman (26 Nov): "If you've not got any user stories, that's a bad sign." Write these FIRST; they drive the design.

## Who is it for? (context of use)
- Target users: secondary-school history learners (ages 14 to 18) studying Japan or global history, and curious adults.
- Their goal: understand who Yasuke was and what the sources can and cannot tell us about him.
- Where and on what device: a phone at home or in class, or a school desktop.
- What they get that reading Wikipedia does not: they hear the story from Yasuke in order, later topics such as Honno-ji open only once the context is understood, and he is honest when the record is silent.

## User stories
Format: As a [user], I want [goal] so that [reason].

| ID | User story | Priority (MoSCoW) |
|---|---|---|
| US1 | As a history student, I want to ask Yasuke about his life in my own words so that I learn by conversation rather than reading. | Must |
| US2 | As a learner who does not know what to ask, I want suggested questions so that I am never stuck. | Must |
| US3 | As a learner, I want Yasuke to respond in character when I type something he does not understand so that the conversation keeps going. | Must |
| US4 | As a learner, I want later events such as Honno-ji to open only after I have explored the background so that I follow the story in order. | Should |
| US5 | As a phone user, I want the chat to fit my screen with large tap targets so that I can use it one-handed. | Must |
| US6 | As a keyboard or screen-reader user, I want every control reachable and every reply announced so that I am not excluded. | Should |
| US7 | As a teacher, I want Yasuke to say when the historical sources are uncertain so that students learn to question evidence. | Should |
| US8 | As a learner, I want to see my progress through his story on a timeline so that I know what is left to discover. | Could |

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
