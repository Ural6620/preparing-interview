export default {
  day: 17,
  english: 'already, yet, still, no longer',
  java: 'Xotira: stack, heap va Garbage Collector',
  goal: "Obyekt qayerda yashashini, qachon keraksiz bo'lishini va ishingiz qaysi bosqichda ekanini ayta olasiz.",
  grammar: [
    {
      title: 'Qachon ishlatiladi',
      body: `| So'z | Ma'nosi | Misol |
|---|---|---|
| **already** | allaqachon | The method has **already** finished. |
| **yet** | hali (inkor va savolda) | It hasn't finished **yet**. |
| **still** | hali ham, davom etyapti | The object is **still** in memory. |
| **no longer** | endi … emas | The object is **no longer** used. |`,
    },
    {
      title: "Gapdagi o'rni",
      body: `- **already**: have/has dan keyin: *I have **already** fixed it.*
- **yet**: gap oxirida: *Have you tested it **yet**?*
- **still / no longer**: to be dan keyin, oddiy fe'ldan oldin: *It is **still** there. We **still** use it. We **no longer** need it.*`,
    },
    {
      title: "Ko'p uchraydigan xato",
      body: `❌ *I haven't finished already.* → ✅ *I haven't finished **yet**.*

❌ *We don't no longer use it.* → ✅ *We **no longer** use it.* **no longer** ning o'zi inkor, *don't* kerak emas.`,
    },
  ],
  reading: [
    { en: 'Java uses two main parts of memory: the stack and the heap.', uz: "Java xotiraning ikki asosiy qismini ishlatadi: stack va heap." },
    { en: 'When a method is called, its local variables are stored on the stack.', uz: "Metod chaqirilganda uning lokal o'zgaruvchilari stack'da saqlanadi." },
    { en: 'When the method has **already** finished, its variables are **no longer** on the stack.', uz: "Metod tugab bo'lgach, uning o'zgaruvchilari endi stack'da bo'lmaydi." },
    { en: 'Objects live on the heap. An object can **still** be there after the method ends.', uz: "Obyektlar heap'da yashaydi. Metod tugagandan keyin ham obyekt hali o'sha yerda bo'lishi mumkin." },
    { en: 'If a variable **still** has a reference to the object, we can use it.', uz: "Agar o'zgaruvchida obyektga havola hali bor bo'lsa, uni ishlata olamiz." },
    { en: 'If the program can **no longer** reach the object, it is garbage.', uz: "Agar dastur obyektga endi yeta olmasa, u keraksiz (garbage)." },
    { en: 'The Garbage Collector finds these objects and frees the memory. We don\'t know exactly when: maybe it hasn\'t started **yet**.', uz: "Garbage Collector bunday obyektlarni topib, xotirani bo'shatadi. Aniq qachonligini bilmaymiz: balki hali boshlamagandir." },
    { en: 'If we **still** keep references to old objects, the memory is not freed. This is a memory leak.', uz: "Agar eski obyektlarga havolalarni hali ham saqlab tursak, xotira bo'shamaydi. Bu memory leak." },
  ],
  vocab: [
    ['stack', "stack (metod chaqiruvlari xotirasi)"],
    ['heap', 'heap (obyektlar xotirasi)'],
    ['local variable', "lokal o'zgaruvchi (metod ichidagi)"],
    ['to reach', 'yetib borish'],
    ['to free memory', "xotirani bo'shatish"],
    ['garbage', 'keraksiz narsa, axlat'],
    ['memory leak', "memory leak (xotira bo'shamay qolishi)"],
  ],
  examples: [
    {
      title: 'Ikki havola, bitta obyekt',
      file: 'Main.java',
      code: `class User {
    String name;

    User(String name) {
        this.name = name;
    }
}

public class Main {
    public static void main(String[] args) {
        User a = new User("Ali");
        User b = a;
        b.name = "Vali";
        System.out.println(a.name);

        a = null;
        System.out.println(b.name);
    }
}`,
      output: 'Vali\nVali',
      lines: [
        { en: '`b = a` copies the reference. There is **still** only one object on the heap.', uz: "`b = a` havolani nusxalaydi. Heap'da hali ham bitta obyekt bor." },
        { en: '`a` **no longer** has a reference, but `b` **still** has it. So the object is not garbage **yet**.', uz: "`a` da endi havola yo'q, lekin `b` da hali bor. Demak, obyekt hali garbage emas." },
      ],
    },
    {
      title: 'Metodga qiymat beriladi',
      file: 'Main.java',
      code: `public class Main {
    static void change(int number, int[] array) {
        number = 100;
        array[0] = 100;
    }

    public static void main(String[] args) {
        int number = 1;
        int[] array = {1};
        change(number, array);
        System.out.println(number);
        System.out.println(array[0]);
    }
}`,
      output: '1\n100',
      lines: [
        { en: 'Java gives the method a copy of the value. That\'s why `number` is **still** 1.', uz: "Java metodga qiymatning nusxasini beradi. Shuning uchun `number` hali ham 1." },
        { en: 'For the array, the reference is copied. Both references go to the same array on the heap.', uz: "Massivda havola nusxalanadi. Ikkala havola heap'dagi bitta massivga olib boradi." },
      ],
    },
    {
      title: "Stack to'lib ketadi",
      file: 'Main.java',
      code: `public class Main {
    static void call() {
        call();
    }

    public static void main(String[] args) {
        try {
            call();
        } catch (StackOverflowError e) {
            System.out.println("The stack is full");
        }
    }
}`,
      output: 'The stack is full',
      lines: [
        { en: 'The method calls itself again and again, and no call has finished **yet**.', uz: "Metod o'zini qayta-qayta chaqiradi va hali birorta chaqiruv tugamagan." },
      ],
    },
  ],
  exercises: [
    { id: 'd17-1', type: 'gap', prompt: 'Takrorlash (16-kun). because yoki so?', text: 'The object is garbage ___ no one uses it.', answers: ['because'] },
    { id: 'd17-2', type: 'gap', prompt: 'already yoki yet?', text: "I haven't tested the code ___.", answers: ['yet'] },
    { id: 'd17-3', type: 'gap', prompt: 'already yoki yet?', text: 'The method has ___ finished.', answers: ['already'] },
    { id: 'd17-4', type: 'gap', prompt: 'still yoki yet?', text: 'The object is ___ in memory because we use it.', answers: ['still'] },
    { id: 'd17-5', type: 'gap', prompt: "«endi … emas» ma'nosini ikki so'z bilan yozing.", text: 'We ___ use this class. It is very old.', answers: ['no longer'] },
    { id: 'd17-6', type: 'order', prompt: 'Savol tuzing.', words: ['Have', 'you', 'fixed', 'the', 'bug', 'yet?'] },
    { id: 'd17-7', type: 'translate', prompt: 'Inglizchaga tarjima qiling: «Men xatoni allaqachon tuzatdim.»', answers: ['I have already fixed the bug', 'I have already fixed the error', 'I already fixed the bug', 'I have already fixed a bug', 'I have already fixed the mistake'] },
    { id: 'd17-8', type: 'translate', prompt: "Xatoni tuzatib, gapni qayta yozing: «We don't no longer need it.»", answers: ['We no longer need it', "We don't need it any longer", "We don't need it anymore", "We don't need it any more"] },
    { id: 'd17-9', type: 'code', exact: true, prompt: "a endi hech qanday obyektga bog'lanmasin. Bo'sh joyni to'ldiring.", code: 'String a = "text";\na = ___;\nSystem.out.println(a == null);', answers: ['null'] },
    { id: 'd17-10', type: 'code', prompt: 'Dastur nimani chiqaradi?', code: 'int[] a = {1, 2};\nint[] b = a;\nb[0] = 9;\nSystem.out.println(a[0]);', answers: ['9'], hint: 'a va b bitta massivga havola.' },
  ],
  quiz: [
    { q: 'Where do objects live?', options: ['On the stack', 'On the heap', 'In the .java file'], answer: 1, explain: "Obyektlar heap'da, lokal o'zgaruvchilar stack'da." },
    { q: 'Have you finished ___?', options: ['yet', 'still', 'no longer'], answer: 0, explain: 'Savol oxirida yet.' },
    { q: 'Which object can the Garbage Collector remove?', options: ['An object that we still use', 'Every new object', 'An object that the program can no longer reach'], answer: 2, explain: "Dastur yeta olmaydigan obyekt garbage hisoblanadi." },
    { q: 'What happens to local variables when a method ends?', options: ['They are no longer on the stack.', 'They move to the heap.', 'They are saved in a file.'], answer: 0, explain: "Metod tugasa, uning stack qismi bo'shaydi." },
    { q: 'She ___ works on that project. It is not finished.', options: ['yet', 'still', 'already'], answer: 1, explain: 'Davom etayotgan ish → still.' },
    { q: 'What is a memory leak?', options: ['Memory that is very fast', 'A type of loop', 'Old objects stay in memory because we still keep references'], answer: 2, explain: "Keraksiz obyektlarga havola qolsa, GC ularni o'chira olmaydi." },
  ],
  speaking: {
    question: 'What is the difference between the stack and the heap?',
    uz: "Stack va heap o'rtasida qanday farq bor?",
    template: 'The stack stores method calls and local variables. When a method has finished, its variables are no longer there. The heap stores objects. An object stays on the heap while the program can still reach it. When the program can no longer reach it, the Garbage Collector can remove it and free the memory.',
    tip: "Avval stack haqida 2 gap, keyin heap haqida 2 gap, oxirida Garbage Collector. «No longer» ni bir nafasda ayting.",
  },
}
