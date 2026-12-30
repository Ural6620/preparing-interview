export default {
  day: 8,
  english: 'Kelasi zamon: will / going to',
  java: 'Klass, obyekt va konstruktor',
  goal: "Rejangizni va kod ishga tushganda nima bo'lishini inglizcha ayta olasiz.",
  grammar: [
    {
      title: 'Qachon ishlatiladi',
      body: `| Shakl | Qachon | Misol |
|---|---|---|
| **be going to** | oldindan bor reja | I **am going to learn** Spring. |
| **will** | bashorat, va'da, hozir qilingan qaror | This code **will print** 5. I **will help** you. |

Dastur natijasini oldindan aytganda ko'pincha **will** ishlatiladi.`,
    },
    {
      title: 'Tuzilishi',
      body: `- **will + fe'l**: *It **will create** an object.* Qisqasi: *it'll*.
- Inkor: *It **will not (won't) work**.*
- Savol: *What **will** this code **print**?*
- **am / is / are + going to + fe'l**: *We **are going to create** a class.*
- Savol: *What **are** you **going to do**?*`,
    },
    {
      title: "Ko'p uchraydigan xato",
      body: `❌ *It will prints 5.* → ✅ *It will **print** 5.*

❌ *I going to learn Spring.* → ✅ *I **am** going to learn Spring.*`,
    },
  ],
  reading: [
    { en: 'We **are going to create** a class. Its name is `User`.', uz: 'Biz klass yaratmoqchimiz. Uning nomi `User`.' },
    { en: 'A class is a plan. An object is a real thing from this plan.', uz: 'Klass bu chizma. Obyekt shu chizma asosidagi haqiqiy narsa.' },
    { en: 'Each user **will have** a name and an age. These are fields.', uz: "Har bir foydalanuvchining ismi va yoshi bo'ladi. Bular maydonlar (fields)." },
    { en: 'We **are going to write** `new User("Ali", 25)`.', uz: 'Biz `new User("Ali", 25)` deb yozmoqchimiz.' },
    { en: 'The word `new` **will create** an object. Then the constructor **will set** the fields.', uz: "`new` so'zi obyekt yaratadi. Keyin konstruktor maydonlarga qiymat beradi." },
    { en: 'We can create a second user. It **will have** a different name.', uz: "Ikkinchi foydalanuvchini yaratishimiz mumkin. Uning ismi boshqa bo'ladi." },
    { en: 'If we change the first user, the second user **won\'t change**.', uz: "Agar birinchi foydalanuvchini o'zgartirsak, ikkinchisi o'zgarmaydi." },
  ],
  vocab: [
    ['class', 'klass'],
    ['object', 'obyekt'],
    ['field', 'maydon (klass ichidagi o\'zgaruvchi)'],
    ['constructor', 'konstruktor'],
    ['to set', 'qiymat berish'],
    ['plan', 'reja, chizma'],
    ['next year', 'keyingi yil'],
  ],
  examples: [
    {
      title: 'Klass va obyekt',
      file: 'Main.java',
      code: `class User {
    String name;
    int age;

    User(String name, int age) {
        this.name = name;
        this.age = age;
    }
}

public class Main {
    public static void main(String[] args) {
        User user = new User("Ali", 25);
        System.out.println(user.name + " is " + user.age);
    }
}`,
      output: 'Ali is 25',
      lines: [
        { en: '`User(String name, int age)` is the constructor. It has the same name as the class.', uz: '`User(String name, int age)` konstruktor. Uning nomi klass nomi bilan bir xil.' },
        { en: '`this.name` is the field of the object. `name` is the parameter.', uz: '`this.name` obyekt maydoni. `name` esa parametr.' },
        { en: '`new` **will call** the constructor.', uz: '`new` konstruktorni chaqiradi.' },
      ],
    },
    {
      title: 'Ikki obyekt va metod',
      file: 'Main.java',
      code: `class Counter {
    int value = 0;

    void add() {
        value++;
    }
}

public class Main {
    public static void main(String[] args) {
        Counter a = new Counter();
        Counter b = new Counter();
        a.add();
        a.add();
        b.add();
        System.out.println(a.value + " and " + b.value);
    }
}`,
      output: '2 and 1',
      lines: [
        { en: 'Each object **will have** its own `value`.', uz: "Har bir obyektning o'z `value` maydoni bo'ladi." },
        { en: '`a.add()` **won\'t change** `b`.', uz: "`a.add()` `b` ni o'zgartirmaydi." },
      ],
    },
  ],
  exercises: [
    { id: 'd8-1', type: 'gap', prompt: "Takrorlash (7-kun). is yoki are?", text: 'There ___ two fields in this class.', answers: ['are'] },
    { id: 'd8-2', type: 'gap', prompt: "will bilan yozing: print", text: 'This code ___ the name.', answers: ['will print', "'ll print"] },
    { id: 'd8-3', type: 'gap', prompt: "going to bilan yozing: learn", text: 'I ___ Spring next month.', answers: ['am going to learn', "'m going to learn"] },
    { id: 'd8-4', type: 'gap', prompt: "will bilan inkor qiling: work", text: 'This code ___ without the word new.', answers: ["won't work", 'will not work'] },
    { id: 'd8-5', type: 'order', prompt: 'Savol tuzing.', words: ['What', 'will', 'this', 'code', 'print?'] },
    { id: 'd8-6', type: 'order', prompt: 'Gap tuzing.', words: ['We', 'are', 'going', 'to', 'create', 'a', 'class.'] },
    { id: 'd8-7', type: 'translate', prompt: "Inglizchaga tarjima qiling: «Men Spring o'rganmoqchiman.» (reja)", answers: ['I am going to learn Spring', 'I am going to study Spring'], hint: 'Reja → going to.' },
    { id: 'd8-8', type: 'translate', prompt: 'Xatoni tuzatib, gapni qayta yozing: «It will creates an object.»', answers: ['It will create an object'] },
    { id: 'd8-9', type: 'code', exact: true, prompt: "Obyekt yarating. Bo'sh joyni to'ldiring.", code: 'class User {\n    String name = "Ali";\n}\n\n// main ichida:\nUser user = ___ User();\nSystem.out.println(user.name);', answers: ['new'] },
    { id: 'd8-10', type: 'code', prompt: 'Dastur nimani chiqaradi?', code: 'class Box {\n    int size;\n    Box(int size) {\n        this.size = size;\n    }\n}\n\n// main ichida:\nBox a = new Box(3);\nBox b = new Box(8);\nSystem.out.println(a.size);', answers: ['3'] },
  ],
  quiz: [
    { q: 'I have a plan. I ___ a new project.', options: ['am going to start', 'going to start', 'will starts'], answer: 0, explain: 'Reja → am going to + fe\'l.' },
    { q: 'What will "new" do?', options: ['It will delete a class.', 'It will create an object.', 'It will print text.'], answer: 1, explain: 'new yangi obyekt yaratadi.' },
    { q: '"will not" qisqartmasi qaysi?', options: ["willn't", "wan't", "won't"], answer: 2, explain: "will not = won't." },
    { q: 'What is the name of a constructor?', options: ['It is always main.', 'It is the same as the class name.', 'It is always new.'], answer: 1, explain: 'Konstruktor nomi klass nomi bilan bir xil.' },
    { q: 'What is a field?', options: ['A variable in a class', 'A loop', 'A file with bytecode'], answer: 0, explain: "Field: klass ichidagi o'zgaruvchi." },
    { q: "Qaysi gap to'g'ri?", options: ['The code will works.', 'The code will work.', 'The code will to work.'], answer: 1, explain: "will + oddiy fe'l." },
  ],
  speaking: {
    question: 'What are your plans for the next year?',
    uz: 'Keyingi yil uchun rejalaringiz qanday?',
    template: 'Next year I am going to become a better Java developer. First, I am going to learn ___. Then I am going to build ___. I am also going to practice English every day. I think it will help me in my job. In one year, I will ___.',
    tip: 'Reja uchun going to, ishonch va bashorat uchun will. «Going to» ni bo\'lmasdan, bitta so\'zdek ayting.',
  },
}
