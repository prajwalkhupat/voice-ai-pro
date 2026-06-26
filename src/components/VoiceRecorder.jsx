import { Mic, MicOff } from "lucide-react";
import extractKeywords from "../utils/extractKeywords";

export default function VoiceRecorder({
  isListening,
  setIsListening,
  setTranscript,
  setKeywords,
}) {

  // ============================
  // Start Voice Recognition
  // ============================
  const startListening = () => {

    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    // Browser Support Check
    if (!SpeechRecognition) {
      alert("Speech Recognition is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    // -----------------------------
    // Recording Started
    // -----------------------------
    recognition.onstart = () => {
      setIsListening(true);
    };

    // -----------------------------
    // Speech Result
    // -----------------------------
    recognition.onresult = (event) => {

      const transcript =
        event.results[0][0].transcript;

      // Save Transcript
      setTranscript(transcript);

      // -----------------------------
      // Remove Common Words
      // -----------------------------
      // Extract important keywords
      const finalKeywords = extractKeywords(transcript);

      // Save keywords
      setKeywords(finalKeywords);

      // -----------------------------
      // Speak Keywords
      // -----------------------------
      if (finalKeywords.length) {

        const speech =
          new SpeechSynthesisUtterance(
            `Keywords are ${finalKeywords.join(", ")}`
          );

        speech.rate = 1;
        speech.pitch = 1;

        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(speech);
      }
    };

    // -----------------------------
    // Error
    // -----------------------------
    recognition.onerror = () => {
      setIsListening(false);
    };

    // -----------------------------
    // Recording End
    // -----------------------------
    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  return (
    <div className="flex justify-center mt-12">

      <button
        onClick={startListening}
        disabled={isListening}
        className="
          flex
          items-center
          gap-3
          px-8
          py-4
          rounded-2xl
          font-semibold
          text-white
          transition-all
          duration-300
          bg-gradient-to-r
          from-cyan-500
          via-blue-500
          to-purple-600
          hover:scale-105
          hover:shadow-[0_10px_40px_rgba(34,211,238,0.45)]
          disabled:opacity-60
          disabled:cursor-not-allowed
        "
      >
        {isListening ? (
          <>
            <MicOff size={22} />
            Recording...
          </>
        ) : (
          <>
            <Mic size={22} />
            Start Speaking
          </>
        )}
      </button>

    </div>
  );
}