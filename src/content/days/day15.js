export default {
  day: 15,
  english: "to + fe'l va -ing: to build, for building",
  java: "Dependency Injection: Spring'ga kirish",
  goal: "Biror narsa nima uchun kerakligini, nimani yoqtirishingizni va Spring asosiy g'oyasini ayta olasiz.",
  grammar: [
    {
      title: 'Maqsad: to + fe\'l',
      body: `**to + fe'l** "… uchun" degani: *We use Spring **to build** web applications.* (yaratish uchun)

Bu fe'llardan keyin ham **to**: **want, need, decide, plan, learn, try**.

- *I **want to learn** Spring. We **need to create** an object.*`,
    },
    {
      title: '-ing qachon',
      body: `| Qayerda | Misol |
|---|---|
| **enjoy, finish, avoid, stop** dan keyin | I **enjoy writing** code. |
| predlogdan keyin (**for, of, by, without, in**) | Spring is good **for building** web apps. |
| gap boshida, ega bo'lib | **Testing** is important. |

**like, love, start** dan keyin ikkalasi ham bo'ladi: *I like **to code** / I like **coding***.`,
    },
    {
      title: "Ko'p uchraydigan xato",
      body: `❌ *We use Spring for build applications.* → ✅ *… **to build** …* yoki *… **for building** …*

❌ *I enjoy to write code.* → ✅ *I enjoy **writing** code.*

❌ *I want learn Spring.* → ✅ *I want **to learn** Spring.*`,
    },
  ],
  reading: [
    { en: 'Companies use Spring **to build** backend applications. It is good **for creating** web services.', uz: "Kompaniyalar Spring'ni backend ilovalar yaratish uchun ishlatadi. U veb-servislar yaratish uchun yaxshi." },
    { en: '**To understand** Spring, we need **to learn** one idea: dependency injection.', uz: "Spring'ni tushunish uchun bitta g'oyani o'rganishimiz kerak: dependency injection." },
    { en: '`OrderService` needs a `Sender` **to send** messages. The `Sender` is its dependency.', uz: "`OrderService` ga xabar yuborish uchun `Sender` kerak. `Sender` uning bog'liqligi (dependency)." },
    { en: 'We want **to avoid creating** the `Sender` inside `OrderService`.', uz: "Biz `Sender` ni `OrderService` ichida yaratmaslikni xohlaymiz." },
    { en: 'So we give it from outside, in the constructor. This is dependency injection.', uz: "Shuning uchun uni tashqaridan, konstruktor orqali beramiz. Bu dependency injection." },
    { en: 'Now it is easy **to change** the sender **without changing** `OrderService`. **Testing** is easier too.', uz: "Endi `OrderService` ni o'zgartirmasdan senderni almashtirish oson. Testlash ham osonroq." },
    { en: 'In a Spring application, we don\'t need **to write** `new` for these objects. Spring creates them and connects them. They are called beans.', uz: "Spring ilovasida bu obyektlar uchun `new` yozishimiz kerak emas. Spring ularni yaratadi va bog'laydi. Ular bean deb ataladi." },
  ],
  vocab: [
    ['dependency', "bog'liqlik (klassga kerakli boshqa obyekt)"],
    ['to inject', 'kiritish, tashqaridan berish'],
    ['to avoid', "qochish, qilmaslikka harakat qilish"],
    ['to enjoy', 'zavqlanish, yoqtirish'],
    ['service', 'servis'],
    ['inside / outside', 'ichida / tashqarida'],
    ['bean', "bean (Spring boshqaradigan obyekt)"],
  ],
  examples: [
    {
      title: "Injection'siz",
      file: 'Main.java',
      code: `class EmailSender {
    void send(String text) {
        System.out.println("Email: " + text);
    }
}

class OrderService {
    private EmailSender sender = new EmailSender();

    void order() {
        sender.send("Your order is ready");
    }
}

public class Main {
    public static void main(String[] args) {
        new OrderService().order();
    }
}`,
      output: 'Email: Your order is ready',
      lines: [
        { en: '`OrderService` creates the sender. **To send** an SMS, we need **to change** this class.', uz: "`OrderService` senderni o'zi yaratadi. SMS yuborish uchun bu klassni o'zgartirishimiz kerak." },
      ],
    },
    {
      title: 'Konstruktor orqali injection',
      file: 'Main.java',
      code: `interface Sender {
    void send(String text);
}

class EmailSender implements Sender {
    public void send(String text) {
        System.out.println("Email: " + text);
    }
}

class SmsSender implements Sender {
    public void send(String text) {
        System.out.println("SMS: " + text);
    }
}

class OrderService {
    private final Sender sender;

    OrderService(Sender sender) {
        this.sender = sender;
    }

    void order() {
        sender.send("Your order is ready");
    }
}

public class Main {
    public static void main(String[] args) {
        new OrderService(new EmailSender()).order();
        new OrderService(new SmsSender()).order();
    }
}`,
      output: 'Email: Your order is ready\nSMS: Your order is ready',
      lines: [
        { en: 'We use the constructor **to give** the sender to `OrderService`.', uz: "`OrderService` ga senderni berish uchun konstruktorni ishlatamiz." },
        { en: 'We changed the sender **without changing** `OrderService`.', uz: "`OrderService` ni o'zgartirmasdan senderni almashtirdik." },
        { en: 'In Spring, we write `@Service` or `@Component` above these classes, and Spring does the work of `main`.', uz: "Spring'da bu klasslar ustiga `@Service` yoki `@Component` yozamiz, `main` dagi ishni esa Spring bajaradi." },
      ],
    },
  ],
  exercises: [
    { id: 'd15-1', type: 'gap', prompt: "Takrorlash (14-kun). Fe'lni to'g'ri shaklda yozing: use", text: 'If he ___ an interface, the code will be more flexible.', answers: ['uses'] },
    { id: 'd15-2', type: 'gap', prompt: "Fe'lni to'g'ri shaklda yozing: build", text: 'We use Spring ___ web applications.', answers: ['to build', 'for building'] },
    { id: 'd15-3', type: 'gap', prompt: "Fe'lni to'g'ri shaklda yozing: write", text: 'I enjoy ___ clean code.', answers: ['writing'] },
    { id: 'd15-4', type: 'gap', prompt: "Fe'lni to'g'ri shaklda yozing: learn", text: 'I want ___ Spring Boot.', answers: ['to learn'] },
    { id: 'd15-5', type: 'gap', prompt: "Fe'lni to'g'ri shaklda yozing: change", text: 'We fixed it without ___ the old code.', answers: ['changing'], hint: 'Predlogdan keyin -ing.' },
    { id: 'd15-6', type: 'order', prompt: 'Gap tuzing.', words: ['We', 'need', 'to', 'create', 'an', 'object.'] },
    { id: 'd15-7', type: 'translate', prompt: "Inglizchaga tarjima qiling: «Men Spring'ni o'rganishni xohlayman.»", answers: ['I want to learn Spring', 'I want to study Spring', 'I would like to learn Spring'] },
    { id: 'd15-8', type: 'translate', prompt: 'Xatoni tuzatib, gapni qayta yozing: «I use Git for save my code.»', answers: ['I use Git to save my code', 'I use Git for saving my code'] },
    { id: 'd15-9', type: 'code', exact: true, prompt: "Konstruktor parametrini maydonga yozing. Bo'sh joyni to'ldiring.", code: 'class Service {\n    private final String name;\n\n    Service(String name) {\n        ___.name = name;\n    }\n}', answers: ['this'] },
    { id: 'd15-10', type: 'code', prompt: 'Dastur nimani chiqaradi?', code: 'interface Engine {\n    String type();\n}\nclass Electric implements Engine {\n    public String type() { return "electric"; }\n}\nclass Car {\n    private final Engine engine;\n    Car(Engine engine) { this.engine = engine; }\n    String info() { return "Car: " + engine.type(); }\n}\n\n// main ichida:\nCar car = new Car(new Electric());\nSystem.out.println(car.info());', answers: ['Car: electric'] },
  ],
  quiz: [
    { q: 'We use tests ___ bugs.', options: ['for find', 'to find', 'to finding'], answer: 1, explain: "Maqsad → to + oddiy fe'l." },
    { q: 'I finished ___ the report.', options: ['to write', 'write', 'writing'], answer: 2, explain: 'finish + -ing.' },
    { q: 'What is a dependency?', options: ['An object that a class needs to do its work', 'A bug in the code', 'A type of loop'], answer: 0, explain: "Dependency: klassga ishlashi uchun kerak bo'lgan obyekt." },
    { q: 'In dependency injection, where does the object come from?', options: ['The class creates it with new.', 'It comes from outside, often in the constructor.', 'It comes from the .class file.'], answer: 1, explain: "Obyekt tashqaridan, ko'pincha konstruktor orqali beriladi." },
    { q: 'What is a Spring bean?', options: ['A text file', 'A database', 'An object that Spring creates and manages'], answer: 2, explain: "Bean: Spring yaratadigan va boshqaradigan obyekt." },
    { q: 'She is good at ___ problems.', options: ['solving', 'solve', 'to solve'], answer: 0, explain: 'at predlogidan keyin -ing.' },
  ],
  speaking: {
    question: 'What is dependency injection, and why do we use it?',
    uz: 'Dependency injection nima va uni nega ishlatamiz?',
    template: 'A dependency is an object that a class needs to do its work. In dependency injection, the class does not create this object. It gets the object from outside, usually in the constructor. We use it to make code more flexible. It is easy to change one class without changing another, and testing is easier too. In Spring, the framework creates these objects and connects them.',
    tip: "Uchta qadam: dependency nima → injection nima → nega kerak. Shu savol bilan 15 kunlik grammatikaning ko'p qismini takrorlaysiz.",
  },
}
