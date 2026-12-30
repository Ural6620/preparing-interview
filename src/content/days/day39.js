export default {
  day: 39,
  english: 'Uchinchi shart: If + had V3, would have V3',
  java: 'Tranzaksiya: @Transactional',
  goal: "O'tgan voqea boshqacha bo'lganida nima bo'lishini ayta olasiz.",
  grammar: [
    {
      title: 'Qachon ishlatiladi',
      body: `**Third conditional** o'tib ketgan, endi o'zgartirib bo'lmaydigan ish haqida. O'zbekcha "… qilganimizda, … bo'lardi".

| Second (20-kun): hozir, tasavvur | Third: o'tgan, endi kech |
|---|---|
| If we **used** a transaction, it **would be** safe. | If we **had used** a transaction, we **wouldn't have lost** the money. |

Aslida: tranzaksiya ishlatilmagan va pul yo'qolgan.`,
    },
    {
      title: 'Tuzilishi',
      body: `**If + had + V3, … would have + V3**

- *If I **had written** a test, I **would have found** the bug.*
- Inkor: *If we **hadn't checked** the log, we **wouldn't have seen** it.*
- Savol: *What **would** you **have done**?*
- **could have** ham bo'ladi: *We **could have lost** more data.*

33-kundagi **had + V3** va 30-kundagi **have + V3** shu yerda birlashadi.`,
    },
    {
      title: "Ko'p uchraydigan xato",
      body: `❌ *If I would have tested it, …* → ✅ *If I **had tested** it, …* if qismida would yo'q.

❌ *If I had tested it, I would found the bug.* → ✅ *… I would **have** found the bug.*`,
    },
  ],
  reading: [
    { en: 'Last year we had a serious bug. A user sent 30 dollars, and the app took the money from the first account.', uz: "O'tgan yili jiddiy xatomiz bor edi. User 30 dollar yubordi va ilova pulni birinchi hisobdan yechdi." },
    { en: 'Then there was an exception, and the second account got nothing. The money was lost.', uz: "Keyin exception bo'ldi va ikkinchi hisobga hech narsa tushmadi. Pul yo'qoldi." },
    { en: '**If** we **had used** a transaction, this **wouldn\'t have happened**.', uz: "Agar tranzaksiya ishlatganimizda, bu sodir bo'lmasdi." },
    { en: 'A transaction is a group of steps. All of them work, or none of them works.', uz: "Tranzaksiya qadamlar guruhi. Ularning hammasi ishlaydi yoki hech biri ishlamaydi." },
    { en: 'With a transaction, the database **would have cancelled** the first step. This is called a rollback.', uz: "Tranzaksiya bo'lganida baza birinchi qadamni bekor qilgan bo'lardi. Bu rollback deb ataladi." },
    { en: 'In Spring, we add `@Transactional` to a method. If the method ends well, Spring saves everything. This is a commit.', uz: "Spring'da metodga `@Transactional` qo'shamiz. Metod yaxshi tugasa, Spring hammasini saqlaydi. Bu commit." },
    { en: 'By default, Spring makes a rollback only for unchecked exceptions. For checked ones, we use `rollbackFor`.', uz: "Odatda Spring faqat unchecked exceptionlar uchun rollback qiladi. Checked uchun `rollbackFor` ishlatamiz." },
    { en: 'There is one more trap. If a method calls another method of the same class, `@Transactional` on the second one doesn\'t work.', uz: "Yana bitta tuzoq bor. Metod o'sha klassning boshqa metodini chaqirsa, ikkinchisidagi `@Transactional` ishlamaydi." },
  ],
  vocab: [
    ['transaction', "tranzaksiya (bo'linmas amallar guruhi)"],
    ['account', 'hisob'],
    ['to cancel', 'bekor qilish'],
    ['rollback', "rollback (o'zgarishlarni qaytarish)"],
    ['commit', "commit (o'zgarishlarni saqlash)"],
    ['serious', 'jiddiy'],
    ['trap', 'tuzoq'],
  ],
  examples: [
    {
      title: "Tranzaksiyasiz: pul yo'qoladi",
      file: 'TransferService.java',
      code: `import org.springframework.stereotype.Service;

@Service
public class TransferService {
    private final AccountRepository accounts;

    public TransferService(AccountRepository accounts) {
        this.accounts = accounts;
    }

    public void transfer(Long fromId, Long toId, int amount) {
        Account from = accounts.findById(fromId).orElseThrow();
        from.setBalance(from.getBalance() - amount);
        accounts.save(from);

        Account to = accounts.findById(toId).orElseThrow();
        to.setBalance(to.getBalance() + amount);
        accounts.save(to);
    }
}`,
      output: "Balance before: 100\ntransfer(1, 99, 30) -> NoSuchElementException\nBalance after: 70",
      lines: [
        { en: 'There is no account 99, so the second step failed. But the first `save` was already in the database.', uz: "99-hisob yo'q, shuning uchun ikkinchi qadam ishlamadi. Lekin birinchi `save` allaqachon bazada edi." },
        { en: '**If** we **had checked** both accounts first, we **would have seen** the problem.', uz: "Agar avval ikkala hisobni tekshirganimizda, muammoni ko'rgan bo'lardik." },
      ],
    },
    {
      title: '@Transactional bilan',
      file: 'SafeTransferService.java',
      code: `import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class SafeTransferService {
    private final AccountRepository accounts;

    public SafeTransferService(AccountRepository accounts) {
        this.accounts = accounts;
    }

    @Transactional
    public void transfer(Long fromId, Long toId, int amount) {
        Account from = accounts.findById(fromId).orElseThrow();
        from.setBalance(from.getBalance() - amount);
        accounts.save(from);

        Account to = accounts.findById(toId).orElseThrow();
        to.setBalance(to.getBalance() + amount);
        accounts.save(to);
    }
}`,
      output: "Balance before: 100\ntransfer(1, 99, 30) -> NoSuchElementException\nBalance after: 100",
      lines: [
        { en: 'The exception is the same, but Spring made a rollback. The money is safe.', uz: "Exception o'sha-o'sha, lekin Spring rollback qildi. Pul joyida." },
      ],
    },
    {
      title: 'Checked exception va rollbackFor',
      file: 'PaymentService.java',
      code: `import java.io.IOException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class PaymentService {
    private final AccountRepository accounts;

    public PaymentService(AccountRepository accounts) {
        this.accounts = accounts;
    }

    @Transactional
    public void payWithoutRule(Long id) throws IOException {
        accounts.findById(id).orElseThrow().setBalance(0);
        throw new IOException("The bank is down");
    }

    @Transactional(rollbackFor = IOException.class)
    public void payWithRule(Long id) throws IOException {
        accounts.findById(id).orElseThrow().setBalance(0);
        throw new IOException("The bank is down");
    }
}`,
      output: "Balance before: 100\npayWithRule(1) -> IOException\nBalance after: 100\n\nBalance before: 100\npayWithoutRule(1) -> IOException\nBalance after: 0",
      lines: [
        { en: '`IOException` is checked. Without `rollbackFor`, Spring saved the change.', uz: "`IOException` checked. `rollbackFor` bo'lmagani uchun Spring o'zgarishni saqladi." },
        { en: 'We don\'t call `save` here. In a transaction, JPA sees the change itself.', uz: "Bu yerda `save` chaqirmaymiz. Tranzaksiya ichida JPA o'zgarishni o'zi ko'radi." },
      ],
    },
  ],
  exercises: [
    { id: 'd39-1', type: 'gap', prompt: 'Takrorlash (38-kun). Mos predlogni yozing.', text: 'This service is responsible ___ payments.', answers: ['for'] },
    { id: 'd39-2', type: 'gap', prompt: "Fe'lni to'g'ri shaklda yozing: use (o'tgan, endi kech)", text: 'If we ___ a transaction, the money would have been safe.', answers: ['had used'] },
    { id: 'd39-3', type: 'gap', prompt: "Fe'lni to'g'ri shaklda yozing: find", text: 'If I had written a test, I ___ the bug.', answers: ['would have found', "would've found"] },
    { id: 'd39-4', type: 'gap', prompt: "Inkor shaklda yozing: happen", text: 'If you had checked the log, this ___.', answers: ["wouldn't have happened", 'would not have happened'] },
    { id: 'd39-5', type: 'gap', prompt: "Ikkinchi shartmi yoki uchinchimi? Fe'lni yozing: have", text: 'If I ___ time now, I would help you.', answers: ['had'], hint: 'now: hozirgi tasavvur, 20-kun.' },
    { id: 'd39-6', type: 'order', prompt: 'Savol tuzing.', words: ['What', 'would', 'you', 'have', 'done?'] },
    { id: 'd39-7', type: 'translate', prompt: "Inglizchaga tarjima qiling: «Agar men kodni tekshirganimda, xatoni topgan bo'lardim.»", answers: ['If I had checked the code, I would have found the bug', 'If I had checked the code, I would have found the error', 'If I had checked the code, I would have found the mistake', 'If I had tested the code, I would have found the bug', 'I would have found the bug if I had checked the code', 'I would have found the error if I had checked the code', 'I would have found the mistake if I had checked the code', 'I would have found the bug if I had tested the code'] },
    { id: 'd39-8', type: 'translate', prompt: 'Xatoni tuzatib, gapni qayta yozing: «If I would have known, I would have helped you.»', answers: ['If I had known, I would have helped you'] },
    { id: 'd39-9', type: 'code', exact: true, prompt: "Ikkala qadam ham ishlasin yoki hech biri ishlamasin. Annotatsiyani yozing.", code: '___\npublic void createOrder(Order order) {\n    orders.save(order);\n    payments.save(new Payment(order));\n}', answers: ['@Transactional'] },
    { id: 'd39-10', type: 'code', prompt: "Metoddan oldin 1-hisobda 100 bor edi. Xatodan keyin bazada qancha qoladi?", code: '@Transactional\npublic void take(Long id) {\n    Account account = accounts.findById(id).orElseThrow();\n    account.setBalance(account.getBalance() - 40);\n    accounts.save(account);\n    throw new IllegalStateException("Error");\n}', answers: ['100'], hint: 'IllegalStateException unchecked → rollback.' },
  ],
  quiz: [
    { q: 'What is a transaction?', options: ['A group of steps: all work or none works', 'A fast query', 'A copy of a table'], answer: 0, explain: "Bu atomicity, ACID'dagi A harfi." },
    { q: 'When does Spring make a rollback by default?', options: ['For every exception', 'For checked exceptions', 'For unchecked exceptions'], answer: 2, explain: "RuntimeException va Error uchun. Checked uchun rollbackFor kerak." },
    { q: 'If we ___ the code, we would have found it.', options: ['would have tested', 'had tested', 'tested'], answer: 1, explain: "If + had + V3." },
    { q: 'A method calls another @Transactional method of the same class. What happens?', options: ['There are always two transactions.', "The code doesn't compile.", "The second annotation doesn't work."], answer: 2, explain: "@Transactional proxy orqali ishlaydi, klass ichidagi chaqiruv esa proxydan o'tmaydi." },
    { q: 'What is a commit?', options: ['The changes are saved.', 'The changes are cancelled.', 'The table is deleted.'], answer: 0, explain: 'commit: saqlash, rollback: bekor qilish.' },
    { q: 'I would have ___ you, but my phone was off.', options: ['call', 'called', 'calling'], answer: 1, explain: 'would have + V3.' },
  ],
  speaking: {
    question: 'What does @Transactional do, and when do you use it?',
    uz: '@Transactional nima qiladi va uni qachon ishlatasiz?',
    template: "It puts all the steps of a method in one transaction. All of them work, or none of them works. I use it when a method changes more than one thing. For example, we take money from one account and add it to another. If there is an exception, Spring makes a rollback, so no money is lost. By default, this works only for unchecked exceptions. For checked ones, I use rollbackFor. Also, it doesn't work if we call the method from the same class.",
    tip: "Pul o'tkazish misoli eng tushunarlisi. Oxiridagi ikki tuzoq (checked exception va o'sha klassdan chaqirish) tajribangizni ko'rsatadi.",
  },
}
