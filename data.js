// Framework Kitchen data. Two parts: the shared ingredient list, and the frameworks.
// Ingredient line:  id|Name|category|alternative names (comma separated, Arabic welcome)|S (optional: pantry staple, always counted as owned)
// Framework slot:   [slot name, category of ingredients that fit, "option,option,..."]
// Option:           id  |  id|prep (shows "Prep name")  |  id|+text (shows "Name text")  |  id|=Full label  |  id+id (shows "A & b")
window.KITCHEN = {
categories: [["pro","Protein"],["veg","Vegetables"],["grain","Grains & bread"],["dairy","Dairy"],["fruit","Fruit"],["sauce","Sauces & oils"],["herb","Herbs & spices"],["other","Other"]],
ingredients: [
"chicken|Chicken|pro|دجاج,فراخ,chicken breast,chicken thigh,وراك فراخ,صدور فراخ,صدور دجاج,افخاذ دجاج,اوراك دجاج,chicken legs,drumsticks","beef|Beef|pro|لحم,لحمة,لحم بقري,ground beef,minced beef,لحم مفروم,مفروم,steak,ستيك,meat","egg|Egg|pro|eggs,بيض,بيضة,boiled egg,fried egg","shrimp|Shrimp|pro|جمبري,prawns,قريدس,جمبري كبير","fish|Fish|pro|سمك,white fish,fillet,فيليه,tilapia,بلطي,sea bass,قاروص,cod,دنيس","salmon|Salmon|pro|سلمون,سالمون","tuna|Tuna|pro|تونة,tuna can,علبة تونة","sausage|Sausage|pro|سجق,sausages,سوسيس,نقانق,hot dog","tofu|Tofu|pro|توفو,bean curd","chickpeas|Chickpeas|pro|حمص,garbanzo,حمص الشام","lentils|Lentils|pro|عدس,عدس اصفر,عدس احمر,عدس بجبة,red lentils,yellow lentils","black-beans|Black beans|pro|فاصوليا سوداء,black bean","falafel|Falafel|pro|فلافل,طعمية",
"cucumber|Cucumber|veg|خيار,salad cucumber","carrot|Carrot|veg|carrots,جزر","cabbage|Cabbage|veg|كرنب,ملفوف,red cabbage,white cabbage","tomato|Tomato|veg|tomatoes,طماطم,cherry tomato,طماطم كرزية","spinach|Spinach|veg|سبانخ","broccoli|Broccoli|veg|بروكلي,بروكلى","bell-pepper|Bell pepper|veg|capsicum,peppers,فلفل رومي,فلفل ألوان,sweet pepper,فلفل حلو,red pepper,green pepper,فلفل اخضر,فلفل احمر,فلفل اصفر","green-beans|Green beans|veg|فاصوليا خضراء,string beans,فاصوليا","mushroom|Mushrooms|veg|mushroom,مشروم,عيش الغراب,عيش غراب,فطر","potato|Potato|veg|potatoes,بطاطس","sweet-potato|Sweet potato|veg|بطاطا,yam,بطاطا حلوة","zucchini|Zucchini|veg|courgette,كوسة,squash,كوسه","cauliflower|Cauliflower|veg|قرنبيط,قنبيط","pumpkin|Pumpkin|veg|قرع,قرع عسلي,butternut,butternut squash","onion|Onion|veg|onions,بصل,red onion,white onion,yellow onion,بصل احمر,بصل ابيض","garlic|Garlic|veg|ثوم,garlic cloves,فص ثوم,فصوص ثوم","ginger|Ginger|veg|زنجبيل,جنزبيل","scallion|Scallion|veg|spring onion,green onion,بصل أخضر","chili|Chili|veg|chilli,hot pepper,شطة,فلفل حار,chili pepper,jalapeno,هلابينو,فلفل حريف,شطه","leek|Leek|veg|كرات,كراث","corn|Corn|veg|sweetcorn,ذرة,درة,corn kernels","peas|Peas|veg|بسلة,بازلاء,بسلا,green peas","kimchi|Kimchi|veg|كيمتشي,كيمشي","lettuce|Lettuce|veg|romaine,خس,iceberg,cos,خس روماني,خس ايسبرج,salad leaves,mixed leaves","arugula|Arugula|veg|rocket,جرجير","radish|Radish|veg|فجل",
"rice|Rice|grain|أرز,رز,white rice,brown rice,jasmine rice,basmati,رز ابيض,ارز ابيض,رز بسمتي","quinoa|Quinoa|grain|كينوا,كينوه","couscous|Couscous|grain|كسكسي,كسكس","freekeh|Freekeh|grain|فريكة,فريك","farro|Farro|grain|faro,spelt,فارو","noodles|Noodles|grain|نودلز,ramen,رامن,indomie,اندومي,egg noodles","vermicelli|Rice vermicelli|grain|شعيرية,شعرية,rice noodles","pasta|Pasta|grain|spaghetti,penne,fusilli,rigatoni,مكرونة,معكرونة,macaroni,fettuccine,اسباجتي,بيني,مكرونه","orzo|Orzo|grain|لسان عصفور,risoni","tortilla|Tortilla|grain|wrap,تورتيلا,wraps,خبز تورتيلا,taco shells","pita|Pita|grain|عيش بلدي,عيش شامي,pitta,خبز عربي,عيش عربي,pita bread","flatbread|Flatbread|grain|naan,lavash,نان,roti,chapati","bread|Bread|grain|toast,عيش,خبز,عيش فينو,فينو,baguette,sandwich bread,bun,roll",
"yogurt|Yogurt|dairy|yoghurt,زبادي,greek yogurt,plain yogurt,زبادى,روب","butter|Butter|dairy|زبدة,زبده","cream|Cream|dairy|heavy cream,كريمة,whipping cream,cooking cream,كريمة طبخ,قشطة","sour-cream|Sour cream|dairy|crema,كريمة حامضة","parmesan|Parmesan|dairy|بارميزان,parmigiano","feta|Feta|dairy|جبنة فيتا,white cheese,جبنة بيضاء","cheese|Cheese|dairy|جبنة,جبن,cheddar,شيدر,mozzarella,موتزاريلا,جبنة رومي,جبنة شيدر","halloumi|Halloumi|dairy|حلوم,حلومي",
"lemon|Lemon|fruit|ليمون,lemon juice,عصير ليمون,ليمونة","lime|Lime|fruit|لايم,ليمون اخضر",
"tahini|Tahini|sauce|طحينة,tahina,طحينية,طحينه","soy-sauce|Soy sauce|sauce|soy,صلصة الصويا,صوص الصويا,soya sauce,صويا","oyster-sauce|Oyster sauce|sauce|oyster,صلصة المحار,صوص المحار","sweet-chili|Sweet chili sauce|sauce|sweet chili,thai sweet chili,صوص سويت شيلي","fish-sauce|Fish sauce|sauce|صلصة السمك,صوص السمك,nam pla","sesame-oil|Sesame oil|sauce|زيت السمسم,زيت سمسم,toasted sesame oil","chili-oil|Chili oil|sauce|chili crisp,زيت الشطة,زيت شطة,chilli oil","peanut-butter|Peanut butter|sauce|peanut,زبدة الفول السوداني,زبدة فول سوداني,peanuts,فول سوداني","honey|Honey|sauce|عسل,عسل نحل","mustard|Mustard|sauce|مسطردة,خردل,dijon,دجون","balsamic|Balsamic vinegar|sauce|balsamic,خل بلسميك,خل,vinegar","pesto|Pesto|sauce|بيستو,بستو","tomato-sauce|Tomato sauce|sauce|crushed tomato,passata,صلصة طماطم,طماطم مهروسة,tomato puree,معجون طماطم,صلصه,crushed tomatoes,canned tomatoes,طماطم معلبة,pasta sauce,marinara","salsa|Salsa|sauce|صلصة,سالسا","hot-sauce|Hot sauce|sauce|صوص حار,tabasco,sriracha,سريراتشا,صلصة حارة","curry-paste|Curry paste|sauce|معجون كاري,كاري,معجون الكاري,red curry,green curry","stock|Stock|sauce|broth,مرقة,chicken stock,vegetable stock,مرقة دجاج,شوربة","bouillon|Bouillon cube|sauce|stock cube,مكعب مرقة,مكعبات مرقة,maggi,ماجي,knorr,كنور","coconut-milk|Coconut milk|sauce|حليب جوز الهند,لبن جوز الهند,coconut cream,جوز الهند","olive-oil|Olive oil|sauce|زيت زيتون|S",
"fresh-herbs|Fresh herbs|herb|parsley,cilantro,coriander leaves,بقدونس,كزبرة,herbs,basil,ريحان,dill,شبت,mint,نعناع,اعشاب,كسبرة,كزبرة خضراء","cumin|Cumin|herb|كمون,ground cumin,كمون مطحون","coriander|Ground coriander|herb|كزبرة جافة,كزبرة ناشفة,كسبرة ناشفة,coriander powder","paprika|Paprika|herb|بابريكا,smoked paprika,بابريكا حلوة","oregano|Oregano|herb|أوريجانو,اوريغانو","zaatar|Za'atar|herb|زعتر,zatar,thyme","chili-flakes|Chili flakes|herb|شطة مجروشة,red pepper flakes,crushed red pepper,فلفل حار مجروش","white-pepper|White pepper|herb|فلفل أبيض","black-pepper|Black pepper|herb|pepper,فلفل أسود,فلفل اسود|S","salt|Salt|herb|ملح,sea salt|S",
"nuts|Nuts|other|مكسرات,almonds,لوز,cashews,كاجو,walnuts,عين جمل,pistachio,فستق,hazelnut,بندق,pine nuts,صنوبر","seeds|Seeds|other|بذور,sesame,سمسم,sunflower seeds,بذور دوار الشمس,chia,شيا,flax,بذور الكتان"
],
frameworks: [
{ id: "grain-bowl", name: "Grain bowl", blurb: "A base, a protein, something fresh and something saucy.", slots: [
 ["Base","grain","rice,quinoa,couscous,freekeh,farro"], ["Protein","pro","chicken|grilled,chickpeas,egg|soft-boiled,tofu|seared,beef|ground"],
 ["Vegetable","veg","cucumber,carrot|roasted,cabbage|+slaw,tomato,spinach"], ["Sauce","sauce","tahini+lemon,yogurt+garlic,soy-sauce+ginger,peanut-butter,chili-oil"] ] },
{ id: "stir-fry", name: "Stir-fry", blurb: "High heat, quick cooking, one pan, one sauce.", slots: [
 ["Protein","pro","chicken|+thigh,beef|+strips,shrimp,tofu,egg"], ["Vegetables","veg","broccoli,bell-pepper,green-beans,mushroom,cabbage"],
 ["Aromatics","veg","garlic,ginger,scallion,chili,onion"], ["Sauce","sauce","soy-sauce+honey,oyster-sauce,black-pepper+soy-sauce|=Black pepper sauce,sweet-chili,peanut-butter"],
 ["Serve with","grain","rice,noodles,vermicelli"] ] },
{ id: "fried-rice", name: "Fried rice", blurb: "The best use for yesterday's cold rice.", slots: [
 ["Rice","grain","rice|cold white,rice|cold brown,rice|cold jasmine"], ["Protein","pro","egg,chicken,shrimp,sausage,tofu"],
 ["Vegetables","veg","peas+carrot,corn,spinach,scallion,kimchi"], ["Seasoning","sauce","soy-sauce,sesame-oil,fish-sauce,white-pepper,chili-oil|=Chili crisp"] ] },
{ id: "pasta", name: "Pasta in a pan", blurb: "Cook the pasta, then finish it in the sauce with a splash of pasta water.", slots: [
 ["Pasta","grain","pasta|=Spaghetti,pasta|=Penne,pasta|=Fusilli,pasta|=Rigatoni,orzo"], ["Sauce base","sauce","tomato-sauce,garlic+olive-oil,cream,pesto,butter+lemon"],
 ["Add-in","pro","chicken,mushroom,spinach,tuna,bell-pepper|roasted"], ["Finish","herb","parmesan,black-pepper,chili-flakes,fresh-herbs,lemon|=Lemon zest"] ] },
{ id: "sheet-pan", name: "Sheet-pan dinner", blurb: "Everything roasts together on one tray.", slots: [
 ["Protein","pro","chicken|+thighs,sausage,salmon,halloumi,chickpeas"], ["Vegetables","veg","potato,zucchini,cauliflower,sweet-potato,onion|+wedges"],
 ["Seasoning","herb","paprika+garlic,cumin+coriander,lemon+oregano,zaatar,chili+honey"], ["Topping","sauce","yogurt|+sauce,fresh-herbs,onion|pickled,feta,lemon|=Squeeze of lemon"] ] },
{ id: "soup", name: "Blender soup", blurb: "Soften vegetables in stock, blend until smooth, then season.", slots: [
 ["Main vegetable","veg","pumpkin,carrot,tomato,lentils,broccoli"], ["Flavor base","veg","onion+garlic,leek,curry-paste,cumin,ginger"],
 ["Liquid","sauce","stock|chicken,stock|vegetable,bouillon|=Water & a bouillon cube,coconut-milk"], ["Topping","other","bread|=Croutons,yogurt|+swirl,seeds|toasted,olive-oil,chili-oil"] ] },
{ id: "tacos-wraps", name: "Tacos and wraps", blurb: "Warm tortilla, hot filling, cold crunch, bright sauce.", slots: [
 ["Wrapper","grain","tortilla|corn,tortilla|flour,pita,lettuce|+leaf,flatbread"], ["Filling","pro","chicken|spiced,beef|ground,falafel,black-beans,fish|fried"],
 ["Crunch","veg","cabbage|shredded,onion|pickled,cucumber,lettuce,radish"], ["Sauce","sauce","garlic+yogurt,lime+sour-cream,salsa,tahini,hot-sauce"] ] },
{ id: "big-salad", name: "Big salad", blurb: "Enough substance to be dinner: greens, crunch, protein, dressing.", slots: [
 ["Greens","veg","lettuce|romaine,arugula,spinach,lettuce|=Mixed leaves,cabbage|shredded"], ["Protein","pro","egg|boiled,chicken|grilled,tuna,chickpeas,cheese|+cubes"],
 ["Crunch","other","bread|toasted,nuts,seeds,cucumber,onion|crispy"], ["Dressing","sauce","lemon+olive-oil,honey+mustard,yogurt+fresh-herbs,balsamic,tahini"] ] }
],
recipes: [
{ id: "s-lentil-soup", title: "Red lentil soup", servings: 4,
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
{ id: "s-egg-fried-rice", title: "Egg fried rice", servings: 2,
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
{ id: "s-tomato-pasta", title: "Garlic tomato pasta", servings: 2,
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
{ id: "s-sheet-pan-chicken", title: "Paprika chicken and potatoes", servings: 4,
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
{ id: "s-tahini-chickpea-bowl", title: "Tahini chickpea bowl", servings: 2,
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
{ id: "s-shakshuka", title: "Shakshuka", servings: 2,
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
  notes: "Cook the eggs a little less if you like them runny." }
]
};
