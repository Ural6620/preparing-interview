export default {
  day: 10,
  english: 'Past Continuous: was / were + -ing',
  java: 'Xatolar: try / catch',
  goal: "Muammo chiqqan paytda nima bo'layotganini hikoya qilib bera olasiz.",
  grammar: [
    {
      title: 'Qachon ishlatiladi',
      body: `**Past Continuous** o'tgan zamonda, ma'lum paytda **davom etayotgan** ish uchun. Ko'pincha Past Simple bilan birga keladi:

- *I **was testing** the app **when** it crashed.* (tekshirayotgan edim, birdan ishdan chiqdi)

| Uzoq ish: Past Continuous | Qisqa voqea: Past Simple |
|---|---|
| The loop **was running** | when the error **happened**. |`,
    },
    {
      title: 'Tuzilishi',
      body: `**was / were + fe'l-ing**

- I / he / she / it **was** working. You / we / they **were** working.
- Inkor: *It **wasn't working**.*
- Savol: *What **were** you **doing** when it crashed?*
- **while** dan keyin uzoq ish: ***While** I **was reading** the log, I found the problem.*`,
    },
    {
      title: "Ko'p uchraydigan xato",
      body: `❌ *I testing the app when it crashed.* → ✅ *I **was** testing the app when it crashed.*

❌ *The app was crashing when I clicked the button.* → ✅ *The app **crashed** when I clicked the button.* Bir lahzalik voqea → Past Simple.`,
    },
  ],
  reading: [
    { en: 'Yesterday I **was testing** a small program.', uz: 'Kecha men kichik dasturni tekshirayotgan edim.' },
    { en: 'The loop **was reading** an array when the program crashed.', uz: "Sikl massivni o'qiyotgan edi, shunda dastur ishdan chiqdi." },
    { en: 'I saw an exception in the console: `ArrayIndexOutOfBoundsException`.', uz: "Konsolda exception ko'rdim: `ArrayIndexOutOfBoundsException`." },
    { en: 'The array had three elements, but the program **was looking** for index 3.', uz: "Massivda uchta element bor edi, lekin dastur 3-indeksni qidirayotgan edi." },
    { en: 'While I **was reading** the message, I found the line with the problem.', uz: "Xabarni o'qiyotganimda muammoli qatorni topdim." },
    { en: 'First, I fixed the condition of the loop.', uz: "Avval siklning shartini to'g'riladim." },
    { en: 'Then I learned about `try` and `catch`. The `catch` block runs if there is an exception, and the program doesn\'t crash.', uz: "Keyin `try` va `catch` haqida o'rgandim. Exception bo'lsa `catch` bloki ishlaydi va dastur ishdan chiqmaydi." },
  ],
  vocab: [
    ['exception', 'exception (dastur ishlayotgandagi xato)'],
    ['to crash', "ishdan chiqish, to'xtab qolish"],
    ['to happen', "sodir bo'lish"],
    ['message', 'xabar'],
    ['to catch', 'tutish'],
    ['while', '… paytda'],
    ['log', "log (dastur yozuvlari)"],
  ],
  examples: [
    {
      title: 'Dastur ishdan chiqadi',
      file: 'Main.java',
      code: `public class Main {
    public static void main(String[] args) {
        int[] numbers = {10, 20, 30};
        System.out.println("Start");
        System.out.println(numbers[3]);
        System.out.println("End");
    }
}`,
      output: 'Start',
      crash: 'Exception in thread "main" java.lang.ArrayIndexOutOfBoundsException: Index 3 out of bounds for length 3',
      lines: [
        { en: 'The program **was running** when the exception happened.', uz: 'Exception yuz berganda dastur ishlayotgan edi.' },
        { en: 'Java didn\'t print `End`.', uz: "Java `End` ni chiqarmadi." },
      ],
    },
    {
      title: 'try va catch',
      file: 'Main.java',
      code: `public class Main {
    public static void main(String[] args) {
        int[] numbers = {10, 20, 30};
        try {
            System.out.println(numbers[3]);
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Error: " + e.getMessage());
        }
        System.out.println("End");
    }
}`,
      output: 'Error: Index 3 out of bounds for length 3\nEnd',
      lines: [
        { en: 'Java **was running** the `try` block when it found the problem.', uz: 'Java muammoni topganda `try` blokini bajarayotgan edi.' },
        { en: 'The `catch` block caught the exception, and the program didn\'t crash.', uz: "`catch` bloki exceptionni tutdi va dastur ishdan chiqmadi." },
      ],
    },
    {
      title: 'finally har doim ishlaydi',
      file: 'Main.java',
      code: `public class Main {
    public static void main(String[] args) {
        try {
            int n = Integer.parseInt("abc");
            System.out.println(n);
        } catch (NumberFormatException e) {
            System.out.println("It is not a number.");
        } finally {
            System.out.println("Done");
        }
    }
}`,
      output: 'It is not a number.\nDone',
      lines: [
        { en: '`parseInt` changes text to a number. It didn\'t work with `"abc"`.', uz: '`parseInt` matnni songa aylantiradi. `"abc"` bilan ishlamadi.' },
        { en: 'The `finally` block runs with an exception and without it.', uz: "`finally` bloki exception bo'lsa ham, bo'lmasa ham ishlaydi." },
      ],
    },
  ],
  exercises: [
    { id: 'd10-1', type: 'gap', prompt: "Takrorlash (9-kun). So'zni taqqoslash shaklida yozing: easy", text: 'This error is ___ than the last one.', answers: ['easier'] },
    { id: 'd10-2', type: 'gap', prompt: "Fe'lni Past Continuous'da yozing: test", text: 'I ___ the app when it crashed.', answers: ['was testing'] },
    { id: 'd10-3', type: 'gap', prompt: "Fe'lni Past Continuous'da yozing: work", text: 'We ___ on a new feature last week at this time.', answers: ['were working'] },
    { id: 'd10-4', type: 'gap', prompt: "Past Simple yoki Continuous? Fe'lni yozing: happen", text: 'The loop was running when the error ___.', answers: ['happened'], hint: 'Qisqa, bir lahzalik voqea.' },
    { id: 'd10-5', type: 'gap', prompt: "Fe'lni Past Continuous'da yozing: not / work", text: 'The server ___ at 9 o\'clock yesterday.', answers: ["wasn't working", 'was not working'] },
    { id: 'd10-6', type: 'order', prompt: 'Savol tuzing.', words: ['What', 'were', 'you', 'doing?'] },
    { id: 'd10-7', type: 'translate', prompt: "Inglizchaga tarjima qiling: «Men kodni o'qiyotgan edim.»", answers: ['I was reading the code', 'I was reading code', 'I was reading a code'] },
    { id: 'd10-8', type: 'translate', prompt: 'Xatoni tuzatib, gapni qayta yozing: «They was testing the app.»', answers: ['They were testing the app'] },
    { id: 'd10-9', type: 'code', exact: true, prompt: "Exceptionni tutadigan so'zni yozing.", code: 'try {\n    int n = Integer.parseInt("x");\n} ___ (NumberFormatException e) {\n    System.out.println("Error");\n}', answers: ['catch'] },
    { id: 'd10-10', type: 'code', prompt: 'Dastur nimani chiqaradi?', code: 'try {\n    int[] a = {1, 2};\n    System.out.print(a[5]);\n    System.out.print("A");\n} catch (ArrayIndexOutOfBoundsException e) {\n    System.out.print("B");\n}', answers: ['B'], hint: "Exceptiondan keyin try blokining qolgan qismi bajarilmaydi." },
  ],
  quiz: [
    { q: 'I ___ the log when I found the bug.', options: ['read was', 'was reading', 'were reading'], answer: 1, explain: 'I → was + -ing.' },
    { q: 'What happens if there is an exception and no catch?', options: ['The program crashes.', 'Nothing happens.', 'The loop starts again.'], answer: 0, explain: "Hech kim tutmagan exception dasturni to'xtatadi." },
    { q: 'When does the finally block run?', options: ['Only with an exception', 'Only without an exception', 'With an exception and without it'], answer: 2, explain: 'finally ikkala holatda ham ishlaydi.' },
    { q: '___ I was testing, I found two bugs.', options: ['While', 'Because', 'Who'], answer: 0, explain: 'While + Past Continuous: … paytda.' },
    { q: 'int[] a = {1, 2}; a[2] — what is the problem?', options: ['The type is wrong.', "There isn't an element with index 2.", 'The array is empty.'], answer: 1, explain: 'Oxirgi indeks 1.' },
    { q: "Qaysi gap to'g'ri?", options: ['We was working.', 'We were work.', 'We were working.'], answer: 2, explain: 'We → were + -ing.' },
  ],
  speaking: {
    question: 'Tell me about a difficult problem at work.',
    uz: 'Ishdagi qiyin bir muammo haqida gapirib bering.',
    template: 'Last ___, I was working on ___. While I was testing it, I found a problem: ___. First, I read the error message. It said ___. Then I checked ___ and found the reason. I fixed it and tested it again. I learned that I should ___.',
    tip: "Fon uchun Past Continuous (I was working…), voqealar uchun Past Simple (I found, I fixed). Haqiqiy voqeani ayting, o'quv loyihasi ham bo'ladi.",
  },
}
