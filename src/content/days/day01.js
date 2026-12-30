export default {
  day: 1,
  english: 'To be: am / is / are',
  java: 'Java nima?',
  goal: "Kim ekaningizni va Java nima ekanini inglizcha ayta olasiz.",
  grammar: [
    {
      title: 'Qachon ishlatiladi',
      body: `**To be** kim, nima yoki qanday ekanini aytadi. O'zbekchada biz "Men dasturchiman" deymiz, inglizchada esa **am / is / are** tushib qolmaydi.

| Kim | Fe'l | Misol |
|---|---|---|
| I | **am** | I **am** a developer. |
| he / she / it | **is** | Java **is** a language. |
| you / we / they | **are** | We **are** a team. |`,
    },
    {
      title: "Inkor va savol",
      body: `- Inkor: **not** qo'shiladi. *Java **is not** a database.* Qisqasi: *isn't, aren't, I'm not*.
- Savol: fe'l oldinga chiqadi. ***Is** Java a language?* Javob: *Yes, it is. / No, it isn't.*`,
    },
    {
      title: "Ko'p uchraydigan xato",
      body: `❌ *I developer.* → ✅ *I **am** a developer.*

❌ *Java is language.* → ✅ *Java is **a** language.* Bitta narsa haqida birinchi marta gapirsak, oldiga **a** qo'yamiz (unli tovushdan oldin **an**: *an object*).`,
    },
  ],
  reading: [
    { en: 'Java **is** a programming language.', uz: 'Java dasturlash tilidir.' },
    { en: 'It **is** popular in banks and big companies.', uz: 'U banklarda va katta kompaniyalarda mashhur.' },
    { en: 'A `.java` file **is** source code. It **is** text for people.', uz: "`.java` fayl manba koddir. U odamlar uchun matn." },
    { en: 'A `.class` file **is** bytecode. It **is** not for people. It **is** for the JVM.', uz: "`.class` fayl baytkoddir. U odamlar uchun emas, JVM uchun." },
    { en: 'The JVM **is** a program. Its full name **is** Java Virtual Machine.', uz: "JVM bu dastur. To'liq nomi Java Virtual Machine (Java virtual mashinasi)." },
    { en: 'The JDK **is** a set of tools for developers. The compiler **is** in the JDK. The JVM **is** in the JDK too.', uz: "JDK dasturchilar uchun vositalar to'plami. Kompilyator JDK ichida. JVM ham JDK ichida." },
    { en: 'Java and JavaScript **are** different languages.', uz: 'Java va JavaScript boshqa-boshqa tillar.' },
  ],
  vocab: [
    ['programming language', 'dasturlash tili'],
    ['source code', 'manba kod'],
    ['bytecode', 'baytkod (JVM tushunadigan kod)'],
    ['compiler', 'kompilyator'],
    ['tool', 'vosita'],
    ['developer', 'dasturchi'],
    ['different', 'har xil, boshqa'],
  ],
  examples: [
    {
      title: 'Birinchi dastur',
      file: 'Main.java',
      code: `public class Main {
    public static void main(String[] args) {
        System.out.println("I am a Java developer.");
    }
}`,
      output: 'I am a Java developer.',
      lines: [
        { en: '`Main` **is** the name of the class.', uz: '`Main` klassning nomi.' },
        { en: '`main` **is** the start of the program.', uz: '`main` dasturning boshlanishi.' },
        { en: 'The text in quotes **is** a string.', uz: "Qo'shtirnoq ichidagi matn string." },
      ],
    },
    {
      title: 'Ikki qator',
      file: 'Main.java',
      code: `public class Main {
    public static void main(String[] args) {
        System.out.println("Java is a language.");
        System.out.println("The JVM is a program.");
    }
}`,
      output: 'Java is a language.\nThe JVM is a program.',
      lines: [
        { en: 'The output **is** two lines.', uz: 'Natija ikki qator.' },
        { en: 'A semicolon **is** at the end of each statement.', uz: 'Har bir buyruq oxirida nuqtali vergul bor.' },
      ],
    },
  ],
  exercises: [
    { id: 'd1-1', type: 'gap', prompt: "Bo'sh joyni to'ldiring.", text: 'I ___ a developer.', answers: ['am'] },
    { id: 'd1-2', type: 'gap', prompt: "Bo'sh joyni to'ldiring.", text: 'Java ___ a programming language.', answers: ['is'] },
    { id: 'd1-3', type: 'gap', prompt: "Bo'sh joyni to'ldiring.", text: 'Java and JavaScript ___ different languages.', answers: ['are'], hint: 'Ikkita narsa = they.' },
    { id: 'd1-4', type: 'gap', prompt: 'Inkor qiling.', text: 'Java ___ a database.', answers: ['is not', "isn't"] },
    { id: 'd1-5', type: 'order', prompt: 'Savol tuzing.', words: ['Is', 'the', 'JVM', 'a', 'program?'] },
    { id: 'd1-6', type: 'order', prompt: 'Gap tuzing.', words: ['The', 'compiler', 'is', 'in', 'the', 'JDK.'] },
    { id: 'd1-7', type: 'translate', prompt: 'Inglizchaga tarjima qiling: «Men dasturchiman.»', answers: ['I am a developer', 'I am a programmer'], hint: 'a ni unutmang.' },
    { id: 'd1-8', type: 'translate', prompt: 'Inglizchaga tarjima qiling: «JVM bu dastur.»', answers: ['The JVM is a program', 'JVM is a program'] },
    { id: 'd1-9', type: 'translate', prompt: 'Xatoni tuzatib, gapni qayta yozing: «Java is popular language.»', answers: ['Java is a popular language'] },
    { id: 'd1-10', type: 'code', prompt: 'Dastur nimani chiqaradi?', code: 'System.out.println("We are a team.");', answers: ['We are a team.'], hint: "Qo'shtirnoqlar ekranga chiqmaydi." },
  ],
  quiz: [
    { q: 'They ___ developers.', options: ['am', 'is', 'are'], answer: 2, explain: 'They bilan are ishlatiladi.' },
    { q: "Qaysi gap to'g'ri?", options: ['I developer.', 'I am developer.', 'I am a developer.'], answer: 2, explain: 'am ham, a ham kerak.' },
    { q: 'What is bytecode for?', options: ['It is for people.', 'It is for the JVM.', 'It is for the browser.'], answer: 1, explain: 'Baytkodni JVM bajaradi.' },
    { q: "Qaysi savol to'g'ri?", options: ['Java is a language?', 'Is Java a language?', 'Are Java a language?'], answer: 1, explain: "Savolda is oldinga chiqadi." },
    { q: 'What is the JDK?', options: ['It is a set of tools for developers.', 'It is a database.', 'It is a company.'], answer: 0, explain: 'JDK: kompilyator, JVM va boshqa vositalar.' },
    { q: 'Where is the start of a Java program?', options: ['It is in println.', 'It is in the main method.', 'It is in the .class file name.'], answer: 1, explain: 'Dastur main metodidan boshlanadi.' },
  ],
  speaking: {
    question: 'Tell me about yourself.',
    uz: "O'zingiz haqingizda gapirib bering.",
    template: "Hello, my name is ___. I am from ___. I am a ___ developer. My main language is ___. I am interested in backend development. I am ready for new challenges.",
    tip: "Bo'sh joylarga o'zingiz haqingizdagi rost ma'lumotni qo'ying. Har gapda am yoki is borligini tekshiring.",
  },
}
