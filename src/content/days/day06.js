export default {
  day: 6,
  english: 'Modal fe\'llar: can / must / should',
  java: 'if / else',
  goal: "Dastur qanday qaror qabul qilishini va nima mumkin, nima shart ekanini inglizcha ayta olasiz.",
  grammar: [
    {
      title: 'Qachon ishlatiladi',
      body: `| So'z | Ma'nosi | Misol |
|---|---|---|
| **can** | mumkin, qila oladi | We **can use** \`else\`. |
| **must** | shart, majburiy | A condition **must be** true or false. |
| **should** | maslahat, yaxshisi | You **should test** your code. |`,
    },
    {
      title: 'Tuzilishi',
      body: `**can / must / should + oddiy fe'l.** Hamma shaxs uchun bir xil, **-s** ham, **to** ham yo'q.

- *She **can write** Java.*
- Inkor: *You **cannot (can't) use** text here. You **must not use** \`=\` here. You **shouldn't copy** code.*
- Savol: ***Can** you **explain** this code?*`,
    },
    {
      title: "Ko'p uchraydigan xato",
      body: `❌ *He can writes Java.* → ✅ *He can **write** Java.*

❌ *You must to check the condition.* → ✅ *You must **check** the condition.*`,
    },
  ],
  reading: [
    { en: 'A program **can make** decisions. We use `if` for this.', uz: "Dastur qaror qabul qila oladi. Buning uchun `if` ishlatamiz." },
    { en: 'The condition **must be** `true` or `false`. It **cannot be** a number.', uz: "Shart `true` yoki `false` bo'lishi kerak. U son bo'la olmaydi." },
    { en: 'If the condition is true, Java runs the `if` block.', uz: "Agar shart rost bo'lsa, Java `if` blokini bajaradi." },
    { en: 'We **can add** an `else` block. It runs if the condition is false.', uz: "`else` blokini qo'shishimiz mumkin. U shart yolg'on bo'lganda ishlaydi." },
    { en: 'We **can check** more conditions with `else if`.', uz: "`else if` bilan yana boshqa shartlarni tekshirishimiz mumkin." },
    { en: 'We **must use** `==` for two numbers. We **must not use** `=` in a condition.', uz: "Ikki son uchun `==` ishlatishimiz shart. Shart ichida `=` ishlatish mumkin emas." },
    { en: 'For text, we **should use** `equals`. We **should not use** `==`.', uz: "Matn uchun `equals` ishlatganimiz ma'qul. `==` ishlatmaganimiz yaxshi." },
  ],
  vocab: [
    ['decision', 'qaror'],
    ['condition', 'shart'],
    ['block', "blok ({ } ichidagi kod)"],
    ['to compare', 'taqqoslash'],
    ['to explain', 'tushuntirish'],
    ['equal', 'teng'],
    ['even / odd', 'juft / toq'],
  ],
  examples: [
    {
      title: 'if va else',
      file: 'Main.java',
      code: `public class Main {
    public static void main(String[] args) {
        int age = 16;
        if (age >= 18) {
            System.out.println("You can vote.");
        } else {
            System.out.println("You cannot vote.");
        }
    }
}`,
      output: 'You cannot vote.',
      lines: [
        { en: 'The age is 16, so the condition is false.', uz: 'Yosh 16, shuning uchun shart yolg\'on.' },
        { en: 'Java **can run** only one of the two blocks.', uz: 'Java ikki blokdan faqat bittasini bajara oladi.' },
      ],
    },
    {
      title: 'else if',
      file: 'Main.java',
      code: `public class Main {
    public static void main(String[] args) {
        int score = 75;
        if (score >= 90) {
            System.out.println("Excellent");
        } else if (score >= 60) {
            System.out.println("Good");
        } else {
            System.out.println("Try again");
        }
    }
}`,
      output: 'Good',
      lines: [
        { en: 'Java checks the conditions from top to bottom.', uz: 'Java shartlarni yuqoridan pastga tekshiradi.' },
        { en: 'We **should put** `>= 90` first.', uz: "`>= 90` ni birinchi qo'yganimiz ma'qul." },
      ],
    },
    {
      title: 'Bu kod kompilyatsiya qilinmaydi',
      file: 'Main.java',
      code: `int age = 20;
if (age = 18) {
    System.out.println("Yes");
}`,
      error: 'incompatible types: int cannot be converted to boolean',
      lines: [
        { en: '`=` gives a value. It **cannot compare** numbers.', uz: "`=` qiymat beradi. U sonlarni taqqoslay olmaydi." },
        { en: 'We **must write** `age == 18` here.', uz: 'Bu yerda `age == 18` yozishimiz shart.' },
      ],
    },
  ],
  exercises: [
    { id: 'd6-1', type: 'gap', prompt: "Takrorlash (5-kun). Fe'lni to'g'ri shaklda yozing: find", text: 'Yesterday I ___ a bug in the loop.', answers: ['found'] },
    { id: 'd6-2', type: 'gap', prompt: "can yoki must? Qoida, boshqa yo'l yo'q.", text: 'A condition ___ be true or false.', answers: ['must'] },
    { id: 'd6-3', type: 'gap', prompt: "Inkor qiling: can", text: 'An int ___ store text.', answers: ['cannot', "can't", 'can not'] },
    { id: 'd6-4', type: 'gap', prompt: 'Maslahat bering: can, must yoki should?', text: 'It is a good idea. You ___ test your code every day.', answers: ['should'] },
    { id: 'd6-5', type: 'order', prompt: 'Savol tuzing.', words: ['Can', 'you', 'explain', 'this', 'code?'] },
    { id: 'd6-6', type: 'order', prompt: 'Gap tuzing.', words: ['We', 'must', 'not', 'use', 'text', 'here.'] },
    { id: 'd6-7', type: 'translate', prompt: 'Inglizchaga tarjima qiling: «Men Java kodini yoza olaman.»', answers: ['I can write Java code', 'I can write code in Java', 'I can write a Java code'] },
    { id: 'd6-8', type: 'translate', prompt: 'Xatoni tuzatib, gapni qayta yozing: «He can writes Java.»', answers: ['He can write Java'] },
    { id: 'd6-9', type: 'code', exact: true, prompt: "n juft son ekanini tekshiring. Bo'sh joyga taqqoslash belgisini yozing.", code: 'int n = 4;\nif (n % 2 ___ 0) {\n    System.out.println("Even");\n}', answers: ['=='], hint: '% bo\'lishdagi qoldiqni beradi. Juft sonda qoldiq 0 ga teng.' },
    { id: 'd6-10', type: 'code', prompt: 'Dastur nimani chiqaradi?', code: 'int x = 7;\nif (x > 10) {\n    System.out.println("Big");\n} else {\n    System.out.println("Small");\n}', answers: ['Small'] },
  ],
  quiz: [
    { q: 'She ___ Java very well.', options: ['can writes', 'can write', 'can to write'], answer: 1, explain: "can + oddiy fe'l." },
    { q: 'What must a condition be?', options: ['true or false', 'a number', 'a String'], answer: 0, explain: 'Shart har doim boolean.' },
    { q: 'When does the else block run?', options: ['Always', 'If the condition is true', 'If the condition is false'], answer: 2, explain: "else: shart yolg'on bo'lganda." },
    { q: "«Test yozganingiz ma'qul» inglizcha qanday?", options: ['You can write tests.', 'You should write tests.', 'You must not write tests.'], answer: 1, explain: 'Maslahat → should.' },
    { q: 'How should we compare two strings?', options: ['a == b', 'a = b', 'a.equals(b)'], answer: 2, explain: "equals matnning o'zini solishtiradi." },
    { q: "Qaysi gap to'g'ri?", options: ['You must to check the code.', 'You must check the code.', 'You must checks the code.'], answer: 1, explain: "must dan keyin to ham, -s ham yo'q." },
  ],
  speaking: {
    question: 'What can you do in Java?',
    uz: "Java'da nimalar qila olasiz?",
    template: "I can write simple programs in Java. I can use variables, loops and methods. I can also use if and else for decisions. I can't ___ yet, but I am learning it now. I think a good developer should ___ every day.",
    tip: "Faqat rostdan qila oladigan ishingizni ayting. can't ni cho'zibroq ayting, aks holda can bo'lib eshitiladi.",
  },
}
