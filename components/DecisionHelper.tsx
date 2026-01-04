import React, { useState } from "react";
import { generateChatResponse } from "../services/ai";
import { Sparkles, Loader2, Dice5, RotateCcw } from 'lucide-react';
import { locales, Language } from '../locales';

interface DecisionHelperProps {
  lang: Language;
  themeColor: string;
  canUseFlow: boolean;
  onFlowUsed: () => void;
  onLimitReached: () => void;
}

export default function DecisionHelper({ lang, themeColor, canUseFlow, onFlowUsed, onLimitReached }: DecisionHelperProps) {
  const t = locales[lang];
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [isBreathing, setIsBreathing] = useState(false);

  const askAI = async () => {
    if (!question.trim()) return;
    
    if (!canUseFlow) {
      onLimitReached();
      return;
    }

    setLoading(true);
    setIsBreathing(true);
    setAnswer("");

    setTimeout(() => setIsBreathing(false), 2000);

    try {
      const data = await generateChatResponse(`我现在在做选择，请帮我理清思路：${question}`);
      setAnswer(data.text || (lang === 'zh' ? "也许可以再等等看。" : "Maybe wait and see."));
      onFlowUsed();
    } catch (e) {
      setAnswer(lang === 'zh' ? "现在有点卡住了，但你的问题是重要的。" : "A bit stuck now, but your question matters.");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setQuestion("");
    setAnswer("");
    setLoading(false);
    setIsBreathing(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header Card */}
      <div className={`bg-gradient-to-br from-${themeColor}-50 to-purple-50 rounded-[2.5rem] p-8 shadow-xl border-2 border-${themeColor}-100 relative overflow-hidden`}>
        <div className={`absolute -top-8 -right-8 w-32 h-32 bg-${themeColor}-100 rounded-full opacity-30`} />
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-3">
            <div className={`w-14 h-14 bg-gradient-to-br from-${themeColor}-400 to-purple-400 rounded-[1.5rem] flex items-center justify-center shadow-lg`}>
              <Dice5 size={28} className="text-white" fill="white" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-gray-800 tracking-tight">{t.oracle}</h2>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{t.dilemmaDesc}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Question Input Card */}
      <div className={`bg-white rounded-[2.5rem] p-6 shadow-xl border-2 border-${themeColor}-50`}>
        <label className="block mb-3">
          <span className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">{t.yourQuestion}</span>
        </label>
        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder={t.defaultDilemma}
          disabled={loading}
          className={`w-full resize-none border-2 border-${themeColor}-50 focus:border-${themeColor}-200 rounded-[1.5rem] p-5 text-base font-medium text-gray-700 min-h-[120px] bg-gray-50/50 outline-none transition-all disabled:opacity-50`}
        />
        
        <div className="flex gap-3 mt-4">
          <button 
            onClick={askAI} 
            disabled={!question.trim() || loading}
            className={`flex-1 h-14 rounded-[1.5rem] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${
              question.trim() && !loading
                ? `bg-gradient-to-r from-${themeColor}-500 to-purple-500 text-white shadow-lg active:scale-95`
                : 'bg-gray-100 text-gray-300 cursor-not-allowed'
            }`}
          >
            {loading ? (
              <Loader2 className="animate-spin" size={20} />
            ) : (
              <>
                <Sparkles size={18} />
                {t.flipCoin}
              </>
            )}
          </button>
          
          {(question || answer) && (
            <button 
              onClick={reset}
              className={`h-14 px-6 rounded-[1.5rem] bg-gray-50 text-gray-400 font-black uppercase tracking-widest active:scale-95 transition-all flex items-center gap-2 border-2 border-gray-100`}
            >
              <RotateCcw size={18} />
            </button>
          )}
        </div>
      </div>

      {/* Breathing Animation */}
      {isBreathing && (
        <div className={`bg-gradient-to-br from-indigo-50 to-purple-50 rounded-[2.5rem] p-10 shadow-xl border-2 border-indigo-100 animate-in zoom-in-95 duration-500`}>
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-400 to-purple-400 flex items-center justify-center animate-pulse">
              <Sparkles size={32} className="text-white" />
            </div>
            <h3 className="text-lg font-black text-gray-800">{t.breathingTitle}</h3>
            <p className="text-sm text-gray-500 font-medium italic">{t.breathingDesc}</p>
          </div>
        </div>
      )}

      {/* Answer Card */}
      {answer && !isBreathing && (
        <div className={`bg-gradient-to-br from-${themeColor}-50 via-purple-50 to-pink-50 rounded-[2.5rem] p-8 shadow-xl border-2 border-${themeColor}-100 animate-in slide-in-from-bottom-4 duration-500 relative overflow-hidden`}>
          <div className={`absolute -bottom-10 -right-10 w-40 h-40 bg-${themeColor}-100 rounded-full opacity-20`} />
          <div className="relative z-10 space-y-4">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles size={18} className={`text-${themeColor}-500`} />
              <h3 className={`text-sm font-black uppercase tracking-widest text-${themeColor}-600`}>{t.oracle}</h3>
            </div>
            <p className="text-base text-gray-700 leading-relaxed font-medium italic">
              "{answer}"
            </p>
            <div className={`pt-4 border-t-2 border-${themeColor}-100`}>
              <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest text-center">
                {t.oracleDisclaimer}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!question && !answer && !loading && (
        <div className="text-center py-16 px-6">
          <div className={`w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-${themeColor}-100 to-purple-100 rounded-[2rem] flex items-center justify-center`}>
            <Dice5 size={48} className={`text-${themeColor}-300`} />
          </div>
          <p className="text-sm text-gray-400 font-bold leading-relaxed max-w-xs mx-auto">
            {lang === 'zh' ? '闭上眼，默念你的纠结，让随心为你指引方向' : 'Close your eyes, think of your dilemma, let the oracle guide you'}
          </p>
        </div>
      )}
    </div>
  );
}
