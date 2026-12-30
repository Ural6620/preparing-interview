export default {
  day: 23,
  english: "make, let, help, allow + fe'l",
  java: 'Checked va unchecked exception',
  goal: "Nima nimaga majbur qilishini, ruxsat yoki yordam berishini ayta olasiz.",
  grammar: [
    {
      title: 'Qachon ishlatiladi',
      body: `Biror narsa boshqasiga ta'sir qilganda. Kompilyator va kutubxonalar haqida gapirganda juda qulay:

| Fe'l | Ma'nosi | Misol |
|---|---|---|
| **make** | majbur qilmoq | The compiler **makes us handle** it. |
| **let** | yo'l qo'ymoq, imkon bermoq | It **lets us choose**. |
| **help** | yordam bermoq | Logs **help us find** bugs. |
| **allow** | ruxsat bermoq | It **allows us to choose**. |
| **force** | majbur qilmoq (kuchliroq) | It **forces us to handle** it. |`,
    },
    {
      title: 'Tuzilishi',
      body: `- **make / let + kim + fe'l** (to yo'q): *It makes **me check** the code.*
- **allow / force + kim + to + fe'l**: *It allows **me to check** the code.*
- **help**: ikkalasi ham to'g'ri: *It helps us **find** / **to find** bugs.*
- Inkor: *Java **doesn't let** us change it.*
- let ning o'tgan zamoni ham **let**, make niki **made**.

Kim o'rnida: me, you, him, her, it, us, them.`,
    },
    {
      title: "Ko'p uchraydigan xato",
      body: `❌ *It makes us to write a catch.* → ✅ *It makes us **write** a catch.*

❌ *It allows us write less code.* → ✅ *It allows us **to write** less code.*

❌ *It lets we choose.* → ✅ *It lets **us** choose.*`,
    },
  ],
  reading: [
    { en: 'Java has two main kinds of exceptions: checked and unchecked.', uz: "Java'da exceptionning ikki asosiy turi bor: checked va unchecked." },
    { en: 'The compiler **makes us handle** checked exceptions. If we don\'t, the code won\'t compile.', uz: "Kompilyator bizni checked exceptionlarga ishlov berishga majbur qiladi. Aks holda kod kompilyatsiya bo'lmaydi." },
    { en: 'We can catch the exception, or we can add `throws` to the method.', uz: "Exceptionni tutishimiz yoki metodga `throws` qo'shishimiz mumkin." },
    { en: 'The word `throws` **lets the caller decide** what to do.', uz: "`throws` so'zi nima qilishni metodni chaqirgan kod hal qilishiga imkon beradi." },
    { en: '`IOException` is checked. It **helps us remember** that a file can be missing.', uz: "`IOException` checked. U fayl yo'q bo'lishi mumkinligini eslab qolishimizga yordam beradi." },
    { en: 'Unchecked exceptions are children of `RuntimeException`. The compiler **doesn\'t force us to catch** them.', uz: "Unchecked exceptionlar `RuntimeException` ning bolalari. Kompilyator bizni ularni tutishga majburlamaydi." },
    { en: '`NullPointerException` is unchecked. Usually it shows a bug, so we should fix the code.', uz: "`NullPointerException` unchecked. U odatda xatoni ko'rsatadi, shuning uchun kodni tuzatishimiz kerak." },
    { en: 'Never leave a `catch` block empty. It **lets bugs hide**.', uz: "`catch` blokini hech qachon bo'sh qoldirmang. Bu xatolar yashirinishiga yo'l qo'yadi." },
  ],
  vocab: [
    ['to handle', 'ishlov berish, hal qilish'],
    ['to throw', "tashlash (exception)"],
    ['caller', 'chaqiruvchi (metodni chaqirgan kod)'],
    ['to decide', 'qaror qilish'],
    ['missing', "yo'q, yetishmayotgan"],
    ['to hide', 'yashirinish, yashirish'],
    ['to force', 'majburlash'],
  ],
  examples: [
    {
      title: 'Kompilyator majbur qiladi',
      file: 'Main.java',
      code: `public class Main {
    static void check(int age) {
        if (age < 0) {
            throw new Exception("Wrong age");
        }
    }

    public static void main(String[] args) {
        check(-1);
    }
}`,
      error: 'unreported exception Exception; must be caught or declared to be thrown',
      lines: [
        { en: '`Exception` is checked, so the compiler **doesn\'t let us ignore** it.', uz: "`Exception` checked, shuning uchun kompilyator uni e'tiborsiz qoldirishimizga yo'l qo'ymaydi." },
        { en: 'We have to catch it or write `throws Exception`.', uz: "Uni tutishimiz yoki `throws Exception` yozishimiz shart." },
      ],
    },
    {
      title: 'Checked: throws va catch',
      file: 'Main.java',
      code: `import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

public class Main {
    static String read(String name) throws IOException {
        return Files.readString(Path.of(name));
    }

    public static void main(String[] args) {
        try {
            System.out.println(read("missing.txt"));
        } catch (IOException e) {
            System.out.println("Can't read the file: " + e.getMessage());
        }
    }
}`,
      output: "Can't read the file: missing.txt",
      lines: [
        { en: 'The `read` method doesn\'t catch the exception. It **lets `main` handle** it.', uz: "`read` metodi exceptionni tutmaydi. U bilan `main` shug'ullanishiga imkon beradi." },
        { en: 'The message **helps us find** the problem.', uz: 'Xabar muammoni topishimizga yordam beradi.' },
      ],
    },
    {
      title: "O'z exceptionimiz (unchecked)",
      file: 'Main.java',
      code: `class NotEnoughMoneyException extends RuntimeException {
    NotEnoughMoneyException(String message) {
        super(message);
    }
}

public class Main {
    static int pay(int balance, int price) {
        if (price > balance) {
            throw new NotEnoughMoneyException("You need " + (price - balance) + " more");
        }
        return balance - price;
    }

    public static void main(String[] args) {
        System.out.println(pay(100, 30));
        try {
            pay(50, 80);
        } catch (NotEnoughMoneyException e) {
            System.out.println(e.getMessage());
        }
    }
}`,
      output: '70\nYou need 30 more',
      lines: [
        { en: 'Our class extends `RuntimeException`, so the compiler **doesn\'t make us write** `throws`.', uz: "Klassimiz `RuntimeException` dan meros oladi, shuning uchun kompilyator bizni `throws` yozishga majbur qilmaydi." },
        { en: 'A good name **helps other developers understand** the problem.', uz: "Yaxshi nom boshqa dasturchilarga muammoni tushunishga yordam beradi." },
      ],
    },
  ],
  exercises: [
    { id: 'd23-1', type: 'gap', prompt: 'Takrorlash (22-kun). much yoki many?', text: 'How ___ exceptions are there in the log?', answers: ['many'] },
    { id: 'd23-2', type: 'gap', prompt: "Fe'lni to'g'ri shaklda yozing: handle", text: 'The compiler makes us ___ this exception.', answers: ['handle'], hint: "make dan keyin to yo'q." },
    { id: 'd23-3', type: 'gap', prompt: "Fe'lni to'g'ri shaklda yozing: use", text: 'Java allows us ___ many catch blocks.', answers: ['to use'] },
    { id: 'd23-4', type: 'gap', prompt: "Olmoshni to'g'ri shaklda yozing: we", text: 'This method lets ___ read a file.', answers: ['us'] },
    { id: 'd23-5', type: 'gap', prompt: "make ni o'tgan zamonda yozing.", text: 'My team lead ___ me rewrite the code yesterday.', answers: ['made'] },
    { id: 'd23-6', type: 'order', prompt: 'Gap tuzing.', words: ['The', 'log', 'helps', 'us', 'find', 'bugs.'] },
    { id: 'd23-7', type: 'translate', prompt: "Inglizchaga tarjima qiling: «Testlar bizga xatolarni topishga yordam beradi.»", answers: ['Tests help us find bugs', 'Tests help us to find bugs', 'Tests help us find errors', 'Tests help us to find errors', 'Tests help us find mistakes', 'Tests help us to find mistakes', 'The tests help us find bugs', 'The tests help us to find bugs', 'Tests help us find the bugs', 'Tests help us to find the bugs'] },
    { id: 'd23-8', type: 'translate', prompt: 'Xatoni tuzatib, gapni qayta yozing: «Java makes us to catch it.»', answers: ['Java makes us catch it'] },
    { id: 'd23-9', type: 'code', exact: true, prompt: "Metod exceptionni tutmaydi, chaqiruvchiga o'tkazadi. Bo'sh joyni to'ldiring.", code: 'static String read(String name) ___ IOException {\n    return Files.readString(Path.of(name));\n}', answers: ['throws'], hint: "throw emas: bu yerda exception tashlanmaydi, e'lon qilinadi." },
    { id: 'd23-10', type: 'code', prompt: 'Dastur nimani chiqaradi?', code: 'try {\n    String s = null;\n    System.out.print(s.length());\n} catch (NullPointerException e) {\n    System.out.print("A");\n} finally {\n    System.out.print("B");\n}', answers: ['AB'], hint: 'finally har doim ishlaydi.' },
  ],
  quiz: [
    { q: 'Which exception does the compiler make us handle?', options: ['NullPointerException', 'ArrayIndexOutOfBoundsException', 'IOException'], answer: 2, explain: "IOException checked. Qolgan ikkitasi RuntimeException'ning bolalari." },
    { q: 'What is the parent of our own unchecked exception?', options: ['RuntimeException', 'IOException', 'String'], answer: 0, explain: 'extends RuntimeException → unchecked.' },
    { q: 'It allows us ___ less code.', options: ['write', 'to write', 'writing'], answer: 1, explain: "allow + kim + to + fe'l." },
    { q: 'What is the difference between throw and throws?', options: ['They are the same.', 'throw is only for tests.', 'throw throws an exception; throws is part of the method declaration.'], answer: 2, explain: 'throw exceptionni tashlaydi, throws esa metod uni tashlashi mumkinligini aytadi.' },
    { q: "This tool doesn't let me ___ the file.", options: ['to open', 'open', 'opening'], answer: 1, explain: "let + kim + fe'l, to yo'q." },
    { q: 'Why is an empty catch block bad?', options: ['It hides the problem.', "It doesn't compile.", 'It uses a lot of memory.'], answer: 0, explain: "Xato bo'ladi, lekin hech kim bilmaydi. Hech bo'lmasa logga yozish kerak." },
  ],
  speaking: {
    question: 'What is the difference between checked and unchecked exceptions?',
    uz: "Checked va unchecked exceptionlar o'rtasida qanday farq bor?",
    template: "The compiler makes us handle checked exceptions. We have to catch them or add throws to the method. For example, IOException is checked, because a file can be missing. Unchecked exceptions are children of RuntimeException, and the compiler doesn't force us to catch them. For example, NullPointerException usually shows a bug in the code. In my projects, I usually create unchecked exceptions, because they let me write simpler code.",
    tip: "Asosiy so'z: compiler. Har bir turga bittadan misol ayting. Oxirgi gapni o'z tajribangizga moslang.",
  },
}
