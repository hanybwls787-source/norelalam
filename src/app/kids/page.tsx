"use client";

import { useState } from "react";
import { Baby, Star, ArrowRight } from "lucide-react";

const stories = [
  {
    id: 1,
    title: "قصة نوح والفلك",
    desc: "إزاي نوح بنى سفينة كبيرة وجمع فيها كل الحيوانات",
    badge: "الطوفان العظيم",
    badgeColor: "bg-blue-100 dark:bg-blue-900/40",
    badgeText: "text-blue-700 dark:text-blue-300",
    cardBg: "bg-blue-50 dark:bg-blue-950/30",
    heroBg: "from-blue-400 to-cyan-500",
    heroEmoji: "⛵🌊🌈",
    heroSubtitle: "الطوفان العظيم",
    cardEmoji: "⛵",
    cardEmojiSub: "🌊",
    content: {
      lead: "زمان زمان، كان في راجل طيب جداً اسمه نوح. كان بيحب ربنا ويعمل كل حاجة كويسة.",
      sections: [
        {
          title: "🌧️ لما قال ربنا لنوح",
          text: "قال ربنا لنوح: 'يا نوح، هتيجي مطرة كبيرة جداً تغرق الأرض كلها. اعمل سفينة كبيرة من الخشب وحط فيها عيلتك وجوز من كل الحيوانات!'",
          bannerEmoji: "🌧️⛈️🌩️",
          bannerBg: "from-slate-400 to-blue-600",
          bannerLabel: "العاصفة القادمة",
        },
        {
          title: "🐘 السفينة الكبيرة",
          text: "نوح سمع الكلام وبنى السفينة. دخلت فيها الأسود والفيلة والزرافات والحمام وكل الحيوانات، اتنين اتنين. وبعدين نزل المطر لـ ٤٠ يوم وليلة!",
          bannerEmoji: "🦁🐘🦒🕊️",
          bannerBg: "from-amber-400 to-orange-500",
          bannerLabel: "الحيوانات في السفينة",
        },
        {
          title: "🌈 قوس قزح",
          text: "لما المطر وقف، وقفت السفينة على جبل. خرج نوح وعيلته والحيوانات كلها. وبعتلهم ربنا قوس قزح في السما وقال: 'ده وعدي معاكم، مش هيجي طوفان تاني!'",
          bannerEmoji: "🌈☀️🏔️",
          bannerBg: "from-yellow-400 to-pink-500",
          bannerLabel: "وعد ربنا",
        },
      ],
      moral:
        "ربنا بيحمي اللي بيسمعوا كلامه ويثقوا فيه. لو اتكلنا على ربنا زي نوح، هو هيكون معانا دايماً! 🌈",
    },
  },
  {
    id: 2,
    title: "داود البطل الصغير",
    desc: "قصة الولد الشجاع اللي غلب جليات الجبار",
    badge: "داود وجليات",
    badgeColor: "bg-amber-100 dark:bg-amber-900/40",
    badgeText: "text-amber-700 dark:text-amber-300",
    cardBg: "bg-amber-50 dark:bg-amber-950/30",
    heroBg: "from-amber-400 to-orange-500",
    heroEmoji: "🪨⚔️👑",
    heroSubtitle: "البطل الصغير",
    cardEmoji: "🪨",
    cardEmojiSub: "👑",
    content: {
      lead: "داود كان ولد صغير بيرعى الغنم. مش كبير ومش قوي، بس كان قلبه ملان إيمان بربنا.",
      sections: [
        {
          title: "😱 جليات المخيف",
          text: "كان في جندي ضخم اسمه جليات، طوله تقريباً ثلاثة أمتار! كان بيعيّط كل يوم: 'مين فيكم يجي يتحارب معايا؟' والجنود كلهم كانوا خايفين.",
          bannerEmoji: "😱⚔️🛡️",
          bannerBg: "from-red-400 to-rose-600",
          bannerLabel: "جليات الجبار",
        },
        {
          title: "🪨 داود مش خايف!",
          text: "قال داود: 'أنا هروح!' الكل ضحك عليه. بس داود قال: 'ربنا بيحميني!' أخد مقلاعه وخمس طوبات من النهر. رمى طوبة واحدة... وجليات وقع على طول!",
          bannerEmoji: "💪🙏🪨",
          bannerBg: "from-green-400 to-teal-500",
          bannerLabel: "الإيمان يتغلب",
        },
        {
          title: "👑 الملك الصغير",
          text: "بعد سنين كتير، داود بقى ملك على إسرائيل كلها. ربنا اختاره مش عشان كبير أو قوي، لكن عشان قلبه كان طيب ومحب لربنا.",
          bannerEmoji: "👑⭐🎉",
          bannerBg: "from-yellow-400 to-amber-500",
          bannerLabel: "الملك المختار",
        },
      ],
      moral:
        "مش مهم تكون كبير أو قوي. اللي مهم تثق في ربنا زي داود. ربنا بيقدر يعمل معجزات بأيدي ناس صغيرة! 🌟",
    },
  },
  {
    id: 3,
    title: "يونان في بطن الحوت",
    desc: "إيه اللي حصل ليونان لما ما سمعش كلام ربنا؟",
    badge: "الحوت العملاق",
    badgeColor: "bg-teal-100 dark:bg-teal-900/40",
    badgeText: "text-teal-700 dark:text-teal-300",
    cardBg: "bg-teal-50 dark:bg-teal-950/30",
    heroBg: "from-teal-400 to-blue-600",
    heroEmoji: "🐋🌊🙏",
    heroSubtitle: "الحوت العملاق",
    cardEmoji: "🐋",
    cardEmojiSub: "🌊",
    content: {
      lead: "يونان كان نبي بيكلمه ربنا. يوم من الأيام ربنا قاله اذهب لمدينة نينوى وقول للناس يرجعوا لي.",
      sections: [
        {
          title: "🚢 يونان فرّ!",
          text: "يونان ما عاوزش يروح. ركب في مركب هرب في الاتجاه التاني خالص. بس ربنا بعت ريح وعاصفة كبيرة على البحر، والمركب كاد يغرق!",
          bannerEmoji: "🚢⛈️🌪️",
          bannerBg: "from-slate-500 to-blue-700",
          bannerLabel: "العاصفة والهروب",
        },
        {
          title: "🐋 جوه الحوت",
          text: "قال يونان للبحارة: 'رموني في البحر والعاصفة هتوقف.' رموه... وبلعه حوت عملاق! قعد يونان جوه الحوت ثلاث أيام وليالي يصلي ويقول يا ربي سامحني.",
          bannerEmoji: "🐋🌊😰",
          bannerBg: "from-blue-700 to-indigo-800",
          bannerLabel: "ثلاث أيام في الحوت",
        },
        {
          title: "✅ لما رجع يونان",
          text: "لما يونان تاب ورجع لربنا، أمر الحوت يلفظه على الشاطئ. مرة تانية قال له ربنا اذهب لنينوى، والمرة دي يونان راح. والناس هناك تابت وربنا سامحهم!",
          bannerEmoji: "🏖️☀️🎊",
          bannerBg: "from-teal-400 to-green-500",
          bannerLabel: "العودة والتوبة",
        },
      ],
      moral:
        "حتى لو بعدنا عن ربنا، هو دايماً مستني رجوعنا. لما نتوب ونرجع، ربنا بيسامح ويفرح بينا! 💙",
    },
  },
];

