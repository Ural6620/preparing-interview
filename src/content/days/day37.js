export default {
  day: 37,
  english: "ask / tell / want + kimdir + to, say that",
  java: 'REST API va controller',
  goal: "Kim kimdan nima so'raganini va nima deb javob berganini ayta olasiz.",
  grammar: [
    {
      title: 'Qachon ishlatiladi',
      body: `Birovning iltimosi, buyrug'i yoki gapini yetkazish uchun:

| Shakl | Ma'nosi | Misol |
|---|---|---|
| **ask + kim + to** | iltimos qilish, so'rash | The client **asks the server to return** a task. |
| **tell + kim + to** | aytish, buyurish | The code **tells the client to wait**. |
| **want + kim + to** | …ishini xohlash | We **want the server to save** it. |
| **say (that) + gap** | …deb aytish | The server **says that** there is no task. |
| **tell + kim + that** | kimgadir …deb aytish | It **tells us that** the request is wrong. |`,
    },
    {
      title: 'Tuzilishi',
      body: `- **ask / tell / want + kim + to + fe'l**: *My team lead **asked me to write** an API.*
- Inkor: **not to**: *He **told me not to change** it.*
- **say** dan keyin odam kelmaydi, **tell** dan keyin albatta keladi: *She **said** that… / She **told me** that…*
- O'tgan zamonda gap ham bir qadam orqaga suriladi: *"It **is** ready." → He said that it **was** ready.*`,
    },
    {
      title: "Ko'p uchraydigan xato",
      body: `❌ *He said me that it works.* → ✅ *He **told me** that it works.*

❌ *I want that you check it.* → ✅ *I want **you to check** it.*

❌ *She asked me to not change it.* → ✅ *She asked me **not to** change it.*`,
    },
  ],
  reading: [
    { en: 'A REST API lets programs talk by using HTTP. The client sends a request, and the server sends a response.', uz: "REST API dasturlarga HTTP orqali gaplashish imkonini beradi. Klient so'rov, server esa javob yuboradi." },
    { en: 'Each thing has its own address, for example, `/tasks/5`. The HTTP method **tells the server what to do**.', uz: "Har bir narsaning o'z manzili bor, masalan `/tasks/5`. HTTP metodi serverga nima qilishni aytadi." },
    { en: 'With GET, the client **asks the server to return** data. With POST, it **asks the server to create** something.', uz: "GET bilan klient serverdan ma'lumot qaytarishni so'raydi. POST bilan biror narsa yaratishni so'raydi." },
    { en: 'PUT **asks it to replace** the data, and DELETE **asks it to remove** the data.', uz: "PUT ma'lumotni almashtirishni, DELETE esa o'chirishni so'raydi." },
    { en: 'The status code **tells the client that** everything is fine or something is wrong.', uz: "Status kodi klientga hammasi joyida yoki nimadir noto'g'ri ekanini aytadi." },
    { en: '200 **says that** the request worked. 201 **says that** the server created something.', uz: "200 so'rov ishlaganini aytadi. 201 server biror narsa yaratganini aytadi." },
    { en: '400 **tells us that** our request is wrong. 404 **says that** there is no such thing. 500 means an error on the server.', uz: "400 so'rovimiz noto'g'riligini aytadi. 404 bunday narsa yo'qligini aytadi. 500 serverdagi xatoni bildiradi." },
    { en: 'In Spring, a class with `@RestController` handles requests. Spring changes our objects to JSON.', uz: "Spring'da so'rovlarga `@RestController` bor klass ishlov beradi. Spring obyektlarimizni JSON'ga aylantiradi." },
  ],
  vocab: [
    ['request', "so'rov"],
    ['response', 'javob'],
    ['client', "klient (so'rov yuboruvchi)"],
    ['status code', 'status kodi'],
    ['endpoint', 'endpoint (API manzili)'],
    ['to handle', 'ishlov berish'],
    ['request body', "so'rov tanasi (ichidagi ma'lumot)"],
  ],
  examples: [
    {
      title: 'Birinchi endpoint',
      file: 'HelloController.java',
      code: `import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HelloController {
    @GetMapping("/hello")
    public String hello(@RequestParam String name) {
        return "Hello, " + name + "!";
    }
}`,
      output: 'GET /hello?name=Ali\n200\nHello, Ali!',
      lines: [
        { en: '`@GetMapping` **tells Spring to call** this method for `/hello`.', uz: "`@GetMapping` Spring'ga `/hello` uchun shu metodni chaqirishni aytadi." },
        { en: '`@RequestParam` takes `name` from the address.', uz: "`@RequestParam` `name` ni manzildan oladi." },
      ],
    },
    {
      title: 'GET va POST',
      file: 'TaskController.java',
      code: `import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

record NewTask(String title) {
}

record Task(long id, String title) {
}

@RestController
@RequestMapping("/tasks")
public class TaskController {
    private final Map<Long, Task> tasks = new ConcurrentHashMap<>();
    private final AtomicLong nextId = new AtomicLong(1);

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Task create(@RequestBody NewTask body) {
        Task task = new Task(nextId.getAndIncrement(), body.title());
        tasks.put(task.id(), task);
        return task;
    }

    @GetMapping("/{id}")
    public ResponseEntity<Task> get(@PathVariable long id) {
        Task task = tasks.get(id);
        if (task == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(task);
    }
}`,
      output: 'POST /tasks {"title":"Learn Spring"}\n201\n{"id":1,"title":"Learn Spring"}\n\nGET /tasks/1\n200\n{"id":1,"title":"Learn Spring"}\n\nGET /tasks/99\n404',
      lines: [
        { en: 'The client **asks the server to create** a task. The server **says that** it is created: 201.', uz: "Klient serverdan vazifa yaratishni so'raydi. Server u yaratilganini aytadi: 201." },
        { en: '`@RequestBody` reads JSON, and `@PathVariable` takes the id from the address.', uz: "`@RequestBody` JSON'ni o'qiydi, `@PathVariable` esa id ni manzildan oladi." },
        { en: 'Many threads use one controller, so we use a `ConcurrentHashMap` and an `AtomicLong`.', uz: "Bitta controllerni ko'p thread ishlatadi, shuning uchun `ConcurrentHashMap` va `AtomicLong` olamiz." },
      ],
    },
    {
      title: "Noto'g'ri so'rov: 400",
      file: 'UserController.java',
      code: `import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

record NewUser(@NotBlank String name, @Min(18) int age) {
}

@RestController
public class UserController {
    @PostMapping("/users")
    public String create(@Valid @RequestBody NewUser user) {
        return "Created: " + user.name();
    }
}`,
      output: 'POST /users {"name":"Ali","age":25}\n200\nCreated: Ali\n\nPOST /users {"name":"","age":25}\n400',
      lines: [
        { en: '`@Valid` **tells Spring to check** the rules before calling the method.', uz: "`@Valid` Spring'ga metodni chaqirishdan oldin qoidalarni tekshirishni aytadi." },
        { en: 'The name is empty, so the server **tells the client that** the request is wrong.', uz: "Ism bo'sh, shuning uchun server klientga so'rov noto'g'riligini aytadi." },
      ],
    },
  ],
  exercises: [
    { id: 'd37-1', type: 'gap', prompt: "Takrorlash (36-kun). «Qidiradi» so'zini yozing (look …).", text: 'Spring ___ the right method for each request.', answers: ['looks for'] },
    { id: 'd37-2', type: 'gap', prompt: "Fe'lni to'g'ri shaklda yozing: return", text: 'The client asks the server ___ a list.', answers: ['to return'] },
    { id: 'd37-3', type: 'gap', prompt: 'says yoki tells?', text: 'The status code ___ us that the request is wrong.', answers: ['tells'], hint: 'Keyin odam (us) turibdi.' },
    { id: 'd37-4', type: 'gap', prompt: 'said yoki told?', text: 'He ___ that the API was ready.', answers: ['said'] },
    { id: 'd37-5', type: 'gap', prompt: "Inkor shaklda yozing: change", text: 'My team lead told me ___ this endpoint. Other teams use it.', answers: ['not to change'] },
    { id: 'd37-6', type: 'order', prompt: 'Gap tuzing (I bilan boshlang).', words: ['I', 'want', 'you', 'to', 'check', 'this', 'code.'] },
    { id: 'd37-7', type: 'translate', prompt: "Inglizchaga tarjima qiling: «U mendan test yozishni so'radi. (she)»", answers: ['She asked me to write a test', 'She asked me to write tests', 'She asked me to write the test'] },
    { id: 'd37-8', type: 'translate', prompt: 'Xatoni tuzatib, gapni qayta yozing: «He said me that it is ready.»', answers: ['He told me that it is ready', 'He told me that it was ready', 'He told me it was ready', 'He told me it is ready', 'He said that it was ready', 'He said that it is ready'] },
    { id: 'd37-9', type: 'code', exact: true, prompt: "id ni manzildan (/users/5) olish kerak. Annotatsiyani yozing.", code: '@GetMapping("/users/{id}")\npublic String get(___ long id) {\n    return "User " + id;\n}', answers: ['@PathVariable'], hint: "@RequestParam ?id=5 uchun." },
    { id: 'd37-10', type: 'code', prompt: "5-buyurtmani olish uchun qaysi manzilga GET yuboriladi? (/ bilan boshlang)", code: '@RestController\n@RequestMapping("/api/orders")\npublic class OrderController {\n    @GetMapping("/{id}")\n    public String get(@PathVariable long id) {\n        return "Order " + id;\n    }\n}', answers: ['/api/orders/5', 'GET /api/orders/5'] },
  ],
  quiz: [
    { q: 'Which method asks the server to create something?', options: ['GET', 'DELETE', 'POST'], answer: 2, explain: 'GET olish, POST yaratish, PUT almashtirish, DELETE o\'chirish.' },
    { q: 'What does 404 say?', options: ['There is no such thing.', 'Everything is fine.', 'The server is slow.'], answer: 0, explain: "404 Not Found: bunday manzil yoki ma'lumot yo'q." },
    { q: 'I want ___ this bug.', options: ['that you fix', 'you to fix', 'you fix'], answer: 1, explain: "want + kim + to + fe'l." },
    { q: 'What does @RequestBody do?', options: ['It reads JSON from the request.', 'It takes the id from the address.', 'It sends an email.'], answer: 0, explain: "JSON Java obyektiga aylantiriladi." },
    { q: 'She ___ me that the server was down.', options: ['said', 'told', 'asked to'], answer: 1, explain: 'Keyin odam bor (me) → told.' },
    { q: 'What is the difference between @Controller and @RestController?', options: ['They are the same.', '@Controller is only for tests.', '@RestController also has @ResponseBody.'], answer: 2, explain: "@RestController natijani sahifa nomi emas, javobning o'zi (JSON) deb biladi." },
  ],
  speaking: {
    question: 'What is a REST API, and how do you create one in Spring?',
    uz: 'REST API nima va uni Spring\'da qanday yaratasiz?',
    template: "A REST API lets programs talk by using HTTP. Each thing has its own address, and the HTTP method tells the server what to do. For example, GET asks the server to return data, and POST asks it to create something. The status code tells the client if the request worked. In Spring, I write a class with @RestController and use GetMapping or PostMapping for each method. Spring changes my objects to JSON. I also use @Valid to check the request.",
    tip: "Umumiy ta'rifdan aniq kodga o'ting: REST nima → metodlar → status kodlari → Spring annotatsiyalari.",
  },
}
