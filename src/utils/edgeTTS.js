import EdgeTTSBrowser from 'edge-tts-browser';
import TTS from 'edge-tts-browser/models/TTS.js';

/**
 * Edge TTS Utility Service
 * Provides text-to-speech functionality using Microsoft Edge TTS API
 * with fallback to Web Speech Synthesis API
 */

class EdgeTTSService {
  constructor() {
    this.isAvailable = false;
    this.currentVoice = null;
    this.defaultVoices = {
      en: 'en-US-JennyNeural',
      vi: 'vi-VN-HoaiMyNeural',
      ru: 'ru-RU-SvetlanaNeural',
      zh: 'zh-CN-XiaoxiaoNeural'
    };
  }

  /**
   * Initialize the Edge TTS service
   * @returns {Promise<boolean>} Whether Edge TTS is available
   */
  async initialize() {
    try {
      // Check if edge-tts-browser is available
      if (typeof EdgeTTSBrowser !== 'undefined') {
        this.isAvailable = true;
        return true;
      }
      return false;
    } catch (error) {
      console.warn('Edge TTS initialization failed:', error);
      this.isAvailable = false;
      return false;
    }
  }

  /**
   * Get available voices for Edge TTS
   * @returns {Promise<Array>} List of available voices
   */
  async getVoices() {
    if (!this.isAvailable) {
      return [];
    }

    try {
      // Edge TTS doesn't have a direct getVoices method like Web Speech API
      // We'll return our default voice list
      return Object.values(this.defaultVoices).map(voiceName => ({
        name: voiceName,
        lang: voiceName.split('-').slice(0, 2).join('-')
      }));
    } catch (error) {
      console.error('Failed to get Edge TTS voices:', error);
      return [];
    }
  }

  /**
   * Speak text using Edge TTS with fallback to Web Speech API
   * @param {string} text - Text to speak
   * @param {Object} options - Speech options
   * @param {string} options.lang - Language code
   * @param {number} options.rate - Speech rate (0.1 to 10)
   * @param {number} options.volume - Speech volume (0 to 1)
   * @param {Function} options.onEnd - Callback when speech ends
   * @param {Function} options.onError - Callback on error
   * @returns {Promise<void>}
   */
  async speak(text, options = {}) {
    const {
      lang = 'en',
      rate = 1,
      volume = 1,
      onEnd,
      onError
    } = options;

    // Try Edge TTS first if available
    if (this.isAvailable) {
      try {
        const voiceName = this.defaultVoices[lang] || this.defaultVoices.en;

        // Create TTS instance
        const tts = new TTS({
          voice: voiceName,
          text: text,
          rate: `+${Math.round((rate - 1) * 100)}%`, // Convert rate to percentage
          volume: `+${Math.round((volume - 1) * 100)}%`, // Convert volume to percentage
          pitch: '+0Hz' // Default pitch
        });

        // Create EdgeTTSBrowser instance
        const edgeTTS = new EdgeTTSBrowser(tts);

        // Generate audio blob
        const audioBlob = await edgeTTS.ttsToFile();

        // Create audio URL from blob
        const audioUrl = URL.createObjectURL(audioBlob);

        // Play the audio
        const audio = new Audio(audioUrl);
        audio.onended = () => {
          URL.revokeObjectURL(audioUrl); // Clean up
          if (onEnd) onEnd();
        };
        audio.onerror = (error) => {
          console.error('Edge TTS audio playback error:', error);
          URL.revokeObjectURL(audioUrl); // Clean up
          if (onError) onError(error);
          // Fallback to Web Speech API
          this.fallbackToWebSpeech(text, options);
        };
        await audio.play();
        return;
      } catch (error) {
        console.warn('Edge TTS speak failed, falling back to Web Speech API:', error);
      }
    }

    // Fallback to Web Speech API
    this.fallbackToWebSpeech(text, options);
  }

  /**
   * Fallback to Web Speech Synthesis API
   * @param {string} text - Text to speak
   * @param {Object} options - Speech options
   */
  fallbackToWebSpeech(text, options = {}) {
    const {
      lang = 'en',
      rate = 1,
      volume = 1,
      onEnd,
      onError
    } = options;

    if (!window.speechSynthesis) {
      console.error('Web Speech API not supported');
      if (onError) onError(new Error('Web Speech API not supported'));
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = rate;
    utterance.volume = volume;

    // Try to find a good voice for the language
    const voices = window.speechSynthesis.getVoices();
    const voice = this.selectBestVoice(voices, lang);
    if (voice) {
      utterance.voice = voice;
    }

    utterance.onend = () => {
      if (onEnd) onEnd();
    };

    utterance.onerror = (error) => {
      console.error('Web Speech API error:', error);
      if (onError) onError(error);
    };

    window.speechSynthesis.speak(utterance);
  }

  /**
   * Select the best voice for the given language
   * @param {Array} voices - Available voices
   * @param {string} lang - Target language
   * @returns {SpeechSynthesisVoice|null} Best voice or null
   */
  selectBestVoice(voices, lang) {
    if (!voices || voices.length === 0) return null;

    // Priority: Google > Microsoft > others
    const googleVoice = voices.find(v => 
      v.lang.startsWith(lang) && v.name.includes('Google')
    );
    if (googleVoice) return googleVoice;

    const microsoftVoice = voices.find(v => 
      v.lang.startsWith(lang) && v.name.includes('Microsoft')
    );
    if (microsoftVoice) return microsoftVoice;

    // Fallback to any voice matching the language
    return voices.find(v => v.lang.startsWith(lang)) || null;
  }

  /**
   * Stop current speech
   */
  stop() {
    if (this.isAvailable) {
      // Edge TTS doesn't have a direct stop method
      // We rely on the audio element's pause method
    }
    
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  }

  /**
   * Check if speech is currently active
   * @returns {boolean}
   */
  isSpeaking() {
    if (window.speechSynthesis) {
      return window.speechSynthesis.speaking;
    }
    return false;
  }
}

// Create singleton instance
const edgeTTSService = new EdgeTTSService();

export default edgeTTSService;
