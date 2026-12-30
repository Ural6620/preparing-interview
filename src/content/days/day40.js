export default {
  day: 40,
  english: "Bilvosita savollar: Could you tell me …? check if / whether",
  java: 'Spring Boot ilovasini testlash',
  goal: "Interview oxirida o'zingiz ham muloyim va to'g'ri savol bera olasiz.",
  grammar: [
    {
      title: 'Qachon ishlatiladi',
      body: `Savolni **muloyim** berish yoki gap ichiga qo'yish uchun:

| Oddiy savol | Bilvosita |
|---|---|
| What **is** your stack? | **Could you tell me** what your stack **is**? |
| How **does** it work? | **I'd like to know** how it **works**. |
| Is it ready? | **Do you know if** it **is** ready? |

Texnik gaplarda ham kerak: *A test checks **if** the code works. I don't know **why** it failed.*`,
    },
    {
      title: 'Tuzilishi',
      body: `**kirish qismi + savol so'zi + kim + fe'l** (darak gap tartibi, do / does yo'q)

- *Could you tell me **where the log is**?*
- *I want to find out **why the test failed**.*
- Ha / yo'q savolida **if** yoki **whether**: *The test checks **whether** the price **is** right.*

Bu yerdagi **if** "agar" emas, "…mi yo'qmi" degani.`,
    },
    {
      title: "Ko'p uchraydigan xato",
      body: `❌ *Could you tell me where is the log?* → ✅ *Could you tell me where the log **is**?*

❌ *I don't know how does it work.* → ✅ *I don't know how it **works**.*

❌ *Do you know is it ready?* → ✅ *Do you know **if** it is ready?*`,
    },
  ],
  reading: [
    { en: 'A test shows us **if the code works**. After each change, we run the tests again.', uz: "Test kod ishlashini yoki ishlamasligini ko'rsatadi. Har bir o'zgarishdan keyin testlarni yana ishga tushiramiz." },
    { en: 'A unit test checks **whether one class works** correctly. It is very fast, because it doesn\'t start Spring.', uz: "Unit test bitta klass to'g'ri ishlashini tekshiradi. U juda tez, chunki Spring'ni ishga tushirmaydi." },
    { en: 'A good test has three parts: prepare the data, call the method and check the result.', uz: "Yaxshi testda uch qism bor: ma'lumotni tayyorlash, metodni chaqirish va natijani tekshirish." },
    { en: 'If a class needs a database, we can give it a mock. We decide **what the mock returns**.', uz: "Klassga baza kerak bo'lsa, unga mock berishimiz mumkin. Mock nima qaytarishini biz hal qilamiz." },
    { en: 'An integration test checks **how a few parts work** together.', uz: "Integration test bir nechta qism birga qanday ishlashini tekshiradi." },
    { en: '`@WebMvcTest` starts only the web part. We can see **what status the API returns**.', uz: "`@WebMvcTest` faqat web qismini ishga tushiradi. API qanday status qaytarishini ko'ramiz." },
    { en: '`@SpringBootTest` starts the whole app, so it is slower. We write only a few of these.', uz: "`@SpringBootTest` butun ilovani ishga tushiradi, shuning uchun sekinroq. Bundaylardan faqat bir nechta yozamiz." },
    { en: 'When a test fails, its name should tell us **what is wrong**.', uz: "Test yiqilganda uning nomi nima noto'g'riligini aytishi kerak." },
  ],
  vocab: [
    ['whether', '…mi yoki yo\'qmi'],
    ['unit test', 'unit test (bitta qismni tekshirish)'],
    ['integration test', 'integration test (qismlarni birga tekshirish)'],
    ['mock', "mock (sinov uchun soxta obyekt)"],
    ['to prepare', 'tayyorlash'],
    ['correctly', "to'g'ri"],
    ['expected', 'kutilgan'],
  ],
  examples: [
    {
      title: 'Unit test',
      file: 'PriceServiceTest.java',
      code: `import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import org.junit.jupiter.api.Test;

class PriceService {
    int withDiscount(int price, int percent) {
        if (percent < 0 || percent > 100) {
            throw new IllegalArgumentException("Wrong percent");
        }
        return price - price * percent / 100;
    }
}

class PriceServiceTest {
    private final PriceService service = new PriceService();

    @Test
    void discountMakesPriceSmaller() {
        assertEquals(80, service.withDiscount(100, 20));
    }

    @Test
    void wrongPercentThrowsException() {
        assertThrows(IllegalArgumentException.class, () -> service.withDiscount(100, 150));
    }
}`,
      output: 'Tests run: 2, Failures: 0, Errors: 0, Skipped: 0',
      lines: [
        { en: 'The first test checks **if the price is right**.', uz: "Birinchi test narx to'g'riligini tekshiradi." },
        { en: 'The second one checks **what happens** with a wrong number.', uz: "Ikkinchisi noto'g'ri son bilan nima bo'lishini tekshiradi." },
      ],
    },
    {
      title: 'Mock bilan',
      file: 'UserServiceTest.java',
      code: `import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

import java.util.Optional;
import org.junit.jupiter.api.Test;

interface UserStore {
    Optional<String> findName(long id);
}

class UserService {
    private final UserStore store;

    UserService(UserStore store) {
        this.store = store;
    }

    String greet(long id) {
        return "Hello, " + store.findName(id).orElse("Guest");
    }
}

class UserServiceTest {
    private final UserStore store = mock(UserStore.class);
    private final UserService service = new UserService(store);

    @Test
    void greetsUserByName() {
        when(store.findName(1)).thenReturn(Optional.of("Ali"));
        assertEquals("Hello, Ali", service.greet(1));
    }

    @Test
    void greetsGuestIfUserIsMissing() {
        when(store.findName(9)).thenReturn(Optional.empty());
        assertEquals("Hello, Guest", service.greet(9));
    }
}`,
      output: 'Tests run: 2, Failures: 0, Errors: 0, Skipped: 0',
      lines: [
        { en: 'With `when`, we tell the mock **what it should return**.', uz: "`when` bilan mockga nima qaytarishini aytamiz." },
        { en: 'This test is easy to write, because the service gets `UserStore` in the constructor.', uz: "Bu testni yozish oson, chunki servis `UserStore` ni konstruktorda oladi." },
      ],
    },
    {
      title: 'Controller testi',
      file: 'HelloControllerTest.java',
      code: `import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.test.web.servlet.MockMvc;

@WebMvcTest(HelloController.class)
class HelloControllerTest {
    @Autowired
    private MockMvc mvc;

    @Test
    void saysHello() throws Exception {
        mvc.perform(get("/hello").param("name", "Ali"))
                .andExpect(status().isOk())
                .andExpect(content().string("Hello, Ali!"));
    }

    @Test
    void nameIsRequired() throws Exception {
        mvc.perform(get("/hello")).andExpect(status().isBadRequest());
    }
}`,
      output: 'Tests run: 2, Failures: 0, Errors: 0, Skipped: 0',
      lines: [
        { en: 'We test the `HelloController` from day 37. The test shows **what the client gets**.', uz: "37-kundagi `HelloController` ni sinaymiz. Test klient nima olishini ko'rsatadi." },
        { en: 'This import is for Spring Boot 4. In version 3, `WebMvcTest` is in another package.', uz: "Bu import Spring Boot 4 uchun. 3-versiyada `WebMvcTest` boshqa paketda." },
      ],
    },
  ],
  exercises: [
    { id: 'd40-1', type: 'gap', prompt: "Takrorlash (39-kun). Fe'lni to'g'ri shaklda yozing: write", text: 'If I ___ a test, I would have seen this bug.', answers: ['had written'] },
    { id: 'd40-2', type: 'gap', prompt: 'if yoki what?', text: 'This test checks ___ the price is right.', answers: ['if', 'whether'], hint: '…mi yoki yo\'qmi.' },
    { id: 'd40-3', type: 'gap', prompt: "Qavsdagi so'zlarni to'g'ri tartibda yozing: (is / the log)", text: 'Could you tell me where ___?', answers: ['the log is'] },
    { id: 'd40-4', type: 'gap', prompt: "Fe'lni to'g'ri shaklda yozing: work", text: "I don't know how this method ___.", answers: ['works'], hint: "does yo'q, fe'lga -s qo'shiladi." },
    { id: 'd40-5', type: 'gap', prompt: "Savol so'zini yozing (nega).", text: 'I want to find out ___ the test failed.', answers: ['why'] },
    { id: 'd40-6', type: 'order', prompt: 'Savol tuzing (Could bilan boshlang).', words: ['Could', 'you', 'tell', 'me', 'how', 'it', 'works?'] },
    { id: 'd40-7', type: 'translate', prompt: "Inglizchaga tarjima qiling: «U qayerdaligini bilmayman.» (it)", answers: ["I don't know where it is"] },
    { id: 'd40-8', type: 'translate', prompt: 'Xatoni tuzatib, gapni qayta yozing: «Do you know why does it fail?»', answers: ['Do you know why it fails', 'Do you know why it failed'] },
    { id: 'd40-9', type: 'code', exact: true, prompt: "JUnit bu metodni test deb bilsin. Annotatsiyani yozing.", code: 'class CalcTest {\n    ___\n    void addsTwoNumbers() {\n        assertEquals(5, 2 + 3);\n    }\n}', answers: ['@Test'] },
    { id: 'd40-10', type: 'code', prompt: 'Dastur nimani chiqaradi?', code: 'interface PriceStore {\n    int find(String name);\n}\n\nPriceStore store = mock(PriceStore.class);\nwhen(store.find("tea")).thenReturn(5);\nSystem.out.println(store.find("tea") + store.find("coffee"));', answers: ['5'], hint: "Sozlanmagan mock int uchun 0 qaytaradi." },
  ],
  quiz: [
    { q: 'What does a unit test check?', options: ['The whole system with a real database', 'One small part of the code', 'The speed of the internet'], answer: 1, explain: "Tashqi bog'liqliklar mock bilan almashtiriladi." },
    { q: 'Could you tell me ___?', options: ['what is your stack', 'what does your stack', 'what your stack is'], answer: 2, explain: "Bilvosita savolda darak gap tartibi: kim + fe'l." },
    { q: 'Why do we use a mock?', options: ['To test a class without its real dependency', 'To make the database bigger', 'To hide a failed test'], answer: 0, explain: "Test tez va barqaror bo'ladi." },
    { q: 'Which annotation starts the whole app?', options: ['@WebMvcTest', '@Test', '@SpringBootTest'], answer: 2, explain: "@WebMvcTest faqat web qatlamini ishga tushiradi." },
    { q: "I'd like to know ___ you use Docker.", options: ['do', 'whether', 'that do'], answer: 1, explain: "Ha / yo'q savoli → if yoki whether." },
    { q: 'We have many fast unit tests and a few slow integration tests. Is it a good idea?', options: ['Yes. We find most bugs fast.', 'No. All tests should start Spring.', 'No. Tests are only for beginners.'], answer: 0, explain: "Bu «test piramidasi» deb ataladi." },
  ],
  speaking: {
    question: 'How do you test a Spring Boot application?',
    uz: 'Spring Boot ilovasini qanday testlaysiz?',
    template: "I write many unit tests and a few integration tests. A unit test checks if one class works correctly. I use JUnit, and I use Mockito for dependencies, so I can decide what the mock returns. For controllers, I use @WebMvcTest. It shows what status and what JSON the client gets. For the most important cases, I use @SpringBootTest, which starts the whole app. When I fix a bug, I first write a test that shows the bug.",
    tip: "Javobdan keyin o'zingiz ham savol bering: «Could you tell me how your team tests the code?» Bu qiziqishingizni ko'rsatadi.",
  },
}
