export default {
  day: 33,
  english: 'Past Perfect: had + V3',
  java: 'volatile va deadlock',
  goal: "Muammo haqida hikoya qilganda qaysi ish oldin bo'lganini aniq ko'rsata olasiz.",
  grammar: [
    {
      title: 'Qachon ishlatiladi',
      body: `O'tgan zamonda ikki ish bo'lsa, **oldinroq bo'lgani** uchun. O'zbekcha "… qilib bo'lgan edi".

- *When I opened the log, the server **had stopped**.* (avval server to'xtagan, keyin men logni ochganman)

| Keyingi ish: Past Simple | Oldingi ish: Past Perfect |
|---|---|
| Thread B **asked** for the lock, | but thread A **had** already **taken** it. |`,
    },
    {
      title: 'Tuzilishi',
      body: `**had + V3**, hamma shaxs bilan bir xil

- *The thread **had finished** before we checked it.*
- Inkor: *I **hadn't seen** this error before.*
- Savol: ***Had** it **worked** before the change?*

**already, never, before, by the time** bilan ko'p keladi. Qisqasi: *I'd seen* = *I had seen*.`,
    },
    {
      title: "Ko'p uchraydigan xato",
      body: `❌ *The server had stop.* → ✅ *The server had **stopped**.*

❌ *Yesterday I had fixed a bug.* → ✅ *Yesterday I **fixed** a bug.* Bitta ish bo'lsa, Past Simple yetadi. Past Perfect faqat boshqa o'tgan ishdan **oldin** bo'lgani uchun.`,
    },
  ],
  reading: [
    { en: 'Our app stopped one evening. I **hadn\'t seen** this problem before.', uz: "Bir kuni kechqurun ilovamiz to'xtab qoldi. Bunday muammoni oldin ko'rmagan edim." },
    { en: 'Two threads were waiting for each other. Thread A **had taken** the first lock, and thread B **had taken** the second one.', uz: "Ikki thread bir-birini kutayotgan edi. A thread birinchi lockni, B thread esa ikkinchisini olib bo'lgan edi." },
    { en: 'Then each thread asked for the other lock. This is a deadlock: nobody can continue.', uz: "Keyin har bir thread ikkinchi lockni so'radi. Bu deadlock: hech kim davom eta olmaydi." },
    { en: 'I made a thread dump. It showed which locks each thread **had taken**.', uz: "Thread dump oldim. U har bir thread qaysi lockni olganini ko'rsatdi." },
    { en: 'We **had written** the locks in a different order in two methods. We fixed it by using the same order everywhere.', uz: "Ikki metodda locklarni har xil tartibda yozgan ekanmiz. Hamma joyda bir xil tartib ishlatib tuzatdik." },
    { en: 'We also had another bug. One thread **had changed** a flag, but the other thread didn\'t see the new value.', uz: "Bizda yana bir xato bor edi. Bitta thread flagni o'zgartirgan edi, lekin ikkinchisi yangi qiymatni ko'rmadi." },
    { en: 'The word `volatile` fixed it. With `volatile`, all threads see the last value.', uz: "`volatile` so'zi buni tuzatdi. `volatile` bilan hamma thread oxirgi qiymatni ko'radi." },
    { en: 'But `volatile` is not a lock. It doesn\'t make a counter safe, because adding one is three steps.', uz: "Lekin `volatile` lock emas. U hisoblagichni xavfsiz qilmaydi, chunki bir qo'shish uch qadamdan iborat." },
  ],
  vocab: [
    ['deadlock', "deadlock (o'zaro qulflanib qolish)"],
    ['each other', 'bir-birini'],
    ['to take a lock', 'lockni olish'],
    ['flag', "flag (ha / yo'q belgisi)"],
    ['thread dump', "thread dump (thread'lar holati ro'yxati)"],
    ['to continue', 'davom etish'],
    ['nobody', 'hech kim'],
  ],
  examples: [
    {
      title: 'Deadlock',
      file: 'Main.java',
      code: `public class Main {
    static void work(Object first, Object second) {
        synchronized (first) {
            try {
                Thread.sleep(200);
            } catch (InterruptedException e) {
                return;
            }
            synchronized (second) {
                System.out.println("Done");
            }
        }
    }

    public static void main(String[] args) throws InterruptedException {
        Object lockA = new Object();
        Object lockB = new Object();
        Thread one = new Thread(() -> work(lockA, lockB));
        Thread two = new Thread(() -> work(lockB, lockA));
        one.setDaemon(true);
        two.setDaemon(true);
        one.start();
        two.start();
        one.join(1500);
        System.out.println("Still waiting: " + one.isAlive());
    }
}`,
      output: 'Still waiting: true',
      lines: [
        { en: 'When thread one asked for `lockB`, thread two **had** already **taken** it.', uz: "Birinchi thread `lockB` ni so'raganda, ikkinchisi uni allaqachon olib bo'lgan edi." },
        { en: 'The word `Done` is never printed.', uz: "`Done` so'zi hech qachon chiqmaydi." },
        { en: 'We used `setDaemon` so that the program can end.', uz: "Dastur tugay olishi uchun `setDaemon` ishlatdik." },
      ],
    },
    {
      title: 'Bir xil tartib: deadlock yo\'q',
      file: 'Main.java',
      code: `public class Main {
    static int count = 0;

    static void work(Object first, Object second) {
        synchronized (first) {
            synchronized (second) {
                count++;
            }
        }
    }

    public static void main(String[] args) throws InterruptedException {
        Object lockA = new Object();
        Object lockB = new Object();
        Thread one = new Thread(() -> work(lockA, lockB));
        Thread two = new Thread(() -> work(lockA, lockB));
        one.start();
        two.start();
        one.join();
        two.join();
        System.out.println("Done: " + count);
    }
}`,
      output: 'Done: 2',
      lines: [
        { en: 'Both threads take `lockA` first, so one of them simply waits.', uz: "Ikkala thread ham avval `lockA` ni oladi, shuning uchun bittasi shunchaki kutib turadi." },
      ],
    },
    {
      title: 'volatile',
      file: 'Main.java',
      code: `public class Main {
    static volatile boolean running = true;

    public static void main(String[] args) throws InterruptedException {
        Thread worker = new Thread(() -> {
            while (running) {
                Thread.onSpinWait();
            }
            System.out.println("Worker stopped");
        });
        worker.start();
        Thread.sleep(100);
        running = false;
        worker.join();
        System.out.println("Main is done");
    }
}`,
      output: 'Worker stopped\nMain is done',
      lines: [
        { en: 'The worker stopped after the main thread **had changed** the flag.', uz: "Main thread flagni o'zgartirgandan keyin worker to'xtadi." },
        { en: 'Without `volatile`, the worker might never see the change.', uz: "`volatile` bo'lmasa, worker o'zgarishni hech qachon ko'rmasligi mumkin." },
      ],
    },
  ],
  exercises: [
    { id: 'd33-1', type: 'gap', prompt: "Takrorlash (32-kun). Bo'sh joyga mos predlogni yozing.", text: 'The solution depends ___ the problem.', answers: ['on'] },
    { id: 'd33-2', type: 'gap', prompt: "Fe'lni Past Perfect'da yozing: stop", text: 'When I opened the log, the server ___.', answers: ['had stopped'] },
    { id: 'd33-3', type: 'gap', prompt: "Fe'lni Past Perfect'da yozing: take", text: 'Thread B waited because thread A ___ the lock.', answers: ['had taken'], hint: 'take → took → taken.' },
    { id: 'd33-4', type: 'gap', prompt: "Fe'lni Past Perfect'da inkor qiling: see", text: 'I ___ this error before that day.', answers: ["hadn't seen", 'had not seen'] },
    { id: 'd33-5', type: 'gap', prompt: "Past Simple yoki Past Perfect? Fe'lni yozing: fix", text: 'I ___ this bug yesterday.', answers: ['fixed'], hint: 'Faqat bitta ish bor.' },
    { id: 'd33-6', type: 'order', prompt: 'Gap tuzing.', words: ['The', 'thread', 'had', 'already', 'finished.'] },
    { id: 'd33-7', type: 'translate', prompt: "Inglizchaga tarjima qiling: «Men kelganimda server to'xtab bo'lgan edi.»", answers: ['When I came, the server had stopped', 'The server had stopped when I came', 'When I arrived, the server had stopped', 'The server had stopped when I arrived', 'When I came, the server had already stopped', 'The server had already stopped when I came', 'When I arrived, the server had already stopped', 'The server had already stopped when I arrived'] },
    { id: 'd33-8', type: 'translate', prompt: 'Xatoni tuzatib, gapni qayta yozing: «The other thread had took the lock.»', answers: ['The other thread had taken the lock'] },
    { id: 'd33-9', type: 'code', exact: true, prompt: "Hamma thread flagning oxirgi qiymatini ko'rsin. Bo'sh joyni to'ldiring.", code: 'class Worker {\n    private ___ boolean running = true;\n\n    void stop() {\n        running = false;\n    }\n}', answers: ['volatile'] },
    { id: 'd33-10', type: 'code', prompt: 'Dastur nimani chiqaradi?', code: 'Object lock = new Object();\nsynchronized (lock) {\n    synchronized (lock) {\n        System.out.println("OK");\n    }\n}', answers: ['OK'], hint: "Bitta thread o'zi olgan lockni yana ola oladi. Bu deadlock emas." },
  ],
  quiz: [
    { q: 'What is a deadlock?', options: ['Threads wait for each other forever.', 'A thread is too fast.', 'A lock is deleted.'], answer: 0, explain: "Har biri ikkinchisi olgan lockni kutadi." },
    { q: 'How can we avoid a deadlock?', options: ['Use more locks', 'Make all fields static', 'Take the locks in the same order'], answer: 2, explain: "Yana bir yo'l: tryLock bilan cheklangan vaqt kutish." },
    { q: 'What does volatile do?', options: ['It makes a counter safe.', 'It lets all threads see the last value.', 'It stops a thread.'], answer: 1, explain: "volatile ko'rinishni ta'minlaydi, lekin count++ ni bitta qadamga aylantirmaydi." },
    { q: 'I was late. The meeting ___.', options: ['has started', 'had start', 'had started'], answer: 2, explain: 'Kechikishimdan oldin boshlangan → had + V3.' },
    { q: 'What is best for a shared counter?', options: ['volatile int', 'AtomicInteger', 'A normal int'], answer: 1, explain: '20-kundagi AtomicInteger: o\'qish, qo\'shish va yozish bitta qadam bo\'ladi.' },
    { q: 'He fixed the bug because he ___ the log.', options: ['had read', 'had readed', 'has read'], answer: 0, explain: 'Avval o\'qigan, keyin tuzatgan: had + V3 (read).' },
  ],
  speaking: {
    question: 'What is a deadlock, and how can you avoid it?',
    uz: 'Deadlock nima va undan qanday qochish mumkin?',
    template: "A deadlock is when two threads wait for each other forever. For example, thread A has taken the first lock, and thread B has taken the second one. Now each thread needs the other lock, so nobody can continue. We can avoid it by taking the locks in the same order everywhere. We can also use tryLock with a time limit. To find a deadlock, I would make a thread dump, because it shows which locks each thread has taken.",
    tip: "Avval ta'rif, keyin A va B misoli, oxirida yechim. Shunday voqea bo'lgan bo'lsa, uni Past Perfect bilan hikoya qiling.",
  },
}
