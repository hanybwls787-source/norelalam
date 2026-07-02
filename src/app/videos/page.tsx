"use client";

import { useState } from "react";
import { Play, Video, X, ExternalLink, ChevronRight, Clock, User } from "lucide-react";

type Sermon = {
  id: number;
  title: string;
  preacher: string;
  youtubeId: string;
  duration: string;
  category: string;
};

export default function VideosPage() {
  const [activeSermon, setActiveSermon] = useState<Sermon | null>(null);

  const sermons: Sermon[] = [
    {
      id: 1,
      title: "كيف أسمع صوت الله في حياتي؟",
      preacher: "أبونا داود لمعي",
      youtubeId: "9z2OSYCONX4",
      duration: "45:20",
      category: "تأمل روحي",
    },
    {
      id: 2,
      title: "الرجاء في وسط الضيقات",
      preacher: "البابا شنوده الثالث",
      youtubeId: "ePomdrvSF4s",
      duration: "32:15",
      category: "عظة",
    },
    {
      id: 3,
      title: "معنى المحبة الحقيقية",
      preacher: "أبونا بولس جورج",
      youtubeId: "loJjAyj9aVQ",
      duration: "50:00",
      category: "تعليم",
    },
  ];

  const openYouTube = (youtubeId: string) => {
    window.open(`https://www.youtube.com/watch?v=${youtubeId}`, "_blank");
  };

  return (
    <div className="flex flex-col min-h-screen pb-6 bg-slate-50 dark:bg-slate-950">
      {/* Header */}
      <div className="bg-primary-600 text-white p-6 pt-12 pb-8 rounded-b-3xl shadow-md">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Video size={26} />
          عظات وتأملات
        </h1>
        <p className="text-primary-100 mt-2 text-sm opacity-90">
          غذاء الروح من خلال كلمات النعمة
        </p>
      </div>

      {/* Sermon Cards */}
      <div className="p-5 flex-1 space-y-5 mt-2">
        {sermons.map((sermon) => (
          <div
            key={sermon.id}
            onClick={() => setActiveSermon(sermon)}
            className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-800 transition-transform active:scale-[0.98] cursor-pointer"
          >
            {/* Thumbnail */}
            <div className="relative h-48 w-full group">
              <img
                src={`https://img.youtube.com/vi/${sermon.youtubeId}/hqdefault.jpg`}
                alt={sermon.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <div className="w-14 h-14 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-white/50 transition-colors">
                  <Play className="text-white fill-white ml-1" size={24} />
                </div>
              </div>
              <div className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded-md font-medium">
                {sermon.duration}
              </div>
              <div className="absolute top-3 right-3 bg-primary-600/90 text-white text-xs px-2 py-1 rounded-md font-medium">
                {sermon.category}
              </div>
            </div>

            {/* Card Body */}
            <div className="p-4 flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-slate-800 dark:text-white mb-1 line-clamp-1">
                  {sermon.title}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {sermon.preacher}
                </p>
              </div>
              <ChevronRight
                size={18}
                className="text-slate-400 dark:text-slate-600 flex-shrink-0 mr-2 rotate-180"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Sheet */}
      {activeSermon && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40 bg-black/50"
            onClick={() => setActiveSermon(null)}
          />

          {/* Sheet */}
          <div className="fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-slate-900 rounded-t-3xl shadow-2xl p-6 animate-in slide-in-from-bottom duration-300">
            {/* Handle */}
            <div className="w-10 h-1 bg-slate-200 dark:bg-slate-700 rounded-full mx-auto mb-5" />

            {/* Close */}
            <button
              onClick={() => setActiveSermon(null)}
              className="absolute top-5 left-5 w-8 h-8 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
            >
              <X size={16} />
            </button>

            {/* Thumbnail row */}
            <div className="flex gap-4 mb-5">
              <div className="relative w-28 h-18 rounded-xl overflow-hidden flex-shrink-0">
                <img
                  src={`https://img.youtube.com/vi/${activeSermon.youtubeId}/hqdefault.jpg`}
                  alt={activeSermon.title}
                  className="w-28 h-20 object-cover rounded-xl"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center rounded-xl">
                  <Play className="text-white fill-white" size={18} />
                </div>
              </div>
              <div className="flex-1 min-w-0 pt-1">
                <h2 className="font-bold text-slate-800 dark:text-white text-base leading-snug mb-2">
                  {activeSermon.title}
                </h2>
                <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400 text-sm mb-1">
                  <User size={13} />
                  <span>{activeSermon.preacher}</span>
                </div>
                <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400 text-sm">
                  <Clock size={13} />
                  <span>{activeSermon.duration}</span>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <button
              onClick={() => {
                openYouTube(activeSermon.youtubeId);
                setActiveSermon(null);
              }}
              className="w-full bg-red-600 hover:bg-red-700 active:scale-[0.98] transition-all text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 text-base"
            >
              <Play className="fill-white" size={20} />
              شاهد على YouTube
              <ExternalLink size={16} className="opacity-70" />
            </button>

            <p className="text-center text-xs text-slate-400 dark:text-slate-600 mt-3">
              سيتم فتح الفيديو في تطبيق أو متصفح YouTube
            </p>
          </div>
        </>
      )}
    </div>
  );
}