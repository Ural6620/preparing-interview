export default {
  day: 19,
  english: 'Ketma-ketlik: before / after + -ing, then, finally',
  java: 'Lambda va Stream API',
  goal: "Jarayonni bosqichma-bosqich tushuntira olasiz: avval nima, keyin nima, oxirida nima bo'ladi.",
  grammar: [
    {
      title: 'Bosqichlar',
      body: `Jarayonni tushuntirishda har gap boshiga qo'yiladi:

**First,** … → **Then** … → **After that,** … → **Finally,** …

*First, we filter the list. Then we change each element. Finally, we collect the result.*`,
    },
    {
      title: 'before / after',
      body: `| Shakl | Misol |
|---|---|
| **before / after + -ing** (ega bir xil) | **After filtering** the list, we sort it. |
| **before / after + gap** | **After** the list **is filtered**, we sort it. |
| **before / after + ot** | We check the data **before** the loop. |

**until** = …gacha: *Nothing happens **until** we call \`toList\`.*`,
    },
    {
      title: "Ko'p uchraydigan xato",
      body: `❌ *After filter the list, we sort it.* → ✅ *After **filtering** the list, we sort it.*

❌ *After we will filter it, we will sort it.* → ✅ *After we **filter** it, we will sort it.* before / after / until dan keyin **will** yo'q.`,
    },
  ],
  reading: [
    { en: 'A lambda is a short function without a name. For example, `n -> n * 2` takes a number and doubles it.', uz: "Lambda nomsiz qisqa funksiya. Masalan, `n -> n * 2` sonni olib, ikkiga ko'paytiradi." },
    { en: 'A stream helps us to work with a list step by step.', uz: "Stream ro'yxat bilan bosqichma-bosqich ishlashga yordam beradi." },
    { en: '**First**, we open a stream from the list.', uz: "Avval ro'yxatdan stream ochamiz." },
    { en: '**Then** we use `filter` to keep only the elements that we need.', uz: "Keyin faqat kerakli elementlarni qoldirish uchun `filter` ishlatamiz." },
    { en: '**After filtering**, we use `map` to change each element.', uz: "Filtrlagandan keyin har bir elementni o'zgartirish uchun `map` ishlatamiz." },
    { en: '**Finally**, we collect the result into a new list.', uz: "Oxirida natijani yangi ro'yxatga yig'amiz." },
    { en: 'Nothing happens **until** the last step is called. Streams are lazy.', uz: "Oxirgi qadam chaqirilmaguncha hech narsa bo'lmaydi. Stream'lar \"dangasa\" (lazy)." },
    { en: '**After using** a stream, we cannot use it again. The old list is not changed.', uz: "Stream'ni ishlatib bo'lgach, uni qayta ishlatib bo'lmaydi. Eski ro'yxat o'zgarmaydi." },
  ],
  vocab: [
    ['step by step', 'bosqichma-bosqich'],
    ['to filter', 'filtrlash, saralab olish'],
    ['to collect', "yig'ish"],
    ['to double', "ikkiga ko'paytirish"],
    ['to sort', 'tartiblash'],
    ['until', '…gacha'],
    ['lazy', "dangasa (kerak bo'lguncha ishlamaydi)"],
  ],
  examples: [
    {
      title: 'filter va map',
      file: 'Main.java',
      code: `import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> numbers = List.of(1, 2, 3, 4, 5, 6);
        List<Integer> result = numbers.stream()
                .filter(n -> n % 2 == 0)
                .map(n -> n * 10)
                .toList();
        System.out.println(result);
        System.out.println(numbers);
    }
}`,
      output: '[20, 40, 60]\n[1, 2, 3, 4, 5, 6]',
      lines: [
        { en: '**First**, `filter` keeps the even numbers. **Then** `map` multiplies them by 10.', uz: "Avval `filter` juft sonlarni qoldiradi. Keyin `map` ularni 10 ga ko'paytiradi." },
        { en: '**Finally**, `toList` creates a new list.', uz: "Oxirida `toList` yangi ro'yxat yaratadi." },
      ],
    },
    {
      title: 'sorted va forEach',
      file: 'Main.java',
      code: `import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> names = List.of("Vali", "Ali", "Guli", "Olim");
        names.stream()
                .filter(name -> name.length() == 4)
                .map(name -> name.toUpperCase())
                .sorted()
                .forEach(name -> System.out.println(name));
    }
}`,
      output: 'GULI\nOLIM\nVALI',
      lines: [
        { en: '`Ali` is removed **before sorting**, because it has only three letters.', uz: "`Ali` tartiblashdan oldin olib tashlanadi, chunki unda faqat uchta harf bor." },
        { en: '**After sorting**, `forEach` prints each name.', uz: "Tartiblagandan keyin `forEach` har bir ismni chiqaradi." },
      ],
    },
    {
      title: "Yig'indi",
      file: 'Main.java',
      code: `import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> prices = List.of(100, 250, 50);
        int sum = prices.stream()
                .filter(p -> p >= 100)
                .mapToInt(p -> p)
                .sum();
        System.out.println("Sum: " + sum);
    }
}`,
      output: 'Sum: 350',
      lines: [
        { en: '**Before calling** `sum`, we change the stream to an `int` stream with `mapToInt`.', uz: "`sum` ni chaqirishdan oldin `mapToInt` bilan stream'ni `int` stream'ga aylantiramiz." },
      ],
    },
  ],
  exercises: [
    { id: 'd19-1', type: 'gap', prompt: 'Takrorlash (18-kun). both yoki neither?', text: '___ filter and map return a stream.', answers: ['Both'] },
    { id: 'd19-2', type: 'gap', prompt: "Fe'lni to'g'ri shaklda yozing: filter", text: 'After ___ the list, we sort it.', answers: ['filtering'] },
    { id: 'd19-3', type: 'gap', prompt: "Fe'lni to'g'ri shaklda yozing: write", text: 'Before ___ code, I read the task.', answers: ['writing'] },
    { id: 'd19-4', type: 'gap', prompt: 'until yoki after?', text: 'Nothing happens ___ we call toList.', answers: ['until'] },
    { id: 'd19-5', type: 'gap', prompt: "Oxirgi bosqichni bildiradigan so'zni yozing (F bilan boshlanadi).", text: 'First, we filter. Then we map. ___, we collect the result.', answers: ['Finally'] },
    { id: 'd19-6', type: 'order', prompt: 'Gap tuzing (After bilan boshlang).', words: ['After', 'testing', 'the', 'code,', 'I', 'push', 'it.'] },
    { id: 'd19-7', type: 'translate', prompt: "Inglizchaga tarjima qiling: «Avval biz ro'yxatni filtrlaymiz.»", answers: ['First, we filter the list', 'First, we filter a list', 'At first, we filter the list', 'Firstly, we filter the list'] },
    { id: 'd19-8', type: 'translate', prompt: 'Xatoni tuzatib, gapni qayta yozing: «After fix the bug, I tested the code.»', answers: ['After fixing the bug, I tested the code', 'After I fixed the bug, I tested the code'] },
    { id: 'd19-9', type: 'code', exact: true, prompt: "Faqat 3 dan katta sonlar qolsin. Metod nomini yozing.", code: 'List<Integer> r = List.of(1, 5, 9).stream()\n    .___(n -> n > 3)\n    .toList();\nSystem.out.println(r);', answers: ['filter'] },
    { id: 'd19-10', type: 'code', prompt: 'Dastur nimani chiqaradi?', code: 'List<Integer> r = List.of(1, 2, 3).stream()\n    .map(n -> n + 1)\n    .toList();\nSystem.out.println(r);', answers: ['[2, 3, 4]'] },
  ],
  quiz: [
    { q: 'What does filter do?', options: ['It changes each element.', 'It keeps only some elements.', 'It prints the list.'], answer: 1, explain: "filter shartga mos elementlarni qoldiradi, map esa har birini o'zgartiradi." },
    { q: 'After ___ the file, close it.', options: ['reading', 'read', 'to read'], answer: 0, explain: 'after + -ing.' },
    { q: 'What is a lambda?', options: ['A class with many fields', 'A type of exception', 'A short function without a name'], answer: 2, explain: 'Lambda: nomsiz qisqa funksiya.' },
    { q: 'Does a stream change the old list?', options: ["No, it doesn't.", 'Yes, always.', 'Only with map.'], answer: 0, explain: "filter va map eski ro'yxatga tegmaydi, natija alohida chiqadi." },
    { q: 'We will deploy it after we ___ it.', options: ['will test', 'testing', 'test'], answer: 2, explain: "after dan keyin will yo'q." },
    { q: 'When does the stream start its work?', options: ['When filter is called', 'When the last step is called', 'When the list is created'], answer: 1, explain: "Stream lazy: toList, forEach yoki sum kabi oxirgi qadamda ishlaydi." },
  ],
  speaking: {
    question: 'What is the Stream API, and how do you use it?',
    uz: 'Stream API nima va uni qanday ishlatasiz?',
    template: 'The Stream API helps us to work with collections step by step. First, we open a stream from a list. Then we use filter to keep only the elements that we need. After filtering, we use map to change each element. Finally, we collect the result into a new list. The old list is not changed. I use streams because the code is shorter and easier to read.',
    tip: "First → Then → After filtering → Finally. Har bosqichdan keyin qisqa to'xtang, tinglovchi kuzatib bora olsin.",
  },
}
