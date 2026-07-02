"use client";

import { useState } from "react";
import { BookOpen, Copy, Check, Filter } from "lucide-react";

export default function VersesPage() {
  const [activeCategory, setActiveCategory] = useState("الكل");
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const categories = ["الكل", "الخوف", "التعزية", "الرجاء", "ضعف الإيمان", "الصلاة", "المحبة"];

  const allVerses = [
    {
      id: 1,
      category: "الخوف",
      text: "لاَ تَخَفْ لأَنِّي مَعَكَ. لاَ تَتَلَفَّتْ لأَنِّي إِلهُكَ.",
      reference: "إشعياء 41: 10"
    },
    {
      id: 2,
      category: "التعزية",
      text: "طُوبَى لِلْحَزَانَى، لأَنَّهُمْ يَتَعَزَّوْنَ.",
      reference: "متى 5: 4"
    },
    {
      id: 3,
      category: "الرجاء",
      text: "لأَنِّي عَرَفْتُ الأَفْكَارَ الَّتِي أَنَا مُفْتَكِرٌ بِهَا عَنْكُمْ، يَقُولُ الرَّبُّ، أَفْكَارَ سَلاَمٍ لاَ شَرّ، لأُعْطِيَكُمْ آخِرَةً وَرَجَاءً.",
      reference: "إرْمِيَا 29: 11"
    },
    {
      id: 4,
      category: "ضعف الإيمان",
      text: "فَقَالَ لَهُ يَسُوعُ: «إِنْ كُنْتَ تَسْتَطِيعُ أَنْ تُؤْمِنَ. كُلُّ شَيْءٍ مُسْتَطَاعٌ لِلْمُؤْمِنِ».",
      reference: "مرقس 9: 23"
    },
    {
      id: 5,
      category: "المحبة",
      text: "اَلْمَحَبَّةُ تَتَأَنَّى وَتَرْفُقُ. اَلْمَحَبَّةُ لاَ تَحْسِدُ. اَلْمَحَبَّةُ لاَ تَتَفَاخَرُ، وَلاَ تَنْتَفِخُ.",
      reference: "كورنثوس الأولى 13: 4"
    },
    {
      id: 6,
      category: "الصلاة",
      text: "اِسْأَلُوا تُعْطَوْا. اُطْلُبُوا تَجِدُوا. اِقْرَعُوا يُفْتَحْ لَكُمْ.",
      reference: "متى 7: 7"
    }
  ];

  const filteredVerses = activeCategory === "الكل" 
    ? allVerses 
    : allVerses.filter(verse => verse.category === activeCategory);

  const handleCopy = (verse: { id: number, text: string, reference: string }) => {
    const textToCopy = `"${verse.text}" - ${verse.reference}`;
    navigator.clipboard.writeText(textToCopy);
    setCopiedId(verse.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="flex flex-col min-h-screen pb-6">
      <div className="bg-primary-700 text-white p-6 pt-12 pb-6 rounded-b-[2rem] shadow-lg">
        <h1 className="text-3xl font-bold flex items-center mb-1">
          <BookOpen className="ml-3" size={28} />
          آيات معزية
        </h1>
        <p className="text-primary-100 text-sm">
          كلام الله حَيٌّ وَفَعَّالٌ
        </p>
        
        <div className="mt-6 -mx-2 overflow-x-auto pb-2 flex gap-2 hide-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-bold transition-all ${
                activeCategory === cat 
                  ? "bg-white text-primary-700 shadow-md transform scale-105" 
                  : "bg-primary-600 text-white/90 border border-primary-500 hover:bg-primary-500"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="p-5 flex-1 space-y-4 mt-2">
        <div className="flex items-center text-slate-500 dark:text-slate-400 text-sm mb-2">
          <Filter size={16} className="ml-2" />
          <span>التصنيف الحالي: <strong>{activeCategory}</strong></span>
        </div>

        {filteredVerses.map((verse) => (
          <div key={verse.id} className="bg-white dark:bg-slate-900 rounded-2xl p-5 shadow-sm border border-slate-100 dark:border-slate-800">
            <span className="inline-block px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs rounded-md mb-3 font-semibold">
              {verse.category}
            </span>
            
            <p className="text-lg font-bold text-slate-800 dark:text-white leading-loose mb-3">
              "{verse.text}"
            </p>
            
            <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-50 dark:border-slate-800/50">
              <span className="text-sm font-bold text-primary-600 dark:text-primary-400">
                {verse.reference}
              </span>
              
              <button 
                onClick={() => handleCopy(verse)}
                className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 transition-colors text-slate-500 dark:text-slate-400"
                aria-label="نسخ الآية"
              >
                {copiedId === verse.id ? (
                  <Check size={16} className="text-green-500" />
                ) : (
                  <Copy size={16} />
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

      <style jsx global>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
