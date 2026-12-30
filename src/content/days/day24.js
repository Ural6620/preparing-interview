export default {
  day: 24,
  english: 'used to: ilgari shunday edi, endi emas',
  java: 'Generics',
  goal: "Ilgari qanday bo'lganini va hozir nima o'zgarganini solishtirib gapira olasiz.",
  grammar: [
    {
      title: 'Qachon ishlatiladi',
      body: `**used to** ilgari doim bo'lgan, lekin hozir yo'q odat yoki holat uchun. O'zbekcha "ilgari … qilardim":

- *I **used to write** PHP. Now I write Java.*
- *Java **used to have** no generics.*

Bir marta bo'lgan ish uchun Past Simple kerak: *I **fixed** a bug yesterday.*`,
    },
    {
      title: 'Tuzilishi',
      body: `**used to + fe'l**, hamma shaxs bilan bir xil

- *We **used to check** the type by hand.*
- Inkor: *We **didn't use to** write tests.*
- Savol: ***Did** you **use to** work with PHP?*

did bor joyda **use to** yoziladi, d siz.`,
    },
    {
      title: "Ko'p uchraydigan xato",
      body: `Uchta o'xshash shakl bor:

| Shakl | Ma'nosi |
|---|---|
| I **used to write** PHP. | ilgari yozardim |
| It **is used to store** data. | saqlash uchun ishlatiladi (Passive) |
| I **am used to writing** tests. | test yozishga o'rganib qolganman |

❌ *I used to writing PHP.* → ✅ *I used to **write** PHP.*

❌ *I use to work there.* → ✅ *I **used to** work there.*`,
    },
  ],
  reading: [
    { en: 'Before Java 5, there were no generics. A list **used to hold** objects of any type.', uz: "Java 5 dan oldin generics yo'q edi. Ro'yxat har qanday tipdagi obyektlarni saqlardi." },
    { en: 'Developers **used to cast** every element to the right type.', uz: "Dasturchilar har bir elementni kerakli tipga cast qilardi." },
    { en: 'If the type was wrong, the program **used to crash** at runtime.', uz: "Tip noto'g'ri bo'lsa, dastur ishlayotgan paytda to'xtab qolardi." },
    { en: 'Now we write the type in angle brackets, for example `List<String>`.', uz: "Endi tipni burchakli qavs ichida yozamiz, masalan `List<String>`." },
    { en: 'The compiler checks the type, so we find mistakes before running the program.', uz: "Kompilyator tipni tekshiradi, shuning uchun xatolarni dasturni ishga tushirishdan oldin topamiz." },
    { en: 'We can also write our own generic class. The letter `T` is a type parameter.', uz: "O'zimiz ham generic klass yozishimiz mumkin. `T` harfi tip parametri." },
    { en: 'I **used to write** one class for each type. Now one generic class works with all of them.', uz: "Ilgari har bir tip uchun alohida klass yozardim. Endi bitta generic klass hammasi bilan ishlaydi." },
    { en: 'Generics are for the compiler. An object doesn\'t know its type parameter at runtime. This is called type erasure.', uz: "Generics kompilyator uchun. Dastur ishlayotganda obyekt o'z tip parametrini bilmaydi. Bu type erasure deb ataladi." },
  ],
  vocab: [
    ['generics', 'generics (tip parametrlari)'],
    ['to cast', "cast qilish (tipni o'zgartirib o'qish)"],
    ['at runtime', 'dastur ishlayotgan paytda'],
    ['angle brackets', 'burchakli qavslar < >'],
    ['type parameter', 'tip parametri'],
    ['by hand', "qo'lda"],
    ['type erasure', "type erasure (tip ma'lumotining o'chirilishi)"],
  ],
  examples: [
    {
      title: 'Ilgari: generics yo\'q',
      file: 'Main.java',
      code: `import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List names = new ArrayList();
        names.add("Ali");
        names.add(25);
        for (Object item : names) {
            String name = (String) item;
            System.out.println(name);
        }
    }
}`,
      output: 'Ali',
      crash: 'Exception in thread "main" java.lang.ClassCastException: class java.lang.Integer cannot be cast to class java.lang.String',
      lines: [
        { en: 'Java code **used to look** like this. The list takes a text and a number.', uz: "Java kodi ilgari shunday ko'rinardi. Ro'yxat matnni ham, sonni ham oladi." },
        { en: 'The program compiles, but it crashes on the second element.', uz: "Dastur kompilyatsiya bo'ladi, lekin ikkinchi elementda to'xtab qoladi." },
      ],
    },
    {
      title: 'Hozir: kompilyator tekshiradi',
      file: 'Main.java',
      code: `import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> names = new ArrayList<>();
        names.add("Ali");
        names.add(25);
    }
}`,
      error: 'incompatible types: int cannot be converted to String',
      lines: [
        { en: 'The same mistake is now found by the compiler.', uz: "O'sha xatoni endi kompilyator topadi." },
        { en: 'We don\'t have to cast the elements of this list.', uz: "Bu ro'yxatning elementlarini cast qilishimiz shart emas." },
      ],
    },
    {
      title: "O'z generic klassimiz",
      file: 'Main.java',
      code: `class Box<T> {
    private final T value;

    Box(T value) {
        this.value = value;
    }

    T get() {
        return value;
    }
}

public class Main {
    public static void main(String[] args) {
        Box<String> text = new Box<>("java");
        Box<Integer> number = new Box<>(5);
        System.out.println(text.get().toUpperCase());
        System.out.println(number.get() + 1);
    }
}`,
      output: 'JAVA\n6',
      lines: [
        { en: 'In the first box, `T` is `String`. In the second box, it is `Integer`.', uz: "Birinchi qutida `T` bu `String`. Ikkinchisida `Integer`." },
        { en: 'We **used to need** two classes for this: one for text and one for numbers.', uz: "Ilgari bunga ikkita klass kerak bo'lardi: biri matn, biri son uchun." },
        { en: 'We can\'t use `int` here. Generics work only with objects.', uz: "Bu yerda `int` ishlatib bo'lmaydi. Generics faqat obyektlar bilan ishlaydi." },
      ],
    },
  ],
  exercises: [
    { id: 'd24-1', type: 'gap', prompt: "Takrorlash (23-kun). Fe'lni to'g'ri shaklda yozing: write", text: 'Generics let us ___ safer code.', answers: ['write'] },
    { id: 'd24-2', type: 'gap', prompt: 'used to bilan yozing: work', text: 'I ___ with PHP, but now I use Java.', answers: ['used to work'] },
    { id: 'd24-3', type: 'gap', prompt: "used to ni inkor shaklda yozing.", text: 'We ___ write tests, but now we do.', answers: ["didn't use to"], hint: 'did bor joyda use to, d siz.' },
    { id: 'd24-4', type: 'gap', prompt: "Savolni to'ldiring.", text: 'Did you ___ to cast every element?', answers: ['use'] },
    { id: 'd24-5', type: 'gap', prompt: "Past Simple yoki used to? Fe'lni yozing: fix", text: 'I ___ one bug yesterday.', answers: ['fixed'], hint: "Bir marta bo'lgan ish." },
    { id: 'd24-6', type: 'order', prompt: 'Gap tuzing.', words: ['I', 'used', 'to', 'write', 'code', 'in', 'PHP.'] },
    { id: 'd24-7', type: 'translate', prompt: "Inglizchaga tarjima qiling (used to bilan): «Ilgari men bankda ishlardim.»", answers: ['I used to work in a bank', 'I used to work at a bank', 'I used to work for a bank', 'I used to work in the bank', 'I used to work at the bank'] },
    { id: 'd24-8', type: 'translate', prompt: 'Xatoni tuzatib, gapni qayta yozing: «She used to writing Python.»', answers: ['She used to write Python'] },
    { id: 'd24-9', type: 'code', exact: true, prompt: "Ro'yxat faqat butun sonlarni saqlasin. Tipni yozing.", code: 'List<___> numbers = new ArrayList<>();\nnumbers.add(10);\nint first = numbers.get(0);', answers: ['Integer'], hint: "int emas: generics faqat obyekt tiplari bilan ishlaydi." },
    { id: 'd24-10', type: 'code', prompt: 'Dastur nimani chiqaradi?', code: 'class Pair<A, B> {\n    A first;\n    B second;\n\n    Pair(A first, B second) {\n        this.first = first;\n        this.second = second;\n    }\n}\n\n// main ichida:\nPair<String, Integer> p = new Pair<>("Ali", 25);\nSystem.out.println(p.first + " " + p.second);', answers: ['Ali 25'] },
  ],
  quiz: [
    { q: 'Why do we use generics?', options: ['The program runs without a JVM.', 'The compiler can check types.', 'All fields become static.'], answer: 1, explain: "Asosiy foyda: xato tip kompilyatsiya paytida topiladi va cast kerak bo'lmaydi." },
    { q: 'I ___ Eclipse, but now I use IntelliJ.', options: ['use to use', 'am used to use', 'used to use'], answer: 2, explain: "Ilgarigi odat → used to + fe'l." },
    { q: 'Which line compiles?', options: ['List<Integer> a = new ArrayList<>();', 'List<int> a = new ArrayList<>();', 'List<String> a = new ArrayList<Integer>();'], answer: 0, explain: "int primitiv tip, uni < > ichiga yozib bo'lmaydi. Uchinchisida tiplar mos emas." },
    { q: 'What is type erasure?', options: ['Java deletes unused classes.', 'We remove a type by hand.', 'Objects have no type parameters at runtime.'], answer: 2, explain: "Shuning uchun ishlayotgan paytda List<String> va List<Integer> bir xil klass." },
    { q: '___ you use to work in a team?', options: ['Did', 'Do', 'Were'], answer: 0, explain: 'Did + use to.' },
    { q: 'A HashMap is used to ___ pairs. Bu gapda nima keladi?', options: ['storing', 'store', 'stored'], answer: 1, explain: "Bu Passive: is used to + fe'l, … uchun ishlatiladi." },
  ],
  speaking: {
    question: 'What are generics, and why do we use them?',
    uz: 'Generics nima va u nega kerak?',
    template: "Generics let us write a type as a parameter, for example a list of strings. Before Java 5, a list used to hold objects of any type. Developers used to cast every element, and a wrong cast used to crash the program. Now the compiler checks the types, so we find mistakes earlier. We can also write one generic class and use it with many types.",
    tip: "Ilgari → hozir tartibida ayting: used to … , now … . Shunda javob hikoyaga o'xshaydi va eslab qolish oson.",
  },
}
