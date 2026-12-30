export default {
  day: 16,
  english: 'Bog\'lovchilar: because, so, although, that\'s why',
  java: 'String: == va equals, o\'zgarmaslik',
  goal: "Texnik javobingizga sabab va natija qo'shib, «nega?» savoliga to'liq javob bera olasiz.",
  grammar: [
    {
      title: 'Qachon ishlatiladi',
      body: `| So'z | Ma'nosi | Misol |
|---|---|---|
| **because** | chunki (sabab) | We use \`equals\` **because** it compares text. |
| **so** | shuning uchun (natija) | It compares text, **so** we use it. |
| **that's why** | mana shuning uchun | A String is safe. **That's why** we use it as a key. |
| **although** | garchi … bo'lsa ham | **Although** the text is the same, the objects are different. |
| **however** | biroq (yangi gap) | It is simple. **However**, it is slow. |`,
    },
    {
      title: 'because va because of',
      body: `- **because + gap**: *It failed **because** the value was null.*
- **because of + ot**: *It failed **because of** a null value.*

**However** dan keyin vergul qo'yiladi.`,
    },
    {
      title: "Ko'p uchraydigan xato",
      body: `❌ *Although the text is the same, but the objects are different.* → ✅ *Although the text is the same, the objects are different.* **although** va **but** birga ishlatilmaydi.

❌ *Because it is safe, so we use it.* → ✅ *Because it is safe, we use it.* **because** va **so** ham birga kelmaydi.`,
    },
  ],
  reading: [
    { en: 'A `String` is an object, **so** a variable holds a reference to it, not the text.', uz: "`String` obyekt, shuning uchun o'zgaruvchi matnni emas, unga havolani (reference) saqlaydi." },
    { en: 'The `==` operator compares references. **That\'s why** it is not good for text.', uz: "`==` operatori havolalarni solishtiradi. Shuning uchun u matnga to'g'ri kelmaydi." },
    { en: 'We use `equals` **because** it compares the text.', uz: "Biz `equals` ishlatamiz, chunki u matnni solishtiradi." },
    { en: '**Although** two strings have the same text, they can be different objects.', uz: "Ikki stringning matni bir xil bo'lsa ham, ular boshqa-boshqa obyekt bo'lishi mumkin." },
    { en: 'A `String` is immutable. This means that it cannot be changed after it is created.', uz: "`String` o'zgarmas. Ya'ni yaratilgandan keyin uni o'zgartirib bo'lmaydi." },
    { en: 'It never changes, **so** many parts of a program can use the same `String` safely.', uz: "U hech qachon o'zgarmaydi, shuning uchun dasturning ko'p qismi bitta `String` ni xavfsiz ishlata oladi." },
    { en: 'Java keeps string literals in the string pool **because** this saves memory.', uz: "Java string literallarini string pool'da saqlaydi, chunki bu xotirani tejaydi." },
    { en: '**However**, many changes in a loop create many objects. **That\'s why** we use `StringBuilder` there.', uz: "Biroq sikldagi ko'p o'zgarishlar ko'p obyekt yaratadi. Shuning uchun u yerda `StringBuilder` ishlatamiz." },
  ],
  vocab: [
    ['reference', 'havola (obyekt manzili)'],
    ['immutable', "o'zgarmas"],
    ['to compare', 'solishtirish'],
    ['literal', "literal (kodga to'g'ridan-to'g'ri yozilgan qiymat)"],
    ['string pool', "string pool (tayyor stringlar ombori)"],
    ['to save memory', 'xotirani tejash'],
    ['reason', 'sabab'],
  ],
  examples: [
    {
      title: '== va equals',
      file: 'Main.java',
      code: `public class Main {
    public static void main(String[] args) {
        String a = "java";
        String b = "java";
        String c = new String("java");

        System.out.println(a == b);
        System.out.println(a == c);
        System.out.println(a.equals(c));
    }
}`,
      output: 'true\nfalse\ntrue',
      lines: [
        { en: '`a == b` is true **because** both variables use one object from the string pool.', uz: "`a == b` true, chunki ikkala o'zgaruvchi string pool'dagi bitta obyektni ishlatadi." },
        { en: '`new` always creates a new object, **so** `a == c` is false.', uz: "`new` har doim yangi obyekt yaratadi, shuning uchun `a == c` false." },
        { en: '**Although** the objects are different, `equals` returns true.', uz: "Obyektlar boshqa bo'lsa ham, `equals` true qaytaradi." },
      ],
    },
    {
      title: "String o'zgarmaydi",
      file: 'Main.java',
      code: `public class Main {
    public static void main(String[] args) {
        String name = "ali";
        name.toUpperCase();
        System.out.println(name);

        name = name.toUpperCase();
        System.out.println(name);
    }
}`,
      output: 'ali\nALI',
      lines: [
        { en: 'The first line prints `ali` **because** `toUpperCase` returns a new `String`.', uz: "Birinchi qatorda `ali` chiqadi, chunki `toUpperCase` yangi `String` qaytaradi." },
        { en: 'We didn\'t save the result, **so** it was lost.', uz: "Natijani saqlamadik, shuning uchun u yo'qoldi." },
      ],
    },
    {
      title: 'StringBuilder',
      file: 'Main.java',
      code: `public class Main {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder();
        for (int i = 1; i <= 5; i++) {
            sb.append(i);
        }
        System.out.println(sb);
        System.out.println(sb.reverse());
    }
}`,
      output: '12345\n54321',
      lines: [
        { en: 'A `StringBuilder` can be changed, **so** the loop uses only one builder object.', uz: "`StringBuilder` ni o'zgartirish mumkin, shuning uchun sikl faqat bitta builder obyektini ishlatadi." },
      ],
    },
  ],
  exercises: [
    { id: 'd16-1', type: 'gap', prompt: "Takrorlash (15-kun). Fe'lni to'g'ri shaklda yozing: compare", text: 'We use equals ___ two strings.', answers: ['to compare', 'for comparing'] },
    { id: 'd16-2', type: 'gap', prompt: 'because yoki so?', text: 'We use equals ___ it compares the text.', answers: ['because'] },
    { id: 'd16-3', type: 'gap', prompt: 'because yoki so?', text: 'A String never changes, ___ it is safe.', answers: ['so'] },
    { id: 'd16-4', type: 'gap', prompt: 'although yoki because?', text: '___ the text is the same, the objects are different.', answers: ['Although'] },
    { id: 'd16-5', type: 'gap', prompt: 'because yoki because of?', text: 'The program crashed ___ a null value.', answers: ['because of'], hint: "Keyin gap emas, ot keladi." },
    { id: 'd16-6', type: 'order', prompt: "Gap tuzing (That's why bilan boshlang).", words: ["That's", 'why', 'we', 'use', 'equals', 'here.'] },
    { id: 'd16-7', type: 'translate', prompt: "Inglizchaga tarjima qiling: «Men Java o'rganyapman, chunki u mashhur.»", answers: ['I am learning Java because it is popular', 'I am studying Java because it is popular', 'I learn Java because it is popular'] },
    { id: 'd16-8', type: 'translate', prompt: 'Xatoni tuzatib, gapni qayta yozing: «Although it is simple, but it is slow.»', answers: ['Although it is simple, it is slow', 'It is simple, but it is slow'] },
    { id: 'd16-9', type: 'code', exact: true, prompt: "Matnlarni to'g'ri solishtiring. Metod nomini yozing.", code: 'String a = "x";\nString b = new String("x");\nSystem.out.println(a.___(b));', answers: ['equals'] },
    { id: 'd16-10', type: 'code', prompt: 'Dastur nimani chiqaradi?', code: 'String s = "Hi";\ns.concat(" Ali");\nSystem.out.println(s);', answers: ['Hi'], hint: "concat yangi String qaytaradi, natija saqlanmagan." },
  ],
  quiz: [
    { q: 'What does == compare for objects?', options: ['The text', 'The references', 'The length'], answer: 1, explain: "Obyektlarda == havolalarni solishtiradi." },
    { q: 'It is late, ___ I will finish it tomorrow.', options: ['because', 'although', 'so'], answer: 2, explain: 'Natija → so.' },
    { q: 'What does "immutable" mean?', options: ['It cannot be changed.', 'It cannot be read.', 'It is always empty.'], answer: 0, explain: "Immutable: yaratilgandan keyin o'zgarmaydi." },
    { q: "Qaysi gap to'g'ri?", options: ['Because it is safe, so we use it.', 'Because it is safe, we use it.', 'It is safe because we use it so.'], answer: 1, explain: 'because va so bitta gapda birga kelmaydi.' },
    { q: 'What is better for many text changes in a loop?', options: ['String', 'int', 'StringBuilder'], answer: 2, explain: "String har safar yangi obyekt yaratadi, StringBuilder esa o'zini o'zgartiradi." },
    { q: 'Where does Java keep string literals?', options: ['In the string pool', 'In a loop', 'In the constructor'], answer: 0, explain: "Bir xil literallar string pool'da bitta obyekt bo'ladi." },
  ],
  speaking: {
    question: 'Why is String immutable in Java?',
    uz: "Nega Java'da String o'zgarmas?",
    template: "A String cannot be changed after it is created. There are some good reasons for this. First, it saves memory, because Java can keep one object in the string pool and use it many times. Second, it is safe, because no one can change the text. That's why a String is a good key for a HashMap. However, if we change text many times, we should use StringBuilder.",
    tip: "«Why» savoliga reja: ta'rif → First, … because … → Second, … because … → However, … .",
  },
}
