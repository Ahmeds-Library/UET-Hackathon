import { describe, it, expect } from "vitest";
import {
  buildSpeechTranscript,
  countSubstantiveWords,
  shouldAutoSubmitRecognitionAnswer,
  MIN_WORDS_FOR_AUTO_ADVANCE,
  VAD_AUTO_ADVANCE_GRACE_MS,
  RECOGNITION_SILENCE_AUTO_SUBMIT_MS,
  VOICE_AUTO_ADVANCE_SILENCE_MS,
} from "./LiveInterview";

describe("Fallback SpeechRecognition transcript building", () => {
  it("accumulates final segments in order and keeps interim separate", () => {
    const { finalText, interimText } = buildSpeechTranscript([
      { transcript: "I built a REST API", isFinal: true },
      { transcript: "using Node and Postgres", isFinal: true },
      { transcript: "and then I added cach", isFinal: false },
    ]);
    expect(finalText).toBe("I built a REST API using Node and Postgres");
    expect(interimText).toBe("and then I added cach");
  });

  it("rebuilding from the full result list never duplicates phrases", () => {
    // Simulates successive recognition events: each event re-sends the
    // complete result list with the interim hypothesis growing. The old
    // resultIndex-append logic duplicated the interim on every event.
    const event1 = buildSpeechTranscript([
      { transcript: "I used React", isFinal: false },
    ]);
    const event2 = buildSpeechTranscript([
      { transcript: "I used React hooks", isFinal: false },
    ]);
    const event3 = buildSpeechTranscript([
      { transcript: "I used React hooks", isFinal: true },
      { transcript: "for state", isFinal: false },
    ]);
    expect(event1.interimText).toBe("I used React");
    expect(event2.interimText).toBe("I used React hooks");
    expect(event3.finalText).toBe("I used React hooks");
    expect(event3.interimText).toBe("for state");
  });

  it("skips empty segments", () => {
    const { finalText, interimText } = buildSpeechTranscript([
      { transcript: "  ", isFinal: true },
      { transcript: "", isFinal: false },
    ]);
    expect(finalText).toBe("");
    expect(interimText).toBe("");
  });
});

describe("Substantive word counting", () => {
  it("does not count pure fillers", () => {
    expect(countSubstantiveWords("hmm um uh")).toBe(0);
    expect(countSubstantiveWords("hmmmm ummm")).toBe(0);
    expect(countSubstantiveWords("I designed the schema")).toBe(4);
    expect(countSubstantiveWords("um, I used indexes, uh, for speed")).toBe(5);
  });

  it("handles empty input", () => {
    expect(countSubstantiveWords("")).toBe(0);
  });
});

describe("Recognition auto-submit decision", () => {
  it("submits a substantive answer at or above the minimum word count", () => {
    expect(MIN_WORDS_FOR_AUTO_ADVANCE).toBe(3);
    expect(shouldAutoSubmitRecognitionAnswer("I used React hooks")).toBe(true);
    expect(
      shouldAutoSubmitRecognitionAnswer(
        "I built a REST API using Node and Postgres with proper indexing"
      )
    ).toBe(true);
  });

  it("does not submit short or filler-only transcripts", () => {
    expect(shouldAutoSubmitRecognitionAnswer("yes")).toBe(false);
    expect(shouldAutoSubmitRecognitionAnswer("hmm um uh")).toBe(false);
    expect(shouldAutoSubmitRecognitionAnswer("")).toBe(false);
    expect(shouldAutoSubmitRecognitionAnswer("theek hai")).toBe(false);
  });
});

describe("Auto-detection timing constants", () => {
  it("VAD grace is shorter than the transcript-silence backstop", () => {
    expect(VAD_AUTO_ADVANCE_GRACE_MS).toBe(900);
    expect(VAD_AUTO_ADVANCE_GRACE_MS).toBeLessThan(VOICE_AUTO_ADVANCE_SILENCE_MS);
  });

  it("recognition silence window is 2500ms", () => {
    expect(RECOGNITION_SILENCE_AUTO_SUBMIT_MS).toBe(2500);
  });
});
