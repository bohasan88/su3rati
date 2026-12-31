# سعراتي · su3rati

تطبيق ويب لتسجيل السعرات والماكروز. يتثبت على شاشة الجوال ويشتغل بدون نت، والبيانات تنحفظ على الجهاز نفسه.

- قاعدة المنتجات في `db/` من [Open Food Facts](https://world.openfoodfacts.org) برخصة [ODbL](https://opendatacommons.org/licenses/odbl/1-0/)، وأرقام الأكل العام والمطاعم في `db/f.json` من [USDA FoodData Central](https://fdc.nal.usda.gov) (ملكية عامة). وأرقام مطاعم الكويت وأكلاتها في `db/kw14.json` من المواقع الرسمية: [Pick](https://orderpick.com/en) و[Ananas](https://www.ananaskw.com/en/menu) و[Lean](https://www.orderlean.com) و[Balance Kitchen](https://www.balancekw.com) و[LoCarb](https://order.locarbkw.com) و[LineUpFit](https://lineupfit.com) و[Mates](https://mateskwt.com) و[JSMK](https://jismik.store) و[المطاحن الكويتية](https://www.kuwaitflourmills.com) و[KDD](https://eshop.kddc.com/en/) و[KDCow](https://order.kdcow.com) و[العلالي](https://www.alalali.com)، وTry One من [City Hypermarket](https://www.cityhyper.com) و[لورين](https://lurencompany.com)، وصور منيو Naya وPortion ومنيو [مطعم فضة](https://fidarestaurent.com) وجدول [معهد الكويت للأبحاث العلمية](https://www.langual.org/Download/Documents/Literature/Kuwaiti%20food%20composition%20tables%20-%20Composite%20dishes,%202018%20ed.pdf). وأوزان الحصص والعبوات في `db/sv/` من بيانات Open Food Facts وصور الملصقات فيها ومن موقع العلالي. والمنتج اللي ما له حصة مكتوبة ياخذ حصة متعلَّمة من ملصقات المنتجات اللي تشبهه في القاعدة (الاسم والماركة والسعرات والماكروز)، ومكتوب عندها «حصة شائعة»، والأضعف «حصة تقديرية».
- قارئ ملصق القيم في `label/`، ورخص مكوناته في `label/LICENSES.md`.

## النسخ التلقائي / Automatic backup

`auto.js` يحفظ بيانات التطبيق مشفّرة في gist سري بحساب صاحبها ويرجعها على جهاز جديد. لا تشيله مع أي تحديث.
Keep it in every update: `auto.js` must load before `app.js` with `data-app="su3rati" data-key="sahni-v1"`, and stay in the `sw.js` list. Settings show its state in `<div data-autobk></div>`. The same code is used by su3rati, tamreeni and mushaf-alhifz.
