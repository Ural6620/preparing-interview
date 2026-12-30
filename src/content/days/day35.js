export default {
  day: 35,
  english: 'Vaqt predloglari: in, on, at, by, until, ago',
  java: 'Sana va vaqt: java.time',
  goal: "Sana, muddat va vaqtni predloglarni adashtirmasdan ayta olasiz.",
  grammar: [
    {
      title: 'Qachon ishlatiladi',
      body: `| Predlog | Nima bilan | Misol |
|---|---|---|
| **at** | aniq soat | **at** 9 o'clock, **at** midnight |
| **on** | kun, sana | **on** Monday, **on** May 5 |
| **in** | oy, yil, uzun davr | **in** May, **in** 2024, **in** the morning |
| **in** | …dan keyin (kelajak) | It will end **in** two hours. |
| **ago** | …oldin (o'tmish) | I fixed it two days **ago**. |

Kattalashib boradi: soat → **at**, kun → **on**, oy va yil → **in**.`,
    },
    {
      title: 'by va until, for va since',
      body: `- **by**: shu paytgacha tugashi kerak (muddat). *Finish it **by** Friday.*
- **until**: shu paytgacha davom etadi. *I will work **until** 6.*
- **for** + davomiylik: *I have worked here **for** two years.*
- **since** + boshlanish: *I have worked here **since** 2024.*

**ago** otdan keyin keladi va Past Simple bilan ishlatiladi: *I **started** a year **ago**.*`,
    },
    {
      title: "Ko'p uchraydigan xato",
      body: `❌ *in Monday* → ✅ ***on** Monday*

❌ *I will finish it until Friday.* → ✅ *I will finish it **by** Friday.* Bu muddat.

❌ *I have started two years ago.* → ✅ *I **started** two years ago.*

❌ *on next week* → ✅ *next week.* next, last, this, every oldidan predlog qo'yilmaydi.`,
    },
  ],
  reading: [
    { en: 'Old Java used the `Date` class. The new package, `java.time`, came **in** 2014 with Java 8.', uz: "Eski Java `Date` klassini ishlatardi. Yangi `java.time` paketi 2014-yilda Java 8 bilan keldi." },
    { en: '`LocalDate` is only a date, for example, a birthday **on** May 5.', uz: "`LocalDate` faqat sana, masalan 5-maydagi tug'ilgan kun." },
    { en: '`LocalTime` is only a time, for example, a shop opens **at** 9 o\'clock.', uz: "`LocalTime` faqat vaqt, masalan do'kon soat 9 da ochiladi." },
    { en: '`LocalDateTime` has both, but it doesn\'t know the time zone.', uz: "`LocalDateTime` da ikkalasi ham bor, lekin u vaqt mintaqasini bilmaydi." },
    { en: 'A meeting **at** 9 in Tashkent isn\'t **at** 9 in London. For this, we need `ZonedDateTime`.', uz: "Toshkentda soat 9 dagi uchrashuv Londonda soat 9 da emas. Buning uchun `ZonedDateTime` kerak." },
    { en: '`Instant` is one exact moment. We often save it in the database in UTC.', uz: "`Instant` bitta aniq lahza. Uni bazada ko'pincha UTC'da saqlaymiz." },
    { en: '`Period` counts years, months and days. `Duration` counts hours, minutes and seconds.', uz: "`Period` yil, oy va kunni hisoblaydi. `Duration` soat, daqiqa va soniyani hisoblaydi." },
    { en: 'All these classes are immutable. If we add a day, we get a new object, so they are safe for many threads.', uz: "Bu klasslarning hammasi o'zgarmas. Kun qo'shsak, yangi obyekt olamiz, shuning uchun ular ko'p thread uchun xavfsiz." },
  ],
  vocab: [
    ['date', 'sana'],
    ['time zone', 'vaqt mintaqasi'],
    ['exact', 'aniq'],
    ['moment', 'lahza'],
    ['deadline', 'oxirgi muddat'],
    ['midnight', 'yarim tun'],
    ['to count', 'sanash, hisoblash'],
  ],
  examples: [
    {
      title: 'LocalDate',
      file: 'Main.java',
      code: `import java.time.LocalDate;

public class Main {
    public static void main(String[] args) {
        LocalDate date = LocalDate.of(2026, 1, 31);
        LocalDate next = date.plusMonths(1);

        System.out.println(date);
        System.out.println(next);
        System.out.println(date.getDayOfWeek());
        System.out.println(date.isBefore(next));
    }
}`,
      output: '2026-01-31\n2026-02-28\nSATURDAY\ntrue',
      lines: [
        { en: '`plusMonths` returns a new date. The old one doesn\'t change.', uz: "`plusMonths` yangi sana qaytaradi. Eskisi o'zgarmaydi." },
        { en: 'There is no February 31, so Java chooses the last day **in** February.', uz: "31-fevral yo'q, shuning uchun Java fevraldagi oxirgi kunni tanlaydi." },
      ],
    },
    {
      title: 'Format va kunlar farqi',
      file: 'Main.java',
      code: `import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;

public class Main {
    public static void main(String[] args) {
        DateTimeFormatter format = DateTimeFormatter.ofPattern("dd.MM.yyyy");
        LocalDate start = LocalDate.parse("01.03.2026", format);
        LocalDate deadline = LocalDate.of(2026, 3, 15);

        System.out.println(deadline.format(format));
        System.out.println(ChronoUnit.DAYS.between(start, deadline));
    }
}`,
      output: '15.03.2026\n14',
      lines: [
        { en: 'We start **on** March 1 and have to finish **by** March 15.', uz: "1-martda boshlaymiz va 15-martgacha tugatishimiz shart." },
        { en: 'In a format, `MM` is a month, but `mm` is minutes.', uz: "Formatda `MM` oy, `mm` esa daqiqa." },
      ],
    },
    {
      title: 'Vaqt mintaqasi',
      file: 'Main.java',
      code: `import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.ZonedDateTime;

public class Main {
    public static void main(String[] args) {
        LocalDateTime meeting = LocalDateTime.of(2026, 3, 10, 9, 0);
        ZonedDateTime tashkent = meeting.atZone(ZoneId.of("Asia/Tashkent"));
        ZonedDateTime london = tashkent.withZoneSameInstant(ZoneId.of("Europe/London"));

        System.out.println(tashkent.toLocalTime());
        System.out.println(london.toLocalTime());
        System.out.println(tashkent.toInstant());
    }
}`,
      output: '09:00\n04:00\n2026-03-10T04:00:00Z',
      lines: [
        { en: 'The meeting is **at** 9 in Tashkent and **at** 4 in London. It is the same moment.', uz: "Uchrashuv Toshkentda soat 9 da, Londonda soat 4 da. Bu bitta lahza." },
        { en: 'The letter `Z` means UTC.', uz: '`Z` harfi UTC degani.' },
      ],
    },
  ],
  exercises: [
    { id: 'd35-1', type: 'gap', prompt: "Takrorlash (34-kun). Fe'lni to'g'ri shaklda yozing: end", text: 'I will call you when the meeting ___.', answers: ['ends'] },
    { id: 'd35-2', type: 'gap', prompt: 'in, on yoki at?', text: 'The interview is ___ Monday.', answers: ['on'] },
    { id: 'd35-3', type: 'gap', prompt: 'in, on yoki at?', text: 'The server stops ___ midnight.', answers: ['at'] },
    { id: 'd35-4', type: 'gap', prompt: 'in, on yoki at?', text: 'I started learning Java ___ 2024.', answers: ['in'] },
    { id: 'd35-5', type: 'gap', prompt: 'by yoki until?', text: 'We have to finish this task ___ Friday. It is the deadline.', answers: ['by'], hint: 'Muddat: shu paytgacha tugashi kerak.' },
    { id: 'd35-6', type: 'order', prompt: 'Gap tuzing (I bilan boshlang).', words: ['I', 'fixed', 'it', 'two', 'days', 'ago.'] },
    { id: 'd35-7', type: 'translate', prompt: 'Inglizchaga tarjima qiling: «Uchrashuv soat 9 da boshlanadi.»', answers: ['The meeting starts at 9', "The meeting starts at 9 o'clock", 'The meeting starts at nine', "The meeting starts at nine o'clock", 'The meeting begins at 9', "The meeting begins at 9 o'clock", 'The meeting will start at 9', "The meeting will start at 9 o'clock"] },
    { id: 'd35-8', type: 'translate', prompt: 'Xatoni tuzatib, gapni qayta yozing: «I have started this job two years ago.»', answers: ['I started this job two years ago'] },
    { id: 'd35-9', type: 'code', exact: true, prompt: "Faqat sana kerak, vaqt kerak emas. Klass nomini yozing.", code: '___ birthday = LocalDate.of(2000, 5, 5);\nSystem.out.println(birthday.getYear());', answers: ['LocalDate'] },
    { id: 'd35-10', type: 'code', prompt: 'Dastur nimani chiqaradi?', code: 'LocalDate date = LocalDate.of(2026, 5, 10);\ndate.plusDays(5);\nSystem.out.println(date.getDayOfMonth());', answers: ['10'], hint: "Natija saqlanmagan, String'dagi kabi." },
  ],
  quiz: [
    { q: 'Which class knows the time zone?', options: ['LocalDate', 'LocalDateTime', 'ZonedDateTime'], answer: 2, explain: "Local… klasslari vaqt mintaqasini bilmaydi." },
    { q: 'What happens after date.plusDays(1)?', options: ['The old date changes.', 'We get a new date.', 'There is an exception.'], answer: 1, explain: "java.time klasslari immutable." },
    { q: 'I will be at work ___ 6 o\'clock, then I will go home.', options: ['until', 'by', 'on'], answer: 0, explain: '6 gacha davom etadi → until.' },
    { q: 'What do we usually use for two hours and ten minutes?', options: ['Period', 'LocalDate', 'Duration'], answer: 2, explain: 'Duration: soat, daqiqa, soniya. Period: yil, oy, kun.' },
    { q: 'The release is ___ May 20.', options: ['on', 'in', 'at'], answer: 0, explain: 'Aniq sana → on.' },
    { q: 'What is a good way to save the moment of an order?', options: ['A String with any format', 'An Instant in UTC', 'Only the day of the week'], answer: 1, explain: "UTC'da saqlanadi, foydalanuvchiga esa uning mintaqasida ko'rsatiladi." },
  ],
  speaking: {
    question: 'How do you work with dates and time in Java?',
    uz: "Java'da sana va vaqt bilan qanday ishlaysiz?",
    template: "I use the java.time package, which came with Java 8. For a date without time, for example, a birthday, I use LocalDate. If the time zone is important, I use ZonedDateTime. I usually save the exact moment as an Instant in UTC, and then I show it in the user's time zone. All these classes are immutable, so they are safe for many threads. The old Date class is mutable, and it is easy to make mistakes with it.",
    tip: "Klasslarni yoddan sanamang, har biriga vaziyat ayting: birthday → LocalDate, meeting → ZonedDateTime, order → Instant.",
  },
}
