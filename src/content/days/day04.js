export default {
  day: 4,
  english: 'Present Continuous: am / is / are + -ing',
  java: 'for sikli',
  goal: "Kod hozir nima qilayotganini va o'zingiz nima ustida ishlayotganingizni aytib bera olasiz.",
  grammar: [
    {
      title: 'Qachon ishlatiladi',
      body: `**Present Continuous** hozir, shu paytda davom etayotgan ish uchun.

- *I **am writing** a loop.* (hozir yozyapman)
- *I **am learning** Spring this month.* (shu kunlarda o'rganyapman)

Taqqoslang:

| Present Simple | Present Continuous |
|---|---|
| I **write** code every day. (odat) | I **am writing** code now. (hozir) |`,
    },
    {
      title: 'Tuzilishi',
      body: `**am / is / are + fe'l-ing**

- *The loop **is running**.*
- Inkor: *The loop **is not running**.*
- Savol: *What **are** you **doing**?*

**-ing qoidalari:** *write → writing* (oxirgi e tushadi), *run → running* (qisqa bo'g'inda undosh ikkilanadi), *print → printing*.`,
    },
    {
      title: "Ko'p uchraydigan xato",
      body: `❌ *I writing code.* → ✅ *I **am** writing code.*

❌ *I am knowing Java.* → ✅ *I **know** Java.* **Know, need, want, understand** kabi fe'llar odatda -ing olmaydi.`,
    },
  ],
  reading: [
    { en: 'We **are looking** at a `for` loop. A loop repeats code.', uz: "Biz `for` sikliga qarayapmiz. Sikl kodni takrorlaydi." },
    { en: 'The program **is running** now. The variable `i` is 1.', uz: "Dastur hozir ishlayapti. `i` o'zgaruvchisi 1 ga teng." },
    { en: 'Java **is checking** the condition: is `i <= 3` true? Yes, it is.', uz: "Java shartni tekshiryapti: `i <= 3` rostmi? Ha." },
    { en: 'The loop **is printing** the value of `i`.', uz: "Sikl `i` ning qiymatini chiqaryapti." },
    { en: 'Now `i++` **is adding** 1 to `i`. The value **is growing**: 1, 2, 3.', uz: "Endi `i++` `i` ga 1 qo'shyapti. Qiymat o'sib boryapti: 1, 2, 3." },
    { en: 'Now `i` is 4. The condition is false, so the loop **is not running** any more.', uz: "Endi `i` 4 ga teng. Shart yolg'on, shuning uchun sikl boshqa ishlamayapti." },
  ],
  vocab: [
    ['loop', 'sikl'],
    ['to repeat', 'takrorlash'],
    ['condition', 'shart'],
    ['to add', "qo'shish"],
    ['to grow', "o'sish"],
    ['not … any more', 'endi … emas'],
    ['to work on', 'ustida ishlash'],
  ],
  examples: [
    {
      title: '1 dan 3 gacha',
      file: 'Main.java',
      code: `public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 3; i++) {
            System.out.println("Step " + i);
        }
    }
}`,
      output: 'Step 1\nStep 2\nStep 3',
      lines: [
        { en: '`int i = 1` is the start.', uz: '`int i = 1` boshlanish.' },
        { en: '`i <= 3` is the condition. While it is true, the loop repeats.', uz: "`i <= 3` shart. U rost bo'lib turganda sikl takrorlanadi." },
        { en: '`i++` adds 1 after each step.', uz: "`i++` har qadamdan keyin 1 qo'shadi." },
      ],
    },
    {
      title: "Yig'indi",
      file: 'Main.java',
      code: `public class Main {
    public static void main(String[] args) {
        int sum = 0;
        for (int i = 1; i <= 4; i++) {
            sum = sum + i;
            System.out.println("i = " + i + ", sum = " + sum);
        }
    }
}`,
      output: 'i = 1, sum = 1\ni = 2, sum = 3\ni = 3, sum = 6\ni = 4, sum = 10',
      lines: [
        { en: 'The loop **is adding** each number to `sum`.', uz: "Sikl har bir sonni `sum` ga qo'shyapti." },
        { en: '`sum` **is growing**: 1, 3, 6, 10.', uz: "`sum` o'sib boryapti: 1, 3, 6, 10." },
      ],
    },
  ],
  exercises: [
    { id: 'd4-1', type: 'gap', prompt: "Takrorlash (3-kun). Fe'lni to'g'ri shaklda yozing: not / store", text: 'A boolean ___ numbers.', answers: ["doesn't store", 'does not store'] },
    { id: 'd4-2', type: 'gap', prompt: "Fe'lni to'g'ri shaklda yozing: write", text: 'I ___ a loop now.', answers: ['am writing', "'m writing"], hint: 'am + -ing, oxirgi e tushadi.' },
    { id: 'd4-3', type: 'gap', prompt: "Fe'lni to'g'ri shaklda yozing: run", text: 'The program ___ now.', answers: ['is running'], hint: 'n ikkilanadi.' },
    { id: 'd4-4', type: 'gap', prompt: "Fe'lni to'g'ri shaklda yozing: not / work", text: 'The code ___ right now.', answers: ['is not working', "isn't working"] },
    { id: 'd4-5', type: 'gap', prompt: "Present Simple yoki Continuous? Fe'lni to'g'ri shaklda yozing: use", text: 'We ___ Java every day.', answers: ['use'], hint: 'every day = odat.' },
    { id: 'd4-6', type: 'order', prompt: 'Savol tuzing.', words: ['What', 'are', 'you', 'working', 'on?'] },
    { id: 'd4-7', type: 'order', prompt: 'Gap tuzing.', words: ['Java', 'is', 'checking', 'the', 'condition.'] },
    { id: 'd4-8', type: 'translate', prompt: "Inglizchaga tarjima qiling: «Men hozir Java o'rganyapman.»", answers: ['I am learning Java now', 'I am learning Java', 'I am now learning Java', 'Now I am learning Java', 'I am learning Java right now', 'I am studying Java now', 'I am currently learning Java'] },
    { id: 'd4-9', type: 'code', prompt: 'Oxirgi qatorda nima chiqadi?', code: 'for (int i = 1; i <= 5; i++) {\n    System.out.println(i);\n}', answers: ['5'] },
    { id: 'd4-10', type: 'code', exact: true, prompt: "Sikl 3 marta takrorlansin. Bo'sh joyga sonni yozing.", code: 'for (int i = 1; i <= ___; i++) {\n    System.out.println("Hi");\n}', answers: ['3'] },
  ],
  quiz: [
    { q: 'She ___ a bug now.', options: ['fixes', 'is fixing', 'fixing'], answer: 1, explain: 'now → is + -ing.' },
    { q: 'The compiler ___ code before it creates bytecode. (qoida)', options: ['checks', 'is checking', 'checking'], answer: 0, explain: 'Doimiy qoida → Present Simple.' },
    { q: "Qaysi gap to'g'ri?", options: ['I am knowing Java.', 'I know Java.', 'I knowing Java.'], answer: 1, explain: "know odatda -ing olmaydi." },
    { q: 'What does i++ do?', options: ['It adds 1 to i.', 'It stops the loop.', 'It prints i.'], answer: 0, explain: 'i++ qiymatni 1 ga oshiradi.' },
    { q: 'for (int i = 1; i <= 4; i++) — how many times does the loop repeat?', options: ['3', '4', '5'], answer: 1, explain: 'i = 1, 2, 3, 4: jami 4 marta.' },
    { q: 'When does the loop stop?', options: ['When the condition is false.', 'When the condition is true.', 'When i is 1.'], answer: 0, explain: "Shart yolg'on bo'lganda sikl to'xtaydi." },
  ],
  speaking: {
    question: 'What are you working on at the moment?',
    uz: 'Hozir nima ustida ishlayapsiz?',
    template: 'At the moment, I am working on ___. I am using ___. I am also learning ___, because I want to be a backend developer. I am improving my English too.',
    tip: "Bo'sh joylarga haqiqiy ishingizni yozing. «I want» -ing olmaydi, boshqa fe'llar oladi.",
  },
}