type Section = {
  title: string;
  text: string;
  bannerEmoji: string;
  bannerBg: string;
  bannerLabel: string;
};

type StoryContent = {
  lead: string;
  sections: Section[];
  moral: string;
};

type Story = {
  id: number;
  title: string;
  desc: string;
  badge: string;
  badgeColor: string;
  badgeText: string;
  cardBg: string;
  heroBg: string;
  heroEmoji: string;
  heroSubtitle: string;
  cardEmoji: string;
  cardEmojiSub: string;
  content: StoryContent;
};

function EmojiHero({ story }: { story: Story }) {
  return (
    <div
      className={`w-full h-52 bg-gradient-to-br ${story.heroBg} flex flex-col items-center justify-center relative overflow-hidden`}
    >
      {/* decorative circles */}
      <div className="absolute top-3 left-3 w-16 h-16 rounded-full bg-white/10" />
      <div className="absolute bottom-3 right-3 w-24 h-24 rounded-full bg-white/10" />
      <div className="absolute top-8 right-8 w-10 h-10 rounded-full bg-white/15" />

      <div className="text-5xl mb-2 drop-shadow-lg tracking-widest">
        {story.heroEmoji}
      </div>
      <div className="text-white font-extrabold text-xl drop-shadow">
        {story.title}
      </div>
      <div className="text-white/80 text-sm mt-1">{story.heroSubtitle}</div>
    </div>
  );
}

