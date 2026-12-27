const consonants = "कखगघङचछजझञटठडढणतथदधनपफबभमयरलवशषसहळक़ख़ग़ज़ड़ढ़फ़",
  latin =
    "k kh g gh n ch chh j jh n t th d dh n t th d dh n p ph b bh m y r l v sh sh s h l q kh g z d dh f".split(
      " ",
    );
const vowels = Object.fromEntries(
  [..."अआइईउऊऋएऐओऔऑािीुूृेैोौॉंँः्"].map((x, i) => [
    x,
    [
      "a",
      "aa",
      "i",
      "ee",
      "u",
      "oo",
      "ri",
      "e",
      "ai",
      "o",
      "au",
      "o",
      "a",
      "i",
      "i",
      "u",
      "oo",
      "ri",
      "e",
      "ai",
      "o",
      "au",
      "o",
      "n",
      "n",
      "h",
      "",
    ][i],
  ]),
);
const words = Object.fromEntries(
  `है hai हैं hain का ka की ki के ke को ko एक ek दो do और aur मैं main में mein पर par से se जब jab तक tak यह yeh वह woh कि ki या ya लिए liye उसे use नहीं nahi सही sahi छोटे chhote बड़ा bada कहाँ kahan पूरा poora पूरे poore पूरी poori फिर phir कर kar कर सकते sakte अपना apna अपने apne बाद baad पहले pehle पहला pehla जैसे jaise वाले wale वाला wala वाली wali साफ saaf रख रखें rakhein पढ़ें padhein साथ saath हर har आप aap बात baat आता aata होता hota होते hote होती hoti लगाएँ lagayein करें karein देता deta देता deta मान maan भेजें bhejein जाँचें jaanchein ताकि taaki पहचान pehchaan खाली khaali भी bhi क्या kya क्यों kyon कैसे kaise बिना bina दोनों dono अलग alag पास paas बनता banta पड़ता padta बार baar नाम naam अगर agar समय samay कुछ kuch बहुत bahut सिर्फ sirf ज़रूरी zaroori ही hi इस्तेमाल istemaal चाहिए chahiye शुरुआती shuruaati जानें jaanein सीखें seekhein देखें dekhein करें karein न na रहें rahein साथ saath जगह jagah लें lein चलाएँ chalayein शुरू shuru दिए diye अंदर andar बाहर baahar यहाँ yahan कोई koi उसे use जितना jitna उसकी uski उसके uske उसका uska हुए hue काम kaam सुविधा suvidha डेटा data ताकि taaki नई nayi नया naya इसी isi गए gaye गई gayi गईं gayin डालें daalein खुद khud गए gaye आसान aasaan ज़्यादा zyada जुड़े jude उन्हें unhein पढ़ना padhna पढ़ padh ऐसे aise जिसे jise वजह wajah उसे use शब्द shabd हटाएँ hatayein इसमें ismein जिससे jisse इससे isse इसके iske इससे isse देते dete करता karta करती karti करते karte उसके uske सभी sabhi जोड़ jod दें dein चाहिए chahiye रखने rakhne करने karne बनाने banane चलने chalne समय samay और aur अगर agar तब tab अब ab जबकि jabki इसलिए isliye कहाँ kahan ज़रूरत zaroorat होता hota इस्तेमाल istemaal समझें samjhein उसे use तरीका tareeka तरह tarah मात्रा matra`
    .match(/[\u0900-\u097f]+ [a-z]+/g)
    .map((x) => x.split(" ")),
);
Object.assign(words, {
  जिसमें: "jismein",
  सामान्य: "normal",
  संख्या: "number",
  धनात्मक: "positive",
  ऋण: "negative",
  न्यूनतम: "minimum",
  पहचान: "pehchaan",
  सारणी: "table",
  सीमा: "limit",
  लंबाई: "length",
  पेड़: "tree",
  ढाँचा: "structure",
  ढाँचे: "structure",
  चरण: "step",
  अभ्यास: "practice",
  चुनौतियाँ: "chunautiyan",
  दोहराएँ: "dohraayein",
  रास्ते: "raaste",
  सहेजें: "save karein",
  सहेजा: "save kiya",
  सहेजे: "saved",
  प्रगति: "progress",
  उत्तर: "answer",
  जवाब: "jawaab",
  सवाल: "sawaal",
  संसाधन: "resources",
  योजना: "plan",
  उदाहरण: "example",
  पाठ: "lesson",
  विषय: "topic",
  प्रोजेक्ट: "project",
  कोर्स: "course",
  इंटरव्यू: "interview",
  समझाएँ: "samjhaayein",
  फर्क: "farq",
  पहचानें: "pehchaanein",
  अंतर: "antar",
  ज़रूरी: "zaroori",
  बदलाव: "badlaav",
  बेकार: "bekaar",
  दिखाने: "dikhaane",
  गुणनफल: "product",
  आखिरी: "aakhiri",
  दिखाएँ: "dikhaayein",
  सुविधाएँ: "features",
  विश्वसनीय: "reliable",
  नतीजे: "results",
  नतीजा: "result",
  कारण: "reason",
  शुरुआत: "shuruaat",
  गति: "speed",
  अक्सर: "aksar",
  आकार: "size",
  ढूँढकर: "dhoondhkar",
  प्रतीक्षा: "wait",
  साझा: "shared",
  जुड़ा: "juda",
  कौन: "kaun",
  कई: "kai",
  नए: "naye",
  जिससे: "jisse",
  छोड़ें: "chhodein",
  बनाएँ: "banayein",
  जाँच: "check",
  दूसरी: "doosri",
  दूसरे: "doosre",
  सामने: "saamne",
  केवल: "sirf",
  मान्य: "valid",
  समझना: "samajhna",
  जोड़ें: "jodein",
  संपर्क: "contact",
  संदेश: "message",
  सभी: "sabhi",
  डैशबोर्ड: "Dashboard",
  होम: "Home",
  प्लेग्राउंड: "Playground",
  खेल: "games",
  सेटिंग्स: "Settings",
  क्विज़: "Quiz",
  नोट्स: "notes",
  रोडमैप: "Roadmap",
  बुकमार्क: "Bookmarks",
  भाषा: "language",
  जानकारी: "jaankari",
  नियम: "rules",
  सुरक्षित: "safe",
  बढ़ता: "badhta",
  पढ़ाई: "padhai",
  अक्षर: "letter",
  कोडिंग: "coding",
  लिखें: "likhein",
  हिसाब: "hisaab",
  लगता: "lagta",
  मिलता: "milta",
  मिलती: "milti",
  इसे: "ise",
  पता: "pata",
  देना: "dena",
  चुनें: "chunein",
  चुनता: "chunta",
  निजी: "private",
  उपलब्ध: "available",
  कहाँ: "kahaan",
  ज़ोर: "zor",
  तरीके: "tareeke",
  वापस: "waapas",
  संभालें: "sambhalein",
  संभालता: "sambhalta",
  छोटे: "chhote",
  तुरंत: "turant",
  ढूँढने: "dhoondhne",
});
export function roman(str) {
  return str.replace(/।/g, ".").replace(/[\u0900-\u097f]+/g, (word) => {
    if (words[word]) return words[word];
    const letters = [
      ...word
        .replace(/ड़/g, "ड़")
        .replace(/ढ़/g, "ढ़")
        .replace(/ज़/g, "ज़")
        .replace(/फ़/g, "फ़")
        .replace(/़/g, ""),
    ];
    let s = "";
    letters.forEach((c, i) => {
      const j = consonants.indexOf(c),
        n = letters[i + 1],
        after = letters[i + 2];
      if (j < 0) {
        s += vowels[c] ?? "";
        return;
      }
      s += latin[j];
      if (
        n &&
        ("ंँ".includes(n) ||
          (consonants.includes(n) &&
            !(
              i > 0 &&
              /[aieuo]$/.test(s.slice(0, -latin[j].length)) &&
              after &&
              "ािीुूेैोौ".includes(after)
            )))
      )
        s += "a";
    });
    return s;
  });
}
