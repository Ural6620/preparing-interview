export default {
  day: 13,
  english: 'Passive Voice: is stored, was created',
  java: 'HashMap',
  goal: "Ma'lumot bilan nima qilinishini (saqlanadi, topiladi, o'chiriladi) inglizcha tushuntira olasiz.",
  grammar: [
    {
      title: 'Qachon ishlatiladi',
      body: `**Passive** ishni kim qilgani muhim bo'lmaganda. O'zbekcha "saqla**n**adi, yarat**il**di" shakllari.

- Active: *HashMap **stores** the value.*
- Passive: *The value **is stored** in a HashMap.*

Texnik hujjatlarda juda ko'p uchraydi.`,
    },
    {
      title: 'Tuzilishi',
      body: `**to be + fe'lning 3-shakli (V3)**

| Zamon | Misol |
|---|---|
| Hozirgi | The key **is checked**. Values **are stored**. |
| O'tgan | The object **was created**. Two bugs **were found**. |
| can / must bilan | A value **can be changed**. |

- Inkor: *The value **isn't saved**.* Savol: *Where **is** the value **stored**?*
- Kim qilganini aytish uchun **by**: *It was written **by** our team.*`,
    },
    {
      title: "Ko'p uchraydigan xato",
      body: `❌ *The value stored in a map.* → ✅ *The value **is** stored in a map.*

❌ *The object was create.* → ✅ *The object was **created**.*`,
    },
  ],
  reading: [
    { en: 'In a `HashMap`, data **is stored** in pairs: a key and a value.', uz: "`HashMap` da ma'lumot juft bo'lib saqlanadi: kalit va qiymat." },
    { en: 'For example, a phone number **is stored** under a name. The name is the key.', uz: "Masalan, telefon raqami ism ostida saqlanadi. Ism kalit bo'ladi." },
    { en: 'When we call `put`, the hash code of the key **is calculated**.', uz: "`put` ni chaqirganimizda kalitning hash kodi hisoblanadi." },
    { en: 'The hash code shows a place in memory. This place **is called** a bucket.', uz: "Hash kod xotiradagi joyni ko'rsatadi. Bu joy bucket deb ataladi." },
    { en: 'When we call `get`, the same bucket **is checked**, and the value **is found** very fast.', uz: "`get` ni chaqirganimizda o'sha bucket tekshiriladi va qiymat juda tez topiladi." },
    { en: 'If two keys have the same bucket, both pairs **are kept** there. The keys **are compared** with `equals`.', uz: "Agar ikki kalitning bucketi bir xil bo'lsa, ikkala juftlik ham o'sha yerda saqlanadi. Kalitlar `equals` bilan solishtiriladi." },
    { en: 'Each key is unique. If we use the same key again, the old value **is replaced**.', uz: "Har bir kalit yagona. Agar o'sha kalitni yana ishlatsak, eski qiymat almashtiriladi." },
  ],
  vocab: [
    ['key', 'kalit'],
    ['pair', 'juftlik'],
    ['to calculate', 'hisoblash'],
    ['to replace', 'almashtirish'],
    ['to keep', 'saqlash, ushlab turish'],
    ['unique', 'yagona, takrorlanmas'],
    ['is called', 'deb ataladi'],
  ],
  examples: [
    {
      title: 'put va get',
      file: 'Main.java',
      code: `import java.util.HashMap;
import java.util.Map;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> ages = new HashMap<>();
        ages.put("Ali", 25);
        ages.put("Guli", 30);
        ages.put("Ali", 26);

        System.out.println(ages.get("Ali"));
        System.out.println(ages.size());
        System.out.println(ages.get("Vali"));
    }
}`,
      output: '26\n2\nnull',
      lines: [
        { en: 'The old value 25 **was replaced** by 26.', uz: 'Eski qiymat 25 26 ga almashtirildi.' },
        { en: 'The key `"Vali"` **was not found**, so the answer is `null`.', uz: "`\"Vali\"` kaliti topilmadi, shuning uchun javob `null`." },
      ],
    },
    {
      title: "So'zlarni sanash",
      file: 'Main.java',
      code: `import java.util.HashMap;
import java.util.Map;

public class Main {
    public static void main(String[] args) {
        String[] words = {"java", "sql", "java", "java"};
        Map<String, Integer> counts = new HashMap<>();
        for (String word : words) {
            int old = counts.getOrDefault(word, 0);
            counts.put(word, old + 1);
        }
        System.out.println("java: " + counts.get("java"));
        System.out.println("sql: " + counts.get("sql"));
    }
}`,
      output: 'java: 3\nsql: 1',
      lines: [
        { en: 'Each word **is used** as a key.', uz: "Har bir so'z kalit sifatida ishlatiladi." },
        { en: 'If the key **isn\'t found**, `getOrDefault` returns 0.', uz: "Agar kalit topilmasa, `getOrDefault` 0 qaytaradi." },
        { en: 'This task **is** often **given** in interviews.', uz: "Bu vazifa interview'larda ko'p beriladi." },
      ],
    },
  ],
  exercises: [
    { id: 'd13-1', type: 'gap', prompt: 'Takrorlash (12-kun). who yoki which?', text: 'A map is an object ___ stores pairs.', answers: ['which', 'that'] },
    { id: 'd13-2', type: 'gap', prompt: "Fe'lni Passive'da, hozirgi zamonda yozing: store", text: 'The value ___ in a map.', answers: ['is stored'] },
    { id: 'd13-3', type: 'gap', prompt: "Fe'lni Passive'da, hozirgi zamonda yozing: compare", text: 'The keys ___ with equals.', answers: ['are compared'], hint: "keys ko'plik." },
    { id: 'd13-4', type: 'gap', prompt: "Fe'lni Passive'da, o'tgan zamonda yozing: find", text: 'The bug ___ yesterday.', answers: ['was found'] },
    { id: 'd13-5', type: 'gap', prompt: "Fe'lni Passive'da yozing: change", text: 'This value can ___.', answers: ['be changed'], hint: 'can + be + V3.' },
    { id: 'd13-6', type: 'order', prompt: 'Savol tuzing.', words: ['Where', 'is', 'the', 'value', 'stored?'] },
    { id: 'd13-7', type: 'translate', prompt: 'Inglizchaga tarjima qiling: «Obyekt yaratildi.»', answers: ['The object was created', 'An object was created', 'Object was created', 'The object has been created'] },
    { id: 'd13-8', type: 'translate', prompt: 'Xatoni tuzatib, gapni qayta yozing: «The old value is replace.»', answers: ['The old value is replaced'] },
    { id: 'd13-9', type: 'code', exact: true, prompt: "Map'ga juftlik qo'shing. Metod nomini yozing.", code: 'Map<String, Integer> map = new HashMap<>();\nmap.___("Ali", 25);\nSystem.out.println(map.get("Ali"));', answers: ['put'] },
    { id: 'd13-10', type: 'code', prompt: 'Dastur nimani chiqaradi?', code: 'Map<String, Integer> map = new HashMap<>();\nmap.put("a", 1);\nmap.put("a", 5);\nSystem.out.println(map.get("a") + " " + map.size());', answers: ['5 1'], hint: "Bir xil kalit: eski qiymat almashtiriladi." },
  ],
  quiz: [
    { q: 'Bytecode ___ by the compiler.', options: ['creates', 'is created', 'is create'], answer: 1, explain: 'is + V3: kompilyator tomonidan yaratiladi.' },
    { q: 'How is data stored in a HashMap?', options: ['In key and value pairs', 'Only in one line of text', 'In two arrays with the same name'], answer: 0, explain: 'HashMap: kalit va qiymat juftligi.' },
    { q: 'What happens if we put the same key again?', options: ['There is an exception.', 'Two values are stored.', 'The old value is replaced.'], answer: 2, explain: 'Kalit yagona, eski qiymat almashadi.' },
    { q: 'What does get return if the key is not found?', options: ['0', 'null', 'false'], answer: 1, explain: 'Kalit topilmasa null qaytadi.' },
    { q: 'Two bugs ___ last week.', options: ['were found', 'was found', 'were find'], answer: 0, explain: "Ko'plik, o'tgan zamon → were + V3." },
    { q: 'Which method compares the keys in one bucket?', options: ['size', 'println', 'equals'], answer: 2, explain: 'hashCode bucketni topadi, equals kalitlarni solishtiradi.' },
  ],
  speaking: {
    question: 'How does a HashMap work?',
    uz: 'HashMap qanday ishlaydi?',
    template: 'In a HashMap, data is stored in pairs: a key and a value. When we call put, the hash code of the key is calculated, and the pair is stored in a bucket. When we call get, the same bucket is checked. If there are many keys in one bucket, they are compared with equals. So a value is usually found very fast.',
    tip: "Bu Java interview'larida eng ko'p so'raladigan savollardan biri. Tartibni saqlang: put → bucket → get → equals.",
  },
}
