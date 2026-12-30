export default {
  day: 12,
  english: 'Aniqlovchi gaplar: who / which / that',
  java: 'Meros olish: extends',
  goal: "Atamaga bitta aniq gap bilan ta'rif bera olasiz: «X is a class that …».",
  grammar: [
    {
      title: 'Qachon ishlatiladi',
      body: `Ikki qisqa gapni bittaga birlashtirib, narsa yoki odamni **aniqlaydi**. O'zbekcha "-gan, -digan" ga to'g'ri keladi.

*A compiler is a program. It checks code.* → *A compiler is a program **that checks** code.* (kodni tekshiradi**gan** dastur)

| So'z | Kim / nima uchun | Misol |
|---|---|---|
| **who** | odam | a developer **who** writes Java |
| **which** | narsa | a class **which** has two fields |
| **that** | ikkalasi | a method **that** returns a number |`,
    },
    {
      title: 'Tuzilishi',
      body: `**narsa + that + fe'l …**

- *A getter is a method **that returns** a field.*
- *This is the class **that I wrote** yesterday.* (men yozgan klass)

Interview'da ta'rif qolipi: ***X is a … that …***`,
    },
    {
      title: "Ko'p uchraydigan xato",
      body: `❌ *A compiler is a program that it checks code.* → ✅ *… a program **that checks** code.* **it** ortiqcha.

❌ *a developer which writes Java* → ✅ *a developer **who** writes Java.* Odam uchun who.`,
    },
  ],
  reading: [
    { en: 'Inheritance is a way to create a new class from a class **that** we already have.', uz: "Meros olish bu bizda allaqachon bor klassdan yangi klass yaratish usuli." },
    { en: 'The class **that gives** its code is the parent class.', uz: "O'z kodini beradigan klass ota klass." },
    { en: 'The class **that uses** this code is the child class.', uz: "Bu kodni ishlatadigan klass bola klass." },
    { en: '`extends` is the word **that connects** the two classes.', uz: "`extends` ikki klassni bog'laydigan so'z." },
    { en: '`Employee` is a parent class **which has** a name and a method `work()`.', uz: "`Employee` ismi va `work()` metodi bor ota klass." },
    { en: '`Developer` is a child class **that changes** the method `work()`. This is overriding.', uz: "`Developer` `work()` metodini o'zgartiradigan bola klass. Bu overriding." },
    { en: 'Developers **who use** inheritance too often make difficult code. We should use it only for an "is a" relationship.', uz: "Meros olishni haddan ko'p ishlatadigan dasturchilar qiyin kod yozadi. Uni faqat \"is a\" munosabati uchun ishlatganimiz ma'qul." },
  ],
  vocab: [
    ['inheritance', 'meros olish'],
    ['parent class', 'ota klass'],
    ['child class', 'bola klass'],
    ['to connect', "bog'lash"],
    ['to override', 'metodni qayta yozish'],
    ['relationship', 'munosabat'],
    ['employee', 'xodim'],
  ],
  examples: [
    {
      title: 'Tayyor kodni olish',
      file: 'Main.java',
      code: `class Employee {
    String name = "Ali";

    void work() {
        System.out.println(name + " works.");
    }
}

class Developer extends Employee {
    void code() {
        System.out.println(name + " writes Java.");
    }
}

public class Main {
    public static void main(String[] args) {
        Developer dev = new Developer();
        dev.work();
        dev.code();
    }
}`,
      output: 'Ali works.\nAli writes Java.',
      lines: [
        { en: '`Developer` is a class **that extends** `Employee`.', uz: "`Developer` `Employee` dan meros oladigan klass." },
        { en: '`work()` is a method **that** `Developer` gets from its parent.', uz: '`work()` `Developer` ota klassdan oladigan metod.' },
      ],
    },
    {
      title: 'Overriding',
      file: 'Main.java',
      code: `class Employee {
    void work() {
        System.out.println("The employee works.");
    }
}

class Tester extends Employee {
    @Override
    void work() {
        System.out.println("The tester finds bugs.");
    }
}

public class Main {
    public static void main(String[] args) {
        Employee first = new Employee();
        Employee second = new Tester();
        first.work();
        second.work();
    }
}`,
      output: 'The employee works.\nThe tester finds bugs.',
      lines: [
        { en: 'A tester is a person **who finds** bugs.', uz: 'Tester xatolarni topadigan odam.' },
        { en: '`@Override` is a note **that helps** the compiler: it checks the name of the method.', uz: "`@Override` kompilyatorga yordam beradigan belgi: u metod nomini tekshiradi." },
        { en: 'The type of `second` is `Employee`, but the object is a `Tester`. Java runs the method of the object.', uz: "`second` ning tipi `Employee`, lekin obyekt `Tester`. Java obyektning metodini bajaradi." },
      ],
    },
  ],
  exercises: [
    { id: 'd12-1', type: 'gap', prompt: "Takrorlash (11-kun). Fe'lni Present Perfect'da yozing: write", text: 'I ___ three classes today.', answers: ['have written', "'ve written"] },
    { id: 'd12-2', type: 'gap', prompt: 'who yoki which?', text: 'A developer is a person ___ writes code.', answers: ['who', 'that'] },
    { id: 'd12-3', type: 'gap', prompt: 'who yoki which?', text: 'A compiler is a program ___ checks code.', answers: ['which', 'that'] },
    { id: 'd12-4', type: 'gap', prompt: "Fe'lni to'g'ri shaklda yozing: return", text: 'A getter is a method that ___ a value.', answers: ['returns'], hint: 'a method = it.' },
    { id: 'd12-5', type: 'order', prompt: 'Gap tuzing.', words: ['The', 'JVM', 'is', 'a', 'program', 'that', 'runs', 'bytecode.'] },
    { id: 'd12-6', type: 'translate', prompt: "Ikki gapni that bilan birlashtiring: «A constructor is a method. It creates an object.»", text: 'A constructor is a method …', answers: ['A constructor is a method that creates an object', 'A constructor is a method which creates an object', 'that creates an object', 'which creates an object'], hint: 'it tushib qoladi.' },
    { id: 'd12-7', type: 'translate', prompt: 'Inglizchaga tarjima qiling: «Tester xatolarni topadigan odam.»', answers: ['A tester is a person who finds bugs', 'A tester is a person that finds bugs', 'A tester is a person who finds errors', 'A tester is a person that finds errors', 'A tester is someone who finds bugs', 'Tester is a person who finds bugs'] },
    { id: 'd12-8', type: 'translate', prompt: 'Xatoni tuzatib, gapni qayta yozing: «Java is a language that it runs on the JVM.»', answers: ['Java is a language that runs on the JVM', 'Java is a language which runs on the JVM'] },
    { id: 'd12-9', type: 'code', exact: true, prompt: "Dog klassi Animal'dan meros olsin. Bo'sh joyni to'ldiring.", code: 'class Animal {\n}\n\nclass Dog ___ Animal {\n}', answers: ['extends'] },
    { id: 'd12-10', type: 'code', prompt: 'Dastur nimani chiqaradi?', code: 'class A {\n    void hi() { System.out.println("A"); }\n}\nclass B extends A {\n    @Override\n    void hi() { System.out.println("B"); }\n}\n\n// main ichida:\nA x = new B();\nx.hi();', answers: ['B'], hint: "Java o'zgaruvchi tipiga emas, obyektga qaraydi." },
  ],
  quiz: [
    { q: 'She is the developer ___ fixed the bug.', options: ['which', 'who', 'what'], answer: 1, explain: 'Odam → who.' },
    { q: "Qaysi ta'rif to'g'ri yozilgan?", options: ['A loop is code that it repeats.', 'A loop is code who repeats.', 'A loop is code that repeats.'], answer: 2, explain: 'that dan keyin it kerak emas.' },
    { q: 'Which word connects a child class and a parent class?', options: ['extends', 'private', 'return'], answer: 0, explain: 'class Child extends Parent.' },
    { q: 'What is overriding?', options: ['The child class deletes the parent class.', 'The child class changes a method that the parent has.', 'Two fields have the same type.'], answer: 1, explain: "Bola klass ota klass metodini o'zicha qayta yozadi." },
    { q: 'How many parent classes can we write after extends?', options: ['Only one', 'Two', 'Many'], answer: 0, explain: "Java'da klass faqat bitta klassdan meros oladi." },
    { q: 'Which example is a good "is a" relationship?', options: ['A car is an engine.', 'A user is a password.', 'A dog is an animal.'], answer: 2, explain: "Meros uchun «bola — ota turining bir ko'rinishi» rost bo'lishi kerak." },
  ],
  speaking: {
    question: 'What is inheritance?',
    uz: 'Meros olish nima?',
    template: 'Inheritance is a way to create a new class from another class. The class that gives its code is the parent class. The class that uses it is the child class. For example, Developer extends Employee. The child class can also override a method that the parent has.',
    tip: "«X is a … that …» qolipini yodlang: istalgan «What is …?» savoliga shu bilan boshlaysiz.",
  },
}
