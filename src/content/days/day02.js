export default {
  day: 2,
  english: 'Present Simple: darak gap',
  java: 'Java dasturi qanday ishlaydi?',
  goal: "Dastur qanday ishlashini qadamma-qadam inglizcha tushuntira olasiz.",
  grammar: [
    {
      title: 'Qachon ishlatiladi',
      body: `**Present Simple** doimiy narsalar uchun: odat, fakt, qoida. Texnik tushuntirishlarning ko'pi shu zamonda, chunki dastur **har doim** shunday ishlaydi.

- *I **write** code every day.* (odat)
- *The compiler **checks** the code.* (qoida)`,
    },
    {
      title: 'Tuzilishi',
      body: `| Kim | Fe'l | Misol |
|---|---|---|
| I / you / we / they | write | We **write** code. |
| he / she / it | write**s** | The developer **writes** code. |

**-s qoidalari**

- Odatda **-s**: *run → runs, create → creates*
- **-ch, -sh, -ss, -x, -o** dan keyin **-es**: *fix → fixes, go → goes*
- Undosh + **y** bo'lsa **-ies**: *try → tries*
- Alohida: *have → **has***`,
    },
    {
      title: "Ko'p uchraydigan xato",
      body: `❌ *The JVM run the program.* → ✅ *The JVM **runs** the program.* JVM = it, shuning uchun **-s** kerak.

❌ *The JVM is runs the program.* → ✅ *The JVM runs the program.* Oddiy fe'l bilan **is** qo'shilmaydi.`,
    },
  ],
  reading: [
    { en: 'A developer **writes** code in a `.java` file.', uz: 'Dasturchi kodni `.java` faylga yozadi.' },
    { en: 'The compiler **reads** the file and **checks** the code.', uz: "Kompilyator faylni o'qiydi va kodni tekshiradi." },
    { en: 'It **finds** errors and **shows** them.', uz: "U xatolarni topadi va ko'rsatadi." },
    { en: 'If the code is correct, the compiler **creates** a `.class` file with bytecode.', uz: "Agar kod to'g'ri bo'lsa, kompilyator baytkodli `.class` fayl yaratadi." },
    { en: 'The JVM **loads** the bytecode and **runs** the program.', uz: 'JVM baytkodni yuklaydi va dasturni ishga tushiradi.' },
    { en: 'The program **starts** in the `main` method.', uz: 'Dastur `main` metodidan boshlanadi.' },
    { en: 'Windows, Linux and macOS **have** different JVMs, but the same bytecode **works** on all of them.', uz: "Windows, Linux va macOS'da JVM har xil, lekin bir xil baytkod hammasida ishlaydi." },
  ],
  vocab: [
    ['to check', 'tekshirish'],
    ['to create', 'yaratish'],
    ['to load', 'yuklash'],
    ['to run', 'ishga tushirish, bajarish'],
    ['error', 'xato'],
    ['correct', "to'g'ri"],
    ['the same', 'bir xil, xuddi shu'],
  ],
  examples: [
    {
      title: 'Kompilyatsiya va ishga tushirish',
      file: 'Terminal',
      code: `javac Main.java
java Main`,
      shell: true,
      lines: [
        { en: '`javac` **compiles** the code. It **creates** `Main.class`.', uz: '`javac` kodni kompilyatsiya qiladi. U `Main.class` yaratadi.' },
        { en: '`java` **starts** the JVM. The JVM **runs** `Main`.', uz: '`java` JVM ni ishga tushiradi. JVM `Main` ni bajaradi.' },
      ],
    },
    {
      title: 'Buyruqlar tartibi',
      file: 'Main.java',
      code: `public class Main {
    public static void main(String[] args) {
        System.out.println("The compiler checks the code.");
        System.out.println("The JVM runs the program.");
    }
}`,
      output: 'The compiler checks the code.\nThe JVM runs the program.',
      lines: [
        { en: 'The JVM **runs** the code line by line, from top to bottom.', uz: 'JVM kodni yuqoridan pastga, qatorma-qator bajaradi.' },
        { en: '`println` **prints** the text and **moves** to a new line.', uz: "`println` matnni chiqaradi va yangi qatorga o'tadi." },
      ],
    },
    {
      title: 'print va println',
      file: 'Main.java',
      code: `public class Main {
    public static void main(String[] args) {
        System.out.print("Java ");
        System.out.print("works ");
        System.out.println("everywhere.");
    }
}`,
      output: 'Java works everywhere.',
      lines: [{ en: '`print` **stays** on the same line.', uz: "`print` o'sha qatorda qoladi." }],
    },
  ],
  exercises: [
    { id: 'd2-1', type: 'gap', prompt: 'Takrorlash (1-kun).', text: 'The JVM ___ a program.', answers: ['is'] },
    { id: 'd2-2', type: 'gap', prompt: "Fe'lni to'g'ri shaklda yozing: write", text: 'I ___ code every day.', answers: ['write'] },
    { id: 'd2-3', type: 'gap', prompt: "Fe'lni to'g'ri shaklda yozing: check", text: 'The compiler ___ the code.', answers: ['checks'], hint: 'The compiler = it.' },
    { id: 'd2-4', type: 'gap', prompt: "Fe'lni to'g'ri shaklda yozing: fix", text: 'She ___ errors quickly.', answers: ['fixes'], hint: '-x dan keyin -es.' },
    { id: 'd2-5', type: 'gap', prompt: "Fe'lni to'g'ri shaklda yozing: have", text: 'The JDK ___ many tools.', answers: ['has'] },
    { id: 'd2-6', type: 'order', prompt: 'Gap tuzing.', words: ['The', 'compiler', 'creates', 'a', 'class', 'file.'] },
    { id: 'd2-7', type: 'order', prompt: 'Gap tuzing.', words: ['The', 'program', 'starts', 'in', 'the', 'main', 'method.'] },
    { id: 'd2-8', type: 'translate', prompt: 'Inglizchaga tarjima qiling: «JVM dasturni ishga tushiradi.»', answers: ['The JVM runs the program', 'JVM runs the program', 'The JVM runs a program', 'JVM runs a program', 'The JVM starts the program', 'JVM starts the program'] },
    { id: 'd2-9', type: 'translate', prompt: 'Xatoni tuzatib, gapni qayta yozing: «The developer write code.»', answers: ['The developer writes code'] },
    { id: 'd2-10', type: 'code', prompt: 'Dastur nimani chiqaradi?', code: 'System.out.print("Hello ");\nSystem.out.println("Java");', answers: ['Hello Java'], hint: "print yangi qatorga o'tmaydi." },
  ],
  quiz: [
    { q: 'The JVM ___ bytecode.', options: ['load', 'loads', 'is load'], answer: 1, explain: 'JVM = it → loads.' },
    { q: 'We ___ Java at work.', options: ['use', 'uses', 'are use'], answer: 0, explain: "We bilan -s qo'shilmaydi." },
    { q: 'What does the compiler create?', options: ['A .java file', 'A .class file', 'A database'], answer: 1, explain: 'javac baytkodli .class fayl yaratadi.' },
    { q: 'What runs the bytecode?', options: ['The compiler', 'The JVM', 'The text editor'], answer: 1, explain: 'Baytkodni JVM bajaradi.' },
    { q: "«try» fe'li «he» bilan qanday bo'ladi?", options: ['trys', 'tryes', 'tries'], answer: 2, explain: 'Undosh + y → -ies.' },
    { q: "Qaysi gap to'g'ri?", options: ['The compiler is checks the code.', 'The compiler checks the code.', 'The compiler check the code.'], answer: 1, explain: "Is kerak emas, -s kerak." },
  ],
  speaking: {
    question: 'How does a Java program run?',
    uz: 'Java dasturi qanday ishlaydi?',
    template: 'First, a developer writes code in a .java file. Then the compiler checks the code and creates bytecode. After that, the JVM loads the bytecode and runs the program. The same bytecode works on different systems.',
    tip: "First → Then → After that so'zlari javobni tartibli qiladi. Fe'llardagi -s ni aniq talaffuz qiling.",
  },
}
