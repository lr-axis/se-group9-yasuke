# How we work (read this first)

**Why this matters:** 30% of our mark is "software engineering practice", and the marker reads our GitHub history to see how we worked and who did what. Our individual contribution forms are checked against it. Using GitHub properly is marks for everyone, and it protects your own mark.

## The five steps for every piece of work

```mermaid
flowchart LR
    I["1. Issue<br/>describe the task"] --> B["2. Branch<br/>your own copy to work in"]
    B --> C["3. Commits<br/>small saves with clear messages"]
    C --> P["4. Pull request<br/>ask to merge into main"]
    P --> R["5. Review<br/>a teammate checks and approves"]
    R --> M["Merged into main"]
```

**Never push straight to `main`.** Everything goes through a pull request, so every change has a review.

## 1. Issues: the to-do list

An **issue** is one task or one bug, written down on GitHub. It answers: what needs doing, why, and how we know it is done.

**Make an issue when:**
- you are about to start any task (a feature, a page, 10 new Yasuke answers, a test, a report section)
- you find a bug
- the team makes a decision worth remembering (label it `decision`)

**How:** go to the **Issues** tab, click **New issue**, pick a template (Feature, Bug or Content), fill it in, and assign it to yourself. Then drag it to **In progress** on the **Projects** board.

```mermaid
flowchart LR
    T["To do"] --> D["In progress"] --> R["In review"] --> X["Done"]
```

## 2. Branches: your own workspace

```bash
git checkout main
git pull                                  # get everyone's latest work
git checkout -b feature/12-yasuke-weapons # name it after the issue number
```

## 3. Commits: small saves

```bash
git add .
git commit -m "Add 5 intents about Yasuke's weapons (#12)"
git push -u origin feature/12-yasuke-weapons
```

Good messages say what changed: "Add typing indicator to MessageLog (#8)". Bad: "stuff", "fix", "update". Put the issue number in brackets so the commit links to the issue.

## 4. Pull requests: ask to merge

On GitHub, click **Compare & pull request**. In the description write what you changed and `Closes #12`, which closes the issue automatically when merged. Ask a teammate to review.

## 5. Reviews: check each other

Open the pull request, click **Files changed**, read it, leave at least one real comment (a question, a suggestion, or what you liked), then **Approve**. The author merges. Run `npm test` in `server/` before approving anything that touches the server.

## Getting your change onto the live app
The live app (https://se-group9-yasuke.vercel.app) does not update by itself when you merge. After your pull request is merged, message the group and Luca publishes it.

## If two people changed the same lines (merge conflict)

GitHub shows `<<<<<<<`, `=======`, `>>>>>>>` around both versions. Keep the right version, delete the markers, commit. Pull from `main` often and conflicts stay rare.

## Ground rules
- Work under **your own** GitHub account, so your contribution shows.
- Commit little and often, every session, not one big upload at the end.
- Every pull request gets a review from someone else.
- Write down decisions (why we chose X over Y) in an issue labelled `decision`; they go straight into the report.
- Log any AI use in `docs/ai-use.md` (date, tool, what for, what you checked).
- Keep your own line in `docs/contribution-log.md` each session; it makes the contribution form easy.
