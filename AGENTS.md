## Product
## Current stage
Pilot OS is currently a usable internal alpha in the configured development environment.
Core loop:
Today input -> structured draft -> save -> logs -> weekly review

## Current MVP scope
- Today page
- Structured draft preview
- Save log to localStorage
- Log Stream reads recent saved logs
- Weekly Review reads saved logs

## Current working flow
- anonymous sign-in with Firebase Auth
- capture by text or browser speech recognition
- generate structured draft
- save log to Firestore
- read logs in Logs view
- summarize logs in Weekly Review


---

## Current voice architecture
Pilot OS currently uses the A-route voice pipeline:

audio input -> STT -> raw notes -> structured log draft -> preview -> save

## Speech-to-text
- Default STT provider: Groq `whisper-large-v3-turbo`
- STT is responsible only for transcription into raw notes
- STT provider logic must stay behind a `transcribeAudio()` abstraction
- Do not hard-code STT provider details into UI components

## Log structuring
- Structured log generation is handled by a separate LLM layer
- The structuring layer must convert raw notes into the shared `DailyLog` schema
- The structuring layer should return strict JSON / typed data, not free-form prose
- Do not mix transcription logic with structuring logic

## Product modes
Current mode:
- Dictation mode: user speaks, system transcribes, then generates a structured daily log

Future mode:
- Voice agent mode: direct voice interaction with follow-up questions and tool use

---

## Architecture rule
The current dictation pipeline must remain compatible with a future direct voice agent interface.
The `DailyLog` schema and save layer should be shared by both modes.

## Current non-goals
- No production-grade direct voice agent yet
- No broad UI redesign tied to STT provider migration
- No coupling between provider-specific STT code and business logic


## Non-goals for now
- Do not claim local-first fallback unless it is actually wired
- Do not claim production-grade speech reliability
- Do not broaden product scope before UX stabilizes

## Source of truth
- DailyLog type is the core data contract
- Use one draft-generation path only
- Use one weekly review implementation only
- Prefer minimal local-first persistence

## Tech stack
- Next.js
- TypeScript
- Tailwind
- localStorage for current MVP persistence

## Engineering rules
- Keep changes small and modular
- Do not change UI layout/styling unless explicitly requested
- Do not add dependencies unless necessary
- No unrelated cleanup in focused PRs
- Reuse existing types and utilities when possible

## Validation
Run after each focused change:
- npm run lint
- npm run test

## Agent roles
- Planner: break work into smallest MVP-safe tasks
- Implementer: make one focused change only
- Reviewer: check scope creep, data flow, and regression risks

## Current priorities
1. tighten UX and interaction details
2. improve error messages and recovery paths
3. clean unused legacy modules
4. keep docs aligned with actual runtime behavior

## Current blockers
- App is not usable out-of-the-box because Firebase env vars are empty
- localLogs.ts exists but is not part of the active app flow
- No single persistence strategy is enforced yet
## Update rule
Whenever architecture or workflow changes, update this file in the same PR.