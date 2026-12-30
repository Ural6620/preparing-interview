export default {
  day: 34,
  english: 'Kelasi zamonda: as soon as, when, until, by the time',
  java: 'CompletableFuture',
  goal: "Biror ish tugagach nima bo'lishini to'g'ri zamonda ayta olasiz.",
  grammar: [
    {
      title: 'Qachon ishlatiladi',
      body: `Kelajakdagi ikki ishni bog'lash uchun:

| So'z | Ma'nosi | Misol |
|---|---|---|
| **as soon as** | …ishi bilan | **As soon as** it is ready, I will call you. |
| **when / once** | …ganda, …gach | **When** the task ends, we will print the result. |
| **until** | …guncha | We will wait **until** it ends. |
| **by the time** | …guncha allaqachon | **By the time** you come, it will be ready. |`,
    },
    {
      title: 'Tuzilishi',
      body: `Bu so'zlardan keyin **Present Simple** keladi, **will** esa faqat ikkinchi qismda:

- *As soon as the data **arrives**, we **will show** it.*
- *We **will show** it as soon as the data **arrives**.* (o'rtada vergul yo'q)
- *I **won't start** until you **say** yes.*

14-kundagi **if** qoidasi bilan bir xil: *If it **works**, we **will** use it.*`,
    },
    {
      title: "Ko'p uchraydigan xato",
      body: `❌ *When the task will end, I will call you.* → ✅ *When the task **ends**, I will call you.*

❌ *We will wait until it will be ready.* → ✅ *We will wait until it **is** ready.*

**if** va **when** farqi: *If it fails* (balki), *When it ends* (aniq tugaydi).`,
    },
  ],
  reading: [
    { en: 'Imagine a page that needs a user and a list of orders. Each request takes one second.', uz: "User va buyurtmalar ro'yxati kerak bo'lgan sahifani tasavvur qiling. Har bir so'rov bir soniya oladi." },
    { en: 'If we call them one by one, the user **will wait** two seconds.', uz: "Ularni birma-bir chaqirsak, foydalanuvchi ikki soniya kutadi." },
    { en: 'With `CompletableFuture`, both tasks start at the same time. **When** both **end**, we **will have** the page after about one second.', uz: "`CompletableFuture` bilan ikkala vazifa bir vaqtda boshlanadi. Ikkalasi tugagach, sahifa taxminan bir soniyada tayyor bo'ladi." },
    { en: 'A `CompletableFuture` is like a promise: the result isn\'t ready now, but it will come later.', uz: "`CompletableFuture` va'daga o'xshaydi: natija hozir tayyor emas, lekin keyin keladi." },
    { en: '`supplyAsync` starts a task in another thread. The main thread doesn\'t wait.', uz: "`supplyAsync` vazifani boshqa thread'da boshlaydi. Main thread kutmaydi." },
    { en: '**As soon as** the result **is** ready, `thenApply` **will change** it.', uz: "Natija tayyor bo'lishi bilan `thenApply` uni o'zgartiradi." },
    { en: '`thenCombine` **will wait until** both results **are** ready.', uz: "`thenCombine` ikkala natija tayyor bo'lguncha kutadi." },
    { en: 'If a task fails, `exceptionally` will return another value. `join` waits for the final result.', uz: "Vazifa xato bilan tugasa, `exceptionally` boshqa qiymat qaytaradi. `join` yakuniy natijani kutadi." },
  ],
  vocab: [
    ['request', "so'rov"],
    ['promise', "va'da"],
    ['one by one', 'birma-bir'],
    ['as soon as', '…ishi bilan'],
    ['to combine', 'birlashtirish'],
    ['to fail', 'xato bilan tugash'],
    ['asynchronous', "asinxron (kutib turmasdan bajariladigan)"],
  ],
  examples: [
    {
      title: 'supplyAsync va thenApply',
      file: 'Main.java',
      code: `import java.util.concurrent.CompletableFuture;

public class Main {
    static String loadName() {
        return "ali";
    }

    public static void main(String[] args) {
        CompletableFuture<String> future = CompletableFuture
                .supplyAsync(() -> loadName())
                .thenApply(name -> name.toUpperCase());

        System.out.println("The task is started");
        System.out.println(future.join());
    }
}`,
      output: 'The task is started\nALI',
      lines: [
        { en: '`loadName` runs in another thread. **As soon as** it **ends**, `thenApply` gets the name.', uz: "`loadName` boshqa thread'da ishlaydi. U tugashi bilan `thenApply` ismni oladi." },
        { en: '`join` waits **until** the result **is** ready.', uz: "`join` natija tayyor bo'lguncha kutadi." },
      ],
    },
    {
      title: 'Ikki vazifa birga',
      file: 'Main.java',
      code: `import java.util.concurrent.CompletableFuture;

public class Main {
    static int loadPrice() {
        return 100;
    }

    static int loadDelivery() {
        return 20;
    }

    public static void main(String[] args) {
        CompletableFuture<Integer> price = CompletableFuture.supplyAsync(() -> loadPrice());
        CompletableFuture<Integer> delivery = CompletableFuture.supplyAsync(() -> loadDelivery());

        int total = price.thenCombine(delivery, (a, b) -> a + b).join();
        System.out.println("Total: " + total);
    }
}`,
      output: 'Total: 120',
      lines: [
        { en: 'The second task doesn\'t wait **until** the first one **ends**.', uz: "Ikkinchi vazifa birinchisi tugashini kutmaydi." },
        { en: '**When** both prices **are** ready, `thenCombine` adds them.', uz: "Ikkala narx tayyor bo'lganda `thenCombine` ularni qo'shadi." },
      ],
    },
    {
      title: 'Xato bo\'lsa: exceptionally',
      file: 'Main.java',
      code: `import java.util.concurrent.CompletableFuture;

public class Main {
    static String loadName() {
        throw new IllegalStateException("The service is down");
    }

    public static void main(String[] args) {
        String name = CompletableFuture
                .supplyAsync(() -> loadName())
                .exceptionally(error -> "Guest")
                .join();
        System.out.println("Hello, " + name);
    }
}`,
      output: 'Hello, Guest',
      lines: [
        { en: 'The task failed, so `exceptionally` returned `Guest`.', uz: "Vazifa xato bilan tugadi, shuning uchun `exceptionally` `Guest` qaytardi." },
        { en: 'Without it, `join` would throw an exception.', uz: "Usiz `join` exception tashlardi." },
      ],
    },
  ],
  exercises: [
    { id: 'd34-1', type: 'gap', prompt: "Takrorlash (33-kun). Fe'lni Past Perfect'da yozing: finish", text: 'When we checked the task, it ___.', answers: ['had finished'] },
    { id: 'd34-2', type: 'gap', prompt: "Fe'lni to'g'ri shaklda yozing: arrive", text: 'As soon as the data ___, we will show it.', answers: ['arrives'], hint: "as soon as dan keyin will yo'q." },
    { id: 'd34-3', type: 'gap', prompt: "Fe'lni kelasi zamonda yozing: call", text: 'When the build ends, I ___ you.', answers: ['will call', "'ll call"] },
    { id: 'd34-4', type: 'gap', prompt: 'until yoki when?', text: 'We will wait ___ both tasks end.', answers: ['until'] },
    { id: 'd34-5', type: 'gap', prompt: 'if yoki when?', text: "I am not sure about it, but ___ the task fails, we will return Guest.", answers: ['if'], hint: 'Bu aniq emas, balki.' },
    { id: 'd34-6', type: 'order', prompt: 'Gap tuzing (We bilan boshlang).', words: ['We', 'will', 'wait', 'until', 'it', 'is', 'ready.'] },
    { id: 'd34-7', type: 'translate', prompt: "Inglizchaga tarjima qiling (when bilan): «Vazifa tugaganda men sizga yozaman.»", answers: ['When the task ends, I will write to you', 'I will write to you when the task ends', 'When the task ends, I will write you', 'I will write you when the task ends', 'When the task finishes, I will write to you', 'I will write to you when the task finishes', 'When the task ends, I will text you', 'I will text you when the task ends', 'When the task is finished, I will write to you', 'When the task is done, I will write to you'] },
    { id: 'd34-8', type: 'translate', prompt: 'Xatoni tuzatib, gapni qayta yozing: «When the test will end, I will tell you.»', answers: ['When the test ends, I will tell you'] },
    { id: 'd34-9', type: 'code', exact: true, prompt: "Vazifani boshqa thread'da boshlang va natijasini oling. Metod nomini yozing.", code: 'CompletableFuture<Integer> future =\n        CompletableFuture.___(() -> 5);\nSystem.out.println(future.join());', answers: ['supplyAsync'], hint: 'runAsync natija qaytarmaydi.' },
    { id: 'd34-10', type: 'code', prompt: 'Dastur nimani chiqaradi?', code: 'int result = CompletableFuture\n        .supplyAsync(() -> 5)\n        .thenApply(n -> n * 2)\n        .thenApply(n -> n + 1)\n        .join();\nSystem.out.println(result);', answers: ['11'] },
  ],
  quiz: [
    { q: 'What does supplyAsync do?', options: ['It stops the main thread.', 'It starts a task in another thread.', 'It sorts the results.'], answer: 1, explain: "Pool berilmasa, umumiy ForkJoinPool thread'lari ishlatiladi." },
    { q: 'As soon as it ___ ready, I will send it.', options: ['is', 'will be', 'was'], answer: 0, explain: 'as soon as + Present Simple.' },
    { q: 'What does thenCombine need?', options: ['Only one future', 'A list of threads', 'The results of two futures'], answer: 2, explain: 'Ikkala natija tayyor bo\'lganda ularni birlashtiradi.' },
    { q: 'What does join do?', options: ['It waits for the result.', 'It starts a new task.', 'It deletes the future.'], answer: 0, explain: "Natija tayyor bo'lguncha kutib, uni qaytaradi." },
    { q: "I won't leave until the tests ___.", options: ['will pass', 'passed', 'pass'], answer: 2, explain: 'until + Present Simple.' },
    { q: 'Two tasks take one second each and run at the same time. How long do we wait?', options: ['About two seconds', 'About one second', 'About four seconds'], answer: 1, explain: "Parallel ishlasa, eng uzun vazifa vaqti ketadi." },
  ],
  speaking: {
    question: 'What is CompletableFuture, and why do we use it?',
    uz: 'CompletableFuture nima va u nega kerak?',
    template: "A CompletableFuture is a result that will be ready later. We use it to run tasks in other threads, so that the main thread doesn't have to wait. For example, a page needs a user and a list of orders. We start both requests at the same time. When both results are ready, we combine them by using thenCombine. This is faster than calling them one by one. If a task fails, exceptionally will return a default value.",
    tip: "Bitta sahifa va ikki so'rov misolini ushlab turing: nega kerakligi shundan darrov tushunarli bo'ladi.",
  },
}
