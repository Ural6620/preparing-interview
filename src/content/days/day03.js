export default {
  day: 3,
  english: "Present Simple: inkor va savol",
  java: "O'zgaruvchilar va tiplar",
  goal: "int va String farqini tushuntira olasiz, texnik savol bera olasiz.",
  grammar: [
    {
      title: "Inkor: don't / doesn't",
      body: `| Kim | Inkor | Misol |
|---|---|---|
| I / you / we / they | **don't** + fe'l | I **don't use** PHP. |
| he / she / it | **doesn't** + fe'l | An int **doesn't store** text. |

**Doesn't** dan keyin fe'lga **-s qo'shilmaydi**: -s allaqachon *does* ichida.`,
    },
    {
      title: 'Savol: Do / Does',
      body: `- ***Do** you **use** Java?* — *Yes, I do. / No, I don't.*
- ***Does** Java **have** types?* — *Yes, it does.*
- So'roq so'zi eng oldinda: ***What does** an int **store**?*`,
    },
    {
      title: "Ko'p uchraydigan xato",
      body: `❌ *It doesn't stores text.* → ✅ *It doesn't **store** text.*

❌ *What means this error?* → ✅ *What **does** this error **mean**?* Bu savol ishda har kuni kerak bo'ladi.`,
    },
  ],
  reading: [
    { en: 'What **does** a variable **do**? It stores a value.', uz: "O'zgaruvchi nima qiladi? U qiymat saqlaydi." },
    { en: '**Does** every variable **have** a type? Yes, it **does**.', uz: "Har bir o'zgaruvchining tipi bormi? Ha, bor." },
    { en: 'An `int` stores a whole number. It **doesn\'t store** text.', uz: "`int` butun son saqlaydi. U matn saqlamaydi." },
    { en: 'A `double` stores a number like 9.5.', uz: "`double` 9.5 kabi sonni saqlaydi." },
    { en: 'A `boolean` has only two values: `true` and `false`. It **doesn\'t have** other values.', uz: "`boolean` ning faqat ikki qiymati bor: `true` va `false`. Boshqa qiymati yo'q." },
    { en: 'A `String` stores text. We write the text in double quotes.', uz: "`String` matn saqlaydi. Matnni qo'shtirnoq ichida yozamiz." },
    { en: 'The type of a variable **doesn\'t change**. The value can change.', uz: "O'zgaruvchining tipi o'zgarmaydi. Qiymati o'zgarishi mumkin." },
  ],
  vocab: [
    ['variable', "o'zgaruvchi"],
    ['value', 'qiymat'],
    ['type', 'tip, tur'],
    ['to store', 'saqlash'],
    ['whole number', 'butun son'],
    ['to change', "o'zgarish, o'zgartirish"],
    ['to mean', 'anglatish'],
  ],
  examples: [
    {
      title: "To'rtta asosiy tip",
      file: 'Main.java',
      code: `public class Main {
    public static void main(String[] args) {
        int age = 25;
        double price = 9.5;
        boolean active = true;
        String city = "Tashkent";

        System.out.println(age);
        System.out.println(price);
        System.out.println(active);
        System.out.println(city);
    }
}`,
      output: '25\n9.5\ntrue\nTashkent',
      lines: [
        { en: '`int` is the type, `age` is the name, `25` is the value.', uz: '`int` tip, `age` nom, `25` qiymat.' },
        { en: 'We **don\'t write** quotes around numbers.', uz: "Sonlarni qo'shtirnoqqa olmaymiz." },
      ],
    },
    {
      title: "Qiymat o'zgaradi",
      file: 'Main.java',
      code: `public class Main {
    public static void main(String[] args) {
        int count = 1;
        count = 5;
        System.out.println("Count: " + count);
    }
}`,
      output: 'Count: 5',
      lines: [
        { en: '**Do** we **write** `int` again on the second line? No, we **don\'t**.', uz: "Ikkinchi qatorda `int` ni yana yozamizmi? Yo'q." },
        { en: 'The `+` sign joins text and a value.', uz: '`+` belgisi matn va qiymatni birlashtiradi.' },
      ],
    },
    {
      title: 'Bu kod kompilyatsiya qilinmaydi',
      file: 'Main.java',
      code: `int age = "25";`,
      error: 'incompatible types: String cannot be converted to int',
      lines: [
        { en: 'What **does** this error **mean**? It means: the types **don\'t match**.', uz: 'Bu xato nimani anglatadi? Tiplar mos kelmaydi degani.' },
        { en: '`"25"` is text. An `int` **doesn\'t accept** text.', uz: '`"25"` matn. `int` matnni qabul qilmaydi.' },
      ],
    },
  ],
  exercises: [
    { id: 'd3-1', type: 'gap', prompt: "Takrorlash (2-kun). Fe'lni to'g'ri shaklda yozing: store", text: 'A String ___ text.', answers: ['stores'] },
    { id: 'd3-2', type: 'gap', prompt: "Fe'lni to'g'ri shaklda yozing: not / store", text: 'An int ___ text.', answers: ["doesn't store", 'does not store'], hint: "doesn't dan keyin -s yo'q." },
    { id: 'd3-3', type: 'gap', prompt: "Fe'lni to'g'ri shaklda yozing: not / use", text: 'I ___ quotes around numbers.', answers: ["don't use", 'do not use'] },
    { id: 'd3-4', type: 'gap', prompt: 'Do yoki Does?', text: '___ every variable have a type?', answers: ['Does'] },
    { id: 'd3-5', type: 'order', prompt: 'Savol tuzing.', words: ['What', 'does', 'this', 'error', 'mean?'] },
    { id: 'd3-6', type: 'order', prompt: 'Gap tuzing.', words: ['The', 'type', "doesn't", 'change.'] },
    { id: 'd3-7', type: 'translate', prompt: 'Inglizchaga tarjima qiling: «Siz Java ishlatasizmi?»', answers: ['Do you use Java'] },
    { id: 'd3-8', type: 'translate', prompt: "Xatoni tuzatib, gapni qayta yozing: «It doesn't stores text.»", answers: ["It doesn't store text"] },
    { id: 'd3-9', type: 'code', exact: true, prompt: "Tipni yozing.", code: '___ name = "Ali";', answers: ['String'], hint: 'Java katta-kichik harfni farqlaydi.' },
    { id: 'd3-10', type: 'code', prompt: 'Dastur nimani chiqaradi?', code: 'int x = 3;\nx = 7;\nSystem.out.println("x = " + x);', answers: ['x = 7'] },
  ],
  quiz: [
    { q: 'A boolean ___ text.', options: ["don't store", "doesn't stores", "doesn't store"], answer: 2, explain: "It → doesn't + oddiy fe'l." },
    { q: '___ you know Spring?', options: ['Do', 'Does', 'Are'], answer: 0, explain: "You bilan Do. Know oddiy fe'l, shuning uchun Are emas." },
    { q: 'Which type stores a whole number?', options: ['String', 'int', 'boolean'], answer: 1, explain: 'int: butun son.' },
    { q: "Qaysi savol to'g'ri?", options: ['What means bytecode?', 'What does bytecode means?', 'What does bytecode mean?'], answer: 2, explain: "does + oddiy fe'l." },
    { q: 'Which line is correct?', options: ['int age = "25";', 'int age = 25;', 'String age = 25;'], answer: 1, explain: "Son qo'shtirnoqsiz va int tipida." },
    { q: 'Does the type of a variable change?', options: ["No, it doesn't.", 'Yes, it does.', "No, it isn't."], answer: 0, explain: "Does bilan savolga does / doesn't bilan javob beriladi." },
  ],
  speaking: {
    question: 'What is the difference between int and String?',
    uz: "int va String o'rtasida qanday farq bor?",
    template: "An int stores a whole number, for example 25. It doesn't store text. A String stores text, for example a name. We write a String in double quotes. We don't use quotes for an int.",
    tip: "«For example» har qanday javobni kuchaytiradi. doesn't dan keyin -s qo'shmang.",
  },
}
