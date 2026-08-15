export function playEnglishAudio(text: string): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    console.warn('Speech synthesis not supported in this browser.');
    return;
  }

  // Cancel any ongoing speech
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-GB'; // Default to British English to match Pearson / Global Success standard
  utterance.rate = 0.88; // Slightly slower for clear educational listening
  utterance.pitch = 1.0;

  // Try to find a high quality English voice
  const voices = window.speechSynthesis.getVoices();
  const enVoice = voices.find(v => v.lang.startsWith('en-GB') || v.lang.startsWith('en-US'));
  if (enVoice) {
    utterance.voice = enVoice;
  }

  window.speechSynthesis.speak(utterance);
}

export const speakWord = playEnglishAudio;

