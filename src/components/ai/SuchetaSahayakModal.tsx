import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Sparkles,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Send,
  X,
  RefreshCw,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  HelpCircle,
  Calculator,
  User,
  Bot
} from 'lucide-react';
import { askSuchetaAssistant, ChatResponse } from '../../services/geminiService';
import { createSpeechRecognizer, speakText, stopSpeaking, SpeechRecognitionHandler } from '../../services/speechService';
import { AudioWaveVisualizer } from '../common/AudioWaveVisualizer';
import { EligibilityCheckerModal } from './EligibilityCheckerModal';
import { OdishaLogo } from '../common/OdishaLogo';

interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  citations?: { title: string; source: string }[];
  suggestedActions?: string[];
}

export const SuchetaSahayakModal: React.FC = () => {
  const { isAssistantOpen, setIsAssistantOpen, language, setLanguage, currentCitizen, addToast } = useApp();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome-01',
      sender: 'assistant',
      text: language === 'or'
        ? 'ନମସ୍କାର! ମୁଁ ସୁଚେତା ସହାୟକ (SUCHeTa Sahayak)। ମୁଁ ଆପଣଙ୍କୁ ଓଡ଼ିଶା ସରକାରଙ୍କ ସୁଭଦ୍ରା ଯୋଜନା, ମମତା ଯୋଜନା, ପୂରକ ପୋଷଣ, ଏବଂ ଅଙ୍ଗନୱାଡି ସେବା ବିଷୟରେ ସମ୍ପୂର୍ଣ୍ଣ ସୂଚନା ଦେଇପାରିବି। ଆପଣ କଥା ହୋଇ କିମ୍ବା ଟାଇପ୍ କରି ଯେକୌଣସି ପ୍ରଶ୍ନ ପଚାରିପାରିବେ।'
        : language === 'hi'
        ? 'नमस्ते! मैं सुचेता सहायक (SUCHeTa Sahayak) हूँ। मैं ओडिशा सरकार की सुभद्रा योजना, ममता योजना, पूरक पोषण (SNP), और आंगनवाड़ी सेवाओं के बारे में आपकी सहायता कर सकता हूँ। आप बोलकर या टाइप करके प्रश्न पूछ सकते हैं।'
        : 'Namaskar! I am SUCHeTa Sahayak, your AI Assistant for Odisha’s 9 Women, Child, and Nutrition schemes. You can speak with me using the microphone or type to check Subhadra installments, MAMATA benefits, child nutrition monitoring (PRAHARI), or Golden Records (NIRDHARA).',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      citations: [
        { title: 'Odisha WCD & Mission Shakti Advisory Assessment', source: 'Department of WCD & Mission Shakti' }
      ],
      suggestedActions: [
        'Is my Subhadra ₹5,000 installment credited?',
        'How to register pregnancy in MAMATA?',
        'Check child growth & nutrition entitlements',
        'Launch Potential Eligibility Screener'
      ]
    }
  ]);

  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isAutoSpeakEnabled, setIsAutoSpeakEnabled] = useState(true);
  const [isEligibilityOpen, setIsEligibilityOpen] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognizerRef = useRef<SpeechRecognitionHandler | null>(null);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Clean up speech on close
  useEffect(() => {
    if (!isAssistantOpen) {
      stopSpeaking();
      if (recognizerRef.current && recognizerRef.current.isListening) {
        recognizerRef.current.stop();
      }
      setIsListening(false);
      setIsSpeaking(false);
    }
  }, [isAssistantOpen]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || inputValue;
    if (!query.trim()) return;

    // Check if user clicked on Eligibility calculator action
    if (query.toLowerCase().includes('eligibility screener') || query.toLowerCase().includes('check potential eligibility')) {
      setIsEligibilityOpen(true);
      return;
    }

    stopSpeaking();
    setIsSpeaking(false);

    const userMsg: Message = {
      id: Math.random().toString(36).substring(2, 9),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response: ChatResponse = await askSuchetaAssistant(
        query,
        language,
        {
          name: currentCitizen.displayName,
          district: currentCitizen.district,
          schemes: currentCitizen.schemesEnrolled,
          childrenCount: 2,
          isPregnant: currentCitizen.maternalStatus?.isPregnant
        }
      );

      const assistantMsg: Message = {
        id: Math.random().toString(36).substring(2, 9),
        sender: 'assistant',
        text: response.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        citations: response.citations,
        suggestedActions: response.suggestedActions,
      };

      setMessages(prev => [...prev, assistantMsg]);

      // Auto-speak response if voice enabled
      if (isAutoSpeakEnabled) {
        setIsSpeaking(true);
        speakText(
          response.reply,
          language,
          () => setIsSpeaking(true),
          () => setIsSpeaking(false)
        );
      }
    } catch (err) {
      console.error('Assistant error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleSpeechInput = () => {
    if (isListening) {
      recognizerRef.current?.stop();
      setIsListening(false);
      return;
    }

    stopSpeaking();
    setIsSpeaking(false);

    const recognizer = createSpeechRecognizer(
      (transcript) => {
        setInputValue(transcript);
      },
      (error) => {
        console.warn('Speech recognition error:', error);
        addToast('Voice input unavailable or permission needed. Please use text input.', 'warning');
        setIsListening(false);
      },
      () => {
        setIsListening(false);
      },
      language
    );

    if (recognizer) {
      recognizerRef.current = recognizer;
      recognizer.start();
      setIsListening(true);
      addToast('Listening... Speak your query clearly.', 'info');
    } else {
      addToast('Voice recognition is not supported in this browser. Please type your message.', 'warning');
    }
  };

  const handleManualSpeak = (text: string) => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
      return;
    }
    setIsSpeaking(true);
    speakText(
      text,
      language,
      () => setIsSpeaking(true),
      () => setIsSpeaking(false)
    );
  };

  if (!isAssistantOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
        <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-2xl h-[90vh] max-h-[720px] flex flex-col shadow-2xl overflow-hidden">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-orange-700 via-amber-700 to-orange-800 px-5 py-4 flex items-center justify-between text-white shadow-sm">
            <div className="flex items-center gap-3">
              <div className="p-1 bg-white rounded-xl shadow-md border border-white/20">
                <OdishaLogo size="sm" className="w-8 h-8" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-extrabold text-white text-base">
                    {language === 'or' ? 'ସୁଚେତା ସହାୟକ' : 'SUCHeTa Sahayak AI'}
                  </h3>
                  <span className="bg-white/20 text-white border border-white/30 text-[10px] font-bold px-2 py-0.5 rounded-full">
                    Voice & Text
                  </span>
                </div>
                <p className="text-xs text-amber-100 font-medium">
                  {language === 'or'
                    ? 'ମହିଳା ଓ ଶିଶୁ ବିକାଶ ଯୋଜନା ସହାୟତା'
                    : 'Grounded Citizen & Worker AI Assistant'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {/* Language toggle inside modal */}
              <div className="flex items-center bg-black/20 rounded-lg p-0.5 text-xs">
                <button
                  onClick={() => setLanguage('en')}
                  className={`px-2 py-1 rounded font-bold ${language === 'en' ? 'bg-white text-slate-900' : 'text-white/80 hover:text-white'}`}
                >
                  EN
                </button>
                <button
                  onClick={() => setLanguage('or')}
                  className={`px-2 py-1 rounded font-bold ${language === 'or' ? 'bg-white text-slate-900' : 'text-white/80 hover:text-white'}`}
                >
                  ଓଡ଼ିଆ
                </button>
                <button
                  onClick={() => setLanguage('hi')}
                  className={`px-2 py-1 rounded font-bold ${language === 'hi' ? 'bg-white text-slate-900' : 'text-white/80 hover:text-white'}`}
                >
                  HI
                </button>
              </div>

              {/* Auto-Speech Toggle */}
              <button
                onClick={() => {
                  if (isSpeaking) stopSpeaking();
                  setIsAutoSpeakEnabled(!isAutoSpeakEnabled);
                  setIsSpeaking(false);
                }}
                className={`p-2 rounded-lg transition-colors cursor-pointer ${
                  isAutoSpeakEnabled
                    ? 'bg-white text-orange-700 font-bold'
                    : 'bg-black/20 text-white/80 hover:text-white'
                }`}
                title={isAutoSpeakEnabled ? 'Voice responses active (Click to mute)' : 'Voice responses muted (Click to unmute)'}
              >
                {isAutoSpeakEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>

              {/* Close Button */}
              <button
                onClick={() => setIsAssistantOpen(false)}
                className="p-2 rounded-lg bg-black/20 hover:bg-black/30 text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Citizen Context Bar */}
          <div className="bg-slate-50 px-4 py-2 border-b border-slate-200 text-xs text-slate-600 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <User className="w-3.5 h-3.5 text-orange-600" />
              <span>Persona: <strong className="text-slate-900">{currentCitizen.displayName}</strong> ({currentCitizen.district})</span>
            </div>
            <button
              onClick={() => setIsEligibilityOpen(true)}
              className="text-orange-700 hover:text-orange-800 flex items-center gap-1 font-bold text-xs underline cursor-pointer"
            >
              <Calculator className="w-3.5 h-3.5" />
              <span>Potential Eligibility Screener</span>
            </button>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 bg-slate-50/70">
            {messages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-sm ${
                      isUser
                        ? 'bg-orange-600 text-white'
                        : 'bg-gradient-to-tr from-rose-600 to-amber-500 text-white'
                    }`}
                  >
                    {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                  </div>

                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      isUser
                        ? 'bg-orange-600 text-white rounded-tr-none shadow-md font-medium'
                        : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none shadow-sm'
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{msg.text}</p>

                    {/* Citations & Evidence */}
                    {!isUser && msg.citations && msg.citations.length > 0 && (
                      <div className="mt-3 pt-2.5 border-t border-slate-100 text-xs">
                        <div className="flex items-center gap-1.5 text-orange-800 font-bold mb-1">
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Grounded Sources & Departmental SOP:</span>
                        </div>
                        <div className="space-y-1">
                          {msg.citations.map((cit, idx) => (
                            <div key={idx} className="flex items-center justify-between text-slate-700 bg-slate-50 px-2 py-1 rounded border border-slate-200">
                              <span>• {cit.title}</span>
                              <span className="text-[10px] text-slate-500 font-mono">({cit.source})</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Audio playback button for individual message */}
                    {!isUser && (
                      <div className="mt-2.5 flex items-center justify-between pt-1.5 border-t border-slate-100 text-xs text-slate-500">
                        <span className="text-[10px] font-medium">{msg.timestamp}</span>
                        <button
                          onClick={() => handleManualSpeak(msg.text)}
                          className="flex items-center gap-1 text-orange-700 hover:text-orange-800 bg-orange-50 px-2.5 py-0.5 rounded-md text-[11px] font-bold border border-orange-200 cursor-pointer"
                        >
                          <Volume2 className="w-3 h-3 text-orange-600" />
                          <span>Listen (ଶୁଣନ୍ତୁ)</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {isLoading && (
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-rose-600 to-amber-500 flex items-center justify-center text-white shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-none px-4 py-3 flex items-center gap-2 shadow-xs">
                  <div className="w-2 h-2 bg-orange-500 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-rose-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                  <span className="text-xs text-slate-500 ml-2 font-medium">SUCHeTa Sahayak is thinking...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompt Chips */}
          <div className="px-4 py-2 bg-slate-100 border-t border-slate-200 flex items-center gap-2 overflow-x-auto scrollbar-none">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider shrink-0">Quick Topics:</span>
            {[
              'Check Subhadra ₹5,000 payment',
              'MAMATA 2nd installment rules',
              'Find Nearest Anganwadi Sathi',
              'NPCI Aadhaar Mapping Help',
              'Child Growth Faltering Signs'
            ].map((chip, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(chip)}
                className="shrink-0 bg-white hover:bg-orange-50 text-slate-700 hover:text-orange-800 border border-slate-200 hover:border-orange-300 px-3 py-1 rounded-full text-xs font-semibold transition-colors shadow-2xs cursor-pointer"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Active Speaking / Listening Visualizer Banner */}
          {(isListening || isSpeaking) && (
            <div className="bg-orange-50 px-4 py-2 border-t border-orange-200 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <AudioWaveVisualizer
                  isPlaying={isSpeaking}
                  isListening={isListening}
                  color={isListening ? '#059669' : '#EA580C'}
                />
                <span className={isListening ? 'text-emerald-700 font-bold' : 'text-orange-800 font-bold'}>
                  {isListening ? 'Listening to your voice in real-time...' : 'Speaking answer...'}
                </span>
              </div>
              <button
                onClick={() => {
                  stopSpeaking();
                  if (recognizerRef.current?.isListening) recognizerRef.current.stop();
                  setIsListening(false);
                  setIsSpeaking(false);
                }}
                className="text-xs text-rose-600 hover:underline font-bold cursor-pointer"
              >
                Stop
              </button>
            </div>
          )}

          {/* Input Box */}
          <div className="p-3 sm:p-4 bg-white border-t border-slate-200 flex items-center gap-2">
            {/* Voice Input Mic Button */}
            <button
              id="sucheta-voice-mic-btn"
              onClick={toggleSpeechInput}
              className={`p-3 rounded-2xl border transition-all cursor-pointer ${
                isListening
                  ? 'bg-emerald-600 text-white border-emerald-500 shadow-md animate-pulse'
                  : 'bg-orange-50 hover:bg-orange-100 text-orange-700 border-orange-200'
              }`}
              title={isListening ? 'Stop Listening' : 'Speak your question (ଓଡ଼ିଆ / English / Hindi)'}
            >
              {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            </button>

            {/* Text Input */}
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSendMessage();
              }}
              placeholder={
                language === 'or'
                  ? 'ଏଠାରେ ଆପଣଙ୍କ ପ୍ରଶ୍ନ ଲେଖନ୍ତୁ କିମ୍ବା ମାଇକ୍ ବ୍ୟବହାର କରନ୍ତୁ...'
                  : 'Ask a question or speak in Odia, English, or Hindi...'
              }
              className="flex-1 bg-slate-50 border border-slate-300 text-slate-900 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-orange-500 placeholder:text-slate-400 font-medium"
            />

            {/* Send Button */}
            <button
              onClick={() => handleSendMessage()}
              disabled={!inputValue.trim() || isLoading}
              className="p-3 bg-orange-600 hover:bg-orange-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-2xl font-bold shadow-md transition-all shrink-0 cursor-pointer"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>

          {/* Safety & Policy Notice */}
          <div className="bg-slate-100 px-4 py-2 border-t border-slate-200 text-[10px] text-slate-500 text-center flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>AI Decision Support: Grounded in approved WCD guidelines. Official sanctions remain with respective departmental authorities.</span>
          </div>

        </div>
      </div>

      {/* Embedded Potential Eligibility Screener Modal */}
      {isEligibilityOpen && (
        <EligibilityCheckerModal onClose={() => setIsEligibilityOpen(false)} />
      )}
    </>
  );
};
