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
  16: {
    drill: [
      ["Men Java o'rganyapman, chunki u mashhur.", 'I am learning Java because it is popular.'],
      ["U o'zgarmaydi, shuning uchun xavfsiz.", "It doesn't change, so it is safe."],
      ['Shuning uchun biz equals ishlatamiz.', "That's why we use equals."],
      ["Oddiy bo'lsa ham, u sekin.", 'Although it is simple, it is slow.'],
      ['Dastur null tufayli ishdan chiqdi.', 'The program crashed because of a null value.'],
      ["Matnni o'zgartirib bo'lmaydi.", "The text can't be changed."],
    ],
    follow: [
      { q: 'What is the difference between == and equals?', uz: "== va equals o'rtasida qanday farq bor?", start: 'The == operator compares references, while equals …' },
      { q: 'When would you use StringBuilder?', uz: 'StringBuilder ni qachon ishlatasiz?', start: 'I use it when … because …' },
    ],
  },
  17: {
    drill: [
      ['Men xatoni allaqachon tuzatdim.', 'I have already fixed the bug.'],
      ['Men hali tugatmadim.', "I haven't finished yet."],
      ['Obyekt hali ham xotirada.', 'The object is still in memory.'],
      ['Biz endi bu klassni ishlatmaymiz.', 'We no longer use this class.'],
      ['Siz uni tekshirib bo\'ldingizmi?', 'Have you tested it yet?'],
      ['Men hali ham shu loyihada ishlayapman.', 'I am still working on this project.'],
    ],
    follow: [
      { q: 'What does the Garbage Collector do?', uz: 'Garbage Collector nima qiladi?', start: 'It finds objects that … and …' },
      { q: 'Can we have a memory leak in Java?', uz: "Java'da memory leak bo'lishi mumkinmi?", start: 'Yes, we can. If we still keep references to …' },
    ],
  },
  18: {
    drill: [
      ['Ikkalasi ham foydali.', 'Both of them are useful.'],
      ['Ularning hech biri ishlamaydi.', 'Neither of them works.'],
      ['Interfeysdan farqli, klassda konstruktor bor.', 'Unlike an interface, a class has a constructor.'],
      ["Massiv sodda, ro'yxat esa moslashuvchan.", 'An array is simple, while a list is flexible.'],
      ['Ikkala klass bitta metodni ishlatadi.', 'Both classes use the same method.'],
      ["Men ikkala usulni ham sinab ko'rdim.", 'I have tried both ways.'],
    ],
    follow: [
      { q: 'When do you choose an abstract class?', uz: 'Qachon abstract klassni tanlaysiz?', start: 'I choose an abstract class when …' },
      { q: 'Can an interface have a method with a body?', uz: "Interfeysda tanasi bor metod bo'lishi mumkinmi?", start: 'Yes, it can. It is called a default method. …' },
    ],
  },
  19: {
    drill: [
      ["Avval ro'yxatni filtrlaymiz.", 'First, we filter the list.'],
      ["Keyin har bir elementni o'zgartiramiz.", 'Then we change each element.'],
      ["Oxirida natijani yig'amiz.", 'Finally, we collect the result.'],
      ["Kod yozishdan oldin vazifani o'qiyman.", 'Before writing code, I read the task.'],
      ['Xatoni tuzatgandan keyin kodni tekshirdim.', 'After fixing the bug, I tested the code.'],
      ['Testlar tugamaguncha kuting.', 'Wait until the tests finish.'],
    ],
    follow: [
      { q: 'What is the difference between filter and map?', uz: "filter va map o'rtasida qanday farq bor?", start: 'Filter keeps …, while map …' },
      { q: 'When is a simple loop better than a stream?', uz: "Qachon oddiy sikl stream'dan yaxshiroq?", start: 'A loop is better when …' },
    ],
  },
  20: {
    drill: [
      ["Vaqtim bo'lsa edi, test yozardim.", 'If I had time, I would write tests.'],
      ["Sizning o'rningizda men logni tekshirardim.", 'If I were you, I would check the log.'],
      ['Siz nima qilardingiz?', 'What would you do?'],
      ["Men boshqa yechimni tanlardim.", 'I would choose another solution.'],
      ["Lock bo'lmasa, bu xavfsiz bo'lmasdi.", "It wouldn't be safe without a lock."],
      ["Ma'lumotni yo'qotishimiz mumkin edi.", 'We could lose data.'],
    ],
    follow: [
      { q: 'What would you do if you did not know the answer at work?', uz: 'Ishda javobni bilmasangiz, nima qilardingiz?', start: 'First, I would read … If it did not help, I would ask …' },
      { q: 'Why do we use a thread pool?', uz: 'Thread pool nega kerak?', start: 'We use a thread pool because …' },
    ],
  },
  21: {
    drill: [
      ['Biz obyekt yaratishimiz shart emas.', "We don't have to create an object."],
      ['U qiymat olishi shart.', 'It has to get a value.'],
      ["Bizga uni o'zgartirishga ruxsat yo'q.", "We aren't allowed to change it."],
      ["Kecha kodni o'zgartirishimga to'g'ri keldi.", 'I had to change the code yesterday.'],
      ['Bu maydon klassga tegishli.', 'This field belongs to the class.'],
      ['Test yozishimiz shartmi?', 'Do we have to write a test?'],
    ],
    follow: [
      { q: 'Why is the main method static?', uz: 'Nega main metodi static?', start: "It is static because Java doesn't have to …" },
      { q: 'Can we add elements to a final list?', uz: "final ro'yxatga element qo'sha olamizmi?", start: 'Yes, we can. Final protects the reference, not …' },
    ],
  },
  22: {
    drill: [
      ["Set'da takror yo'q.", 'A set has no duplicates.'],
      ['Nechta element bor?', 'How many elements are there?'],
      ["U ko'p xotira ishlatmaydi.", "It doesn't use much memory."],
      ['Men bir nechta xato topdim.', 'I found a few bugs.'],
      ['Har bir element yagona.', 'Each element is unique.'],
      ['Bizda ozgina vaqt bor.', 'We have a little time.'],
    ],
    follow: [
      { q: 'What is the difference between a List and a Set?', uz: "List va Set o'rtasida qanday farq bor?", start: 'A list can have many …, while a set has no …' },
      { q: 'Can two different objects have the same hash code?', uz: "Ikki xil obyektning hash kodi bir xil bo'lishi mumkinmi?", start: 'Yes, they can. Then they go to the same bucket, and …' },
    ],
  },
  23: {
    drill: [
      ['Kompilyator bizni uni tutishga majbur qiladi. (make)', 'The compiler makes us catch it.'],
      ['Loglar bizga xatolarni topishga yordam beradi.', 'Logs help us find bugs.'],
      ["Java uni o'zgartirishimizga yo'l qo'ymaydi. (let)", "Java doesn't let us change it."],
      ['Bu bizga tanlashga ruxsat beradi. (allow)', 'It allows us to choose.'],
      ["Kodni ko'rsatishimga ruxsat bering. (let)", 'Let me show the code.'],
      ['Bu metod exception tashlaydi.', 'This method throws an exception.'],
    ],
    follow: [
      { q: 'What is the difference between throw and throws?', uz: "throw va throws o'rtasida qanday farq bor?", start: 'We use throw to …, while throws tells the caller that …' },
      { q: 'Why is an empty catch block a bad idea?', uz: "Bo'sh catch bloki nega yomon?", start: 'It is bad because it lets …' },
    ],
  },
  24: {
    drill: [
      ['Ilgari men PHP yozardim.', 'I used to write PHP.'],
      ['Ilgari biz test yozmasdik.', "We didn't use to write tests."],
      ['Siz ilgari jamoada ishlarmidingiz?', 'Did you use to work in a team?'],
      ['Endi kompilyator tipni tekshiradi.', 'Now the compiler checks the type.'],
      ['Ilgari bu kod sekin edi.', 'This code used to be slow.'],
      ['Biz xatolarni ertaroq topamiz.', 'We find mistakes earlier.'],
    ],
    follow: [
      { q: 'What is type erasure?', uz: 'Type erasure nima?', start: 'Generics are for the compiler. At runtime, …' },
      { q: 'Why do we write Integer, not int, in a generic list?', uz: "Generic ro'yxatda nega int emas, Integer yozamiz?", start: 'Generics work only with …, so we use …' },
    ],
  },
  25: {
    drill: [
      ["Qiymat null bo'lishi mumkin.", 'The value might be null.'],
      ["Bu yerda xato bo'lishi mumkin.", 'There might be a bug here.'],
      ['Bu ishlamasligi mumkin.', 'It might not work.'],
      ["Muammo serverda bo'lsa kerak. (must)", 'The problem must be on the server.'],
      ["Ro'yxat bo'sh bo'lishi mumkin emas.", "The list can't be empty."],
      ["Aniq bilmayman, lekin u sekin bo'lishi mumkin.", "I'm not sure, but it might be slow."],
    ],
    follow: [
      { q: 'What is the difference between orElse and orElseGet?', uz: "orElse va orElseGet o'rtasida qanday farq bor?", start: 'With orElse, Java always …, while orElseGet …' },
      { q: 'Your app is slow today. What might be the reason?', uz: "Ilovangiz bugun sekin. Sababi nima bo'lishi mumkin?", start: "I'm not sure, but there might be … First, I would check …" },
    ],
  },
  26: {
    drill: [
      ['Ularning qiymati bir xil.', 'They have the same value.'],
      ['int Integer dan farq qiladi.', 'An int is different from an Integer.'],
      ["Havola manzilga o'xshaydi.", 'A reference is like an address.'],
      ['Metod nusxa oladi.', 'The method gets a copy.'],
      ["Men bu kodni o'zim yozdim.", 'I wrote this code myself.'],
      ["Biz obyektning o'zini nusxalamaymiz.", "We don't copy the object itself."],
    ],
    follow: [
      { q: 'What is the difference between int and Integer?', uz: "int va Integer o'rtasida qanday farq bor?", start: 'An int is a primitive type, while an Integer is …' },
      { q: 'Why should we compare two Integer objects with equals?', uz: 'Nega ikki Integer obyektini equals bilan solishtirish kerak?', start: 'Because they can have the same value, but …' },
    ],
  },
  27: {
    drill: [
      ['Bizga yana bitta metod kerak.', 'We need another method.'],
      ['Biri tez, ikkinchisi sekin. (ikkita)', 'One is fast, the other is slow.'],
      ['Boshqa klasslar uni ishlatadi.', 'Other classes use it.'],
      ['Qaysi biri yaxshiroq?', 'Which one is better?'],
      ['Bitta test yiqildi, qolganlari ishladi.', 'One test failed, the others passed.'],
      ['Yangisini ishlating. (metodni)', 'Use the new one.'],
    ],
    follow: [
      { q: 'Can we override a static method?', uz: "static metodni override qilib bo'ladimi?", start: "No, we can't. A static method belongs to …" },
      { q: 'Why do we write @Override?', uz: '@Override nega yoziladi?', start: 'It helps the compiler find mistakes. If the name is wrong, …' },
    ],
  },
  28: {
    drill: [
      ["Men bitta qator qo'shib xatoni tuzatdim.", 'I fixed the bug by adding one line.'],
      ['Siz buni qanday hal qildingiz?', 'How did you solve it?'],
      ["Biz userlarni yoshi bo'yicha saralaymiz.", 'We sort users by age.'],
      ["Kod yozib o'rganish mumkin.", 'You can learn by writing code.'],
      ['Xatolarni topa olishimiz uchun test yozamiz. (so that)', 'We write tests so that we can find bugs.'],
      ["Biz klassni o'zgartirmasdan saralaymiz.", 'We sort without changing the class.'],
    ],
    follow: [
      { q: 'What does compareTo return?', uz: 'compareTo nima qaytaradi?', start: 'It returns a negative number if …, zero if …, and …' },
      { q: 'How can you sort users by age and then by name?', uz: "Userlarni avval yoshi, keyin ismi bo'yicha qanday saralaysiz?", start: 'I can do it by using Comparator.comparing and …' },
    ],
  },
  29: {
    drill: [
      ['Bu kod haddan tashqari sekin.', 'This code is too slow.'],
      ['Bu yechim yetarlicha tez.', 'This solution is fast enough.'],
      ["Bizda yetarli vaqt yo'q.", "We don't have enough time."],
      ["Qadamlar haddan tashqari ko'p.", 'There are too many steps.'],
      ["U shunchalik sekinki, men uni to'xtatdim.", 'It is so slow that I stopped it.'],
      ["U haddan tashqari ko'p xotira ishlatadi.", 'It uses too much memory.'],
    ],
    follow: [
      { q: 'What is Big O?', uz: 'Big O nima?', start: 'Big O shows how the number of steps …' },
      { q: 'How can you find duplicates in a big list?', uz: "Katta ro'yxatdan takrorlarni qanday topasiz?", start: 'Two loops are too slow, so I would use …' },
    ],
  },
  30: {
    drill: [
      ['Men test yozishim kerak edi.', 'I should have written a test.'],
      ["Biz bu klassni bo'lishimiz kerak edi.", 'We should have split this class.'],
      ["Men uni o'zgartirmasligim kerak edi.", "I shouldn't have changed it."],
      ["Klassning bitta vazifasi bo'lishi kerak.", 'A class should have one responsibility.'],
      ['Men nima qilishim kerak edi?', 'What should I have done?'],
      ['Biz interfeys ishlatishimiz kerak edi.', 'We should have used an interface.'],
    ],
    follow: [
      { q: 'What would you change in your old code?', uz: "Eski kodingizda nimani o'zgartirardingiz?", start: 'In my old project, I should have …' },
      { q: 'Which principle do you use most often, and why?', uz: "Qaysi tamoyilni eng ko'p ishlatasiz va nega?", start: 'I use … most often, because …' },
    ],
  },
  31: {
    drill: [
      ['Men dasturchiman.', 'I am a developer.'],
      ['Bizga enum kerak.', 'We need an enum.'],
      ["Bu ro'yxatning birinchi elementi.", 'This is the first element of the list.'],
      ["Recordlar o'zgarmas.", 'Records are immutable.'],
      ['Kompilyator xatoni topadi.', 'The compiler finds the mistake.'],
      ['Men klass yaratdim. Klassda ikkita maydon bor.', 'I created a class. The class has two fields.'],
    ],
    follow: [
      { q: 'Why is an enum better than a String for a status?', uz: 'Holat uchun nega enum String dan yaxshiroq?', start: 'With a String, we can write a wrong value, but with an enum …' },
      { q: 'What is the difference between a record and a normal class?', uz: "Record va oddiy klass o'rtasida qanday farq bor?", start: 'A record is immutable, and Java creates …' },
    ],
  },
  32: {
    drill: [
      ["Bu loyihaga bog'liq.", 'It depends on the project.'],
      ['Menimcha, sodda kod yaxshiroq.', 'In my opinion, simple code is better.'],
      ["Men qisqa metodlarni uzunlaridan afzal ko'raman.", 'I prefer short methods to long ones.'],
      ["Men builder ishlatganim ma'qul. (rather)", 'I would rather use a builder.'],
      ["Menimcha, bu yaxshi fikr emas. (think)", "I don't think it is a good idea."],
      ['Factory obyektni tanlaydi.', 'A factory chooses the object.'],
    ],
    follow: [
      { q: 'What is the problem with a Singleton?', uz: 'Singletonning muammosi nimada?', start: 'In my opinion, the main problem is …' },
      { q: 'When would you use a Builder?', uz: 'Builder ni qachon ishlatardingiz?', start: 'It depends on how many fields … If a class has …' },
    ],
  },
  33: {
    drill: [
      ["Server to'xtab bo'lgan edi.", 'The server had stopped.'],
      ["Men bu xatoni oldin ko'rmagan edim.", "I hadn't seen this error before."],
      ["Boshqa thread lockni olib bo'lgan edi.", 'The other thread had taken the lock.'],
      ['Ular bir-birini kutyapti.', 'They are waiting for each other.'],
      ['Hech kim davom eta olmaydi.', 'Nobody can continue.'],
      ["Biz bir xil tartib ishlatishimiz kerak.", 'We should use the same order.'],
    ],
    follow: [
      { q: 'What is the difference between volatile and synchronized?', uz: "volatile va synchronized o'rtasida qanday farq bor?", start: 'With volatile, all threads see …, while synchronized lets …' },
      { q: 'Tell me about a bug that was difficult to find.', uz: "Topish qiyin bo'lgan xato haqida gapirib bering.", start: 'One day our app stopped. When I checked the log, I saw that … had …' },
    ],
  },
  34: {
    drill: [
      ["Tayyor bo'lishi bilan sizga aytaman.", 'As soon as it is ready, I will tell you.'],
      ["Biz u tugaguncha kutamiz.", 'We will wait until it ends.'],
      ["Vazifa tugaganda natijani ko'rsatamiz.", 'When the task ends, we will show the result.'],
      ['Ikkala vazifa bir vaqtda boshlanadi.', 'Both tasks start at the same time.'],
      ['Ularni birma-bir chaqirmang.', "Don't call them one by one."],
      ["Agar u ishlamasa, biz Guest qaytaramiz.", "If it doesn't work, we will return Guest."],
    ],
    follow: [
      { q: 'What happens if one of the tasks fails?', uz: "Vazifalardan biri xato bilan tugasa nima bo'ladi?", start: 'If a task fails, join will throw …, so we use …' },
      { q: 'What is the difference between thenApply and thenCombine?', uz: "thenApply va thenCombine o'rtasida qanday farq bor?", start: 'We use thenApply to change one result, while thenCombine …' },
    ],
  },
  35: {
    drill: [
      ['Interview dushanba kuni.', 'The interview is on Monday.'],
      ['Uchrashuv soat 9 da.', 'The meeting is at 9.'],
      ['Men uni ikki kun oldin tuzatdim.', 'I fixed it two days ago.'],
      ['Uni jumagacha tugatishimiz shart.', 'We have to finish it by Friday.'],
      ['U ikki soatdan keyin tugaydi.', 'It will end in two hours.'],
      ['Men soat 6 gacha ishlayman.', 'I work until 6.'],
    ],
    follow: [
      { q: 'Why do we save time in UTC?', uz: 'Nega vaqtni UTC da saqlaymiz?', start: 'Because users can be in different time zones. …' },
      { q: 'When can you start this job?', uz: 'Bu ishni qachon boshlay olasiz?', start: 'I can start on … / in … weeks, because …' },
    ],
  },
  36: {
    drill: [
      ['Spring Boot serverni sozlab beradi.', 'Spring Boot sets up a server.'],
      ['Men xatoni qidiryapman.', 'I am looking for the bug.'],
      ["Uni o'chiring. (turn)", 'Turn it off.'],
      ['Men sababini bilib oldim.', 'I found out the reason.'],
      ['Spring obyektlarni yaratadi.', 'Spring creates the objects.'],
      ['Men uni kecha sozladim.', 'I set it up yesterday.'],
    ],
    follow: [
      { q: 'What is a bean?', uz: 'Bean nima?', start: 'A bean is an object that …' },
      { q: 'Why is constructor injection better?', uz: 'Nega constructor injection yaxshiroq?', start: 'It is better because the field can be final, and in tests …' },
    ],
  },
  37: {
    drill: [
      ["Klient serverdan ma'lumot so'raydi. (qaytarishni)", 'The client asks the server to return data.'],
      ['U mendan kodni tekshirishni so\'radi. (he)', 'He asked me to check the code.'],
      ['Men sizdan buni tekshirishingizni xohlayman.', 'I want you to check it.'],
      ['U menga API tayyorligini aytdi. (she)', 'She told me that the API was ready.'],
      ["U menga uni o'zgartirmaslikni aytdi. (he)", 'He told me not to change it.'],
      ["So'rov noto'g'ri.", 'The request is wrong.'],
    ],
    follow: [
      { q: 'What is the difference between PUT and POST?', uz: "PUT va POST o'rtasida qanday farq bor?", start: 'POST asks the server to create …, while PUT asks it to …' },
      { q: 'What does your API return if there is no such user?', uz: "Bunday user bo'lmasa, API nima qaytaradi?", start: 'It returns 404. This code tells the client that …' },
    ],
  },
  38: {
    drill: [
      ['Men API uchun javobgarman.', 'I am responsible for the API.'],
      ["U ro'yxatga o'xshaydi.", 'It is similar to a list.'],
      ['Men SQL ni yaxshi bilaman.', 'I am good at SQL.'],
      ["Men Spring'ni o'rganishga qiziqaman.", 'I am interested in learning Spring.'],
      ["Bu klass jadvalga bog'langan.", 'This class is connected to a table.'],
      ['Hibernate JPA ga asoslangan.', 'Hibernate is based on JPA.'],
    ],
    follow: [
      { q: 'What is the difference between JPA and Hibernate?', uz: "JPA va Hibernate o'rtasida qanday farq bor?", start: 'JPA is a standard, while Hibernate is …' },
      { q: 'What is the N plus one problem?', uz: 'N+1 muammosi nima?', start: 'It happens when we read a list with one query, and then …' },
    ],
  },
  39: {
    drill: [
      ["Agar test yozganimda, xatoni topgan bo'lardim.", 'If I had written a test, I would have found the bug.'],
      ["Bu sodir bo'lmasdi. (o'tgan)", "This wouldn't have happened."],
      ['Siz nima qilgan bo\'lardingiz?', 'What would you have done?'],
      ["Biz ma'lumotni yo'qotishimiz mumkin edi. (o'tgan)", 'We could have lost data.'],
      ["Hammasi ishlaydi yoki hech biri ishlamaydi.", 'All of them work, or none of them works.'],
      ['Spring rollback qiladi.', 'Spring makes a rollback.'],
    ],
    follow: [
      { q: 'Does Spring make a rollback for every exception?', uz: 'Spring har qanday exception uchun rollback qiladimi?', start: "No, it doesn't. By default, it works only for …" },
      { q: 'Tell me about a mistake at work. What would have helped?', uz: 'Ishdagi bir xato haqida gapiring. Nima yordam bergan bo\'lardi?', start: 'Once I … If I had …, I would have …' },
    ],
  },
  40: {
    drill: [
      ['Bu qanday ishlashini ayta olasizmi?', 'Could you tell me how it works?'],
      ['Men u qayerdaligini bilmayman.', "I don't know where it is."],
      ["Test narx to'g'riligini tekshiradi.", 'The test checks if the price is right.'],
      ['Men test nega yiqilganini bilmoqchiman.', 'I want to know why the test failed.'],
      ['U tayyormi, bilasizmi?', 'Do you know if it is ready?'],
      ['Jamoangizda necha kishi borligini ayta olasizmi?', 'Could you tell me how many people are in your team?'],
    ],
    follow: [
      { q: 'What is the difference between a unit test and an integration test?', uz: "Unit test va integration test o'rtasida qanday farq bor?", start: 'A unit test checks if one class …, while an integration test checks how …' },
      { q: 'Do you have any questions for us?', uz: 'Bizga savollaringiz bormi?', start: 'Yes, I do. Could you tell me …?' },
    ],
  },
}
