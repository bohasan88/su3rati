// يفهم الكلام المخلوط عربي وإنجليزي: «أورنج» = Orange و«تشكن راب» = Chicken Wrap.
// كل سطر: الكلمة الإنجليزية = كتابات السمّاع لها بالعربي / ترجمتها العربية (لنفس الشي)
const FOODS_EN = `White Rice (Cooked)|Basmati Rice (Cooked)|Brown Rice (Cooked)|Chicken Kabsa|Meat Kabsa|Chicken Machboos|Chicken Biryani|Chicken Mandi|Jareesh|Harees|Margoog|Saleeg|Meat Mutabbaq|Chicken Shawarma|Meat Shawarma|Falafel|Hummus with Tahini|Foul Medames|Mutabbal|Tabbouleh|Fattoush|Grilled Chicken Breast|Chicken Thigh (Skinless)|Ground Beef (Cooked)|Beef Steak|Lamb (Cooked)|Meat Kebab|Shish Tawouk|Grilled Salmon|Grilled Hamour|Shrimp (Cooked)|Tuna in Water|Boiled Egg|Fried Egg|Egg White|Arabic Bread|Brown Bread|Tamees Bread|White Toast|Whole Wheat Toast|Samoon Bread|Oats (Dry)|Corn Flakes|Pasta (Cooked)|Boiled Potato|Sweet Potato|French Fries|Full Fat Milk|Low Fat Milk|Laban|Full Fat Yogurt|Fat Free Greek Yogurt|Labneh|Cheddar Cheese|Halloumi Cheese|Cottage Cheese|Whey Protein|Sukkari Dates|Medjool Dates|Banana|Apple|Orange|Grapes|Watermelon|Strawberry|Mango|Pomegranate|Avocado|Cucumber|Tomato|Green Salad (No Dressing)|Broccoli (Cooked)|Lentils (Cooked)|Lentil Soup|Almonds|Cashews|Walnuts|Peanut Butter|Tahini|Olive Oil|Butter|Honey|Sugar|Arabic Coffee|Black Coffee|Latte|Karak Tea|Tea (No Sugar)|Soft Drink|Orange Juice|Beef Burger|Cheese Pizza|Meat Sambousa|Kunafa|Baklava|Luqaimat|Dark Chocolate|Milk Chocolate|Vanilla Ice Cream`.split("|");
const Speech = (() => {
  const LEX = `orange=اورنج,اورانج,اورينج,أورنچ/برتقال,برتقاله
apple=ابل,آبل/تفاح,تفاحه
banana=بنانا,بنانه/موز,موزه
strawberry=ستروبري,استروبري,سترابري/فراوله,فراولة
raspberry=راسبري,رازبري/توت
blueberry=بلوبري,بلو بيري
mango=مانقو,مانغو,مانجو
grape=قريب,جريب/عنب
watermelon=وترملون,واترملون/بطيخ,رقي
pineapple=باينابل,بايناپل/اناناس
avocado=افوكادو,افكادو
lemon=ليمون,ليمن
date=/تمر,تمره
egg=ايق,ايج,اق,إيغ,ايغ,ايقز,ايجز/بيض,بيضه
chicken=تشكن,جكن,شكن,تشيكن,شيكن,چكن,جيكن,تشيكين/دجاج,دجاجه,دياي,دياية
beef=بيف/لحم
steak=ستيك,استيك
meat=ميت
meatballs=ميتبول,ميتبولز,ميت بول
salmon=سالمون,سامون,سلمون,سالمن
tuna=تونا,تونه
shrimp=شرمب,شريمب/روبيان,ربيان
turkey=تيركي,تركي,توركي
bacon=بيكن,بيكون
pepperoni=بيبروني,ببروني,بابروني
pastrami=باسترامي,بسترامي,بسطرمه
sausage=سوسج,سوسيج/نقانق
hotdog=هوتدوج,هوت دوج,هوت دوق,هوتدوق
burger=برجر,برقر,بيرجر,بيرقر,برغر,همبرجر,همبرغر,همبرقر
sandwich=ساندويتش,سندويش,ساندويش,ساندوتش,سندوتش,سندويتش,ساندوش/سندويشة
wrap=راب,وراب,راپ
tortilla=تورتيلا,ترتيلا,تورتيا
quesadilla=كاساديا,كساديا,كويساديا
taco=تاكو
pizza=بيتزا,بيزا
pasta=باستا,باسطا/مكرونه,معكرونه
noodle=نودل,نودلز
rice=رايس/عيش,رز,ارز
bread=برد,بريد/خبز
toast=توست
bun=بن
sourdough=ساوردو,ساوردوه,سوردو
baguette=باقيت,باجيت,باغيت
bagel=بيقل,بيجل,بيغل
croissant=كرواسون,كرواسان
muffin=مافن,مفن,مافين
cookie=كوكي,كوكيز,كوكيس
cake=كيك,كيكه
cheesecake=تشيزكيك,تشيز كيك,شيز كيك
brownie=براوني,براونيز
donut=دونات,دونت
chocolate=تشوكليت,شوكليت,تشوكلت,شوكلت,جوكليت/شوكولاته,شوكولاتة,كاكاو
vanilla=فانيلا,فنيلا
caramel=كراميل,كارمل
peanut=بينت,بينات,بي نت/فول سوداني
butter=بتر,باتر/زبده
cheese=تشيز,شيز,جيز/جبن,جبنه
cheddar=شيدر,تشيدر
mozzarella=موزاريلا,موزريلا,موتزاريلا
feta=فيتا
halloumi=حلومي/حلوم
labneh=/لبنه
yogurt=يوقرت,يوجرت,يوغرت,يوغورت/زبادي,روب
milk=ملك,ميلك/حليب
cream=كريم
latte=لاتيه,لاتي
coffee=كوفي/قهوه
cappuccino=كابتشينو,كابوتشينو,كبتشينو
mocha=موكا
americano=امريكانو
espresso=اسبريسو,اسبرسو
tea=/شاي
juice=جوس/عصير
cola=كولا
pepsi=بيبسي,ببسي
water=ووتر,وتر/ماء,ماي
smoothie=سموذي,سموثي
shake=شيك
protein=بروتين,بروتيين
protien=بروتين
bar=بار
granola=جرانولا,قرانولا,غرانولا
granula=جرانولا,قرانولا,غرانولا
oats=اوتس/شوفان
cereal=سيريال,سيريل
cereals=سيريال,سيريل
coco=كوكو
pops=بوبس
nutella=نوتيلا,نوتلا
kitkat=كتكات,كيتكات,كيت كات,كت كات
flake=فليك
ferrero=فيريرو,فريرو
rocher=روشيه,روشير
fulfil=فولفيل,فلفل بار
fries=فرايز/بطاط,بطاطس مقليه
potato=بوتيتو,بوتاتو,بتيتو/بطاط,بطاطس,بطاطا
wedges=ودجز,ويدجز
chips=شبس,تشبس,جبس/بطاط,بطاطس
nuggets=ناقتس,ناجتس,نقتس
fingers=فنقرز,فنجرز,فينقرز,فينجرز
strips=ستربس,ستريبس,استربس
fillet=فيليه,فيلي
breast=برست,بريست/صدر
grilled=قريلد,جريلد,غريلد,قرلد/مشوي,مشويه
baked=بيكد,بيكت
crispy=كرسبي,كريسبي
crisp=كرسب,كريسب
fried=فرايد/مقلي
smashed=سماشد,سماشت,سماش
zinger=زنجر,زنقر,زينجر,زينقر
supreme=سوبريم,سبريم
twister=تويستر,تويستير
club=كلوب,كلب
caesar=سيزر,سيزار
caprese=كابريزي,كابريسي
guacamole=قواكامولي,جواكامولي,غواكامولي,قوكامولي
buffalo=بافلو,بوفالو,بفلو
paprika=بابريكا,ببريكا
garlic=قارلك,جارلك,غارلك,قارليك/ثوم
pesto=بيستو,بستو
nandos=ناندوز,نندوز
masala=مسالا,ماسالا
tikka=تيكا,تكا
shawarma=شاورما,شورما
tawouk=طاووق,طاوق,تاووق
salad=سالاد,سلاد/سلطه
soup=سوب/شوربه
bowl=بول,باول
platter=بلاتر
mixed=مكسد,مكس
frozen=فروزن
toppings=توبنقز,توبنجز,توبينقز
ice=ايس
white=وايت/ابيض,بياض
brown=براون/اسمر,بني
dark=دارك/داكن
light=لايت/خفيف
lite=لايت
healthy=هيلثي,هلثي/صحي
classic=كلاسك,كلاسيك
double=دبل,دوبل
big=بيج,بيق,بيغ
mac=ماك
soul=سول
lean=لين
balance=بالانس,بلانس
portion=بورشن,بورشين
pick=بيك
platinum=بلاتينيوم,بلاتينوم
ananas=اناناس
honey=هني/عسل
hunny's=هنيز,هانيز,هني
salt=سولت/ملح
sugar=شوقر,شوجر/سكر
almond=الموند,المند/لوز
cashew=كاشيو/كاجو
hummus=هوموس/حمص
fish=فش/سمك
omelette=اوملت,اومليت
pancake=بان كيك,بانكيك
waffle=وافل
popcorn=بوب كورن,بوبكورن/فشار
sushi=سوشي
melt=ملت,ميلت
roll=رول
mortadella=مرتديلا,مورتديلا,مرتدله,مرتدلا,مرتديله,مورتاديلا
turkey=/ديك رومي,حبش
lowfat=/قليل الدسم
salami=سلامي
boiled=بويلد/مسلوق,مسلوقه,مفيوح,مفيوحه,مفوح,مفوحه
roasted=روستد/محمص,مفيوح,مفيوحه,مفوح,مفوحه
bbq=باربكيو
spinach=سبانش
cheese=جبنه
spread=/قابل للدهن
labneh=لبنه
biscuit=بسكويت,بسكوت
ketchup=كاتشب,كتشب
mayonnaise=مايونيز,مايونيس
mustard=ماسترد,مسترد/خردل
jam=/مربي
tahini=/طحينه,راشي
falafel=/فلافل
beans=بينز/فاصوليا
chickpeas=/حمص
lentil=/عدس
spinach=/سبانخ
cucumber=/خيار
pomegranate=/رمان
pear=/كمثري
peach=/خوخ
grapes=/عنب
kiwi=كيوي
spaghetti=سباقيتي,سباغيتي,سباجيتي
macaroni=مكروني
lasagna=لازانيا
noodles=نودلز
indomie=اندومي,اندومى
mcdonalds=ماكدونالدز,ماكدونالد,مكدونالدز,ماك
burger=همبورجر,همبورقر
kfc=كنتاكي,كي اف سي
lamb=/غنم,خروف
veal=/عجل
liver=/كبده
popsicle=/ايسكريم
whey=واي بروتين,وي بروتين
carrot=كاروت,كارت/جزر
cheeseburger=تشيزبرجر,تشيز برجر,شيز برجر
salmon=سالمن
slices=سلايس,سلايسز/شرايح
bites=بايتس
diet=دايت
iced=ايسد
smoked=سموكد,سموكت
spicy=سبايسي
sauce=صوص,سوس
mushroom=مشروم/فطر
onion=اونيون/بصل
tomato=توميتو/طماط,طماطم
lettuce=ليتس/خس
croutons=كروتون
kinder=كندر
snickers=سنكرز,سنيكرز
oreo=اوريو
doritos=دوريتوس
pancakes=بانكيكس
prolife=برولايف,برو لايف,بروليف
vinegar=فينيجر,فينجر,فينيقر,فينقر,فنيجر,فنيقر,فنجر,فينيغر/خل
sweet=سويت
sour=ساور
chili=تشيلي,شيلي,تشلي
hot=هوت
zero=زيرو
free=فري
honey=هوني
smooth=سموث
original=اوريجينال,اورجينال,اوريجنال
energy=انيرجي,انرجي
drink=درنك
quaker=كويكر
heinz=هاينز,هاينزز
lay's=ليز
pringles=برينجلز,برنجلز,برينقلز
twix=تويكس
bounty=باونتي
skittles=سكيتلز,سكتلز
lotus=لوتس
biscoff=بيسكوف,بسكوف
galaxy=جالكسي,قالكسي,جلكسي
greek=جريك,قريك/يوناني
crackers=كراكرز
puffs=بفس
ranch=رانش
jalapeno=هالابينو,هلابينو
coconut=كوكونت/جوز الهند
hazelnut=هيزلنت,هازلنت/بندق
red bull=ريد بول,ردبول,ريدبول
pistachio=بيستاشيو,بستاشيو/فستق`;
  const flat = s => String(s).replace(/[\u064B-\u0652\u0640]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ة(?=$|\s)/g, "ه").replace(/ى/g, "ي").replace(/ؤ/g, "و").replace(/ئ/g, "ي").replace(/چ/g, "تش").replace(/پ/g, "ب").replace(/ڤ/g, "ف").replace(/گ/g, "ق").replace(/[’`]/g, "'").toLowerCase();
  const said = new Map(), same = new Map(), pairs = [], add = (M, k, v) => { k = flat(k).replace(/\s+/g, " "); (M.get(k) || M.set(k, []).get(k)).push(v); };
  const WORDS = LEX.split("\n").map(l => { const [en, r] = l.split("="), [a, b = ""] = r.split("/"); a.split(",").filter(Boolean).forEach(x => add(said, x, en)); b.split(",").filter(Boolean).forEach(x => add(same, x, en)); return en; }), KNOWN = new Set(WORDS);
  for (const M of [said, same]) for (const k of M.keys()) if (k.includes(" ")) pairs.push(k);
  const list = s => new Set(flat(s).split(/\s+/));
  const SKIP = list("اكلت كليت شربت خذيت اخذت ابي ابغي سجل سجلي حط حطلي لي انا اليوم الحين قبل شوي علي عالغداء الغداء غداء العشاء عشاء الريوق ريوق فطور الفطور بعد بعدين معاه معاها معاهم كان كانت من في عندي الي اللي هذا هذي حبه حبات صحن كوب قطعه قطع وجبه شريحه علبه اه يعني i ate had have a an the of my some for today cup plate piece pieces");
  const LINK = list("و مع اند ويذ ويث and with & plus - +"), GRAM = list("غرام جرام قرام غم غ g gram grams"), KCAL = /^(سعر|كالور|calor|kcal)/;
  const NUMS = { "نص": .5, "نصف": .5, "ربع": .25, "واحد": 1, "وحده": 1, "اثنين": 2, "ثنين": 2, "ثنتين": 2, "حبتين": 2, "صحنين": 2, "كوبين": 2, "قطعتين": 2, "ثلاث": 3, "ثلاثه": 3, "اربع": 4, "اربعه": 4, "خمس": 5, "خمسه": 5, "سته": 6, "سبعه": 7, "ثمان": 8, "ثمانيه": 8, "تسعه": 9, "عشر": 10, "عشره": 10, "عشرين": 20, "ثلاثين": 30, "اربعين": 40, "خمسين": 50, "ستين": 60, "سبعين": 70, "ثمانين": 80, "تسعين": 90, "ميه": 100, "مية": 100, "ميتين": 200, half: .5, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6 };
  const AR = /[\u0600-\u06FF]/;
  // النطق: نفس الصوت بحرفين مختلفين تكلفته قليلة
  const A = { "ب": "B", "ت": "T", "ط": "T", "ث": "0", "ج": "J", "ح": "H", "خ": "X", "د": "D", "ض": "D", "ذ": "D", "ر": "R", "ز": "Z", "ظ": "Z", "س": "S", "ص": "S", "ش": "5", "غ": "G", "ف": "F", "ق": "G", "ك": "K", "ل": "L", "م": "M", "ن": "N", "ه": "H" };
  const E = { b: "B", p: "B", t: "T", d: "D", j: "J", h: "H", r: "R", z: "Z", s: "S", g: "G", f: "F", v: "F", k: "K", q: "K", c: "K", l: "L", m: "M", n: "N" };
  const memo = new Map();
  function snd(w) {
    if (memo.has(w)) return memo.get(w); let s;
    if (AR.test(w)) s = w.replace(/ه$/, "ا").replace(/تش/g, "4").replace(/[اوىيعءئؤ]+/g, "a").replace(/[^a4]/g, c => A[c] || "");
    else s = w.replace(/'s$/, "s").replace(/kh/g, "X").replace(/gh/g, "G").replace(/^wr/, "r").replace(/^kn/, "n").replace(/tch|ch/g, "4").replace(/tion/g, "5n").replace(/sh/g, "5").replace(/ph/g, "f").replace(/th/g, "0").replace(/ck/g, "k").replace(/x/g, "ks").replace(/c(?=[eiy])/g, "s").replace(/g(?=e)/g, "j").replace(/([a-z])\1/g, "$1").replace(/(?<=..)e$/, "").replace(/[aeiouyw]+/g, "a").replace(/[b-z]/g, c => E[c] || "");
    memo.set(w, s); return s;
  }
  const NEAR = { JG: .2, J4: .15, "54": .15, JK: .5, GK: .25, SZ: .25, TD: .4, "0S": .2, "0T": .3, HX: .2, KX: .35, J5: .35, "0D": .3 }, sub = (a, b) => a === b ? 0 : a === "a" || b === "a" ? 1.2 : NEAR[a + b] ?? NEAR[b + a] ?? 1;
  function gap(a, b) { let p = [0]; const d = c => c === "a" ? .12 : 1; for (let j = 0; j < b.length; j++) p[j + 1] = p[j] + d(b[j]); for (const x of a) { const q = [p[0] + d(x)]; for (let j = 0; j < b.length; j++) q[j + 1] = Math.min(p[j] + sub(x, b[j]), p[j + 1] + d(x), q[j] + d(b[j])); p = q; } return p.at(-1); }
  const bones = s => s.replace(/a/g, "").length;
  function near(a, b) { const x = snd(a), y = snd(b), n = Math.min(bones(x), bones(y)); if (n < 3) return 0; const g = gap(x, y); return g <= (n === 3 ? .4 : .17 * n) ? 1 - g / (2 * n) : 0; }
  let NATIVE = new Set();
  const single = w => w.length > 3 ? w.replace(/(?<=[^s'])'?s$/, "") : w;
  const cache = new Map();
  function means(w) {                    // الكلمات الإنجليزية اللي ممكن يقصدها
    if (cache.has(w)) return cache.get(w); let r;
    if (!AR.test(w)) { const s = single(w); r = [w, s].filter(x => KNOWN.has(x)).map(en => ({ en, by: "said" })); if (!r.length) r = [{ en: s, by: "said" }]; }
    else {
      const rest = /^و./.test(w) ? w.slice(1) : ""; if (rest && !said.has(w) && !same.has(w) && (said.has(rest) || same.has(rest) || NATIVE.has(rest))) { cache.set(w, []); return []; }
      r = [...(said.get(w) || []).map(en => ({ en, by: "said" })), ...(same.get(w) || []).map(en => ({ en, by: "same" }))];
      if (!r.length && !NATIVE.has(w) && !SKIP.has(w)) { let best; for (const en of WORDS) { const s = near(w, en); if (s && (!best || s > best.s)) best = { en, s, by: "said" }; } if (best) r = [best]; }
    }
    cache.set(w, r); return r;
  }
  function match(a, b) {                 // كلمة قالها مقابل كلمة من اسم الأكلة
    if (a === b) return 1; if (starts(a) && known(a.slice(1))) return 0; const x = means(a), y = means(b); if (x.some(p => y.some(q => p.en === q.en || single(p.en) === single(q.en)))) return x.some(p => p.by === "said" && y.some(q => q.by === "said" && single(p.en) === single(q.en))) ? .97 : .88;
    const sure = (w, l) => l.some(p => !p.s) && (!AR.test(w) || said.has(w) || same.has(w)) && l.some(p => KNOWN.has(p.en)); if (sure(a, x) && sure(b, y) || NATIVE.has(a) && NATIVE.has(b)) return 0;
    if (AR.test(a) !== AR.test(b) && (NATIVE.has(a) || NATIVE.has(b))) return 0; const s = near(a, b); return s ? s * .93 : 0;
  }
  const forms = w => { const r = [w]; if (AR.test(w)) for (const p of ["و", "ال", "وال", "بال", "ب"]) if (w.startsWith(p) && w.length - p.length >= 2) r.push(w.slice(p.length)); return r; };
  const known = w => means(w).length > 0 && (AR.test(w)) || NATIVE.has(w);
  const split = s => flat(s).replace(/['](?!s)/g, " ").replace(/[^\p{L}\d.'%&+]+/gu, " ").trim().split(/\s+/).filter(Boolean);
  const names = new Map();
  function parts(n) { if (!names.has(n)) { const br = [...n.matchAll(/\(([^)]*)\)/g)].map(m => m[1]).join(" "), keep = l => l.filter(w => !LINK.has(w)).map(w => /^و/.test(w) && !known(w) && w.length > 3 && known(w.slice(1)) ? w.slice(1) : w); names.set(n, { core: keep(split(n.replace(/\([^)]*\)/g, " "))), extra: keep(split(br)) }); } return names.get(n); }

  let RAW = new Map();
  function cut(text) {                   // كلام ← كلمات مع الأرقام والوحدات
    RAW = new Map([...String(text).matchAll(/[\u0600-\u06FF]+/g)].map(m => [flat(m[0]), m[0]]));
    text = flat(text).replace(/\b(a|one|two|three|four|five) hundred(?: (?:and )?(fifty|twenty))?\b/g, (m, a, b) => ({ a: 1, one: 1, two: 2, three: 3, four: 4, five: 5 })[a] * 100 + ({ fifty: 50, twenty: 20 }[b] || 0)).replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/(\d),(?=\d{3})/g, "$1").replace(/(\d)([\p{L}])/gu, "$1 $2").replace(/[،,؛;\n]|(?<!\d)\.|\.(?!\d)/g, " | ");
    for (const p of pairs) text = text.replace(new RegExp(`(^|\\s)(و?)${p}(?=$|\\s)`, "g"), (m, a, b) => a + b + p.replace(/ /g, "_"));
    return text.split(/\s+/).filter(Boolean).map(w => w.replace(/_/g, " ")).flatMap(w => { const z = w.replace(/^و/, ""), has = x => said.has(x) || same.has(x); if (!has(z) && /ين$/.test(z)) for (const b of [z.replace(/تين$/, "ه"), z.replace(/ين$/, "")]) if (b !== z && has(b)) return z === w ? ["2", b] : ["و", "2", b]; return [w]; }).map(w => ({ w, n: /^\d+(\.\d+)?$/.test(w) ? +w : NUMS[w] ?? (w.startsWith("و") ? NUMS[w.slice(1)] : undefined), stop: w === "|", link: LINK.has(w), skip: SKIP.has(w) || SKIP.has(w.replace(/^و/, "")) }));
  }
  const starts = w => /^و./.test(w) && !said.has(w) && !same.has(w) && !NATIVE.has(w) && w.length > 2;  // «وأورنج» صنف جديد، و«وايت» لا
  const best = (w, L) => { let r = null; forms(w).forEach((x, k) => L.forEach((y, i) => { const s = match(x, y) - (k ? .01 : 0); if (s > .5 && (!r || s > r.s)) r = { s, i }; })); return r; };

  function parse(text, foods, approx = []) {
    NATIVE = new Set([...approx.flatMap(f => split(f.n)), ...list("غرام جرام قرام غم سعره سعرات كالوري كالوريز نص ربع ثلث سلطه سكر ملح شراب قال كل كله حلو حار بارد ساده كبير صغير زايد ناقص بدون ليمون")].filter(w => AR.test(w) && !said.has(w))); cache.clear(); names.clear();
    const T = cut(text), used = new Array(T.length).fill(false), out = [], P = foods.map(f => ({ f, ...parts(f.n) })).filter(p => p.core.length);
    const word = t => !t.stop && !t.link && t.n === undefined && !KCAL.test(t.w) && !GRAM.has(t.w), C = [];
    for (let i = 0; i < T.length; i++) if (word(T[i])) for (const p of P) {     // الاسم كامل
      const L = [...p.core], X = [...p.extra]; let s = 0, n = 0, end = i, j = i;
      for (; j < T.length && L.length + X.length; j++) { const t = T[j]; if (t.stop) break; if (t.link) continue; if (!word(t)) break; let b = best(t.w, L); if (b) L.splice(b.i, 1); else if ((b = best(t.w, X))) X.splice(b.i, 1); else if (t.skip) continue; else break; s += b.s; n++; end = j; }
      const nx = T[end + 1], mid = T.slice(i, end + 1).some(t => t.link || starts(t.w)) && nx && word(nx) && !nx.skip && !starts(nx.w);
      if (!L.length && !mid) C.push({ i, end, f: p.f, n, s: s / n, size: p.core.length });
    }
    C.sort((a, b) => b.n - a.n || b.s - a.s || a.i - b.i);
    for (const c of C) { if (used.slice(c.i, c.end + 1).some(Boolean)) continue; const also = C.filter(z => z !== c && z.i === c.i && z.end === c.end && z.n === c.n && z.f !== c.f && z.s > c.s - .13).map(z => z.f); for (let k = c.i; k <= c.end; k++) used[k] = true; out.push({ i: c.i, end: c.end, f: c.f, opts: [c.f, ...also].filter((f, k, a) => a.indexOf(f) === k).slice(0, 5) }); }
    let run = []; const flush = () => { if (run.length) out.push(guess(run)); run = []; };
    T.forEach((t, i) => { if (used[i] || t.stop || !word(t) && !t.link || t.link && /^(و|and|&|\+|plus)$/.test(t.w)) return flush(); if (t.link || t.skip) return; if (run.length && starts(t.w)) flush(); run.push(i); }); flush();
    function guess(I) {                  // جزء من الاسم: وحدة تنختار، أكثر من وحدة يختار هو
      const W = I.map(i => T[i].w); let H = [];
      for (const p of P) { const L = [...p.core, ...p.extra]; let s = 0, n = 0; for (const w of W) { const b = best(w, L); if (b) { L.splice(b.i, 1); s += b.s; n++; } } if (n) H.push({ f: p.f, n, s: s / n, c: n / (p.core.length + p.extra.length) }); }
      const all = H.filter(h => h.n === W.length).sort((a, b) => b.s - a.s || b.c - a.c), o = { i: I[0], end: I.at(-1), said: show(W) };
      if (all.length === 1 && (all[0].c >= .5 || all[0].n > 1)) return { ...o, f: all[0].f, opts: [all[0].f] };
      const some = all.length ? all : H.filter(h => h.n >= W.length / 2 && W.length > 1).sort((a, b) => b.n - a.n || b.s - a.s || b.c - a.c), near_ = approx.filter(f => { const L = parts(f.n).core; return W.length <= L.length && W.every(w => best(w, L)); }).sort((a, b) => a.n.length - b.n.length).slice(0, 2).map(f => ({ ...f, about: true }));
      return { ...o, opts: [...some.slice(0, 5).map(h => h.f), ...near_] };
    }
    out.sort((a, b) => a.i - b.i);
    for (let k = 0; k + 1 < out.length; k++) {           // «توست أبيض» شي واحد حتى لو «توست» بروحها عندك
      const a = out[k], b = out[k + 1], full = x => !x.said, bw = T[b.i]; if (full(a) === full(b) || starts(bw.w) || T.slice(a.end + 1, b.i).some(t => !t.skip || /^و/.test(t.w))) continue;
      const I = []; for (let i = a.i; i <= b.end; i++) if (word(T[i]) && !T[i].skip) I.push(i); const g = guess(I), f = full(a) ? a.f : b.f, whole = g.f || g.opts.some(o => o.about); if (!g.f) g.opts = [...g.opts.filter(o => o !== f && (o.about || !whole)).slice(0, 5), f]; out.splice(k--, 2, g);
    }
    const taken = new Set();
    const items = out.map((o, k) => {                   // الكمية قبل الاسم أو بعده
      let q = 0, g = 0, kc = 0; const lo = k ? out[k - 1].end : -1, hi = k + 1 < out.length ? out[k + 1].i : T.length;
      for (let i = o.i - 1; i > lo && !T[i].stop; i--) if (T[i].n !== undefined && !taken.has(i)) { const z = T[i + 1]; if (z && KCAL.test(z.w)) break; taken.add(i); if (z && GRAM.has(z.w)) g = T[i].n; else q = T[i].n; break; }
      for (let i = o.end + 1; i < hi && !T[i].stop; i++) if (T[i].n !== undefined && !taken.has(i)) { const z = T[i + 1]; if (z && KCAL.test(z.w)) { kc = T[i].n; taken.add(i); } else if (z && GRAM.has(z.w)) { if (!g && !out[k + 1]?.said?.length || i + 2 > hi - 1 || T[i + 2]?.stop || T[i + 2]?.link || starts(T[i + 2]?.w || "")) { g ||= T[i].n; taken.add(i); } } else if (i + 1 >= T.length || T[i + 1].stop) { q ||= T[i].n; taken.add(i); } break; }
      const name = o.said || show(T.slice(o.i, o.end + 1).filter(word).map(t => t.w)); return { f: kc ? null : o.f || null, opts: kc ? [] : o.opts || [], said: name, q: q || 1, g, k: kc };
    });
    return { items, text: fix(text) };
  }
  const cap = w => w[0].toUpperCase() + w.slice(1);
  const OURS = new Set(["shawarma", "tawouk", "hummus", "labneh"]), loan = w => { if (!AR.test(w) || NATIVE.has(w) || (said.get(w) || []).some(x => OURS.has(x))) return null; const m = means(w).find(x => x.by === "said"); return m ? cap(m.en) : null; };
  function show(W) { return W.map(w => { for (const x of forms(w)) { const e = loan(x); if (e) return e; } return /^[a-z]/.test(w) ? cap(w) : starts(w) && known(w.slice(1)) ? (RAW.get(w) || w).slice(1) : RAW.get(w) || w; }).join(" "); }
  function fix(text) {                   // يكتب الإنجليزي إنجليزي والعربي عربي
    for (const p of pairs) if (said.has(p)) text = text.replace(new RegExp(`(^|\\s)(و?)${p}(?=$|\\s)`, "g"), (m, a, b) => a + (b ? "و " : "") + cap(said.get(p)[0]));
    return text.replace(/[\u0600-\u06FF]+/g, raw => { if (/^[،؛٠-٩]+$/.test(raw)) return raw; const w = flat(raw); if (SKIP.has(w) || LINK.has(w)) return raw; const e = loan(w); if (e) return e; for (const p of ["وال", "ال", "و"]) if (w.startsWith(p) && w.length - p.length > 2) { const z = loan(w.slice(p.length)); if (z) return (p[0] === "و" ? "و " : "") + z; } return raw; }).replace(/([A-Za-z'’]) (?:اند|آند) (?=[A-Za-z])/g, "$1 & ");
  }
  // كلمة إنجليزية انكتبت بالعربي ومو بالقاموس: تاخذ كتابتها من اسم المنتج اللي طلع لها
  function spell(text, N) {
    const T = [...new Set(N.flatMap(n => n.match(/[A-Za-z][A-Za-z'’]{2,}/g) || []))]; if (!T.length) return text;
    return text.replace(/[\u0600-\u06FF]+/g, raw => { const w = flat(raw); if (/^(اند|آند)$/.test(raw)) return "&"; if (SKIP.has(w) || LINK.has(w) || NATIVE.has(w) || same.has(w) || w.length < 3) return raw; let b = null; for (const t of T) { const s = near(w, t.toLowerCase()); if (s > .8 && (!b || s > b.s)) b = { t, s }; } return b ? cap(b.t.toLowerCase()) : raw; });
  }
  const weigh = r => r.items.reduce((s, x) => s + (x.f ? 2 : x.opts.length ? 1 : x.k ? 1 : -1), 0) / Math.max(1, r.items.length);
  const english = w => { const f = flat(w); return [...(said.get(f) || []), ...(same.get(f) || []), ...(said.get(f + "ه") || [])]; };
  return { parse, fix, spell, english, near, best: (texts, foods, approx) => texts.map(t => parse(t, foods, approx)).reduce((a, b) => weigh(b) > weigh(a) + .01 ? b : a) };
})();
