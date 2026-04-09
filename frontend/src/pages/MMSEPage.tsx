import { useCallback, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import { uploadAudio } from "../api/audio";
import { ApiError } from "../api/request";
import ScoreSelector from "../components/questionnaire/ScoreSelector";
import { useAppState } from "../hooks/useAppState";
import { useAudioRecorder } from "../hooks/useAudioRecorder";

type MMSEScoreKey =
  | "time0"
  | "time1"
  | "time2"
  | "time3"
  | "time4"
  | "place"
  | "memory"
  | "calculate"
  | "recall"
  | "language"
  | "repeat"
  | "command"
  | "reading"
  | "sentence"
  | "picture";

type MMSEScores = Record<MMSEScoreKey, number | null>;

const SCORE_META: Array<{ key: MMSEScoreKey; label: string; max: number; hint?: string }> = [
  { key: "time0", label: "1. This year is?", max: 1 },
  { key: "time1", label: "2. Today is what day of month?", max: 1 },
  { key: "time2", label: "3. Current month?", max: 1 },
  { key: "time3", label: "4. Current season?", max: 1 },
  { key: "time4", label: "5. Day of week?", max: 1 },
  { key: "place", label: "6. Orientation to place (province/city/hospital/department/floor)", max: 5 },
  { key: "memory", label: "7. Immediate memory recall score", max: 3, hint: "Play audio once, then repeat." },
  { key: "calculate", label: "8. Serial subtraction from 100 by 7", max: 5 },
  { key: "recall", label: "9. Delayed recall score", max: 3 },
  { key: "language", label: "10. Naming objects (watch + pen)", max: 2 },
  { key: "repeat", label: "11. Sentence repetition", max: 1, hint: "Play audio once, then repeat." },
  { key: "command", label: "12. Three-step command execution", max: 3, hint: "Play command audio once." },
  { key: "reading", label: "13. Reading and follow instruction", max: 1 },
  { key: "sentence", label: "14. Write a complete sentence", max: 1 },
  { key: "picture", label: "15. Copy the sample figure", max: 1 },
];

const createInitialScores = (): MMSEScores =>
  SCORE_META.reduce((acc, item) => ({ ...acc, [item.key]: null }), {} as MMSEScores);

const MMSEPage = () => {
  const navigate = useNavigate();
  const recorder = useAudioRecorder();
  const { state, setCollectorTask, setLoading } = useAppState();

  const [scores, setScores] = useState<MMSEScores>(() => createInitialScores());
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showRule, setShowRule] = useState(true);

  const testDate = useMemo(() => new Date().toISOString().slice(0, 10), []);
  const timerText = useMemo(() => {
    const min = String(Math.floor(recorder.elapsedSeconds / 60)).padStart(2, "0");
    const sec = String(recorder.elapsedSeconds % 60).padStart(2, "0");
    return `${min}:${sec}`;
  }, [recorder.elapsedSeconds]);

  const isCompleted = useMemo(() => Object.values(scores).every((score) => score !== null), [scores]);
  const totalScore = useMemo(
    () => Object.values(scores).reduce<number>((sum, current) => sum + (current ?? 0), 0),
    [scores],
  );

  const onScoreChange = useCallback((key: MMSEScoreKey, next: number) => {
    setScores((prev) => ({ ...prev, [key]: next }));
  }, []);

  const start = useCallback(async () => {
    setError("");
    setSuccess("");
    await recorder.startRecording();
    setCollectorTask({
      status: "recording",
      testType: "mmse",
      duration: 0,
      startTime: new Date().toISOString(),
    });
  }, [recorder, setCollectorTask]);

  const stop = useCallback(() => {
    recorder.stopRecording();
    setCollectorTask({
      status: "stopped",
      testType: "mmse",
      duration: recorder.elapsedSeconds,
      startTime: recorder.startedAt,
    });
  }, [recorder, setCollectorTask]);

  const submit = useCallback(async () => {
    if (!recorder.audioBlob) {
      setError("Please record audio before submitting.");
      return;
    }
    if (!isCompleted) {
      setError("Please complete all score items first.");
      return;
    }

    setError("");
    setSuccess("");
    setLoading(true);
    setCollectorTask({ status: "uploading", testType: "mmse" });

    const formData = new FormData();
    formData.append("testType", "mmse");
    formData.append("testDate", testDate);
    formData.append("startTime", recorder.startedAt || new Date().toISOString());
    formData.append("totalScore", String(totalScore));
    formData.append("audio", recorder.audioBlob, `mmse-${Date.now()}.wav`);
    if (state.auth.user?.id) formData.append("userId", state.auth.user.id);

    try {
      await uploadAudio(formData);
      setSuccess("MMSE submitted successfully.");
      setCollectorTask({
        status: "completed",
        testType: "mmse",
        duration: recorder.elapsedSeconds,
        startTime: recorder.startedAt,
      });
      navigate("/mmse/submit", { replace: true });
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Submit failed.");
      setCollectorTask({ status: "failed", testType: "mmse" });
    } finally {
      setLoading(false);
    }
  }, [
    isCompleted,
    navigate,
    recorder.audioBlob,
    recorder.elapsedSeconds,
    recorder.startedAt,
    setCollectorTask,
    setLoading,
    state.auth.user?.id,
    testDate,
    totalScore,
  ]);

  return (
    <div className="questionnaire-shell">
      <aside className="questionnaire-side panel-card">
        <h2>MMSE Recording</h2>
        <p>
          Start recording before assessment, complete the score form, then stop and submit audio with the calculated
          score.
        </p>
        <div className="timer-line">Recording: {timerText}</div>
        <audio controls src={recorder.audioUrl} className="audio-player" style={{ display: recorder.audioUrl ? "block" : "none" }} />
        <div className="btn-row">
          <button className="primary-btn" type="button" onClick={() => void start()} disabled={recorder.isRecording}>
            Start
          </button>
          <button className="primary-btn" type="button" onClick={stop} disabled={!recorder.isRecording}>
            Stop
          </button>
          <button className="primary-btn" type="button" onClick={() => void submit()} disabled={recorder.isRecording}>
            Submit All
          </button>
        </div>
        <p className="score-line">Today: {testDate}</p>
        <p className="score-line">Total Score: {totalScore}</p>
        <div className="btn-row">
          <button className="ghost-btn" type="button" onClick={() => setShowRule((prev) => !prev)}>
            {showRule ? "Hide Rule" : "Show Rule"}
          </button>
        </div>
        {showRule && (
          <p className="muted-text">
            Rule: record once, fill all score items, then submit. Audio and form score will be uploaded together.
          </p>
        )}
        {error && <p className="error-text">{error}</p>}
        {success && <p className="success-text">{success}</p>}
      </aside>

      <section className="questionnaire-main panel-card">
        <h2>MMSE Score Sheet</h2>
        <div className="question-list">
          {SCORE_META.map((item) => (
            <div className="question-row" key={item.key}>
              <label>{item.label}</label>
              {item.hint && <p className="muted-text">{item.hint}</p>}
              {item.key === "memory" && <audio controls src="/static/radio/things.mp3" className="mini-audio" />}
              {item.key === "repeat" && <audio controls src="/static/radio/follow.mp3" className="mini-audio" />}
              {item.key === "command" && <audio controls src="/static/radio/command.mp3" className="mini-audio" />}
              {item.key === "language" && (
                <div className="mmse-image-row">
                  <img src="/static/img/watch.png" alt="watch" />
                  <img src="/static/img/pen.png" alt="pen" />
                </div>
              )}
              {item.key === "reading" && <p className="reading-tip">Please close your eyes.</p>}
              {item.key === "picture" && <img src="/static/img/example.png" alt="example shape" className="sample-image" />}
              <ScoreSelector
                name={item.key}
                max={item.max}
                value={scores[item.key]}
                onChange={(next) => onScoreChange(item.key, next)}
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default MMSEPage;
