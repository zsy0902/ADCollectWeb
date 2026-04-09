import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import { uploadAudio } from "../api/audio";
import { ApiError } from "../api/request";
import ScoreSelector from "../components/questionnaire/ScoreSelector";
import { useAppState } from "../hooks/useAppState";
import { useAudioRecorder } from "../hooks/useAudioRecorder";

type MoCAScoreKey =
  | "execute0"
  | "execute1"
  | "execute2"
  | "named"
  | "attention0"
  | "attention1"
  | "attention2"
  | "repeat"
  | "fluency"
  | "abstract"
  | "recall"
  | "orientation";

type MoCAScores = Record<MoCAScoreKey, number | null>;

const SCORE_META: Array<{ key: MoCAScoreKey; label: string; max: number; hint?: string }> = [
  { key: "execute0", label: "1. Trail making", max: 1 },
  { key: "execute1", label: "2. Copy cube", max: 1 },
  { key: "execute2", label: "3. Draw clock (11:10)", max: 3 },
  { key: "named", label: "4. Naming animals", max: 3 },
  { key: "attention0", label: "5. Digit span (forward/backward)", max: 2 },
  { key: "attention1", label: "6. Tap when hearing letter A", max: 1 },
  { key: "attention2", label: "7. Serial subtraction", max: 3 },
  { key: "repeat", label: "8. Sentence repetition", max: 2 },
  { key: "fluency", label: "9. Verbal fluency in 60 seconds", max: 1 },
  { key: "abstract", label: "10. Abstraction", max: 2 },
  { key: "recall", label: "11. Delayed recall", max: 5 },
  { key: "orientation", label: "12. Orientation", max: 6 },
];

const createInitialScores = (): MoCAScores =>
  SCORE_META.reduce((acc, item) => ({ ...acc, [item.key]: null }), {} as MoCAScores);

const MoCAPage = () => {
  const navigate = useNavigate();
  const recorder = useAudioRecorder();
  const { state, setCollectorTask, setLoading } = useAppState();

  const [scores, setScores] = useState<MoCAScores>(() => createInitialScores());
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [fluencySeconds, setFluencySeconds] = useState(60);
  const [fluencyRunning, setFluencyRunning] = useState(false);

  const testDate = useMemo(() => new Date().toISOString().slice(0, 10), []);
  const timerText = useMemo(() => {
    const min = String(Math.floor(recorder.elapsedSeconds / 60)).padStart(2, "0");
    const sec = String(recorder.elapsedSeconds % 60).padStart(2, "0");
    return `${min}:${sec}`;
  }, [recorder.elapsedSeconds]);

  const fluencyText = useMemo(() => {
    const min = String(Math.floor(fluencySeconds / 60)).padStart(2, "0");
    const sec = String(fluencySeconds % 60).padStart(2, "0");
    return `${min}:${sec}`;
  }, [fluencySeconds]);

  const isCompleted = useMemo(() => Object.values(scores).every((score) => score !== null), [scores]);
  const totalScore = useMemo(
    () => Object.values(scores).reduce<number>((sum, current) => sum + (current ?? 0), 0),
    [scores],
  );

  useEffect(() => {
    if (!fluencyRunning) return undefined;
    if (fluencySeconds <= 0) {
      setFluencyRunning(false);
      return undefined;
    }
    const timer = window.setInterval(() => {
      setFluencySeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [fluencyRunning, fluencySeconds]);

  const onScoreChange = useCallback((key: MoCAScoreKey, next: number) => {
    setScores((prev) => ({ ...prev, [key]: next }));
  }, []);

  const start = useCallback(async () => {
    setError("");
    setSuccess("");
    await recorder.startRecording();
    setCollectorTask({
      status: "recording",
      testType: "moca",
      duration: 0,
      startTime: new Date().toISOString(),
    });
  }, [recorder, setCollectorTask]);

  const stop = useCallback(() => {
    recorder.stopRecording();
    setCollectorTask({
      status: "stopped",
      testType: "moca",
      duration: recorder.elapsedSeconds,
      startTime: recorder.startedAt,
    });
  }, [recorder, setCollectorTask]);

  const startFluencyTimer = useCallback(() => {
    setFluencySeconds(60);
    setFluencyRunning(true);
  }, []);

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
    setCollectorTask({ status: "uploading", testType: "moca" });

    const formData = new FormData();
    formData.append("testType", "moca");
    formData.append("testDate", testDate);
    formData.append("startTime", recorder.startedAt || new Date().toISOString());
    formData.append("totalScore", String(totalScore));
    formData.append("audio", recorder.audioBlob, `moca-${Date.now()}.wav`);
    if (state.auth.user?.id) formData.append("userId", state.auth.user.id);

    try {
      await uploadAudio(formData);
      setSuccess("MoCA submitted successfully.");
      setCollectorTask({
        status: "completed",
        testType: "moca",
        duration: recorder.elapsedSeconds,
        startTime: recorder.startedAt,
      });
      navigate("/moca/submit", { replace: true });
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Submit failed.");
      setCollectorTask({ status: "failed", testType: "moca" });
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
        <h2>MoCA Recording</h2>
        <p>Start recording before questionnaire, finish the score form, then submit all data together.</p>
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
        <div className="timer-line">Fluency Countdown: {fluencyText}</div>
        <button className="ghost-btn" type="button" onClick={startFluencyTimer} disabled={fluencyRunning}>
          Start 60s Timer
        </button>
        <p className="score-line">Today: {testDate}</p>
        <p className="score-line">Total Score: {totalScore}</p>
        {error && <p className="error-text">{error}</p>}
        {success && <p className="success-text">{success}</p>}
      </aside>

      <section className="questionnaire-main panel-card">
        <h2>MoCA Score Sheet</h2>
        <div className="question-list">
          {SCORE_META.map((item) => (
            <div className="question-row" key={item.key}>
              <label>{item.label}</label>
              {item.hint && <p className="muted-text">{item.hint}</p>}
              {item.key === "execute0" && <img src="/static/img/draw0.png" alt="trail making sample" className="sample-image" />}
              {item.key === "execute1" && <img src="/static/img/draw1.png" alt="cube sample" className="sample-image" />}
              {item.key === "named" && (
                <div className="animal-image-grid">
                  <img src="/static/img/named0.png" alt="animal 1" />
                  <img src="/static/img/named1.png" alt="animal 2" />
                  <img src="/static/img/named2.png" alt="animal 3" />
                </div>
              )}
              {item.key === "attention0" && (
                <div className="audio-stack">
                  <audio controls src="/static/radio/digit0.mp3" className="mini-audio" />
                  <audio controls src="/static/radio/digit1.mp3" className="mini-audio" />
                </div>
              )}
              {item.key === "attention1" && <audio controls src="/static/radio/digits.mp3" className="mini-audio" />}
              {item.key === "repeat" && (
                <div className="audio-stack">
                  <audio controls src="/static/radio/repeat0.mp3" className="mini-audio" />
                  <audio controls src="/static/radio/repeat1.mp3" className="mini-audio" />
                </div>
              )}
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

export default MoCAPage;
