import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Search, BookOpen, Brain, Loader2, CheckCircle2, XCircle, Upload, FileText, Languages, Volume2, Download, Save, Trash2, WifiOff, Zap, Camera, GraduationCap, Pause, Play } from 'lucide-react';
import { generateNotes, generateQuiz, translateContent, generateVoice, type FileData } from '../services/aiService';
import Markdown from 'react-markdown';
import { cn } from '../lib/utils';
import { useLanguage } from '../contexts/LanguageContext';

export const Dashboard = () => {
  const { language, t } = useLanguage();
  const userName = localStorage.getItem('smartlearn_user_name') || 'Student';
  const notesKey = `smartlearn_saved_notes_${userName}`;

  const [topic, setTopic] = useState('');
  const [loading, setLoading] = useState(false);
  const [notes, setNotes] = useState<string | null>(null);
  const [quiz, setQuiz] = useState<any[] | null>(null);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [score, setScore] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [fileData, setFileData] = useState<FileData | null>(null);
  const [playing, setPlaying] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [lowDataMode, setLowDataMode] = useState(() => localStorage.getItem('smartlearn_low_data') === 'true');
  const [savedNotes, setSavedNotes] = useState<any[]>(() => JSON.parse(localStorage.getItem(notesKey) || '[]'));
  const [examMode, setExamMode] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceRef = useRef<AudioBufferSourceNode | null>(null);

  const handleFileRead = (file: File) => {
    setUploadedFile(file);
    const reader = new FileReader();
    reader.onload = (e) => {
      const base64Data = (e.target?.result as string).split(',')[1];
      setFileData({
        inlineData: {
          data: base64Data,
          mimeType: file.type || 'application/octet-stream'
        }
      });

      // Pre-fill topic with a helpful prompt
      const fileType = file.type.split('/')[1]?.toUpperCase() || 'FILE';
      const isImage = file.type.startsWith('image/');
      const prompt = isImage 
        ? `I have scanned this textbook page/image. Please read it and explain the key concepts in detail.`
        : `Please summarize and explain the contents of this ${fileType}: ${file.name}`;
      setTopic(prompt);
    };
    reader.readAsDataURL(file);
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = () => {
    setIsDragging(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFileRead(file);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFileRead(file);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleGenerateNotes();
    }
  };

  const handleGenerateNotes = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!topic) return;
    setLoading(true);
    setAudioUrl(null);
    try {
      const fullTopic = examMode ? `[EXAM MODE: ${examMode}] ${topic}` : topic;
      const res = await generateNotes(fullTopic, language, fileData || undefined);
      setNotes(res || '');
      setQuiz(null);
      setScore(null);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleListen = async () => {
    if (!notes) return;

    if (audioContextRef.current && playing) {
      if (audioContextRef.current.state === 'running') {
        await audioContextRef.current.suspend();
        setIsPaused(true);
      } else if (audioContextRef.current.state === 'suspended') {
        await audioContextRef.current.resume();
        setIsPaused(false);
      }
      return;
    }

    setPlaying(true);
    setIsPaused(false);
    try {
      // Get plain text for TTS (strip markdown)
      const plainText = notes.replace(/[#*`]/g, '').substring(0, 1000); 
      const base64Audio = await generateVoice(plainText, language);
      
      if (base64Audio) {
        // Decode base64 to binary
        const binaryString = atob(base64Audio);
        const bytes = new Uint8Array(binaryString.length);
        for (let i = 0; i < binaryString.length; i++) {
          bytes[i] = binaryString.charCodeAt(i);
        }
        
        // Create AudioContext (Gemini TTS returns 24kHz PCM)
        const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
        audioContextRef.current = audioContext;
        
        // Convert 16-bit PCM to Float32
        const arrayBuffer = bytes.buffer;
        const dataView = new DataView(arrayBuffer);
        const float32Array = new Float32Array(arrayBuffer.byteLength / 2);
        for (let i = 0; i < float32Array.length; i++) {
          // 16-bit PCM is signed, little-endian
          float32Array[i] = dataView.getInt16(i * 2, true) / 32768.0;
        }
        
        const audioBuffer = audioContext.createBuffer(1, float32Array.length, 24000);
        audioBuffer.getChannelData(0).set(float32Array);
        
        const source = audioContext.createBufferSource();
        sourceRef.current = source;
        source.buffer = audioBuffer;
        source.connect(audioContext.destination);
        source.onended = () => {
          setPlaying(false);
          setIsPaused(false);
          audioContextRef.current = null;
          sourceRef.current = null;
        };
        source.start();
      } else {
        setPlaying(false);
      }
    } catch (e) {
      console.error(e);
      setPlaying(false);
    }
  };

  const handleGenerateQuiz = async () => {
    if (!topic) return;
    setLoading(true);
    try {
      const fullTopic = examMode ? `[EXAM MODE: ${examMode}] ${topic}` : topic;
      const res = await generateQuiz(fullTopic, language, fileData || undefined);
      setQuiz(res);
      setScore(null);
      setAnswers({});
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitQuiz = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!quiz) return;
    let s = 0;
    quiz.forEach((q, i) => {
      if (answers[i] === q.correctAnswer) s++;
    });
    setScore(s);
    
    // Progress logic: only grows if score is >= 80% (4/5)
    const percentage = (s / quiz.length) * 100;
    
    // Persist to localStorage for Progress page
    const existingData = JSON.parse(localStorage.getItem('smartlearn_progress') || '[]');
    const newEntry = {
      topic: topic.length > 30 ? topic.substring(0, 30) + '...' : topic,
      score: s,
      total: quiz.length,
      percentage,
      date: new Date().toLocaleDateString()
    };
    
    // If percentage < 80, we reset progress (clear history or add a zero entry)
    let updatedData;
    if (percentage >= 80) {
      updatedData = [...existingData, newEntry];
    } else {
      updatedData = []; // Resetting to zero as requested previously
    }
    
    localStorage.setItem('smartlearn_progress', JSON.stringify(updatedData));
  };

  const toggleLowData = () => {
    const newVal = !lowDataMode;
    setLowDataMode(newVal);
    localStorage.setItem('smartlearn_low_data', String(newVal));
  };

  const handleSaveNotes = () => {
    if (!notes) return;
    const newSavedNote = {
      id: Date.now(),
      topic: topic.length > 50 ? topic.substring(0, 50) + '...' : topic,
      content: notes,
      date: new Date().toLocaleDateString()
    };
    const updated = [newSavedNote, ...savedNotes];
    setSavedNotes(updated);
    localStorage.setItem(notesKey, JSON.stringify(updated));
    alert(t.offline.saveSuccess);
  };

  const handleDeleteSavedNote = (id: number) => {
    const updated = savedNotes.filter(n => n.id !== id);
    setSavedNotes(updated);
    localStorage.setItem(notesKey, JSON.stringify(updated));
  };

  const handleDownloadTxt = () => {
    if (!notes) return;
    const element = document.createElement("a");
    const file = new Blob([notes], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = `${topic.substring(0, 20)}.txt`;
    document.body.appendChild(element);
    element.click();
  };

  return (
    <div className={cn("space-y-8 pb-20", lowDataMode && "data-saver")}>
      {/* Welcome Card */}
      <div className={cn(
        "p-8 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden",
        lowDataMode ? "bg-gray-100" : "bg-blue-400"
      )}>
        <div className="absolute -right-4 -bottom-4 opacity-10 rotate-12">
          {!lowDataMode && <Brain className="w-32 h-32" />}
        </div>
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-black tracking-tighter mb-2 uppercase">{t.dashboard.welcome}, {userName}! 👋</h1>
            <p className="text-xl font-bold opacity-80 uppercase tracking-wide">{t.dashboard.subtitle}</p>
          </div>
          <button 
            onClick={toggleLowData}
            className={cn(
              "flex items-center gap-2 px-4 py-2 border-2 border-black font-black text-xs uppercase transition-all",
              lowDataMode ? "bg-green-400" : "bg-white"
            )}
          >
            <Zap className={cn("w-4 h-4", lowDataMode && "fill-current")} />
            {t.offline.lowDataMode}: {lowDataMode ? "ON" : "OFF"}
          </button>
        </div>
      </div>

      {/* Input Section */}
      <div 
        className={cn(
          "bg-white p-8 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all",
          isDragging ? "bg-yellow-50 border-dashed border-yellow-600 scale-[1.01]" : ""
        )}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
      >
        <div className="flex justify-between items-center mb-4">
          <label className="text-xl font-black uppercase">{t.dashboard.inputLabel}</label>
          <div className="flex items-center gap-4">
            {uploadedFile && (
              <div className="flex items-center gap-2 bg-green-100 px-3 py-1 border-2 border-black text-xs font-black uppercase">
                <FileText className="w-4 h-4" />
                {uploadedFile.name}
                <button onClick={() => { setUploadedFile(null); setFileData(null); setTopic(''); }} className="hover:text-red-600 ml-2">×</button>
              </div>
            )}
          </div>
        </div>

        <form onSubmit={handleGenerateNotes} className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
            <textarea
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={t.dashboard.placeholder}
              className="w-full bg-white border-4 border-black pl-12 pr-24 py-4 font-bold text-lg focus:outline-none focus:bg-yellow-50 transition-colors min-h-[60px] resize-none"
              rows={1}
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
              <button 
                type="button"
                onClick={() => cameraInputRef.current?.click()}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                title={t.offline.scanBook}
              >
                <Camera className="w-5 h-5 text-black" />
              </button>
              <button 
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                title="Upload file"
              >
                <Upload className="w-5 h-5 text-black" />
              </button>
            </div>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileSelect} 
              className="hidden" 
            />
            <input 
              type="file" 
              ref={cameraInputRef} 
              accept="image/*"
              capture="environment"
              onChange={handleFileSelect} 
              className="hidden" 
            />
          </div>
          <button
            type="submit"
            disabled={loading || !topic}
            className="px-8 py-4 bg-yellow-400 font-black text-lg border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] disabled:opacity-50 disabled:translate-x-0 disabled:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <BookOpen className="w-6 h-6" />}
            {t.dashboard.generateBtn}
          </button>
        </form>

        {/* Exam Mode Selector */}
        <div className="mt-6 pt-6 border-t-2 border-black">
          <label className="text-sm font-black uppercase mb-3 block flex items-center gap-2">
            <GraduationCap className="w-4 h-4" />
            {t.offline.examMode}
          </label>
          <div className="flex flex-wrap gap-3">
            {['UPSC', 'NEET', 'TNPSC'].map((mode) => (
              <button
                key={mode}
                onClick={() => setExamMode(examMode === mode ? null : mode)}
                className={cn(
                  "px-4 py-2 border-2 border-black font-black text-sm transition-all",
                  examMode === mode 
                    ? "bg-black text-white shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)]" 
                    : "bg-white hover:bg-gray-100"
                )}
              >
                {mode}
              </button>
            ))}
            {examMode && (
              <div className="flex items-center gap-2 px-3 py-1 bg-yellow-100 border-2 border-black text-xs font-black uppercase ml-auto">
                <CheckCircle2 className="w-4 h-4 text-green-600" />
                {examMode} {t.offline.modeActive}
              </div>
            )}
          </div>
        </div>
        
        {isDragging && (
          <div className="mt-4 p-4 border-4 border-dashed border-black bg-yellow-100 flex items-center justify-center gap-4">
            <Upload className="w-8 h-8 animate-bounce" />
            <span className="text-xl font-black uppercase">Drop file to analyze</span>
          </div>
        )}
      </div>

      {/* Content Area */}
      {notes && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-8 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
        >
          <div className="flex justify-between items-center mb-8 border-b-4 border-black pb-4">
            <h2 className="text-3xl font-black uppercase flex items-center gap-3">
              <Brain className="w-8 h-8 text-blue-600" />
              {t.dashboard.notesTitle}: {topic.length > 50 ? topic.substring(0, 50) + '...' : topic}
            </h2>
            <div className="flex items-center gap-4">
              <button
                onClick={handleDownloadTxt}
                className="p-2 bg-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all"
                title={t.offline.downloadTxt}
              >
                <Download className="w-5 h-5" />
              </button>
              
              <button
                onClick={handleSaveNotes}
                className="p-2 bg-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all"
                title={t.offline.saveChat}
              >
                <Save className="w-5 h-5" />
              </button>

              <button
                onClick={handleListen}
                className="flex items-center gap-2 px-4 py-2 bg-blue-100 font-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-all disabled:opacity-50"
              >
                {playing ? (
                  isPaused ? (
                    <>
                      <Play className="w-5 h-5" />
                      RESUME
                    </>
                  ) : (
                    <>
                      <Pause className="w-5 h-5" />
                      PAUSE
                    </>
                  )
                ) : (
                  <>
                    <Volume2 className="w-5 h-5" />
                    {t.dashboard.listenBtn} ({language.toUpperCase()})
                  </>
                )}
              </button>

              <button
                onClick={handleGenerateQuiz}
                className="px-6 py-2 bg-green-400 font-black border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all"
              >
                {t.dashboard.quizBtn}
              </button>
            </div>
          </div>
          
          <audio ref={audioRef} src={audioUrl || undefined} className="hidden" onEnded={() => setPlaying(false)} />
          
          <div className="prose prose-lg max-w-none font-bold text-gray-700">
            <Markdown>{notes}</Markdown>
          </div>
        </motion.div>
      )}

      {/* Quiz Section */}
      {quiz && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-8 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
        >
          <h2 className="text-3xl font-black uppercase mb-8 border-b-4 border-black pb-4">
            {t.dashboard.quizTitle}: {topic.length > 50 ? topic.substring(0, 50) + '...' : topic}
          </h2>
          
          <form onSubmit={handleSubmitQuiz} className="space-y-10">
            {quiz.map((q, i) => (
              <div key={i} className="space-y-4">
                <p className="text-xl font-black flex gap-4">
                  <span className="bg-black text-white w-8 h-8 flex items-center justify-center shrink-0">{i + 1}</span>
                  {q.question}
                </p>
                <div className="grid md:grid-cols-2 gap-4 ml-12">
                  {q.options.map((opt: string, optIdx: number) => (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => setAnswers({ ...answers, [i]: opt })}
                      className={cn(
                        "p-4 text-left font-bold border-2 border-black transition-all",
                        answers[i] === opt 
                          ? "bg-yellow-400 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] translate-x-[-2px] translate-y-[-2px]" 
                          : "hover:bg-gray-50"
                      )}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            <div className="mt-12 pt-8 border-t-4 border-black flex flex-col items-center gap-6">
              {score === null ? (
                <button
                  type="submit"
                  className="px-12 py-4 bg-black text-white font-black text-xl border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,0.2)] hover:translate-x-[-4px] hover:translate-y-[-4px] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,0.2)] transition-all"
                >
                  {t.dashboard.submitQuiz}
                </button>
              ) : (
                <div className="text-center space-y-4">
                  <div className="text-6xl font-black">
                    {t.dashboard.score}: <span className="text-blue-600">{score}/{quiz.length}</span>
                  </div>
                  <p className="text-xl font-bold">
                    {score === quiz.length ? "PERFECT! 🏆" : score >= quiz.length / 2 ? "GOOD JOB! 👍" : "KEEP LEARNING! 📚"}
                  </p>
                  <button
                    type="button"
                    onClick={() => { setQuiz(null); setScore(null); setAnswers({}); }}
                    className="px-8 py-2 border-2 border-black font-bold hover:bg-gray-100"
                  >
                    {t.dashboard.backToNotes}
                  </button>
                </div>
              )}
            </div>
          </form>
        </motion.div>
      )}

      {/* Saved Notes Section */}
      <div className="bg-white p-8 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <h2 className="text-3xl font-black uppercase mb-8 flex items-center gap-3">
          <WifiOff className="w-8 h-8 text-orange-600" />
          {t.offline.savedNotes}
        </h2>
        
        {savedNotes.length === 0 ? (
          <div className="p-12 border-4 border-dashed border-gray-200 text-center">
            <p className="text-xl font-bold text-gray-400 uppercase">{t.offline.noSavedNotes}</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {savedNotes.map((note) => (
              <div key={note.id} className="p-6 border-4 border-black bg-orange-50 relative group">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-black uppercase line-clamp-1">{note.topic}</h3>
                    <span className="text-xs font-bold text-gray-500">{note.date}</span>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => {
                        setTopic(note.topic);
                        setNotes(note.content);
                        window.scrollTo({ top: 400, behavior: 'smooth' });
                      }}
                      className="p-2 bg-white border-2 border-black hover:bg-yellow-200 transition-colors"
                    >
                      <BookOpen className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => handleDeleteSavedNote(note.id)}
                      className="p-2 bg-white border-2 border-black hover:bg-red-200 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="text-sm line-clamp-3 opacity-70 font-bold">
                  {note.content.substring(0, 150)}...
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
