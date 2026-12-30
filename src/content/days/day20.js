export default {
  day: 20,
  english: 'Ikkinchi shart: If + Past, would',
  java: "Thread'lar va race condition",
  goal: "«Shunday bo'lsa, nima qilardingiz?» degan interview savoliga javob bera olasiz.",
  grammar: [
    {
      title: 'Qachon ishlatiladi',
      body: `**Second conditional** hozir haqiqat bo'lmagan yoki tasavvur qilingan holat uchun. O'zbekcha "bo'lsa edi, … qilardim".

| First (14-kun): real | Second: tasavvur |
|---|---|
| If I **have** time, I **will write** tests. | If I **had** more time, I **would write** more tests. |

Interview'da: *What **would** you **do** if the server **stopped**?*`,
    },
    {
      title: 'Tuzilishi',
      body: `**If + Past Simple, … would + fe'l**

- *If two threads **changed** the value, we **would lose** data.*
- Inkor: *If we **didn't use** a lock, it **wouldn't be** safe.*
- to be bilan ko'pincha **were**: *If I **were** you, I **would check** the log.*
- would o'rniga **could** (mumkin edi): *We **could** use a lock.*`,
    },
    {
      title: "Ko'p uchraydigan xato",
      body: `❌ *If I would have time, I would write tests.* → ✅ *If I **had** time, I would write tests.* **if** dan keyin would yo'q.

❌ *I would to check the log.* → ✅ *I would **check** the log.*`,
    },
  ],
  reading: [
    { en: 'A thread is a separate path of work in a program. Many threads can run at the same time.', uz: "Thread dasturdagi alohida ish yo'li. Ko'p thread bir vaqtda ishlashi mumkin." },
    { en: 'If a server **had** only one thread, each user **would wait** for the others.', uz: "Agar serverda faqat bitta thread bo'lsa edi, har bir foydalanuvchi boshqalarni kutardi." },
    { en: 'But threads share objects on the heap, and this can be dangerous.', uz: "Lekin thread'lar heap'dagi obyektlarni birga ishlatadi va bu xavfli bo'lishi mumkin." },
    { en: 'Imagine a counter with the value 5. If two threads **read** it at the same time, both **would see** 5.', uz: "Qiymati 5 bo'lgan hisoblagichni tasavvur qiling. Agar ikki thread uni bir vaqtda o'qisa, ikkalasi ham 5 ni ko'rardi." },
    { en: 'Then both **would write** 6, and we **would lose** one change. This is a race condition.', uz: "Keyin ikkalasi ham 6 yozardi va biz bitta o'zgarishni yo'qotardik. Bu race condition." },
    { en: 'If we **used** `synchronized`, only one thread **would enter** the method at a time.', uz: "Agar `synchronized` ishlatsak, metodga bir vaqtda faqat bitta thread kirardi." },
    { en: 'For a simple counter, I **would choose** `AtomicInteger`.', uz: "Oddiy hisoblagich uchun men `AtomicInteger` ni tanlardim." },
    { en: 'If the object **were** immutable, we **wouldn\'t need** a lock.', uz: "Agar obyekt o'zgarmas bo'lsa edi, bizga lock kerak bo'lmasdi." },
  ],
  vocab: [
    ['thread', 'thread (oqim)'],
    ['at the same time', 'bir vaqtda'],
    ['separate', 'alohida'],
    ['dangerous', 'xavfli'],
    ['to lose', "yo'qotish"],
    ['lock', 'lock (qulf)'],
    ['to imagine', 'tasavvur qilish'],
  ],
  examples: [
    {
      title: 'Birinchi thread',
      file: 'Main.java',
      code: `public class Main {
    public static void main(String[] args) throws InterruptedException {
        Thread thread = new Thread(() -> System.out.println("Hello from a thread"));
        thread.start();
        thread.join();
        System.out.println("Main is done");
    }
}`,
      output: 'Hello from a thread\nMain is done',
      lines: [
        { en: '`start` runs the lambda in a new thread. `join` waits for its end.', uz: "`start` lambdani yangi thread'da ishga tushiradi. `join` uning tugashini kutadi." },
        { en: 'If we **removed** `join`, the order **would not be** certain.', uz: "Agar `join` ni olib tashlasak, tartib aniq bo'lmasdi." },
      ],
    },
    {
      title: 'synchronized',
      file: 'Main.java',
      code: `class Counter {
    private int value = 0;

    synchronized void add() {
        value++;
    }

    synchronized int get() {
        return value;
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Counter counter = new Counter();
        Runnable task = () -> {
            for (int i = 0; i < 10000; i++) {
                counter.add();
            }
        };
        Thread a = new Thread(task);
        Thread b = new Thread(task);
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(counter.get());
    }
}`,
      output: '20000',
      lines: [
        { en: 'If we **removed** `synchronized`, the result **could be** less than 20000.', uz: "Agar `synchronized` ni olib tashlasak, natija 20000 dan kam bo'lishi mumkin edi." },
        { en: '`value++` is not one step: Java reads, adds and writes.', uz: "`value++` bitta qadam emas: Java o'qiydi, qo'shadi va yozadi." },
      ],
    },
    {
      title: 'ExecutorService va AtomicInteger',
      file: 'Main.java',
      code: `import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicInteger;

public class Main {
    public static void main(String[] args) throws InterruptedException {
        AtomicInteger counter = new AtomicInteger();
        ExecutorService pool = Executors.newFixedThreadPool(4);
        for (int i = 0; i < 100; i++) {
            pool.submit(() -> counter.incrementAndGet());
        }
        pool.shutdown();
        pool.awaitTermination(10, TimeUnit.SECONDS);
        System.out.println(counter.get());
    }
}`,
      output: '100',
      lines: [
        { en: 'A thread pool uses 4 threads for 100 tasks. If we **created** 100 threads, it **would use** more memory.', uz: "Thread pool 100 ta vazifa uchun 4 ta thread ishlatadi. Agar 100 ta thread yaratsak, ko'proq xotira ketardi." },
      ],
    },
  ],
  exercises: [
    { id: 'd20-1', type: 'gap', prompt: "Takrorlash (19-kun). Fe'lni to'g'ri shaklda yozing: start", text: 'After ___ the thread, we call join.', answers: ['starting'] },
    { id: 'd20-2', type: 'gap', prompt: "Fe'lni to'g'ri shaklda yozing: have (tasavvur)", text: 'If I ___ more time, I would learn Kotlin.', answers: ['had'] },
    { id: 'd20-3', type: 'gap', prompt: "would bilan yozing: check", text: 'If the server stopped, I ___ the log.', answers: ['would check', "'d check"] },
    { id: 'd20-4', type: 'gap', prompt: "would bilan inkor qiling: be", text: 'If we removed the lock, the code ___ safe.', answers: ["wouldn't be", 'would not be'] },
    { id: 'd20-5', type: 'gap', prompt: "Maslahat: to be ning to'g'ri shaklini yozing.", text: 'If I ___ you, I would use AtomicInteger.', answers: ['were', 'was'] },
    { id: 'd20-6', type: 'order', prompt: 'Savol tuzing.', words: ['What', 'would', 'you', 'do', 'in', 'this', 'situation?'] },
    { id: 'd20-7', type: 'translate', prompt: "Inglizchaga tarjima qiling: «Agar vaqtim bo'lsa edi, test yozardim.»", answers: ['If I had time, I would write tests', 'If I had time, I would write a test', 'If I had time, I would write the test', 'I would write tests if I had time', 'I would write a test if I had time'] },
    { id: 'd20-8', type: 'translate', prompt: 'Xatoni tuzatib, gapni qayta yozing: «If I would know the answer, I would tell you.»', answers: ['If I knew the answer, I would tell you'], hint: 'know → knew.' },
    { id: 'd20-9', type: 'code', exact: true, prompt: "Metodga bir vaqtda faqat bitta thread kirsin. Bo'sh joyni to'ldiring.", code: 'class Counter {\n    private int value = 0;\n\n    ___ void add() {\n        value++;\n    }\n}', answers: ['synchronized'] },
    { id: 'd20-10', type: 'code', prompt: 'Dastur nimani chiqaradi?', code: 'Thread t = new Thread(() -> System.out.print("A"));\nt.start();\nt.join();\nSystem.out.print("B");', answers: ['AB'], hint: 'join thread tugashini kutadi.' },
  ],
  quiz: [
    { q: 'If I ___ the answer, I would tell you.', options: ['know', 'knew', 'would know'], answer: 1, explain: 'If + Past Simple.' },
    { q: 'What is a race condition?', options: ['Threads change shared data at the same time, and the result can be wrong.', 'A program is very fast.', 'A loop never ends.'], answer: 0, explain: "Natija thread'larning qaysi tartibda ishlashiga bog'liq bo'lib qoladi." },
    { q: 'What does join do?', options: ['It starts a thread.', 'It deletes a thread.', 'It waits until a thread ends.'], answer: 2, explain: 'start boshlaydi, join tugashini kutadi.' },
    { q: 'What would you do if the test ___?', options: ['fails', 'failed', 'would fail'], answer: 1, explain: 'would you do … if + Past Simple.' },
    { q: 'What does synchronized do?', options: ['It lets only one thread enter at a time.', 'It makes the code faster.', 'It creates a new thread.'], answer: 0, explain: "Bitta obyektning synchronized metodlariga bir vaqtda faqat bitta thread kiradi." },
    { q: 'Why do we use a thread pool?', options: ['To store strings', 'To stop all exceptions', 'To use the same threads for many tasks'], answer: 2, explain: "Pool tayyor thread'larni qayta ishlatadi, har vazifaga yangisi yaratilmaydi." },
  ],
  speaking: {
    question: 'What would you do if two threads changed the same data?',
    uz: "Ikki thread bir xil ma'lumotni o'zgartirsa, nima qilardingiz?",
    template: 'This problem is called a race condition. If two threads changed the same value at the same time, we could lose data. First, I would check if they really need to share it. If the object were immutable, there would be no problem. For a simple counter, I would use AtomicInteger. For more difficult code, I would use synchronized or a lock.',
    tip: "«What would you do if …» savoliga I would … bilan javob bering, I will emas. Yechimni soddasidan murakkabiga qarab ayting.",
  },
}
