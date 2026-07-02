import { BookHeart, Feather } from "lucide-react";

export default function PoemsPage() {
  const poems = [
    {
      id: 1,
      title: "أحبك يا رب يا قوتي",
      excerpt: "أحبك يا رب يا قوتي، الرب صخرتي وحصني ومنقذي. إلهي صخرتي به أحتمي. ترسي وقرن خلاصي وملجإي.",
      author: "مزمور 18",
    },
    {
      id: 2,
      title: "ترنيمة حب",
      excerpt: "يا يسوع يا غالي، يا ساكن في خيالي. حبك غير حالي، ونور لي طريقي. مهما تبعد الأيام، انت هو السلام.",
      author: "شعر روحي",
    },
    {
      id: 3,
      title: "في حضنك",
      excerpt: "في حضنك أرتاح، وتزول كل الجراح. أجد فيك الأمان، يا نبع الحنان. كل ما فيّ يسبحك، روحي وقلبي يعظمك.",
      author: "تأملات",
    }
  ];

  return (
    <div className="flex flex-col min-h-screen pb-6">
      <div className="bg-primary-900 text-white p-6 pt-12 pb-8 rounded-b-[2rem] shadow-lg relative overflow-hidden">
        <div className="absolute -right-4 -bottom-4 opacity-10">
          <BookHeart size={150} />
        </div>
        <h1 className="text-3xl font-bold flex items-center mb-1">
          <Feather className="ml-3" size={28} />
          أشعار وكلمات
        </h1>
        <p className="text-primary-200 text-sm">
          كلمات تلمس القلب وتنعش الروح
        </p>
      </div>

      <div className="p-5 flex-1 space-y-6 mt-4 relative z-10">
        {poems.map((poem) => (
          <div key={poem.id} className="relative bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800">
            <div className="absolute top-0 right-6 -translate-y-1/2 bg-primary-100 dark:bg-primary-900/50 p-2 rounded-full border-4 border-white dark:border-slate-950">
              <BookHeart className="text-primary-600 dark:text-primary-400" size={16} />
            </div>
            
            <h3 className="font-bold text-lg text-slate-800 dark:text-white mb-3 mt-1">
              {poem.title}
            </h3>
            
            <div className="relative">
              <span className="text-4xl text-primary-200 dark:text-slate-800 absolute -top-4 -right-2 font-serif opacity-50">"</span>
              <p className="text-slate-600 dark:text-slate-300 leading-loose text-sm font-medium z-10 relative pr-4">
                {poem.excerpt}
              </p>
            </div>
            
            <div className="mt-4 pt-4 border-t border-slate-50 dark:border-slate-800 flex justify-end">
              <span className="text-xs font-bold text-primary-500 bg-primary-50 dark:bg-slate-800 px-3 py-1 rounded-full">
                {poem.author}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
