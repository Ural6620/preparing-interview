export default {
  day: 32,
  english: 'Fikr bildirish: in my opinion, it depends on, prefer, would rather',
  java: "Design pattern'lar: Singleton, Builder, Factory",
  goal: "O'z fikringizni ayta olasiz va «qaysi biri yaxshi?» savoliga asosli javob berasiz.",
  grammar: [
    {
      title: 'Qachon ishlatiladi',
      body: `Interview'da ko'p savolning bitta to'g'ri javobi yo'q. Sizdan fikr va sabab kutiladi:

| Shakl | Ma'nosi |
|---|---|
| **In my opinion, …** | Menimcha, … |
| **I think (that) …** | O'ylaymanki, … |
| **It depends on …** | … ga bog'liq |
| **I prefer X to Y** | Y dan ko'ra X ni afzal ko'raman |
| **I would rather + fe'l** | … qilganim ma'qul |`,
    },
    {
      title: 'Tuzilishi',
      body: `- **depend on + ot**: *It **depends on** the project.* Gap bilan: *It depends on **how many** fields we have.*
- **prefer + ot / -ing + to**: *I **prefer** records **to** builders. I **prefer writing** simple code.*
- **would rather + fe'l + than**: ***I'd rather use** a builder **than** a long constructor.* to yo'q.
- Inkor: *I **don't think** it **is** a good idea.* (inkor think da turadi)`,
    },
    {
      title: "Ko'p uchraydigan xato",
      body: `❌ *It depends from the task.* → ✅ *It depends **on** the task.*

❌ *It is depend on the task.* → ✅ *It **depends** on the task.*

❌ *I would rather to use a builder.* → ✅ *I would rather **use** a builder.*

❌ *By my opinion* → ✅ ***In** my opinion*`,
    },
  ],
  reading: [
    { en: 'A design pattern is a known solution for a common problem. The right pattern **depends on** the problem.', uz: "Design pattern ko'p uchraydigan muammoning ma'lum yechimi. To'g'ri pattern muammoga bog'liq." },
    { en: 'A Singleton is a class with only one object. It has a private constructor and a static method that returns this object.', uz: "Singleton bitta obyektga ega klass. Unda private konstruktor va shu obyektni qaytaradigan static metod bor." },
    { en: '**In my opinion**, we shouldn\'t write a Singleton by hand too often. It makes testing difficult.', uz: "Menimcha, Singleton'ni qo'lda tez-tez yozmaganimiz ma'qul. U testlashni qiyinlashtiradi." },
    { en: 'In Spring, objects are singletons by default, so **I would rather let** Spring create them.', uz: "Spring'da obyektlar odatda singleton bo'ladi, shuning uchun ularni Spring yaratgani ma'qul." },
    { en: 'A Builder creates an object step by step. **I prefer** it **to** a constructor with seven parameters.', uz: "Builder obyektni qadamma-qadam yaratadi. Men uni yettita parametrli konstruktordan afzal ko'raman." },
    { en: 'With a Builder, each value has a name, so the code is easier to read.', uz: "Builder'da har bir qiymatning nomi bor, shuning uchun kodni o'qish osonroq." },
    { en: 'A Factory is a method or a class that chooses which object to create.', uz: "Factory qaysi obyektni yaratishni tanlaydigan metod yoki klass." },
    { en: '**I think** patterns are useful, but **I don\'t think** we need them everywhere. Simple code is better.', uz: "O'ylaymanki, patternlar foydali, lekin ular hamma joyda kerak emas. Sodda kod yaxshiroq." },
  ],
  vocab: [
    ['design pattern', 'dizayn shabloni (tayyor yechim)'],
    ['common', "ko'p uchraydigan"],
    ['step by step', 'qadamma-qadam'],
    ['by default', 'odatda, sozlamasdan ham'],
    ['opinion', 'fikr'],
    ['to depend on', "bog'liq bo'lish"],
    ['to prefer', "afzal ko'rish"],
  ],
  examples: [
    {
      title: 'Singleton',
      file: 'Main.java',
      code: `class Settings {
    private static final Settings INSTANCE = new Settings();
    private String language = "en";

    private Settings() {
    }

    static Settings getInstance() {
        return INSTANCE;
    }

    String getLanguage() {
        return language;
    }

    void setLanguage(String language) {
        this.language = language;
    }
}

public class Main {
    public static void main(String[] args) {
        Settings.getInstance().setLanguage("uz");
        System.out.println(Settings.getInstance().getLanguage());
        System.out.println(Settings.getInstance() == Settings.getInstance());
    }
}`,
      output: 'uz\ntrue',
      lines: [
        { en: 'The constructor is private, so other classes can\'t write `new Settings()`.', uz: "Konstruktor private, shuning uchun boshqa klasslar `new Settings()` yoza olmaydi." },
        { en: '**In my opinion**, this is the simplest safe way. Java creates the object only once, even with many threads.', uz: "Menimcha, bu eng sodda xavfsiz usul. Thread'lar ko'p bo'lsa ham, Java obyektni faqat bir marta yaratadi." },
      ],
    },
    {
      title: 'Builder',
      file: 'Main.java',
      code: `class Pizza {
    private final String size;
    private final boolean cheese;
    private final boolean olives;

    private Pizza(Builder builder) {
        this.size = builder.size;
        this.cheese = builder.cheese;
        this.olives = builder.olives;
    }

    @Override
    public String toString() {
        return size + ", cheese: " + cheese + ", olives: " + olives;
    }

    static class Builder {
        private final String size;
        private boolean cheese;
        private boolean olives;

        Builder(String size) {
            this.size = size;
        }

        Builder cheese() {
            this.cheese = true;
            return this;
        }

        Builder olives() {
            this.olives = true;
            return this;
        }

        Pizza build() {
            return new Pizza(this);
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Pizza pizza = new Pizza.Builder("large").cheese().build();
        System.out.println(pizza);
    }
}`,
      output: 'large, cheese: true, olives: false',
      lines: [
        { en: 'Each method returns `this`, so we can call the next one.', uz: "Har bir metod `this` qaytaradi, shuning uchun keyingisini chaqira olamiz." },
        { en: '**I\'d rather read** this than `new Pizza("large", true, false)`.', uz: "`new Pizza(\"large\", true, false)` dan ko'ra buni o'qiganim ma'qul." },
      ],
    },
    {
      title: 'Factory',
      file: 'Main.java',
      code: `interface Notification {
    void send(String text);
}

class EmailNotification implements Notification {
    @Override
    public void send(String text) {
        System.out.println("Email: " + text);
    }
}

class SmsNotification implements Notification {
    @Override
    public void send(String text) {
        System.out.println("SMS: " + text);
    }
}

class NotificationFactory {
    static Notification create(String type) {
        return switch (type) {
            case "email" -> new EmailNotification();
            case "sms" -> new SmsNotification();
            default -> throw new IllegalArgumentException("Unknown type: " + type);
        };
    }
}

public class Main {
    public static void main(String[] args) {
        NotificationFactory.create("sms").send("Hello");
        NotificationFactory.create("email").send("Hello");
    }
}`,
      output: 'SMS: Hello\nEmail: Hello',
      lines: [
        { en: 'The object **depends on** the type that we pass.', uz: "Obyekt biz uzatgan tipga bog'liq." },
        { en: '`Main` knows only the interface, not the concrete classes.', uz: "`Main` aniq klasslarni emas, faqat interfeysni biladi." },
      ],
    },
  ],
  exercises: [
    { id: 'd32-1', type: 'gap', prompt: 'Takrorlash (31-kun). a yoki an?', text: 'A Singleton is a class with ___ instance that we share.', answers: ['an'] },
    { id: 'd32-2', type: 'gap', prompt: "Bo'sh joyga mos predlogni yozing.", text: 'The answer depends ___ the project.', answers: ['on'] },
    { id: 'd32-3', type: 'gap', prompt: "Bo'sh joyga mos predlogni yozing.", text: '___ my opinion, simple code is better.', answers: ['In'] },
    { id: 'd32-4', type: 'gap', prompt: "Fe'lni to'g'ri shaklda yozing: use", text: 'I would rather ___ a builder here.', answers: ['use'], hint: "would rather dan keyin to yo'q." },
    { id: 'd32-5', type: 'gap', prompt: 'than yoki to?', text: 'I prefer short methods ___ long ones.', answers: ['to'], hint: 'prefer X to Y.' },
    { id: 'd32-6', type: 'order', prompt: 'Gap tuzing.', words: ['I', "don't", 'think', 'it', 'is', 'a', 'good', 'idea.'] },
    { id: 'd32-7', type: 'translate', prompt: "Inglizchaga tarjima qiling: «Bu vazifaga bog'liq.»", answers: ['It depends on the task', 'This depends on the task', 'That depends on the task'] },
    { id: 'd32-8', type: 'translate', prompt: 'Xatoni tuzatib, gapni qayta yozing: «I would rather to write a test.»', answers: ['I would rather write a test'] },
    { id: 'd32-9', type: 'code', exact: true, prompt: "Singleton: boshqa klasslar new ishlata olmasin. Bo'sh joyni to'ldiring.", code: 'class Config {\n    private static final Config INSTANCE = new Config();\n\n    ___ Config() {\n    }\n\n    static Config getInstance() {\n        return INSTANCE;\n    }\n}', answers: ['private'] },
    { id: 'd32-10', type: 'code', prompt: 'Dastur nimani chiqaradi?', code: 'class Counter {\n    private static final Counter INSTANCE = new Counter();\n    int value = 0;\n\n    private Counter() {}\n\n    static Counter getInstance() {\n        return INSTANCE;\n    }\n}\n\n// main ichida:\nCounter.getInstance().value++;\nCounter.getInstance().value++;\nSystem.out.println(Counter.getInstance().value);', answers: ['2'], hint: 'Obyekt har safar bitta.' },
  ],
  quiz: [
    { q: 'What does a Factory do?', options: ['It keeps one object for the program.', 'It chooses which object to create.', 'It deletes old objects.'], answer: 1, explain: "Yaratish mantiqi bitta joyda turadi." },
    { q: 'When is a Builder useful?', options: ['When a class has no fields', 'When a class has only one field', 'When a class has many optional fields'], answer: 2, explain: "Uzun konstruktorda qiymatlarni adashtirish oson, builder'da har birining nomi bor." },
    { q: 'Which is better? — It ___ the task.', options: ['depends on', 'is depend on', 'depends from'], answer: 0, explain: 'depend fe\'l: it depends on.' },
    { q: 'Why can a Singleton be a problem?', options: ["It doesn't compile.", 'It needs a database.', 'It is difficult to replace in tests.'], answer: 2, explain: "Hamma joy bitta umumiy obyektga bog'lanib qoladi, testda uni almashtirish qiyin." },
    { q: "I'd rather ___ simple code.", options: ['to write', 'write', 'writing'], answer: 1, explain: "would rather + fe'l." },
    { q: 'What does each builder method usually return?', options: ['The same builder (this)', 'null', 'A new class'], answer: 0, explain: "Shuning uchun metodlarni zanjir qilib chaqirsa bo'ladi." },
  ],
  speaking: {
    question: 'Which design patterns do you know, and which one do you prefer?',
    uz: "Qaysi design pattern'larni bilasiz va qaysi biri sizga ma'qul?",
    template: "I know Singleton, Builder and Factory. A Singleton is a class with only one object. A Builder creates an object step by step. A Factory chooses which object to create. The right pattern depends on the problem. In my opinion, a Builder is very useful when a class has many fields, because the code is easy to read. I'd rather not write a Singleton by hand, because it makes testing difficult. In Spring, objects are singletons by default.",
    tip: "Ro'yxatni tez ayting, keyin bittasini tanlab, fikr va sabab bilan to'xtaling: In my opinion, … because … .",
  },
}
