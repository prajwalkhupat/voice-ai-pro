
import { useState } from "react";

// Components
import Header from "./components/Header";
import BackgroundGlow from "./components/BackgroundGlow";
import VoiceCard from "./components/VoiceCard";
import AudioVisualizer from "./components/AudioVisualizer";
import VoiceRecorder from "./components/VoiceRecorder";
import TranscriptCard from "./components/TranscriptCard";
import KeywordCard from "./components/KeywordCard";

export default function App() {
  // Store the complete speech
  const [transcript, setTranscript] = useState("");

  // Store extracted keywords
  const [keywords, setKeywords] = useState([]);

  // Recording status
  const [isListening, setIsListening] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#07111f] overflow-hidden">

      {/* Animated Background */}
      <BackgroundGlow />
      {/* Main Container */}
      <div className="relative z-10 flex justify-center items-center min-h-screen px-6 py-10">

        <VoiceCard>

          {/* Header */}
          <Header />

          {/* Audio Visualizer */}
          <AudioVisualizer isListening={isListening} />

          {/* Voice Recorder */}
          <VoiceRecorder
            isListening={isListening}
            setIsListening={setIsListening}
            setTranscript={setTranscript}
            setKeywords={setKeywords}
          />

          {/* Transcript Card */}
          <TranscriptCard transcript={transcript} />

          {/* Keyword Card */}
          <KeywordCard keywords={keywords} /> 
          

        </VoiceCard>

          
      </div>

    </div>
  );
}




