export default {
  day: 30,
  english: "should have + V3: shunday qilish kerak edi",
  java: "SOLID tamoyillari",
  goal: "Eski kodingizdagi xatoni tan olib, uni qanday yaxshilashni ayta olasiz.",
  grammar: [
    {
      title: 'Qachon ishlatiladi',
      body: `**should have + V3** o'tgan ish haqida: qilish kerak edi, lekin qilinmadi. O'zbekcha "… kerak edi".

| Shakl | Aslida nima bo'lgan |
|---|---|
| I **should have written** a test. | test yozmaganman |
| I **shouldn't have used** one big class. | ishlatganman, bu xato edi |

Interview'da *What would you do differently?* savoliga juda mos keladi.`,
    },
    {
      title: 'Tuzilishi',
      body: `**should + have + V3**, hamma shaxs bilan bir xil

- *We **should have split** this class.*
- Inkor: *We **shouldn't have changed** it.*
- Savol: *What **should** I **have done**?*

Solishtiring: *You **should write** a test.* (hozirgi maslahat) va *You **should have written** a test.* (endi kech)`,
    },
    {
      title: "Ko'p uchraydigan xato",
      body: `❌ *I should wrote a test.* → ✅ *I should **have written** a test.*

❌ *She should has checked it.* → ✅ *She should **have** checked it.* Doim have.

❌ *I should of checked it.* → ✅ *I should **have** checked it.* Talaffuzi o'xshash, lekin yozuvda have.`,
    },
  ],
  reading: [
    { en: 'Last year I wrote a class for orders. It saved orders, sent emails and printed reports.', uz: "O'tgan yili buyurtmalar uchun klass yozdim. U buyurtmani saqlar, email yuborar va hisobot chiqarar edi." },
    { en: 'I **should have split** it into three classes. One class should have only one job. This is the letter S: single responsibility.', uz: "Uni uchta klassga bo'lishim kerak edi. Bitta klassning bitta vazifasi bo'lishi kerak. Bu S harfi: yagona mas'uliyat." },
    { en: 'For each new payment type, I changed the old code. I **should have added** a new class. This is O: open for new code, closed for changes.', uz: "Har bir yangi to'lov turi uchun eski kodni o'zgartirdim. Yangi klass qo'shishim kerak edi. Bu O: yangi kodga ochiq, o'zgarishga yopiq." },
    { en: 'L means that a child class must work everywhere in place of its parent.', uz: "L bola klass hamma joyda ota klass o'rnida ishlay olishi shartligini bildiradi." },
    { en: 'One child threw an exception in a normal parent method. I **shouldn\'t have used** inheritance there.', uz: "Bitta bola klass otaning oddiy metodida exception tashlardi. U yerda meros olishni ishlatmasligim kerak edi." },
    { en: 'I is about small interfaces. We **shouldn\'t have made** one interface with twenty methods.', uz: "I kichik interfeyslar haqida. Yigirmata metodli bitta interfeys qilmasligimiz kerak edi." },
    { en: 'D means that a class should use an interface, not a concrete class.', uz: "D klass aniq klassni emas, interfeysni ishlatishi kerakligini bildiradi." },
    { en: 'I **should have passed** the email service in the constructor. Then the tests would be easier.', uz: "Email servisini konstruktorda uzatishim kerak edi. Shunda testlar osonroq bo'lardi." },
  ],
  vocab: [
    ['principle', 'tamoyil'],
    ['responsibility', "mas'uliyat, vazifa"],
    ['to split', "bo'lish, ajratish"],
    ['in place of', "… o'rnida"],
    ['concrete class', 'aniq (konkret) klass'],
    ['order', 'buyurtma'],
    ['report', 'hisobot'],
  ],
  examples: [
    {
      title: 'S va D: har klassga bitta ish',
      file: 'Main.java',
      code: `interface Sender {
    void send(String text);
}

class EmailSender implements Sender {
    @Override
    public void send(String text) {
        System.out.println("Email: " + text);
    }
}

class OrderService {
    private final Sender sender;

    OrderService(Sender sender) {
        this.sender = sender;
    }

    void create(String product) {
        System.out.println("Saved: " + product);
        sender.send("Your order is ready: " + product);
    }
}

public class Main {
    public static void main(String[] args) {
        OrderService service = new OrderService(new EmailSender());
        service.create("Laptop");
    }
}`,
      output: 'Saved: Laptop\nEmail: Your order is ready: Laptop',
      lines: [
        { en: 'In my first version, `OrderService` sent emails itself. I **should have used** a separate class.', uz: "Birinchi variantimda `OrderService` emailni o'zi yuborardi. Alohida klass ishlatishim kerak edi." },
        { en: 'Now it knows only the `Sender` interface, so we can pass another sender.', uz: "Endi u faqat `Sender` interfeysini biladi, shuning uchun boshqa sender uzata olamiz." },
      ],
    },
    {
      title: "O: eski kodni o'zgartirmaymiz",
      file: 'Main.java',
      code: `import java.util.List;

interface Discount {
    int apply(int price);
}

class StudentDiscount implements Discount {
    @Override
    public int apply(int price) {
        return price - price / 10;
    }
}

class HolidayDiscount implements Discount {
    @Override
    public int apply(int price) {
        return price - 20;
    }
}

public class Main {
    static int total(int price, List<Discount> discounts) {
        for (Discount discount : discounts) {
            price = discount.apply(price);
        }
        return price;
    }

    public static void main(String[] args) {
        System.out.println(total(200, List.of(new StudentDiscount(), new HolidayDiscount())));
    }
}`,
      output: '160',
      lines: [
        { en: 'For a new discount, we write a new class. The `total` method doesn\'t change.', uz: "Yangi chegirma uchun yangi klass yozamiz. `total` metodi o'zgarmaydi." },
        { en: 'We **shouldn\'t have written** a long `if` / `else` for every discount.', uz: "Har bir chegirma uchun uzun `if` / `else` yozmasligimiz kerak edi." },
      ],
    },
    {
      title: 'L: kutilmagan xato',
      file: 'Main.java',
      code: `class Bird {
    void fly() {
        System.out.println("Flying");
    }
}

class Penguin extends Bird {
    @Override
    void fly() {
        throw new UnsupportedOperationException("Penguins can't fly");
    }
}

public class Main {
    static void start(Bird bird) {
        bird.fly();
    }

    public static void main(String[] args) {
        start(new Bird());
        start(new Penguin());
    }
}`,
      output: 'Flying',
      crash: "Exception in thread \"main\" java.lang.UnsupportedOperationException: Penguins can't fly",
      lines: [
        { en: 'A `Penguin` doesn\'t work in place of a `Bird`. This breaks the letter L.', uz: "`Penguin` `Bird` o'rnida ishlamaydi. Bu L harfini buzadi." },
        { en: 'We **should have put** `fly` in a separate interface.', uz: "`fly` ni alohida interfeysga qo'yishimiz kerak edi." },
      ],
    },
  ],
  exercises: [
    { id: 'd30-1', type: 'gap', prompt: 'Takrorlash (29-kun). too yoki enough?', text: 'This class is ___ big. It has 2000 lines.', answers: ['too'] },
    { id: 'd30-2', type: 'gap', prompt: 'should have bilan yozing: write', text: 'The bug is in production. I ___ a test.', answers: ['should have written', "should've written"] },
    { id: 'd30-3', type: 'gap', prompt: 'should have bilan yozing: check', text: 'You ___ the log yesterday.', answers: ['should have checked', "should've checked"] },
    { id: 'd30-4', type: 'gap', prompt: 'should have bilan inkor qiling: change', text: 'We ___ the old class. Now the tests fail.', answers: ["shouldn't have changed", 'should not have changed'] },
    { id: 'd30-5', type: 'gap', prompt: "should yoki should have? Fe'lni yozing: write", text: 'You ___ a test tomorrow.', answers: ['should write'], hint: "tomorrow: bu o'tgan ish emas, maslahat." },
    { id: 'd30-6', type: 'order', prompt: 'Savol tuzing.', words: ['What', 'should', 'I', 'have', 'done?'] },
    { id: 'd30-7', type: 'translate', prompt: "Inglizchaga tarjima qiling: «Men interfeys ishlatishim kerak edi.»", answers: ['I should have used an interface', 'I should have used the interface'] },
    { id: 'd30-8', type: 'translate', prompt: 'Xatoni tuzatib, gapni qayta yozing: «She should has split the class.»', answers: ['She should have split the class'] },
    { id: 'd30-9', type: 'code', exact: true, prompt: "D tamoyili: servis aniq klassga emas, interfeysga bog'lansin. Tipni yozing.", code: 'interface Sender {\n    void send(String text);\n}\n\nclass EmailSender implements Sender {\n    public void send(String text) {}\n}\n\nclass OrderService {\n    private final ___ sender;\n\n    OrderService(Sender sender) {\n        this.sender = sender;\n    }\n}', answers: ['Sender'] },
    { id: 'd30-10', type: 'code', prompt: 'Dastur nimani chiqaradi?', code: 'interface Shape {\n    int area();\n}\n\nclass Square implements Shape {\n    public int area() {\n        return 9;\n    }\n}\n\nclass Rectangle implements Shape {\n    public int area() {\n        return 8;\n    }\n}\n\n// main ichida:\nint sum = 0;\nfor (Shape s : List.of(new Square(), new Rectangle())) {\n    sum += s.area();\n}\nSystem.out.println(sum);', answers: ['17'], hint: "Yangi shakl qo'shilsa ham, sikl o'zgarmaydi. Bu O tamoyili." },
  ],
  quiz: [
    { q: 'What does the letter S mean?', options: ['A class should be static.', 'A class should have one responsibility.', 'A class should be small and private.'], answer: 1, explain: "Single Responsibility: klassning o'zgarishiga bitta sabab bo'lsin." },
    { q: 'I should have tested it. Did I test it?', options: ['Yes', 'I am testing it now', 'No'], answer: 2, explain: "should have + V3: kerak edi, lekin qilinmadi." },
    { q: 'We need a new payment type. What is the open/closed way?', options: ['Add a new class', 'Add one more if to the old method', 'Copy the whole project'], answer: 0, explain: "Yangi kod qo'shiladi, ishlab turgan eski kod o'zgarmaydi." },
    { q: 'We ___ this method. Other teams used it.', options: ["shouldn't have deleted", "shouldn't deleted", "shouldn't has deleted"], answer: 0, explain: "shouldn't + have + V3." },
    { q: 'Which code follows the letter D?', options: ['The class creates its own MySqlDatabase.', 'All fields are public.', 'The class gets a Database interface in the constructor.'], answer: 2, explain: "Dependency Inversion: aniq klassga emas, interfeysga bog'lanamiz. Spring'dagi DI shunga yordam beradi." },
    { q: 'One interface has 20 methods, but each class needs only 2. Which letter is broken?', options: ['S', 'I', 'L'], answer: 1, explain: 'Interface Segregation: bitta kattasidan bir nechta kichik interfeys yaxshiroq.' },
  ],
  speaking: {
    question: 'Can you explain the SOLID principles?',
    uz: 'SOLID tamoyillarini tushuntira olasizmi?',
    template: "SOLID is five principles for good classes. S means that a class should have one responsibility. O means that we add new code without changing the old code. L means that a child class must work in place of its parent. I means that small interfaces are better than one big interface. D means that a class should use an interface, not a concrete class. For example, in my first project, one class did everything. I should have split it into small classes.",
    tip: "Har harfga bittadan qisqa gap ayting, keyin bitta misol keltiring. Misolni o'z loyihangizdan oling: «I should have …».",
  },
}
