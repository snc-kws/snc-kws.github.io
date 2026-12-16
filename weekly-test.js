/* ==========================================================
   WEEKLY TEST  /  साप्ताहिक टेस्ट
   ----------------------------------------------------------
   PART 1 - LINKS: one Google Form per test paper.
     Names are course-subject-paper, e.g. "kv9-sst-2" = KV Class 9,
     Social Science, paper 2.
     Paste each Google Form link between the quotes after  link:
     e.g.  link: "https://forms.gle/AbCdEf123" },
     An empty link ("") shows "link coming soon".
   PART 2 - SCHEDULE: every Sunday each course has ONE test
     (date = YYYY-MM-DD), so the same date appears once per course.
     The website shows all tests of the latest date as
     "This week's tests". Change dates or order freely; the
     test: value must match a name from PART 1 (e.g. "kv9-sst-2").
   TEST TIME: each link works only on its scheduled date between
     openTime and closeTime (India time). Before/after, the website
     shows "opens on" / "closed" instead of the link.
   PART 3 - RESULTS: 3 days after each test, add the TOP 5
     of each course (one block per course per week).
     Copy the example block, remove the // at the start of its lines,
     set test: and date:, and list students in rank order.
   Only edit text inside the quotes. Keep the commas and brackets.
   ========================================================== */