function EmojiSectionBanner({ sec }: { sec: Section }) {
  return (
    <div
      className={`w-full rounded-2xl bg-gradient-to-r ${sec.bannerBg} flex flex-col items-center justify-center py-5 mt-3 relative overflow-hidden`}
    >
      <div className="absolute left-3 top-2 w-12 h-12 rounded-full bg-white/10" />
      <div className="absolute right-4 bottom-2 w-8 h-8 rounded-full bg-white/10" />
      <div className="text-4xl mb-1 tracking-widest drop-shadow">
        {sec.bannerEmoji}
      </div>
      <span className="text-white/90 text-xs font-semibold">{sec.bannerLabel}</span>
    </div>
  );
}

function StoryArticle({
  story,
  onBack,
}: {
  story: Story;
  onBack: () => void;
}) {
  const { content } = story;
  return (
    <div className="flex flex-col min-h-screen" dir="rtl">
      {/* top bar */}
      <div className="sticky top-0 z-10 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 px-4 py-3 flex items-center gap-2">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white transition-colors text-sm"
        >
          <ArrowRight size={18} />
          <span>رجوع</span>
        </button>
      </div>

      {/* hero banner */}
      <EmojiHero story={story} />

      <div className="p-5 flex-1">
        <h1 className="text-2xl font-extrabold text-slate-800 dark:text-white mb-2 leading-snug">
          {story.title}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
          {content.lead}
        </p>

        {content.sections.map((sec, i) => (
          <div key={i} className="mb-7">
            <h2 className="text-base font-bold text-slate-700 dark:text-slate-200 mb-2">
              {sec.title}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {sec.text}
            </p>
            <EmojiSectionBanner sec={sec} />
          </div>
        ))}

        {/* moral box */}
        <div className="rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 mt-2">
          <span className="block font-bold text-sm text-slate-700 dark:text-slate-200 mb-1">
            💡 الدرس المستفاد
          </span>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {content.moral}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function KidsPage() {
  const [activeStory, setActiveStory] = useState<Story | null>(null);

  if (activeStory) {
    return (
      <StoryArticle story={activeStory} onBack={() => setActiveStory(null)} />
    );
  }

  return (
    <div className="flex flex-col min-h-screen pb-6" dir="rtl">
      {/* header */}
      <div className="bg-gradient-to-r from-pink-400 to-purple-500 text-white p-6 pt-12 pb-8 rounded-b-[2rem] shadow-lg text-center relative overflow-hidden">
        <div className="absolute top-4 left-4 opacity-20">
          <Star size={40} fill="currentColor" />
        </div>
        <div className="absolute bottom-4 right-4 opacity-20">
          <Star size={30} fill="currentColor" />
        </div>
        <div className="inline-flex items-center justify-center p-3 bg-white/20 rounded-full mb-3 backdrop-blur-sm">
          <Baby size={32} />
        </div>
        <h1 className="text-3xl font-extrabold mb-1">قصص الأطفال</h1>
        <p className="text-white/90 text-sm">
          حكايات الكتاب المقدس لأحبائنا الصغار
        </p>
      </div>

      {/* story cards */}
      <div className="p-5 flex-1 space-y-4 mt-2">
        {stories.map((story) => (
          <button
            key={story.id}
            onClick={() => setActiveStory(story)}
            className={`w-full text-right rounded-3xl overflow-hidden flex flex-row shadow-sm border border-white/50 active:scale-[0.98] transition-transform ${story.cardBg}`}
          >
            {/* emoji card thumb */}
            <div className="w-1/3 p-2">
              <div
                className={`w-full h-24 rounded-2xl bg-gradient-to-br ${story.heroBg} flex flex-col items-center justify-center relative overflow-hidden`}
              >
                <div className="absolute top-1 left-1 w-8 h-8 rounded-full bg-white/10" />
                <div className="text-3xl leading-none">{story.cardEmoji}</div>
                <div className="text-xl leading-none mt-0.5">{story.cardEmojiSub}</div>
              </div>
            </div>

            <div className="w-2/3 p-4 pl-5 flex flex-col justify-center">
              <span
                className={`text-xs font-semibold px-2 py-0.5 rounded-full w-fit mb-1 ${story.badgeColor} ${story.badgeText}`}
              >
                {story.badge}
              </span>
              <h3 className="font-bold text-base text-slate-800 dark:text-white mb-1">
                {story.title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                {story.desc}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}