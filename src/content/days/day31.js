export default {
  day: 31,
  english: 'Artikllar: a / an, the, artiklsiz',
  java: 'enum va record',
  goal: "Atamani birinchi marta aytganda va keyin takrorlaganda artiklni to'g'ri ishlata olasiz.",
  grammar: [
    {
      title: 'Qachon ishlatiladi',
      body: `| Artikl | Qachon | Misol |
|---|---|---|
| **a / an** | birinchi marta, «bitta, qandaydir» | I created **a** record. |
| **the** | qaysi biri ekani ma'lum | **The** record has two fields. |
| artiklsiz | umuman, ko'plik yoki sanalmaydigan ot | **Records** are immutable. We save **memory**. |

O'zbekchada artikl yo'q, shuning uchun bu ko'p unutiladi.`,
    },
    {
      title: 'Tuzilishi',
      body: `- **a** undosh tovushdan, **an** unli tovushdan oldin: *a record, **an** enum, **an** object*. Harfga emas, tovushga qarang: *a **u**ser* (yu-), ***an** **h**our* (h o'qilmaydi).
- Faqat bittasi bor bo'lsa **the**: ***the** compiler, **the** first element, **the** best way, **the** same type*.
- Til va kompaniya nomlari artiklsiz: *I use **Java** at **Google**.*
- Kasb bilan **a / an**: *I am **a** developer.*`,
    },
    {
      title: "Ko'p uchraydigan xato",
      body: `❌ *I am developer.* → ✅ *I am **a** developer.*

❌ *I created class. Class has two fields.* → ✅ *I created **a** class. **The** class has two fields.*

❌ *The Java is popular.* → ✅ ***Java** is popular.*`,
    },
  ],
  reading: [
    { en: '**An** enum is **a** type with **a** fixed list of values.', uz: "Enum bu qiymatlari ro'yxati aniq belgilangan tip." },
    { en: 'For example, **an** order can be new, paid or sent. We write **an** enum for **the** status of **the** order.', uz: "Masalan, buyurtma yangi, to'langan yoki yuborilgan bo'lishi mumkin. Buyurtma holati uchun enum yozamiz." },
    { en: 'With **a** `String`, we can write **a** wrong status. With **an** enum, **the** compiler finds **the** mistake.', uz: "`String` bilan noto'g'ri holat yozib yuborish mumkin. Enum bilan esa xatoni kompilyator topadi." },
    { en: '**An** enum can have fields, methods and **a** constructor. We can compare enums with `==`.', uz: "Enum'da maydonlar, metodlar va konstruktor bo'lishi mumkin. Enumlarni `==` bilan solishtirsa bo'ladi." },
    { en: '**A** record is **a** short way to write **a** class for data.', uz: "Record bu ma'lumot uchun klass yozishning qisqa yo'li." },
    { en: 'Java creates **the** constructor, `equals`, `hashCode` and `toString` for us.', uz: "Java konstruktor, `equals`, `hashCode` va `toString` ni biz uchun yaratadi." },
    { en: '**The** fields of **a** record are final, so we can\'t change them later.', uz: "Record maydonlari final, shuning uchun ularni keyin o'zgartira olmaymiz." },
    { en: '**A** record can\'t extend **a** class, but it can implement **an** interface.', uz: "Record klassdan meros ololmaydi, lekin interfeysni implement qila oladi." },
  ],
  vocab: [
    ['enum', "enum (qiymatlari sanab o'tilgan tip)"],
    ['record', "record (ma'lumot uchun qisqa klass)"],
    ['status', 'holat'],
    ['value', 'qiymat'],
    ['fixed list', "aniq, o'zgarmaydigan ro'yxat"],
    ['data', "ma'lumot"],
    ['later', 'keyinroq'],
  ],
  examples: [
    {
      title: 'enum va switch',
      file: 'Main.java',
      code: `enum Status {
    NEW, PAID, SENT
}

public class Main {
    static String describe(Status status) {
        return switch (status) {
            case NEW -> "Waiting for payment";
            case PAID -> "Ready to send";
            case SENT -> "On the way";
        };
    }

    public static void main(String[] args) {
        Status status = Status.PAID;
        System.out.println(status);
        System.out.println(describe(status));
        System.out.println(Status.values().length);
    }
}`,
      output: 'PAID\nReady to send\n3',
      lines: [
        { en: '**The** `switch` has **a** case for each value, so we don\'t need `default`.', uz: "`switch` da har bir qiymat uchun case bor, shuning uchun `default` kerak emas." },
        { en: 'If we add **a** new status, **the** compiler shows **an** error here.', uz: "Yangi holat qo'shsak, kompilyator shu yerda xato ko'rsatadi." },
      ],
    },
    {
      title: 'enum ichida maydon',
      file: 'Main.java',
      code: `enum Size {
    SMALL(10), LARGE(20);

    private final int price;

    Size(int price) {
        this.price = price;
    }

    int getPrice() {
        return price;
    }
}

public class Main {
    public static void main(String[] args) {
        for (Size size : Size.values()) {
            System.out.println(size + ": " + size.getPrice());
        }
    }
}`,
      output: 'SMALL: 10\nLARGE: 20',
      lines: [
        { en: 'Each value of **the** enum has **a** price.', uz: "Enum'ning har bir qiymatida narx bor." },
      ],
    },
    {
      title: 'record',
      file: 'Main.java',
      code: `record User(String name, int age) {
    User {
        if (age < 0) {
            throw new IllegalArgumentException("Wrong age");
        }
    }
}

public class Main {
    public static void main(String[] args) {
        User first = new User("Ali", 25);
        User second = new User("Ali", 25);
        System.out.println(first);
        System.out.println(first.name());
        System.out.println(first.equals(second));
    }
}`,
      output: 'User[name=Ali, age=25]\nAli\ntrue',
      lines: [
        { en: 'We read **a** field with `name()`, not `getName()`.', uz: "Maydonni `getName()` bilan emas, `name()` bilan o'qiymiz." },
        { en: '**The** short constructor checks **the** age before saving it.', uz: "Qisqa konstruktor yoshni saqlashdan oldin tekshiradi." },
      ],
    },
  ],
  exercises: [
    { id: 'd31-1', type: 'gap', prompt: 'Takrorlash (30-kun). should have bilan yozing: use', text: 'My old code had wrong strings. I ___ an enum.', answers: ['should have used', "should've used"] },
    { id: 'd31-2', type: 'gap', prompt: 'a yoki an?', text: 'We need ___ enum for the status.', answers: ['an'] },
    { id: 'd31-3', type: 'gap', prompt: 'a yoki the?', text: 'I wrote a record. ___ record has two fields.', answers: ['The'], hint: "Qaysi record ekani endi ma'lum." },
    { id: 'd31-4', type: 'gap', prompt: 'a yoki an? (tovushga qarang)', text: 'Each order has ___ user.', answers: ['a'], hint: 'user «yu-» deb boshlanadi.' },
    { id: 'd31-5', type: 'gap', prompt: 'a yoki the?', text: 'This is ___ first element of the list.', answers: ['the'] },
    { id: 'd31-6', type: 'order', prompt: 'Gap tuzing.', words: ['A', 'record', 'is', 'an', 'immutable', 'class.'] },
    { id: 'd31-7', type: 'translate', prompt: 'Inglizchaga tarjima qiling: «Men dasturchiman.»', answers: ['I am a developer', 'I am a programmer', 'I am a software developer'] },
    { id: 'd31-8', type: 'translate', prompt: 'Xatoni tuzatib, gapni qayta yozing: «The Java is popular language.»', answers: ['Java is a popular language'], hint: 'Ikkita xato bor.' },
    { id: 'd31-9', type: 'code', exact: true, prompt: "Ikki maydonli, o'zgarmas ma'lumot klassini bitta qatorda yozing. Bo'sh joyni to'ldiring.", code: '___ Point(int x, int y) {}', answers: ['record'] },
    { id: 'd31-10', type: 'code', prompt: 'Dastur nimani chiqaradi?', code: 'record Point(int x, int y) {}\n\n// main ichida:\nPoint p = new Point(3, 4);\nSystem.out.println(p.x() + p.y());', answers: ['7'] },
  ],
  quiz: [
    { q: 'When do we use an enum?', options: ['When we have a fixed list of values', 'When we need a very long text', 'When a list grows every day'], answer: 0, explain: "Masalan: hafta kunlari, buyurtma holatlari." },
    { q: 'What does Java not create for a record?', options: ['equals and hashCode', 'toString', 'Setters'], answer: 2, explain: "Record maydonlari final, shuning uchun setter bo'lmaydi." },
    { q: "Qaysi gap to'g'ri?", options: ['It took a hour.', 'It took an hour.', 'It took hour.'], answer: 1, explain: "hour'da h o'qilmaydi, unli tovush → an." },
    { q: 'How do we read the name of a record User(String name)?', options: ['user.name()', 'user.getName()', 'user.readName()'], answer: 0, explain: "Record'da get so'zi yo'q." },
    { q: '___ are immutable. (umuman recordlar haqida)', options: ['A records', 'Records', 'The record'], answer: 1, explain: "Umumiy ma'noda ko'plik → artiklsiz." },
    { q: 'Can a record extend a class?', options: ['Yes, any class.', 'Only an abstract class.', "No, it can't."], answer: 2, explain: "Record klassdan meros olmaydi, lekin interfeyslarni implement qila oladi." },
  ],
  speaking: {
    question: 'What is a record in Java, and when do you use it?',
    uz: "Java'da record nima va uni qachon ishlatasiz?",
    template: "A record is a short way to write an immutable class for data. We write only the fields, and Java creates the constructor, equals, hashCode and toString. The fields are final, so a record is safe to share. I use a record when I need to pass data, for example, in a response from a server. I don't use it when an object has to change. If I have a fixed list of values, I use an enum.",
    tip: "Har bir ot oldidan artiklni tekshirib gapiring: birinchi marta a, keyin the. Yozuvingizni eshitib, tushib qolganlarini sanang.",
  },
}
