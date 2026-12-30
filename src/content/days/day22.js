export default {
  day: 22,
  english: 'Miqdor: much, many, a few, a little, no, each',
  java: 'Set, equals va hashCode',
  goal: "Qancha borligini (ko'p, bir nechta, umuman yo'q) to'g'ri ayta olasiz.",
  grammar: [
    {
      title: 'Qachon ishlatiladi',
      body: `Sanaladigan (*object*, *element*) va sanalmaydigan (*memory*, *time*, *data*) otlar bilan har xil so'z keladi:

| Ma'nosi | Sanaladigan | Sanalmaydigan |
|---|---|---|
| ko'p | **many** objects | **much** memory |
| ozgina bor | **a few** objects | **a little** memory |
| ko'p (ikkalasi bilan) | **a lot of** objects | **a lot of** memory |
| umuman yo'q | **no** duplicates | **no** time |

**much** ko'proq inkor va savolda keladi: *It doesn't use **much** memory.*`,
    },
    {
      title: 'Tuzilishi',
      body: `- **each / every + birlik**: *Each **element is** unique.*
- **no + ot**, fe'l esa inkorsiz: *A set **has no** duplicates.*
- **any** inkor va savolda: *It **doesn't have any** duplicates. Are there **any** elements?*
- Savol: ***How many** elements are there? **How much** memory does it use?*`,
    },
    {
      title: "Ko'p uchraydigan xato",
      body: `❌ *It doesn't have no duplicates.* → ✅ *It **has no** duplicates.* yoki *It **doesn't have any** duplicates.* Ikkita inkor birga kelmaydi.

❌ *How much elements are there?* → ✅ *How **many** elements are there?*

❌ *Each elements are unique.* → ✅ *Each **element is** unique.*`,
    },
  ],
  reading: [
    { en: 'A `Set` is a collection with **no** duplicates. **Each** element is unique.', uz: "`Set` takroriy elementlari yo'q to'plam. Har bir element yagona." },
    { en: 'A list can have **many** equal elements, but a set keeps only one.', uz: "Ro'yxatda teng elementlar ko'p bo'lishi mumkin, lekin set faqat bittasini saqlaydi." },
    { en: 'A `HashSet` has **no** fixed order. It finds an element very fast, even if there are **a lot of** elements.', uz: "`HashSet` da aniq tartib yo'q. Elementlar ko'p bo'lsa ham, u elementni juda tez topadi." },
    { en: 'First, `hashCode` shows the bucket. There are usually only **a few** elements in **each** bucket.', uz: "Avval `hashCode` bucketni ko'rsatadi. Har bir bucketda odatda faqat bir nechta element bo'ladi." },
    { en: 'Then `equals` compares the new element with these **few** elements, so it doesn\'t take **much** time.', uz: "Keyin `equals` yangi elementni shu bir nechta element bilan solishtiradi, shuning uchun bu ko'p vaqt olmaydi." },
    { en: 'There is one important rule: if two objects are equal, they must have the same hash code.', uz: "Bitta muhim qoida bor: agar ikki obyekt teng bo'lsa, ularning hash kodi bir xil bo'lishi shart." },
    { en: 'If we override only `equals`, a `HashSet` can keep **a few** equal objects. This is a bug.', uz: "Agar faqat `equals` ni override qilsak, `HashSet` bir nechta teng obyektni saqlab qolishi mumkin. Bu xato." },
    { en: 'That\'s why we always override both methods. It takes only **a little** time.', uz: "Shuning uchun biz doim ikkala metodni ham override qilamiz. Bu ozgina vaqt oladi, xolos." },
  ],
  vocab: [
    ['duplicate', 'takroriy element, nusxa'],
    ['collection', "to'plam"],
    ['order', 'tartib'],
    ['equal', 'teng'],
    ['rule', 'qoida'],
    ['to override', "override qilish (metodni qayta yozish)"],
    ['fixed', "aniq, o'zgarmaydigan"],
  ],
  examples: [
    {
      title: "Set takrorni saqlamaydi",
      file: 'Main.java',
      code: `import java.util.HashSet;
import java.util.Set;

public class Main {
    public static void main(String[] args) {
        Set<String> tags = new HashSet<>();
        System.out.println(tags.add("java"));
        System.out.println(tags.add("sql"));
        System.out.println(tags.add("java"));
        System.out.println(tags.size());
        System.out.println(tags.contains("sql"));
    }
}`,
      output: 'true\ntrue\nfalse\n2\ntrue',
      lines: [
        { en: 'The third `add` returns false because there is already a `"java"` in the set.', uz: "Uchinchi `add` false qaytaradi, chunki setda allaqachon `\"java\"` bor." },
        { en: 'The set has two elements and **no** duplicates.', uz: "Setda ikkita element bor va takror yo'q." },
      ],
    },
    {
      title: "equals va hashCode yo'q",
      file: 'Main.java',
      code: `import java.util.HashSet;
import java.util.Set;

class User {
    String email;

    User(String email) {
        this.email = email;
    }
}

public class Main {
    public static void main(String[] args) {
        Set<User> users = new HashSet<>();
        users.add(new User("ali@mail.com"));
        users.add(new User("ali@mail.com"));
        System.out.println(users.size());
    }
}`,
      output: '2',
      lines: [
        { en: 'The emails are the same, but there are two users in the set.', uz: "Emaillar bir xil, lekin setda ikkita user bor." },
        { en: 'Our class has **no** `equals` method of its own, so Java compares references.', uz: "Klassimizning o'z `equals` metodi yo'q, shuning uchun Java havolalarni solishtiradi." },
      ],
    },
    {
      title: 'equals va hashCode bilan',
      file: 'Main.java',
      code: `import java.util.HashSet;
import java.util.Set;

class User {
    private final String email;

    User(String email) {
        this.email = email;
    }

    @Override
    public boolean equals(Object o) {
        return o instanceof User other && email.equals(other.email);
    }

    @Override
    public int hashCode() {
        return email.hashCode();
    }
}

public class Main {
    public static void main(String[] args) {
        Set<User> users = new HashSet<>();
        users.add(new User("ali@mail.com"));
        users.add(new User("ali@mail.com"));
        System.out.println(users.size());
    }
}`,
      output: '1',
      lines: [
        { en: 'Now **each** email can be in the set only once.', uz: "Endi har bir email setda faqat bir marta bo'lishi mumkin." },
        { en: 'Both methods use the same field: `email`.', uz: "Ikkala metod ham bitta maydonni ishlatadi: `email`." },
      ],
    },
  ],
  exercises: [
    { id: 'd22-1', type: 'gap', prompt: "Takrorlash (21-kun). «Shart emas» ma'nosida yozing (have to).", text: 'We ___ write this method. Java already has it.', answers: ["don't have to"] },
    { id: 'd22-2', type: 'gap', prompt: 'much yoki many?', text: 'How ___ elements are there in the set?', answers: ['many'] },
    { id: 'd22-3', type: 'gap', prompt: 'much yoki many?', text: "This program doesn't use ___ memory.", answers: ['much'], hint: 'memory sanalmaydi.' },
    { id: 'd22-4', type: 'gap', prompt: 'a few yoki a little?', text: 'I found ___ bugs in the code.', answers: ['a few'] },
    { id: 'd22-5', type: 'gap', prompt: 'no yoki any?', text: 'A set has ___ duplicates.', answers: ['no'], hint: "has inkorsiz turibdi." },
    { id: 'd22-6', type: 'order', prompt: 'Savol tuzing.', words: ['How', 'much', 'time', 'do', 'we', 'have?'] },
    { id: 'd22-7', type: 'translate', prompt: 'Inglizchaga tarjima qiling: «Har bir element yagona.»', answers: ['Each element is unique', 'Every element is unique'] },
    { id: 'd22-8', type: 'translate', prompt: "Xatoni tuzatib, gapni qayta yozing: «The list doesn't have no elements.»", answers: ["The list doesn't have any elements", 'The list has no elements'] },
    { id: 'd22-9', type: 'code', exact: true, prompt: "equals ni yozdik. Unga juft bo'lgan metod nomini yozing.", code: '@Override\npublic int ___() {\n    return email.hashCode();\n}', answers: ['hashCode'] },
    { id: 'd22-10', type: 'code', prompt: 'Dastur nimani chiqaradi?', code: 'Set<Integer> set = new HashSet<>();\nset.add(1);\nset.add(2);\nset.add(2);\nset.add(1);\nSystem.out.println(set.size());', answers: ['2'] },
  ],
  quiz: [
    { q: 'What is special about a Set?', options: ['It keeps only numbers.', 'It has no duplicates.', 'It has an index for each element.'], answer: 1, explain: "Set'da takror yo'q, indeks ham yo'q." },
    { q: 'If two objects are equal, their hash codes …', options: ['must be the same.', 'must be different.', "aren't important."], answer: 0, explain: 'equals true bo\'lsa, hashCode ham bir xil bo\'lishi shart.' },
    { q: 'We have only ___ time.', options: ['a few', 'many', 'a little'], answer: 2, explain: 'time sanalmaydi → a little.' },
    { q: 'If two hash codes are the same, are the objects always equal?', options: ['Yes, always.', 'No. Java also checks equals.', 'Yes, if they are strings.'], answer: 1, explain: "Har xil obyektlarning hash kodi tasodifan bir xil bo'lishi mumkin. Bu collision deb ataladi." },
    { q: "Qaysi gap to'g'ri?", options: ['Each user has an email.', 'Each users have an email.', 'Each user have an email.'], answer: 0, explain: 'each + birlik + has.' },
    { q: 'What does add return if the element is already in the set?', options: ['true', 'null', 'false'], answer: 2, explain: "Element qo'shilmaydi, add false qaytaradi." },
  ],
  speaking: {
    question: 'Why do we override equals and hashCode together?',
    uz: 'Nega equals va hashCode ni birga override qilamiz?',
    template: 'There is one important rule in Java: if two objects are equal, they must have the same hash code. A HashSet or a HashMap uses hashCode to find the bucket, and then it uses equals to compare a few elements there. If we override only equals, two equal objects can go to different buckets. Then a set can have duplicates, and this is a bug. So each class with equals should also have hashCode.',
    tip: "Reja: qoida → HashSet qanday ishlaydi → faqat bittasini yozsak nima bo'ladi. 13-kundagi HashMap javobi bu yerda ham kerak bo'ladi.",
  },
}
