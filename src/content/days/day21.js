export default {
  day: 21,
  english: "have to, don't have to, be allowed to",
  java: 'static va final',
  goal: "Nima shart, nima shart emas va nimaga ruxsat borligini aniq ayta olasiz.",
  grammar: [
    {
      title: 'Qachon ishlatiladi',
      body: `| Shakl | Ma'nosi | Misol |
|---|---|---|
| **have to** | shart, majbur | We **have to** set a final field. |
| **don't have to** | shart emas | We **don't have to** create an object. |
| **be allowed to** | ruxsat bor | We **are allowed to** read it. |
| **mustn't / not allowed to** | mumkin emas | We **aren't allowed to** change it. |

**must** va **have to** ma'nosi yaqin. Qoida yoki holat majbur qilsa, ko'proq **have to** ishlatiladi.`,
    },
    {
      title: 'Tuzilishi',
      body: `**have to + fe'l**, he / she / it bilan **has to**

- *A constant **has to** have a value.*
- Inkor: *You **don't have to** use new. It **doesn't have to** be public.*
- Savol: ***Do** we **have to** create an object?*
- O'tgan zamon: *I **had to** change the code.* Inkori: *I **didn't have to** change it.*`,
    },
    {
      title: "Ko'p uchraydigan xato",
      body: `**mustn't** va **don't have to** bir xil emas:

- *You **mustn't** change it.* = o'zgartirish mumkin emas
- *You **don't have to** change it.* = o'zgartirish shart emas, xohlasangiz bo'ladi

❌ *It have to be final.* → ✅ *It **has to** be final.*

❌ *We haven't to create an object.* → ✅ *We **don't have to** create an object.*`,
    },
  ],
  reading: [
    { en: 'A normal field belongs to an object. A `static` field belongs to the class.', uz: "Oddiy maydon obyektga tegishli. `static` maydon klassga tegishli." },
    { en: 'All objects share one `static` field, so we **don\'t have to** keep many copies.', uz: "Hamma obyektlar bitta `static` maydonni birga ishlatadi, shuning uchun ko'p nusxa saqlashimiz shart emas." },
    { en: 'We **don\'t have to** create an object to call a `static` method.', uz: "`static` metodni chaqirish uchun obyekt yaratishimiz shart emas." },
    { en: 'That\'s why `main` is usually `static`: Java **doesn\'t have to** create an object first.', uz: "Shuning uchun `main` odatda `static`: Java avval obyekt yaratishi shart emas." },
    { en: 'The word `final` means that we can give a value only once.', uz: "`final` so'zi qiymatni faqat bir marta berish mumkinligini bildiradi." },
    { en: 'A `final` field **has to** get its value before the constructor ends.', uz: "`final` maydon konstruktor tugashidan oldin qiymat olishi shart." },
    { en: 'We **aren\'t allowed to** override a `final` method or extend a `final` class.', uz: "`final` metodni override qilishga yoki `final` klassdan meros olishga ruxsat yo'q." },
    { en: 'A constant is usually both `static` and `final`. Its name is written in capital letters.', uz: "Konstanta odatda ham `static`, ham `final` bo'ladi. Uning nomi katta harflar bilan yoziladi." },
  ],
  vocab: [
    ['to belong to', 'tegishli bo\'lish'],
    ['to share', 'birga ishlatish, bo\'lishish'],
    ['copy', 'nusxa'],
    ['once', 'bir marta'],
    ['constant', "konstanta (o'zgarmaydigan qiymat)"],
    ['capital letters', 'katta harflar'],
    ['to be allowed', 'ruxsat berilgan bo\'lish'],
  ],
  examples: [
    {
      title: 'static maydon va metod',
      file: 'Main.java',
      code: `class User {
    static int count = 0;
    String name;

    User(String name) {
        this.name = name;
        count++;
    }

    static void printCount() {
        System.out.println("Users: " + count);
    }
}

public class Main {
    public static void main(String[] args) {
        User.printCount();
        new User("Ali");
        new User("Guli");
        User.printCount();
    }
}`,
      output: 'Users: 0\nUsers: 2',
      lines: [
        { en: 'Both objects change the same `count`, because it belongs to the class.', uz: "Ikkala obyekt ham bitta `count` ni o'zgartiradi, chunki u klassga tegishli." },
        { en: 'We **didn\'t have to** create a user before calling `printCount`.', uz: "`printCount` ni chaqirishdan oldin user yaratishimiz shart bo'lmadi." },
      ],
    },
    {
      title: "final qiymat o'zgarmaydi",
      file: 'Main.java',
      code: `public class Main {
    static final int MAX_USERS = 100;

    public static void main(String[] args) {
        MAX_USERS = 200;
        System.out.println(MAX_USERS);
    }
}`,
      error: 'cannot assign a value to static final variable MAX_USERS',
      lines: [
        { en: 'We **aren\'t allowed to** give a new value to a `final` variable.', uz: "`final` o'zgaruvchiga yangi qiymat berishga ruxsat yo'q." },
        { en: 'We **don\'t have to** run the program to find this mistake. The compiler finds it.', uz: "Bu xatoni topish uchun dasturni ishga tushirishimiz shart emas. Uni kompilyator topadi." },
      ],
    },
    {
      title: "final ro'yxat",
      file: 'Main.java',
      code: `import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        final List<String> names = new ArrayList<>();
        names.add("Ali");
        names.add("Guli");
        System.out.println(names);
    }
}`,
      output: '[Ali, Guli]',
      lines: [
        { en: '`final` protects the reference, not the object. We **are allowed to** add elements.', uz: "`final` obyektni emas, havolani himoya qiladi. Element qo'shishga ruxsat bor." },
        { en: 'But we **aren\'t allowed to** put a new list in `names`.', uz: "Lekin `names` ga yangi ro'yxat berishga ruxsat yo'q." },
      ],
    },
  ],
  exercises: [
    { id: 'd21-1', type: 'gap', prompt: "Takrorlash (20-kun). Fe'lni to'g'ri shaklda yozing: use", text: 'If we ___ a lock, the code would be safe.', answers: ['used'] },
    { id: 'd21-2', type: 'gap', prompt: "have to ni to'g'ri shaklda yozing.", text: 'A constant ___ have a value.', answers: ['has to'], hint: 'A constant → it.' },
    { id: 'd21-3', type: 'gap', prompt: "«Shart emas» ma'nosida yozing (have to).", text: 'We ___ create an object to call a static method.', answers: ["don't have to"] },
    { id: 'd21-4', type: 'gap', prompt: "have to ni o'tgan zamonda yozing.", text: 'Yesterday I ___ change the code.', answers: ['had to'] },
    { id: 'd21-5', type: 'gap', prompt: "mustn't yoki don't have to?", text: 'You ___ share your password. It is dangerous.', answers: ["mustn't"], hint: 'Bu taqiq, «shart emas» degani emas.' },
    { id: 'd21-6', type: 'order', prompt: 'Savol tuzing.', words: ['Do', 'we', 'have', 'to', 'create', 'an', 'object?'] },
    { id: 'd21-7', type: 'translate', prompt: 'Inglizchaga tarjima qiling: «Men test yozishim shart emas.»', answers: ["I don't have to write a test", "I don't have to write tests", "I don't have to write the test", "I don't have to write the tests"] },
    { id: 'd21-8', type: 'translate', prompt: 'Xatoni tuzatib, gapni qayta yozing: «The field have to be final.»', answers: ['The field has to be final'] },
    { id: 'd21-9', type: 'code', exact: true, prompt: "Metodni obyekt yaratmasdan chaqirish kerak. Bo'sh joyni to'ldiring.", code: 'class Calc {\n    ___ int add(int a, int b) {\n        return a + b;\n    }\n}\n\n// Calc.add(2, 3)', answers: ['static', 'public static', 'static public'] },
    { id: 'd21-10', type: 'code', prompt: 'Dastur nimani chiqaradi?', code: 'class Box {\n    static int count = 0;\n\n    Box() {\n        count++;\n    }\n}\n\n// main ichida:\nnew Box();\nnew Box();\nnew Box();\nSystem.out.println(Box.count);', answers: ['3'], hint: "count hamma obyektlar uchun bitta." },
  ],
  quiz: [
    { q: 'What does a static field belong to?', options: ['The class', 'Each object', 'The main method'], answer: 0, explain: 'static maydon bitta va u klassga tegishli.' },
    { q: "You don't have to use new here. Bu gapning ma'nosi?", options: ['new ishlatish mumkin emas.', 'new ishlatish kerak edi.', 'new ishlatish shart emas.'], answer: 2, explain: "don't have to = shart emas. Taqiq uchun mustn't." },
    { q: 'final List<String> names = new ArrayList<>(); What are we allowed to do?', options: ['names = new ArrayList<>();', 'names.add("Ali");', 'names = null;'], answer: 1, explain: "final havolani o'zgartirmaydi, lekin ro'yxat ichini o'zgartirish mumkin." },
    { q: 'She ___ fix this bug today.', options: ['have to', 'has', 'has to'], answer: 2, explain: 'she → has to.' },
    { q: 'What happens if we extend a final class?', options: ["The code doesn't compile.", 'The program is slower.', 'Nothing happens.'], answer: 0, explain: 'final klassdan meros olib bo\'lmaydi. Masalan, String final klass.' },
    { q: 'Which line is a constant?', options: ['static int max = 10;', 'static final int MAX = 10;', 'int MAX = 10;'], answer: 1, explain: "Konstanta: static final, nomi katta harflar bilan." },
  ],
  speaking: {
    question: 'What is the difference between static and final?',
    uz: "static va final o'rtasida qanday farq bor?",
    template: "They are two different ideas. Static means that a field or a method belongs to the class, not to an object. So we don't have to create an object to use it. Final means that we can give a value only once. We aren't allowed to change it later. For example, a constant is usually both static and final. However, if a list is final, we are still allowed to add elements to it.",
    tip: "Avval ikkalasini bitta gapdan tushuntiring, keyin konstanta misolida birlashtiring. final ro'yxat haqidagi gap javobingizni kuchli qiladi.",
  },
}
