// Speech Service providing Speech Recognition (STT) and Speech Synthesis (TTS)

export interface SpeechRecognitionHandler {
  start: () => void;
  stop: () => void;
  isListening: boolean;
}

// Browser Speech Recognition check
export function createSpeechRecognizer(
  onResult: (transcript: string) => void,
  onError: (error: string) => void,
  onEnd: () => void,
  lang: 'en' | 'or' | 'hi' = 'en'
): SpeechRecognitionHandler | null {
  const SpeechRecognition =
    (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

  if (!SpeechRecognition) {
    console.warn('SpeechRecognition API not available in this browser.');
    return null;
  }

  const recognition = new SpeechRecognition();
  recognition.continuous = false;
  recognition.interimResults = true;
  recognition.lang = lang === 'or' ? 'or-IN' : lang === 'hi' ? 'hi-IN' : 'en-IN';

  let isListening = false;

  recognition.onresult = (event: any) => {
    let finalTranscript = '';
    for (let i = event.resultIndex; i < event.results.length; ++i) {
      if (event.results[i].isFinal) {
        finalTranscript += event.results[i][0].transcript;
      } else {
        finalTranscript += event.results[i][0].transcript;
      }
    }
    if (finalTranscript) {
      onResult(finalTranscript);
    }
  };

  recognition.onerror = (event: any) => {
    console.error('Speech recognition error:', event.error);
    onError(event.error);
    isListening = false;
  };

  recognition.onend = () => {
    isListening = false;
    onEnd();
  };

  return {
    start: () => {
      try {
        isListening = true;
        recognition.start();
      } catch (e) {
        console.warn('Recognition start issue:', e);
      }
    },
    stop: () => {
      try {
        isListening = false;
        recognition.stop();
      } catch (e) {
        console.warn('Recognition stop issue:', e);
      }
    },
    get isListening() {
      return isListening;
    }
  };
}

// Speech Synthesis with rich natural voice playback
export function speakText(
  text: string,
  lang: 'en' | 'or' | 'hi' = 'en',
  onStart?: () => void,
  onEnd?: () => void
): () => void {
  if (!('speechSynthesis' in window)) {
    console.warn('SpeechSynthesis is not supported.');
    if (onEnd) onEnd();
    return () => {};
  }

  // Cancel ongoing speech
  window.speechSynthesis.cancel();

  // Clean text of markdown formatting for cleaner speech
  const cleanText = text
    .replace(/[#*_`~[\]()]/g, '')
    .replace(/₹/g, 'Rupees ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!cleanText) {
    if (onEnd) onEnd();
    return () => {};
  }

  const utterance = new SpeechSynthesisUtterance(cleanText);
  utterance.lang = lang === 'or' ? 'or-IN' : lang === 'hi' ? 'hi-IN' : 'en-IN';
  utterance.rate = 0.95; // Slightly slower for clear, empathetic pronunciation
  utterance.pitch = 1.05;

  // Try finding an Indian locale voice if available
  const voices = window.speechSynthesis.getVoices();
  const indianVoice = voices.find(v =>
    v.lang.includes('IN') ||
    v.name.toLowerCase().includes('india') ||
    v.name.toLowerCase().includes('hindi')
  );

  if (indianVoice) {
    utterance.voice = indianVoice;
  }

  if (onStart) utterance.onstart = onStart;
  if (onEnd) utterance.onend = onEnd;
  utterance.onerror = () => {
    if (onEnd) onEnd();
  };

  window.speechSynthesis.speak(utterance);

  return () => {
    window.speechSynthesis.cancel();
    if (onEnd) onEnd();
  };
}

export function stopSpeaking() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}
