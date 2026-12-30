export default {
  day: 9,
  english: "Taqqoslash: faster, more flexible, the best",
  java: 'Massiv va ArrayList',
  goal: "Ikki texnologiyani solishtirib, qaysi biri nima uchun yaxshiroq ekanini ayta olasiz.",
  grammar: [
    {
      title: 'Ikki narsani taqqoslash',
      body: `| Sifat | Shakl | Misol |
|---|---|---|
| qisqa | **-er than** | An array is **faster than** a list. |
| uzun | **more … than** | A list is **more flexible than** an array. |
| alohida | good → **better**, bad → **worse** | This code is **better**. |

Imlo: *simple → simpler, big → bigger, easy → easier*.`,
    },
    {
      title: "Eng yuqori daraja va tenglik",
      body: `- Eng: **the -est / the most**: ***the fastest** way, **the most popular** list, **the best** choice.*
- Teng: **as … as**: *This method is **as fast as** that one.*
- Kamroq: **less … than**: *It is **less flexible than** a list.*`,
    },
    {
      title: "Ko'p uchraydigan xato",
      body: `❌ *It is more faster.* → ✅ *It is **faster**.* Ikkalasi birga ishlatilmaydi.

❌ *A list is more flexible that an array.* → ✅ *… more flexible **than** an array.*`,
    },
  ],
  reading: [
    { en: 'An array and an `ArrayList` both store many values. Which one is **better**?', uz: "Massiv ham, `ArrayList` ham ko'p qiymat saqlaydi. Qaysi biri yaxshiroq?" },
    { en: 'An array is **simpler than** an `ArrayList`. Its size doesn\'t change.', uz: "Massiv `ArrayList` dan soddaroq. Uning o'lchami o'zgarmaydi." },
    { en: 'An `ArrayList` is **more flexible than** an array. It can grow.', uz: "`ArrayList` massivdan moslashuvchanroq. U kattalasha oladi." },
    { en: 'With an `ArrayList`, it is **easier** to add and remove elements.', uz: "`ArrayList` bilan element qo'shish va o'chirish osonroq." },
    { en: 'An `int` array is usually a little **faster** and uses **less** memory.', uz: "`int` massivi odatda sal tezroq va kamroq xotira ishlatadi." },
    { en: 'An `ArrayList` cannot store `int`. It stores `Integer` objects, and they are **bigger**.', uz: "`ArrayList` `int` saqlay olmaydi. U `Integer` obyektlarini saqlaydi, ular esa kattaroq." },
    { en: '`ArrayList` is **the most popular** list in Java. For most tasks, it is **the best** choice.', uz: "`ArrayList` Java'dagi eng mashhur ro'yxat. Ko'p vazifalar uchun u eng yaxshi tanlov." },
  ],
  vocab: [
    ['flexible', 'moslashuvchan'],
    ['simple', 'sodda'],
    ['memory', 'xotira'],
    ['choice', 'tanlov'],
    ['to remove', "o'chirish, olib tashlash"],
    ['usually', 'odatda'],
    ['both', 'ikkalasi ham'],
  ],
  examples: [
    {
      title: 'ArrayList kattalashadi',
      file: 'Main.java',
      code: `import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> names = new ArrayList<>();
        names.add("Ali");
        names.add("Vali");
        names.add("Guli");
        names.remove("Vali");
        System.out.println(names);
        System.out.println(names.size());
        System.out.println(names.get(1));
    }
}`,
      output: '[Ali, Guli]\n2\nGuli',
      lines: [
        { en: 'The list is **more flexible than** an array: we can use `add` and `remove`.', uz: "Ro'yxat massivdan moslashuvchanroq: `add` va `remove` ishlatishimiz mumkin." },
        { en: 'An array has `length`. A list has `size()`.', uz: "Massivda `length`, ro'yxatda `size()` bor." },
        { en: '`<String>` is the type of the elements.', uz: '`<String>` elementlarning tipi.' },
      ],
    },
    {
      title: 'Eng katta sonni topish',
      file: 'Main.java',
      code: `import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> numbers = List.of(4, 9, 2);
        int max = numbers.get(0);
        for (int n : numbers) {
            if (n > max) {
                max = n;
            }
        }
        System.out.println("The biggest number is " + max);
    }
}`,
      output: 'The biggest number is 9',
      lines: [
        { en: 'If `n` is **bigger than** `max`, `n` is the new `max`.', uz: "Agar `n` `max` dan katta bo'lsa, `n` yangi `max` bo'ladi." },
        { en: '`List.of` makes a small list. We cannot change this list.', uz: "`List.of` kichik ro'yxat yaratadi. Bu ro'yxatni o'zgartira olmaymiz." },
      ],
    },
  ],
  exercises: [
    { id: 'd9-1', type: 'gap', prompt: "Takrorlash (8-kun). will bilan yozing: grow", text: 'If we add elements, the list ___.', answers: ['will grow', "'ll grow"] },
    { id: 'd9-2', type: 'gap', prompt: "So'zni taqqoslash shaklida yozing: fast", text: 'An array is a little ___ than a list.', answers: ['faster'] },
    { id: 'd9-3', type: 'gap', prompt: "So'zni taqqoslash shaklida yozing: flexible", text: 'A list is ___ than an array.', answers: ['more flexible'] },
    { id: 'd9-4', type: 'gap', prompt: "So'zni taqqoslash shaklida yozing: good", text: 'This solution is ___ than the old one.', answers: ['better'], hint: 'Alohida shakl, -er emas.' },
    { id: 'd9-5', type: 'gap', prompt: "«Eng» shaklida yozing (the bilan): popular", text: 'ArrayList is ___ list in Java.', answers: ['the most popular'] },
    { id: 'd9-6', type: 'order', prompt: 'Gap tuzing.', words: ['A', 'list', 'is', 'more', 'flexible', 'than', 'an', 'array.'] },
    { id: 'd9-7', type: 'translate', prompt: 'Inglizchaga tarjima qiling: «Bu kod soddaroq.»', answers: ['This code is simpler', 'This code is more simple', 'This code is easier'] },
    { id: 'd9-8', type: 'translate', prompt: 'Xatoni tuzatib, gapni qayta yozing: «Java is more faster than Python.»', answers: ['Java is faster than Python'] },
    { id: 'd9-9', type: 'code', exact: true, prompt: "Ro'yxatga element qo'shing. Metod nomini yozing.", code: 'List<String> list = new ArrayList<>();\nlist.___("Java");\nSystem.out.println(list);', answers: ['add'] },
    { id: 'd9-10', type: 'code', prompt: 'Dastur nimani chiqaradi?', code: 'List<Integer> list = new ArrayList<>();\nlist.add(5);\nlist.add(6);\nlist.add(7);\nSystem.out.println(list.size());', answers: ['3'] },
  ],
  quiz: [
    { q: 'This method is ___ than that one.', options: ['more simple', 'simpler', 'more simpler'], answer: 1, explain: 'simple → simpler. more va -er birga kelmaydi.' },
    { q: 'Which one can grow?', options: ['An array', 'Both', 'An ArrayList'], answer: 2, explain: "Massiv o'lchami o'zgarmaydi, ArrayList kattalashadi." },
    { q: 'How do we get the size of an ArrayList?', options: ['list.size()', 'list.length', 'list.count'], answer: 0, explain: "Massivda length, ro'yxatda size()." },
    { q: 'It is ___ solution.', options: ['the goodest', 'the best', 'the better'], answer: 1, explain: 'good → better → the best.' },
    { q: 'What can an ArrayList NOT store?', options: ['String', 'Integer', 'int'], answer: 2, explain: 'ArrayList faqat obyekt saqlaydi, int o\'rniga Integer.' },
    { q: 'This loop is as fast ___ that loop.', options: ['as', 'than', 'that'], answer: 0, explain: 'as … as: teng.' },
  ],
  speaking: {
    question: 'What is the difference between an array and an ArrayList?',
    uz: "Massiv va ArrayList o'rtasida qanday farq bor?",
    template: 'Both store many values, but an ArrayList is more flexible than an array. The size of an array does not change. An ArrayList can grow. An array is simpler and usually a little faster. An ArrayList is easier to use, so for most tasks I use an ArrayList.',
    tip: "Taqqoslash savoliga shu tartibda javob bering: o'xshashligi → farqi → men qaysi birini tanlayman.",
  },
}
