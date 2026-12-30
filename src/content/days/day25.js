export default {
  day: 25,
  english: "Ehtimol: might, may, must be, can't be",
  java: 'Optional',
  goal: "Aniq bilmagan narsangiz haqida ham ishonchli gapira olasiz: «balki shundaydir», «shunday bo'lsa kerak».",
  grammar: [
    {
      title: 'Qachon ishlatiladi',
      body: `Biror narsaga qanchalik ishonishingizni ko'rsatadi:

| Shakl | Ishonch | Misol |
|---|---|---|
| **must be** | deyarli aniq shunday | It works on my laptop. The problem **must be** on the server. |
| **might / may** | balki | The value **might be** null. |
| **might not / may not** | balki yo'qdir | The user **might not exist**. |
| **can't be** | bo'lishi mumkin emas | The list has two elements. It **can't be** empty. |

**might** va **may** bu yerda deyarli bir xil. Interview'da javobni bilmasangiz: *I'm not sure, but it **might be** …*`,
    },
    {
      title: 'Tuzilishi',
      body: `**might / may + fe'l**, to ham, -s ham yo'q

- *The method **might return** null.*
- Inkor: *It **might not work**.*
- "bor bo'lishi mumkin": *There **might be** a bug here.*

6-kunda **must** "shart" edi. **must be** esa ko'pincha taxmin: *It **must be** a bug* = xato bo'lsa kerak.`,
    },
    {
      title: "Ko'p uchraydigan xato",
      body: `❌ *It might to be null.* → ✅ *It **might be** null.*

❌ *It maybe null.* → ✅ *It **may be** null.* **may be** (fe'l) ikki so'z, **maybe** (balki) bitta so'z va gap boshida keladi: *Maybe it is null.*

❌ *It mustn't be empty, it has two elements.* → ✅ *It **can't be** empty, it has two elements.*`,
    },
  ],
  reading: [
    { en: 'A method **might not find** a result. For example, there **might be** no user with this id.', uz: "Metod natija topmasligi mumkin. Masalan, bunday id li user bo'lmasligi mumkin." },
    { en: 'If the method returns `null`, the caller **might forget** to check it.', uz: "Agar metod `null` qaytarsa, chaqiruvchi uni tekshirishni unutishi mumkin." },
    { en: 'Then the program **might crash** with a `NullPointerException`.', uz: "Keyin dastur `NullPointerException` bilan to'xtab qolishi mumkin." },
    { en: 'An `Optional` is like a box. It **might have** a value, or it **might be** empty.', uz: "`Optional` qutiga o'xshaydi. Unda qiymat bo'lishi ham, u bo'sh bo'lishi ham mumkin." },
    { en: 'The return type tells the caller that the value **may be** missing.', uz: "Qaytish tipi chaqiruvchiga qiymat yo'q bo'lishi mumkinligini aytadi." },
    { en: '`orElse` gives another value if the box is empty. `map` changes the value if there is one.', uz: "Quti bo'sh bo'lsa, `orElse` boshqa qiymat beradi. Qiymat bor bo'lsa, `map` uni o'zgartiradi." },
    { en: 'Don\'t call `get` without checking. The box **might be** empty, and `get` will throw an exception.', uz: "`get` ni tekshirmasdan chaqirmang. Quti bo'sh bo'lishi mumkin va `get` exception tashlaydi." },
    { en: 'We usually use `Optional` as a return type, not for fields or parameters.', uz: "`Optional` ni odatda qaytish tipi sifatida ishlatamiz, maydon yoki parametr uchun emas." },
  ],
  vocab: [
    ['might', "balki, … mumkin"],
    ['to exist', 'mavjud bo\'lish'],
    ['empty', "bo'sh"],
    ['to forget', 'unutish'],
    ['return type', 'qaytish tipi'],
    ['default value', 'standart qiymat'],
    ["I'm not sure", 'aniq bilmayman'],
  ],
  examples: [
    {
      title: 'Optional qaytaradigan metod',
      file: 'Main.java',
      code: `import java.util.Map;
import java.util.Optional;

public class Main {
    static final Map<Integer, String> USERS = Map.of(1, "Ali", 2, "Guli");

    static Optional<String> findName(int id) {
        return Optional.ofNullable(USERS.get(id));
    }

    public static void main(String[] args) {
        System.out.println(findName(1));
        System.out.println(findName(9));
        System.out.println(findName(9).orElse("Guest"));
    }
}`,
      output: 'Optional[Ali]\nOptional.empty\nGuest',
      lines: [
        { en: 'The map **might return** `null`, so we use `ofNullable`.', uz: "Map `null` qaytarishi mumkin, shuning uchun `ofNullable` ishlatamiz." },
        { en: 'There is no user 9, so `orElse` returns `Guest`.', uz: "9-user yo'q, shuning uchun `orElse` `Guest` qaytaradi." },
      ],
    },
    {
      title: 'map va orElseThrow',
      file: 'Main.java',
      code: `import java.util.Optional;

public class Main {
    public static void main(String[] args) {
        Optional<String> name = Optional.of("ali");
        Optional<String> empty = Optional.empty();

        System.out.println(name.map(n -> n.toUpperCase()).orElse("nobody"));
        System.out.println(empty.map(n -> n.toUpperCase()).orElse("nobody"));

        try {
            empty.orElseThrow(() -> new IllegalStateException("User not found"));
        } catch (IllegalStateException e) {
            System.out.println(e.getMessage());
        }
    }
}`,
      output: 'ALI\nnobody\nUser not found',
      lines: [
        { en: 'If the box is empty, `map` doesn\'t call the lambda.', uz: "Quti bo'sh bo'lsa, `map` lambdani chaqirmaydi." },
        { en: 'We use `orElseThrow` when the program can\'t continue without the value.', uz: "Dastur qiymatsiz davom eta olmasa, `orElseThrow` ishlatamiz." },
      ],
    },
    {
      title: 'orElse va orElseGet',
      file: 'Main.java',
      code: `import java.util.Optional;

public class Main {
    static String load() {
        System.out.println("Loading...");
        return "Guest";
    }

    public static void main(String[] args) {
        Optional<String> name = Optional.of("Ali");
        System.out.println(name.orElse(load()));
        System.out.println(name.orElseGet(() -> load()));
    }
}`,
      output: 'Loading...\nAli\nAli',
      lines: [
        { en: 'With `orElse`, Java always calls `load`. This **might be** slow.', uz: "`orElse` bilan Java `load` ni doim chaqiradi. Bu sekin bo'lishi mumkin." },
        { en: '`orElseGet` calls it only if the box is empty.', uz: "`orElseGet` uni faqat quti bo'sh bo'lsa chaqiradi." },
      ],
    },
  ],
  exercises: [
    { id: 'd25-1', type: 'gap', prompt: 'Takrorlash (24-kun). used to bilan yozing: return', text: 'This method ___ null, but now it returns an Optional.', answers: ['used to return'] },
    { id: 'd25-2', type: 'gap', prompt: 'might bilan yozing: be', text: 'The value ___ null.', answers: ['might be'] },
    { id: 'd25-3', type: 'gap', prompt: 'might bilan inkor qiling: exist', text: 'The user ___.', answers: ['might not exist', "mightn't exist"] },
    { id: 'd25-4', type: 'gap', prompt: "must be yoki can't be?", text: "The list has three elements. It ___ empty.", answers: ["can't be"] },
    { id: 'd25-5', type: 'gap', prompt: "must be yoki can't be?", text: 'All the tests failed after my change. The bug ___ in my code.', answers: ['must be'], hint: 'Deyarli aniq shunday.' },
    { id: 'd25-6', type: 'order', prompt: 'Gap tuzing.', words: ['There', 'might', 'be', 'a', 'bug', 'here.'] },
    { id: 'd25-7', type: 'translate', prompt: 'Inglizchaga tarjima qiling (might yoki may bilan): «Bu metod null qaytarishi mumkin.»', answers: ['This method might return null', 'This method may return null'] },
    { id: 'd25-8', type: 'translate', prompt: 'Xatoni tuzatib, gapni qayta yozing: «It might to be slow.»', answers: ['It might be slow'] },
    { id: 'd25-9', type: 'code', exact: true, prompt: "Quti bo'sh bo'lsa, \"Guest\" qaytsin. Metod nomini yozing.", code: 'Optional<String> name = Optional.empty();\nSystem.out.println(name.___("Guest"));', answers: ['orElse'] },
    { id: 'd25-10', type: 'code', prompt: 'Dastur nimani chiqaradi?', code: 'Optional<String> word = Optional.of("java");\nint size = word.map(w -> w.length()).orElse(0);\nSystem.out.println(size);', answers: ['4'], hint: "Qiymat bor, shuning uchun map ishlaydi." },
  ],
  quiz: [
    { q: 'What does an Optional tell the caller?', options: ['The value might be missing.', 'The value is always null.', 'The method is slow.'], answer: 0, explain: "Optional qaytish tipida qiymat yo'q bo'lishi mumkinligini ochiq aytadi." },
    { q: 'I am not sure, but it ___ a network problem.', options: ['might to be', 'maybe', 'might be'], answer: 2, explain: "might + fe'l, to yo'q. maybe fe'l emas." },
    { q: 'What happens if we call get on an empty Optional?', options: ['It returns null.', 'It throws an exception.', 'It returns 0.'], answer: 1, explain: 'NoSuchElementException tashlanadi.' },
    { q: 'What does Optional.of(null) do?', options: ['It throws a NullPointerException.', 'It creates an empty Optional.', 'It returns null.'], answer: 0, explain: "null bo'lishi mumkin bo'lsa, ofNullable ishlatiladi." },
    { q: 'You wrote this code five minutes ago. It ___ old.', options: ['must be', "can't be", 'may be'], answer: 1, explain: "Bo'lishi mumkin emas → can't be." },
    { q: 'Where do we usually use Optional?', options: ['For every field', 'For every parameter', 'As a return type'], answer: 2, explain: "Optional asosan metodning qaytish tipi uchun yaratilgan." },
  ],
  speaking: {
    question: 'What is Optional, and when do you use it?',
    uz: 'Optional nima va uni qachon ishlatasiz?',
    template: "Optional is a box that might have a value or might be empty. I use it as a return type when a method might not find a result. For example, a user with this id might not exist. If the method returns null, the caller might forget to check it, and the program might crash. With Optional, the caller can use orElse for a default value, or orElseThrow for an exception. I don't usually use it for fields or parameters.",
    tip: "Keyingi savolda aniq bilmasangiz, jim qolmang: «I'm not sure, but it might be …» deb boshlang.",
  },
}
