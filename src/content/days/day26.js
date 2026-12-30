export default {
  day: 26,
  english: "O'xshashlik va farq: the same as, different from, like, itself",
  java: "Pass by value, int va Integer",
  goal: "Ikki narsa bir xilmi yoki boshqami, aniq tushuntira olasiz.",
  grammar: [
    {
      title: 'Qachon ishlatiladi',
      body: `| Shakl | Ma'nosi | Misol |
|---|---|---|
| **the same … (as)** | bir xil | \`a\` has **the same** value **as** \`b\`. |
| **different from** | …dan farqli | \`int\` is **different from** \`Integer\`. |
| **like** | …ga o'xshash | A reference is **like** an address. |
| **itself** | o'zi | We don't copy the object **itself**. |`,
    },
    {
      title: 'Tuzilishi',
      body: `- **the same + ot + as**: *It has **the same type as** this field.* **the** tushib qolmaydi.
- **be different from**: *A copy **is different from** the original.*
- **be / look / work + like + ot**: *It **works like** a box.*
- O'zlik olmoshi: I → **myself**, you → **yourself**, he → **himself**, it → **itself**, we → **ourselves**, they → **themselves**.`,
    },
    {
      title: "Ko'p uchraydigan xato",
      body: `❌ *They have same value.* → ✅ *They have **the same** value.*

❌ *It is the same like this one.* → ✅ *It is **the same as** this one.*

❌ *It is like as an address.* → ✅ *It is **like** an address.*`,
    },
  ],
  reading: [
    { en: 'Java always passes arguments by value. The method gets a copy, not the variable **itself**.', uz: "Java argumentlarni doim qiymat bo'yicha uzatadi. Metod o'zgaruvchining o'zini emas, nusxasini oladi." },
    { en: 'If we pass an `int`, the copy has **the same** value. But a change in the method doesn\'t change our variable.', uz: "`int` uzatsak, nusxaning qiymati bir xil bo'ladi. Lekin metod ichidagi o'zgarish bizning o'zgaruvchini o'zgartirmaydi." },
    { en: 'A reference is **like** an address. If we pass an object, Java copies the address, not the object **itself**.', uz: "Havola manzilga o'xshaydi. Obyekt uzatsak, Java obyektning o'zini emas, manzilini nusxalaydi." },
    { en: 'Both references show **the same** object. That\'s why the method can change its fields.', uz: "Ikkala havola bitta obyektni ko'rsatadi. Shuning uchun metod uning maydonlarini o'zgartira oladi." },
    { en: '`int` is a primitive type. It is **different from** `Integer`, which is an object.', uz: "`int` primitiv tip. U obyekt bo'lgan `Integer` dan farq qiladi." },
    { en: 'Java can change `int` to `Integer` **itself**. This is called autoboxing.', uz: "Java `int` ni `Integer` ga o'zi aylantira oladi. Bu autoboxing deb ataladi." },
    { en: 'An `Integer` can be `null`, but an `int` can\'t. If we change `null` to `int`, there is a `NullPointerException`.', uz: "`Integer` `null` bo'lishi mumkin, `int` esa yo'q. `null` ni `int` ga aylantirsak, `NullPointerException` bo'ladi." },
    { en: 'Two `Integer` objects can have **the same** value, but they can be different objects. So we compare them with `equals`.', uz: "Ikki `Integer` obyektining qiymati bir xil bo'lishi, lekin o'zi boshqa-boshqa obyekt bo'lishi mumkin. Shuning uchun ularni `equals` bilan solishtiramiz." },
  ],
  vocab: [
    ['to pass', 'uzatish (metodga)'],
    ['argument', 'argument (metodga beriladigan qiymat)'],
    ['copy', 'nusxa'],
    ['address', 'manzil'],
    ['primitive type', 'primitiv (oddiy) tip'],
    ['wrapper class', "wrapper klass (primitivni o'rab turgan klass)"],
    ['original', 'asl nusxa'],
  ],
  examples: [
    {
      title: 'Metod nusxa oladi',
      file: 'Main.java',
      code: `class User {
    String name;

    User(String name) {
        this.name = name;
    }
}

public class Main {
    static void change(int number) {
        number = 100;
    }

    static void rename(User user) {
        user.name = "Guli";
    }

    static void replace(User user) {
        user = new User("Vali");
    }

    public static void main(String[] args) {
        int number = 5;
        change(number);
        System.out.println(number);

        User user = new User("Ali");
        rename(user);
        System.out.println(user.name);

        replace(user);
        System.out.println(user.name);
    }
}`,
      output: '5\nGuli\nGuli',
      lines: [
        { en: '`change` works with a copy, so our number is **the same**.', uz: "`change` nusxa bilan ishlaydi, shuning uchun sonimiz o'sha-o'sha." },
        { en: '`rename` changes the object **itself**, because both references show it.', uz: "`rename` obyektning o'zini o'zgartiradi, chunki ikkala havola ham uni ko'rsatadi." },
        { en: '`replace` puts a new address only in its own copy.', uz: "`replace` yangi manzilni faqat o'zining nusxasiga yozadi." },
      ],
    },
    {
      title: "Integer va == xavfi",
      file: 'Main.java',
      code: `public class Main {
    public static void main(String[] args) {
        Integer a = 100;
        Integer b = 100;
        System.out.println(a == b);

        Integer c = 1000;
        Integer d = 1000;
        System.out.println(c == d);
        System.out.println(c.equals(d));
    }
}`,
      output: 'true\nfalse\ntrue',
      lines: [
        { en: 'Java keeps ready objects for numbers from -128 to 127, so `a` and `b` are **the same** object.', uz: "Java -128 dan 127 gacha sonlar uchun tayyor obyektlar saqlaydi, shuning uchun `a` va `b` bitta obyekt." },
        { en: '`c` and `d` have **the same** value, but here they are two objects.', uz: "`c` va `d` ning qiymati bir xil, lekin bu yerda ular ikkita obyekt." },
      ],
    },
    {
      title: 'null ni int ga aylantirish',
      file: 'Main.java',
      code: `public class Main {
    public static void main(String[] args) {
        Integer count = null;
        System.out.println("Start");
        int number = count;
        System.out.println(number);
    }
}`,
      output: 'Start',
      crash: 'Exception in thread "main" java.lang.NullPointerException: Cannot invoke "java.lang.Integer.intValue()"',
      lines: [
        { en: 'An `int` is **different from** an `Integer`: it can\'t be `null`.', uz: "`int` `Integer` dan farq qiladi: u `null` bo'la olmaydi." },
      ],
    },
  ],
  exercises: [
    { id: 'd26-1', type: 'gap', prompt: 'Takrorlash (25-kun). might bilan yozing: be', text: 'An Integer ___ null, so check it first.', answers: ['might be'] },
    { id: 'd26-2', type: 'gap', prompt: "«Bir xil» so'zini yozing (2 ta so'z).", text: 'Both variables have ___ value.', answers: ['the same'], hint: 'the ni unutmang.' },
    { id: 'd26-3', type: 'gap', prompt: "Bo'sh joyga mos predlogni yozing.", text: 'An int is different ___ an Integer.', answers: ['from'] },
    { id: 'd26-4', type: 'gap', prompt: 'as yoki like?', text: 'A reference works ___ an address.', answers: ['like'] },
    { id: 'd26-5', type: 'gap', prompt: "O'zlik olmoshini yozing.", text: 'Java copies the address, not the object ___.', answers: ['itself'] },
    { id: 'd26-6', type: 'order', prompt: 'Gap tuzing (This class bilan boshlang).', words: ['This', 'class', 'is', 'different', 'from', 'that', 'one.'] },
    { id: 'd26-7', type: 'translate', prompt: 'Inglizchaga tarjima qiling: «Ularning qiymati bir xil.»', answers: ['They have the same value', 'Their value is the same', 'Their values are the same'] },
    { id: 'd26-8', type: 'translate', prompt: 'Xatoni tuzatib, gapni qayta yozing: «This type is the same like int.»', answers: ['This type is the same as int', 'This type is like int'] },
    { id: 'd26-9', type: 'code', exact: true, prompt: "Ikki Integer qiymatini to'g'ri solishtiring. Metod nomini yozing.", code: 'Integer a = 1000;\nInteger b = 1000;\nSystem.out.println(a.___(b));', answers: ['equals'] },
    { id: 'd26-10', type: 'code', prompt: 'Dastur nimani chiqaradi?', code: 'class Calc {\n    static void add(int n) {\n        n = n + 10;\n    }\n}\n\n// main ichida:\nint n = 1;\nCalc.add(n);\nSystem.out.println(n);', answers: ['1'], hint: 'Metod faqat nusxani oladi.' },
  ],
  quiz: [
    { q: 'How does Java pass an object to a method?', options: ['It copies the whole object.', 'It copies the reference.', 'It passes the variable itself.'], answer: 1, explain: "Java doim pass by value: obyekt uchun havolaning nusxasi uzatiladi." },
    { q: "Qaysi gap to'g'ri?", options: ['They have same type.', 'They have the same type.', 'They have a same type.'], answer: 1, explain: 'same oldidan the keladi.' },
    { q: 'What is autoboxing?', options: ['Java changes int to Integer itself.', 'Java deletes an object itself.', 'Java copies an array.'], answer: 0, explain: "Primitiv → wrapper avtomatik aylanadi. Teskarisi unboxing." },
    { q: 'Which value can an int never have?', options: ['0', '-5', 'null'], answer: 2, explain: "null faqat obyekt tiplarida bo'ladi." },
    { q: 'A method changes a field of our object. Do we see the change?', options: ['Yes, because it is the same object.', 'No, because Java copies the object.', 'Only if the field is static.'], answer: 0, explain: "Ikkala havola bitta obyektni ko'rsatadi." },
    { q: 'I wrote this code ___.', options: ['itself', 'me', 'myself'], answer: 2, explain: "I → myself: o'zim yozdim." },
  ],
  speaking: {
    question: 'Is Java pass by value or pass by reference?',
    uz: "Java'da argumentlar qiymat bo'yicha uzatiladimi yoki havola bo'yichami?",
    template: "Java is always pass by value. A method gets a copy, not the variable itself. If we pass an int, the method gets a copy of the number, so our variable doesn't change. If we pass an object, the method gets a copy of the reference. The copy shows the same object, so the method can change its fields. But if the method puts a new object in this variable, we don't see it outside.",
    tip: "Birinchi gapning o'zida aniq javob bering: always pass by value. Keyin int va obyekt misolini alohida ayting.",
  },
}
