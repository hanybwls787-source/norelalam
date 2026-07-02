"use client";

import { useState } from "react";
import { Sun, Heart, Sparkles, ChevronUp } from "lucide-react";

const fullArticle = [
  {
    heading: "✝️ الحياة مع المسيح",
    body: `الحياة مع المسيح ليست مجرد قوانين نتبعها، بل هي علاقة حية تنبض بالحب والسلام. في وسط عالم مليء بالضجيج والقلق، يقدم لنا يسوع دعوة مفتوحة: "تعالوا إلي يا جميع المتعبين والثقيلي الأحمال، وأنا أريحكم."`,
  },
  {
    heading: "💡 نور العالم",
    body: `كل يوم هو فرصة جديدة لنعكس نوره في حياتنا. عندما نسمح لمحبته أن تملأ قلوبنا، نصبح تلقائياً نوراً يضيء العتمة حولنا، وملحاً يعطي طعماً للحياة. قال يسوع: "أنا هو نور العالم، من يتبعني لا يمشي في الظلمة بل يكون له نور الحياة." (يوحنا 8: 12)`,
  },
  {
    heading: "❤️ محبة الله اللامحدودة",
    body: `"لأَنَّهُ هكَذَا أَحَبَّ اللهُ الْعَالَمَ حَتَّى بَذَلَ ابْنَهُ الْوَحِيدَ، لِكَيْ لاَ يَهْلِكَ كُلُّ مَنْ يُؤْمِنُ بِهِ بَلْ تَكُونُ لَهُ الْحَيَاةُ الأَبَدِيَّةُ." (يوحنا 3: 16). هذه المحبة ليست مشروطة ولا حدود لها. المسيح مات من أجلنا ونحن بعد خطاة، ليثبت أن محبته أعظم من كل خطية وأعمق من كل جرح.`,
  },
  {
    heading: "🕊️ السلام الحقيقي",
    body: `في عالم تسوده الحروب والقلق والاضطراب، يقدم المسيح شيئاً لا يستطيع العالم أن يعطيه: السلام الحقيقي. "السَّلاَمَ أَتْرُكُ لَكُمْ. سَلاَمِي أُعْطِيكُمْ. لَيْسَ كَمَا يُعْطِي الْعَالَمُ أُعْطِيكُمْ أَنَا." (يوحنا 14: 27). هذا السلام يفوق كل عقل ويحرس قلوبنا وأفكارنا.`,
  },
  {
    heading: "🙌 القوة في الضعف",
    body: `كثيراً ما نظن أن الضعف عيب، لكن المسيح يعلمنا أن في ضعفنا تظهر قوته. "أَسْتَطِيعُ كُلَّ شَيْءٍ فِي الْمَسِيحِ الَّذِي يُقَوِّينِي." (فيلبي 4: 13). حين نعترف بعجزنا أمامه، يملأنا بقوة لا تأتي من الإنسان بل من روح الله القدوس.`,
  },
  {
    heading: "🌱 النمو الروحي كل يوم",
    body: `الحياة الروحية كالنبتة، تحتاج إلى ماء ونور يومي. الصلاة وقراءة الكلمة والشركة مع المؤمنين هي غذاء الروح. "أُثْبُتُوا فِيَّ وَأَنَا فِيكُمْ. كَمَا أَنَّ الْغُصْنَ لاَ يَقْدِرُ أَنْ يَأْتِيَ بِثَمَرٍ مِنْ ذَاتِهِ إِنْ لَمْ يَثْبُتْ فِي الْكَرْمَةِ، كَذلِكَ أَنْتُمْ أَيْضاً إِنْ لَمْ تَثْبُتُوا فِيَّ." (يوحنا 15: 4)`,
  },
  {
    heading: "🤲 الصلاة كلام مع الآب",
    body: `الصلاة ليست طقساً رسمياً بل هي حوار حي مع أب يحب ويسمع. يسوع علّمنا أن نصلي بثقة وبساطة: "اُطْلُبُوا تُعْطَوْا. اِلْتَمِسُوا تَجِدُوا. اِقْرَعُوا يُفْتَحْ لَكُمْ." (متى 7: 7). كل صلاة صغيرة بإيمان تُحرك قلب الآب السماوي.`,
  },
  {
    heading: "🌟 الرجاء الأبدي",
    body: `مهما كانت الظروف قاسية، للمؤمن رجاء لا يُؤخذ منه. المسيح قام من الأموات وانتصر على الموت، وهذا الانتصار هو ضماننا نحن أيضاً. "أَنَا هُوَ الْقِيَامَةُ وَالْحَيَاةُ. مَنْ آمَنَ بِي وَلَوْ مَاتَ فَسَيَحْيَا." (يوحنا 11: 25). الأمل في المسيح لا يُخزي.`,
  },
];