var WEEKLY_TEST = {
  openTime: "13:00",
  closeTime: "17:30",

  tests: {
    // JNV Class 6
    "jnv6-mat-1": { course: "नवोदय कक्षा 6 / JNV Class 6", subject: "मानसिक योग्यता / Mental Ability", paper: 1, link: "" },
    "jnv6-arith-1": { course: "नवोदय कक्षा 6 / JNV Class 6", subject: "अंकगणित / Arithmetic", paper: 1, link: "" },
    "jnv6-lang-1": { course: "नवोदय कक्षा 6 / JNV Class 6", subject: "भाषा (हिन्दी) / Language (Hindi)", paper: 1, link: "" },
    "jnv6-mat-2": { course: "नवोदय कक्षा 6 / JNV Class 6", subject: "मानसिक योग्यता / Mental Ability", paper: 2, link: "" },
    "jnv6-arith-2": { course: "नवोदय कक्षा 6 / JNV Class 6", subject: "अंकगणित / Arithmetic", paper: 2, link: "" },
    "jnv6-mat-3": { course: "नवोदय कक्षा 6 / JNV Class 6", subject: "मानसिक योग्यता / Mental Ability", paper: 3, link: "" },
    "jnv6-lang-2": { course: "नवोदय कक्षा 6 / JNV Class 6", subject: "भाषा (हिन्दी) / Language (Hindi)", paper: 2, link: "" },
    "jnv6-mat-4": { course: "नवोदय कक्षा 6 / JNV Class 6", subject: "मानसिक योग्यता / Mental Ability", paper: 4, link: "" },
    "jnv6-arith-3": { course: "नवोदय कक्षा 6 / JNV Class 6", subject: "अंकगणित / Arithmetic", paper: 3, link: "" },
    "jnv6-mat-5": { course: "नवोदय कक्षा 6 / JNV Class 6", subject: "मानसिक योग्यता / Mental Ability", paper: 5, link: "" },

    // JNV Class 9
    "jnv9-maths-1": { course: "नवोदय कक्षा 9 / JNV Class 9", subject: "गणित / Maths", paper: 1, link: "" },
    "jnv9-sci-1": { course: "नवोदय कक्षा 9 / JNV Class 9", subject: "विज्ञान / Science", paper: 1, link: "" },
    "jnv9-eng-1": { course: "नवोदय कक्षा 9 / JNV Class 9", subject: "अंग्रेज़ी / English", paper: 1, link: "" },
    "jnv9-hin-1": { course: "नवोदय कक्षा 9 / JNV Class 9", subject: "हिन्दी / Hindi", paper: 1, link: "" },
    "jnv9-maths-2": { course: "नवोदय कक्षा 9 / JNV Class 9", subject: "गणित / Maths", paper: 2, link: "" },
    "jnv9-sci-2": { course: "नवोदय कक्षा 9 / JNV Class 9", subject: "विज्ञान / Science", paper: 2, link: "" },
    "jnv9-eng-2": { course: "नवोदय कक्षा 9 / JNV Class 9", subject: "अंग्रेज़ी / English", paper: 2, link: "" },
    "jnv9-hin-2": { course: "नवोदय कक्षा 9 / JNV Class 9", subject: "हिन्दी / Hindi", paper: 2, link: "" },
    "jnv9-maths-3": { course: "नवोदय कक्षा 9 / JNV Class 9", subject: "गणित / Maths", paper: 3, link: "" },
    "jnv9-sci-3": { course: "नवोदय कक्षा 9 / JNV Class 9", subject: "विज्ञान / Science", paper: 3, link: "" },

    // Atal Awasiya Class 6
    "aav6-mat-1": { course: "अटल आवासीय कक्षा 6 / Atal Awasiya Class 6", subject: "मानसिक योग्यता / Mental Ability", paper: 1, link: "" },
    "aav6-arith-1": { course: "अटल आवासीय कक्षा 6 / Atal Awasiya Class 6", subject: "अंकगणित / Arithmetic", paper: 1, link: "" },
    "aav6-lang-1": { course: "अटल आवासीय कक्षा 6 / Atal Awasiya Class 6", subject: "भाषा (हिन्दी) / Language (Hindi)", paper: 1, link: "" },
    "aav6-mat-2": { course: "अटल आवासीय कक्षा 6 / Atal Awasiya Class 6", subject: "मानसिक योग्यता / Mental Ability", paper: 2, link: "" },
    "aav6-arith-2": { course: "अटल आवासीय कक्षा 6 / Atal Awasiya Class 6", subject: "अंकगणित / Arithmetic", paper: 2, link: "" },
    "aav6-mat-3": { course: "अटल आवासीय कक्षा 6 / Atal Awasiya Class 6", subject: "मानसिक योग्यता / Mental Ability", paper: 3, link: "" },
    "aav6-lang-2": { course: "अटल आवासीय कक्षा 6 / Atal Awasiya Class 6", subject: "भाषा (हिन्दी) / Language (Hindi)", paper: 2, link: "" },
    "aav6-mat-4": { course: "अटल आवासीय कक्षा 6 / Atal Awasiya Class 6", subject: "मानसिक योग्यता / Mental Ability", paper: 4, link: "" },
    "aav6-arith-3": { course: "अटल आवासीय कक्षा 6 / Atal Awasiya Class 6", subject: "अंकगणित / Arithmetic", paper: 3, link: "" },
    "aav6-mat-5": { course: "अटल आवासीय कक्षा 6 / Atal Awasiya Class 6", subject: "मानसिक योग्यता / Mental Ability", paper: 5, link: "" },

    // Atal Awasiya Class 9
    "aav9-maths-1": { course: "अटल आवासीय कक्षा 9 / Atal Awasiya Class 9", subject: "गणित / Maths", paper: 1, link: "" },
    "aav9-sci-1": { course: "अटल आवासीय कक्षा 9 / Atal Awasiya Class 9", subject: "विज्ञान / Science", paper: 1, link: "" },
    "aav9-eng-1": { course: "अटल आवासीय कक्षा 9 / Atal Awasiya Class 9", subject: "अंग्रेज़ी / English", paper: 1, link: "" },
    "aav9-hin-1": { course: "अटल आवासीय कक्षा 9 / Atal Awasiya Class 9", subject: "हिन्दी / Hindi", paper: 1, link: "" },
    "aav9-maths-2": { course: "अटल आवासीय कक्षा 9 / Atal Awasiya Class 9", subject: "गणित / Maths", paper: 2, link: "" },
    "aav9-sci-2": { course: "अटल आवासीय कक्षा 9 / Atal Awasiya Class 9", subject: "विज्ञान / Science", paper: 2, link: "" },
    "aav9-eng-2": { course: "अटल आवासीय कक्षा 9 / Atal Awasiya Class 9", subject: "अंग्रेज़ी / English", paper: 2, link: "" },
    "aav9-hin-2": { course: "अटल आवासीय कक्षा 9 / Atal Awasiya Class 9", subject: "हिन्दी / Hindi", paper: 2, link: "" },
    "aav9-maths-3": { course: "अटल आवासीय कक्षा 9 / Atal Awasiya Class 9", subject: "गणित / Maths", paper: 3, link: "" },
    "aav9-sci-3": { course: "अटल आवासीय कक्षा 9 / Atal Awasiya Class 9", subject: "विज्ञान / Science", paper: 3, link: "" },

    // KV Class 9
    "kv9-maths-1": { course: "केन्द्रीय विद्यालय कक्षा 9 / KV Class 9", subject: "गणित / Maths", paper: 1, link: "" },
    "kv9-sci-1": { course: "केन्द्रीय विद्यालय कक्षा 9 / KV Class 9", subject: "विज्ञान / Science", paper: 1, link: "" },
    "kv9-sst-1": { course: "केन्द्रीय विद्यालय कक्षा 9 / KV Class 9", subject: "सामाजिक विज्ञान / Social Science", paper: 1, link: "" },
    "kv9-eng-1": { course: "केन्द्रीय विद्यालय कक्षा 9 / KV Class 9", subject: "अंग्रेज़ी / English", paper: 1, link: "" },
    "kv9-hin-1": { course: "केन्द्रीय विद्यालय कक्षा 9 / KV Class 9", subject: "हिन्दी / Hindi", paper: 1, link: "" },
    "kv9-maths-2": { course: "केन्द्रीय विद्यालय कक्षा 9 / KV Class 9", subject: "गणित / Maths", paper: 2, link: "" },
    "kv9-sci-2": { course: "केन्द्रीय विद्यालय कक्षा 9 / KV Class 9", subject: "विज्ञान / Science", paper: 2, link: "" },
    "kv9-sst-2": { course: "केन्द्रीय विद्यालय कक्षा 9 / KV Class 9", subject: "सामाजिक विज्ञान / Social Science", paper: 2, link: "" },
    "kv9-eng-2": { course: "केन्द्रीय विद्यालय कक्षा 9 / KV Class 9", subject: "अंग्रेज़ी / English", paper: 2, link: "" },
    "kv9-hin-2": { course: "केन्द्रीय विद्यालय कक्षा 9 / KV Class 9", subject: "हिन्दी / Hindi", paper: 2, link: "" },

    // Army Public School
    "aps-maths-1": { course: "आर्मी पब्लिक स्कूल / Army Public School", subject: "गणित / Maths", paper: 1, link: "" },
    "aps-eng-1": { course: "आर्मी पब्लिक स्कूल / Army Public School", subject: "अंग्रेज़ी / English", paper: 1, link: "" },
    "aps-sci-1": { course: "आर्मी पब्लिक स्कूल / Army Public School", subject: "विज्ञान / Science", paper: 1, link: "" },
    "aps-hin-1": { course: "आर्मी पब्लिक स्कूल / Army Public School", subject: "हिन्दी / Hindi", paper: 1, link: "" },
    "aps-maths-2": { course: "आर्मी पब्लिक स्कूल / Army Public School", subject: "गणित / Maths", paper: 2, link: "" },
    "aps-eng-2": { course: "आर्मी पब्लिक स्कूल / Army Public School", subject: "अंग्रेज़ी / English", paper: 2, link: "" },
    "aps-sci-2": { course: "आर्मी पब्लिक स्कूल / Army Public School", subject: "विज्ञान / Science", paper: 2, link: "" },
    "aps-hin-2": { course: "आर्मी पब्लिक स्कूल / Army Public School", subject: "हिन्दी / Hindi", paper: 2, link: "" },
    "aps-maths-3": { course: "आर्मी पब्लिक स्कूल / Army Public School", subject: "गणित / Maths", paper: 3, link: "" },
    "aps-eng-3": { course: "आर्मी पब्लिक स्कूल / Army Public School", subject: "अंग्रेज़ी / English", paper: 3, link: "" },
  },

  schedule: [
    // week 1
    { date: "2026-12-20", test: "jnv6-mat-1" },
    { date: "2026-12-20", test: "jnv9-maths-1" },
    { date: "2026-12-20", test: "aav6-mat-1" },
    { date: "2026-12-20", test: "aav9-maths-1" },
    { date: "2026-12-20", test: "kv9-maths-1" },
    { date: "2026-12-20", test: "aps-maths-1" },
    // week 2
    { date: "2026-12-27", test: "jnv6-arith-1" },
    { date: "2026-12-27", test: "jnv9-sci-1" },
    { date: "2026-12-27", test: "aav6-arith-1" },
    { date: "2026-12-27", test: "aav9-sci-1" },
    { date: "2026-12-27", test: "kv9-sci-1" },
    { date: "2026-12-27", test: "aps-eng-1" },
    // week 3
    { date: "2027-01-03", test: "jnv6-lang-1" },
    { date: "2027-01-03", test: "jnv9-eng-1" },
    { date: "2027-01-03", test: "aav6-lang-1" },
    { date: "2027-01-03", test: "aav9-eng-1" },
    { date: "2027-01-03", test: "kv9-sst-1" },
    { date: "2027-01-03", test: "aps-sci-1" },
    // week 4
    { date: "2027-01-10", test: "jnv6-mat-2" },
    { date: "2027-01-10", test: "jnv9-hin-1" },
    { date: "2027-01-10", test: "aav6-mat-2" },
    { date: "2027-01-10", test: "aav9-hin-1" },
    { date: "2027-01-10", test: "kv9-eng-1" },
    { date: "2027-01-10", test: "aps-hin-1" },
    // week 5
    { date: "2027-01-17", test: "jnv6-arith-2" },
    { date: "2027-01-17", test: "jnv9-maths-2" },
    { date: "2027-01-17", test: "aav6-arith-2" },
    { date: "2027-01-17", test: "aav9-maths-2" },
    { date: "2027-01-17", test: "kv9-hin-1" },
    { date: "2027-01-17", test: "aps-maths-2" },
    // week 6
    { date: "2027-01-24", test: "jnv6-mat-3" },
    { date: "2027-01-24", test: "jnv9-sci-2" },
    { date: "2027-01-24", test: "aav6-mat-3" },
    { date: "2027-01-24", test: "aav9-sci-2" },
    { date: "2027-01-24", test: "kv9-maths-2" },
    { date: "2027-01-24", test: "aps-eng-2" },
    // week 7
    { date: "2027-01-31", test: "jnv6-lang-2" },
    { date: "2027-01-31", test: "jnv9-eng-2" },
    { date: "2027-01-31", test: "aav6-lang-2" },
    { date: "2027-01-31", test: "aav9-eng-2" },
    { date: "2027-01-31", test: "kv9-sci-2" },
    { date: "2027-01-31", test: "aps-sci-2" },
    // week 8
    { date: "2027-02-07", test: "jnv6-mat-4" },
    { date: "2027-02-07", test: "jnv9-hin-2" },
    { date: "2027-02-07", test: "aav6-mat-4" },
    { date: "2027-02-07", test: "aav9-hin-2" },
    { date: "2027-02-07", test: "kv9-sst-2" },
    { date: "2027-02-07", test: "aps-hin-2" },
    // week 9
    { date: "2027-02-14", test: "jnv6-arith-3" },
    { date: "2027-02-14", test: "jnv9-maths-3" },
    { date: "2027-02-14", test: "aav6-arith-3" },
    { date: "2027-02-14", test: "aav9-maths-3" },
    { date: "2027-02-14", test: "kv9-eng-2" },
    { date: "2027-02-14", test: "aps-maths-3" },
    // week 10
    { date: "2027-02-21", test: "jnv6-mat-5" },
    { date: "2027-02-21", test: "jnv9-sci-3" },
    { date: "2027-02-21", test: "aav6-mat-5" },
    { date: "2027-02-21", test: "aav9-sci-3" },
    { date: "2027-02-21", test: "kv9-hin-2" },
    { date: "2027-02-21", test: "aps-eng-3" },
  ],

  results: [
    // { test: "jnv6-mat-1", date: "2026-12-23", top: [
    //     { name: "राम कुमार", marks: "24/25" },
    //     { name: "सीता देवी", marks: "23/25" },
    //     { name: "मोहन यादव", marks: "22/25" },
    //     { name: "गीता सिंह", marks: "21/25" },
    //     { name: "अमन वर्मा", marks: "20/25" },
    //   ] },
  ]
};
