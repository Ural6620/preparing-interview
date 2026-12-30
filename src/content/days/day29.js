export default {
  day: 29,
  english: 'too, enough, so … that',
  java: 'Big O va kolleksiya tanlash',
  goal: "Yechim yetarlicha tezmi yoki juda sekinmi, sababi bilan ayta olasiz.",
  grammar: [
    {
      title: 'Qachon ishlatiladi',
      body: `| Shakl | Ma'nosi | Misol |
|---|---|---|
| **too + sifat** | haddan tashqari (muammo) | This loop is **too slow**. |
| **sifat + enough** | yetarlicha | It is **fast enough**. |
| **enough + ot** | yetarli miqdorda | We have **enough memory**. |
| **so + sifat + that** | shunchalik … ki | It is **so slow that** users leave. |

**very slow** = juda sekin. **too slow** = haddan tashqari sekin, ya'ni bizga to'g'ri kelmaydi.`,
    },
    {
      title: 'Tuzilishi',
      body: `- **too / enough + to + fe'l**: *The list is **too big to print**. It is **small enough to read**.*
- **too many + sanaladigan**, **too much + sanalmaydigan**: ***too many** steps, **too much** memory.*
- Inkor: *It **isn't fast enough**.*`,
    },
    {
      title: "Ko'p uchraydigan xato",
      body: `❌ *It is enough fast.* → ✅ *It is fast **enough**.* Sifatdan keyin.

❌ *We have memory enough.* → ✅ *We have **enough** memory.* Otdan oldin.

❌ *Java is too popular, I like it.* → ✅ *Java is **very** popular, I like it.* too muammoni bildiradi.`,
    },
  ],
  reading: [
    { en: 'With ten elements, every solution is **fast enough**. With a million elements, some solutions are **too slow**.', uz: "O'nta element bilan har qanday yechim yetarlicha tez. Million element bilan esa ba'zi yechimlar haddan tashqari sekin." },
    { en: 'Big O shows how the number of steps grows when the data grows.', uz: "Big O ma'lumot ko'payganda qadamlar soni qanday o'sishini ko'rsatadi." },
    { en: 'In constant time, the number of steps doesn\'t grow with the data. For example, `get` in an `ArrayList` works this way.', uz: "Doimiy vaqtda qadamlar soni ma'lumot bilan birga o'smaydi. Masalan, `ArrayList` dagi `get` shunday ishlaydi." },
    { en: 'In linear time, we check every element. A simple search in a list works this way.', uz: "Chiziqli vaqtda har bir elementni tekshiramiz. Ro'yxatdagi oddiy qidiruv shunday ishlaydi." },
    { en: 'A loop inside another loop can make **too many** steps. This is quadratic time.', uz: "Sikl ichidagi sikl haddan tashqari ko'p qadam qilishi mumkin. Bu kvadratik vaqt." },
    { en: 'A `HashSet` finds an element **so fast that** we often use it instead of the second loop.', uz: "`HashSet` elementni shunchalik tez topadiki, ko'pincha uni ikkinchi sikl o'rniga ishlatamiz." },
    { en: 'A `LinkedList` has no quick access by index. It goes from element to element, so `get` is **too slow** in a big list.', uz: "`LinkedList` da indeks bo'yicha tez kirish yo'q. U elementdan elementga o'tadi, shuning uchun katta ro'yxatda `get` haddan tashqari sekin." },
    { en: 'For most tasks, an `ArrayList` is **good enough**. For a queue, we usually choose an `ArrayDeque`.', uz: "Ko'p vazifalar uchun `ArrayList` yetarlicha yaxshi. Navbat uchun odatda `ArrayDeque` tanlaymiz." },
  ],
  vocab: [
    ['step', 'qadam'],
    ['to grow', "o'sish, ko'payish"],
    ['constant time, O(1)', 'doimiy vaqt'],
    ['linear time, O(n)', 'chiziqli vaqt'],
    ['quadratic time, O(n²)', 'kvadratik vaqt'],
    ['queue', 'navbat'],
    ['solution', 'yechim'],
  ],
  examples: [
    {
      title: "Takrorni topish: ikki yechim",
      file: 'Main.java',
      code: `import java.util.HashSet;
import java.util.Set;

public class Main {
    public static void main(String[] args) {
        int[] numbers = new int[1000];
        for (int i = 0; i < numbers.length; i++) {
            numbers[i] = i;
        }

        int slow = 0;
        for (int i = 0; i < numbers.length; i++) {
            for (int j = i + 1; j < numbers.length; j++) {
                slow++;
                if (numbers[i] == numbers[j]) {
                    System.out.println("Duplicate");
                }
            }
        }

        int fast = 0;
        Set<Integer> seen = new HashSet<>();
        for (int number : numbers) {
            fast++;
            if (!seen.add(number)) {
                System.out.println("Duplicate");
            }
        }

        System.out.println("Two loops: " + slow);
        System.out.println("HashSet: " + fast);
    }
}`,
      output: 'Two loops: 499500\nHashSet: 1000',
      lines: [
        { en: 'The first solution makes **too many** steps. Its time is quadratic.', uz: "Birinchi yechim haddan tashqari ko'p qadam qiladi. Uning vaqti kvadratik." },
        { en: 'The second one uses more memory, but it is **fast enough** for big data.', uz: "Ikkinchisi ko'proq xotira ishlatadi, lekin katta ma'lumot uchun yetarlicha tez." },
      ],
    },
    {
      title: 'Navbat: ArrayDeque',
      file: 'Main.java',
      code: `import java.util.ArrayDeque;
import java.util.Queue;

public class Main {
    public static void main(String[] args) {
        Queue<String> queue = new ArrayDeque<>();
        queue.add("Ali");
        queue.add("Guli");
        queue.add("Vali");

        System.out.println(queue.poll());
        System.out.println(queue.peek());
        System.out.println(queue.size());
    }
}`,
      output: 'Ali\nGuli\n2',
      lines: [
        { en: 'The first element in is the first element out.', uz: 'Birinchi kirgan element birinchi chiqadi.' },
        { en: '`poll` takes the first element. `peek` only shows it.', uz: "`poll` birinchi elementni olib chiqadi. `peek` uni faqat ko'rsatadi." },
        { en: 'In an `ArrayList`, removing the first element is slow, because all the others move.', uz: "`ArrayList` da birinchi elementni o'chirish sekin, chunki qolganlarining hammasi suriladi." },
      ],
    },
  ],
  exercises: [
    { id: 'd29-1', type: 'gap', prompt: "Takrorlash (28-kun). Fe'lni to'g'ri shaklda yozing: use", text: 'We made the search faster by ___ a HashSet.', answers: ['using'] },
    { id: 'd29-2', type: 'gap', prompt: 'too yoki enough?', text: 'This code is ___ slow. We have to change it.', answers: ['too'] },
    { id: 'd29-3', type: 'gap', prompt: 'too yoki enough?', text: 'The new version is fast ___.', answers: ['enough'] },
    { id: 'd29-4', type: 'gap', prompt: 'too much yoki too many?', text: 'This program uses ___ memory.', answers: ['too much'], hint: 'memory sanalmaydi.' },
    { id: 'd29-5', type: 'gap', prompt: "Bo'sh joyni to'ldiring (shunchalik … ki).", text: 'The list is ___ big that we cannot print it.', answers: ['so'] },
    { id: 'd29-6', type: 'order', prompt: 'Gap tuzing.', words: ['We', 'do', 'not', 'have', 'enough', 'time.'] },
    { id: 'd29-7', type: 'translate', prompt: 'Inglizchaga tarjima qiling: «Bu yechim yetarlicha tez.»', answers: ['This solution is fast enough', 'The solution is fast enough'] },
    { id: 'd29-8', type: 'translate', prompt: 'Xatoni tuzatib, gapni qayta yozing: «The server is not enough fast.»', answers: ['The server is not fast enough'] },
    { id: 'd29-9', type: 'code', exact: true, prompt: "Navbatdagi birinchi elementni olib chiqing (o'chirib). Metod nomini yozing.", code: 'Queue<Integer> queue = new ArrayDeque<>();\nqueue.add(10);\nqueue.add(20);\nint first = queue.___();\nSystem.out.println(queue.size());', answers: ['poll', 'remove'], hint: "peek faqat ko'rsatadi, o'chirmaydi." },
    { id: 'd29-10', type: 'code', prompt: 'Dastur nimani chiqaradi?', code: 'int n = 4;\nint steps = 0;\nfor (int i = 0; i < n; i++) {\n    for (int j = 0; j < n; j++) {\n        steps++;\n    }\n}\nSystem.out.println(steps);', answers: ['16'], hint: 'n marta n: bu O(n²).' },
  ],
  quiz: [
    { q: 'What does Big O show?', options: ['How the number of steps grows with the data', 'The exact time in seconds', 'The size of the code'], answer: 0, explain: "Aniq soniyani emas, o'sish tezligini ko'rsatadi." },
    { q: 'What is the Big O of get(i) in an ArrayList?', options: ['O(n)', 'O(n²)', 'O(1)'], answer: 2, explain: "Indeks bo'yicha joyi darrov topiladi." },
    { q: 'What is the Big O of get(i) in a LinkedList?', options: ['O(1)', 'O(n)', 'O(n²)'], answer: 1, explain: "Kerakli joyga elementma-element yurib boriladi." },
    { q: "Qaysi gap to'g'ri?", options: ['It is good enough.', 'It is enough good.', 'It is good too enough.'], answer: 0, explain: 'sifat + enough.' },
    { q: 'There are ___ bugs. We cannot release it.', options: ['too much', 'too many', 'enough many'], answer: 1, explain: 'bugs sanaladi → too many.' },
    { q: 'We often check if a value exists. Which collection is best?', options: ['LinkedList', 'ArrayList', 'HashSet'], answer: 2, explain: "HashSet'da contains odatda O(1), ro'yxatlarda O(n)." },
  ],
  speaking: {
    question: 'When do you use an ArrayList, and when a LinkedList?',
    uz: 'ArrayList ni qachon, LinkedList ni qachon ishlatasiz?',
    template: "I almost always use an ArrayList. It is good enough for most tasks. Reading an element by index takes constant time, and adding to the end is usually fast too. In a LinkedList, get is linear, so it is too slow for a big list. A LinkedList can add and remove elements at the start very fast. But for a queue, I usually choose an ArrayDeque, because it is faster and uses less memory.",
    tip: "Tanlovingizni birinchi gapda ayting, keyin Big O bilan asoslang: constant time, linear time.",
  },
}
