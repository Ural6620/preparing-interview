export default {
  day: 27,
  english: 'one, another, the other, others',
  java: 'Overloading va overriding',
  goal: "Bir nechta narsani adashtirmasdan, birma-bir tushuntira olasiz.",
  grammar: [
    {
      title: 'Qachon ishlatiladi',
      body: `| So'z | Ma'nosi | Misol |
|---|---|---|
| **one … the other** | ikkitadan biri … ikkinchisi | **One** takes an int, **the other** takes a String. |
| **another + birlik** | yana bitta, boshqa bir | We need **another** method. |
| **other + ko'plik** | boshqa | **Other** classes use it. |
| **others** | boshqalar (otsiz) | Some methods are public, **others** are private. |
| **the others** | qolganlarning hammasi | One test failed. **The others** passed. |`,
    },
    {
      title: 'one va ones',
      body: `Otni takrorlamaslik uchun **one** (birlik) yoki **ones** (ko'plik):

- *This method is old. Use the new **one**.* (= the new method)
- *I like small classes, not big **ones**.* (= big classes)
- ***Which one** is better?*`,
    },
    {
      title: "Ko'p uchraydigan xato",
      body: `❌ *another methods* → ✅ ***other** methods* yoki ***another** method*

❌ *others classes* → ✅ ***other** classes.* Keyin ot kelsa, -s qo'yilmaydi.

❌ *There are two methods. One is fast, another is slow.* → ✅ *One is fast, **the other** is slow.* Ikkitadan ikkinchisi doim the other.`,
    },
  ],
  reading: [
    { en: 'Overloading and overriding are two different ideas. **One** is about parameters, **the other** is about inheritance.', uz: "Overloading va overriding ikki xil tushuncha. Biri parametrlar haqida, ikkinchisi meros olish haqida." },
    { en: 'In overloading, one class has a few methods with the same name. **One** takes an `int`, **another** takes a `String`.', uz: "Overloading'da bitta klassda bir xil nomli bir nechta metod bo'ladi. Biri `int` oladi, yana biri `String` oladi." },
    { en: 'The parameters must be different. A different return type is not enough.', uz: "Parametrlar har xil bo'lishi shart. Faqat qaytish tipi har xil bo'lishi yetarli emas." },
    { en: 'The compiler looks at the arguments and chooses the right **one**.', uz: "Kompilyator argumentlarga qaraydi va kerakli metodni tanlaydi." },
    { en: 'In overriding, there are two classes. **One** is the parent, **the other** is the child.', uz: "Overriding'da ikkita klass bor. Biri ota, ikkinchisi bola." },
    { en: 'The child has a method with the same name and the same parameters. It replaces the old **one**.', uz: "Bola klassda nomi va parametrlari bir xil metod bor. U eskisining o'rnini egallaydi." },
    { en: 'Java chooses this method at runtime. It looks at the real object, not at the type of the variable.', uz: "Java bu metodni dastur ishlayotganda tanlaydi. U o'zgaruvchining tipiga emas, haqiqiy obyektga qaraydi." },
    { en: 'Some methods can\'t be overridden: `final` **ones**, `static` **ones** and `private` **ones**.', uz: "Ba'zi metodlarni override qilib bo'lmaydi: `final`, `static` va `private` metodlarni." },
  ],
  vocab: [
    ['overloading', "overloading (bir nom, har xil parametr)"],
    ['overriding', "overriding (ota metodini qayta yozish)"],
    ['parameter', 'parametr'],
    ['to choose', 'tanlash'],
    ['enough', 'yetarli'],
    ['real', 'haqiqiy'],
    ['idea', "tushuncha, g'oya"],
  ],
  examples: [
    {
      title: 'Overloading',
      file: 'Main.java',
      code: `public class Main {
    static int add(int a, int b) {
        return a + b;
    }

    static int add(int a, int b, int c) {
        return a + b + c;
    }

    static String add(String a, String b) {
        return a + b;
    }

    public static void main(String[] args) {
        System.out.println(add(2, 3));
        System.out.println(add(2, 3, 4));
        System.out.println(add("2", "3"));
    }
}`,
      output: '5\n9\n23',
      lines: [
        { en: 'There are three `add` methods. Two return an `int`, **the other** returns a `String`.', uz: "Uchta `add` metodi bor. Ikkitasi `int`, qolgani `String` qaytaradi." },
        { en: 'The compiler knows which **one** we need.', uz: "Kompilyator bizga qaysi biri kerakligini biladi." },
      ],
    },
    {
      title: 'Faqat qaytish tipi har xil',
      file: 'Main.java',
      code: `public class Main {
    static int getNumber(int a) {
        return a;
    }

    static double getNumber(int a) {
        return a;
    }

    public static void main(String[] args) {
        System.out.println(getNumber(5));
    }
}`,
      error: 'method getNumber(int) is already defined in class Main',
      lines: [
        { en: '**One** returns an `int`, **the other** returns a `double`, but the parameters are the same.', uz: "Biri `int`, ikkinchisi `double` qaytaradi, lekin parametrlari bir xil." },
      ],
    },
    {
      title: 'Overriding: haqiqiy obyekt tanlanadi',
      file: 'Main.java',
      code: `class Message {
    void send() {
        System.out.println("Sending a message");
    }
}

class Email extends Message {
    @Override
    void send() {
        System.out.println("Sending an email");
    }
}

public class Main {
    public static void main(String[] args) {
        Message first = new Message();
        Message second = new Email();
        first.send();
        second.send();
    }
}`,
      output: 'Sending a message\nSending an email',
      lines: [
        { en: 'Both variables have the type `Message`, but **one** object is a `Message` and **the other** is an `Email`.', uz: "Ikkala o'zgaruvchining tipi `Message`, lekin bir obyekt `Message`, ikkinchisi `Email`." },
        { en: '`@Override` helps us. If the name is wrong, the compiler shows an error.', uz: "`@Override` bizga yordam beradi. Nom noto'g'ri bo'lsa, kompilyator xatoni ko'rsatadi." },
      ],
    },
  ],
  exercises: [
    { id: 'd27-1', type: 'gap', prompt: "Takrorlash (26-kun). «Bir xil» so'zini yozing (2 ta so'z).", text: 'Both methods have ___ name.', answers: ['the same'] },
    { id: 'd27-2', type: 'gap', prompt: 'another yoki the other?', text: 'There are two methods. One is public, ___ is private.', answers: ['the other'], hint: 'Ikkitadan ikkinchisi.' },
    { id: 'd27-3', type: 'gap', prompt: 'another yoki other?', text: 'We need ___ class for this task.', answers: ['another'] },
    { id: 'd27-4', type: 'gap', prompt: 'other yoki others?', text: '___ developers use this method too.', answers: ['Other'], hint: 'Keyin ot bor.' },
    { id: 'd27-5', type: 'gap', prompt: 'one yoki ones?', text: 'I like short methods, not long ___.', answers: ['ones'] },
    { id: 'd27-6', type: 'order', prompt: 'Savol tuzing.', words: ['Which', 'one', 'do', 'you', 'use?'] },
    { id: 'd27-7', type: 'translate', prompt: 'Inglizchaga tarjima qiling: «Bizga yana bitta metod kerak.»', answers: ['We need another method', 'We need one more method'] },
    { id: 'd27-8', type: 'translate', prompt: 'Xatoni tuzatib, gapni qayta yozing: «Others classes use this method.»', answers: ['Other classes use this method'] },
    { id: 'd27-9', type: 'code', exact: true, prompt: "Ota metodini qayta yozyapmiz. Kompilyator tekshirishi uchun annotatsiyani yozing.", code: 'class Animal {\n    void speak() {}\n}\n\nclass Dog extends Animal {\n    ___\n    void speak() {\n        System.out.println("Woof");\n    }\n}', answers: ['@Override'] },
    { id: 'd27-10', type: 'code', prompt: 'Dastur nimani chiqaradi?', code: 'class A {\n    void print(int n) {\n        System.out.print("int ");\n    }\n\n    void print(String s) {\n        System.out.print("text ");\n    }\n}\n\n// main ichida:\nA a = new A();\na.print("5");\na.print(5);', answers: ['text int'], hint: '"5" matn, 5 esa son.' },
  ],
  quiz: [
    { q: 'What must be different in overloaded methods?', options: ['The parameters', 'Only the return type', 'The class name'], answer: 0, explain: "Parametrlarning soni, tipi yoki tartibi har xil bo'ladi." },
    { q: 'When does Java choose an overridden method?', options: ['When we write the code', 'At compile time', 'At runtime'], answer: 2, explain: "Overriding: runtime, haqiqiy obyektga qarab. Overloading: kompilyatsiya paytida." },
    { q: 'I have two monitors. One is new, ___ is old.', options: ['another', 'the other', 'others'], answer: 1, explain: 'Ikkitadan ikkinchisi → the other.' },
    { q: 'Which method can we override?', options: ['A private method', 'A final method', 'A public method'], answer: 2, explain: "private, final va static metodlar override qilinmaydi." },
    { q: 'The parent method is public. Can the child method be private?', options: ["No, it can't.", 'Yes, always.', 'Yes, if it is short.'], answer: 0, explain: "Override qilganda ruxsatni toraytirib bo'lmaydi." },
    { q: 'Some tests are fast, ___ are slow.', options: ['another', 'others', 'other'], answer: 1, explain: "Keyin ot yo'q → others." },
  ],
  speaking: {
    question: 'What is the difference between overloading and overriding?',
    uz: "Overloading va overriding o'rtasida qanday farq bor?",
    template: 'They look similar, but they are different. In overloading, one class has a few methods with the same name but different parameters. For example, one takes an int, and another takes a String. The compiler chooses the right one. In overriding, a child class writes its own version of a parent method. The name and the parameters are the same. Java chooses the method at runtime, and it looks at the real object.',
    tip: "Uchta farqni ayting: bitta klassmi yoki ikkita, parametrlar bir xilmi, va kim qachon tanlaydi (compiler yoki runtime).",
  },
}
