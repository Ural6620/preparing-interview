export default {
  day: 7,
  english: 'There is / There are',
  java: 'Massivlar (arrays)',
  goal: "Biror joyda nima borligini va massiv ichida nechta element borligini ayta olasiz.",
  grammar: [
    {
      title: 'Qachon ishlatiladi',
      body: `**There is / there are** biror joyda nimadir **borligini** aytadi. O'zbekcha "bor" va "yo'q" shu bilan tarjima qilinadi.

| Nechta | Shakl | Misol |
|---|---|---|
| bitta | **There is** | **There is** an error in the code. |
| ko'p | **There are** | **There are** three numbers in the array. |`,
    },
    {
      title: 'Inkor va savol',
      body: `- Inkor: *There **isn't** a method here. There **aren't any** errors.*
- Savol: ***Is there** a loop? **Are there any** errors?* Javob: *Yes, there is. / No, there aren't.*
- Nechta: ***How many** elements **are there**?*

**any** inkor va savolda ko'plik bilan keladi.`,
    },
    {
      title: "Ko'p uchraydigan xato",
      body: `❌ *In the array is three numbers.* → ✅ ***There are** three numbers in the array.*

❌ *There is two errors.* → ✅ *There **are** two errors.*`,
    },
  ],
  reading: [
    { en: 'An array is a group of values. **There is** one name for all of them.', uz: "Massiv qiymatlar guruhi. Ularning hammasi uchun bitta nom bor." },
    { en: '**There are** three numbers in this array: 10, 20 and 30.', uz: 'Bu massivda uchta son bor: 10, 20 va 30.' },
    { en: '**There is** an index for each element. The first index is 0.', uz: 'Har bir element uchun indeks bor. Birinchi indeks 0.' },
    { en: 'The last index is 2. **There isn\'t** an element with index 3.', uz: "Oxirgi indeks 2. 3-indeksli element yo'q." },
    { en: '**How many** elements **are there**? We can use `length`.', uz: "Nechta element bor? `length` dan foydalanishimiz mumkin." },
    { en: '**There aren\'t any** strings in an `int` array. All elements have the same type.', uz: "`int` massivida string yo'q. Hamma elementlarning tipi bir xil." },
    { en: 'The size of an array doesn\'t change. If **there are** three places, we cannot add a fourth element.', uz: "Massiv o'lchami o'zgarmaydi. Agar uchta joy bo'lsa, to'rtinchi element qo'sha olmaymiz." },
  ],
  vocab: [
    ['array', 'massiv'],
    ['element', 'element'],
    ['index', 'indeks (tartib raqami)'],
    ['length', 'uzunlik'],
    ['size', "o'lcham"],
    ['how many', 'nechta'],
    ['first / last', 'birinchi / oxirgi'],
  ],
  examples: [
    {
      title: 'Massiv elementlari',
      file: 'Main.java',
      code: `public class Main {
    public static void main(String[] args) {
        int[] numbers = {10, 20, 30};
        System.out.println(numbers[0]);
        System.out.println(numbers[2]);
        System.out.println(numbers.length);
    }
}`,
      output: '10\n30\n3',
      lines: [
        { en: '**There are** three elements in `numbers`.', uz: '`numbers` ichida uchta element bor.' },
        { en: '`numbers[0]` is the first element.', uz: '`numbers[0]` birinchi element.' },
      ],
    },
    {
      title: 'Massiv va sikl',
      file: 'Main.java',
      code: `public class Main {
    public static void main(String[] args) {
        String[] tools = {"Git", "Maven", "Docker"};
        System.out.println("There are " + tools.length + " tools.");
        for (int i = 0; i < tools.length; i++) {
            System.out.println(i + ": " + tools[i]);
        }
    }
}`,
      output: 'There are 3 tools.\n0: Git\n1: Maven\n2: Docker',
      lines: [
        { en: '**There is** a loop in this program. It starts at 0.', uz: 'Bu dasturda sikl bor. U 0 dan boshlanadi.' },
        { en: 'The condition is `i < tools.length`, because the last index is 2.', uz: 'Shart `i < tools.length`, chunki oxirgi indeks 2.' },
      ],
    },
    {
      title: 'for-each: qisqa sikl',
      file: 'Main.java',
      code: `public class Main {
    public static void main(String[] args) {
        int[] prices = {5, 15, 25};
        int count = 0;
        for (int price : prices) {
            if (price > 10) {
                count++;
            }
        }
        System.out.println("There are " + count + " prices over 10.");
    }
}`,
      output: 'There are 2 prices over 10.',
      lines: [
        { en: '**There isn\'t** an index in this loop. `price` is the current element.', uz: "Bu siklda indeks yo'q. `price` navbatdagi element." },
      ],
    },
  ],
  exercises: [
    { id: 'd7-1', type: 'gap', prompt: "Takrorlash (6-kun). Inkor qiling: can", text: 'We ___ add a fourth element to this array.', answers: ['cannot', "can't", 'can not'] },
    { id: 'd7-2', type: 'gap', prompt: "is yoki are?", text: 'There ___ five elements in the array.', answers: ['are'] },
    { id: 'd7-3', type: 'gap', prompt: "is yoki are?", text: 'There ___ an error on line 7.', answers: ['is'] },
    { id: 'd7-4', type: 'gap', prompt: 'Inkor qiling.', text: 'There ___ any strings in an int array.', answers: ["aren't", 'are not'] },
    { id: 'd7-5', type: 'order', prompt: 'Savol tuzing.', words: ['How', 'many', 'elements', 'are', 'there?'] },
    { id: 'd7-6', type: 'order', prompt: 'Savol tuzing.', words: ['Are', 'there', 'any', 'errors?'] },
    { id: 'd7-7', type: 'translate', prompt: 'Inglizchaga tarjima qiling: «Massivda uchta son bor.»', answers: ['There are three numbers in the array', 'There are three numbers in an array', 'There are 3 numbers in the array', 'In the array there are three numbers', 'There are three numbers in array'] },
    { id: 'd7-8', type: 'translate', prompt: 'Xatoni tuzatib, gapni qayta yozing: «There is two errors.»', answers: ['There are two errors'] },
    { id: 'd7-9', type: 'code', exact: true, prompt: "Massiv uzunligini chiqaring. Bo'sh joyni to'ldiring.", code: 'int[] a = {4, 8};\nSystem.out.println(a.___);', answers: ['length'], hint: "Massivda qavs qo'yilmaydi." },
    { id: 'd7-10', type: 'code', prompt: 'Dastur nimani chiqaradi?', code: 'int[] a = {5, 6, 7};\nSystem.out.println(a[1]);', answers: ['6'], hint: 'Indeks 0 dan boshlanadi.' },
  ],
  quiz: [
    { q: '___ a loop in this program.', options: ['There are', 'There is', 'It has'], answer: 1, explain: 'Bitta sikl → There is.' },
    { q: 'What is the first index of an array?', options: ['0', '1', '-1'], answer: 0, explain: 'Indeks 0 dan boshlanadi.' },
    { q: 'There are 4 elements. What is the last index?', options: ['4', '5', '3'], answer: 2, explain: 'Oxirgi indeks = length - 1.' },
    { q: '___ any errors? — No, there aren\'t.', options: ['Is there', 'Are there', 'There are'], answer: 1, explain: "Ko'plik va savol → Are there." },
    { q: 'Can we change the size of an array?', options: ["No, we can't.", 'Yes, we can.', 'Yes, with length.'], answer: 0, explain: "Massiv o'lchami yaratilganda belgilanadi va o'zgarmaydi." },
    { q: "Qaysi gap to'g'ri?", options: ['In the code is a bug.', 'There are a bug in the code.', 'There is a bug in the code.'], answer: 2, explain: '"Bor" ma\'nosi va birlik → There is.' },
  ],
  speaking: {
    question: 'What is an array?',
    uz: 'Massiv nima?',
    template: 'An array is a group of values with the same type. There is an index for each element, and the first index is 0. For example, there are three numbers in this array: ten, twenty and thirty. The size of an array does not change.',
    tip: "Avval bir gapda ta'rif bering, keyin misol keltiring. Misol uchun o'z sonlaringizni qo'ying.",
  },
}
