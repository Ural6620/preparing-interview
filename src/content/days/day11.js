export default {
  day: 11,
  english: 'Present Perfect: have / has + V3',
  java: 'Inkapsulyatsiya: private, getter, setter',
  goal: "Tajribangiz haqida (nima qilganman, nimani ishlatganman) inglizcha gapira olasiz.",
  grammar: [
    {
      title: 'Qachon ishlatiladi',
      body: `**Present Perfect** ish qachondir bajarilgan va **natijasi hozir muhim** bo'lganda. Interview'da tajriba haqidagi javoblar ko'pincha shu zamonda.

| Past Simple | Present Perfect |
|---|---|
| I **used** Docker last year. (vaqti aniq) | I **have used** Docker. (tajribam bor) |
| I **fixed** it yesterday. | I **have fixed** it. (hozir ishlaydi) |

**Yesterday, last year, ago** bilan Present Perfect ishlatilmaydi.`,
    },
    {
      title: 'Tuzilishi',
      body: `**have / has + fe'lning 3-shakli (V3)**

- *I **have built** two projects. She **has worked** here for a year.*
- Inkor: *I **haven't used** Kafka **yet**.*
- Savol: ***Have** you **ever used** Spring?*
- **for** + muddat (*for two years*), **since** + boshlanish (*since 2024*).

V3: *work → worked, use → used, write → **written**, build → **built**, make → **made**, be → **been**, do → **done**.*`,
    },
    {
      title: "Ko'p uchraydigan xato",
      body: `❌ *I have used Docker last year.* → ✅ *I **used** Docker last year.*

❌ *I work here for two years.* → ✅ *I **have worked** here for two years.* Hali ham davom etayotgan ish.`,
    },
  ],
  reading: [
    { en: 'We **have created** a class with the name `Account`. It has a field: `balance`.', uz: '`Account` nomli klass yaratdik. Uning `balance` maydoni bor.' },
    { en: 'There is a problem. Someone **has set** the balance to -500 from another class.', uz: "Muammo bor. Kimdir boshqa klassdan balansni -500 qilib qo'ygan." },
    { en: 'So we **have made** the field `private`. Other classes cannot see it now.', uz: "Shuning uchun maydonni `private` qildik. Endi boshqa klasslar uni ko'ra olmaydi." },
    { en: 'We **have added** a getter: `getBalance()`. It returns the value.', uz: "Getter qo'shdik: `getBalance()`. U qiymatni qaytaradi." },
    { en: 'We **have** also **written** a method `deposit`. It checks the amount first.', uz: "Yana `deposit` metodini yozdik. U avval summani tekshiradi." },
    { en: '**Have** we **solved** the problem? Yes, we **have**. The data is safe.', uz: "Muammoni hal qildikmi? Ha. Ma'lumotlar xavfsiz." },
    { en: 'This idea has a name: encapsulation. Many developers **have used** it for years.', uz: "Bu g'oyaning nomi bor: inkapsulyatsiya. Ko'p dasturchilar uni yillardan beri ishlatib keladi." },
  ],
  vocab: [
    ['encapsulation', "inkapsulyatsiya (ma'lumotni himoyalash)"],
    ['private / public', 'yopiq / ochiq'],
    ['balance', 'balans, qoldiq'],
    ['amount', 'summa, miqdor'],
    ['experience', 'tajriba'],
    ['yet', 'hali (inkor va savolda)'],
    ['safe', 'xavfsiz'],
  ],
  examples: [
    {
      title: 'private maydon va getter',
      file: 'Main.java',
      code: `class Account {
    private int balance = 0;

    public int getBalance() {
        return balance;
    }

    public void deposit(int amount) {
        if (amount > 0) {
            balance = balance + amount;
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Account account = new Account();
        account.deposit(100);
        account.deposit(-500);
        System.out.println(account.getBalance());
    }
}`,
      output: '100',
      lines: [
        { en: 'We **have called** `deposit` two times.', uz: "`deposit` ni ikki marta chaqirdik." },
        { en: 'The balance **hasn\'t changed** after `-500`, because the method checks the amount.', uz: "`-500` dan keyin balans o'zgarmagan, chunki metod summani tekshiradi." },
      ],
    },
    {
      title: 'Bu kod kompilyatsiya qilinmaydi',
      file: 'Main.java',
      code: `class Account {
    private int balance = 0;
}

public class Main {
    public static void main(String[] args) {
        Account account = new Account();
        account.balance = -500;
    }
}`,
      error: 'balance has private access in Account',
      lines: [
        { en: 'We **have made** `balance` private, so `Main` cannot change it.', uz: "`balance` ni private qildik, shuning uchun `Main` uni o'zgartira olmaydi." },
      ],
    },
    {
      title: 'Setter tekshiradi',
      file: 'Main.java',
      code: `class User {
    private int age = 18;

    public void setAge(int age) {
        if (age < 0) {
            System.out.println("Wrong age");
            return;
        }
        this.age = age;
    }

    public int getAge() {
        return age;
    }
}

public class Main {
    public static void main(String[] args) {
        User user = new User();
        user.setAge(-3);
        user.setAge(30);
        System.out.println(user.getAge());
    }
}`,
      output: 'Wrong age\n30',
      lines: [
        { en: 'We **have put** the check in one place: the setter.', uz: "Tekshiruvni bitta joyga, setterga qo'ydik." },
        { en: '`return` stops the method.', uz: "`return` metodni to'xtatadi." },
      ],
    },
  ],
  exercises: [
    { id: 'd11-1', type: 'gap', prompt: "Takrorlash (10-kun). Fe'lni Past Continuous'da yozing: write", text: 'I ___ a test when the server crashed.', answers: ['was writing'] },
    { id: 'd11-2', type: 'gap', prompt: "Fe'lni Present Perfect'da yozing: build", text: 'I ___ two projects with Java.', answers: ['have built', "'ve built"], hint: 'build → built.' },
    { id: 'd11-3', type: 'gap', prompt: "Fe'lni Present Perfect'da yozing: work", text: 'She ___ here since 2024.', answers: ['has worked', "'s worked"] },
    { id: 'd11-4', type: 'gap', prompt: "Fe'lni Present Perfect'da yozing: not / use", text: 'I ___ Kafka yet.', answers: ["haven't used", 'have not used'] },
    { id: 'd11-5', type: 'gap', prompt: "Past Simple yoki Present Perfect? Fe'lni yozing: fix", text: 'I ___ this bug yesterday.', answers: ['fixed'], hint: 'yesterday: vaqti aniq.' },
    { id: 'd11-6', type: 'order', prompt: 'Savol tuzing.', words: ['Have', 'you', 'ever', 'used', 'Spring?'] },
    { id: 'd11-7', type: 'translate', prompt: 'Inglizchaga tarjima qiling: «Men ikki yildan beri dasturchi bo\'lib ishlayman.»', answers: ['I have worked as a developer for two years', 'I have worked as a developer for 2 years', 'I have worked as a programmer for two years', 'I have been a developer for two years', 'I have been a programmer for two years', 'I have been working as a developer for two years', 'I have been working as a programmer for two years'], hint: 'I have worked as … for …' },
    { id: 'd11-8', type: 'translate', prompt: 'Xatoni tuzatib, gapni qayta yozing: «I have wrote the code.»', answers: ['I have written the code'] },
    { id: 'd11-9', type: 'code', exact: true, prompt: "Maydonni boshqa klasslardan yoping. Bo'sh joyni to'ldiring.", code: 'class User {\n    ___ String password = "123";\n}', answers: ['private'] },
    { id: 'd11-10', type: 'code', prompt: 'Dastur nimani chiqaradi?', code: 'class Box {\n    private int size = 4;\n    public int getSize() {\n        return size * 2;\n    }\n}\n\n// main ichida:\nBox box = new Box();\nSystem.out.println(box.getSize());', answers: ['8'] },
  ],
  quiz: [
    { q: 'I ___ Docker last year.', options: ['have used', 'used', 'has used'], answer: 1, explain: 'last year: vaqti aniq → Past Simple.' },
    { q: 'He ___ three applications.', options: ['has built', 'have built', 'has build'], answer: 0, explain: 'He → has + V3 (built).' },
    { q: 'Who can see a private field?', options: ['All classes', 'Only the main method', 'Only its own class'], answer: 2, explain: "private maydonni faqat o'z klassi ko'radi." },
    { q: 'I have worked here ___ 2024.', options: ['for', 'since', 'ago'], answer: 1, explain: 'since + boshlanish vaqti, for + muddat.' },
    { q: 'What does a getter do?', options: ['It returns the value of a field.', 'It deletes a field.', 'It creates a class.'], answer: 0, explain: 'Getter maydon qiymatini qaytaradi.' },
    { q: 'Have you finished the task? —', options: ['Yes, I did have.', 'Yes, I am.', 'Yes, I have.'], answer: 2, explain: 'Have bilan savolga have bilan javob.' },
  ],
  speaking: {
    question: 'Tell me about your experience.',
    uz: 'Tajribangiz haqida gapirib bering.',
    template: "I have worked as a developer for ___. I have built ___. In my last project, I used ___ and ___. I have written code in ___. I haven't used ___ yet, but I am learning it now.",
    tip: "Umumiy tajriba → I have built. Aniq loyiha yoki vaqt → I used, I built. Raqamlar rost bo'lsin.",
  },
}
