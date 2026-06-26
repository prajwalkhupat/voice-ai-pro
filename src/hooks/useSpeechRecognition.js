import { Mic, MicOff } from "lucide-react";
import useSpeechRecognition from "../hooks/useSpeechRecognition";

export default function VoiceRecorder({
  isListening,
  setIsListening,
  setTranscript,
  setKeywords,
}) {

  const {
    startListening,
    stopListening,
  } = useSpeechRecognition({
    setTranscript,
    setKeywords,
    setIsListening,
  });

  return (
    <div className="flex justify-center mt-10">

      <button
        onClick={
          isListening
            ? stopListening
            : startListening
        }
        className="
          flex
          items-center
          gap-3
          px-8
          py-4
          rounded-2xl
          font-semibold
          text-white
          bg-gradient-to-r
          from-cyan-500
          via-blue-500
          to-purple-600
          hover:scale-105
          transition-all
          duration-300
          shadow-lg
        "
      >
        {isListening ? (
          <>
            <MicOff size={22} />
            Stop Recording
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