export default function Home() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header Area */}
      <div className="bg-gradient-to-br from-primary-600 to-primary-800 text-white p-6 pt-12 pb-16 rounded-b-[2.5rem] shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-10 pointer-events-none transform translate-x-4 -translate-y-4">
          <Sun size={120} />
        </div>

        <div className="relative z-10">
          <h1 className="text-3xl font-extrabold mb-1">نور العالم</h1>
          <p className="text-primary-100 text-sm font-medium mb-6">
            تأملات روحية وحياة مع المسيح
          </p>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20 shadow-inner">
            <h2 className="text-primary-50 text-xs uppercase tracking-wider mb-2 flex items-center font-bold">
              <Sparkles size={14} className="ml-1" />
              الآية الرئيسية
            </h2>
            <p className="text-xl font-bold leading-relaxed">
              "أَنْتُمْ مِلْحُ الأَرْضِ... أَنْتُمْ نُورُ الْعَالَمِ"
            </p>
            <p className="text-sm mt-2 text-primary-200 opacity-90">
              (متى 5: 13-14)
            </p>
          </div>
        </div>
      </div>

      <div className="p-5 -mt-6 relative z-20 space-y-6">
        {/* Verse of the day */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 dark:border-slate-800">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-lg flex items-center text-slate-800 dark:text-white">
              <Sun className="text-accent ml-2" size={20} />
              آية اليوم
            </h3>
          </div>

          <div className="text-center p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl">
            <p className="text-lg font-bold text-slate-700 dark:text-slate-200 leading-loose">
              "اَللهُ مَحَبَّةٌ، وَمَنْ يَثْبُتُ فِي الْمَحَبَّةِ يَثْبُتُ فِي اللهِ وَاللهُ فِيهِ"
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-3">
              (1 يوحنا 4: 16)
            </p>
          </div>
        </section>

        {/* Article */}
        <section
          className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 dark:border-slate-800 mb-8"
          dir="rtl"
        >
          <h3 className="font-bold text-lg flex items-center text-slate-800 dark:text-white mb-4">
            <Heart className="text-red-400 ml-2" size={20} fill="currentColor" />
            تأمل قصير
          </h3>

          <div className="space-y-3 text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
            <p>{fullArticle[0].body}</p>
            <p>{fullArticle[1].body}</p>
          </div>

          {expanded && (
            <div className="mt-5 space-y-6 text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
              {fullArticle.slice(2).map((section, i) => (
                <div key={i}>
                  <h4 className="font-bold text-base text-slate-700 dark:text-slate-200 mb-2">
                    {section.heading}
                  </h4>
                  <p>{section.body}</p>
                </div>
              ))}
            </div>
          )}

          <button
            onClick={() => setExpanded(!expanded)}
            className="mt-5 w-full py-3 bg-primary-50 dark:bg-slate-800 text-primary-700 dark:text-primary-400 font-bold rounded-xl"
          >
            {expanded ? "إخفاء" : "اقرأ المزيد"}
          </button>
        </section>
      </div>
    </div>
  );
}