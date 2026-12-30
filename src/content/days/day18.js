export default {
  day: 18,
  english: 'Farqni aytish: while, both, neither, unlike',
  java: 'Abstract klass va interfeys',
  goal: "Ikki o'xshash narsaning umumiy va farqli tomonini bitta gapda ayta olasiz.",
  grammar: [
    {
      title: 'Farq: while, unlike',
      body: `- **while + gap** (esa): *A class extends one class, **while** it can implement many interfaces.*
- **unlike + ot** (…dan farqli): ***Unlike** an interface, an abstract class can have a constructor.*

Bu yerdagi **while** 10-kundagi "… paytda" emas, u "esa" degani.`,
    },
    {
      title: "O'xshashlik: both, neither",
      body: `| Shakl | Misol |
|---|---|
| **Both … and …** (ikkalasi ham), fe'l ko'plikda | **Both** a class **and** an interface **have** methods. |
| **Both of them** | **Both of them** are types. |
| **Neither of them** (hech biri), fe'l ijobiy | **Neither of them** can be created with \`new\`. |`,
    },
    {
      title: "Ko'p uchraydigan xato",
      body: `❌ *Neither of them can't be created.* → ✅ *Neither of them **can** be created.* **Neither** ning o'zi inkor.

❌ *Both of them is types.* → ✅ *Both of them **are** types.*`,
    },
  ],
  reading: [
    { en: '**Both** abstract classes **and** interfaces can have methods without a body.', uz: "Abstract klasslarda ham, interfeyslarda ham tanasiz metodlar bo'lishi mumkin." },
    { en: '**Neither of them** can be created directly with `new`.', uz: "Ularning hech birini to'g'ridan-to'g'ri `new` bilan yaratib bo'lmaydi." },
    { en: '**Unlike** an interface, an abstract class can have a constructor and normal fields.', uz: "Interfeysdan farqli ravishda, abstract klassda konstruktor va oddiy maydonlar bo'lishi mumkin." },
    { en: 'A class can extend only one abstract class, **while** it can implement many interfaces.', uz: "Klass faqat bitta abstract klassdan meros oladi, interfeyslarni esa ko'plab implement qila oladi." },
    { en: 'An abstract class says what something is, **while** an interface says what it can do.', uz: "Abstract klass narsa nima ekanini aytadi, interfeys esa u nima qila olishini aytadi." },
    { en: 'We use an abstract class when the child classes share the same fields and code.', uz: "Bola klasslarda umumiy maydonlar va kod bo'lsa, abstract klass ishlatamiz." },
    { en: '**Unlike** old versions of Java, modern Java allows interfaces to have `default` methods with a body.', uz: "Java'ning eski versiyalaridan farqli ravishda, zamonaviy Java'da interfeyslarda tanasi bor `default` metodlar bo'lishi mumkin." },
  ],
  vocab: [
    ['abstract', 'abstrakt, mavhum'],
    ['method body', "metod tanasi ({ } ichidagi kod)"],
    ['directly', "to'g'ridan-to'g'ri"],
    ['to share', "birga ishlatish, bo'lishish"],
    ['to allow', 'ruxsat berish'],
    ['modern', 'zamonaviy'],
    ['neither', 'hech biri (ikkitadan)'],
  ],
  examples: [
    {
      title: 'Abstract klass',
      file: 'Main.java',
      code: `abstract class Employee {
    private final String name;

    Employee(String name) {
        this.name = name;
    }

    abstract int salary();

    void print() {
        System.out.println(name + ": " + salary());
    }
}

class Developer extends Employee {
    Developer(String name) {
        super(name);
    }

    int salary() {
        return 2000;
    }
}

class Manager extends Employee {
    Manager(String name) {
        super(name);
    }

    int salary() {
        return 1500;
    }
}

public class Main {
    public static void main(String[] args) {
        new Developer("Ali").print();
        new Manager("Guli").print();
    }
}`,
      output: 'Ali: 2000\nGuli: 1500',
      lines: [
        { en: '**Both** classes use the same `print` method, **while** each class has its own `salary`.', uz: "Ikkala klass bitta `print` metodini ishlatadi, `salary` esa har birida o'ziniki." },
        { en: '`super(name)` calls the constructor of the parent class.', uz: '`super(name)` ota klass konstruktorini chaqiradi.' },
      ],
    },
    {
      title: 'Bu kod kompilyatsiya qilinmaydi',
      file: 'Main.java',
      code: `abstract class Shape {
    abstract int area();
}

public class Main {
    public static void main(String[] args) {
        Shape shape = new Shape();
    }
}`,
      error: 'Shape is abstract; cannot be instantiated',
      lines: [
        { en: '**Unlike** a normal class, an abstract class cannot be created with `new`.', uz: "Oddiy klassdan farqli ravishda, abstract klassni `new` bilan yaratib bo'lmaydi." },
      ],
    },
    {
      title: 'Ikkalasi birga va default metod',
      file: 'Main.java',
      code: `abstract class Animal {
    String name = "Rex";
}

interface Runner {
    default void run() {
        System.out.println("Running");
    }
}

interface Swimmer {
    void swim();
}

class Dog extends Animal implements Runner, Swimmer {
    public void swim() {
        System.out.println(name + " swims");
    }
}

public class Main {
    public static void main(String[] args) {
        Dog dog = new Dog();
        dog.run();
        dog.swim();
    }
}`,
      output: 'Running\nRex swims',
      lines: [
        { en: '`Dog` has one parent class, **while** it has two interfaces.', uz: "`Dog` ning ota klassi bitta, interfeyslari esa ikkita." },
        { en: '`run` has a body in the interface, **while** `swim` must be written in `Dog`.', uz: "`run` ning tanasi interfeysda bor, `swim` ni esa `Dog` da yozish shart." },
      ],
    },
  ],
  exercises: [
    { id: 'd18-1', type: 'gap', prompt: "Takrorlash (17-kun). still yoki yet?", text: "I haven't learned abstract classes ___.", answers: ['yet'] },
    { id: 'd18-2', type: 'gap', prompt: 'both yoki neither?', text: '___ a class and an interface can have methods.', answers: ['Both'] },
    { id: 'd18-3', type: 'gap', prompt: 'both yoki neither?', text: '___ of them can be created with new. It is not possible.', answers: ['Neither'] },
    { id: 'd18-4', type: 'gap', prompt: 'while yoki unlike?', text: '___ an interface, an abstract class can have a constructor.', answers: ['Unlike'], hint: "Keyin gap emas, ot keladi." },
    { id: 'd18-5', type: 'gap', prompt: 'while yoki unlike?', text: 'The stack stores variables, ___ the heap stores objects.', answers: ['while'] },
    { id: 'd18-6', type: 'order', prompt: 'Gap tuzing.', words: ['Both', 'of', 'them', 'are', 'abstract.'] },
    { id: 'd18-7', type: 'translate', prompt: 'Inglizchaga tarjima qiling: «Ikkala klass ham bitta metodni ishlatadi.»', answers: ['Both classes use one method', 'Both classes use the same method', 'Both of the classes use one method', 'Both of the classes use the same method', 'Both classes use a single method'] },
    { id: 'd18-8', type: 'translate', prompt: "Xatoni tuzatib, gapni qayta yozing: «Neither of them can't work.»", answers: ['Neither of them can work'] },
    { id: 'd18-9', type: 'code', exact: true, prompt: "Metod tanasiz bo'lsin. Bo'sh joyni to'ldiring.", code: 'abstract class Shape {\n    ___ int area();\n}', answers: ['abstract'] },
    { id: 'd18-10', type: 'code', prompt: 'Dastur nimani chiqaradi?', code: 'abstract class Base {\n    Base() { System.out.print("A"); }\n}\nclass Child extends Base {\n    Child() { System.out.print("B"); }\n}\n\n// main ichida:\nnew Child();', answers: ['AB'], hint: 'Avval ota klass konstruktori ishlaydi.' },
  ],
  quiz: [
    { q: 'Which one can have a constructor?', options: ['An interface', 'An abstract class', 'Neither of them'], answer: 1, explain: "Interfeysda konstruktor bo'lmaydi." },
    { q: 'Both of them ___ useful.', options: ['is', 'are', 'be'], answer: 1, explain: "Both → ko'plik." },
    { q: 'How many abstract classes can a class extend?', options: ['One', 'Two', 'Many'], answer: 0, explain: "extends dan keyin faqat bitta klass yoziladi." },
    { q: 'Java is typed, ___ JavaScript is more flexible.', options: ['unlike', 'neither', 'while'], answer: 2, explain: "while + gap: «esa» ma'nosida." },
    { q: 'What does a default method have?', options: ['A constructor', 'No name', 'A body in the interface'], answer: 2, explain: "default metodning tanasi interfeysning o'zida yoziladi." },
    { q: 'When is an abstract class a good choice?', options: ['When child classes share fields and code', 'When we need many parent classes', 'When there are no methods'], answer: 0, explain: "Umumiy holat va kod bo'lsa, abstract klass qulay." },
  ],
  speaking: {
    question: 'What is the difference between an abstract class and an interface?',
    uz: "Abstract klass va interfeys o'rtasida qanday farq bor?",
    template: 'Both of them can have methods without a body, and neither of them can be created directly with new. Unlike an interface, an abstract class can have a constructor and normal fields. A class can extend only one abstract class, while it can implement many interfaces. I use an abstract class when classes share the same code. I use an interface when I only need a contract.',
    tip: "Tartib: o'xshashligi (both, neither) → farqi (unlike, while) → men qachon qaysi birini ishlataman.",
  },
}
