export default {
  day: 36,
  english: "Phrasal verbs: set up, look for, find out, turn off",
  java: 'Spring Boot: birinchi ilova va bean',
  goal: "Ish suhbatida ko'p uchraydigan phrasal verb'lar bilan Spring Boot nima qilishini aytib bera olasiz.",
  grammar: [
    {
      title: 'Qachon ishlatiladi',
      body: `**Phrasal verb** = fe'l + kichik so'z. Birga kelganda ma'nosi o'zgaradi. Dasturchilar og'zaki nutqda juda ko'p ishlatadi:

| Shakl | Ma'nosi | Misol |
|---|---|---|
| **set up** | sozlab, tayyorlab qo'yish | Spring Boot **sets up** a server. |
| **look for** | qidirish | Spring **looks for** our classes. |
| **find out** | bilib olish | I **found out** why it failed. |
| **turn on / off** | yoqish / o'chirish | We can **turn off** this feature. |
| **carry on** | davom etish | The app **carries on**. |`,
    },
    {
      title: 'Tuzilishi',
      body: `Zamonga qarab faqat **fe'l** o'zgaradi: *It **sets** up… I **set** up… He **found** out…*

Olmosh (it, them) qayerga qo'yiladi:

- **set up, turn on, turn off**: olmosh **o'rtada**. *Turn **it** off. I set **it** up.*
- **look for**: olmosh **oxirida**. *I am looking for **it**.*

Ot esa ikki joyda ham bo'ladi: *turn off **the server** = turn **the server** off*.`,
    },
    {
      title: "Ko'p uchraydigan xato",
      body: `❌ *Turn off it.* → ✅ *Turn **it** off.*

❌ *I am looking it for.* → ✅ *I am looking for **it**.*

❌ *Spring set ups a server.* → ✅ *Spring **sets up** a server.* -s fe'lga qo'shiladi.`,
    },
  ],
  reading: [
    { en: 'Spring is a framework that creates our objects and connects them.', uz: "Spring obyektlarimizni yaratib, ularni bir-biriga bog'laydigan framework." },
    { en: 'In plain Spring, we have to **set up** many things by hand.', uz: "Oddiy Spring'da ko'p narsani qo'lda sozlashimiz kerak." },
    { en: 'Spring Boot **sets up** most of them for us. This is called auto-configuration.', uz: "Spring Boot ularning ko'pini biz uchun sozlab beradi. Bu auto-configuration deb ataladi." },
    { en: 'It also has a server inside, so we don\'t have to **set** one **up**.', uz: "Uning ichida server ham bor, shuning uchun uni alohida sozlashimiz shart emas." },
    { en: 'When the app starts, Spring **looks for** classes with `@Component`, `@Service`, `@Repository` or `@Controller`.', uz: "Ilova ishga tushganda Spring `@Component`, `@Service`, `@Repository` yoki `@Controller` bor klasslarni qidiradi." },
    { en: 'It creates one object of each class. An object that Spring manages is called a bean.', uz: "U har bir klassdan bitta obyekt yaratadi. Spring boshqaradigan obyekt bean deb ataladi." },
    { en: 'If a bean needs another bean, Spring **finds** it **out** from the constructor and passes it.', uz: "Agar beanga boshqa bean kerak bo'lsa, Spring buni konstruktordan bilib oladi va uni uzatadi." },
    { en: 'In `application.properties`, we can change the port or **turn off** a feature.', uz: "`application.properties` da portni o'zgartirishimiz yoki biror imkoniyatni o'chirishimiz mumkin." },
  ],
  vocab: [
    ['framework', 'framework (tayyor asos)'],
    ['auto-configuration', "avtomatik sozlash"],
    ['bean', 'bean (Spring boshqaradigan obyekt)'],
    ['to manage', 'boshqarish'],
    ['feature', 'imkoniyat, funksiya'],
    ['plain', 'oddiy'],
    ['annotation', "annotatsiya (@ bilan yoziladigan belgi)"],
  ],
  examples: [
    {
      title: 'Ilovaning boshlanishi',
      file: 'DemoApplication.java',
      code: `import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class DemoApplication {
    public static void main(String[] args) {
        SpringApplication.run(DemoApplication.class, args);
    }
}`,
      output: "Tomcat started on port 8080 (http) with context path '/'",
      lines: [
        { en: 'One line **sets up** the whole app. In the log, we **find out** the port.', uz: "Bitta qator butun ilovani sozlaydi. Portni logdan bilib olamiz." },
        { en: '`@SpringBootApplication` tells Spring to **look for** beans in this package and inside it.', uz: "`@SpringBootApplication` Spring'ga shu paketda va uning ichida beanlarni qidirishni aytadi." },
      ],
    },
    {
      title: 'Ikki bean',
      file: 'GreetingRunner.java',
      code: `import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.stereotype.Service;

@Service
class GreetingService {
    String greet(String name) {
        return "Hello, " + name + "!";
    }
}

@Component
class GreetingRunner implements CommandLineRunner {
    private final GreetingService service;

    GreetingRunner(GreetingService service) {
        this.service = service;
    }

    @Override
    public void run(String... args) {
        System.out.println(service.greet("Ali"));
    }
}`,
      output: 'Hello, Ali!',
      lines: [
        { en: 'We never write `new GreetingService()`. Spring creates it and passes it to the constructor.', uz: "Biz `new GreetingService()` yozmaymiz. Uni Spring yaratadi va konstruktorga uzatadi." },
        { en: 'Spring calls `run` when the app is ready.', uz: "Ilova tayyor bo'lganda Spring `run` ni chaqiradi." },
      ],
    },
    {
      title: 'Sozlamalar',
      file: 'application.properties',
      code: `server.port=8081
spring.main.banner-mode=off`,
      output: "Tomcat started on port 8081 (http) with context path '/'",
      lines: [
        { en: 'The first line changes the port. The second one **turns off** the big Spring text in the console.', uz: "Birinchi qator portni o'zgartiradi. Ikkinchisi konsoldagi katta Spring yozuvini o'chiradi." },
      ],
    },
  ],
  exercises: [
    { id: 'd36-1', type: 'gap', prompt: 'Takrorlash (35-kun). in, on yoki at?', text: 'We released the app ___ May 20.', answers: ['on'] },
    { id: 'd36-2', type: 'gap', prompt: "set up ni to'g'ri shaklda yozing (hozirgi zamon).", text: 'Spring Boot ___ a server for us.', answers: ['sets up'], hint: "-s qaysi so'zga qo'shiladi?" },
    { id: 'd36-3', type: 'gap', prompt: "«Qidiradi» so'zini yozing (look …).", text: 'Spring ___ classes with annotations.', answers: ['looks for'] },
    { id: 'd36-4', type: 'gap', prompt: "find out ni o'tgan zamonda yozing.", text: 'Yesterday I ___ why the app was slow.', answers: ['found out'] },
    { id: 'd36-5', type: 'gap', prompt: "Bo'sh joyga mos so'zni yozing: on yoki off?", text: "We don't need this feature. Turn it ___.", answers: ['off'] },
    { id: 'd36-6', type: 'order', prompt: 'Savol tuzing.', words: ['Can', 'you', 'turn', 'it', 'off?'] },
    { id: 'd36-7', type: 'translate', prompt: "Inglizchaga tarjima qiling (look for bilan): «Men xatoni qidiryapman.»", answers: ['I am looking for the bug', 'I am looking for a bug', 'I am looking for the error', 'I am looking for an error', 'I am looking for the mistake', 'I am looking for a mistake'] },
    { id: 'd36-8', type: 'translate', prompt: 'Xatoni tuzatib, gapni qayta yozing: «I set up it yesterday.»', answers: ['I set it up yesterday'] },
    { id: 'd36-9', type: 'code', exact: true, prompt: "Bu klass biznes mantiq uchun. Spring uni topib, bean yaratsin. Annotatsiyani yozing.", code: '___\nclass PriceService {\n    int withTax(int price) {\n        return price + price / 10;\n    }\n}', answers: ['@Service', '@Component'] },
    { id: 'd36-10', type: 'code', prompt: 'Dastur nimani chiqaradi?', code: '@Component\nclass Counter {\n    int value = 0;\n}\n\n// context: Spring konteyneri\nCounter a = context.getBean(Counter.class);\nCounter b = context.getBean(Counter.class);\na.value++;\nb.value++;\nSystem.out.println(a.value);', answers: ['2'], hint: 'Bean odatda singleton: a va b bitta obyekt.' },
  ],
  quiz: [
    { q: 'What is a bean?', options: ['A file with settings', 'An object that Spring manages', 'A test'], answer: 1, explain: 'Spring yaratadi, saqlaydi va kerakli joyga uzatadi.' },
    { q: 'What does auto-configuration do?', options: ['It writes our business code.', 'It deletes unused classes.', 'It sets up common things for us.'], answer: 2, explain: "Loyihadagi kutubxonalarga qarab server, baza va boshqalarni sozlaydi." },
    { q: "Qaysi gap to'g'ri?", options: ['Turn it off.', 'Turn off it.', 'It turn off.'], answer: 0, explain: "Olmosh fe'l va kichik so'z o'rtasida turadi." },
    { q: 'What is the default scope of a bean?', options: ['A new object for each request', 'Singleton', 'A new object for each thread'], answer: 1, explain: "Bitta konteynerda bitta obyekt. Shuning uchun beanda o'zgaruvchan holat saqlamagan ma'qul." },
    { q: 'I read the log and ___ the reason.', options: ['found out', 'looked off', 'turned up on'], answer: 0, explain: 'find out: bilib olish.' },
    { q: 'What is the best way to get a dependency in Spring?', options: ['With new in each method', 'With a static field', 'In the constructor'], answer: 2, explain: "Constructor injection: maydon final bo'ladi va testda almashtirish oson." },
  ],
  speaking: {
    question: 'What is Spring Boot, and how is it different from Spring?',
    uz: 'Spring Boot nima va u Spring\'dan qanday farq qiladi?',
    template: "Spring is a framework that creates our objects and connects them. These objects are called beans. In plain Spring, we have to set up many things by hand. Spring Boot is built on Spring, and it sets up most things for us. This is called auto-configuration. It also has a server inside, so we can simply run the app. If we don't need a feature, we can turn it off in application.properties.",
    tip: "Asosiy farqni set up bilan ayting: by hand (Spring) va for us (Spring Boot).",
  },
}
