# Voice Architecture (Planned)

- **Input:** Wispr Flow through standard supported text inputs (no private API reverse-engineering).
- **Parsing:** Deterministic contextual language parser supporting English, Hindi, and Hinglish instructions.
- **No Mandatory LLM:** Gemini, OpenAI, or external LLMs are not required.
- **Ambiguity & Confirmation:** Ambiguous instructions require clarification; unconfirmed instructions never mutate the ledger.
- **Disclosure:** Wispr Flow is an external speech-processing service requiring internet connectivity.
