// Har dars uchun gapirish mashqlari.
// drill: tez javob, [o'zbekcha, inglizcha]. follow: suhbat savolidan keyingi savollar, start: javobni boshlash uchun yordam.
export const SPEAKING = {
  1: {
    drill: [
      ['Men dasturchiman.', 'I am a developer.'],
      ['Java mashhur til.', 'Java is a popular language.'],
      ["Biz bitta jamoamiz.", 'We are a team.'],
      ["Bu xato emas.", "It isn't an error."],
      ['Siz tayyormisiz?', 'Are you ready?'],
      ['JVM bu dastur.', 'The JVM is a program.'],
    ],
    follow: [
      { q: 'What is your main language?', uz: 'Asosiy tilingiz qaysi?', start: 'My main language is …' },
      { q: 'Are you a student or a developer?', uz: 'Siz talabamisiz yoki dasturchi?', start: 'I am a …' },
    ],
  },
  2: {
    drill: [
      ['Men har kuni kod yozaman.', 'I write code every day.'],
      ['Kompilyator kodni tekshiradi.', 'The compiler checks the code.'],
      ['JVM dasturni ishga tushiradi.', 'The JVM runs the program.'],
      ["U xatolarni tuzatadi. (he)", 'He fixes errors.'],
      ['Biz ishda Java ishlatamiz.', 'We use Java at work.'],
      ['Dastur main metodidan boshlanadi.', 'The program starts in the main method.'],
    ],
    follow: [
      { q: 'What does the compiler do?', uz: 'Kompilyator nima qiladi?', start: 'The compiler …' },
      { q: 'Why does Java work on different systems?', uz: 'Nega Java har xil tizimlarda ishlaydi?', start: 'Java works on different systems because …' },
    ],
  },
  3: {
    drill: [
      ['int matn saqlamaydi.', "An int doesn't store text."],
      ['Men PHP ishlatmayman.', "I don't use PHP."],
      ['Siz Java bilasizmi?', 'Do you know Java?'],
      ['Bu xato nimani anglatadi?', 'What does this error mean?'],
      ["Tip o'zgarmaydi.", "The type doesn't change."],
      ['String nima saqlaydi?', 'What does a String store?'],
    ],
    follow: [
      { q: 'Can you give an example of a boolean?', uz: 'boolean ga misol keltira olasizmi?', start: 'For example, …' },
      { q: 'Does the type of a variable change?', uz: "O'zgaruvchining tipi o'zgaradimi?", start: "No, it doesn't. …" },
    ],
  },
  4: {
    drill: [
      ['Men hozir kod yozyapman.', 'I am writing code now.'],
      ['Dastur hozir ishlayapti.', 'The program is running now.'],
      ['Siz nima qilyapsiz?', 'What are you doing?'],
      ['Sikl ishlamayapti.', "The loop isn't running."],
      ["Biz Java o'rganyapmiz.", 'We are learning Java.'],
      ['Men har kuni kod yozaman.', 'I write code every day.'],
    ],
    follow: [
      { q: 'What are you learning this month?', uz: "Shu oyda nimani o'rganyapsiz?", start: 'This month I am learning …' },
      { q: 'Why are you learning it?', uz: "Nega uni o'rganyapsiz?", start: 'I am learning it because …' },
    ],
  },
  5: {
    drill: [
      ['Kecha xatoni tuzatdim.', 'I fixed the bug yesterday.'],
      ['Men muammoni topdim.', 'I found the problem.'],
      ['Kod ishlamadi.', "The code didn't work."],
      ["Metod noto'g'ri son qaytardi.", 'The method returned a wrong number.'],
      ['Siz nima qildingiz?', 'What did you do?'],
      ["O'tgan hafta test yozdim.", 'I wrote a test last week.'],
    ],
    follow: [
      { q: 'How did you find the bug?', uz: 'Xatoni qanday topdingiz?', start: 'First, I checked … Then I …' },
      { q: 'What did you learn from it?', uz: "Bundan nimani o'rgandingiz?", start: 'I learned that …' },
    ],
  },
  6: {
    drill: [
      ['Men Java kodini yoza olaman.', 'I can write Java code.'],
      ['Siz kodni tekshirishingiz shart.', 'You must check the code.'],
      ["Test yozganimiz ma'qul.", 'We should write tests.'],
      ['Men buni tushuntira olmayman.', "I can't explain it."],
      ['Menga yordam bera olasizmi?', 'Can you help me?'],
      ["Shart son bo'la olmaydi.", "A condition can't be a number."],
    ],
    follow: [
      { q: 'What should you learn next?', uz: "Endi nimani o'rganishingiz kerak?", start: 'I should learn … because …' },
      { q: 'Can you explain an if statement?', uz: 'if ni tushuntira olasizmi?', start: 'Yes, I can. If the condition is true, …' },
    ],
  },
  7: {
    drill: [
      ['Kodda xato bor.', 'There is an error in the code.'],
      ['Massivda uchta son bor.', 'There are three numbers in the array.'],
      ['Nechta element bor?', 'How many elements are there?'],
      ["Bu yerda metod yo'q.", "There isn't a method here."],
      ['Xatolar bormi?', 'Are there any errors?'],
      ["Muammo yo'q.", "There aren't any problems."],
    ],
    follow: [
      { q: 'How many people are there in your team?', uz: 'Jamoangizda necha kishi bor?', start: 'There are … people in my team.' },
      { q: 'What happens if we use a wrong index?', uz: "Noto'g'ri indeks ishlatsak nima bo'ladi?", start: 'If the index is wrong, there is …' },
    ],
  },
  8: {
    drill: [
      ["Men Spring o'rganmoqchiman.", 'I am going to learn Spring.'],
      ['Bu kod ishlamaydi. (kelasi)', "This code won't work."],
      ['Men sizga yordam beraman.', 'I will help you.'],
      ['Biz klass yaratmoqchimiz.', 'We are going to create a class.'],
      ['Bu kod nimani chiqaradi?', 'What will this code print?'],
      ['Siz nima qilmoqchisiz?', 'What are you going to do?'],
    ],
    follow: [
      { q: 'Why are you going to learn that?', uz: "Nega buni o'rganmoqchisiz?", start: 'I am going to learn it because …' },
      { q: 'What will you do if it is difficult?', uz: "Qiyin bo'lsa nima qilasiz?", start: 'If it is difficult, I will …' },
    ],
  },
  9: {
    drill: [
      ['Bu kod tezroq.', 'This code is faster.'],
      ["Ro'yxat massivdan moslashuvchanroq.", 'A list is more flexible than an array.'],
      ['Bu yechim yaxshiroq.', 'This solution is better.'],
      ["Bu eng yaxshi tanlov.", 'This is the best choice.'],
      ['Java eng mashhur tillardan biri.', 'Java is one of the most popular languages.'],
      ["Ikkinchi metod soddaroq.", 'The second method is simpler.'],
    ],
    follow: [
      { q: 'Which one do you use more often, and why?', uz: "Qaysi birini ko'proq ishlatasiz va nega?", start: 'I use … more often because …' },
      { q: 'When is an array a better choice?', uz: 'Qachon massiv yaxshiroq tanlov?', start: 'An array is better when …' },
    ],
  },
  10: {
    drill: [
      ["Men kodni o'qiyotgan edim.", 'I was reading the code.'],
      ['Dastur ishlamayotgan edi.', "The program wasn't working."],
      ['Siz nima qilayotgan edingiz?', 'What were you doing?'],
      ['Men tekshirayotganimda u ishdan chiqdi.', 'It crashed when I was testing it.'],
      ['Biz loyiha ustida ishlayotgan edik.', 'We were working on a project.'],
      ["Logni o'qiyotganimda xatoni topdim.", 'While I was reading the log, I found the bug.'],
    ],
    follow: [
      { q: 'What was the most difficult part?', uz: 'Eng qiyin qismi nima edi?', start: 'The most difficult part was …' },
      { q: 'What will you do differently next time?', uz: 'Keyingi safar nimani boshqacha qilasiz?', start: 'Next time, I will …' },
    ],
  },
  11: {
    drill: [
      ['Men Docker ishlatganman.', 'I have used Docker.'],
      ['Men ikkita loyiha yaratganman.', 'I have built two projects.'],
      ['Men hali Kafka ishlatmaganman.', "I haven't used Kafka yet."],
      ['Siz Spring ishlatganmisiz?', 'Have you ever used Spring?'],
      ['U bir yildan beri shu yerda ishlaydi. (she)', 'She has worked here for a year.'],
      ["O'tgan yili Docker ishlatdim.", 'I used Docker last year.'],
    ],
    follow: [
      { q: 'What was your role in that project?', uz: 'Shu loyihada vazifangiz nima edi?', start: 'I was responsible for …' },
      { q: "Have you ever worked in a team?", uz: 'Jamoada ishlaganmisiz?', start: 'Yes, I have. I worked with …' },
    ],
  },
  12: {
    drill: [
      ['Kompilyator kodni tekshiradigan dastur.', 'A compiler is a program that checks code.'],
      ['Tester xatolarni topadigan odam.', 'A tester is a person who finds bugs.'],
      ['Bu men yozgan klass.', 'This is the class that I wrote.'],
      ['Getter qiymat qaytaradigan metod.', 'A getter is a method that returns a value.'],
      ['Menga ishlaydigan kod kerak.', 'I need code that works.'],
      ['Java bilan ishlaydigan dasturchini bilaman.', 'I know a developer who works with Java.'],
    ],
    follow: [
      { q: 'Can you give a simple example?', uz: 'Oddiy misol keltira olasizmi?', start: 'For example, there is a class … that …' },
      { q: 'What is overriding?', uz: 'Overriding nima?', start: 'Overriding is when a child class …' },
    ],
  },
  13: {
    drill: [
      ["Ma'lumot juft bo'lib saqlanadi.", 'Data is stored in pairs.'],
      ['Xato kecha topildi.', 'The bug was found yesterday.'],
      ['Eski qiymat almashtiriladi.', 'The old value is replaced.'],
      ["Bu qiymatni o'zgartirish mumkin.", 'This value can be changed.'],
      ['Bu klassni kim yozgan?', 'Who was this class written by?'],
      ['Kalitlar equals bilan solishtiriladi.', 'The keys are compared with equals.'],
    ],
    follow: [
      { q: 'What happens if two keys have the same hash code?', uz: "Ikki kalitning hash kodi bir xil bo'lsa nima bo'ladi?", start: 'They are stored in the same bucket, and …' },
      { q: 'What happens if we use the same key again?', uz: "O'sha kalitni yana ishlatsak nima bo'ladi?", start: 'The old value is …' },
    ],
  },
  14: {
    drill: [
      ["Agar xato topsam, uni tuzataman.", 'If I find a bug, I will fix it.'],
      ["Agar u ishlasa, biz uni ishlatamiz.", 'If it works, we will use it.'],
      ["Agar klassni o'zgartirsak, testlar yiqiladi.", 'If we change the class, the tests will fail.'],
      ["Agar vaqtim bo'lsa, test yozaman.", 'If I have time, I will write a test.'],
      ["Agar savolingiz bo'lsa, so'rashingiz mumkin.", 'If you have a question, you can ask.'],
      ["Bu metodni yozmasak, kod kompilyatsiya bo'lmaydi.", "The code won't compile unless we write this method."],
    ],
    follow: [
      { q: 'What is the difference between an interface and a class?', uz: "Interfeys va klass o'rtasida qanday farq bor?", start: 'A class has …, but an interface …' },
      { q: 'What will happen if a class does not write all the methods?', uz: "Klass hamma metodlarni yozmasa nima bo'ladi?", start: "If one method is missing, the code won't …" },
    ],
  },
  15: {
    drill: [
      ["Men Spring'ni o'rganmoqchiman. (want)", 'I want to learn Spring.'],
      ['Men kod yozishni yoqtiraman.', 'I enjoy writing code.'],
      ["Biz Spring'ni ilova yaratish uchun ishlatamiz.", 'We use Spring to build applications.'],
      ["Eski kodni o'zgartirmasdan tuzatdik.", 'We fixed it without changing the old code.'],
      ['Testlash muhim.', 'Testing is important.'],
      ['Biz obyekt yaratishimiz kerak. (need)', 'We need to create an object.'],
    ],
    follow: [
      { q: 'Why is testing easier with dependency injection?', uz: 'Nega dependency injection bilan testlash osonroq?', start: 'It is easier because we can give a test object …' },
      { q: 'What does Spring do for us?', uz: 'Spring biz uchun nima qiladi?', start: 'Spring creates the objects and …' },
    ],
  },
}
