export default {
  day: 38,
  english: "Sifat + predlog: responsible for, similar to, based on",
  java: 'Spring Data JPA: entity va repository',
  goal: "Har bir qism nima uchun javob berishini va nimaga bog'liqligini ayta olasiz.",
  grammar: [
    {
      title: 'Qachon ishlatiladi',
      body: `Ko'p sifatlar o'zining predlogi bilan yodlanadi. Texnik suhbatda eng kerakli shakllar:

| Shakl | Ma'nosi | Misol |
|---|---|---|
| **responsible for** | …ga javobgar | It is **responsible for** saving data. |
| **connected to** | …ga ulangan | A class is **connected to** a table. |
| **similar to** | …ga o'xshash | It is **similar to** a list. |
| **based on** | …ga asoslangan | It is **based on** JDBC. |
| **good at** | …ni yaxshi biladi | I am **good at** SQL. |
| **interested in** | …ga qiziqadi | I am **interested in** databases. |`,
    },
    {
      title: 'Tuzilishi',
      body: `**to be + sifat + predlog + ot yoki -ing**

- *This class **is responsible for saving** tasks.*
- *I **am** interested **in learning** Spring.*
- Savol: *What **is** this class **responsible for**?* Predlog oxirida qoladi.

Predlogdan keyin fe'l kelsa, doim **-ing**.`,
    },
    {
      title: "Ko'p uchraydigan xato",
      body: `❌ *I am responsible of the API.* → ✅ *I am responsible **for** the API.*

❌ *It is similar with a list.* → ✅ *It is similar **to** a list.*

❌ *I am good in Java.* → ✅ *I am good **at** Java.*

❌ *I am interested in learn it.* → ✅ *I am interested in **learning** it.*`,
    },
  ],
  reading: [
    { en: 'JPA is a standard for saving Java objects in a database. Hibernate is a library that is **based on** this standard.', uz: "JPA Java obyektlarini bazada saqlash standarti. Hibernate shu standartga asoslangan kutubxona." },
    { en: 'A class with `@Entity` is **connected to** a table. Each object is one row.', uz: "`@Entity` bor klass jadvalga bog'langan. Har bir obyekt bitta qator." },
    { en: 'The field with `@Id` is the primary key. The database is **responsible for** creating it.', uz: "`@Id` bor maydon primary key. Uni yaratishga baza javob beradi." },
    { en: 'A repository is **responsible for** reading and saving entities. We write only an interface.', uz: "Repository entitylarni o'qish va saqlashga javobgar. Biz faqat interfeys yozamiz." },
    { en: 'Spring creates the code for it. The query is **based on** the name of the method, for example, `findByTitle`.', uz: "Uning kodini Spring yaratadi. So'rov metod nomiga asoslanadi, masalan `findByTitle`." },
    { en: 'Entities can be **connected to** each other. For example, one user has many orders.', uz: "Entitylar bir-biriga bog'langan bo'lishi mumkin. Masalan, bitta userda ko'p buyurtma bor." },
    { en: 'With lazy loading, the orders are read only when we need them.', uz: "Lazy loading'da buyurtmalar faqat kerak bo'lganda o'qiladi." },
    { en: 'But be careful: one query for the users and one more for each user is **known as** the N plus one problem. A join fetch can solve it.', uz: "Lekin ehtiyot bo'ling: userlar uchun bitta so'rov va har bir user uchun yana bittadan so'rov N+1 muammosi deb ataladi. Uni join fetch hal qila oladi." },
  ],
  vocab: [
    ['entity', 'entity (jadvalga bog\'langan klass)'],
    ['table', 'jadval'],
    ['row', 'qator'],
    ['primary key', 'primary key (asosiy kalit)'],
    ['query', "so'rov (bazaga)"],
    ['lazy loading', "kerak bo'lganda yuklash"],
    ['known as', '… nomi bilan tanilgan'],
  ],
  examples: [
    {
      title: 'Entity',
      file: 'Task.java',
      code: `import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Task {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String title;
    private boolean done;

    protected Task() {
    }

    public Task(String title, boolean done) {
        this.title = title;
        this.done = done;
    }

    public Long getId() {
        return id;
    }

    public String getTitle() {
        return title;
    }

    public boolean isDone() {
        return done;
    }
}`,
      lines: [
        { en: 'This class is **connected to** the table `task`.', uz: "Bu klass `task` jadvaliga bog'langan." },
        { en: 'JPA needs an empty constructor. That\'s why a record can\'t be an entity.', uz: "JPA'ga bo'sh konstruktor kerak. Shuning uchun record entity bo'la olmaydi." },
      ],
    },
    {
      title: 'Repository',
      file: 'TaskRepository.java',
      code: `import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TaskRepository extends JpaRepository<Task, Long> {
    List<Task> findByDone(boolean done);
}`,
      lines: [
        { en: 'We get `save`, `findById`, `findAll` and `delete` for free.', uz: "`save`, `findById`, `findAll` va `delete` tayyor holda keladi." },
        { en: 'The query of `findByDone` is **based on** its name.', uz: "`findByDone` so'rovi uning nomiga asoslanadi." },
      ],
    },
    {
      title: 'Ishlatish',
      file: 'TaskRunner.java',
      code: `import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class TaskRunner implements CommandLineRunner {
    private final TaskRepository tasks;

    public TaskRunner(TaskRepository tasks) {
        this.tasks = tasks;
    }

    @Override
    public void run(String... args) {
        tasks.save(new Task("Learn JPA", false));
        tasks.save(new Task("Learn Java", true));

        System.out.println(tasks.count());
        for (Task task : tasks.findByDone(false)) {
            System.out.println(task.getId() + ": " + task.getTitle());
        }
    }
}`,
      output: '2\n1: Learn JPA',
      lines: [
        { en: 'The repository is **similar to** a collection, but the data is in the database.', uz: "Repository to'plamga o'xshaydi, lekin ma'lumot bazada turadi." },
      ],
    },
  ],
  exercises: [
    { id: 'd38-1', type: 'gap', prompt: "Takrorlash (37-kun). Fe'lni to'g'ri shaklda yozing: save", text: 'We ask the repository ___ the task.', answers: ['to save'] },
    { id: 'd38-2', type: 'gap', prompt: 'Mos predlogni yozing.', text: 'A repository is responsible ___ reading data.', answers: ['for'] },
    { id: 'd38-3', type: 'gap', prompt: 'Mos predlogni yozing.', text: 'An entity is similar ___ a row in a table.', answers: ['to'] },
    { id: 'd38-4', type: 'gap', prompt: "Fe'lni to'g'ri shaklda yozing: learn", text: 'I am interested in ___ Hibernate.', answers: ['learning'], hint: 'Predlogdan keyin -ing.' },
    { id: 'd38-5', type: 'gap', prompt: 'Mos predlogni yozing.', text: 'She is good ___ SQL.', answers: ['at'] },
    { id: 'd38-6', type: 'order', prompt: 'Savol tuzing.', words: ['What', 'is', 'this', 'class', 'responsible', 'for?'] },
    { id: 'd38-7', type: 'translate', prompt: 'Inglizchaga tarjima qiling: «Men API uchun javobgarman.»', answers: ['I am responsible for the API', 'I am responsible for an API'] },
    { id: 'd38-8', type: 'translate', prompt: 'Xatoni tuzatib, gapni qayta yozing: «This query is similar with that one.»', answers: ['This query is similar to that one'] },
    { id: 'd38-9', type: 'code', exact: true, prompt: "Klassni jadvalga bog'lang. Annotatsiyani yozing.", code: '___\npublic class Book {\n    @Id\n    @GeneratedValue\n    private Long id;\n    private String name;\n}', answers: ['@Entity'] },
    { id: 'd38-10', type: 'code', prompt: "Jadval bo'sh edi. Dastur nimani chiqaradi?", code: 'Task first = tasks.save(new Task("A", false));\ntasks.save(new Task("B", false));\ntasks.save(new Task("C", true));\ntasks.delete(first);\nSystem.out.println(tasks.count() + " " + tasks.findByDone(false).size());', answers: ['2 1'], hint: 'A o\'chirildi. Qolganlari: B va C.' },
  ],
  quiz: [
    { q: 'What is Hibernate?', options: ['A database', 'A library based on JPA', 'A Java version'], answer: 1, explain: "JPA standart (qoidalar), Hibernate esa uni bajaradigan kutubxona." },
    { q: 'What does findByEmail(String email) need from us?', options: ['Only the name in the interface', 'A class with SQL', 'A new table'], answer: 0, explain: "So'rov metod nomidan yaratiladi." },
    { q: 'What is the N+1 problem?', options: ['A table has too many columns.', 'An id is used two times.', 'One query for a list and one more for each element.'], answer: 2, explain: "Yechimlar: join fetch yoki @EntityGraph." },
    { q: 'I am ___ Java.', options: ['good at', 'good in', 'good on'], answer: 0, explain: 'good at + ot yoki -ing.' },
    { q: 'When does lazy loading read the data?', options: ['When the app starts', 'When we need it', 'Never'], answer: 1, explain: "Sessiya yopilgandan keyin so'ralsa, LazyInitializationException bo'ladi." },
    { q: 'He is responsible for ___ the reports.', options: ['check', 'to check', 'checking'], answer: 2, explain: 'for + -ing.' },
  ],
  speaking: {
    question: 'What is JPA, and how do you use it in Spring?',
    uz: 'JPA nima va uni Spring\'da qanday ishlatasiz?',
    template: "JPA is a standard for saving Java objects in a database. Hibernate is a library based on it. A class with @Entity is connected to a table, and each object is one row. In Spring, I write a repository interface that extends JpaRepository. It is responsible for reading and saving data. Spring creates the queries, and they are based on the method names. I am also careful with the N plus one problem. If a list is slow, I check the SQL and use a join fetch.",
    tip: "JPA (standart) va Hibernate (kutubxona) farqini albatta ayting. N+1 ni o'zingiz tilga olsangiz, bu yaxshi taassurot qoldiradi.",
  },
}
