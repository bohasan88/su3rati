// قاموس البحث: المعنى = كل كتاباته. المسافة بين الكتابات، والشرطة التحتية داخل الاسم المركب. أول كلمة هي الأصل، والبحث بأي وحدة منها يعطي نفس النتيجة
const LEXICON = `cheese=جبن جبنه اجبان جبنة تشيز شيز جيز
mozzarella=موزاريلا موزريلا موتزاريلا موزاريللا mozarella mozzarela mozarela موزريلا
halloumi=حلوم حلومي haloumi halloum halumi
feta=فيتا
cheddar=شيدر تشيدر جيدر
parmesan=بارميزان برميزان بارمزان parmigiano
gouda=جودا قودا غودا جوده
edam=ادام ايدام
emmental=ايمنتال امنتال ايمينتال
ricotta=ريكوتا
mascarpone=ماسكربوني مسكربوني ماسكاربوني
burrata=بوراتا
cottage=كوتاج قريش اريش
labneh=لبنه لبنة labna labnah lebneh
laban=لبن labn
yogurt=زبادي روب يوغرت يوقرت يوجرت يوغورت زبادى yoghurt yoghourt yogourt yaourt
greek=يوناني يونانيه يونانية غريك جريك قريك
milk=حليب ملك ميلك
buttermilk=رايب
ayran=عيران
kefir=كفير
cream=كريم كريمه قشطه قشطة كريما
sour_cream=كريمه_حامضه ساور_كريم
whipping_cream=كريمه_خفق كريمه_الخفق
ice_cream=ايس_كريم ايسكريم بوظه ايسكريمه icecream
custard=كاسترد
butter=زبده زبدة بتر باتر
margarine=مارجرين مارغرين سمن_نباتي
ghee=سمن سمنه
egg=بيض بيضه بيضات اق ايق ايغ ايج ايقز ايجز
egg_white=بياض_البيض بياض_بيض زلال_البيض
omelet=اومليت اوملت عجه omelette
scrambled=مخفوق سكرامبل scramble
chicken=دجاج دجاجه دياي دياية تشكن جكن شكن تشيكن شيكن جيكن تشيكين فروج
breast=صدر صدور بريست
thigh=فخذ افخاذ
drumstick=دبوس درمستك
wing=جناح اجنحه جوانح وينجز وينقز وينغز
tender=تندر تندرز
finger=اصابع فنقرز فنجرز فينقرز فينجرز فنقر
strip=ستربس ستريبس شرائح_رفيعه strips
nugget=ناجت ناقت ناجتس ناقتس نقتس نجتس ناجيت
popcorn=بوبكورن فشار بوب_كورن
beef=لحم لحمه بقري بيف لحم_بقر لحم_بقري لحم_البقر
veal=عجل فيل لحم_عجل
lamb=غنم خروف لحم_غنم لحم_خروف ضان لحم_ضان لام mutton
camel=جمل حاشي لحم_جمل
meat=ميت لحوم
steak=ستيك استيك
ribeye=ريب_اي ريباي rib_eye
tenderloin=تندرلوين فيليه_لحم
sirloin=سيرلوين
rib=ريب ريبز ضلوع اضلاع
minced=مفروم مفرومه mince ground
minced_beef=لحم_مفروم minced_meat ground_meat ground_beef
meatball=ميتبول ميتبولز ميت_بول كرات_لحم كرات_اللحم meat_ball
kofta=كفته كفتة kafta
kebab=كباب kabab kabob
shawarma=شاورما شاورمه shawerma shawarmah
tawook=طاووق طاوق تاوق tawouk taouk
tikka=تيكا تكا
burger=برجر برقر برغر همبرجر همبرغر همبرقر بيرجر بيرقر hamburger همبورجر همبورغر
cheeseburger=تشيزبرجر تشيز_برجر شيز_برجر تشيزبرقر تشيز_برقر cheese_burger
patty=باتي قرص_برجر pattie
slider=سلايدر سلايدرز
sausage=نقانق سوسج سوسيج سجق مقانق
hot_dog=هوت_دوج هوتدوج هوت_دوق هوتدوق hotdog
frankfurter=فرانكفورتر
mortadella=مرتديلا مورتديلا مرتدلا
pepperoni=بيبروني ببروني بابروني باباروني peperoni
salami=سلامي
pastrami=باسترامي بسترامي بسطرمه بسطرما بسطرمة
roast_beef=روست_بيف رستو
bacon=بيكن بيكون
ham=هام جامبون
turkey=تيركي تركي توركي ديك_رومي ديك_الرومي حبش
polony=بولوني
duck=بط بطه
quail=سمان سمّان
liver=كبده كبدة كبد
gizzard=قوانص قانصه
fish=سمك سمچ فيش سمكه
salmon=سالمون سلمون سالمن سامون
tuna=تونا تونه تونة تن
shrimp=روبيان ربيان جمبري شرمب شريمب شيرمب prawn prawns
crab=كراب سلطعون كابوريا قبقب
lobster=لوبستر استاكوزا كركند
squid=حبار كاليماري calamari كلماري
cod=كود سمك_القد
sardine=سردين
hamour=هامور grouper
zubaidi=زبيدي pomfret
tilapia=بلطي تيلابيا
seabass=سيباس سي_باس sea_bass
caviar=كافيار
seafood=سيفود ماكولات_بحريه
rice=عيش رز ارز رايس
basmati=بسمتي
jasmine=ياسمين
biryani=برياني briyani
machboos=مجبوس مكبوس machbous majboos machboo
kabsa=كبسه كبسة
mandi=مندي
bukhari=بخاري
bulgur=برغل بلغر burghul
freekeh=فريكه فريكة
quinoa=كينوا كينوه
couscous=كسكس كسكسي
oat=شوفان اوتس oats
oatmeal=اوتميل شوفان_مطبوخ
granola=جرانولا قرانولا غرانولا granula
muesli=موسلي ميوسلي
cereal=سيريال رقائق_الافطار حبوب_الافطار حبوب_افطار
corn_flake=كورنفليكس كورن_فليكس cornflake
flake=فليكس
flour=طحين دقيق
semolina=سميد
starch=نشا كورن_ستارش
bran=نخاله نخالة
barley=شعير
wheat=قمح حنطه بر
whole_wheat=قمح_كامل حبه_كامله بر_كامل القمح_الكامل
multigrain=بالحبوب متعدد_الحبوب ملتي_قرين ملتي_جرين multi_grain
pasta=باستا مكرونه معكرونه باسطا مكرونة معكرونة macaroni ماكروني
spaghetti=سباغيتي سباجيتي اسباغيتي سبقتي سباقتي
penne=بيني
fettuccine=فيتوتشيني فوتشيني فيتوشيني fettucine
lasagna=لازانيا لزانيا لازانيه lasagne
noodle=نودلز نودل
vermicelli=شعيريه شعريه شعيرية
ramen=رامن
bread=خبز خبزه بريد برد
toast=توست
bun=بن صمون صمونه سمون
roll=رول رولز
baguette=باقيت باجيت باغيت صمون_فرنسي
sourdough=ساوردو ساوردوه سوردو ساور_دو
ciabatta=تشاباتا شياباتا جباتا
focaccia=فوكاشيا فوكاتشيا
brioche=بريوش
bagel=بيقل بيجل بيغل
croissant=كرواسون كرواسان كروسان
pita=خبز_لبناني خبز_عربي بيتا pitta
rugag=رقاق
tortilla=تورتيلا ترتيلا تورتيا تورتيلات tortila tortilaa
wrap=راب وراب
chapati=جباتي شباتي chappati
paratha=براتا براثا
crispbread=خبز_مقرمش
rusk=شابوره شابورة
cracker=كراكرز كراكر بسكويت_مالح
breadcrumb=بقسماط بقصماط
sandwich=ساندويتش سندويش ساندويش ساندوتش سندوتش سندويتش ساندوش سندويشه سندويشات سندويتشات sandwiche
club=كلوب
panini=بانيني
quesadilla=كاساديا كساديا كويساديا كواساديا
taco=تاكو تاكوز
burrito=بوريتو
fajita=فاهيتا فاهيتاس
nacho=ناتشوز ناتشو nachos
pizza=بيتزا بيزا
calzone=كالزوني
manoushe=مناقيش منقوشه منووشه مناقيش manakish manaeesh
fatayer=فطاير فطيره فطائر
samosa=سمبوسه سمبوسك سمبوسة سمبوسك sambousa sambosa sambousek sambusa
kibbeh=كبه كبة kibbe
falafel=فلافل
spring_roll=سبرنق_رول سبرينغ_رول
sushi=سوشي
hummus=حمص حمّص homos houmous humus
mutabbal=متبل mutabal
baba_ganoush=بابا_غنوج
fava=فول فول_مدمس foul fool ful foul_medammes foul_medames foul_moudammas fava_bean broad_bean
bean=فاصوليا فاصولياء فاصوليه بينز لوبيا
kidney_bean=فاصوليا_حمراء فاصوليا_حمرا
green_bean=فاصوليا_خضراء فاصوليا_خضرا
baked_bean=فاصوليا_بيضاء_بالصلصه
chickpea=حمص_حب حمص_مسلوق نخي chick_pea garbanzo
lentil=عدس
pea=بازلاء بازيلا بزاليا بزاليه بسله
edamame=ادامامي ايدمامي
corn=ذره ذرة كورن
soybean=صويا فول_الصويا soya soy
tofu=توفو
vegetable=خضار خضروات خضراوات خضره veggie veg
potato=بطاط بطاطا بطاطس بوتيتو potatoe
sweet_potato=بطاطا_حلوه بطاط_حلو بطاطس_حلوه
fries=بطاط_مقلي فرايز فنجر_فرايز بطاطس_مقليه بطاطا_مقليه french_fries french_fry frie
wedge=ودجز ويدجز وجز
mashed=مهروس مهروسه ماش mash
tomato=طماط طماطم بندوره tomatoe
cucumber=خيار
carrot=جزر
onion=بصل
garlic=ثوم
ginger=زنجبيل
lettuce=خس
rocca=جرجير روكا ارجولا arugula rocket
spinach=سبانخ
cabbage=ملفوف
broccoli=بروكلي بروكولي
cauliflower=زهره قرنبيط
eggplant=باذنجان aubergine بيديان
zucchini=كوسا كوسه courgette
pumpkin=قرع يقطين بامبكين
okra=باميه بامية باميا
beetroot=شمندر بنجر beet
celery=كرفس
asparagus=هليون اسبراجوس
artichoke=ارضي_شوكي
radish=فجل
pepper=فلفل
black_pepper=فلفل_اسود
bell_pepper=فلفل_حلو فلفل_رومي capsicum
chili=شطه شطة تشيلي chilli chile
spicy=حار حاره سبايسي
hot=ساخن ساخنه حاره_ساخنه
jalapeno=هالابينو هلابينو
mushroom=مشروم فطر ماشروم
olive=زيتون
olive_oil=زيت_زيتون زيت_الزيتون
pickle=مخلل مخللات طرشي gherkin
leaf=ورق leave
grape_leaf=ورق_عنب stuffed_grape_leaves vine_leaves dolma دولمه
parsley=بقدونس
coriander=كزبره كزبرة cilantro
mint=نعناع
basil=ريحان
rosemary=روزماري اكليل_الجبل
thyme=زعتر zaatar zatar
dill=شبت
cumin=كمون
turmeric=كركم
cardamom=هيل
saffron=زعفران
cinnamon=قرفه دارسين سينامون سنمون
salt=ملح سولت
salted=مملح مملحه مالح
sesame=سمسم
tahini=طحينه طحينة راشي tahina tahineh
rahash=رهش
nut=مكسرات نتس
almond=لوز الموند
walnut=جوز عين_الجمل
cashew=كاجو كاشيو
pistachio=فستق بيستاشيو بستاشيو
hazelnut=بندق هيزلنت هازلنت
pecan=بيكان
macadamia=ماكاداميا
peanut=فول_سوداني بينت بينات سوداني زقوت_سوداني
peanut_butter=زبده_الفول_السوداني زبده_فول_سوداني زبدة_سوداني بينت_بتر
coconut=جوز_هند جوز_الهند كوكونت
seed=بذور حب
sunflower_seed=حب_شمس حب_عباد_الشمس دوار_الشمس_حب
sunflower=دوار_الشمس عباد_الشمس
pumpkin_seed=حب_قرع بذور_القرع
chia=شيا
flax=بذور_الكتان كتان flaxseed
date=تمر تمره رطب تمور
maamoul=معمول
fruit=فواكه فاكهه فروت
apple=تفاح تفاحه ابل
banana=موز موزه بنانا بانانا
orange=برتقال برتقاله اورنج اورانج اورينج
mandarin=يوسفي كلمنتين يوسف_افندي clementine tangerine
lemon=ليمون ليمونه ليمن
lime=لايم ليمون_اخضر
grapefruit=جريب_فروت قريب_فروت كريب_فروت
pomelo=بوملي بوميلو pummelo
strawberry=فراوله فراولة ستروبري ستروبيري استروبري سترابري فروله
blueberry=بلوبري بلو_بيري بلوبيري توت_ازرق
raspberry=راسبري رازبري راسبيري توت_احمر توت_العليق
blackberry=بلاكبيري توت_اسود
berry=توت بيري berrie
cranberry=كرانبيري توت_بري
cherry=كرز تشيري شيري cherrie
grape=عنب جريب قريب
raisin=زبيب
watermelon=بطيخ رقي جح وترملون واترملون
melon=شمام
mango=mangoe مانجو مانجا مانقو مانقا مانغو منقه منجا همبا
pineapple=انناس باينابل
peach=خوخ دراق peache
plum=برقوق بخاره
apricot=مشمش
pear=كمثري كمثرى اجاص عنبروت
fig=تين
pomegranate=رمان
kiwi=كيوي
guava=جوافه جوافة
papaya=بابايا
avocado=افوكادو افكادو افوكادوه افو avo
passion_fruit=باشن_فروت باشين_فروت passionfruit
lychee=ليتشي
dragon_fruit=دراغون_فروت
salad=سلطه سلطات سلطة سلايد سالاد
fattoush=فتوش
tabbouleh=تبوله تبولة tabouleh
caesar=سيزر قيصر
coleslaw=كول_سلو كولسلو
soup=شوربه شوربة سوب شوربات حساء
harees=هريس harees haree
jareesh=جريش jereesh
margoog=مرقوق margook
marag=مرق مرق_لحم maraq broth
stew=يخنه ستو
curry=كاري كري
masala=مسالا ماسالا
sauce=صلصه صوص صلصة صلصات
ketchup=كاتشب كتشب
mayonnaise=مايونيز مايونيس mayo مايو
mustard=خردل ماسترد مسترد
ranch=رانش
dressing=دريسنج دريسنق تتبيله
pesto=بيستو
alfredo=الفريدو فريدو
bbq=باربكيو باربيكيو barbecue barbeque
soy_sauce=صويا_صوص صوص_صويا صلصه_صويا soya_sauce
hot_sauce=شطه_صوص صوص_حار chili_sauce chilli_sauce
peri_peri=بيري_بيري بيريبيري
tomato_paste=معجون_طماط معجون_طماطم
paste=معجون
vinegar=خل
oil=زيت
honey=عسل هني
jam=مربي مربى جام preserve
syrup=شيره سيرب شراب_مركز
maple=ميبل قيقب
sugar=سكر شوقر شوجر
sweetener=محلي
stevia=ستيفيا
chocolate=شوكولاته شوكولا تشوكليت شوكليت شوكلت جوكليت تشوكلت شوكلاته كاكاو_حلو chocolat choco
dark=داكن داكنه دارك
white=ابيض بيضا بيضاء وايت
red=احمر حمراء حمرا
black=اسود سوداء سودا
green=اخضر خضراء خضرا قرين جرين
brown=اسمر سمرا سمراء براون
blue=ازرق زرقاء
yellow=اصفر صفراء
pink=وردي ورديه بينك
purple=بربل
vanilla=فانيلا فنيلا فانيليا
caramel=كراميل كارمل كاراميل
cocoa=كاكاو كوكوا
biscuit=بسكوت بسكويت بسكت
cookie=كوكيز كوكي كوكيس
cake=كيك كيكه كعكه كعك
cupcake=كب_كيك كبكيك cup_cake
cheesecake=تشيزكيك تشيز_كيك شيز_كيك شيزكيك cheese_cake
brownie=براوني براونيز
muffin=مافن مفن مافين
donut=دونات doughnut
waffle=وافل وافلز
pancake=بان_كيك بانكيك بانكيكس بان_كيكس pan_cake
crepe=كريب crep
tiramisu=تيراميسو
pudding=بودنج بودينج مهلبيه
baklava=بقلاوه بقلاوة baklawa
kunafa=كنافه كنافة kunafah knafeh
basbousa=بسبوسه بسبوسة basbousah
luqaimat=لقيمات logaimat
halwa=حلاوه حلاوة halva
candy=حلاو حلوي كاندي candie
gummy=جلي_حلاو قمي
jelly=جلي jello
gelatin=جيلاتين
dessert=حلويات ديزرت حلى
wafer=ويفر وافر
bar=بار
protein=بروتين protien
powder=بودره بودرة باودر مسحوق
shake=شيك
whey=واي_بروتين
crisp=كرسب
chip=شيبس تشيبس جبس
puff=بفس بف
snack=سناك تسالي
acai=اساي آساي
smoothie=سموذي سموثي smoothy
juice=عصير عصاير عصير جوس
nectar=نكتار
drink=مشروب مشروبات مشاريب شراب beverage
water=ماي ماء مويه موية ووتر
soda=صودا
cola=كولا
coffee=قهوه قهوة كوفي
latte=لاتيه لاتي
cappuccino=كابتشينو كابشينو كابوتشينو cappucino
espresso=اسبريسو اسبرسو
americano=امريكانو اميريكانو
mocha=موكا
cortado=كورتادو
frappick=فرابيك
tea=شاي جاي تي
karak=كرك شاي_حليب
matcha=ماتشا
hibiscus=كركديه
lemonade=ليمونيد ليموناضه
mojito=موهيتو
energy_drink=مشروب_طاقه
red_bull=ريد_بول ردبول ريدبول redbull
bowl=باول باولز بول بولز
plate=طبق صحن
platter=بلاتر
grill=مشاوي قريل جريل griller
grilled=مشوي مشويه جريلد قريلد broiled
fried=مقلي مقليه فرايد
crispy=مقرمش مقرمشه كرسبي crunchy
baked=مخبوز مخبوزه بيكد
roasted=محمص محمصه روستد roast
boiled=مسلوق مسلوقه بويلد
mafyooh=مفيوح مفيوحه مفوح مفوحه
air_fryer=قلايه_هوائيه قلايه_الهوائيه القلايه_الهوائيه القلايه_هوائيه قلايه airfryer air_fried
steamed=مطبوخ_بالبخار بالبخار
smoked=مدخن مدخنه سموكد smoky
stuffed=محشي محشيه
breaded=بالبقسماط مبقسم
raw=ني نيه نيء
cooked=مطبوخ مطبوخه
frozen=مجمد مجمده مثلج مثلجه فروزن
fresh=طازج طازجه طازه فريش
dried=مجفف مجففه ناشف ناشفه dry
canned=معلب معلبه معلبات
organic=عضوي عضويه اورجانيك اورقانيك
light=لايت لايث lite خفيف خفيفه
low_fat=قليل_الدسم قليله_الدسم قليل_الدهون لو_فات lowfat
full_fat=كامل_الدسم كامله_الدسم كامل_الدهون فل_كريم full_cream
skimmed=خالي_الدسم خاليه_الدسم منزوع_الدسم fat_free nonfat skim
lactose_free=خالي_اللاكتوز خالي_من_اللاكتوز
gluten_free=خالي_الجلوتين خالي_من_الجلوتين خالي_من_القلوتين
gluten=جلوتين قلوتين غلوتين
lactose=لاكتوز
sugar_free=بدون_سكر خالي_السكر خالي_من_السكر شوقر_فري
without=بدون
zero=زيرو
diet=دايت
healthy=صحي صحيه هلثي
keto=كيتو
high=عالي هاي
free=خالي
plain=ساده سادة
flavored=بنكهه نكهه بطعم flavour flavor flavoured
sliced=شرايح مقطع مقطعه سلايس سلايسز slice شريحه
shredded=مبشور مبشوره
spread=للدهن قابله_للدهن سبريد
block=قالب
piece=قطع قطعه
mini=ميني
small=صغير صغيره سمول
large=كبير كبيره لارج
medium=وسط متوسط ميديم
mix=مشكل مشكله خليط مكس mixed
special=سبيشل خاص
classic=كلاسيك كلاسيكي
sweet=حلو حلوه سويت
sour=حامض حامضه ساور
buffalo=بافلو بوفالو
teriyaki=ترياكي تيرياكي
truffle=ترافل ترفل كماه كماة
italian=ايطالي ايطاليه
french=فرنسي فرنسيه فرنش
spanish=اسباني سبانيش
turkish=تركيه
lebanese=لبناني لبنانيه
arabic=عربي عربيه
indian=هندي هنديه
thai=تايلندي تاي
chinese=صيني تشاينيز
japanese=ياباني يابانيه
mexican=مكسيكي مكسيكيه
american=امريكي امريكيه
kuwaiti=كويتي كويتيه
katsu=كاتسو
dynamite=ديناميت داينمايت داينامايت
bolognese=بولونيز
bechamel=بشاميل
musakhan=مسخن
shakshuka=شكشوكه شكشوكة
molokhia=ملوخيه ملوخية mulukhiyah
fatteh=فته فتة
tharid=ثريد تشريب tashreeb
breakfast=ريوق فطور افطار
natural=طبيعي طبيعيه
farm=مزرعه
ball=كرات
bite=بايتس بايت
nutella=نوتيلا
oreo=اوريو
kitkat=كيت_كات كتكات kit_kat
snickers=سنيكرز سنكرز snicker
twix=تويكس
galaxy=جالكسي جلاكسي
bounty=باونتي
kinder=كندر كيندر
ferrero_rocher=فيريرو_روشيه فيريرو روشيه ferrero
lotus=لوتس
pepsi=بيبسي ببسي
coca_cola=كوكاكولا كوكا_كولا كوكا coke
frico=فريكو
wooden_bakery=وودن_بيكري
american_garden=امريكان_جاردن امريكان_قاردن
california_garden=كاليفورنيا_جاردن كاليفورنيا_قاردن
nandos=ناندوز نندوز nando
mccain=ماكين مكين
jawharet_lebnan=جوهره_لبنان jawharat_lebnan jawhart_lebnan jawharat_lebanon
danah=دانه دانة
seara=سيارا سيرا
joud=جود
chtoura=شتوره شتورا chtaura
fulfil=فولفيل
nano=نانو
kfm=مطاحن مطاحن_الكويتيه flour_mill kuwait_flour_mill kuwait_flour_mill_bakery
orea=اوريا`;
// البحث في قاعدة المنتجات: db/t فهرس الكلمات، db/r المنتجات، db/c الباركود، db/f أكل عام، db/kw24 مطاعم الكويت، db/v مفردات
const Db = (() => {
  const r1 = x => Math.round(x * 10) / 10, norm = s => toks(s).join(" ");
  const J = new Map(), get = f => { if (!J.has(f)) { J.set(f, fetch("db/" + f + ".json").then(r => { if (!r.ok) throw r.status; return r.json(); }).catch(e => { J.delete(f); throw e; })); if (J.size > 90) for (const k of J.keys()) if (/^(r2|t2|sv2)\//.test(k)) { J.delete(k); break; } } return J.get(f); };
  const AR = { "أ": "ا", "إ": "ا", "آ": "ا", "ٱ": "ا", "ى": "ي", "ة": "ه", "ؤ": "و", "ئ": "ي", "ـ": "" }, one = w => w.length > 3 && /[^s]s$/.test(w) ? w.slice(0, -1) : w;
  const toks = s => [...new Set((s.replace(/[أإآٱىةؤئـ]/g, c => AR[c]).toLowerCase().normalize("NFKD").replace(/\p{M}/gu, "").replace(/['’]/g, "").replace(/ß/g, "ss").replace(/œ/g, "oe").replace(/ø/g, "o").replace(/æ/g, "ae").replace(/ı/g, "i").match(/[a-z0-9]+|[\u0621-\u064a]+/g) || []).map(w => w >= "\u0600" ? (w.startsWith("ال") && w.length > 4 ? w.slice(2) : w) : one(w)).filter(w => w.length > 1))];
  const list = s => toks(s);
  // كل كتابة ← معناها، وكل معنى ← كتاباته. والاسم المركب لحد أربع كلمات
  const LEX_ = new Map(), FORMS = new Map(); for (const l of LEXICON.split("\n")) { const [en, r] = l.split("="), id = toks(en.replace(/_/g, " ")).join(" "); for (const f of [en, ...r.split(" ")]) { const k = toks(f.replace(/_/g, " ")).join(" "); if (!k || LEX_.has(k)) continue; LEX_.set(k, id); if (!FORMS.has(id)) FORMS.set(id, []); if (k !== id && !k.includes(" ")) FORMS.get(id).push(k); } }
  for (const [ar, en] of Object.entries({ "بيك بك": "pick", "لورين لورن": "luren", "فضه فضا": "fida", "بالانس بالنس بلانس": "balance", "لوكارب": "locarb", "نايا نايه نيا": "naya", "بورشن بورشين بورتشن": "portion", "اوكسجين اوكسيجين اكسجين": "oxygen", "هنيز هانيز هنيس هونيز hunnys": "hunny", "ميتس مايتس ميتز": "mates", "جسمك جيسمك": "jsmk", "اناناس": "ananas", "كانتينا كنتينا": "cantina", "ماريا": "maria", "علالي": "alalali", "صيداوي سيداوي": "seedawi", "بلدنا": "baladna", "لين": "lean", "فارملند": "farmland", "سنبله": "sunbulah" })) for (const w of [en, ...ar.split(" ")]) { const id = toks(en)[0]; LEX_.set(toks(w)[0], id); if (w === en) continue; if (!FORMS.has(id)) FORMS.set(id, []); FORMS.get(id).push(toks(w)[0]); }
  LEX_.set("al alali", "alalali");
  const mean = new Map();                 // كلمة وحدة ← معناها، أو نفسها إذا ما نعرفها
  function sense(w) {
    if (mean.has(w)) return mean.get(w); let r = LEX_.get(w);
    if (!r && w >= "\u0600") { const en = Speech.english(w)[0]; if (en) r = toks(en).map(x => LEX_.get(x) || x).join(" "); for (const p of ["وال", "بال", "و", "ب", "لل", "ل", "ال"]) if (!r && w.startsWith(p) && w.length - p.length > 2) r = LEX_.get(w.slice(p.length)); }
    mean.set(w, r || ""); return r || "";
  }
  function canon(L) {                     // كلمات ← [المعنى، نعرفه؟]
    const r = []; for (let i = 0; i < L.length;) { let n = Math.min(4, L.length - i), hit; for (; n > 1; n--) if (hit = LEX_.get(L.slice(i, i + n).join(" ")) || LEX_.get([L[i].replace(/^(وال|بال|و|ب)(?=[ء-ي]{3})/, ""), ...L.slice(i + 1, i + n)].join(" "))) break; hit ||= sense(L[i]); if (hit) hit.split(" ").forEach(x => r.push([x, 1])); else r.push([L[i], 0]); i += Math.max(1, n); } return r;
  }
  const seen_ = new Map(), text = s => { if (!seen_.has(s)) { const t = list(brands(s)); if (seen_.size > 6000) seen_.clear(); seen_.set(s, [t, canon(t).map(x => x[0])]); } return seen_.get(s); };
  // هل الاسم يطابق اللي كتبه، بأي لغة منهم
  function finder(q) {
    const W = canon(words(brands(q))); if (!W.length) { const s = q.trim().toLowerCase(); return n => n.toLowerCase().includes(s); }
    return n => { const [t, c] = text(n); return W.every(([w, known]) => c.includes(w) || w === "anana" && c.includes("pineapple") || w.length > 3 && c.some(x => x.endsWith(w)) || !known && (t.some(x => x.startsWith(w) || w.length > 3 && x.includes(w) || x >= "\u0600" !== w >= "\u0600" && Speech.near(w, x) > .94) || c.some(x => x.startsWith(w)))); };
  }
  // ماركات الخليج المشهورة: كتابتها بالعربي = اسمها على العلبة
  const ALIAS = "فريكو=frico,كي دي كاو=kdcow,كيدي كاو=kdcow,كي دي كو=kdcow,kd cow=kdcow,كيتكو=kitco,كتكو=kitco,دايت كير=diet care,دايتكير=diet care,فيكو=fico,بفك=pufak,بوفاك=pufak,فارملاند=farmland,فارم لاند=farmland,المواشي=mawashi,بازا=bazza,بازه=bazza,مزارع الياسمين=yasmin farms,ياسمين فارمز=yasmin farms,هكتارز=hectare,هكترز=hectare,بركة التمور=baraka dates,ميما=mima,سارة كيك=sara cake,بليس=bliss,ديت كير=diet care,ايت رايت=eat right,لوميا=lumeia,كرنشو=cruncho,ووريور=warrior,واريور=warrior,ميسفتس=misfits,ميسفيتس=misfits,يوبرو=yopro,يو برو=yopro,قت برو=getpro,جت برو=getpro,بورن وينر=born winner,يوروكيك=eurocake,يورو كيك=eurocake,مودرن بيكري=modern bakery,ماكسيم=maxim,كايمن=kaimun,كيمون=kaimun,نيوه=neoh,ندى=nada,وودن بيكري=wooden bakery,بيت سيتي=bake city,بيك سيتي=bake city,برولايف=prolife,برو لايف=prolife,برو بفس=pro puffs,برو بفز=pro puffs,برو شيبس=pro chips,برو جريلز=pro grills,برو قريلز=pro grills,ريتش=rych,رايتش=rych,بترا=petra,بيترا=petra,جودلي=goodly,برو بار=pro bar,تراي ون=try one,المراعي=almarai,مراعي=almarai,كي دي دي=kdd,كدد=kdd,كي دي سي=kdc,ليز=lays,لوزين=lusine,لوزن=lusine,السعودية=saudia,نادك=nadec,ندك=nadec,الصافي=al safi,الصافي دانون=al safi danone,امريكانا=americana,سنيوره=siniora,خزان=khazan,ساديا=sadia,دو=doux,الكبير=al kabeer,بوك=puck,كيري=kiri,كرافت=kraft,لافاش كيري=laughing cow,البقره الضاحكه=laughing cow,كيلوقز=kellogg,كيلوجز=kellogg,كويكر=quaker,نستله=nestle,نسكافيه=nescafe,فيتنس=fitness nestle,برينجلز=pringles,برنقلز=pringles,شيتوس=cheetos,دوريتوس=doritos,جالكسي=galaxy,جلاكسي=galaxy,كادبوري=cadbury,كندر=kinder,باونتي=bounty,مارس=mars,تويكس=twix,كيندر=kinder,هاريبو=haribo,لوتس=lotus biscoff,ريد بول=red bull,ردبول=red bull,بيبسي=pepsi,كوكاكولا=coca cola,كوكا كولا=coca cola,سفن اب=7up,سبرايت=sprite,راني=rani,سن توب=suntop,فيمتو=vimto,تانج=tang,هاينز=heinz,قودي=goody,جودي=goody,لورباك=lurpak,انكور=anchor,ابو ولد=abu walad,ديمه=deemah,كورن فليكس=corn flake,كورنفليكس=corn flake,كويست=quest,فولفيل=fulfil,جريناد=grenade,قريناد=grenade,باربيلز=barebells,بيربلز=barebells,اوبتيموم=optimum nutrition,فاج=fage,فيلادلفيا=philadelphia,بريزيدون=president,المزرعه=almazraa,الوطنيه=alwatania,هرفي=herfy,البيك=albaik,كي اف سي=kfc,كنتاكي=kfc,ماكدونالدز=mcdonald,ماكدونالد=mcdonald,برجر كنج=burger king,برقر كنق=burger king,ستاربكس=starbucks,صب واي=subway,هرشيز=hershey,اوريو=oreo,نوتيلا=nutella".split(",").map(x => x.split("=")).filter(([a]) => !LEX_.has(toks(a).join(" "))).sort((a, b) => b[0].length - a[0].length).map(([a, b]) => [new RegExp(`(^|\\s)و?${a.replace(/[أإآٱىةؤئـ]/g, c => AR[c])}(?=\\s|$)`, "g"), b]);
  const brands = q => { q = q.replace(/\bpro[ -]life\b/gi, "prolife").replace(/[أإآٱىةؤئـ]/g, c => AR[c]); for (const [a, b] of ALIAS) q = q.replace(a, "$1" + b); return q; };
  const hash = (w, n) => { let h = 0; for (const c of w) h = (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0; return h % n; };
  const open = s => { const b = atob(s), r = []; let i = -1, v = 0, m = 1; for (let j = 0; j < b.length; j++) { const c = b.charCodeAt(j); v += (c & 127) * m; if (c > 127) m *= 128; else { i += v + 1; r.push(i); v = 0; m = 1; } } return r; };
  let V = null; const vocab = async () => V ||= (await get("v")).split(" ");
  const SKIP = new Set("اند ويذ مال من ماركه نوع حق مع في the of with and by from brand".split(" "));
  // الكلمة ومرادفاتها: نفسها، وبالإنجليزي، ومثل نطقها، وبداية كلمة لسه تنكتب
  async function same(w, last) {
    const voc = await vocab(), r = new Map([[w, 1]]), ar = w >= "\u0600", put = (x, s) => { if (!(r.get(x) >= s)) r.set(x, s); };
    if (w === "lite") put("light", .97); if (w === "light") put("lite", .97);
    if (w === "prolife") put("life", .9); for (const en of Speech.english(w)) toks(en).forEach(x => put(x, .95)); for (const x of FORMS.get(w) || []) put(x, x < "\u0600" ? .85 : .95); if (w === "beef") put("meat", .9); if (w === "mafyooh") put("boiled", .95), put("roasted", .95); if (w === "anana") put("pineapple", .9);
    if (last && w.length > 2) { let n = 0; for (const x of voc) if (x.startsWith(w) && x !== w) { put(x, .8); if (++n > 11) break; } }
    if (!/\d/.test(w)) { const H = [], real = !ar && voc.includes(w);   // ماركة موجودة باسمها: ما نخلطها بماركة تشبهها (frico و frigo)
      voc.forEach((x, i) => { if (x === w || x.length < 3 || ar && x >= "\u0600" || real && !LEX_.has(x)) return; const s = Speech.near(w, x); if (s > (ar ? 0 : .93)) H.push([x, s - i / 4e5]); }); H.sort((a, b) => b[1] - a[1]).slice(0, ar && r.size < 2 ? 8 : 4).forEach(([x, s]) => put(x, (ar ? .7 : .75) * s)); }
    return r;
  }
  // كلمة معروفة (pepsi) أو لها ترجمة: ما نحتاج أشباهها بالنطق في الموثوق، عشان ما يطلع فوق شي ماله علاقة
  const clear = m => { const [w] = m.keys(); return w < "\u0600" && V?.includes(w) || [...m].some(([x, s]) => x !== w && s >= .9 && V?.includes(x)); }, strict = m => clear(m) ? new Map([...m].filter(([x, s]) => s > .76 && !(x === "life" && m.has("prolife")))) : m;
  async function posts(M) {               // رقم المنتج ← قوة التطابق
    const m = await get("m2"), P = new Map(); await Promise.all([...M].map(async ([w, s]) => { const a = (await get("t2/" + hash(w, m.sh)))[w]; if (a) for (const i of open(a)) if (!(P.get(i) >= s)) P.set(i, s); })); return P;
  }
  // طرق الطبخ: وزارة الزراعة تكتب broiled أو roasted للمشوي. والترجمة لكلمات الطبخ بس، عشان يعرف أي نوع يختار
  const COOK = { grilled: { broiled: .94, roasted: .92, baked: .88 }, roasted: { baked: .85, broiled: .8 }, baked: { roasted: .85 }, boiled: { cooked: .7 }, fried: {}, raw: {}, steamed: {}, mashed: {}, cooked: {} };
  const SAY = [["no added fat|without fat", "بدون دهون مضافة"], ["fat added", "مع دهون مضافة"], ["with oil", "بالزيت"], ["with butter", "بالزبدة"], ["with margarine", "بالمارجرين"], ["peel not eaten", "بدون قشر"], ["peel eaten", "مع القشر"], ["skin not eaten|without skin|skinless", "بدون جلد"], ["skin eaten|with skin", "مع الجلد"], ["raw|uncooked", "ني"], ["boiled|poached", "مسلوق"], ["broiled|grilled", "مشوي"], ["baked|roasted", "بالفرن أو القلاية الهوائية"], ["fried", "مقلي"], ["mashed", "مهروس"], ["steamed", "بالبخار"], ["ready-to-heat", "جاهز للتسخين"], ["frozen", "مجمد"], ["canned", "معلب"], ["cooked", "مطبوخ"]].map(([a, b]) => [new RegExp(`\\b(${a})\\b`), b]);
  const say = n => { const o = SAY.filter(([r]) => r.test(n.toLowerCase().replace(/from (raw|fresh|frozen|pre-cooked)|unprepared/g, ""))).map(x => x[1]); return (o.length > 1 ? o.filter(x => x !== "مطبوخ") : o).join("، "); };
  const food = ([n, k, p, c, f, u, g]) => { const G = g || 100, v = y => Math.round(y * G) / 100; return { n: n.replace(/, (NFS|NS as to (?!fat)[^,]*)/g, "").slice(0, 90), ar: say(n), u: u ? `\u2068${u}\u2069، ${r1(G)} غ` : `${r1(G)} غ`, g: G, k: r1(v(k)), p: r1(v(p)), c: r1(v(c)), f: r1(v(f)), src: "usda", ...(G !== 100 && { alt: { u: "100 غ", g: 100, k: r1(k), p: r1(p), c: r1(c), f: r1(f) } }) }; };
  // أرقام غلط في المصدر: توست البروتين قيم الشريحة (26 غ) مكتوبة كأنها لـ 100 غ، وتأكدنا من موقع المطاحن. وباقي الخبز ملصقه قديم أو قيم الحبة مكتوبة كأنها لـ 100 غ. والمنتج اللي رقمه غلط وما ينعرض موجود في tw: -2 ما ينعرض أبداً، و-3 أرقامه للحصة مو لـ 100 غ
  const FIX = { 6271003046195: [291.9, 24.62, 19.23, 10.38], 6271003042036: [268.5, 10.5, 48.75, 3.5], 6271003042029: [269, 10.67, 48.33, 3.667], 6271003044023: [268.8, 11.25, 47.5, 3.75], 6271003081011: [278.3, 9.733, 57.33, 1.12], 6271003045020: [294.7, 13.33, 55.83, 2] };
  // منتجات صوّر صاحب التطبيق ملصقها: أرقام الملصق حرفياً للحصة ولكل 100 غ
  const CORN = { u: "حصة 125 غ", g: 125, k: 100, p: 3, c: 19, f: 1.5, v: 1, alt: { u: "100 غ", g: 100, k: 82.4, p: 2.6, c: 15.5, f: 1.1 }, pk: "425 غ" }, MF = (n, g, k, p, c, f, a, pk) => ({ n: `Wrap Tortillas ${n} (MF)`, u: `حبة ${g} غ`, g, k, p, c, f, v: 1, alt: { u: "100 غ", g: 100, k: a[0], p: a[1], c: a[2], f: a[3] }, ...(pk && { pk: pk + " غ" }) }),   // ملصقات mf-food.com.kw الحالية. بالبحث تطلع من kw24، وهذي للباركود
    LABEL = { "0617950706328": CORN, "0617950703341": CORN, "15854546": MF("6 Pack 370 g", 62, 190, 5.3, 32.5, 3.7, [306.5, 8.5, 52.4, 6], 370), "6271100330364": MF("6 Pack", 65, 205, 5.1, 34.5, 5, [315.4, 7.8, 53.1, 7.7], 390), "6271100330371": MF("8 Pack", 40, 126, 3.1, 21.2, 3.1, [315, 7.8, 53, 7.8], 320), "6271100330678": MF("10 Pack", 26, 82, 2, 13.8, 2, [315.4, 7.7, 53.1, 7.7], 260), "6271100330494": MF("With Whole Wheat 8 Pack", 38, 118, 3.9, 20.4, 2.2, [310.5, 10.3, 53.7, 5.8]) };
  // x: صف المنتج. وآخر خانة z من db/sv: "الحصة|وزن العلبة" من الملصق أو موقع الشركة، وm بعد الرقم يعني مل. و1 بالآخر: أرقام الصف للحصة نفسها مو لـ 100 غ، وy مثلها بس استنتاج من سعرات نفس النوع، وx رقم ما يصير لنوعه
  // أول الخانة: = العبوة كلها حصة وحدة، ~ و? تخمين من منتجات تشبهه، و- ما له حصة. هالثلاث ما نعرض لها حصة، بس 100
  const product = (x, one) => {
    if (LABEL[x[0]]) return { n: x[1], ...LABEL[x[0]], bc: x[0], src: "off" }; const [bc, n, b, , , , , q0, z] = x, [s, w, own = one && "y"] = (z || "").split("|"), un = t => /m$/.test(t) ? "مل" : "غ", how = /^[=~?-]/.exec(s)?.[0], q = how && how !== "=" ? 0 : parseFloat(how ? s.slice(1) : s) || q0, [k, p, c, f] = own && !/[xv]/.test(own) ? x.slice(3, 7).map(v => v * 100 / q) : FIX[bc] || x.slice(3, 7), g = q || 100, v = y => r1(y * g / 100), kc = own === "v" ? (z => { const n = Math.round(z / 5) * 5; return Math.abs(n - z) <= g / 200 + .06 ? n : r1(z); })(k * g / 100) : v(k), has = b && norm(n).includes(norm(b));
    return { n: (b && !has ? n + " - " + b : n).slice(0, 90), u: `${q ? how ? "العبوة " : "حصة " : ""}${r1(g)} ${un(s)}`, g, k: kc, p: v(p), c: v(c), f: v(f), bc, src: own === "v" ? "fdc" : "off", ...(own === "v" && { v: 1 }), ...(q && g !== 100 && { alt: { u: "100 " + un(s), g: 100, k: r1(k), p: r1(p), c: r1(c), f: r1(f) } }), ...(w && parseFloat(w) > g * (q ? 1 : 0) && { pk: parseFloat(w) + " " + un(w) }), ...(own === "v" ? {} : own === "y" ? { odd: 3 } : own === "x" ? { odd: 2 } : Math.abs(k - 4 * p - 4 * c - 9 * f) > Math.max(18, k * .2) && { odd: 1 }) };
  };
  const row = async i => { const m = await get("m2"); const n = Math.floor(i / m.rows), [R, Z] = await Promise.all([get("r2/" + n), get("sv2/" + n).catch(() => [])]); return [...R[i % m.rows].slice(0, 8), Z[i % m.rows]]; };
  const words = q => { const W = toks(q).filter(w => !SKIP.has(w)); return W.length ? W : toks(q); };
  // كلمة عربي ما نعرفها وصوتها نفس كلمة بالمنتجات (ماركة غالباً): تصير هي، عشان العربي والإنجليزي يعطون نفس النتيجة
  async function resolve(C) {
    const voc = await vocab(), kw = new Set((K || []).flatMap(x => x[1])), r = []; let open = C.length && !C.at(-1)[1] ? C.at(-1)[0] : "";
    for (const [w, known] of C) { let b; if (!known && w >= "\u0600" && w.length > 3 && !kw.has(w)) voc.forEach((x, i) => { if (x >= "\u0600" || x.length < 4) return; const s = Speech.near(w, x); if (s > .955 && (!b || s - i / 4e5 > b.s)) b = { x, s: s - i / 4e5 }; }); if (!r.includes(b?.x || w)) r.push(b?.x || w); if (w === open && b) open = b.x; }
    return { W: r.sort((a, b) => (a === open) - (b === open) || (a < b ? -1 : 1)), open };   // نفس الترتيب دايماً، والكلمة اللي لسه تنكتب بالآخر
  }
  async function find(q, max = 20) {
    const en = !/[ء-ي]/.test(q.trim().split(/\s+/).at(-1)); const q0 = q; const { W, open: half } = await resolve(canon(words(brands(q)))); if (!W.length) return { items: [], foods: [], local: [] };
    const M = await Promise.all(W.map((w, i) => same(w, w === half && !/\s$/.test(q0)))), brand = W.some(w => !LEX_.has(w)); if (brand && W.includes("potato")) M[W.indexOf("potato")].set("chip", .8);   // «بطاط برو لايف»: الشيبس بعد بطاط
    const P = await Promise.all(M.map(posts));
    const need = P.filter(p => p.size), S = []; let part = need.length < W.length;
    const meet = L => { const [a, ...o] = [...L].sort((x, y) => x.size - y.size), r = []; if (a) for (const [i, s] of a) { let t = s; for (const p of o) { const z = p.get(i); if (!z) { t = 0; break; } t += z; } if (t) r.push([i, t / L.length]); } return r; };
    let H = meet(need); if (!H.length && need.length > 1) { part = true; need.forEach((_, d) => H.push(...meet(need.filter((_, i) => i !== d)))); }
    const seen = new Set(); H = H.sort((a, b) => b[1] - a[1] - (Math.log2(a[0] + 2e3) - Math.log2(b[0] + 2e3)) * -.05).filter(([i]) => !seen.has(i) && seen.add(i));
    const top = await Promise.all(H.slice(0, max * 2).map(async ([i, s]) => { const x = await row(i), t = toks(x[1] + " " + x[2]); return { x, s: s + .35 * Math.min(1, W.length / t.length) - Math.log2(i + 2e3) * .05 }; }));
    if (W.includes("prolife")) {        // اسم الماركة، مو كل شي فيه life
      const mine = top.filter(({ x }) => { const t = toks(x[1] + " " + x[2]); return t.includes("prolife") || t.includes("pro") && t.includes("life"); }); if (!mine.length && W.length > 1) return { ...await find("prolife", max), part: true }; top.splice(0, top.length, ...mine);
    }
    for (const w of W) if (OTHER[w]) top.splice(0, top.length, ...top.filter(({ x }) => !OTHER[w].test(toks(x[1]).join(" ")) && !OTHER[w].test(x[1])));
    const twins = await twin(), only = M.map(m => m.has("prolife") ? new Map([...m].filter(([x]) => x !== "life")) : m), F = await foods(only.map(strict), brands(q)), local = await kuwait(only, en, half); top.sort((a, b) => b.s - a.s); const names = new Set();
    return { items: top.filter(t => !LABEL[t.x[0]]?.n && (twins[t.x[0]] ?? -3) === -3).map(t => product(t.x, twins[t.x[0]] === -3)).filter(f => { if (f.odd === 2) return false; const k = norm(f.n) + "|" + f.g + "|" + f.k; return !names.has(k) && names.add(k); }).sort((a, b) => (b.v || 0) - (a.v || 0)).filter((f, i, L) => f.v || !L.some(t => t.v && t.g === f.g && (!f.pk || !t.pk || t.pk === f.pk) && same_(t.n, f.n))).slice(0, max), foods: F, local, part, total: H.length };
  }
  // نسخ رفعها الناس لصنف عندنا موثوق منه بنفس الوزن: ما تطلع بالبحث. والرقم صفه في kw إذا أرقام العلبة نفسها، أو -1
  const same_ = (a, b) => { const x = toks(a), y = toks(b); return x.length === y.length && x.every(w => y.includes(w)); };   // نفس الكلمات بأي ترتيب
  const twin = () => get("tw24").catch(() => ({}));
  let T = null; const PLAIN = /(^|\s)(ال)?(مفيوح|مفوح)/, AIR = /air[\s-]?(fryer|fried|fry)|اير\s?فراي(ر|د)|(بال|ال)?قلايه(\s+(ال)?هوا[ئي]يه)?|(ال)?هوا[ئي]يه/gi;   // مفيوح: بالماي الحار أو هوا القلاية، بدون زيت
  let LOW = null;                          // أقل دهون لنفس الطبخة. "boiled, NFS" عندهم محسوب معه دهون
  async function foods(M, q) {
    const air = q.search(AIR) >= 0, plain = air || PLAIN.test(q);
    if (air) { const W = canon(words(q.replace(AIR, " ")).filter(w => w !== "ب" && w !== "بال")).map(x => x[0]); M = [...await Promise.all(W.map(w => same(w))), new Map([["roasted", 1], ["baked", .95]])]; }
    T ||= (await get("f")).map(x => [x, toks(x[0]), toks(x[0].split(",")[0]).length]); LOW ||= T.reduce((L, [x]) => { const m = x[0].match(/^([^,]+, [^,]+),.*no added fat/); if (m) L.set(m[1], Math.min(x[4], L.get(m[1]) ?? 99)); return L; }, new Map());
    const oily = x => { const [a, b] = x[0].split(","), l = b === " NFS" ? [...LOW].find(([k]) => k.startsWith(a + ","))?.[1] : LOW.get(a + "," + b); return l != null && x[4] > l + 1; }, extra = /\b(chips|fries|tots|coated|sauce|gravy|frozen|canned|roll|nugget|breaded|stuffed|leaves|ready-to-heat|salt added|with (oil|butter|margarine|sour|cheese|meat|chili|vegetables|salt)|skin only|, skin,)/i;
    const r = [], cook = M.some(m => Object.keys(COOK).some(c => m.get(c) >= .9));
    M = M.map(m => { const n = new Map(m); for (const c in COOK) if (m.get(c) >= .9) for (const [w, s] of Object.entries(COOK[c])) if (!(n.get(w) >= s)) n.set(w, s); return n; });
    const rawAsk = M.some(m => m.get("raw") >= .9), dry = /^(rice|pasta|macaroni|spaghetti|noodles|bulgur|oats|lentils|quinoa|couscous|beans|chickpeas)\b/i;   // الرز والباستا: المطبوخ قبل الني
    for (const [x, t, lead] of T) { if (plain && (oily(x) || extra.test(x[0]) || /\b(fried|raw|dried|flour)\b/i.test(x[0].replace(/from raw/, "")))) continue; let s = 0, ok = true, first = 0; M.forEach((m, j) => { let b = 0, at = 9; t.forEach((w, i) => { const z = m.get(w) || 0; if (z > b) { b = z; at = i; } }); if (!b) ok = false; s += b; if (at === 0) first = 1; }); if (ok) r.push([x, s / M.length + .5 * M.length / t.length + .25 * first + (first && lead === 1 && (dry.test(x[0]) && !rawAsk ? /cooked/ : /, (raw|NFS|plain)/).test(x[0]) ? .3 : 0) - (dry.test(x[0]) && !rawAsk && /\b(raw|dry|flour|uncooked|unprepared)\b/.test(x[0]) ? .4 : 0) - (/without|substitute|imitation|baby|infant/i.test(x[0]) ? .2 : 0) + (x[7] ? .06 : 0) + (cook || dry.test(x[0]) && !rawAsk ? oily(x) ? -.3 : /no added fat|without salt|from raw|from fresh/.test(x[0]) && !/fat added/.test(x[0]) ? .35 : 0 : 0) - (/^Egg, (white|yolk)|glutinous/.test(x[0]) && !M.some(m => /white|yolk|glut/.test([...m.keys()].join(" "))) ? .5 : 0) - (cook && extra.test(x[0]) ? .3 : 0), first, oily(x)]); }
    const turtle = /turtle|سلحف|سلاحف/i.test(q); for (let i = r.length; i--;) if (!turtle && /^Turtle/.test(r[i][0][0])) r.splice(i, 1);   // "تورتيلا" تنسمع turtle
    const seen = new Set(), dup = ([x]) => { const k = x[0].split(",")[0] + x.slice(1, 5) + say(x[0]); return seen.has(k) || !seen.add(k); };
    return r.sort((a, b) => b[1] - a[1]).slice(0, 40).filter(z => !dup(z)).slice(0, 8).map((z, i) => ({ ...food(z[0]), ...(z[3] && !/fat added|with (oil|butter|margarine)/.test(z[0][0]) && { ar: [say(z[0][0]), "محسوب معه دهون"].filter(Boolean).join("، ") }), ...(!i && (cook && z[2] || M.length < 3 && toks(z[0][0].split(",")[0]).length === 1 && /, (raw|NFS|plain|cooked)/.test(z[0][0])) && { basic: 1 }) }));
  }
  // مطاعم الكويت: كل كلمة لازم تركب على اسم الصنف أو المطعم
  const HOUSE = { luren: ["لورين", "لورين لورن luren lauren"], fida: ["فضة", "فضه فضا مطعم fida"], pick: ["Pick", "بيك بك pick"], ananas: ["Ananas", "اناناس انناس ananas"], lean: ["Lean", "لين lean"], balance: ["Balance Kitchen", "بالانس بالنس بلانس كيتشن balance kitchen"], locarb: ["LoCarb", "لوكارب لو كارب locarb"], lineupfit: ["LineUpFit", "لاين اب فت lineupfit"], naya: ["Naya", "نايا نايه نيا naya"], portion: ["Portion", "بورشن بورشين بورتشن portion"], meat: ["Meat", "ميت مييت meat"], oxygen: ["Oxygen", "اوكسجين اوكسيجين اكسجين oxygen"], hunnys: ["Hunny's", "هنيز هانيز هنيس هونيز hunny hunnys"], mf: ["MF", "ام اف امف mf"], almarai: ["المراعي", "المراعي مراعي almarai marai"], lusine: ["لوزين", "لوزين lusine usine"], nada: ["ندى", "ندى ندي nada"], puck: ["Puck", "بوك puck"], baladna: ["بلدنا", "بلدنا baladna"], farmland: ["فارملاند", "فارملاند فارم لاند فارملند farmland farm land"], prolife: ["برولايف", "برو لايف prolife"], prolifescan: ["برولايف", "برو لايف prolife"], orea: ["أوريا", "اوريا orea"], oreascan: ["أوريا", "اوريا orea"], farmmfp: ["فارملاند", "فارملاند فارم لاند فارملند farmland farm land"], cantina: ["Cantina Maria", "كانتينا كنتينا ماريا cantina maria"], mates: ["Mates", "ميتس مايتس ميتز mates"], jsmk: ["JSMK", "جسمك جيسمك jsmk jismik"], kfm: ["المطاحن", "مطاحن المطاحن الكويت الكويتيه kfm kfmb kuwait"], kdd: ["KDD", "kdd كي دي الكويتيه الدنماركيه"], alalali: ["العلالي", "العلالي alalali al alali"], kdcow: ["KDCow", "kdcow kdc كاو"], tryone: ["Try One", "صيداوي سيداوي seedawi tryone"], kisr: ["", "اكل كويتي اكلات كويتيه kuwaiti"] };
  // النوع العام: [اسمه, كلمات البحث]. قسم المطعم نفسه مكتوب مع كل طبق "01|الاسم"، ومنتجات الجمعية تاخذ الاسم من هني
  const CATS = { bf: ["ريوق", "فطور افطار breakfast"], sa: ["ساندويتش وراب", "سندويش ساندويش سندويتش sandwich wrap sandwiches"], bu: ["برجر", "برغر burger burgers"], bo: ["باولز", "باول بول bowl bowls"], sl: ["سلطات", "سلطه سلايد سالاد سالادز salad salads"], ma: ["أطباق رئيسية", "وجبات باولز باول بول main mains bowl bowls plates"], pa: ["باستا ونودلز", "مكرونه معكرونه pasta noodles"], pi: ["بيتزا", "pizza"], so: ["شوربات", "شوربه soup soups"], si: ["سايد ديشز", "سايدز مقبلات جانبيه side sides"], br: ["مخبوزات", "bakery"], yo: ["أساي وزبادي وفواكه", "acai yogurt"], sw: ["حلويات", "حلو حلا ديزرت dessert desserts sweets"], ic: ["آيس كريم", "ايسكريم سوفت ice cream"], co: ["قهوة وماتشا", "قهاوي كوفي مشروبات مشاريب coffee drinks"], dr: ["مشاريب وعصاير", "مشروبات عصير عصائر جوس drinks juice"], pr: ["شيك وسموذي", "مشروبات مشاريب سموثي shake shakes smoothie drinks"], bread: ["مخبوزات", "bread"], dairy: ["أجبان وألبان", "dairy"], grain: ["أرز وحبوب", "grain"], sauce: ["صلصات وزيوت", "sauce"], snack: ["سناك وحلويات", "snack"], can: ["معلبات", "معلب canned cans"], meat: ["لحوم ودجاج وسمك", "meat chicken fish"], meal: ["وجبات جاهزة", "جاهز مجمد ready meals frozen"], drink: ["عصاير ومشروبات", "عصير جوس juice drinks"] };
  const shopped = ([a, e, at, k, p, c, f, g, , u, s, , alt, pk], en) => ({ n: (en ? e : a).slice(0, 80) + (HOUSE[at][0] && ` (${en && { luren: "Luren", fida: "Fida", kfm: "KFM", alalali: "Al Alali", almarai: "Almarai", lusine: "L'usine", nada: "Nada", baladna: "Baladna", farmland: "Farmland", farmmfp: "Farmland", prolife: "Prolife", prolifescan: "Prolife", orea: "Orea", oreascan: "Orea" }[at] || HOUSE[at][0]})`), u: u || (g ? (at === "kisr" ? "" : "حصة ") + g + " غ" : "وجبة"), g, k, p, c, f, src: at, ...(pk && { pk }), ...(alt && { ...(at === "alalali" && !/شائعة|تقديرية/.test(u) && { v: 1 }), alt: { u: alt[0], g: alt[1], k: alt[2], p: alt[3], c: alt[4], f: alt[5] } }), ...(p != null && c != null && f != null && Math.abs(k - 4 * p - 4 * c - 9 * f) > Math.max(18, .18 * k) && { odd: 1 }) });
  const OTHER = { walnut: /جوز (ال)?هند/, fava: /فول (ال)?(سوداني|صويا)/ };   // كلمة وحدة وصنفين مختلفين
  const both = s => { const n = toks(s).join(" "), t = toks(n.replace(/(^| )(ب|و)?(جوز (ال)?هند|فول (ال)?(سوداني|صويا))(?= |$)/g, " ")); return [...new Set([...t, ...canon(toks(n)).map(x => x[0])])]; };
  const pair = x => { const a = both(x[0]), e = both(x[1]); return e.includes("lamb") ? [a, e].map(L => L.map(w => w === "beef" ? "meat" : w)) : [a, e]; };   // لحم الغنم مو بقر
  let K = null; const AT = new Map(), id = f => [f.src, f.n, f.k, f.p].join("|"); async function kuwait(M, en, half) {
    try { K ||= (await get("kw24")).map(x => [x, ...pair(x), toks(HOUSE[x[2]][1] + " " + x[8]), both((x[11] ? x[10].slice(3) + " " : "") + (CATS[x[11] || x[10]] || []).join(" ")), toks(x[0]).length]); } catch { return []; } const r = [];
    M = M.map(m => { const w = [...m.keys()][0]; return /^و[ء-ي]{3}/.test(w) ? new Map([...m, [w.slice(1), .95]]) : m; });   // واو العطف
    const one = (m, t, last) => { let b = 0; for (const w of t) { b = Math.max(b, m.get(w) || 0); if (last && last.length > 2 && w.startsWith(last)) b = Math.max(b, .85); } return b > .74 ? b : 0; };
    const heardAs = (m, t) => { const w = [...m.keys()][0]; return w >= "\u0600" && w.length > 3 && !clear(m) && t.some(x => x.length > 3 && Speech.near(w, x) > .9) ? .8 : 0; };   // أسماء إنجليزية بس
    const whole = M.some(m => [...m.keys()][0].length > 2 && Object.values(HOUSE).some(h => toks(h[1]).includes([...m.keys()][0])));   // كتب اسم المطعم: قائمته كلها
    for (const [x, a, e, h, c, al] of K) { const hit = M.some(m => h.includes([...m.keys()][0])); let s = 0, ok = true, own = 0; M.forEach((m, i) => { const l = half && [...m.keys()][0] === half && half, n = Math.max(one(m, a, l), one(m, e, l), a.some(w => w >= "\u0600") ? 0 : heardAs(m, e)), z = Math.max(n, .9 * one(m, h, l), whole ? .9 * one(m, c, l) : 0); if (!z) ok = false; if (n) own = 1; s += z; }); if (ok) r.push([x, s / M.length + own * .4 * Math.min(1, M.length / al) + (hit ? 1 : 0) + (/^(حليب|لبن|زبادي|روب)( طازج)? كامل/.test(x[0]) ? .2 : 0), whole && M.some(m => toks(HOUSE[x[2]][1]).includes([...m.keys()][0]))]); }   // اسم المطعم بالضبط: أصنافه أول
    return r.sort((a, b) => b[1] - a[1]).slice(0, whole ? 250 : 15).map(([x]) => shopped(x, en)).map((f, i, L) => (AT.set(id(f), [r[i][0][10], whole && r[i][2]]), f));
  }
  const code = async c => { if (LABEL[c]?.n) return product([c]); const tw = (await twin())[c]; if (tw >= 0) { const x = (await get("kw24"))[tw]; if (x) return { ...shopped(x, false), bc: c }; } const m = await get("m2"), i = (await get("c2/" + Number(c) % m.sh))[Number(c)]; if (i == null) return null; const f = tw === -2 ? null : product(await row(i), tw === -3); return !f || f.odd === 2 ? c === raw ? "bad" : null : f; };
  let raw = ""; const isBad = async c => { raw = c; try { return await code(c) === "bad"; } finally { raw = ""; } };      // موجود بس رقمه غلط
  return { find, finder, isBad, canon: q => canon(words(brands(q))).map(x => x[0]).join(" "), code, get, toks, house: at => HOUSE[at]?.[0] || "", shop: at => ["mates", "jsmk", "tryone", "kfm", "kdd", "kdcow", "alalali", "cantina", "mf", "almarai", "lusine", "nada", "puck", "baladna", "farmland", "farmmfp", "orea", "oreascan", "prolife", "prolifescan"].includes(at), sec: f => (x => x === "can" ? "sauce" : x)(AT.get(id(f))?.[0]) || "snack", inMenu: f => !!AT.get(id(f))?.[1], cats: L => [...new Set([...Object.keys(CATS), ...L.map(f => AT.get(id(f))?.[0] || "").sort()])].map(s => [s, CATS[s]?.[0] || s.slice(3), L.filter(f => AT.get(id(f))?.[0] === s).length]).filter(c => c[2]) };
})();
