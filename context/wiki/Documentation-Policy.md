[[English|Documentation-Policy]] | [[Русский|Documentation-Policy-RU]]

# Documentation Policy

## Three sections

| Section | Question |
|---|---|
| Architecture | How does the system work now? |
| Engineering Decisions | What was decided, why, and with which constraints? |
| Research | What is being explored or proposed? |

README is a short entry point and quick start, not a Wiki duplicate.
A ticket specifies work; it is not evidence of completion.

## Accuracy

Current architecture pages name the inspected commit, components, contracts and
known limitations. Distinguish implemented, isolated experiment, accepted but not
implemented, proposed and historical. State how a claim was checked.
A build smoke test is not a UI test or a proof of the model.

## Sources and publication

- `context/wiki/`: editable sources; GitHub Wiki is the published copy.
- `docs/adr/`: ADR sources; published ADR pages match them.
- Publish source changes on `dev`, copy the same pages to the Wiki and check links.
- Preserve historical page URLs and explain their status.
- Do not delete experiments or history merely to reorganize navigation.

## Languages

Core navigation and new decisions have EN/RU pairs, updated together.
Older material retains its original language, marked in the contents.
Mark stale translations explicitly and link to the current version.

## Change checklist

Update the affected architecture/contract; add an ADR for a new decision.
Check source paths, Wiki links, translation pairs and current-versus-target wording.
Do not introduce competing final plans without naming the authoritative document.
