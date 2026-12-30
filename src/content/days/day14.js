export default {
  day: 14,
  english: "Shart gaplar: If …, … will …",
  java: 'Interfeys va polimorfizm',
  goal: "«Agar shunday qilsak, bunday bo'ladi» deb texnik qarorni asoslay olasiz.",
  grammar: [
    {
      title: 'Ikki xil shart',
      body: `| Tur | Qachon | Misol |
|---|---|---|
| **Zero**: if + Present, Present | har doim shunday (qoida) | If the types **don't match**, the code **doesn't compile**. |
| **First**: if + Present, **will** | kelajakdagi real holat | If we **change** this class, the tests **will fail**. |`,
    },
    {
      title: 'Tuzilishi',
      body: `- **If** boshda bo'lsa vergul qo'yiladi: *If it works, we will use it.*
- O'rtada bo'lsa vergul yo'q: *We will use it **if** it works.*
- **unless** = agar … bo'lmasa: *The code won't compile **unless** we write this method.*
- will o'rniga **can / must / should** ham bo'ladi: *If you see an error, you **should read** it.*`,
    },
    {
      title: "Ko'p uchraydigan xato",
      body: `❌ *If we will change the class, the tests will fail.* → ✅ *If we **change** the class, the tests will fail.* **if** dan keyin will yo'q.

❌ *If he write the test, …* → ✅ *If he **writes** the test, …*`,
    },
  ],
  reading: [
    { en: 'An interface is a list of methods that a class must have. It is like a contract.', uz: "Interfeys klassda bo'lishi shart bo'lgan metodlar ro'yxati. U shartnomaga o'xshaydi." },
    { en: '**If** a class **implements** an interface, it **must write** its methods.', uz: "Agar klass interfeysni implement qilsa, uning metodlarini yozishi shart." },
    { en: '**If** one method **is** missing, the code **won\'t compile**.', uz: "Agar bitta metod yetishmasa, kod kompilyatsiya qilinmaydi." },
    { en: 'We have an interface `Payment`. `CardPayment` and `CashPayment` implement it.', uz: "Bizda `Payment` interfeysi bor. `CardPayment` va `CashPayment` uni implement qiladi." },
    { en: '**If** we **use** the type `Payment` in our code, it **will work** with both classes.', uz: "Agar kodimizda `Payment` tipini ishlatsak, u ikkala klass bilan ham ishlaydi." },
    { en: 'This is polymorphism: one type, many forms.', uz: "Bu polimorfizm: bitta tip, ko'p shakl." },
    { en: '**If** we **need** a new payment type tomorrow, we **will add** one new class. We **won\'t change** the old code.', uz: "Agar ertaga yangi to'lov turi kerak bo'lsa, bitta yangi klass qo'shamiz. Eski kodni o'zgartirmaymiz." },
  ],
  vocab: [
    ['interface', 'interfeys'],
    ['to implement', 'amalga oshirish (interfeys metodlarini yozish)'],
    ['contract', 'shartnoma'],
    ['polymorphism', 'polimorfizm'],
    ['payment', "to'lov"],
    ['missing', 'yetishmayotgan'],
    ['unless', "agar … bo'lmasa"],
  ],
  examples: [
    {
      title: 'Bitta tip, ikki klass',
      file: 'Main.java',
      code: `interface Payment {
    void pay(int amount);
}

class CardPayment implements Payment {
    public void pay(int amount) {
        System.out.println("Card: " + amount);
    }
}

class CashPayment implements Payment {
    public void pay(int amount) {
        System.out.println("Cash: " + amount);
    }
}

public class Main {
    static void checkout(Payment payment) {
        payment.pay(100);
    }

    public static void main(String[] args) {
        checkout(new CardPayment());
        checkout(new CashPayment());
    }
}`,
      output: 'Card: 100\nCash: 100',
      lines: [
        { en: '**If** we **give** a `CardPayment` to `checkout`, it **will pay** by card.', uz: "Agar `checkout` ga `CardPayment` bersak, u karta bilan to'laydi." },
        { en: '**If** we **add** a third class, `checkout` **won\'t change**.', uz: "Agar uchinchi klass qo'shsak, `checkout` o'zgarmaydi." },
      ],
    },
    {
      title: 'Bu kod kompilyatsiya qilinmaydi',
      file: 'Main.java',
      code: `interface Payment {
    void pay(int amount);
}

class CardPayment implements Payment {
}`,
      error: 'CardPayment is not abstract and does not override abstract method pay(int) in Payment',
      lines: [
        { en: 'This code **won\'t compile unless** we write the method `pay`.', uz: "`pay` metodini yozmasak, bu kod kompilyatsiya qilinmaydi." },
      ],
    },
    {
      title: 'Bir nechta interfeys',
      file: 'Main.java',
      code: `interface Printer {
    void print();
}

interface Scanner {
    void scan();
}

class Machine implements Printer, Scanner {
    public void print() {
        System.out.println("Printing");
    }

    public void scan() {
        System.out.println("Scanning");
    }
}

public class Main {
    public static void main(String[] args) {
        Machine machine = new Machine();
        machine.print();
        machine.scan();
    }
}`,
      output: 'Printing\nScanning',
      lines: [
        { en: 'A class can extend only one class, but it can implement many interfaces.', uz: "Klass faqat bitta klassdan meros oladi, lekin ko'p interfeysni implement qila oladi." },
      ],
    },
  ],
  exercises: [
    { id: 'd14-1', type: 'gap', prompt: "Takrorlash (13-kun). Fe'lni Passive'da, o'tgan zamonda yozing: write", text: 'This class ___ by our team last year.', answers: ['was written'], hint: 'write → written.' },
    { id: 'd14-2', type: 'gap', prompt: "Fe'lni to'g'ri shaklda yozing: change", text: 'If we ___ this method, the tests will fail.', answers: ['change'], hint: "if dan keyin will yo'q." },
    { id: 'd14-3', type: 'gap', prompt: "Fe'lni will bilan yozing: work", text: 'If you fix the condition, the loop ___.', answers: ['will work', "'ll work"] },
    { id: 'd14-4', type: 'gap', prompt: "Fe'lni to'g'ri shaklda yozing: add", text: 'If she ___ a new class, we will test it.', answers: ['adds'] },
    { id: 'd14-5', type: 'gap', prompt: 'if yoki unless?', text: "The code won't compile ___ you write all the methods.", answers: ['unless'] },
    { id: 'd14-6', type: 'order', prompt: "Gap tuzing (If bilan boshlang).", words: ['If', 'it', 'works,', 'we', 'will', 'use', 'it.'] },
    { id: 'd14-7', type: 'translate', prompt: 'Inglizchaga tarjima qiling: «Agar xato topsam, uni tuzataman.»', answers: ['If I find a bug, I will fix it', 'If I find an error, I will fix it', 'If I find the bug, I will fix it', 'If I find the error, I will fix it', 'I will fix a bug if I find it', 'If I find a mistake, I will fix it'] },
    { id: 'd14-8', type: 'translate', prompt: 'Xatoni tuzatib, gapni qayta yozing: «If it will fail, I will check the log.»', answers: ['If it fails, I will check the log'] },
    { id: 'd14-9', type: 'code', exact: true, prompt: "Cat interfeysni amalga oshirsin. Bo'sh joyni to'ldiring.", code: 'interface Animal {\n    void speak();\n}\n\nclass Cat ___ Animal {\n    public void speak() {\n        System.out.println("Meow");\n    }\n}', answers: ['implements'] },
    { id: 'd14-10', type: 'code', prompt: 'Dastur nimani chiqaradi?', code: 'interface Shape {\n    int area();\n}\nclass Square implements Shape {\n    public int area() { return 3 * 3; }\n}\n\n// main ichida:\nShape s = new Square();\nSystem.out.println(s.area());', answers: ['9'] },
  ],
  quiz: [
    { q: 'If you ___ the code, the test will pass.', options: ['will fix', 'fix', 'fixes'], answer: 1, explain: 'if + Present Simple, you → fix.' },
    { q: 'What must a class do if it implements an interface?', options: ['It must write the methods of the interface.', 'It must have a main method.', 'It must be private.'], answer: 0, explain: "Oddiy (abstract bo'lmagan) klass interfeys metodlarini yozishi shart." },
    { q: 'How many interfaces can a class implement?', options: ['Only one', 'Zero', 'Many'], answer: 2, explain: "Interfeyslar ko'p bo'lishi mumkin, ota klass esa bitta." },
    { q: '«unless» nimani anglatadi?', options: ["agar … bo'lsa", "agar … bo'lmasa", 'chunki'], answer: 1, explain: 'unless = if … not.' },
    { q: 'What is polymorphism?', options: ['One type can have many forms.', 'A class has no methods.', 'All fields are private.'], answer: 0, explain: "Bitta tip ortida har xil klass obyektlari bo'lishi mumkin." },
    { q: "Qaysi gap to'g'ri?", options: ['We will use it if it will work.', 'We use it if it will works.', 'We will use it if it works.'], answer: 2, explain: "if qismida will yo'q, it → works." },
  ],
  speaking: {
    question: 'Why do we use interfaces?',
    uz: 'Interfeyslarni nega ishlatamiz?',
    template: 'An interface is like a contract. If a class implements an interface, it must write all its methods. We use interfaces because they make code more flexible. For example, we have an interface Payment. If we need a new payment type, we will add a new class, but we won\'t change the old code.',
    tip: "«Why» savoliga avval sababni ayting (because…), keyin «For example» bilan misol keltiring.",
  },
}
