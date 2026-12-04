// Framework Kitchen data. Two parts: the shared ingredient list, and the frameworks.
// Ingredient line:  id|Name|category|alternative names (comma separated, Arabic welcome)|S (optional: pantry staple, always counted as owned)
// Framework slot:   [slot name, category of ingredients that fit, "option,option,..."]
// Option:           id  |  id|prep (shows "Prep name")  |  id|+text (shows "Name text")  |  id|=Full label  |  id+id (shows "A & b")
window.KITCHEN = {
categories: [["pro","Protein"],["veg","Vegetables"],["grain","Grains & bread"],["dairy","Dairy"],["fruit","Fruit"],["sauce","Sauces & oils"],["herb","Herbs & spices"],["other","Other"]],
ingredients: [
"chicken|Chicken|pro|دجاج,فراخ,chicken breast,chicken thigh,وراك فراخ,صدور فراخ,صدور دجاج,افخاذ دجاج,اوراك دجاج,chicken legs,drumsticks","beef|Beef|pro|لحم,لحمة,لحم بقري,ground beef,minced beef,لحم مفروم,مفروم,steak,ستيك,meat","egg|Egg|pro|eggs,بيض,بيضة,boiled egg,fried egg","shrimp|Shrimp|pro|جمبري,prawns,قريدس,جمبري كبير","fish|Fish|pro|سمك,white fish,fillet,فيليه,tilapia,بلطي,sea bass,قاروص,cod,دنيس","salmon|Salmon|pro|سلمون,سالمون","tuna|Tuna|pro|تونة,tuna can,علبة تونة","sausage|Sausage|pro|سجق,sausages,سوسيس,نقانق,hot dog","tofu|Tofu|pro|توفو,bean curd","chickpeas|Chickpeas|pro|حمص,garbanzo,حمص الشام","lentils|Lentils|pro|عدس,عدس اصفر,عدس احمر,عدس بجبة,red lentils,yellow lentils","black-beans|Black beans|pro|فاصوليا سوداء,black bean,pinto beans,pinto","falafel|Falafel|pro|فلافل,طعمية",
"cucumber|Cucumber|veg|خيار,salad cucumber","carrot|Carrot|veg|carrots,جزر","cabbage|Cabbage|veg|كرنب,ملفوف,red cabbage,white cabbage","tomato|Tomato|veg|tomatoes,طماطم,cherry tomato,طماطم كرزية","spinach|Spinach|veg|سبانخ","broccoli|Broccoli|veg|بروكلي,بروكلى","bell-pepper|Bell pepper|veg|capsicum,peppers,فلفل رومي,فلفل ألوان,sweet pepper,فلفل حلو,red pepper,green pepper,فلفل اخضر,فلفل احمر,فلفل اصفر","green-beans|Green beans|veg|فاصوليا خضراء,string beans,فاصوليا","mushroom|Mushrooms|veg|mushroom,مشروم,عيش الغراب,عيش غراب,فطر","potato|Potato|veg|potatoes,بطاطس","sweet-potato|Sweet potato|veg|بطاطا,yam,بطاطا حلوة","zucchini|Zucchini|veg|courgette,كوسة,squash,كوسه","cauliflower|Cauliflower|veg|قرنبيط,قنبيط","pumpkin|Pumpkin|veg|قرع,قرع عسلي,butternut,butternut squash","onion|Onion|veg|onions,بصل,red onion,white onion,yellow onion,بصل احمر,بصل ابيض","garlic|Garlic|veg|ثوم,garlic cloves,فص ثوم,فصوص ثوم","ginger|Ginger|veg|زنجبيل,جنزبيل","scallion|Scallion|veg|spring onion,green onion,بصل أخضر","chili|Chili|veg|chilli,hot pepper,شطة,فلفل حار,chili pepper,jalapeno,هلابينو,فلفل حريف,شطه","leek|Leek|veg|كرات,كراث","corn|Corn|veg|sweetcorn,ذرة,درة,corn kernels","peas|Peas|veg|بسلة,بازلاء,بسلا,green peas","kimchi|Kimchi|veg|كيمتشي,كيمشي","lettuce|Lettuce|veg|romaine,خس,iceberg,cos,خس روماني,خس ايسبرج,salad leaves,mixed leaves","arugula|Arugula|veg|rocket,جرجير","radish|Radish|veg|فجل",
"rice|Rice|grain|أرز,رز,white rice,brown rice,jasmine rice,basmati,رز ابيض,ارز ابيض,رز بسمتي","quinoa|Quinoa|grain|كينوا,كينوه","couscous|Couscous|grain|كسكسي,كسكس","freekeh|Freekeh|grain|فريكة,فريك","farro|Farro|grain|faro,spelt,فارو","noodles|Noodles|grain|نودلز,ramen,رامن,indomie,اندومي,egg noodles,lo mein,chow mein","vermicelli|Rice vermicelli|grain|شعيرية,شعرية,rice noodles","pasta|Pasta|grain|spaghetti,penne,fusilli,rigatoni,مكرونة,معكرونة,macaroni,fettuccine,اسباجتي,بيني,مكرونه","orzo|Orzo|grain|لسان عصفور,risoni","tortilla|Tortilla|grain|wrap,تورتيلا,wraps,خبز تورتيلا,taco shells","pita|Pita|grain|عيش بلدي,عيش شامي,pitta,خبز عربي,عيش عربي,pita bread","flatbread|Flatbread|grain|naan,lavash,نان,roti,chapati","bread|Bread|grain|toast,عيش,خبز,عيش فينو,فينو,baguette,sandwich bread,bun,roll",
"yogurt|Yogurt|dairy|yoghurt,زبادي,greek yogurt,plain yogurt,زبادى,روب","butter|Butter|dairy|زبدة,زبده","cream|Cream|dairy|heavy cream,كريمة,whipping cream,cooking cream,كريمة طبخ,قشطة","sour-cream|Sour cream|dairy|crema,كريمة حامضة","parmesan|Parmesan|dairy|بارميزان,parmigiano","feta|Feta|dairy|جبنة فيتا,white cheese,جبنة بيضاء","cheese|Cheese|dairy|جبنة,جبن,cheddar,شيدر,mozzarella,موتزاريلا,جبنة رومي,جبنة شيدر","halloumi|Halloumi|dairy|حلوم,حلومي",
"lemon|Lemon|fruit|ليمون,lemon juice,عصير ليمون,ليمونة","lime|Lime|fruit|لايم,ليمون اخضر",
"tahini|Tahini|sauce|طحينة,tahina,طحينية,طحينه","soy-sauce|Soy sauce|sauce|soy,صلصة الصويا,صوص الصويا,soya sauce,صويا","oyster-sauce|Oyster sauce|sauce|oyster,صلصة المحار,صوص المحار","sweet-chili|Sweet chili sauce|sauce|sweet chili,thai sweet chili,صوص سويت شيلي","fish-sauce|Fish sauce|sauce|صلصة السمك,صوص السمك,nam pla","sesame-oil|Sesame oil|sauce|زيت السمسم,زيت سمسم,toasted sesame oil","chili-oil|Chili oil|sauce|chili crisp,زيت الشطة,زيت شطة,chilli oil","peanut-butter|Peanut butter|sauce|peanut,زبدة الفول السوداني,زبدة فول سوداني,peanuts,فول سوداني","honey|Honey|sauce|عسل,عسل نحل","mustard|Mustard|sauce|مسطردة,خردل,dijon,دجون","balsamic|Balsamic vinegar|sauce|balsamic,خل بلسميك,خل,vinegar","pesto|Pesto|sauce|بيستو,بستو","tomato-sauce|Tomato sauce|sauce|crushed tomato,passata,صلصة طماطم,طماطم مهروسة,tomato puree,معجون طماطم,صلصه,crushed tomatoes,canned tomatoes,طماطم معلبة,pasta sauce,marinara","salsa|Salsa|sauce|صلصة,سالسا","hot-sauce|Hot sauce|sauce|صوص حار,tabasco,sriracha,سريراتشا,صلصة حارة","curry-paste|Curry paste|sauce|معجون كاري,كاري,معجون الكاري,red curry,green curry","stock|Stock|sauce|broth,مرقة,chicken stock,vegetable stock,مرقة دجاج,شوربة","bouillon|Bouillon cube|sauce|stock cube,مكعب مرقة,مكعبات مرقة,maggi,ماجي,knorr,كنور","coconut-milk|Coconut milk|sauce|حليب جوز الهند,لبن جوز الهند,coconut cream,جوز الهند","olive-oil|Olive oil|sauce|زيت زيتون|S",
"fresh-herbs|Fresh herbs|herb|parsley,cilantro,coriander leaves,بقدونس,كزبرة,herbs,basil,ريحان,dill,شبت,mint,نعناع,اعشاب,كسبرة,كزبرة خضراء","cumin|Cumin|herb|كمون,ground cumin,كمون مطحون","coriander|Ground coriander|herb|كزبرة جافة,كزبرة ناشفة,كسبرة ناشفة,coriander powder","paprika|Paprika|herb|بابريكا,smoked paprika,بابريكا حلوة","oregano|Oregano|herb|أوريجانو,اوريغانو","zaatar|Za'atar|herb|زعتر,zatar,thyme","chili-flakes|Chili flakes|herb|شطة مجروشة,red pepper flakes,crushed red pepper,فلفل حار مجروش","white-pepper|White pepper|herb|فلفل أبيض","black-pepper|Black pepper|herb|pepper,فلفل أسود,فلفل اسود|S","salt|Salt|herb|ملح,sea salt|S",
"dark-soy|Dark soy sauce|sauce|صويا غامقة,صلصة الصويا الداكنة",
"mayonnaise|Mayonnaise|sauce|مايونيز,mayo",
"muhammara|Muhammara|sauce|محمرة,red pepper spread",
"hummus|Hummus|sauce|humus,حمص بالطحينة,chickpea dip",
"harissa|Harissa paste|sauce|هريسة,harissa",
"shallot|Shallot|veg|شالوت,shallots",
"bean-sprouts|Bean sprouts|veg|sprouts,نبت الفاصوليا,براعم الفاصوليا",
"avocado|Avocado|fruit|افوكادو,أفوكادو,avocados",
"cornstarch|Cornstarch|other|corn starch,potato starch,نشا,نشا الذرة",
"garam-masala|Garam masala|herb|جارام ماسالا,جرام مسالا",
"fenugreek|Fenugreek leaves|herb|kasoori methi,kasuri methi,كسوري ميثي,حلبة",
"nuts|Nuts|other|مكسرات,almonds,لوز,cashews,كاجو,walnuts,عين جمل,pistachio,فستق,hazelnut,بندق,pine nuts,صنوبر","seeds|Seeds|other|بذور,sesame,سمسم,sunflower seeds,بذور دوار الشمس,chia,شيا,flax,بذور الكتان"
],
frameworks: [
{ id: "grain-bowl", tags: "lunch,high-protein", name: "Grain bowl", blurb: "A base, a protein, something fresh and something saucy.", slots: [
 ["Base","grain","rice,quinoa,couscous,freekeh,farro"], ["Protein","pro","chicken|grilled,chickpeas,egg|soft-boiled,tofu|seared,beef|ground"],
 ["Vegetable","veg","cucumber,carrot|roasted,cabbage|+slaw,tomato,spinach"], ["Sauce","sauce","tahini+lemon,yogurt+garlic,soy-sauce+ginger,peanut-butter,chili-oil"] ] },
{ id: "stir-fry", tags: "quick,asian,dinner", name: "Stir-fry", blurb: "High heat, quick cooking, one pan, one sauce.", slots: [
 ["Protein","pro","chicken|+thigh,beef|+strips,shrimp,tofu,egg"], ["Vegetables","veg","broccoli,bell-pepper,green-beans,mushroom,cabbage"],
 ["Aromatics","veg","garlic,ginger,scallion,chili,onion"], ["Sauce","sauce","soy-sauce+honey,oyster-sauce,black-pepper+soy-sauce|=Black pepper sauce,sweet-chili,peanut-butter"],
 ["Serve with","grain","rice,noodles,vermicelli"] ] },
{ id: "fried-rice", tags: "quick,asian,budget", name: "Fried rice", blurb: "The best use for yesterday's cold rice.", slots: [
 ["Rice","grain","rice|cold white,rice|cold brown,rice|cold jasmine"], ["Protein","pro","egg,chicken,shrimp,sausage,tofu"],
 ["Vegetables","veg","peas+carrot,corn,spinach,scallion,kimchi"], ["Seasoning","sauce","soy-sauce,sesame-oil,fish-sauce,white-pepper,chili-oil|=Chili crisp"] ] },
{ id: "pasta", tags: "quick,budget,dinner", name: "Pasta in a pan", blurb: "Cook the pasta, then finish it in the sauce with a splash of pasta water.", slots: [
 ["Pasta","grain","pasta|=Spaghetti,pasta|=Penne,pasta|=Fusilli,pasta|=Rigatoni,orzo"], ["Sauce base","sauce","tomato-sauce,garlic+olive-oil,cream,pesto,butter+lemon"],
 ["Add-in","pro","chicken,mushroom,spinach,tuna,bell-pepper|roasted"], ["Finish","herb","parmesan,black-pepper,chili-flakes,fresh-herbs,lemon|=Lemon zest"] ] },
{ id: "sheet-pan", tags: "dinner,high-protein", name: "Sheet-pan dinner", blurb: "Everything roasts together on one tray.", slots: [
 ["Protein","pro","chicken|+thighs,sausage,salmon,halloumi,chickpeas"], ["Vegetables","veg","potato,zucchini,cauliflower,sweet-potato,onion|+wedges"],
 ["Seasoning","herb","paprika+garlic,cumin+coriander,lemon+oregano,zaatar,chili+honey"], ["Topping","sauce","yogurt|+sauce,fresh-herbs,onion|pickled,feta,lemon|=Squeeze of lemon"] ] },
{ id: "soup", tags: "budget,lunch", name: "Blender soup", blurb: "Soften vegetables in stock, blend until smooth, then season.", slots: [
 ["Main vegetable","veg","pumpkin,carrot,tomato,lentils,broccoli"], ["Flavor base","veg","onion+garlic,leek,curry-paste,cumin,ginger"],
 ["Liquid","sauce","stock|chicken,stock|vegetable,bouillon|=Water & a bouillon cube,coconut-milk"], ["Topping","other","bread|=Croutons,yogurt|+swirl,seeds|toasted,olive-oil,chili-oil"] ] },
{ id: "tacos-wraps", tags: "quick,dinner", name: "Tacos and wraps", blurb: "Warm tortilla, hot filling, cold crunch, bright sauce.", slots: [
 ["Wrapper","grain","tortilla|corn,tortilla|flour,pita,lettuce|+leaf,flatbread"], ["Filling","pro","chicken|spiced,beef|ground,falafel,black-beans,fish|fried"],
 ["Crunch","veg","cabbage|shredded,onion|pickled,cucumber,lettuce,radish"], ["Sauce","sauce","garlic+yogurt,lime+sour-cream,salsa,tahini,hot-sauce"] ] },
{ id: "big-salad", tags: "lunch,high-protein", name: "Big salad", blurb: "Enough substance to be dinner: greens, crunch, protein, dressing.", slots: [
 ["Greens","veg","lettuce|romaine,arugula,spinach,lettuce|=Mixed leaves,cabbage|shredded"], ["Protein","pro","egg|boiled,chicken|grilled,tuna,chickpeas,cheese|+cubes"],
 ["Crunch","other","bread|toasted,nuts,seeds,cucumber,onion|crispy"], ["Dressing","sauce","lemon+olive-oil,honey+mustard,yogurt+fresh-herbs,balsamic,tahini"] ] },
{ id: "lo-mein", tags: "asian,dinner,high-protein", name: "Lo mein", blurb: "Springy noodles tossed in a glossy savory sauce with a protein and crunchy vegetables.", slots: [
 ["Noodles","grain","noodles|=Fresh lo mein noodles,noodles|=Dried egg noodles,noodles|=Ramen noodles"], ["Protein","pro","beef|+strips,shrimp,chicken|sliced,tofu|seared"],
 ["Vegetables","veg","carrot,bell-pepper,cabbage,mushroom,bean-sprouts"], ["Aromatics","veg","garlic,shallot,chili,ginger,onion"],
 ["Sauce","sauce","oyster-sauce+soy-sauce+dark-soy|=Oyster and soy mix,soy-sauce+dark-soy|=Light and dark soy,bouillon+oyster-sauce|=Bouillon and oyster,hot-sauce+soy-sauce|=Spicy soy"],
 ["Finish","veg","scallion,chili-oil|=Chili crisp,sesame-oil,white-pepper,seeds|toasted"] ] },
{ id: "burrito-bowl", tags: "mexican,dinner,high-protein", name: "Burrito or bowl", blurb: "Build it in a tortilla or a bowl: protein, beans, salsa and something creamy.", slots: [
 ["Base","grain","tortilla|=Large flour tortilla,rice|=Mexican-style rice,rice|=Plain rice,lettuce|=Lettuce bowl"], ["Protein","pro","chicken|=Marinated chicken,beef|=Seared steak,beef|ground,tofu|=Spiced tofu"],
 ["Beans","pro","black-beans,black-beans|=Pinto beans,black-beans|=Refried beans"], ["Salsa","sauce","corn+shallot+lime|=Corn salsa,salsa,tomato+onion+fresh-herbs|=Pico de gallo,hot-sauce"],
 ["Creamy","dairy","avocado+sour-cream|=Avocado crema,sour-cream+lime|=Lime crema,yogurt+garlic|=Garlic yogurt"], ["Crunch","veg","lettuce,cheese|=Grated cheese,cabbage|shredded,radish,tomato"] ] },
{ id: "meat-wrap", tags: "quick,lunch,middle-eastern,high-protein", name: "Spiced meat wrap", blurb: "A flatbread, a well-seasoned meat, a cool sauce and something sharp and crunchy.", slots: [
 ["Wrapper","grain","flatbread|=Lavash,pita,tortilla|flour,flatbread|=Naan"], ["Meat","pro","beef|=Harissa ground beef,chicken|=Shawarma-spiced chicken,falafel"],
 ["Sauce","sauce","yogurt+fresh-herbs|=Yogurt and dill,yogurt+mayonnaise|=White sauce,muhammara,hummus,tahini"], ["Crunch","veg","cabbage|pickled,cucumber+tomato|=Cucumber-tomato salad,onion|pickled,potato|=Fries,lettuce"] ] },
{ id: "velvet-stir-fry", tags: "asian,dinner,high-protein", name: "Velveted wok stir-fry", blurb: "Marinate the meat in starch for silky, tender results, then stir-fry fast over high heat.", slots: [
 ["Protein","pro","beef|=Flank steak,chicken|+breast,shrimp"], ["Marinade","other","cornstarch+soy-sauce|=Cornstarch and soy,cornstarch+salt|=Starch and salt,cornstarch+soy-sauce+sesame-oil|=Starch with soy and sesame oil"],
 ["Aromatics","veg","garlic,ginger,scallion,shallot,chili"], ["Vegetables","veg","bell-pepper,onion,broccoli,mushroom,green-beans"],
 ["Sauce","sauce","black-pepper+soy-sauce|=Black pepper sauce,soy-sauce+dark-soy|=Light and dark soy,oyster-sauce,chili-oil|=Chili crisp"], ["Serve with","grain","rice,noodles"] ] },
{ id: "tomato-curry", tags: "indian,dinner,high-protein", name: "Creamy tomato curry", blurb: "Spiced tomato-and-cashew gravy, finished with butter and cream.", slots: [
 ["Protein","pro","chicken|=Marinated chicken thighs,chickpeas,egg|boiled,lentils"], ["Marinade","dairy","yogurt+garam-masala+garlic|=Yogurt and spice marinade,yogurt+lemon|=Yogurt and lemon"],
 ["Gravy base","veg","tomato+onion+garlic|=Tomato with onion and garlic,tomato+nuts+onion|=Tomato and cashew"], ["Richness","dairy","butter+cream|=Butter and cream,cream,coconut-milk,yogurt"],
 ["Spice","herb","garam-masala,cumin,paprika,chili-flakes,fenugreek"], ["Serve with","grain","rice|=Basmati rice,flatbread|=Naan,flatbread|=Roti"] ] }
],
recipes: [
{ id: "s-lentil-soup", title: "Red lentil soup", servings: 4, tags: ["budget","egyptian","vegetarian"],
  ingredients: `1 cup red lentils
1 onion, chopped
2 cloves garlic, minced
1 carrot, diced
1 tsp cumin
4 cups stock or water
2 tbsp olive oil
1 lemon, for serving`,
  steps: `Soften the onion, garlic and carrot in the oil for 5 minutes.
Stir in the cumin and lentils for 1 minute.
Add the stock, bring to a boil, then simmer for 20 minutes until the lentils fall apart.
Blend until smooth, season with salt and pepper, and serve with a squeeze of lemon.`,
  notes: "Thin it with a splash of water if it thickens as it sits." },
{ id: "s-egg-fried-rice", title: "Egg fried rice", servings: 2, tags: ["quick","asian","budget","vegetarian"],
  ingredients: `2 cups cold cooked rice
2 eggs
2 scallions, sliced
1/2 cup peas and carrots
2 tbsp soy sauce
1 tbsp oil
1 tsp sesame oil`,
  steps: `Heat the oil in a wide pan over high heat and scramble the eggs until just set, then push them aside.
Add the peas and carrots and cook for 2 minutes.
Add the rice, breaking up clumps, and fry for 3 minutes.
Stir in the soy sauce, sesame oil and scallions and serve hot.`,
  notes: "Day-old rice works best. Fresh rice turns mushy." },
{ id: "s-tomato-pasta", title: "Garlic tomato pasta", servings: 2, tags: ["quick","budget","vegetarian"],
  ingredients: `200 g pasta
2 tbsp olive oil
3 cloves garlic, sliced
1 can crushed tomatoes (400 g)
1/2 tsp chili flakes
Salt and pepper
Parmesan, to serve`,
  steps: `Boil the pasta in salted water until just tender, saving a cup of the water.
Warm the oil and garlic gently for 1 minute, then add the chili flakes and tomatoes and simmer for 10 minutes.
Toss the pasta in the sauce with a splash of the pasta water until glossy.
Serve with parmesan.`,
  notes: "" },
{ id: "s-sheet-pan-chicken", title: "Paprika chicken and potatoes", servings: 4, tags: ["high-protein","dinner"],
  ingredients: `6 chicken thighs
4 potatoes, cut into chunks
1 zucchini, sliced
3 tbsp olive oil
2 tsp paprika
4 cloves garlic, smashed
1 lemon, cut in wedges`,
  steps: `Heat the oven to 220 C (425 F).
Toss everything with the oil, paprika, salt and pepper on a large tray, skin side up for the chicken.
Roast for 40 minutes, turning the potatoes once, until the chicken is golden and cooked through.
Squeeze the lemon over before serving.`,
  notes: "Give the tray space. Crowded food steams instead of browning." },
{ id: "s-tahini-chickpea-bowl", title: "Tahini chickpea bowl", servings: 2, tags: ["vegetarian","budget","high-protein"],
  ingredients: `1 can chickpeas (400 g), drained
1 cup cooked rice or quinoa
1 cucumber, diced
2 tomatoes, diced
3 tbsp tahini
1 lemon, juiced
1 clove garlic, grated
Salt`,
  steps: `Whisk the tahini, lemon juice, garlic, salt and a few spoonfuls of cold water until pourable.
Divide the rice between two bowls and top with the chickpeas, cucumber and tomatoes.
Drizzle with the sauce.`,
  notes: "" },
{ id: "s-shakshuka", title: "Shakshuka", servings: 2, tags: ["breakfast","egyptian","quick","vegetarian"],
  ingredients: `4 eggs
1 onion, diced
1 bell pepper, diced
2 cloves garlic, minced
1 can crushed tomatoes (400 g)
1 tsp cumin
1 tsp paprika
Fresh herbs, to finish`,
  steps: `Cook the onion and pepper in a little oil for 6 minutes, then add the garlic and spices for 1 minute.
Add the tomatoes and simmer for 10 minutes until thick, and season.
Make wells in the sauce, crack in the eggs, cover and cook for 5 minutes until the whites are set.
Finish with herbs and serve with bread.`,
  notes: "Cook the eggs a little less if you like them runny." },
{ id: "c-chipotle-bowl", title: "Double steak chipotle bowl", servings: 4, tags: ["high-protein","budget","dinner","mexican"],
  ingredients: `# Crispy steak
900 g chuck roast (about 2 lb), sliced very thin across the grain
Salt, cumin and paprika or chili powder
Lime juice
# Mexican rice
160 g rice
250 g water
12 g halal-certified chicken bouillon
5 g cooking oil
2 cloves garlic, minced
1/2 serrano pepper, minced
1 roma tomato, diced
# Corn salsa
2 ears corn
1/2 shallot, diced
A handful of cilantro, minced
Lime juice and salt
# Beans
1 can black beans (400 g)
5 g cooking oil
1 clove garlic, minced
1/2 serrano pepper, minced
Smoked paprika and salt
# Cilantro avocado crema
1 avocado
150 g low-fat sour cream
A handful of cilantro
Lime juice and adobo seasoning
# To serve
Grated pepper jack cheese
Thinly sliced lettuce`,
  steps: `# Steak
Sear the thin slices in batches on a hot griddle, seasoning with salt, cumin and paprika. Give each batch 3 to 4 minutes until browned.
Finish with a squeeze of lime, then taste and adjust.
# Rice
Warm the oil in a saucepan and bloom the bouillon, garlic and serrano for 30 seconds. Add the tomato for 1 minute.
Toast the rice for 2 minutes until it smells nutty. Pour in the water, boil for 2 minutes, then cover and simmer on low for 25 minutes until absorbed.
# Corn salsa
Char the corn on a griddle or flame, cut off the kernels, and shake them with the shallot, cilantro, lime and salt. Let it sit a few minutes.
# Beans
Bloom the oil, serrano and garlic for 2 minutes. Add the beans, smoked paprika and salt and simmer 2 minutes until thick.
# Crema
Blend the sour cream, avocado, cilantro, adobo and lime until smooth.
# Assemble
Layer beans, rice and steak in a warm bowl, then add the salsa, crema, lettuce and cheese.`,
  notes: `About 1 hour. Chuck roast is the budget cut and turns tender when sliced thin; ribeye, strip or skirt also work. Use halal-certified beef and bouillon. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-harissa-wrap", title: "High-protein harissa beef wrap", servings: 3, tags: ["high-protein","quick","lunch","middle-eastern"],
  ingredients: `# Harissa meat
450 g lean ground beef or lamb (halal-certified)
50 g harissa paste
4 g salt
1/2 tsp cumin seeds
# Wraps
3 lavash breads, or any flatbread
Plain yogurt
Dried dill and black pepper
Pickled cabbage`,
  steps: `Press the meat into a very hot pan and scatter the salt and cumin seeds over it. Let the base brown before breaking it up, then keep cooking until browned and cooked through.
Lower the heat and stir in a few spoonfuls of harissa, using its moisture to lift the browned bits. Taste and adjust with salt, cumin or more harissa.
Spread yogurt over a third of a lavash, sprinkle with dill and pepper, then add pickled cabbage and about a third of the meat in a neat line.
Roll tightly. Cut in half or wrap in foil to carry or store.`,
  notes: `About 10 minutes. Good for making ahead. Use less harissa if you like it mild. Pickled cabbage can be made like quick pickled onions. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-black-pepper-beef", title: "Cantonese black pepper beef", servings: 2, tags: ["asian","chinese","dinner","high-protein"],
  ingredients: `# Marinated beef
225 g flank, skirt or flat-iron steak
10 g Chinese black vinegar
A pinch of salt and sugar
# Black pepper sauce (enough for two stir-fries)
50 g black pepper sauce
10 g chili oil with fermented soybeans, or any chili crisp
10 g soy sauce
5 g black pepper
A pinch each of onion powder, garlic powder and MSG
# Stir-fry
2 cloves garlic, minced
1/4 shallot, finely diced
1/4 onion, thinly sliced
1/2 red bell pepper, thinly sliced
1 tbsp cornstarch mixed with a splash of water
Neutral oil
Cooked rice, to serve`,
  steps: `Slice the steak thinly across the grain and mix with the black vinegar, salt and sugar. Leave it while you do the rest.
Stir all the sauce ingredients together. Leftover sauce keeps in the fridge for another stir-fry.
Heat a little oil in a wok over high heat. Fry the garlic and shallot for 45 seconds, add the onion and pepper until lightly browned, then take them out.
Add more oil, lay in the beef and leave it for 2 minutes to brown, then toss until almost cooked. Return the vegetables.
Stir in about half the sauce, then add the cornstarch mixture a splash at a time, simmering, until glossy. Serve over rice.`,
  notes: `About 45 minutes. A large skillet works if you have no wok; cook in batches so the pan stays hot. Check bottled sauce labels for alcohol. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-butter-chicken", title: "Restaurant-style butter chicken", servings: 3, tags: ["indian","dinner","high-protein"],
  ingredients: `# Marinated chicken
300 g boneless chicken thighs, cubed
30 g plain yogurt
4 g salt
2 g chili powder
2 g ground cumin
2 g garam masala
2 cloves garlic, minced
1/2 inch ginger, minced
1/2 lime, juiced
5 g oil
# Gravy
28 g oil or butter
1/4 onion, diced
400 g tomatoes, chopped
50 g cashews
1 clove garlic
1/2 inch ginger
4 g chili powder
2 g garam masala
1 g turmeric
2 g sugar (optional)
Salt
About 1 cup water
# Finish
28 g butter
45 g heavy cream
2 g crushed fenugreek leaves (kasuri methi)
# To serve
Cooked basmati rice or naan
Cilantro`,
  steps: `Mix the chicken with the marinade ingredients and leave for 15 minutes.
Sear the chicken in a hot pan with a little oil until browned and cooked through. Set aside.
In a fresh pan, soften the onion in the oil or butter for 2 to 3 minutes. Add the tomatoes, cashews, garlic, ginger, spices, a small pinch of salt and the turmeric and simmer for 10 minutes.
Add about a cup of water, blend until completely smooth, and strain back into the pan.
Add the butter, cream and chicken and simmer 6 to 10 minutes until thick.
Crush the fenugreek leaves over the top, adjust the salt, and serve with rice or naan and cilantro.`,
  notes: `About 1 hour. No garam masala? Use curry powder. No fenugreek leaves? Skip them or add extra cilantro. Use halal-certified chicken. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-shawarma-wrap", title: "20-minute chicken shawarma wrap", servings: 5, tags: ["quick","middle-eastern","high-protein","lunch"],
  ingredients: `# Chicken
900 g boneless chicken thighs (about 2 lb)
9 g salt
15 g mayonnaise
2 tsp ground cumin
2 tsp garlic powder
1 tsp turmeric
1 tsp harissa powder
1 tsp smoked paprika
# White sauce
60 g yogurt
40 g mayonnaise
Za'atar and black pepper
Lemon juice
# Fattoush-style salad
1 cucumber, diced
8 cherry tomatoes, halved
1/2 red onion, thinly sliced
Sumac, za'atar, olive oil, lemon juice and salt
# Wraps
5 pita breads
Frozen fries, baked or air-fried
Muhammara or hummus`,
  steps: `# Chicken
Coat the chicken in the mayonnaise and spices and massage until every piece is covered.
Press the thighs flat on a very hot griddle or pan and sear until browned, then flip. Cook until they reach 83 C (180 F) inside.
# Fries and salad
Cook the fries in an air fryer or a 230 C (450 F) oven. Toss the salad ingredients with the spices, oil, lemon and salt.
# White sauce
Whisk the yogurt, mayonnaise, za'atar, pepper and lemon juice, thinning with a little water if you like.
# Assemble
Warm the pitas, spread muhammara or hummus, then layer fries, sliced chicken, salad and a drizzle of white sauce. Wrap in foil to hold it together.`,
  notes: `About 20 minutes. The mayonnaise helps the spices cling and cooks away, so you need no extra oil. Check that the fries are not fried in beef fat. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-pollo-asado-burrito", title: "Pollo asado burrito", servings: 4, tags: ["mexican","high-protein","dinner"],
  ingredients: `# Marinated chicken
900 g chicken breasts (about 2 lb), halved to thin them
1 spoonful achiote paste
1 habanero or jalapeño
2 cloves garlic
1/4 red onion
1/2 orange, juiced
1/2 lime, juiced
Salt and oil
# Avocado crema
1 avocado
130 g sour cream
1 clove garlic
1/2 lime, juiced
A pinch of cayenne and salt
# Beans
1 can pinto or black beans (400 g)
1 bay leaf
A pinch of cumin and salt
# Burritos
4 large lard-free flour tortillas (12 inch)
Grated monterey jack cheese
Shredded romaine
Salsa or hot sauce`,
  steps: `# Marinade
Blend the garlic, onion, orange and lime juice, chile and achiote. Set a quarter of it aside.
Slice or pound the chicken thin, salt it, coat it with the rest of the marinade, and leave it for 30 minutes up to overnight.
# Crema and beans
Blend the crema ingredients until smooth. Simmer the beans with the bay leaf, cumin and salt for 10 minutes.
# Chicken
Sear the chicken in a thin film of oil on a very hot pan until charred and cooked through. Chop it and toss with some of the reserved marinade.
# Assemble
Warm a tortilla and layer crema, beans, cheese, about 200 g chicken, more crema, salsa and lettuce. Roll it up.`,
  notes: `About 1 hour. Makes 4 burritos with filling left for 2 or 3 more. No rice keeps it higher in protein. No achiote paste? Use chipotles in adobo. Use halal-certified chicken and lard-free tortillas. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-chicken-ginger-stir-fry", title: "Chicken and ginger stir-fry", servings: 1, tags: ["quick","asian","chinese","high-protein"],
  ingredients: `# Marinated chicken
1 chicken breast, cubed
10 g rice vinegar mixed with 1 tsp water
7 g potato starch (or cornstarch)
5 g salt
# Sauce
15 g water
10 g light soy sauce
5 g dark soy sauce
5 g sugar
# Stir-fry
60 g fresh ginger, thinly sliced
2 scallions, whites and greens separated
1 tbsp neutral oil
Cooked rice, to serve`,
  steps: `Massage the chicken with the salt, starch and rice vinegar mixture and set aside.
Stir the sauce until the sugar dissolves. Slice the ginger and scallions, keeping the whites and greens apart.
Heat the oil in a wok over very high heat. Fry the ginger and scallion whites for about 60 seconds until fragrant.
Add the chicken and stir-fry 3 to 4 minutes until cooked through.
Pour the sauce around the edge. The starch on the chicken thickens it; add a little cornstarch slurry if it stays loose.
Toss in the scallion greens for 30 to 60 seconds and serve over rice.`,
  notes: `About 30 minutes. Halal note: the original used Shaoxing wine, which is rice wine; this version uses rice vinegar instead. Adapted from a Cook Well recipe by Ethan Chlebowski, who took it from Fuchsia Dunlop's Land of Fish and Rice.` },
{ id: "c-spicy-beef-lo-mein", title: "Spicy beef lo mein", servings: 2, tags: ["asian","chinese","dinner","high-protein"],
  ingredients: `# Noodles
200 g fresh or par-cooked lo mein noodles
Neutral oil, for stir-frying
# Marinated beef
200 g sirloin steak, thinly sliced against the grain
10 g light soy sauce
3 g sugar
2 g baking soda
10 g cornstarch
10 g chili crisp
# Sauce
50 g oyster sauce
10 g light soy sauce
10 g dark soy sauce
5 g halal-certified beef bouillon paste
# Aromatics and vegetables
1 shallot, diced
Thai chilies, sliced, to taste
1/2 bell pepper, thinly sliced
1 carrot, julienned
1 handful mushrooms, sliced
Scallions, chopped, to finish`,
  steps: `Boil the noodles to the low end of the package time so they are slightly underdone. Drain.
Mix the beef with the soy sauce, sugar, baking soda, cornstarch and chili crisp until sticky.
Stir the sauce ingredients together.
Sear the beef in a single layer in a hot oiled wok, in batches, and set aside.
Add a little oil and bloom the shallot and chilies for about a minute. Add the carrot, pepper and mushrooms and cook until softened.
Add the noodles and sauce and toss until glossy. Return the beef and finish with the scallions.`,
  notes: `About 50 minutes. Cook in batches so everything fries instead of steaming. If you use dried noodles, cook them only to al dente. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-shrimp-lo-mein", title: "Classic shrimp lo mein", servings: 2, tags: ["quick","asian","chinese","dinner"],
  ingredients: `# Noodles
200 g fresh or par-cooked lo mein noodles
Neutral oil, for stir-frying
# Shrimp
200 g shrimp
2 g salt
5 g sesame oil
# Sauce
50 g oyster sauce
20 g light soy sauce
5 g dark soy sauce
10 g sugar
2 g halal-certified chicken bouillon
A splash of water
White pepper, to taste
# Vegetables
3 cloves garlic, minced
1 carrot, julienned
1/8 cabbage, chopped
1/4 red onion, thinly sliced
1 handful bean sprouts
Scallions, chopped`,
  steps: `Boil the noodles to the low end of the package time, drain and set aside. Toss the shrimp with the salt and sesame oil.
Mix the sauce ingredients, thin with a splash of water, add white pepper, then taste.
Stir-fry the shrimp in a hot oiled wok just until cooked, with color but not tight curls. Set aside.
Fry the carrot, onion and cabbage until slightly soft, then add the garlic until fragrant.
Add the noodles and sauce and toss until glossy. Return the shrimp, then finish with the bean sprouts and scallions to keep them crisp.`,
  notes: `About 45 minutes. Shrimp cook quickly; thinly sliced chicken breast also works. Adapted from a Cook Well recipe by Ethan Chlebowski.` }
]
};
