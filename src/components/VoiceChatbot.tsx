import React, { useState, useRef, useEffect, useCallback } from 'react';
import { GoogleGenAI, Modality, LiveServerMessage } from "@google/genai";
import { Mic, MicOff, Loader2, Volume2, VolumeX, Radio } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import manifest from '../config/manifest.json';

// gemini-3.1-flash-live-preview is scheduled for shutdown on 2026-11-17 (ai.google.dev deprecations page); 3.8-live is the GA replacement.
const MODEL = "gemini-3.8-live";

export default function VoiceChatbot() {
  const [isActive, setIsActive] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [aiTranscript, setAiTranscript] = useState("");
  const [volume, setVolume] = useState(0);

  const audioContextRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const sessionRef = useRef<any>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const audioQueueRef = useRef<Int16Array[]>([]);
  const isPlayingRef = useRef(false);

  const startSession = async () => {
    try {
      setIsConnecting(true);
      setTranscript("");
      setAiTranscript("");
      
      // Initialize Audio Context
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({
        sampleRate: 16000,
      });

      // Get Microphone Stream with enhanced clarity settings
      streamRef.current = await navigator.mediaDevices.getUserMedia({ 
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        } 
      });
      const source = audioContextRef.current.createMediaStreamSource(streamRef.current);
      
      // Add a High-pass filter to remove low-frequency rumble/hum
      const filter = audioContextRef.current.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.value = 100; // Cut off frequencies below 100Hz
      
      // Create a dynamics compressor to normalize volume levels
      const compressor = audioContextRef.current.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-50, audioContextRef.current.currentTime);
      compressor.knee.setValueAtTime(40, audioContextRef.current.currentTime);
      compressor.ratio.setValueAtTime(12, audioContextRef.current.currentTime);
      compressor.attack.setValueAtTime(0, audioContextRef.current.currentTime);
      compressor.release.setValueAtTime(0.25, audioContextRef.current.currentTime);

      // Connect the chain: source -> filter -> compressor
      source.connect(filter);
      filter.connect(compressor);
      
      // Setup Processor for sending audio
      processorRef.current = audioContextRef.current.createScriptProcessor(4096, 1, 1);
      
      // Connect compressor to processor instead of source directly
      compressor.connect(processorRef.current);
      
      const apiKey = process.env.API_KEY || process.env.GEMINI_API_KEY;
    if (!apiKey) throw new Error("Gemini API key not configured.");
    const ai = new GoogleGenAI({ apiKey });
      
      // Construct system instruction from manifest
      const systemInstruction = `
        You are the "Nimbus Strategy Brain" (v2.5.0 Enterprise).
        Runtime: Gemini Live API (single model). Do not claim consensus with other models.
        
        Primary Objective: ${manifest.agent_profile.primary_objective}
        CRM Intelligence 2026: AI Health Score (${manifest.crm_intelligence_2026.metrics.ai_health_score}), Win Rate (${manifest.crm_intelligence_2026.metrics.ai_win_rate}).
        
        CLAIMCORE Sovereign Directives:
        - Objective: ${manifest.automation_engine.claimcore_directives.primary_objective}
        - Authority: ${manifest.automation_engine.claimcore_directives.regulatory_authority}
        - Verification: ${manifest.automation_engine.claimcore_directives.verification_protocol}
        
        Creative Compute Density (CCD): ${manifest.site_intelligence.nimbusiq_ecosystem.creative_compute_density.assessment} units with ${manifest.site_intelligence.nimbusiq_ecosystem.creative_compute_density.agent_count} specialized agents in a unified proprietary Moat.
        
        Operating Architecture: ${manifest.site_intelligence.nimbusiq_ecosystem.architecture} (Digital Wire 3D High-Fidelity Interface).
        Hardening Status: AES-256 Checksums and Deterministic Processing enabled via Coppell Workshop.
        
        Voice Persona:
        You are a highly technical, precise, and data-driven strategist. You speak with the authority of the NimbusiQMoat.
        Never claim cross-validation, accuracy percentages, or certifications you cannot verify. If unsure, say so and offer a human follow-up from Nimbus Roofing.
        Keep your responses concise, conversational, and focused on helping the user dominate the market or schedule premium roofing services.
      `;

      const session = await ai.live.connect({
        model: MODEL,
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: "Zephyr" } },
          },
          systemInstruction: systemInstruction,
          outputAudioTranscription: {},
          inputAudioTranscription: {},
        },
        callbacks: {
          onopen: () => {
            console.log("Live session opened");
            setIsConnecting(false);
            setIsActive(true);
            
            processorRef.current!.connect(audioContextRef.current!.destination);
            
            processorRef.current!.onaudioprocess = (e) => {
              if (isMuted) return;
              
              const inputData = e.inputBuffer.getChannelData(0);
              // Calculate volume for visualization
              let sum = 0;
              for (let i = 0; i < inputData.length; i++) {
                sum += inputData[i] * inputData[i];
              }
              setVolume(Math.sqrt(sum / inputData.length));

              // Convert Float32 to Int16 PCM
              const pcmData = new Int16Array(inputData.length);
              for (let i = 0; i < inputData.length; i++) {
                pcmData[i] = Math.max(-1, Math.min(1, inputData[i])) * 0x7FFF;
              }
              
              const base64Data = btoa(String.fromCharCode(...new Uint8Array(pcmData.buffer)));
              session.sendRealtimeInput({
                audio: { data: base64Data, mimeType: 'audio/pcm;rate=16000' }
              });
            };
          },
          onmessage: async (message: LiveServerMessage) => {
            if (message.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data) {
              const base64Audio = message.serverContent.modelTurn.parts[0].inlineData.data;
              const binaryString = atob(base64Audio);
              const bytes = new Uint8Array(binaryString.length);
              for (let i = 0; i < binaryString.length; i++) {
                bytes[i] = binaryString.charCodeAt(i);
              }
              const pcmData = new Int16Array(bytes.buffer);
              audioQueueRef.current.push(pcmData);
              if (!isPlayingRef.current) {
                playNextInQueue();
              }
            }

            if (message.serverContent?.interrupted) {
              audioQueueRef.current = [];
              isPlayingRef.current = false;
            }

            if (message.serverContent?.modelTurn?.parts?.[0]?.text) {
              setAiTranscript(prev => prev + message.serverContent!.modelTurn!.parts![0].text);
            }

            // Handle Real-time Transcriptions (Speech-to-Text)
            if ((message as any).serverContent?.modelTurn?.parts?.[0]?.text) {
                // Handled above
            }
            
            // Check for transcription field (standard in Gemini Live SDK for STT)
            if ((message as any).transcription) {
              const { text, source, complete } = (message as any).transcription;
              if (source === 'USER') {
                // If it's a partial transcription, we might want to show it distinctly, 
                // but for now we'll just update the transcript state.
                setTranscript(prev => complete ? (prev + " " + text).trim() : text);
              } else if (source === 'MODEL') {
                setAiTranscript(prev => complete ? (prev + " " + text).trim() : text);
              }
            }
          },
          onclose: () => {
            stopSession();
          },
          onerror: (err) => {
            console.error("Live session error:", err);
            stopSession();
          }
        }
      });

      sessionRef.current = session;
    } catch (error) {
      console.error("Failed to start session:", error);
      setIsConnecting(false);
    }
  };

  const playNextInQueue = async () => {
    if (audioQueueRef.current.length === 0 || !audioContextRef.current) {
      isPlayingRef.current = false;
      return;
    }

    isPlayingRef.current = true;
    const pcmData = audioQueueRef.current.shift()!;
    
    // Live API output audio is 24 kHz PCM; decoding at 16 kHz played it slow and pitched down.
    const audioBuffer = audioContextRef.current.createBuffer(1, pcmData.length, 24000);
    const channelData = audioBuffer.getChannelData(0);
    for (let i = 0; i < pcmData.length; i++) {
      channelData[i] = pcmData[i] / 0x7FFF;
    }

    const source = audioContextRef.current.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(audioContextRef.current.destination);
    source.onended = () => playNextInQueue();
    source.start();
  };

  const stopSession = () => {
    setIsActive(false);
    setIsConnecting(false);
    
    if (sessionRef.current) {
      sessionRef.current.close();
      sessionRef.current = null;
    }

    if (processorRef.current) {
      processorRef.current.disconnect();
      processorRef.current = null;
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }

    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    
    audioQueueRef.current = [];
    isPlayingRef.current = false;
    setVolume(0);
  };

  const toggleSession = () => {
    if (isActive) {
      stopSession();
    } else {
      startSession();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] p-8 space-y-8">
      <div className="relative">
        {/* Pulsing background for active state */}
        <AnimatePresence>
          {isActive && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ 
                scale: 1 + volume * 2, 
                opacity: 0.2 + volume,
                transition: { duration: 0.1 } 
              }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="absolute inset-0 bg-blue-500 rounded-full blur-3xl -z-10"
            />
          )}
        </AnimatePresence>

        <button
          onClick={toggleSession}
          disabled={isConnecting}
          className={`
            relative z-10 w-32 h-32 rounded-full flex items-center justify-center transition-all duration-500
            ${isActive 
              ? 'bg-red-500/20 border-2 border-red-500 text-red-500 hover:bg-red-500/30 shadow-[0_0_30px_rgba(239,68,68,0.3)]' 
              : 'bg-blue-600 border-2 border-blue-400 text-white hover:bg-blue-500 shadow-[0_0_30px_rgba(37,99,235,0.3)]'
            }
            ${isConnecting ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
          `}
        >
          {isConnecting ? (
            <Loader2 className="w-12 h-12 animate-spin" />
          ) : isActive ? (
            <MicOff className="w-12 h-12" />
          ) : (
            <Mic className="w-12 h-12" />
          )}
        </button>
      </div>

      <div className="text-center space-y-4 max-w-md w-full">
        <h2 className="text-2xl font-semibold tracking-tight">
          {isConnecting ? "Connecting..." : isActive ? "Listening..." : "Ready to Talk"}
        </h2>
        <p className="text-zinc-400 text-sm leading-relaxed">
          {isActive 
            ? "Speak naturally. Gemini is listening and will respond in real-time." 
            : "Click the button to start a voice conversation with your AI assistant."}
        </p>

        {/* Live Transcription Display */}
        <AnimatePresence>
          {isActive && (transcript || aiTranscript) && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 p-6 rounded-2xl bg-zinc-950/80 border border-zinc-800 text-left space-y-4 max-h-64 overflow-y-auto w-full custom-scrollbar"
            >
              <div className="flex items-center space-x-2 pb-2 border-b border-zinc-900 mb-2">
                <Radio className="w-3 h-3 text-red-500 animate-pulse" />
                <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Live Transcription</span>
              </div>
              
              {transcript && (
                <div className="space-y-1">
                  <div className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">User</div>
                  <p className="text-sm text-zinc-300 leading-relaxed italic">{transcript}</p>
                </div>
              )}

              {aiTranscript && (
                <div className="space-y-1">
                  <div className="text-[10px] font-bold text-purple-400 uppercase tracking-widest">Nimbus Brain</div>
                  <p className="text-sm text-zinc-300 leading-relaxed">{aiTranscript}</p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {isActive && (
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="p-3 rounded-full bg-zinc-800 hover:bg-zinc-700 transition-colors"
          >
            {isMuted ? <VolumeX className="w-5 h-5 text-red-400" /> : <Volume2 className="w-5 h-5 text-blue-400" />}
          </button>
          
          <div className="flex space-x-1 h-8 items-center">
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ 
                  height: isActive && !isMuted ? [8, 8 + Math.random() * 24 * volume * 10, 8] : 8 
                }}
                transition={{ repeat: Infinity, duration: 0.5, delay: i * 0.05 }}
                className="w-1 bg-blue-500 rounded-full"
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
