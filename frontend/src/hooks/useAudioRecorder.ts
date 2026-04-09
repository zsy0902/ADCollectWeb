import { useCallback, useEffect, useMemo, useRef, useState } from "react";

interface UseAudioRecorderReturn {
  isRecording: boolean;
  elapsedSeconds: number;
  audioBlob: Blob | null;
  audioUrl: string;
  startedAt: string;
  startRecording: () => Promise<void>;
  stopRecording: () => void;
  resetRecording: () => void;
}

export const useAudioRecorder = (): UseAudioRecorderReturn => {
  const [isRecording, setIsRecording] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [audioUrl, setAudioUrl] = useState("");
  const [startedAt, setStartedAt] = useState("");

  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
      }
      if (audioUrl) {
        URL.revokeObjectURL(audioUrl);
      }
    };
  }, [audioUrl]);

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const startTimer = useCallback(() => {
    stopTimer();
    timerRef.current = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
  }, [stopTimer]);

  const startRecording = useCallback(async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const recorder = new MediaRecorder(stream);

    recorderRef.current = recorder;
    chunksRef.current = [];

    recorder.ondataavailable = (event) => {
      chunksRef.current.push(event.data);
    };

    recorder.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: "audio/wav" });
      if (audioUrl) {
        URL.revokeObjectURL(audioUrl);
      }
      const nextUrl = URL.createObjectURL(blob);
      setAudioBlob(blob);
      setAudioUrl(nextUrl);
      stream.getTracks().forEach((track) => track.stop());
    };

    setStartedAt(new Date().toISOString());
    setAudioBlob(null);
    setElapsedSeconds(0);
    setIsRecording(true);
    startTimer();
    recorder.start();
  }, [audioUrl, startTimer]);

  const stopRecording = useCallback(() => {
    if (!recorderRef.current || recorderRef.current.state === "inactive") {
      return;
    }
    recorderRef.current.stop();
    setIsRecording(false);
    stopTimer();
  }, [stopTimer]);

  const resetRecording = useCallback(() => {
    if (recorderRef.current && recorderRef.current.state !== "inactive") {
      recorderRef.current.stop();
    }
    stopTimer();
    setIsRecording(false);
    setElapsedSeconds(0);
    setAudioBlob(null);
    setStartedAt("");
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
      setAudioUrl("");
    }
  }, [audioUrl, stopTimer]);

  return useMemo(
    () => ({
      isRecording,
      elapsedSeconds,
      audioBlob,
      audioUrl,
      startedAt,
      startRecording,
      stopRecording,
      resetRecording,
    }),
    [audioBlob, audioUrl, elapsedSeconds, isRecording, resetRecording, startRecording, startedAt, stopRecording],
  );
};

