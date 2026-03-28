import React, { useState } from 'react';
import { Search, Filter, MoreVertical, User, ArrowUpRight, FileDown, X, CheckCircle2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { useLanguage } from '../contexts/LanguageContext';

const mockReportData = [
  { name: 'Alice Johnson', score: 92, grade: 'A+', topic: 'Quantum Physics' },
  { name: 'Bob Smith', score: 78, grade: 'B', topic: 'French Revolution' },
  { name: 'Charlie Brown', score: 85, grade: 'A', topic: 'Photosynthesis' },
  { name: 'Diana Prince', score: 95, grade: 'A+', topic: 'Organic Chemistry' },
  { name: 'Ethan Hunt', score: 64, grade: 'C', topic: 'Calculus' },
];

export const TeacherDashboard = () => {
  const { t } = useLanguage();
  const [showReport, setShowReport] = useState(false);

  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h1 className="text-5xl font-black tracking-tighter uppercase">{t.teacher.title}</h1>
        <button 
          onClick={() => setShowReport(true)}
          className="px-6 py-3 bg-black text-white font-black border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,0.2)] transition-all flex items-center gap-2"
        >
          <FileDown className="w-5 h-5" />
          {t.teacher.exportBtn}
        </button>
      </div>

      {/* Stats Row */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white p-6 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <div className="text-sm font-black text-gray-500 uppercase mb-2">{t.teacher.totalStudents}</div>
          <div className="text-4xl font-black">5</div>
        </div>
        <div className="bg-white p-6 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <div className="text-sm font-black text-gray-500 uppercase mb-2">{t.teacher.avgProgress}</div>
          <div className="text-4xl font-black">82%</div>
        </div>
        <div className="bg-white p-6 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <div className="text-sm font-black text-gray-500 uppercase mb-2">{t.teacher.activeQuizzes}</div>
          <div className="text-4xl font-black">12</div>
        </div>
      </div>

      <div className="bg-white p-12 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-center">
        <div className="bg-gray-100 p-8 border-2 border-dashed border-black">
          <p className="text-2xl font-black uppercase text-gray-400">{t.teacher.liveAnalytics}</p>
          <p className="font-bold text-gray-400 mt-2">{t.teacher.clickToView}</p>
        </div>
      </div>

      {/* Report Modal */}
      {showReport && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl border-8 border-black shadow-[20px_20px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
            <div className="bg-yellow-400 p-6 border-b-8 border-black flex justify-between items-center">
              <h2 className="text-3xl font-black uppercase tracking-tighter">{t.teacher.reportTitle}</h2>
              <button onClick={() => setShowReport(false)} className="p-2 hover:bg-black/10 transition-colors">
                <X className="w-8 h-8" />
              </button>
            </div>
            
            <div className="p-8 space-y-6 max-h-[60vh] overflow-y-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b-4 border-black">
                    <th className="text-left p-4 font-black uppercase">{t.teacher.studentName}</th>
                    <th className="text-left p-4 font-black uppercase">{t.teacher.topic}</th>
                    <th className="text-center p-4 font-black uppercase">{t.teacher.mark}</th>
                    <th className="text-center p-4 font-black uppercase">{t.teacher.grade}</th>
                  </tr>
                </thead>
                <tbody>
                  {mockReportData.map((student, i) => (
                    <tr key={i} className="border-b-2 border-black/10 hover:bg-gray-50 transition-colors">
                      <td className="p-4 font-bold">{student.name}</td>
                      <td className="p-4 font-bold text-gray-600">{student.topic}</td>
                      <td className="p-4 text-center font-black">{student.score}%</td>
                      <td className="p-4 text-center">
                        <span className={cn(
                          "px-3 py-1 border-2 border-black font-black",
                          student.grade.startsWith('A') ? "bg-green-400" : "bg-yellow-400"
                        )}>
                          {student.grade}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-8 bg-gray-100 border-t-8 border-black flex justify-end gap-4">
              <button 
                onClick={() => setShowReport(false)}
                className="px-8 py-3 bg-white font-black border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all"
              >
                {t.teacher.close}
              </button>
              <button 
                className="px-8 py-3 bg-blue-400 font-black border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all flex items-center gap-2"
              >
                <FileDown className="w-5 h-5" />
                {t.teacher.downloadPdf}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
