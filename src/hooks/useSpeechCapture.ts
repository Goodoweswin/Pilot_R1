"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

interface SpeechRecognitionEventLike extends Event {
  results: {
    length: number;
    [index: number]: {
      isFinal: boolean;
      [innerIndex: number]: {
        transcript: string;
      };
    };
  };
}

interface SpeechRecognitionLike extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: Event) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;

declare global {
  interface Window {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  }
}

export interface SpeechCaptureState {
  isSupported: boolean;
  isListening: boolean;
  transcript: string;
  error: string | null;
  startListening: () => void;
  stopListening: () => void;
  resetTranscript: () => void;
}

export type SpeechLanguage = "auto" | "zh-CN" | "en-US";

interface UseSpeechCaptureOptions {
  language?: SpeechLanguage;
}

function resolveSpeechLanguage(language: SpeechLanguage): string {
  if (language !== "auto") {
    return language;
  }

  if (typeof navigator === "undefined") {
    return "en-US";
  }

  const browserLanguage = navigator.language.toLowerCase();
  if (browserLanguage.startsWith("zh")) {
    return "zh-CN";
  }

  return "en-US";
}

export function useSpeechCapture(
  options: UseSpeechCaptureOptions = {}
): SpeechCaptureState {
  const language = options.language ?? "auto";
  const [isListening, setIsListening] = useState<boolean>(false);
  const [transcript, setTranscript] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const resolvedLanguage = useMemo(
    () => resolveSpeechLanguage(language),
    [language]
  );

  const isSupported = useMemo(() => {
    if (typeof window === "undefined") {
      return false;
    }
    return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
  }, []);

  useEffect(() => {
    if (!isSupported || recognitionRef.current) {
      return;
    }

    const RecognitionClass =
      window.SpeechRecognition ?? window.webkitSpeechRecognition;
    if (!RecognitionClass) {
      return;
    }

    const recognition = new RecognitionClass();
    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.lang = resolvedLanguage;
    recognition.onresult = (event) => {
      const chunks: string[] = [];
      for (let index = 0; index < event.results.length; index += 1) {
        const candidate = event.results[index];
        if (candidate.isFinal) {
          chunks.push(candidate[0].transcript);
        }
      }
      if (chunks.length > 0) {
        setTranscript((previous) => `${previous} ${chunks.join(" ")}`.trim());
      }
    };
    recognition.onerror = () => {
      setError("Voice capture failed. You can continue with text input.");
      setIsListening(false);
    };
    recognition.onend = () => {
      setIsListening(false);
    };
    recognitionRef.current = recognition;
  }, [isSupported, resolvedLanguage]);

  useEffect(() => {
    if (!recognitionRef.current) {
      return;
    }
    recognitionRef.current.lang = resolvedLanguage;
  }, [resolvedLanguage]);

  const startListening = useCallback(() => {
    if (!recognitionRef.current) {
      return;
    }
    setError(null);
    recognitionRef.current.lang = resolvedLanguage;
    try {
      recognitionRef.current.start();
      setIsListening(true);
    } catch {
      setError("Voice capture failed to start. You can continue with text input.");
      setIsListening(false);
    }
  }, [resolvedLanguage]);

  const stopListening = useCallback(() => {
    recognitionRef.current?.stop();
    setIsListening(false);
  }, []);

  const resetTranscript = useCallback(() => {
    setTranscript("");
  }, []);

  return {
    isSupported,
    isListening,
    transcript,
    error,
    startListening,
    stopListening,
    resetTranscript
  };
}
