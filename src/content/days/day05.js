export default {
  day: 5,
  english: "Past Simple: o'tgan zamon",
  java: 'Metodlar',
  goal: "Topgan va tuzatgan xatoyingiz haqida inglizcha hikoya qila olasiz.",
  grammar: [
    {
      title: 'Qachon ishlatiladi',
      body: `**Past Simple** tugagan ish uchun: *yesterday, last week, in 2024, two days ago*. Suhbatda tajriba haqidagi hikoyalar asosan shu zamonda.

- *Yesterday I **fixed** a bug.*
- *The method **returned** a wrong number.*`,
    },
    {
      title: 'Tuzilishi',
      body: `Hamma shaxs uchun **bitta shakl**, -s yo'q.

- To'g'ri fe'llar: **-ed**. *work → worked, fix → fixed, use → used, try → tried*
- Noto'g'ri fe'llarni yodlaymiz:

| Hozir | O'tgan | Ma'nosi |
|---|---|---|
| write | **wrote** | yozmoq |
| find | **found** | topmoq |
| have | **had** | ega bo'lmoq |
| get | **got** | olmoq |
| is / are | **was / were** | bo'lmoq |

Inkor va savol: **didn't / did** + oddiy fe'l. *It **didn't work**. What **did** you **do**?*`,
    },
    {
      title: "Ko'p uchraydigan xato",
      body: `❌ *It didn't worked.* → ✅ *It didn't **work**.* O'tgan zamon *did* ichida.

❌ *Yesterday I write a method.* → ✅ *Yesterday I **wrote** a method.*`,
    },
  ],
  reading: [
    { en: 'Yesterday I **wrote** a method. A method is a block of code with a name.', uz: 'Kecha men metod yozdim. Metod bu nomi bor kod bloki.' },
    { en: 'I **called** it `add`. It **had** two parameters: `a` and `b`.', uz: "Uni `add` deb nomladim. Uning ikkita parametri bor edi: `a` va `b`." },
    { en: 'I **wanted** the sum, but the method **returned** a wrong number.', uz: "Menga yig'indi kerak edi, lekin metod noto'g'ri son qaytardi." },
    { en: 'I **called** `add(5, 3)` and **got** 2. The correct answer **was** 8.', uz: "`add(5, 3)` ni chaqirdim va 2 oldim. To'g'ri javob 8 edi." },
    { en: 'I **checked** the code and **found** the bug. I **used** `-`, not `+`.', uz: "Kodni tekshirdim va xatoni topdim. `+` emas, `-` ishlatgan ekanman." },
    { en: 'I **changed** one character and **ran** the program again. It **worked**!', uz: "Bitta belgini o'zgartirdim va dasturni yana ishga tushirdim. Ishladi!" },
  ],
  vocab: [
    ['method', 'metod'],
    ['parameter', 'parametr (metodga beriladigan qiymat nomi)'],
    ['to return', 'qaytarish'],
    ['to call', 'chaqirish; nomlash'],
    ['bug', 'xato (dasturda)'],
    ['wrong', "noto'g'ri"],
    ['yesterday', 'kecha'],
    ['ago', 'oldin (two days ago)'],
  ],
  examples: [
    {
      title: 'Xatoli metod',
      file: 'Main.java',
      code: `public class Main {
    static int add(int a, int b) {
        return a - b;
    }

    public static void main(String[] args) {
        System.out.println(add(5, 3));
    }
}`,
      output: '2',
      lines: [
        { en: 'I **wanted** 8, but I **got** 2.', uz: 'Menga 8 kerak edi, lekin 2 oldim.' },
        { en: 'The method **used** the wrong operator.', uz: "Metod noto'g'ri operatorni ishlatdi." },
      ],
    },
    {
      title: 'Tuzatilgan metod',
      file: 'Main.java',
      code: `public class Main {
    static int add(int a, int b) {
        return a + b;
    }

    public static void main(String[] args) {
        int result = add(5, 3);
        System.out.println("Result: " + result);
    }
}`,
      output: 'Result: 8',
      lines: [
        { en: 'I **changed** `-` to `+`.', uz: "`-` ni `+` ga o'zgartirdim." },
        { en: 'The first `int` is the return type: the method returns a whole number.', uz: 'Birinchi `int` qaytish tipi: metod butun son qaytaradi.' },
      ],
    },
    {
      title: 'Hech narsa qaytarmaydigan metod',
      file: 'Main.java',
      code: `public class Main {
    static void greet(String name) {
        System.out.println("Hello, " + name);
    }

    public static void main(String[] args) {
        greet("Ali");
        greet("Vali");
    }
}`,
      output: 'Hello, Ali\nHello, Vali',
      lines: [
        { en: '`void` means: the method doesn\'t return a value.', uz: '`void`: metod qiymat qaytarmaydi degani.' },
        { en: 'We **wrote** the method once and **called** it twice.', uz: 'Metodni bir marta yozdik va ikki marta chaqirdik.' },
      ],
    },
  ],
  exercises: [
    { id: 'd5-1', type: 'gap', prompt: "Takrorlash (4-kun). Fe'lni to'g'ri shaklda yozing: learn", text: 'I ___ Java this month.', answers: ['am learning', "'m learning"] },
    { id: 'd5-2', type: 'gap', prompt: "Fe'lni to'g'ri shaklda yozing: fix", text: 'Yesterday I ___ a bug.', answers: ['fixed'] },
    { id: 'd5-3', type: 'gap', prompt: "Fe'lni to'g'ri shaklda yozing: write", text: 'She ___ a new method last week.', answers: ['wrote'], hint: "Noto'g'ri fe'l." },
    { id: 'd5-4', type: 'gap', prompt: "Fe'lni to'g'ri shaklda yozing: find", text: 'We ___ the problem two days ago.', answers: ['found'] },
    { id: 'd5-5', type: 'gap', prompt: "Fe'lni to'g'ri shaklda yozing: not / work", text: 'The code ___ yesterday.', answers: ["didn't work", 'did not work'] },
    { id: 'd5-6', type: 'order', prompt: 'Savol tuzing.', words: ['How', 'did', 'you', 'fix', 'the', 'bug?'] },
    { id: 'd5-7', type: 'translate', prompt: "Inglizchaga tarjima qiling: «Metod noto'g'ri son qaytardi.»", answers: ['The method returned a wrong number', 'The method returned the wrong number', 'The method returned an incorrect number', 'Method returned a wrong number'] },
    { id: 'd5-8', type: 'translate', prompt: "Xatoni tuzatib, gapni qayta yozing: «It didn't worked.»", answers: ["It didn't work"] },
    { id: 'd5-9', type: 'code', exact: true, prompt: "Metod yig'indini qaytarsin. Bo'sh joyni to'ldiring.", code: 'static int sum(int a, int b) {\n    ___ a + b;\n}', answers: ['return'] },
    { id: 'd5-10', type: 'code', prompt: 'Dastur nimani chiqaradi?', code: 'static int twice(int n) {\n    return n * 2;\n}\n\n// main ichida:\nSystem.out.println(twice(6));', answers: ['12'] },
  ],
  quiz: [
    { q: 'I ___ the program yesterday.', options: ['run', 'ran', 'am running'], answer: 1, explain: 'yesterday → Past Simple: run → ran.' },
    { q: 'What ___ you do?', options: ['did', 'was', 'does'], answer: 0, explain: "O'tgan zamonda savol did bilan." },
    { q: "Qaysi gap to'g'ri?", options: ["I didn't found it.", "I didn't find it.", "I don't found it."], answer: 1, explain: "didn't + oddiy fe'l." },
    { q: 'What does void mean?', options: ["The method doesn't return a value.", 'The method returns 0.', 'The method has no name.'], answer: 0, explain: 'void: qaytadigan qiymat yo‘q.' },
    { q: 'static int add(int a, int b) — what are a and b?', options: ['Return types', 'Parameters', 'Classes'], answer: 1, explain: 'Qavs ichida parametrlar yoziladi.' },
    { q: 'The tests ___ green yesterday.', options: ['was', 'were', 'did'], answer: 1, explain: "Tests ko'plik → were." },
  ],
  speaking: {
    question: 'Tell me about a bug you fixed.',
    uz: 'Tuzatgan xatoyingiz haqida gapirib bering.',
    template: 'Last ___, I worked on ___. I found a bug: ___ didn\'t work. First, I checked the code. Then I found the problem: ___. I changed ___ and tested it again. After that, it worked.',
    tip: "Haqiqiy voqeani ayting: muammo → nima qildingiz → natija. Fe'llar o'tgan zamonda bo'lsin.",
  },
}
