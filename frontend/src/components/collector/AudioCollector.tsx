import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import { uploadAudio } from "../../api/audio";
import { ApiError } from "../../api/request";
import { useAppState } from "../../hooks/useAppState";
import { useAudioRecorder } from "../../hooks/useAudioRecorder";

const TEST_TYPE = "pic" as const;

const AudioCollector = () => {
  const { state, setCollectorTask, resetCollectorTask, setLoading } = useAppState();
  const recorder = useAudioRecorder();

  const [testDate, setTestDate] = useState(new Date().toISOString().slice(0, 10));
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showPreview, setShowPreview] = useState(false);

  const timerText = useMemo(() => {
    const min = String(Math.floor(recorder.elapsedSeconds / 60)).padStart(2, "0");
    const sec = String(recorder.elapsedSeconds % 60).padStart(2, "0");
    return `${min}:${sec}`;
  }, [recorder.elapsedSeconds]);

  const resolveDuration = useCallback(() => {
    if (!recorder.startedAt) {
      return recorder.elapsedSeconds;
    }
    const diff = Math.floor((Date.now() - new Date(recorder.startedAt).getTime()) / 1000);
    return Math.max(recorder.elapsedSeconds, diff, 0);
  }, [recorder.elapsedSeconds, recorder.startedAt]);

  useEffect(() => {
    if (recorder.isRecording) {
      setCollectorTask({
        status: "recording",
        testType: TEST_TYPE,
        duration: recorder.elapsedSeconds,
        startTime: recorder.startedAt,
      });
    }
  }, [recorder.elapsedSeconds, recorder.isRecording, recorder.startedAt, setCollectorTask]);

  const start = useCallback(async () => {
    setError("");
    setSuccess("");
    await recorder.startRecording();
    setCollectorTask({
      status: "recording",
      testType: TEST_TYPE,
      duration: 0,
      startTime: new Date().toISOString(),
    });
  }, [recorder, setCollectorTask]);

  const stop = useCallback(() => {
    const duration = resolveDuration();
    recorder.stopRecording();
    setCollectorTask({
      status: "stopped",
      duration,
      startTime: recorder.startedAt,
      testType: TEST_TYPE,
    });
  }, [recorder, resolveDuration, setCollectorTask]);

  const submit = useCallback(async () => {
    if (!recorder.audioBlob) {
      setError("Please finish recording first.");
      return;
    }

    setError("");
    setSuccess("");
    setLoading(true);
    setCollectorTask({ status: "uploading", testType: TEST_TYPE });

    const formData = new FormData();
    formData.append("testType", TEST_TYPE);
    formData.append("testDate", testDate);
    formData.append("startTime", recorder.startedAt || new Date().toISOString());
    formData.append("audio", recorder.audioBlob, `recording-${Date.now()}.wav`);
    if (state.auth.user?.id) formData.append("userId", state.auth.user.id);

    try {
      await uploadAudio(formData);
      setSuccess("Audio uploaded successfully.");
      setCollectorTask({ status: "completed", duration: resolveDuration(), testType: TEST_TYPE });
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Upload failed.");
      setCollectorTask({ status: "failed", testType: TEST_TYPE });
    } finally {
      setLoading(false);
    }
  }, [recorder, resolveDuration, setCollectorTask, setLoading, state.auth.user?.id, testDate]);

  const reset = useCallback(() => {
    recorder.resetRecording();
    resetCollectorTask();
    setSuccess("");
    setError("");
  }, [recorder, resetCollectorTask]);

  return (
    <div className="collector-grid">
      <section className="panel-card">
        <h2>Picture Description Audio Collection</h2>
        <p>Click start recording, observe the image below, and describe what you see.</p>
        <img
          src="/static/img/cookie-theft-picture.png"
          alt="cookie theft"
          className="preview-image"
          onClick={() => setShowPreview(true)}
        />
        <div className="collector-controls">
          <label>
            Test Date
            <input type="date" value={testDate} onChange={(e) => setTestDate(e.target.value)} />
          </label>
        </div>
        <div className="timer-line">Duration: {timerText}</div>
        <div className="btn-row">
          <button className="primary-btn" type="button" onClick={() => void start()} disabled={recorder.isRecording}>
            Start
          </button>
          <button className="primary-btn" type="button" onClick={stop} disabled={!recorder.isRecording}>
            Stop
          </button>
          <button className="primary-btn" type="button" onClick={() => void submit()} disabled={recorder.isRecording}>
            Submit
          </button>
          <button className="ghost-btn" type="button" onClick={reset}>
            Reset
          </button>
        </div>
        {recorder.audioUrl && <audio controls src={recorder.audioUrl} className="audio-player" />}
        {error && <p className="error-text">{error}</p>}
        {success && <p className="success-text">{success}</p>}
      </section>

      <section className="panel-card">
        <h2>Task Status</h2>
        <ul className="task-list">
          <li>Current User: {state.auth.user?.id || "-"}</li>
          <li>Status: {state.collectorTask.status}</li>
          <li>Type: {state.collectorTask.testType}</li>
          <li>Recorded Duration: {state.collectorTask.duration}s</li>
          <li>Start Time: {state.collectorTask.startTime || "-"}</li>
        </ul>
        <div className="btn-row" style={{ marginTop: 12 }}>
          <Link className="primary-btn" to="/mmse">
            Open MMSE
          </Link>
          <Link className="primary-btn" to="/moca">
            Open MoCA
          </Link>
        </div>
        <img src="/static/img/pic.png" alt="guide" className="side-image" />
      </section>

      {showPreview && (
        <div className="image-modal" onClick={() => setShowPreview(false)}>
          <div className="image-modal-content">
            <img src="/static/img/cookie-theft-picture.png" alt="cookie theft large" />
          </div>
        </div>
      )}
    </div>
  );
};

export default AudioCollector;
