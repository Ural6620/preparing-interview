export default {
  day: 28,
  english: "Usul va maqsad: by + -ing, so that, in order to",
  java: 'Comparable va Comparator',
  goal: "Biror ishni qanday va nima maqsadda qilganingizni aytib bera olasiz.",
  grammar: [
    {
      title: 'Qachon ishlatiladi',
      body: `| Shakl | Savol | Misol |
|---|---|---|
| **by + -ing** | Qanday qilib? | We fixed it **by adding** a comparator. |
| **in order to + fe'l** | Nima uchun? | **In order to sort** users, we compare their ages. |
| **so that + gap** | Nima uchun? | We wrote a test **so that** we can find bugs. |

15-kundagi **to + fe'l** ham maqsadni bildiradi. **in order to** shuning rasmiyroq shakli.`,
    },
    {
      title: 'Tuzilishi',
      body: `- **by + -ing**: *You can solve it **by using** a list.* Savol: ***How** did you solve it?*
- **so that + kim + can / will + fe'l**: *I sort the list **so that users can** find a name fast.*
- **in order not to + fe'l**: *We use a comparator **in order not to change** the class.*`,
    },
    {
      title: "Ko'p uchraydigan xato",
      body: `❌ *We sort it by use a comparator.* → ✅ *We sort it by **using** a comparator.*

❌ *I wrote it for to sort users.* → ✅ *I wrote it **to** sort users.*

❌ *I sort it so that find a name.* → ✅ *I sort it **so that I can** find a name.* so that dan keyin to'liq gap keladi.`,
    },
  ],
  reading: [
    { en: 'Java can sort numbers and strings, because it knows their order.', uz: "Java son va matnlarni saralay oladi, chunki ularning tartibini biladi." },
    { en: '**In order to sort** our own objects, Java needs a rule.', uz: "O'zimizning obyektlarimizni saralash uchun Java'ga qoida kerak." },
    { en: 'We can give this rule **by implementing** `Comparable` in the class.', uz: "Bu qoidani klassda `Comparable` ni implement qilib berishimiz mumkin." },
    { en: 'It has one method, `compareTo`. It returns a negative number, zero or a positive number.', uz: "Unda bitta metod bor: `compareTo`. U manfiy son, nol yoki musbat son qaytaradi." },
    { en: 'A negative number means that this object comes before the other one.', uz: "Manfiy son bu obyekt boshqasidan oldin turishini bildiradi." },
    { en: '`Comparable` gives only one natural order. We can add other orders **by writing** a `Comparator`.', uz: "`Comparable` faqat bitta tabiiy tartib beradi. `Comparator` yozib, boshqa tartiblar qo'shishimiz mumkin." },
    { en: 'A `Comparator` is outside the class, **so that** we can sort objects without changing their code.', uz: "`Comparator` klassdan tashqarida turadi, shunda obyektlarni kodini o'zgartirmasdan saralay olamiz." },
    { en: 'We can create one **by calling** `Comparator.comparing`. If two values are equal, `thenComparing` checks another field.', uz: "Uni `Comparator.comparing` ni chaqirib yaratamiz. Ikki qiymat teng bo'lsa, `thenComparing` boshqa maydonni tekshiradi." },
  ],
  vocab: [
    ['to sort', 'saralash'],
    ['order', 'tartib'],
    ['natural order', 'tabiiy (asosiy) tartib'],
    ['negative', 'manfiy'],
    ['positive', 'musbat'],
    ['to implement', 'implement qilish (interfeysni bajarish)'],
    ['in order to', 'uchun (maqsad)'],
  ],
  examples: [
    {
      title: 'Comparable: bitta asosiy tartib',
      file: 'Main.java',
      code: `import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

class User implements Comparable<User> {
    String name;
    int age;

    User(String name, int age) {
        this.name = name;
        this.age = age;
    }

    @Override
    public int compareTo(User other) {
        return Integer.compare(age, other.age);
    }
}

public class Main {
    public static void main(String[] args) {
        List<User> users = new ArrayList<>();
        users.add(new User("Ali", 30));
        users.add(new User("Guli", 22));
        users.add(new User("Vali", 27));

        Collections.sort(users);
        for (User user : users) {
            System.out.println(user.name + " " + user.age);
        }
    }
}`,
      output: 'Guli 22\nVali 27\nAli 30',
      lines: [
        { en: 'Java sorts the list **by calling** `compareTo` many times.', uz: "Java `compareTo` ni ko'p marta chaqirib ro'yxatni saralaydi." },
        { en: 'We use `Integer.compare` **in order not to write** three conditions.', uz: "Uchta shart yozmaslik uchun `Integer.compare` ishlatamiz." },
      ],
    },
    {
      title: 'Comparator: istalgan tartib',
      file: 'Main.java',
      code: `import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

class User {
    private final String name;
    private final int age;

    User(String name, int age) {
        this.name = name;
        this.age = age;
    }

    String getName() {
        return name;
    }

    int getAge() {
        return age;
    }
}

public class Main {
    static void print(List<User> users) {
        for (User user : users) {
            System.out.print(user.getName() + " ");
        }
        System.out.println();
    }

    public static void main(String[] args) {
        List<User> users = new ArrayList<>();
        users.add(new User("Vali", 30));
        users.add(new User("Guli", 22));
        users.add(new User("Ali", 30));

        users.sort(Comparator.comparing(User::getName));
        print(users);

        users.sort(Comparator.comparing(User::getAge).thenComparing(User::getName));
        print(users);

        users.sort(Comparator.comparing(User::getAge).reversed());
        print(users);
    }
}`,
      output: 'Ali Guli Vali\nGuli Ali Vali\nAli Vali Guli',
      lines: [
        { en: '`User::getName` is a short way to write `user -> user.getName()`.', uz: "`User::getName` bu `user -> user.getName()` ning qisqa yozilishi." },
        { en: 'Ali and Vali are both 30, so `thenComparing` compares their names.', uz: "Ali va Vali ikkalasi ham 30 yoshda, shuning uchun `thenComparing` ismlarini solishtiradi." },
        { en: 'We changed the order **by adding** `reversed`.', uz: "`reversed` qo'shib tartibni teskari qildik." },
      ],
    },
  ],
  exercises: [
    { id: 'd28-1', type: 'gap', prompt: 'Takrorlash (27-kun). another yoki the other?', text: 'There are two interfaces. One is Comparable, ___ is Comparator.', answers: ['the other'] },
    { id: 'd28-2', type: 'gap', prompt: "Fe'lni to'g'ri shaklda yozing: use", text: 'We can sort users by ___ a comparator.', answers: ['using'] },
    { id: 'd28-3', type: 'gap', prompt: "Fe'lni to'g'ri shaklda yozing: add", text: 'I fixed the bug by ___ one line.', answers: ['adding'] },
    { id: 'd28-4', type: 'gap', prompt: "in order to yoki so that?", text: 'We write tests ___ we can find bugs early.', answers: ['so that'], hint: "Keyin to'liq gap bor." },
    { id: 'd28-5', type: 'gap', prompt: 'in order to yoki so that?', text: '___ sort objects, Java needs a rule.', answers: ['In order to'], hint: "Keyin faqat fe'l bor." },
    { id: 'd28-6', type: 'order', prompt: 'Savol tuzing.', words: ['How', 'did', 'you', 'solve', 'this', 'problem?'] },
    { id: 'd28-7', type: 'translate', prompt: 'Inglizchaga tarjima qiling (by bilan): «Men muammoni test yozib topdim.»', answers: ['I found the problem by writing a test', 'I found the problem by writing tests', 'I found the problem by writing the test', 'I found a problem by writing a test'] },
    { id: 'd28-8', type: 'translate', prompt: 'Xatoni tuzatib, gapni qayta yozing: «You can learn by write code.»', answers: ['You can learn by writing code'] },
    { id: 'd28-9', type: 'code', exact: true, prompt: "Klass o'z tartibini o'zi aytsin. Metod nomini yozing.", code: 'class Task implements Comparable<Task> {\n    int priority;\n\n    @Override\n    public int ___(Task other) {\n        return Integer.compare(priority, other.priority);\n    }\n}', answers: ['compareTo'] },
    { id: 'd28-10', type: 'code', prompt: 'Dastur nimani chiqaradi?', code: 'List<String> words = new ArrayList<>(List.of("java", "c", "sql"));\nwords.sort(Comparator.comparing(String::length));\nSystem.out.println(words.get(0) + " " + words.get(2));', answers: ['c java'], hint: "So'zlar uzunligi bo'yicha saralanadi." },
  ],
  quiz: [
    { q: 'Where do we write compareTo?', options: ['In the main method', 'In a separate comparator', 'In the class of the objects'], answer: 2, explain: 'Comparable klassning o\'zida, Comparator esa tashqarida.' },
    { q: 'compareTo returns a negative number. What does it mean?', options: ['This object comes before the other one.', 'There is an error.', 'The objects are equal.'], answer: 0, explain: 'Manfiy: oldin, nol: teng, musbat: keyin.' },
    { q: 'We made it faster by ___ a map.', options: ['use', 'using', 'to use'], answer: 1, explain: 'by + -ing.' },
    { q: 'We need three different orders for one class. What is better?', options: ['Three Comparators', 'Three compareTo methods', 'Three copies of the class'], answer: 0, explain: "Comparable bitta tartib beradi, Comparator esa istalgancha bo'lishi mumkin." },
    { q: 'I use clear names ___ others can read my code.', options: ['in order to', 'by', 'so that'], answer: 2, explain: "Keyin to'liq gap kelgan → so that." },
    { q: 'What does thenComparing do?', options: ['It sorts the list again from the start.', 'It checks another field if the first values are equal.', 'It removes equal elements.'], answer: 1, explain: "Masalan, yoshi teng bo'lsa, ismi solishtiriladi." },
  ],
  speaking: {
    question: 'What is the difference between Comparable and Comparator?',
    uz: "Comparable va Comparator o'rtasida qanday farq bor?",
    template: 'We use both of them to sort objects. A class can have one natural order by implementing Comparable. It has the compareTo method, and this method is inside the class. A Comparator is outside the class, so that we can have many different orders without changing the class. For example, I can sort users by age and then by name. Usually I create a comparator by calling Comparator.comparing.',
    tip: "Farqni ikki so'z bilan eslab qoling: inside, one order (Comparable) va outside, many orders (Comparator).",
  },
}
