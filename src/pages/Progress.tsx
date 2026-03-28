import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { TrendingUp, Award, AlertTriangle, BookOpen } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const StatCard = ({ icon: Icon, label, value, color }: any) => (
  <div className="bg-white p-6 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
    <div className={`${color} p-3 border-2 border-black w-fit mb-4`}>
      <Icon className="w-6 h-6" />
    </div>
    <div className="text-sm font-black text-gray-500 uppercase tracking-wider">{label}</div>
    <div className="text-4xl font-black tracking-tighter">{value}</div>
  </div>
);

export const Progress = () => {
  const { t } = useLanguage();
  const [progressData, setProgressData] = useState<any[]>([]);
  const [stats, setStats] = useState({
    topicsLearned: 0,
    avgScore: 0,
    studyHours: 0,
    weakAreas: 0
  });

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('smartlearn_progress') || '[]');
    setProgressData(data);

    if (data.length > 0) {
      const totalScore = data.reduce((acc: number, curr: any) => acc + curr.percentage, 0);
      const uniqueTopics = new Set(data.map((d: any) => d.topic)).size;
      
      setStats({
        topicsLearned: uniqueTopics,
        avgScore: Math.round(totalScore / data.length),
        studyHours: Math.round(data.length * 0.5), // Assume 30 mins per quiz session
        weakAreas: data.filter((d: any) => d.percentage < 80).length
      });
    } else {
      setStats({
        topicsLearned: 0,
        avgScore: 0,
        studyHours: 0,
        weakAreas: 0
      });
    }
  }, []);

  // Format data for LineChart (Weekly Performance)
  const chartData = progressData.length > 0 
    ? progressData.slice(-7).map((d) => ({ name: d.date, score: d.percentage }))
    : [
        { name: 'Mon', score: 0 },
        { name: 'Tue', score: 0 },
        { name: 'Wed', score: 0 },
        { name: 'Thu', score: 0 },
        { name: 'Fri', score: 0 },
        { name: 'Sat', score: 0 },
        { name: 'Sun', score: 0 },
      ];

  // Format data for BarChart (Subject Mastery)
  const subjectData = progressData.length > 0
    ? Array.from(new Set(progressData.map(d => d.topic))).map(topic => {
        const topicEntries = progressData.filter(d => d.topic === topic);
        const avgProgress = topicEntries.reduce((acc, curr) => acc + curr.percentage, 0) / topicEntries.length;
        return { topic, progress: Math.round(avgProgress) };
      })
    : [
        { topic: 'Physics', progress: 0 },
        { topic: 'History', progress: 0 },
        { topic: 'Biology', progress: 0 },
        { topic: 'Math', progress: 0 },
      ];

  return (
    <div className="space-y-8 pb-20">
      <h1 className="text-5xl font-black tracking-tighter uppercase">{t.progress.title}</h1>

      <div className="grid md:grid-cols-4 gap-6">
        <StatCard icon={BookOpen} label={t.progress.topicsLearned} value={stats.topicsLearned} color="bg-blue-400" />
        <StatCard icon={Award} label={t.progress.avgScore} value={`${stats.avgScore}%`} color="bg-yellow-400" />
        <StatCard icon={TrendingUp} label={t.progress.studyHours} value={stats.studyHours} color="bg-green-400" />
        <StatCard icon={AlertTriangle} label={t.progress.weakAreas} value={stats.weakAreas} color="bg-red-400" />
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Weekly Performance */}
        <div className="bg-white p-8 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <h2 className="text-2xl font-black uppercase mb-8">{t.progress.weeklyPerformance}</h2>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#000" />
                <XAxis dataKey="name" stroke="#000" tick={{ fontWeight: 'bold' }} />
                <YAxis stroke="#000" tick={{ fontWeight: 'bold' }} domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '4px solid black',
                    fontWeight: 'bold'
                  }} 
                />
                <Line 
                  type="monotone" 
                  dataKey="score" 
                  stroke="#2563eb" 
                  strokeWidth={4} 
                  dot={{ r: 6, fill: '#000', stroke: '#000' }} 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Topic Progress */}
        <div className="bg-white p-8 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <h2 className="text-2xl font-black uppercase mb-8">{t.progress.subjectMastery}</h2>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={subjectData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#000" />
                <XAxis dataKey="topic" stroke="#000" tick={{ fontWeight: 'bold' }} />
                <YAxis stroke="#000" tick={{ fontWeight: 'bold' }} domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '4px solid black',
                    fontWeight: 'bold'
                  }} 
                />
                <Bar dataKey="progress" fill="#fbbf24" stroke="#000" strokeWidth={2} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Weak Areas List */}
      <div className="bg-white p-8 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <h2 className="text-2xl font-black uppercase mb-6">{t.progress.areasForImprovement}</h2>
        {stats.weakAreas > 0 ? (
          <div className="space-y-4">
            {progressData.filter(d => d.percentage < 80).map((d, i) => (
              <div key={i} className="p-4 border-2 border-black bg-red-50 flex justify-between items-center">
                <span className="font-black uppercase">{d.topic}</span>
                <span className="font-bold text-red-600">{t.progress.score}: {d.percentage}%</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-gray-100 p-8 border-2 border-dashed border-black text-center">
            <p className="text-xl font-black uppercase text-gray-400">{t.progress.noWeakAreas}</p>
            <p className="font-bold text-gray-400 mt-2">{t.progress.recommendations}</p>
          </div>
        )}
      </div>
    </div>
  );
};
