# Pilot_R1
My pilot project for life self-awareness

## Current status
Pilot OS is currently a usable internal alpha in the configured dev environment.

Working now:
- Firebase anonymous sign-in
- text / browser speech input
- structured daily log draft
- Firestore save/read
- Logs view
- Weekly Review with week-range filtering

Validation:
- lint passed
- test passed
- build passed

## Current voice pipeline
- Frontend records audio
- Backend sends audio to Groq STT using `whisper-large-v3-turbo`
- Transcript is inserted into Raw notes
- A separate LLM converts Raw notes into structured DailyLog fields

## Voice pipeline

Pilot OS currently uses a dictation-to-log voice workflow:

1. Frontend records audio
2. Backend sends audio to Groq STT using `whisper-large-v3-turbo`
3. Transcript is inserted into Raw notes
4. A separate LLM converts Raw notes into structured `DailyLog` fields
5. User reviews the draft and saves it

### Design principle
- STT handles transcription only
- Structuring is handled by a separate LLM layer
- The system is designed to support a future direct voice agent mode without changing the `DailyLog` schema
