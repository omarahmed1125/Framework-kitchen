// Framework Kitchen data. Two parts: the shared ingredient list, and the frameworks.
// Ingredient line:  id|Name|category|alternative names (comma separated, Arabic welcome)|S (optional: pantry staple, always counted as owned)
// Framework slot:   [slot name, category of ingredients that fit, "option,option,..."]
// Recipe option:    @recipe-id (e.g. @c-pickled-onions) offers a recipe from the library as an option in that slot; hidden if the recipe was deleted
// Option:           id  |  id|prep (shows "Prep name")  |  id|+text (shows "Name text")  |  id|=Full label  |  id+id (shows "A & b")
window.KITCHEN = {
categories: [["pro","Protein"],["veg","Vegetables"],["grain","Grains & bread"],["dairy","Dairy"],["fruit","Fruit"],["sauce","Sauces & oils"],["herb","Herbs & spices"],["other","Other"]],
ingredients: [
"chicken|Chicken|pro|ground chicken,دجاج مفروم,فراخ مفرومة,دجاج,فراخ,chicken breast,chicken thigh,وراك فراخ,صدور فراخ,صدور دجاج,افخاذ دجاج,اوراك دجاج,chicken legs,drumsticks","beef|Beef|pro|لحم,لحمة,لحم بقري,ground beef,minced beef,لحم مفروم,مفروم,steak,ستيك,meat","egg|Egg|pro|eggs,بيض,بيضة,boiled egg,fried egg","shrimp|Shrimp|pro|جمبري,prawns,قريدس,جمبري كبير","fish|Fish|pro|سمك,white fish,fillet,فيليه,tilapia,بلطي,sea bass,قاروص,cod,دنيس","salmon|Salmon|pro|سلمون,سالمون","tuna|Tuna|pro|تونة,tuna can,علبة تونة","sausage|Sausage|pro|chorizo,beef chorizo,italian sausage,sucuk,sujuk,سجق,sausages,سوسيس,نقانق,hot dog","tofu|Tofu|pro|توفو,bean curd","chickpeas|Chickpeas|pro|حمص,garbanzo,حمص الشام","lentils|Lentils|pro|عدس,عدس اصفر,عدس احمر,عدس بجبة,red lentils,yellow lentils","black-beans|Black beans|pro|فاصوليا سوداء,black bean,pinto beans,pinto","falafel|Falafel|pro|فلافل,طعمية",
"cucumber|Cucumber|veg|خيار,salad cucumber","carrot|Carrot|veg|carrots,جزر","cabbage|Cabbage|veg|كرنب,ملفوف,red cabbage,white cabbage","tomato|Tomato|veg|heirloom tomato,roma tomato,roma tomatoes,tomatoes,طماطم,cherry tomato,طماطم كرزية","spinach|Spinach|veg|سبانخ","broccoli|Broccoli|veg|بروكلي,بروكلى","bell-pepper|Bell pepper|veg|capsicum,peppers,فلفل رومي,فلفل ألوان,sweet pepper,فلفل حلو,red pepper,green pepper,فلفل اخضر,فلفل احمر,فلفل اصفر","green-beans|Green beans|veg|فاصوليا خضراء,string beans,فاصوليا","mushroom|Mushrooms|veg|mushroom,مشروم,عيش الغراب,عيش غراب,فطر","potato|Potato|veg|yukon gold,tater tots,hash browns,fries,french fries,بطاطس مقلية,بطاطس مجمدة,potatoes,بطاطس","sweet-potato|Sweet potato|veg|بطاطا,yam,بطاطا حلوة","zucchini|Zucchini|veg|courgette,كوسة,squash,كوسه","cauliflower|Cauliflower|veg|قرنبيط,قنبيط","pumpkin|Pumpkin|veg|قرع,قرع عسلي,butternut,butternut squash","onion|Onion|veg|onions,بصل,red onion,white onion,yellow onion,بصل احمر,بصل ابيض","garlic|Garlic|veg|ثوم,garlic cloves,فص ثوم,فصوص ثوم","ginger|Ginger|veg|زنجبيل,جنزبيل","scallion|Scallion|veg|spring onion,green onion,بصل أخضر","chili|Chili|veg|guajillo,pepperoncini,pickled jalapeno,pickled jalapeño,serrano,thai chili,thai chilies,habanero,fresno,chilli,hot pepper,شطة,فلفل حار,chili pepper,jalapeno,هلابينو,فلفل حريف,شطه","leek|Leek|veg|كرات,كراث","corn|Corn|veg|sweetcorn,ذرة,درة,corn kernels","peas|Peas|veg|بسلة,بازلاء,بسلا,green peas","kimchi|Kimchi|veg|كيمتشي,كيمشي","lettuce|Lettuce|veg|bib lettuce,butter lettuce,romaine,خس,iceberg,cos,خس روماني,خس ايسبرج,salad leaves,mixed leaves","arugula|Arugula|veg|rocket,جرجير","radish|Radish|veg|فجل",
"rice|Rice|grain|arborio,risotto rice,ارز ريزوتو,أرز,رز,white rice,brown rice,jasmine rice,basmati,رز ابيض,ارز ابيض,رز بسمتي","quinoa|Quinoa|grain|كينوا,كينوه","couscous|Couscous|grain|كسكسي,كسكس","freekeh|Freekeh|grain|فريكة,فريك","farro|Farro|grain|faro,spelt,فارو","noodles|Noodles|grain|نودلز,ramen,رامن,indomie,اندومي,egg noodles,lo mein,chow mein","vermicelli|Rice vermicelli|grain|شعيرية,شعرية,rice noodles","pasta|Pasta|grain|spaghetti,penne,fusilli,rigatoni,مكرونة,معكرونة,macaroni,fettuccine,اسباجتي,بيني,مكرونه","orzo|Orzo|grain|لسان عصفور,risoni","tortilla|Tortilla|grain|wrap,تورتيلا,wraps,خبز تورتيلا,taco shells","pita|Pita|grain|عيش بلدي,عيش شامي,pitta,خبز عربي,عيش عربي,pita bread","flatbread|Flatbread|grain|naan,lavash,نان,roti,chapati","bread|Bread|grain|hoagie,hoagie roll,bolillo,breadcrumbs,panko,بقسماط,bagel,english muffin,brioche,brioche bun,بيغل,بريوش,toast,عيش,خبز,عيش فينو,فينو,baguette,sandwich bread,bun,roll",
"yogurt|Yogurt|dairy|yoghurt,زبادي,greek yogurt,plain yogurt,زبادى,روب","butter|Butter|dairy|زبدة,زبده","cream|Cream|dairy|heavy cream,كريمة,whipping cream,cooking cream,كريمة طبخ,قشطة","sour-cream|Sour cream|dairy|crema,كريمة حامضة","parmesan|Parmesan|dairy|pecorino,pecorino romano,بيكورينو,parmigiano reggiano,بارميزان,parmigiano","feta|Feta|dairy|cotija,queso fresco,جبنة فيتا,white cheese,جبنة بيضاء","cheese|Cheese|dairy|provolone,colby jack,monterey jack,pepper jack,american cheese,جبنة,جبن,cheddar,شيدر,mozzarella,موتزاريلا,جبنة رومي,جبنة شيدر","halloumi|Halloumi|dairy|حلوم,حلومي",
"lemon|Lemon|fruit|ليمون,lemon juice,عصير ليمون,ليمونة","lime|Lime|fruit|لايم,ليمون اخضر",
"tahini|Tahini|sauce|طحينة,tahina,طحينية,طحينه","soy-sauce|Soy sauce|sauce|soy,صلصة الصويا,صوص الصويا,soya sauce,صويا","oyster-sauce|Oyster sauce|sauce|oyster,صلصة المحار,صوص المحار","sweet-chili|Sweet chili sauce|sauce|sweet chili,thai sweet chili,صوص سويت شيلي","fish-sauce|Fish sauce|sauce|صلصة السمك,صوص السمك,nam pla","sesame-oil|Sesame oil|sauce|زيت السمسم,زيت سمسم,toasted sesame oil","chili-oil|Chili oil|sauce|chili crisp,زيت الشطة,زيت شطة,chilli oil","peanut-butter|Peanut butter|sauce|peanut,زبدة الفول السوداني,زبدة فول سوداني,peanuts,فول سوداني","honey|Honey|sauce|عسل,عسل نحل","mustard|Mustard|sauce|مسطردة,خردل,dijon,دجون","balsamic|Balsamic vinegar|sauce|balsamic,خل بلسميك,خل,vinegar","pesto|Pesto|sauce|بيستو,بستو","tomato-sauce|Tomato sauce|sauce|whole peeled tomatoes,crushed tomato,passata,صلصة طماطم,طماطم مهروسة,tomato puree,معجون طماطم,صلصه,crushed tomatoes,canned tomatoes,طماطم معلبة,pasta sauce,marinara","salsa|Salsa|sauce|pico de gallo,pico,salsa verde,صلصة,سالسا","hot-sauce|Hot sauce|sauce|صوص حار,tabasco,sriracha,سريراتشا,صلصة حارة","curry-paste|Curry paste|sauce|معجون كاري,كاري,معجون الكاري,red curry,green curry","stock|Stock|sauce|broth,مرقة,chicken stock,vegetable stock,مرقة دجاج,شوربة","bouillon|Bouillon cube|sauce|stock cube,مكعب مرقة,مكعبات مرقة,maggi,ماجي,knorr,كنور","coconut-milk|Coconut milk|sauce|حليب جوز الهند,لبن جوز الهند,coconut cream,جوز الهند","olive-oil|Olive oil|sauce|زيت زيتون|S",
"fresh-herbs|Fresh herbs|herb|chives,parsley,cilantro,coriander leaves,بقدونس,كزبرة,herbs,basil,ريحان,dill,شبت,mint,نعناع,اعشاب,كسبرة,كزبرة خضراء","cumin|Cumin|herb|كمون,ground cumin,كمون مطحون","coriander|Ground coriander|herb|كزبرة جافة,كزبرة ناشفة,كسبرة ناشفة,coriander powder","paprika|Paprika|herb|بابريكا,smoked paprika,بابريكا حلوة","oregano|Oregano|herb|أوريجانو,اوريغانو","zaatar|Za'atar|herb|زعتر,zatar,thyme","chili-flakes|Chili flakes|herb|شطة مجروشة,red pepper flakes,crushed red pepper,فلفل حار مجروش","white-pepper|White pepper|herb|فلفل أبيض","black-pepper|Black pepper|herb|pepper,فلفل أسود,فلفل اسود|S","salt|Salt|herb|ملح,sea salt|S",
"dark-soy|Dark soy sauce|sauce|صويا غامقة,صلصة الصويا الداكنة",
"mayonnaise|Mayonnaise|sauce|kewpie,kewpie mayo,مايونيز,mayo",
"muhammara|Muhammara|sauce|محمرة,red pepper spread",
"hummus|Hummus|sauce|humus,حمص بالطحينة,chickpea dip",
"harissa|Harissa paste|sauce|هريسة,harissa",
"shallot|Shallot|veg|شالوت,shallots",
"bean-sprouts|Bean sprouts|veg|sprouts,نبت الفاصوليا,براعم الفاصوليا",
"avocado|Avocado|fruit|افوكادو,أفوكادو,avocados",
"cornstarch|Cornstarch|other|corn starch,potato starch,نشا,نشا الذرة",
"garam-masala|Garam masala|herb|جارام ماسالا,جرام مسالا",
"fenugreek|Fenugreek leaves|herb|kasoori methi,kasuri methi,كسوري ميثي,حلبة",
"ketchup|Ketchup|sauce|كاتشب,كاتشاب,tomato ketchup",
"rice-vinegar|Rice vinegar|sauce|خل الأرز,خل ارز,rice wine vinegar",
"gochujang|Gochujang|sauce|غوتشوجانغ,جوتشوجانج,korean chili paste,korean red pepper paste",
"bbq-sauce|Barbecue sauce|sauce|barbecue,bbq,صوص باربيكيو,صلصة باربيكيو,barbecue sauce",
"sugar|Sugar|other|سكر,brown sugar,سكر بني,سكر ابيض,white sugar|S",
"flour|Flour|grain|دقيق,طحين,all-purpose flour,self-rising flour,دقيق فاخر",
"milk|Milk|dairy|حليب,لبن,whole milk,full-fat milk,لبن كامل الدسم",
"cream-cheese|Cream cheese|dairy|جبنة كريمية,جبنة كريمي,cream cheese spread,philadelphia,جبنة فيلادلفيا",
"beef-bacon|Beef bacon|pro|بيكون,بيكون بقري,turkey bacon,بيكون ديك رومي,bacon",
"saffron|Saffron|herb|زعفران",
"turmeric|Turmeric|herb|كركم",
"chili-powder|Chili powder|herb|شطة بودرة,شطة مطحونة,aleppo pepper,cayenne,كايين,ancho,فلفل حار مطحون,فلفل احمر مطحون",
"garlic-powder|Garlic powder|herb|granulated garlic,بودرة ثوم,مسحوق ثوم",
"onion-powder|Onion powder|herb|بودرة بصل,مسحوق بصل",
"white-vinegar|White vinegar|sauce|خل ابيض,خل أبيض,distilled white vinegar,apple cider vinegar,خل تفاح",
"hoisin|Hoisin sauce|sauce|هويسن,صلصة هويسن,hoisin",
"turkey|Turkey|pro|ديك رومي,لحم ديك رومي,ground turkey,turkey breast,صدور ديك رومي,ديك رومي مفروم",
"lamb|Lamb|pro|ضأن,لحم ضاني,لحم ضانى,ground lamb,لحم غنم,خروف,لحم خروف,mutton,كندوز,ضاني مفروم",
"chipotle|Chipotles in adobo|sauce|شيبوتلي,chipotle,chipotle peppers,adobo sauce,chipotles in adobo",
"cinnamon|Cinnamon|herb|قرفة,قرفه,ground cinnamon,cinnamon stick,عود قرفة",
"nuts|Nuts|other|مكسرات,almonds,لوز,cashews,كاجو,walnuts,عين جمل,pistachio,فستق,hazelnut,بندق,pine nuts,صنوبر","seeds|Seeds|other|بذور,sesame,سمسم,sunflower seeds,بذور دوار الشمس,chia,شيا,flax,بذور الكتان"
],
frameworks: [
{ id: "grain-bowl", img: "c-beef-yellow-rice-bowl", tags: "lunch,dinner,high-protein", name: "Grain bowl", blurb: "A base, a protein, something fresh, something pickled and a sauce.", slots: [
 ["Base","grain","rice,quinoa,couscous,freekeh,farro,rice|=Yellow rice,rice|=Mexican-style rice,potato|=Crispy potato cubes"], ["Protein","pro","chicken|grilled,chickpeas,egg|soft-boiled,tofu|seared,beef|=Seasoned ground beef,chicken|=Ground chicken,chicken|=Marinated chicken thighs,@c-chipotle-chicken-thighs"],
 ["Vegetable","veg","cucumber,carrot|roasted,cabbage|+slaw,tomato,spinach,lettuce|shredded,corn,avocado|sliced"], ["Pickled","veg","onion|pickled,carrot|pickled,chili|pickled,cabbage|pickled,@c-pickled-onions"],
 ["Sauce","sauce","tahini+lemon,yogurt+garlic,soy-sauce+ginger,peanut-butter,chili-oil,yogurt+mayonnaise|=Yogurt mayo sauce,sour-cream+mayonnaise|=Dill sour-cream sauce,mayonnaise+hot-sauce+lime|=Sriracha-lime mayo"], ["Finish","herb","fresh-herbs|=Cilantro,scallion,lime|=Squeeze of lime,chili-flakes"] ] },
{ id: "stir-fry", img: "c-chicken-ginger-stir-fry", tags: "quick,asian,dinner", name: "Stir-fry", blurb: "High heat, quick cooking, one pan, one sauce.", slots: [
 ["Protein","pro","chicken|+thigh,beef|+strips,shrimp,tofu,egg"], ["Vegetables","veg","broccoli,bell-pepper,green-beans,mushroom,cabbage"],
 ["Aromatics","veg","garlic,ginger,scallion,chili,onion"], ["Sauce","sauce","soy-sauce+honey,oyster-sauce,black-pepper+soy-sauce|=Black pepper sauce,sweet-chili,peanut-butter"],
 ["Serve with","grain","rice,noodles,vermicelli"] ] },
{ id: "fried-rice", tags: "quick,asian,budget", name: "Fried rice", blurb: "The best use for yesterday's cold rice.", slots: [
 ["Rice","grain","rice|cold white,rice|cold brown,rice|cold jasmine"], ["Protein","pro","egg,chicken,shrimp,sausage,tofu"],
 ["Vegetables","veg","peas+carrot,corn,spinach,scallion,kimchi"], ["Seasoning","sauce","soy-sauce,sesame-oil,fish-sauce,white-pepper,chili-oil|=Chili crisp"] ] },
{ id: "pasta", img: "c-pasta-alla-checca", tags: "quick,budget,dinner,italian", name: "Pasta in a pan", blurb: "Cook the pasta, then finish it in a quick sauce with a splash of pasta water. No long simmering needed.", slots: [
 ["Pasta","grain","pasta|=Spaghetti,pasta|=Penne,pasta|=Fusilli,pasta|=Rigatoni,orzo,pasta|=Linguine,pasta|=Fettuccine"], ["Sauce base","sauce","tomato-sauce,garlic+olive-oil,cream,pesto,butter+lemon,tomato+fresh-herbs+olive-oil|=Raw tomato and herbs,parmesan+black-pepper+olive-oil|=Cheese and pepper"],
 ["Add-in","pro","chicken,mushroom,spinach,tuna,bell-pepper|roasted,halloumi|=Seared halloumi"], ["Finish","herb","parmesan,black-pepper,chili-flakes,fresh-herbs,lemon|=Lemon zest,cheese|=Fresh mozzarella,feta"] ] },
{ id: "sheet-pan", tags: "dinner,high-protein", name: "Sheet-pan dinner", blurb: "Everything roasts together on one tray.", slots: [
 ["Protein","pro","chicken|+thighs,sausage,salmon,halloumi,chickpeas"], ["Vegetables","veg","potato,zucchini,cauliflower,sweet-potato,onion|+wedges"],
 ["Seasoning","herb","paprika+garlic,cumin+coriander,lemon+oregano,zaatar,chili+honey"], ["Topping","sauce","yogurt|+sauce,fresh-herbs,onion|pickled,feta,lemon|=Squeeze of lemon"] ] },
{ id: "soup", tags: "budget,lunch", name: "Blender soup", blurb: "Soften vegetables in stock, blend until smooth, then season.", slots: [
 ["Main vegetable","veg","pumpkin,carrot,tomato,lentils,broccoli"], ["Flavor base","veg","onion+garlic,leek,curry-paste,cumin,ginger"],
 ["Liquid","sauce","stock|chicken,stock|vegetable,bouillon|=Water & a bouillon cube,coconut-milk"], ["Topping","other","bread|=Croutons,yogurt|+swirl,seeds|toasted,olive-oil,chili-oil"] ] },
{ id: "tacos-wraps", img: "c-pollo-asado-burrito", tags: "quick,dinner", name: "Tacos and wraps", blurb: "Warm tortilla, hot filling, cold crunch, bright sauce.", slots: [
 ["Wrapper","grain","tortilla|corn,tortilla|flour,pita,lettuce|+leaf,flatbread"], ["Filling","pro","chicken|spiced,beef|ground,falafel,black-beans,fish|fried,@c-chipotle-chicken-thighs"],
 ["Crunch","veg","cabbage|shredded,onion|pickled,cucumber,lettuce,radish,@c-pickled-onions"], ["Sauce","sauce","garlic+yogurt,lime+sour-cream,salsa,tahini,hot-sauce"] ] },
{ id: "big-salad", tags: "lunch,high-protein", name: "Big salad", blurb: "Enough substance to be dinner: greens, crunch, protein, dressing.", slots: [
 ["Greens","veg","lettuce|romaine,arugula,spinach,lettuce|=Mixed leaves,cabbage|shredded"], ["Protein","pro","egg|boiled,chicken|grilled,tuna,chickpeas,cheese|+cubes"],
 ["Crunch","other","bread|toasted,nuts,seeds,cucumber,onion|crispy"], ["Dressing","sauce","lemon+olive-oil,honey+mustard,yogurt+fresh-herbs,balsamic,tahini"] ] },
{ id: "lo-mein", img: "c-spicy-beef-lo-mein", tags: "asian,dinner,high-protein,quick", name: "Lo mein", blurb: "Springy noodles tossed in a glossy savory sauce with a protein and vegetables. Ground meat works as well as sliced.", slots: [
 ["Noodles","grain","noodles|=Fresh lo mein noodles,noodles|=Dried egg noodles,noodles|=Ramen noodles,vermicelli|=Soaked rice noodles"], ["Protein","pro","beef|+strips,shrimp,chicken|sliced,tofu|seared,beef|ground,chicken|=Ground chicken,turkey|=Ground turkey,lamb|ground"],
 ["Vegetables","veg","carrot,bell-pepper,cabbage,mushroom,bean-sprouts,green-beans"], ["Aromatics","veg","garlic,shallot,chili,ginger,onion"],
 ["Sauce","sauce","oyster-sauce+soy-sauce+dark-soy|=Oyster and soy mix,soy-sauce+dark-soy|=Light and dark soy,bouillon+oyster-sauce|=Bouillon and oyster,hot-sauce+soy-sauce|=Spicy soy,hoisin+rice-vinegar+soy-sauce+hot-sauce|=Hoisin garlic sauce,peanut-butter+soy-sauce+honey|=Peanut soy sauce,soy-sauce+honey+chili-oil|=Sweet soy chili"], ["Finish","veg","scallion,chili-oil|=Chili crisp,sesame-oil,white-pepper,seeds|toasted,fresh-herbs|=Cilantro"] ] },
{ id: "burrito-bowl", img: "c-chipotle-bowl", tags: "mexican,dinner,high-protein", name: "Burrito or bowl", blurb: "Build it in a tortilla or a bowl: protein, beans, salsa and something creamy.", slots: [
 ["Base","grain","tortilla|=Large flour tortilla,rice|=Mexican-style rice,rice|=Plain rice,lettuce|=Lettuce bowl"], ["Protein","pro","chicken|=Marinated chicken,beef|=Seared steak,beef|ground,tofu|=Spiced tofu,@c-chipotle-chicken-thighs"],
 ["Beans","pro","black-beans,black-beans|=Pinto beans,black-beans|=Refried beans"], ["Salsa","sauce","corn+shallot+lime|=Corn salsa,salsa,tomato+onion+fresh-herbs|=Pico de gallo,hot-sauce"],
 ["Creamy","dairy","avocado+sour-cream|=Avocado crema,sour-cream+lime|=Lime crema,yogurt+garlic|=Garlic yogurt"], ["Crunch","veg","lettuce,cheese|=Grated cheese,cabbage|shredded,radish,tomato"] ] },
{ id: "meat-wrap", img: "c-harissa-wrap", tags: "quick,lunch,middle-eastern,high-protein", name: "Spiced meat wrap", blurb: "A flatbread, a well-seasoned meat, a cool sauce and something sharp and crunchy.", slots: [
 ["Wrapper","grain","flatbread|=Lavash,pita,tortilla|flour,flatbread|=Naan"], ["Meat","pro","beef|=Harissa ground beef,chicken|=Shawarma-spiced chicken,falafel"],
 ["Sauce","sauce","yogurt+fresh-herbs|=Yogurt and dill,yogurt+mayonnaise|=White sauce,muhammara,hummus,tahini"], ["Crunch","veg","cabbage|pickled,cucumber+tomato|=Cucumber-tomato salad,onion|pickled,potato|=Fries,lettuce,@c-pickled-onions"] ] },
{ id: "velvet-stir-fry", img: "c-black-pepper-beef", tags: "asian,dinner,high-protein", name: "Velveted wok stir-fry", blurb: "Marinate the meat in starch for silky, tender results, then stir-fry fast over high heat.", slots: [
 ["Protein","pro","beef|=Flank steak,chicken|+breast,shrimp"], ["Marinade","other","cornstarch+soy-sauce|=Cornstarch and soy,cornstarch+salt|=Starch and salt,cornstarch+soy-sauce+sesame-oil|=Starch with soy and sesame oil"],
 ["Aromatics","veg","garlic,ginger,scallion,shallot,chili"], ["Vegetables","veg","bell-pepper,onion,broccoli,mushroom,green-beans"],
 ["Sauce","sauce","black-pepper+soy-sauce|=Black pepper sauce,soy-sauce+dark-soy|=Light and dark soy,oyster-sauce,chili-oil|=Chili crisp"], ["Serve with","grain","rice,noodles"] ] },
{ id: "tomato-curry", img: "c-butter-chicken", tags: "indian,dinner,high-protein", name: "Creamy tomato curry", blurb: "Spiced tomato-and-cashew gravy, finished with butter and cream.", slots: [
 ["Protein","pro","chicken|=Marinated chicken thighs,chickpeas,egg|boiled,lentils"], ["Marinade","dairy","yogurt+garam-masala+garlic|=Yogurt and spice marinade,yogurt+lemon|=Yogurt and lemon"],
 ["Gravy base","veg","tomato+onion+garlic|=Tomato with onion and garlic,tomato+nuts+onion|=Tomato and cashew"], ["Richness","dairy","butter+cream|=Butter and cream,cream,coconut-milk,yogurt"],
 ["Spice","herb","garam-masala,cumin,paprika,chili-flakes,fenugreek"], ["Serve with","grain","rice|=Basmati rice,flatbread|=Naan,flatbread|=Roti"] ] },
{ id: "crispy-sauced-meat", img: "c-crispy-chili-beef", tags: "asian,dinner,high-protein", name: "Crispy sticky-sauce meat", blurb: "Coat thin slices of meat, fry until craggy and crisp, then toss in a sweet, sour and salty sauce.", slots: [
 ["Protein","pro","beef|+strips,chicken|+thigh,shrimp,tofu|fried,fish|fried"], ["Coating","other","cornstarch+egg|=Egg and cornstarch,cornstarch+soy-sauce|=Cornstarch and soy,cornstarch|=Plain cornstarch"],
 ["Aromatics","veg","garlic,ginger,chili,scallion,onion"], ["Sticky sauce","sauce","ketchup+rice-vinegar+honey+soy-sauce|=Sweet-sour chili sauce,sweet-chili+soy-sauce|=Sweet chili glaze,honey+soy-sauce+garlic|=Honey garlic,tomato-sauce+honey+rice-vinegar|=Sweet tomato and vinegar"],
 ["Finish","herb","fresh-herbs|=Cilantro,chili-flakes,scallion,seeds|toasted"], ["Serve with","grain","rice,noodles"] ] },
{ id: "breakfast-sandwich", img: "c-bec-bagel", tags: "breakfast,quick", name: "Breakfast sandwich or burrito", blurb: "Eggs, something salty and something creamy or spicy, tucked into a toasted bun, bagel or warm tortilla.", slots: [
 ["Bread or wrapper","grain","bread|=English muffin,bread|=Bagel,bread|=Brioche bun,bread|=Toast,tortilla|=Large flour tortilla,flatbread|=Lavash"], ["Egg","pro","egg|=Scrambled eggs,egg|=Fried egg,egg|=Folded omelette,egg+cheese|=Cheesy scrambled eggs"],
 ["Meat","pro","beef-bacon|=Crispy beef bacon,sausage|=Sausage patty,tofu|seared,sausage|=Beef chorizo,beef|=Seasoned ground beef"], ["Cheese or spread","dairy","cheese|=Melted cheese,cream-cheese|=Cream cheese,avocado|mashed,butter"],
 ["Add-ons","veg","tomato|+slice,lettuce,spinach|wilted,onion|pickled,potato|=Tater tots,potato|=Hash browns"], ["Sauce","sauce","hot-sauce,mayonnaise,mustard,salsa,ketchup,sour-cream+salsa|=Sour cream and salsa"] ] },
{ id: "loaded-sandwich", img: "c-grilled-chicken-deluxe", tags: "dinner,lunch,high-protein", name: "Loaded sandwich", blurb: "A soft roll or bun stacked with a hot or grilled filling, melted cheese, crunch and a sauce. Wrap hot ones in foil to steam.", slots: [
 ["Bun or roll","grain","bread|=Brioche bun,bread|=Sesame bun,bread|=Toasted sandwich bread,bread|=Hoagie roll,bread|=Bolillo or sturdy roll,pita"], ["Protein","pro","chicken|=Lemon-herb chicken breast,chicken|=Seasoned chicken thigh,beef|=Beef patty,tofu|seared,beef|=Chopped ground beef,beef+lamb|=Beef and lamb meatballs,sausage|=Italian-style sausage patty,sausage+potato|=Beef chorizo and potato,@c-chipotle-chicken-thighs"],
 ["Extras","pro","beef-bacon|=Crispy beef bacon,egg|fried,avocado|sliced"], ["Cheese","dairy","cheese|=Colby jack,cheese|=Cheddar,cheese|=Mozzarella,cheese|=American cheese,cheese|=Provolone,feta|=Cotija"],
 ["Toppings","veg","lettuce,tomato|+slices,onion|pickled,cucumber,chili|=Pickled jalapeños or pepperoncini,cabbage|shredded,@c-pickled-onions"], ["Sauce","sauce","mayonnaise+honey+mustard+bbq-sauce|=Honey mustard BBQ sauce,mayonnaise+hot-sauce|=Spicy mayo,yogurt+garlic|=Garlic yogurt,mayonnaise+garlic|=Garlic mayo,tomato-sauce|=Marinara,mayonnaise+sour-cream+lime|=Lime crema,salsa|=Salsa verde,chili|=Guajillo chile sauce"] ] },
{ id: "soft-eggs", img: "c-french-omelette", tags: "breakfast,quick,vegetarian", name: "Soft eggs", blurb: "Eggs cooked gently in butter until creamy: soft scrambled, large-curd, or a French omelette.", slots: [
 ["Style","pro","egg|=Soft scrambled eggs,egg|=Large-curd scramble,egg|=French omelette"], ["Fat","dairy","butter,olive-oil,cream|=Splash of cream"],
 ["Add-in","veg","cheese|=Grated cheese,mushroom|sautéed,spinach|wilted,tomato|=Diced tomato,feta|=Crumbled feta"], ["Finish","herb","fresh-herbs|=Chives,black-pepper,chili-flakes,zaatar"],
 ["Serve with","grain","bread|=Toast,pita,flatbread,potato|=Hash browns"] ] },
{ id: "risotto", img: "c-risotto-milanese", tags: "italian,dinner", name: "Risotto", blurb: "Toast the rice, simmer it in stock until nearly done, then finish with butter and cheese until creamy.", slots: [
 ["Aromatics","veg","shallot,onion,garlic,leek"], ["Rice","grain","rice|=Arborio rice,rice|=Carnaroli rice"],
 ["Liquid","sauce","stock|chicken,stock|vegetable,bouillon|=Water & a bouillon cube"], ["Flavor","herb","saffron,mushroom|browned,pumpkin|roasted,spinach|wilted,lemon|=Lemon zest"],
 ["Finish","dairy","parmesan+butter|=Parmesan and butter,butter,cheese|=Any melting cheese,cream|=Splash of cream"] ] },
{ id: "quick-pickles", img: "c-pickled-onions", tags: "quick,budget,vegetarian", name: "Quick pickles", blurb: "Slice a vegetable, pour a hot salted vinegar brine over it, and chill. Ready in a couple of hours and good on everything.", slots: [
 ["Vegetable","veg","onion|=Red onion,carrot|julienned,cucumber|sliced,cabbage|shredded,radish|sliced,chili|sliced"], ["Acid","sauce","white-vinegar|=White vinegar,rice-vinegar|=Rice vinegar,lime|=Lime juice for a few days"],
 ["Sweetener","other","sugar|=A little sugar,honey|=A little honey"], ["Flavor","herb","chili-flakes,garlic|=Garlic cloves,black-pepper|=Peppercorns,fresh-herbs|=Dill,cumin"] ] },
{ id: "dressed-steak", img: "c-steak-lettuce-wraps", tags: "quick,high-protein,dinner", name: "Dressed steak", blurb: "Sear a thin steak hard, slice it against the grain, and toss it in a punchy citrus and garlic dressing.", slots: [
 ["Steak","pro","beef|=Flank steak,beef|=Skirt steak,beef|=Flatiron steak,chicken|=Chicken thighs"], ["Dressing","sauce","olive-oil+soy-sauce+lime+garlic|=Citrus soy vinaigrette,sesame-oil+soy-sauce+lime+garlic|=Sesame lime vinaigrette,olive-oil+lemon+garlic+fresh-herbs|=Lemon garlic and herbs,tahini+lemon+garlic|=Lemon tahini"],
 ["Serve with","grain","lettuce|=Bib lettuce cups,rice,quinoa,tortilla,pita"], ["Finish","other","seeds|toasted,fresh-herbs|=Cilantro,chili-flakes,scallion"] ] }
],
substitutions: [
"butter|Olive oil, about 3/4 of the amount; Ghee, same amount|Fine for cooking, sautéing and roasting. In baking, oil suits cakes and muffins but not flaky pastry.|cook,bake,dairy,fats",
"butter|Margarine or vegetable shortening, same amount|Works for cookies and pastry.|bake,dairy-free,dairy,fats",
"milk|Evaporated milk mixed with an equal amount of water; Plain yogurt thinned with water (3 parts yogurt, 1 part water)|Works in baking and sauces.|bake,cook,dairy",
"milk|Soy or oat milk, same amount|Soy milk behaves best in baking.|dairy-free,bake,dairy",
"buttermilk|1 cup milk plus 1 tbsp lemon juice or white vinegar, rested 5 to 10 minutes; Thinned plain yogurt|For pancakes, cakes and marinades.|bake,cook,dairy",
"heavy cream/whipping cream/cooking cream|3/4 cup milk plus 1/4 cup melted butter; Evaporated milk|Good in sauces and soups. It will not whip.|cook,dairy",
"heavy cream/whipping cream/cooking cream|Chilled full-fat coconut cream|Whips and enriches sauces.|dairy-free,cook,bake,dairy",
"sour cream|Plain yogurt, same amount; Greek yogurt is the thickest|Works in dips, sauces and baking.|cook,bake,dairy",
"yogurt|Sour cream thinned with a little milk; Labneh thinned with water|For sauces and marinades.|cook,dairy",
"cream cheese|Labneh or strained yogurt; Mascarpone|Good for spreads and fillings.|cook,bake,dairy",
"mozzarella|Provolone; Mild cheddar; Halloumi, which melts less|Pizza, bakes and sandwiches.|cook,dairy",
"parmesan|Pecorino; Any aged hard cheese; Grated roumy cheese (جبنة رومي)|Roumy is saltier, so taste before adding more salt.|cook,dairy",
"feta|White cheese (جبنة بيضاء) rinsed to remove the brine; Halloumi, crumbled|For salads and baking.|cook,dairy",
"egg|1/4 cup plain yogurt per egg; 1/4 cup mashed banana per egg; 1 tbsp ground flax plus 3 tbsp water, rested 5 minutes|For cakes and muffins.|bake,egg-free,protein",
"egg|Breadcrumbs soaked in milk; Mashed potato|For binding patties and meatballs.|cook,egg-free,protein",
"olive oil|Any neutral vegetable oil, same amount; Melted butter or ghee|The flavor will be milder.|cook,fats",
"vegetable oil|Olive oil, same amount; Melted butter or ghee, same amount|For baking and frying.|bake,cook,fats",
"ghee|Butter, same amount|It browns faster, so watch the heat.|cook,fats,dairy",
"mayonnaise|Thick plain yogurt, same amount; Mashed avocado|For sandwiches, dips and dressings.|cook,egg-free,sauces",
"coconut oil|Butter or neutral oil, same amount|For baking and sautéing.|bake,cook,fats",
"sugar|Honey, 3/4 of the amount, with a little less other liquid; Date syrup, 3/4 of the amount|Lower the oven by about 15 °C when baking with honey.|bake,sweeteners",
"brown sugar|White sugar plus 1 tbsp black honey (عسل أسود) or date syrup per cup|For cookies and sauces.|bake,sweeteners",
"honey|Date syrup, same amount; Sugar syrup, same amount|For dressings and glazes.|cook,bake,sweeteners",
"powdered sugar|Blend 1 cup of granulated sugar with 1 tbsp cornstarch until very fine|For icing and dusting.|bake,sweeteners",
"molasses|Date syrup or black honey, same amount|Slightly sweeter.|bake,sweeteners",
"all-purpose flour|Plain white wheat flour (72%), same amount; Bread flour, same amount|Bread flour gives a chewier result.|bake,grains",
"self-rising flour|1 cup plain flour plus 1 1/2 tsp baking powder and 1/4 tsp salt|For cakes and scones.|bake,grains",
"baking powder|1/4 tsp baking soda plus 1/2 tsp lemon juice or vinegar, for each 1 tsp of baking powder|Mix it in right before baking.|bake",
"baking soda|3 times as much baking powder|It adds no acid, so flavor and browning differ.|bake",
"cornstarch|Potato starch, same amount; Plain flour, double the amount|For thickening sauces and coating meat.|cook,grains",
"breadcrumbs|Crushed cornflakes or crackers; Toasted bread, blitzed; Rolled oats|For coating and binding.|cook,grains",
"lemon juice|Lime juice, same amount; White vinegar, half the amount|For sauces and marinades.|cook,acids",
"lime juice|Lemon juice, same amount|Slightly less sharp.|cook,acids",
"white vinegar|Lemon juice, same amount; Apple cider vinegar, same amount|For pickles, use vinegar rather than lemon.|cook,acids",
"rice vinegar|Apple cider vinegar plus a pinch of sugar; Lemon juice plus a pinch of sugar|For Asian dressings and marinades.|cook,acids",
"apple cider vinegar|Lemon juice or white vinegar, same amount|For dressings and baking.|cook,bake,acids",
"balsamic vinegar|Apple cider vinegar plus a pinch of sugar or a little date syrup|For dressings and glazes.|cook,acids",
"soy sauce|Tamari, same amount; Liquid seasoning (Maggi), a little less because it is saltier|Tamari is gluten-free.|cook,sauces",
"oyster sauce|1 tbsp soy sauce plus 1/2 tsp sugar; Hoisin sauce, same amount|For stir-fries.|cook,sauces",
"fish sauce|Soy sauce plus a squeeze of lime, same amount|The flavor is less funky.|cook,sauces",
"worcestershire sauce|Soy sauce plus a splash of apple cider vinegar and a pinch of sugar|For marinades and stews.|cook,sauces",
"tomato paste|Ketchup, 3 times the amount, and cut other sugar; Tomato sauce simmered down to a third|For stews and sauces.|cook,sauces",
"tomato sauce|1 part tomato paste whisked with 3 parts water|For pasta and stews.|cook,sauces",
"tomatoes|1 can (400 g) of chopped tomatoes replaces about 3 to 4 medium fresh tomatoes|For stews and sauces.|cook,vegetables",
"stock|1 bouillon cube dissolved in 1 cup (240 mL) of hot water; Water plus extra seasoning|For soups and rice.|cook,sauces",
"tahini|Peanut butter, same amount, thinned with a little oil; Almond butter|For dressings and dips.|cook,sauces",
"peanut butter|Tahini or almond butter, same amount|For sauces and baking.|cook,bake,sauces",
"chili flakes|Cayenne, 1/4 of the amount; Chopped fresh chili; Hot sauce, to taste|For heat.|cook,spices",
"chili|1/2 tsp chili flakes per chili; A pinch of cayenne|For heat.|cook,vegetables,spices",
"garam masala|Curry powder, same amount; Equal parts cumin and coriander plus a pinch of cinnamon|For curries.|cook,spices",
"za'atar|Dried thyme with sesame seeds, a pinch of sumac and salt|For flatbreads and roasting.|cook,spices",
"paprika|Mild chili powder, same amount; For smoked paprika, add a pinch of cumin|For color and mild flavor.|cook,spices",
"oregano|Dried thyme or marjoram, same amount|For sauces and roasting.|cook,spices",
"fresh herbs|Dried herbs, 1/3 of the amount|Add dried herbs earlier in cooking.|cook,spices",
"garlic|1/4 tsp garlic powder per clove|For marinades and sauces.|cook,vegetables,spices",
"onion|1 tbsp onion powder per medium onion; Leek or shallot|For soups and sauces.|cook,vegetables,spices",
"shallot|Red onion, about 3/4 of the amount|Milder and sweeter.|cook,vegetables",
"scallion|Chives; Thinly sliced leek or rinsed red onion|For garnish.|cook,vegetables",
"ginger|1/4 tsp ground ginger per 1 tbsp fresh|For marinades and baking.|cook,bake,vegetables,spices",
"chicken breast|Chicken thighs, a little longer to cook; Turkey breast|Thighs stay juicier.|cook,protein",
"ground beef|Ground lamb, turkey or chicken; add a little oil if lean|For burgers and sauces.|cook,protein",
"shrimp|Firm white fish chunks; Chicken strips|For stir-fries and pasta.|cook,protein",
"tuna|Canned salmon or sardines; Mashed chickpeas|For salads and sandwiches.|cook,protein",
"salmon|Trout or another oily fish|For baking and grilling.|cook,protein",
"tofu|Chickpeas; Hard-boiled eggs|For bowls and stir-fries.|cook,protein",
"rice|Jasmine or long-grain rice; for brown rice add more water and time|For sides and bowls.|cook,grains",
"quinoa|Rice, couscous or freekeh|For bowls.|cook,grains",
"couscous|Bulgur, soaked longer; Quinoa|For salads and sides.|cook,grains",
"potato|Sweet potato or pumpkin|Slightly sweeter.|cook,vegetables",
"tortilla|Pita, lavash or any large flatbread|For wraps.|cook,grains",
"pita|Tortilla, warmed first; Lavash or naan|Works for wraps. A tortilla will not open into a pocket.|cook,grains",
"chicken thighs|Chicken breast, a little less cooking time; Turkey thighs|Breast is leaner and dries out faster, so check it early.|cook,protein",
"spinach|Chard (سلق), arugula (جرجير) or kale|For soups, pies and sautés.|cook,vegetables",
"zucchini|Yellow squash or eggplant|For roasting and stews.|cook,vegetables",
"coconut milk|Heavy cream thinned with milk; Cashews blended with water|For curries and soups.|cook,sauces",
"bacon|Beef bacon; Turkey bacon; Smoked beef strips|For breakfast, sandwiches and pasta.|cook,protein",
"ham|Turkey ham; Beef pastrami; Smoked chicken|For sandwiches and baking.|cook,protein",
"pancetta/guanciale|Beef bacon or smoked beef, plus a spoonful of olive oil|For pasta and sauces.|cook,protein",
"prosciutto|Beef bresaola; Very thin smoked turkey|For salads and wraps.|cook,protein",
"pork sausage/italian sausage|Beef, lamb or chicken sausage; Sujuk (سجق)|Add fennel or paprika for the Italian-style flavor.|cook,protein",
"chorizo|Beef chorizo; Sujuk (سجق) with a pinch of smoked paprika|For breakfast burritos and stews.|cook,protein",
"pepperoni/salami|Beef pepperoni or salami|For pizza and sandwiches.|cook,protein",
"hot dogs|Beef or chicken franks|For sandwiches.|cook,protein",
"ground pork|Ground beef, lamb, turkey or chicken|Add a little oil if the meat is lean.|cook,protein",
"pork chops/pork loin|Lamb chops or leg; Chicken thighs; Beef|Cooking times differ, so check for doneness.|cook,protein",
"pork belly/pork ribs|Beef short ribs; Lamb ribs|Slow cooking keeps them tender.|cook,protein",
"lard|Ghee or butter; Vegetable shortening; Oil for tortillas|For pastry and refried beans.|cook,bake,fats",
"white wine|Chicken or vegetable stock plus 1 tbsp lemon juice for each 1/2 cup; White grape juice plus a splash of apple cider vinegar|For sauces, risotto and deglazing.|cook,alcohol",
"red wine|Beef stock plus a splash of apple cider vinegar; Unsweetened pomegranate or grape juice plus a squeeze of lemon|For stews and sauces.|cook,alcohol",
"beer|Chicken or beef stock plus a splash of apple cider vinegar; Sparkling water for batters|For stews and batters.|cook,alcohol",
"shaoxing wine/sake|1 part rice vinegar mixed with 2 parts water|For marinades and stir-fries.|cook,alcohol",
"mirin|1 tbsp rice vinegar plus 1/2 tsp sugar for each 1 tbsp of mirin|For glazes and sauces.|cook,alcohol",
"sherry/brandy/rum|Apple or grape juice with a squeeze of lemon; For desserts, pineapple juice with a little vanilla flavoring|For sauces and desserts.|cook,bake,alcohol",
],
// Recipe pictures: "recipe-id:WxH". Files: img/<id>.jpg (full size) and img/t/<id>.jpg (thumbnail). A framework can reuse a recipe picture with img: "recipe-id".
images: ["c-chipotle-bowl:900x600", "c-harissa-wrap:900x600", "c-black-pepper-beef:900x900", "c-butter-chicken:900x506", "c-shawarma-wrap:900x742", "c-pollo-asado-burrito:900x900", "c-chicken-ginger-stir-fry:900x600", "c-spicy-beef-lo-mein:900x900", "c-shrimp-lo-mein:900x900", "c-crispy-chili-beef:900x599", "c-risotto-milanese:900x599", "c-cacio-e-pepe:900x600", "c-pasta-alla-checca:900x900", "c-gochujang-chicken-bowl:900x900", "c-banh-mi-bowl:900x900", "c-chicken-potato-bowl:900x900", "c-chicken-fajita-bowl:900x900", "c-beef-yellow-rice-bowl:900x900", "c-southwest-chicken-bowl:900x900", "c-french-omelette:900x900", "c-spicy-egg-sandwich:900x900", "c-sausage-gravy-biscuits:900x824", "c-bec-bagel:900x900", "c-cream-cheese-bacon-tomato:900x704", "c-hash-browns:900x506", "c-chorizo-breakfast-burrito:900x900", "c-scrambled-eggs:900x506", "c-grilled-chicken-deluxe:900x506", "c-steak-lettuce-wraps:900x599", "c-pickled-onions:900x900", "c-jalapeno-chopped-cheese:900x900", "c-pambazo:900x506", "c-spicy-garlic-noodles:900x506", "c-meatball-sub:900x900", "c-smashed-sausage-hoagie:900x600", "c-chipotle-chicken-thighs:900x900", "c-mushroom-risotto:900x600", "c-mcdonalds-fries:900x900", "c-kofta-beef-bowl:900x890"],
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
12 g chicken bouillon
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
  notes: `About 1 hour. Chuck roast is the budget cut and turns tender when sliced thin; ribeye, strip or skirt also work. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-harissa-wrap", title: "High-protein harissa beef wrap", servings: 3, tags: ["high-protein","quick","lunch","middle-eastern"],
  ingredients: `# Harissa meat
450 g lean ground beef or lamb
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
  notes: `About 45 minutes. A large skillet works if you have no wok; cook in batches so the pan stays hot. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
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
  notes: `About 1 hour. No garam masala? Use curry powder. No fenugreek leaves? Skip them or add extra cilantro. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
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
  notes: `About 20 minutes. The mayonnaise helps the spices cling and cooks away, so you need no extra oil. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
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
4 large flour tortillas (12 inch)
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
  notes: `About 1 hour. Makes 4 burritos with filling left for 2 or 3 more. No rice keeps it higher in protein. No achiote paste? Use chipotles in adobo. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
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
  notes: `About 30 minutes. The original used Shaoxing wine, which is rice wine; this version uses rice vinegar instead. Adapted from a Cook Well recipe by Ethan Chlebowski, who took it from Fuchsia Dunlop's Land of Fish and Rice.` },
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
5 g beef bouillon paste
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
2 g chicken bouillon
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
  notes: `About 45 minutes. Shrimp cook quickly; thinly sliced chicken breast also works. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-crispy-chili-beef", title: "Crispy chili beef", servings: 2, tags: ["asian","chinese","dinner","high-protein"],
  ingredients: `# Beef
400 g steak of choice (about 1 lb)
1 egg, beaten
About 40 g cornstarch, enough to coat
10 g sesame oil
5 g light soy sauce
3 g salt
2 g white pepper
1 g MSG
Neutral oil, for frying
# Aromatics
Chili pepper of choice, sliced, to taste
2 to 3 cloves garlic, minced
1 inch knob of fresh ginger, minced
# Stir-fry sauce
50 g ketchup
50 g rice vinegar
50 g honey
20 g light soy sauce
10 g dark soy sauce
# To serve
Cooked rice
Cilantro and chili flakes, to garnish`,
  steps: `# Rice and sauce
Start the rice so it is ready when the beef finishes. Mix all the sauce ingredients until smooth, then taste and adjust.
# Beef
Slice the beef thinly across the grain into bite-sized pieces. In a large bowl, mix it with the beaten egg, salt, soy sauce, sesame oil, white pepper and MSG until evenly coated and sticky.
Toss with a few spoonfuls of cornstarch, adding more as needed to coat most of the pieces. Some dry spots and some wet spots will form, which is what you want: the uneven texture makes crispy, craggly edges.
# Fry
Fill a wok or pan with an inch or two of neutral oil and heat over medium-high to 176 C (350 F).
Fry the beef in batches for 3 to 5 minutes until crispy and cooked through, keeping the pieces in a single submerged layer. Drain on a wire rack or paper towels.
# Aromatics and sauce
Pour off most of the oil, leaving a thin layer. Over medium-high heat, sauté the chili, garlic and ginger for about 1 minute until fragrant.
Add the sauce and simmer until it reduces, thickens and starts to caramelize. Return the beef and toss until the sauce clings to every piece.
# Serve
Serve over rice, with cilantro and chili flakes if you want more heat.`,
  notes: `About 45 minutes. Serves 2 to 3. Chuck, ribeye, flank, skirt, flatiron, sirloin or top round all work, sliced thin across the grain. The sauce is 1 part tomato base, 1 part sweet, 1 part sour and half a part salty, so swap honey for sugar or hoisin, or rice vinegar for lime juice, and adjust by taste. Bell pepper, jalapeño or fresno give mild heat; bird's eye or Thai chilies give more. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-risotto-milanese", title: "Risotto Milanese", servings: 2, tags: ["italian","dinner"],
  ingredients: `# Aromatic base
1 shallot, minced
28 g butter
100 g broth with 1 tbsp lemon juice, in place of white wine
# Rice and cooking liquid
120 g arborio rice
360 g broth (chicken or vegetable)
# Flavor
A pinch of saffron (0.25 g)
A splash of water, to bloom the saffron
40 g parmesan (parmigiano reggiano), grated
A knob of butter, to finish
Salt, to taste`,
  steps: `Melt the butter in a wide pan over medium heat and sauté the shallot for 1 to 2 minutes until softened and fragrant.
Add the rice and cook until every grain is coated with fat and lightly toasted.
Pour in the extra broth and lemon juice to deglaze the pan and reduce until mostly evaporated.
Add about 80% of the 360 g broth and keep the rest for adjusting the texture. Bring to a simmer over medium-high heat, stir to free anything stuck, then turn the heat to low. Simmer, stirring occasionally, for about 20 minutes until most of the liquid is absorbed.
Meanwhile, soak the saffron in a little water so it blooms. Grind it first or use warm water for a stronger infusion.
Test the rice. Add more broth as needed and keep simmering until the risotto is the consistency you like. When it is close, stir in the saffron water to color and flavor the whole pot.
Stir in the parmesan and a knob of butter until creamy and glossy. Season with salt, adjust the texture with extra broth, butter or cheese, and serve warm.`,
  notes: `About 50 minutes. Serves 2 to 4. You do not need to stir constantly: the risotto thickens as it simmers and gets body from the cheese and butter at the end. Any lightly seasoned broth works, even water. The original deglazed with white wine; this version uses broth and lemon juice instead. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-cacio-e-pepe", title: "Cacio e pepe (the foolproof way)", servings: 4, tags: ["italian","dinner","vegetarian","budget"],
  ingredients: `# Cornstarch gel
150 g water
10 g cornstarch
# Cheese and black pepper sauce
100 g parmesan, finely grated
150 g pecorino romano, finely grated
15 g olive oil
Freshly cracked black pepper, to taste
# Pasta
450 g spaghetti (a full package), bronze cut
Salt, for the pasta water
Extra pecorino romano and black pepper, to garnish`,
  steps: `# Gel
Whisk the cornstarch into the water in a small saucepan until no clumps remain. Heat on low, whisking, until just below a simmer (82 C / 180 F) and the mixture thickens. Turn off the heat and set aside.
# Sauce
Put the cheeses, olive oil and plenty of cracked pepper in a blender or food processor. Pulse once or twice, pour in all of the gel, and blend into a thick, stable emulsion.
Use it right away, or keep it in the fridge for 3 to 5 days. It makes enough to dress a full 450 g (1 lb) package of dried spaghetti.
# Pasta
Boil the pasta in well-salted water until just under al dente. Save a cup of the pasta water before draining.
In a second pan with the heat off, mix about 2 heaping spoonfuls of sauce per serving with a splash of pasta water. Add the hot pasta and fold everything together.
Turn the heat to medium-low and bring it up slowly while tossing. It can reach a light simmer without breaking. Add more sauce if you need more volume, or a splash of pasta water if it is too tight, until it is creamy and coats every noodle.
Serve right away on a warm plate with more pecorino and pepper.`,
  notes: `About 45 minutes. Serves 4 to 6. The cornstarch gel keeps the sauce from breaking or going stringy, which the traditional three-ingredient version can do. Bronze-cut pasta is rougher and releases more starch, so the sauce clings better. Make smaller portions at a time so you control the texture and eat it warm. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-pasta-alla-checca", title: "Pasta alla checca", servings: 2, tags: ["quick","italian","vegetarian","budget"],
  ingredients: `# Pasta
227 g spaghetti (1/2 lb)
Salt, for the pasta water
# Sauce
454 g ripe tomatoes, assorted (1 lb)
113 g fresh mozzarella (1/4 lb)
45 g olive oil
10 fresh basil leaves, torn
A spoonful of chopped fresh oregano
A spoonful of chopped fresh thyme
Salt and black pepper`,
  steps: `Boil the spaghetti in generously salted water until al dente, 1 minute less than the package says. Save a little of the pasta water.
Meanwhile, chop the tomatoes small and put them in the bowl you will serve from. Sprinkle with salt, add the oregano and thyme (dried works if you cannot find fresh) and mix.
Heat the olive oil in a small pan over medium heat. After a few minutes of salting, pour the excess liquid off the tomatoes, then add the torn basil and a few sprinkles of pepper.
Take the oil off the heat as soon as it starts to smoke and pour it over the tomatoes and herbs to bloom their flavor. Mix well.
Drain the pasta and toss it with the tomatoes, adding a little pasta water if needed. Adjust the salt.
Toss in the mozzarella, cover the bowl for 1 minute so it softens, and serve right away.`,
  notes: `About 15 minutes. Serves 2 to 4. Fettuccine or linguine work in place of spaghetti. Use really fresh, juicy tomatoes (heirloom, cherry or roma); this is best in peak tomato season. Adapted from a Cook Well recipe by Ethan Chlebowski, who took it from Giuliano Hazan's The Classic Pasta Cookbook.` },
{ id: "c-gochujang-chicken-bowl", title: "Gochujang chicken stir-fry bowl", servings: 2, tags: ["asian","korean","dinner","high-protein","lunch"],
  ingredients: `# Aromatic ground chicken
450 g ground chicken (1 lb)
A pinch of salt
10 g neutral oil
1 shallot, thinly sliced
1 to 2 Thai chilies, thinly sliced (optional)
# Gochujang stir-fry sauce
10 g gochujang
10 g light soy sauce
5 g dark soy sauce
15 g rice vinegar
# Rice and garnishes
Cooked jasmine rice
Kewpie mayonnaise, to drizzle
Scallions, thinly sliced
Pickled ginger`,
  steps: `Start the jasmine rice so it is ready when everything else is done. Thinly slice the shallot and chilies. Stir the gochujang, light soy sauce, dark soy sauce and rice vinegar until smooth.
Heat a wok or large skillet over medium-high heat with a drizzle of oil (about 5 g). Add the chicken and a pinch of salt, press it into an even layer and sear undisturbed for about 3 minutes until deeply browned underneath.
Flip, break it into smaller crumbles and keep searing until nearly cooked through.
Push the chicken to one side, add another 5 g of oil, and sauté the shallot and chilies for 1 to 2 minutes until softened and fragrant. Stir them into the chicken.
Pour in the sauce, let it simmer for about 30 seconds, then stir-fry for 1 to 2 minutes until it reduces slightly and coats the chicken in a glossy glaze. Make sure the chicken is cooked through.
Spoon the chicken over rice, drizzle with kewpie mayo, and top with the scallions and pickled ginger.`,
  notes: `About 45 minutes. Serves 2 to 3. Ground beef or turkey also work with the same sauce and method. No gochujang? Mix sriracha or another chili paste with a little miso or sugar. Regular soy sauce can replace both the light and the dark. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-banh-mi-bowl", title: "Banh mi rice bowl", servings: 2, tags: ["asian","vietnamese","dinner","high-protein","lunch"],
  ingredients: `# Marinated chicken
700 g boneless, skinless chicken thighs (about 1.5 lb), thinly sliced
3 cloves garlic, minced
15 g soy sauce
15 g fish sauce
10 g rice vinegar
10 g honey or sugar
A pinch of chili flakes
Neutral oil, for searing
# Spicy pickled carrots
2 to 3 carrots, julienned
1 jalapeño, sliced
100 g rice vinegar
100 g water
8 g sugar
4 g salt
# Sriracha mayo
1 part kewpie mayonnaise
1 part sriracha
A squeeze of lime juice, to taste
# Rice and toppings
Cooked jasmine rice
Cucumber, sliced
Cilantro, chopped`,
  steps: `# Marinate
Slice the chicken into thin strips and mix with the garlic, soy sauce, fish sauce, rice vinegar, honey and chili flakes until evenly coated. Cover and refrigerate while you prepare the rest.
# Pickle
Cut the carrots into thin matchsticks and the jalapeño into thin slices, and put both in a heatproof jar or bowl.
Bring the vinegar, water, sugar and salt just to a simmer, stirring until dissolved. Pour it over the vegetables and let them cool. They taste good after 20 to 30 minutes and keep improving.
# Rice and sauce
Cook the jasmine rice. Stir equal parts kewpie mayo and sriracha with a squeeze of lime juice until smooth, and adjust to taste.
# Chicken
Heat a large skillet over medium-high heat with a little oil and spread the marinated chicken in an even layer. It will release moisture and steam at first; keep cooking until the liquid evaporates, then stir now and then as it browns and the edges caramelize. Cook until done through.
# Assemble
Divide the rice among bowls and top with the chicken, pickled carrots and jalapeños, cucumber and plenty of cilantro. Finish with a generous drizzle of the sriracha mayo.`,
  notes: `About 1 hour. Serves 2 to 4. The original used pork loin; this version uses chicken thighs, and the marinade also works with chicken breast, beef, tofu or shrimp. Slice the meat thin so it cooks quickly. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-chicken-potato-bowl", title: "Ground chicken and crispy potato bowl", servings: 2, tags: ["high-protein","dinner","budget"],
  ingredients: `# Crispy potatoes
2 russet potatoes
2 g salt
2 g smoked paprika
2 g garlic powder
20 g neutral oil
# Homemade ground chicken
500 g chicken breasts (about 2)
5 g salt
4 g cumin
4 g chili powder
# Toppings
60 g grated low-moisture mozzarella per serving
30 g yogurt sauce per serving (2 parts plain or Greek yogurt to 1 part mayonnaise, seasoned and thinned with water, vinegar or lemon)
Shredded lettuce
Pico de gallo
Pickled onions`,
  steps: `# Potatoes
Dice the potatoes, cover with cold water, add a sprinkle of salt and bring to a boil. Boil until mostly tender but still holding their shape, then drain well.
# Chicken
While the potatoes boil, cut the chicken into chunks and pulse in a food processor with the cumin, chili powder and salt until it forms a cohesive ground mixture. Do not overwork it or it turns tacky.
# Crisp the potatoes
Toss the drained potatoes in a metal bowl with the garlic powder, smoked paprika, remaining salt and the oil. Roast in an air fryer or preheated oven at 205 C (400 F) for 12 to 18 minutes, shaking once or twice, until deeply golden and crisp.
# Brown the chicken
Heat a large skillet over medium-high heat with a thin layer of oil. Press the chicken into one even layer and sear undisturbed so the bottom browns, then break it up with a spatula and keep searing until cooked through.
# Assemble
Divide the potatoes between two bowls. Top each with about 250 g chicken, the cheese and the yogurt sauce, then add lettuce, pico de gallo and pickled onions or other toppings.`,
  notes: `About 1 hour. Makes 2 bowls. You can buy ground chicken instead of grinding breasts; just mix the seasonings in by hand. Use up whatever creamy sauce and fresh vegetables you have for the toppings. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-chicken-fajita-bowl", title: "Chicken fajita bowl", servings: 2, tags: ["mexican","dinner","high-protein","lunch"],
  ingredients: `# Fajita chicken, peppers and onions
520 g boneless, skinless chicken thighs (about 1.3 lb)
4 g salt
3 g cumin
3 g chili powder
2 g chicken bouillon
1/2 bell pepper, chopped
1/4 onion, chopped
# Homemade beans
110 g dried black beans (1/4 lb)
Enough water to cover
1 g salt
1 g cumin
1 clove garlic, minced
1/2 jalapeño, minced
10 g cooking oil
# Simple Mexican rice
180 g white rice
250 g water
1/8 onion, minced
1/2 roma tomato, minced
10 g cooking oil
2 g salt
# To serve
About 60 g low-fat sour cream per serving
Shredded lettuce
Cilantro`,
  steps: `# Beans
Cover the dried beans with plenty of water, bring to a boil and season with salt. Reduce to a gentle simmer and cook for about 1 1/2 hours until tender. Short on time? Use two cans of drained, rinsed black beans and skip to the finishing step.
# Chicken
Trim the excess fat from the thighs and cut them into bite-size pieces. Mix with the salt, cumin, chili powder and bouillon and refrigerate while you do the rest.
# Rice
Heat the oil in a skillet over medium heat and sauté the onion and tomato for 2 to 3 minutes until softened. Stir in the rice and toast until it smells nutty and changes color slightly.
Move everything to a rice cooker with the water and salt and cook for about 25 minutes, or cover and simmer on low on the stove until tender. Fluff with a fork.
# Sear
Heat a large skillet or griddle over medium-high heat with a thin layer of oil. Spread out the chicken, put the bell pepper and onion on top, and let everything brown before stirring. Cook until the chicken is cooked through and the vegetables are tender with a little char.
# Finish the beans
Heat the oil in a skillet over medium heat, add the cumin and let it bloom for about 30 seconds. Stir in the garlic and jalapeño briefly, then add the cooked beans (without their liquid) and toss until coated and hot. Adjust the salt.
# Assemble
Divide the rice among bowls and top with the beans, then the fajita chicken, peppers and onions. Finish with lettuce, cilantro and a dollop of sour cream.`,
  notes: `About 2 hours with dried beans, much less with canned. Serves 2 to 3. A bowl instead of tortillas makes it higher in protein and easy to reheat. Toasting the rice keeps the grains separate and gives Mexican rice its aroma. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-beef-yellow-rice-bowl", title: "Beef and yellow rice bowl", servings: 2, tags: ["high-protein","dinner","lunch","budget"],
  ingredients: `# Seasoned beef
450 g 93/7 ground beef (1 lb)
4 g salt
2 g aleppo pepper
2 g granulated garlic
# Yellow rice
180 g white rice
250 g water
5 g chicken bouillon powder
1 g dried oregano
1 g turmeric
1 clove garlic, crushed
# Dill yogurt sauce
150 g low-fat sour cream
50 g mayonnaise
50 g water
4 g dried dill
A splash of vinegar, to taste
# Toppings
Pickled onions
Cilantro, chopped`,
  steps: `Combine the rice, water, bouillon, oregano, turmeric and crushed garlic in a rice cooker or saucepan. Steam in the rice cooker, or simmer covered on the stove, until the rice is cooked and the water is absorbed. Fluff with a fork.
Meanwhile, heat a large skillet over medium-high heat until hot. Add the beef, salt, Aleppo pepper and granulated garlic and break it into small crumbles as it sears, until well browned and cooked through. Set aside.
Stir the sour cream, mayonnaise, water, dill and a splash of vinegar until smooth. Add more vinegar for tang, or more water to thin it.
Divide the rice among bowls or meal prep containers and top with the beef, pickled onions and cilantro. Finish with a generous spoonful of the dill sauce.`,
  notes: `About 40 minutes. Serves 2 to 3, with some leftovers and extra sauce for other meals. Adjust the richness of the sauce with the mayo, and the flavor with other herbs or spices. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-southwest-chicken-bowl", title: "Southwest chicken grain bowl", servings: 2, tags: ["mexican","dinner","high-protein","lunch"],
  ingredients: `# Spiced chicken breast
1/2 chicken breast (180 g)
2 g salt
A sprinkle of chili powder
A sprinkle of cumin
Cooking oil, for searing
# Creamy dressing
40 g plain yogurt
40 g mayonnaise
A squeeze of hot sauce
A sprinkle each of onion powder, garlic powder and Mexican oregano
# Corn elote mix
50 g corn, fresh or frozen
A spoonful of queso fresco
A sprinkle of ground coriander
# Bowl
200 g cooked brown rice (about 1 cup)
50 g black beans (about 1/4 cup)
1/2 avocado, sliced
1/4 bell pepper, chopped
Lime juice, to taste`,
  steps: `Start the brown rice. While it cooks, prep the rest.
Butterfly the chicken breast to an even, flat thickness. Salt all sides, then coat generously with the chili powder and cumin.
Heat a pan or griddle over high heat until smoking, add enough oil to coat, and sear the chicken undisturbed for a few minutes until deeply browned. Flip and sear the other side until it has a crust and reaches 68 C (155 F) inside. Set aside.
If using frozen corn, microwave it to warm it. Mix with the coriander and crumbled queso fresco and adjust to taste.
Whisk the yogurt, mayonnaise, hot sauce, garlic powder, onion powder and oregano until smooth, and adjust to taste.
Layer rice in a bowl and season with a squeeze of lime. Slice the chicken into the center and surround with the avocado, black beans, bell pepper and corn mix, then add a few dollops of dressing.`,
  notes: `About 45 minutes. Serves 2. Customize the protein, toppings and sauce. Use rice, beans or any grain or legume as the base. Sour cream or even buttermilk can replace the yogurt. Good with tortilla chips. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-french-omelette", title: "Classic French omelette", servings: 1, tags: ["breakfast","quick","vegetarian","budget"],
  ingredients: `3 eggs
14 g butter
1 g kosher salt
Chives, to garnish`,
  steps: `Crack the eggs into a bowl, add the salt and whisk vigorously with a fork. Pre-salting does not make the eggs tough; it may help them hold moisture.
Heat a nonstick pan over medium-high heat and add the butter. When it is melted and lightly bubbling, pour in the eggs. Immediately whisk with a rubber spatula or fork in one hand while shaking the pan with the other for 30 to 40 seconds, until the curds begin to set. Constant agitation keeps the proteins from setting and gives a creamy, even mass of curds.
Push the curds into a rough disk and let the bottom set for 5 to 10 seconds.
Shake the pan to loosen the bottom and tilt it about 30 degrees. With the fork, roll the side closest to you about halfway up the omelette, then keep rolling slowly. At the far end of the pan, bump the back of the handle so the omelette jumps to the edge.
Hold the pan handle palm up, steady a plate with your other hand and tip the omelette out seam side down. Tuck in the edges if it is misshapen. Rub a little butter on the outside, sprinkle with chives and serve.`,
  notes: `About 15 minutes. Makes 1 omelette. Use an 8 to 10 inch nonstick pan in good condition; if it tends to stick, use more butter. Expect a few failures while you learn. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-spicy-egg-sandwich", title: "Spicy egg, beef bacon and cheese sandwich", servings: 1, tags: ["breakfast","quick"],
  ingredients: `7 g butter
2 eggs
2 slices beef bacon
1 English muffin
1 slice cheese
Hot sauce, to taste`,
  steps: `Turn the oven to broil and toast the English muffin until brown. Fry the bacon in a skillet or bake it in the oven.
Whisk the eggs. Swirl the butter around a non-stick pan over medium-high heat so it is evenly coated, add the eggs and scramble, letting them rest until bubbly, then swirl until they reach the consistency you like.
Put the egg on one half of the muffin and top with the bacon and cheese. Return it to the oven for a few minutes to melt the cheese if you like. Spread hot sauce on the other half and close the sandwich.`,
  notes: `About 20 minutes. Makes 1 sandwich. The original used pork bacon; this version uses beef bacon (turkey bacon also works). Any hot sauce works, and the original used a smoky habanero one. Leave it out for a mild version. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-sausage-gravy-biscuits", title: "Sausage gravy and biscuits", servings: 4, tags: ["breakfast","american"],
  ingredients: `# Cream biscuits
150 g self-rising flour
150 g heavy cream, plus more for brushing
Chives, finely cut, to garnish
# Sausage gravy
15 g butter
220 g breakfast sausage (beef or chicken)
1/4 onion, diced
20 g all-purpose flour
240 g whole milk
Salt and black pepper`,
  steps: `# Biscuits
Heat the oven to 232 C (450 F). Put the self-rising flour in a bowl and slowly stir in the cream until a cohesive but lumpy dough forms, without overmixing.
Turn it out onto the counter and roll to roughly a 6-inch square. Fold the right third to the center, then the left third over it, flatten, and repeat once more. Roll to a 6-inch square again and cut into four biscuits.
Set the biscuits on a parchment-lined baking sheet, brush with cream or butter, and bake for 10 to 12 minutes until lightly golden.
# Gravy
Meanwhile, heat the butter in a cast-iron skillet until foaming. Add the sausage and cook it through, then add the onion for another 2 minutes. Stir in the flour for 1 to 2 minutes to make a roux.
Slowly pour in half the milk, stirring, and bring it to a simmer. Add the rest and keep stirring until thickened. Taste and season with salt and pepper.
# Serve
Spoon the gravy over the biscuits and garnish with chives or parsley.`,
  notes: `About 30 minutes. Serves 4. Folding the dough creates layers that bake up flaky and tall. Breakfast sausage is usually pork, so use beef or chicken breakfast sausage. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-bec-bagel", title: "Beef bacon, egg and cheese bagel", servings: 1, tags: ["breakfast","quick"],
  ingredients: `1 bagel
2 eggs, scrambled
2 to 4 slices beef bacon
1 slice cheese
Butter, for the eggs
Hot sauce or another condiment, optional`,
  steps: `Fry 2 to 3 slices of bacon in a hot pan until as crisp as you like and set aside.
Whisk the eggs. Heat a pan over medium heat, melt some butter, and cook the eggs to your preferred doneness.
Slice the bagel and lay the cheese on the bottom half, then the bacon and eggs. Add hot sauce or any condiment before closing the sandwich.
Optionally wrap it in foil or parchment to compress it and let it steam and soften. Eat warm.`,
  notes: `About 25 minutes. Makes 1 sandwich. Pork bacon is replaced with beef bacon; a sausage patty also works, or skip the meat. A plain or sesame bagel is classic, and any melting cheese works, though American cheese is what New York bodegas use. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-cream-cheese-bacon-tomato", title: "Cream cheese, beef bacon and tomato breakfast sandwich", servings: 1, tags: ["breakfast","quick"],
  ingredients: `1 English muffin
2 slices thin-sliced beef bacon
1 heirloom tomato slice, 1/2 inch (1 to 2 cm) thick
Cream cheese, to taste`,
  steps: `Cook the bacon low and slow in a skillet or a 176 C (350 F) oven until the fat has rendered and it is really crisp; check after 10 minutes and flip if needed. Thin-cut bacon matters for the texture. Drain on a wire rack or paper towel.
Slice the tomato 1 to 2 cm thick. Split the English muffin and toast both halves until warmed through.
Spread a thin layer of cream cheese on the inside of each half. Add the crispy bacon and the tomato slice to the bottom half, close the sandwich and eat warm.`,
  notes: `About 20 minutes. Makes 1 sandwich. With only four ingredients, buy the best you can: ripe summer heirloom tomatoes and bakery-quality English muffins. For extra-crispy bacon, cook it low and slow on a baking tray without a rack so it cooks in its own fat. Pork bacon is replaced with beef bacon. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-hash-browns", title: "Make-ahead crispy hash browns", servings: 6, tags: ["breakfast","vegetarian","budget"],
  ingredients: `4 to 5 russet potatoes
8 g cornstarch
Neutral oil, for frying
Salt, to taste`,
  steps: `# Grate and dry
Peel the potatoes and rinse them. Grate them into a large bowl with a box grater. Rinsing the grated potato is optional; it gives a lighter color but made no difference to taste or texture in testing.
Tip the potatoes onto a clean towel, gather the four corners and twist as tightly as you can to wring out the water. The drier they are, the crisper they get. Spread them over the towel to dry for a few more minutes.
# Par-fry
Set a wok or cast-iron skillet over low heat with about 2 inches of oil and bring it to 93 to 98 C (200 to 210 F). Fry the potatoes for 6 minutes, stirring occasionally.
Set a metal strainer over a heatproof bowl and pour the potatoes and oil into it. Save the oil for next time once it cools.
# Mix and shape
Move the potatoes to a large bowl and add a large sprinkle of salt and the cornstarch, which helps them hold together and crisp. Mix with a spatula, roughing up the surface a little, and let it cool until you can handle it.
Line a baking sheet with parchment. Squeeze about 100 g of the mixture into a compact mass with no air pockets, or it will fall apart, then shape it into a rectangle about 10 x 6 x 2 cm (4 x 2.5 x 0.5 inches). You should get about 6. Freeze on the sheet for at least 2 hours, then move to a freezer bag or container for up to 2 to 3 months.
# Cook from frozen
Deep fry: heat 1 to 2 inches of neutral oil to 176 C (350 F) and fry 2 to 3 at a time, straight from the freezer, for about 5 minutes until golden and crispy.
Shallow fry: heat peanut oil to about 176 C (350 F) in a cast-iron skillet, halfway up the thickness of the hash browns. Fry until just barely browning on one side (2 to 3 minutes), flip and brown the other side, then repeat once more until evenly browned, basting with the hot oil. About 6 to 8 minutes in total.
Bake: preheat the oven to 232 C (450 F), or 218 C (425 F) for convection or an air fryer. Heat an oiled baking sheet in the oven for 5 minutes, add the frozen hash browns and bake 10 to 15 minutes, then flip and bake another 5 to 10 minutes.
Salt them as soon as they finish cooking and eat warm.`,
  notes: `About 2 hours 15 minutes, mostly hands-off. Makes about 6. Use starchy russets; waxy potatoes make a dense hash brown that does not crisp. Freezing sets the starch that gelatinized during the par-fry, which turns into the crust. Deep frying is crispiest, shallow frying is fastest, and baking is easiest in bulk. Use plain vegetable oil, not beef tallow. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-chorizo-breakfast-burrito", title: "Cheesy chorizo breakfast burrito", servings: 1, tags: ["breakfast","mexican","quick"],
  ingredients: `1 large flour tortilla (12 inch)
110 g beef chorizo (about 1/4 lb), or a spicy beef sausage
2 eggs
20 g grated cheddar
6 to 8 frozen tater tots
10 g butter, for the eggs
20 g low-fat sour cream
Salsa verde, to serve`,
  steps: `Cook the tater tots by the package directions (an air fryer or convection oven is crispiest) while you prep the rest.
Sear the chorizo in a saucepan over medium heat until well browned and cooked through, breaking it up with a spatula or potato masher until crumbled. Take it out of the pan, leaving the fat behind. Grate the cheese and beat the eggs.
Top up the fat with a pad of butter if needed, return to medium heat and add the eggs. Let them set, then shimmy the pan and push through the curds with a spatula to make large folds. Mix in the chorizo and cheese, lay the tortilla on top of the pan to steam and soften, and turn off the heat.
Spread a thin layer of sour cream (and salsa if you like) on the warm tortilla, then add the tots and the egg mixture and finish with more sour cream and salsa. Roll tightly, wrap in foil if you like, and eat.`,
  notes: `About 25 minutes. Makes 1 burrito. The original used pork-based Mexican chorizo; use beef chorizo or a spicy beef sausage instead, and a tortilla. Frozen hash browns or fries work in place of tater tots, which stay crisp and soak up extra moisture. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-scrambled-eggs", title: "Perfect scrambled eggs", servings: 1, tags: ["breakfast","quick","vegetarian","budget"],
  ingredients: `4 eggs
20 g butter
Salt, to taste
Black pepper, to garnish
Chives, finely chopped, to garnish`,
  steps: `Whisk the eggs with a pinch of salt until completely broken down, with no streaks of white left.
Melt the butter in a pan over low heat and swirl it once to coat. It should not be bubbling, which would mean the pan is too hot.
Pour in the eggs and stir slowly with a spatula as the curds form: stir more often for smaller curds, less often for larger ones.
Just before they reach the texture you want, take the pan off the heat and let the residual heat finish them. Return it to the heat for a few seconds if needed.
Serve with a few cranks of black pepper and the chives.`,
  notes: `About 10 minutes. Serves 1 to 2. Curd size and texture depend on cooking temperature, how heat is applied, agitation and added ingredients such as extra butter or creme fraiche. Low heat and slow stirring give soft, small to medium curds. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-grilled-chicken-deluxe", title: "Grilled chicken deluxe sandwich", servings: 2, tags: ["lunch","high-protein"],
  ingredients: `# Lemon herb grilled chicken
2 chicken breasts
1 clove garlic, minced
Zest of 1/2 lemon
A spoonful of mayonnaise
A pinch of thyme
A sprinkle each of salt and black pepper
# Sandwich
2 brioche buns
2 to 4 slices beef bacon
2 slices colby jack cheese
Lettuce
Tomato, sliced
Pickled onions
# Honey mustard bbq sauce
20 g mayonnaise
20 g barbecue sauce
10 g honey
10 g dijon-style mustard
A few sprinkles of black pepper
A pinch of salt`,
  steps: `Butterfly each chicken breast and cut it into two pieces (one slightly larger for the sandwich). Mix with the mayonnaise, lemon zest, thyme, pepper, salt and garlic until evenly coated.
Sear the chicken on a medium-hot griddle or cast-iron pan for 3 to 4 minutes per side until browned and 150 to 155 F (about 68 C) inside. Rest for 5 minutes before serving. Cook the bacon meanwhile.
Stir all the sauce ingredients together. Extra keeps in the fridge for other sandwiches and wraps.
Prepare the lettuce, tomato and cheese, and toast the buns on the griddle.
Spread sauce on the toasted bun and layer the lettuce, tomato, pickled onions, chicken, bacon and Colby jack, then add more sauce on top.`,
  notes: `About 35 minutes. Serves 2. The mayo marinade is an emulsion that helps the spices stick and brown without leaving a mayo flavor. Chicken thighs work too, as long as you cook them long enough to render the fat and connective tissue. Pork bacon is replaced with beef bacon. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-steak-lettuce-wraps", title: "Steak lettuce wraps", servings: 1, tags: ["quick","high-protein","dinner","lunch"],
  ingredients: `# Steak
227 g flank, skirt or flatiron steak (1/2 lb)
3 g salt (1%)
Cooking oil, for searing
# Citrus vinaigrette
60 g neutral oil
25 g lime juice, in place of ponzu
15 g soy sauce
5 g sesame oil
Zest of 1 lime
1 clove garlic, minced
# To serve
Bib lettuce, whole leaves
Toasted sesame seeds`,
  steps: `Salt the steak all over and let it rest while you preheat a sauté pan over medium-high heat.
Add a drizzle of oil to the hot pan, add the steak and sear for several minutes until a brown crust forms, then flip and sear the other side. Remove it when it is cooked to your liking; the original pulls it when the middle reaches 57 C (135 F).
Mix all the vinaigrette ingredients in a small bowl until emulsified, then taste and adjust the seasoning.
Slice the steak thinly against the grain. Pour over about half the dressing, sprinkle with sesame seeds and toss with a fork.
Lay out several lettuce leaves and add the sliced steak to the lettuce cups.`,
  notes: `About 30 minutes. Serves 1 to 2. The steak is a vessel for the citrusy, garlicky dressing, and any citrus works. It is also good over rice instead of lettuce. Ponzu can contain mirin, so this version uses fresh lime juice in its place; add a splash more soy sauce if you want it saltier. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-pickled-onions", title: "Pickled onions", servings: 4, tags: ["vegetarian","budget","quick"],
  ingredients: `Red onions, thinly sliced (enough to fill a jar)
1 part vinegar (distilled white or rice vinegar)
1 part water
A big pinch of salt (about 2% of the liquid by weight)`,
  steps: `Slice the red onions very thinly from root to stem and pack them into a jar.
Add equal parts vinegar and water to a pot, enough to submerge the onions in the jar, with a big pinch of salt (2% by weight if you want to measure). Bring to a boil, then turn off the heat.
Pour the hot liquid over the onions until they are completely submerged or the jar is full. Cover and refrigerate for at least 2 hours before serving. The pink color deepens the longer they sit, so keep them in the fridge and put them on everything.`,
  notes: `About 15 minutes, plus 2 hours in the fridge. Any vinegar works, but a neutral, clear one like distilled white or rice vinegar will not change the color or flavor. Lime juice works too, though citrus juice oxidizes within a few days. Shallots come close to red onions, and the same method works for other onions and vegetables. Add chilies for heat, a little sugar for sweetness, or any spices and herbs. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-jalapeno-chopped-cheese", title: "Jalapeño chopped cheese with lime crema", servings: 1, tags: ["quick","dinner","high-protein","american","lunch"],
  ingredients: `# Beef and cheese
180 g ground beef (1/3 lb)
A sprinkle of salt
A sprinkle of MSG
1/4 onion, diced
A handful of pickled jalapeños, diced
1 slice low-fat American cheese
A handful of grated cheddar
# Lime crema
1 part mayonnaise
1 part low-fat sour cream (20 g)
1/2 part lime juice (10 g)
# Bread and toppings
1 hoagie roll
Lettuce, thinly sliced
Tomato, thinly sliced and salted`,
  steps: `Mix the mayonnaise, sour cream and lime juice in a bowl, then adjust with more seasoning or lime juice.
Set a pan or griddle over medium heat and add the ground beef. Sprinkle with salt and an optional pinch of MSG. Sear for 1 to 2 minutes for some color, then lay the onions on top and start breaking everything up with a spatula.
After about 2 more minutes, when the beef and onions are mostly browned, add the cheese and jalapeños over the top.
While the beef finishes, slice open the roll and spread some lime crema inside. Lay the bread on top of the meat and cheese to steam, melt and crisp for a minute, then flip it all with a spatula so the roll is on the bottom and the meat and cheese on top.
Top with shredded lettuce and a few slices of salted tomato. Add another dollop of sauce if you like; there will be some left over.
Wrap the roll tightly in foil and parchment so it steams like a bodega sandwich, then slice it open and eat.`,
  notes: `About 25 minutes. Makes 1 hoagie. Part of a series of chopped cheese riffs that change the flavor or lighten the base. A fattier ground beef gives a juicier sandwich, and other condiments and toppings work fine. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-pambazo", title: "Pambazo", servings: 2, tags: ["mexican","dinner","lunch"],
  ingredients: `# Sandwich
2 sturdy bread rolls (pambazo, bolillo, brioche or a sturdy burger bun)
227 g beef chorizo (1/2 lb)
1 yukon gold potato, diced
Neutral oil, for searing the bread
# Guajillo chile sauce
4 to 6 guajillo chiles
2 cloves garlic
250 g chicken broth
Salt, to taste
# Toppings
Shredded lettuce
Cotija cheese
Pickled onions
Salsa verde`,
  steps: `# Chile sauce
Heat water in a kettle or pan. Snip the tops off the chiles and remove the seeds. Toast the chiles in a hot pan for 10 to 15 seconds, turning constantly so they do not burn. Move them to a bowl, pour the hot water over them and soak for 10 minutes until soft.
Blend only the chiles with the garlic and chicken broth until completely smooth, then strain through a metal strainer to remove seeds and skin. Taste, add salt if needed, and store in an airtight container in the fridge for a few weeks.
# Chorizo and potato
Heat a cast-iron pan over medium heat and add the chorizo so the fat renders out, 2 to 3 minutes. Dice the potato small, add it to the chorizo and sauté for about 8 minutes until the potatoes soften and start to brown. Parboil the diced potato first if you want it to cook faster.
# Bread
Spoon some chile sauce onto a plate and dip the rolls to coat the outside of both halves. Heat a drizzle of oil in a pan over high heat, add the dipped bread and sear both sides, flattening the halves a little with a spatula, until toasted. Turn off the heat.
# Assemble
Put the chorizo and potato on the bottom half of each roll and add a spoonful or two of cotija, salsa, shredded lettuce and pickled onions. Close, slice and eat.`,
  notes: `About 45 minutes. Serves 2. The soaked and seared bread is what makes a pambazo; without the chile sauce soak it is just a torta. The sauce adds a little heat but mostly smoky flavor, and dried ancho chilies make it milder and darker. The original used pork-based chorizo; use beef chorizo and broth. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-spicy-garlic-noodles", title: "Spicy garlic noodles", servings: 2, tags: ["asian","quick","dinner","high-protein","budget"],
  ingredients: `# Noodle sauce
20 g soy sauce
30 g Chinese black vinegar
20 g hoisin sauce
5 g sriracha
100 g water
5 g cornstarch
# Stir-fry base
Ramen noodles, 2 servings
225 g ground turkey (1/2 lb)
1 red bell pepper, thinly sliced
3 cloves garlic, crushed
A sprinkle of red pepper flakes
5 g cooking oil, plus more for the pan
A sprinkle each of salt and MSG
# Garnishes
5 g sesame oil
Sesame seeds
Cilantro, roughly chopped, to taste`,
  steps: `Mix all the sauce ingredients until well combined. It should taste strong but balanced between salty, sweet, sour and slightly spicy. Adjust if needed and set aside.
Boil the ramen noodles by the package directions and drain. Rinse them, then toss with a tiny bit of oil so they do not stick together.
Heat a wok or large pan over medium heat with enough oil to coat the surface. Add the crushed garlic and red pepper flakes and toast for 30 seconds until fragrant.
Turn the heat to high and add the turkey, a sprinkle of salt and a sprinkle of MSG. Crush the meat into fine pebbles with a potato masher as it cooks until browned and slightly crispy, then remove it from the wok.
With the heat still high, add another small drizzle of oil, the bell pepper and a little salt. Stir-fry for about 60 seconds until softened and lightly charred, then return the turkey and lower the heat to medium.
Stir the sauce and pour it around the edge of the wok. As it simmers, the cornstarch thickens it. Add the noodles and toss until well coated. If the sauce is not thick enough, keep tossing for a minute or two until it reduces and clings to the noodles.
Finish with the sesame oil and sesame seeds, and add cilantro or scallions for color and freshness.`,
  notes: `About 30 minutes. Makes 2 large servings. No hoisin? Some sugar works. Use another vinegar, or fish sauce or sambal in place of the soy or sriracha. Any ground meat works, and any vegetable if you slice it thin. Any long stir-fry noodle works too: fresh egg noodles (lo mein or chow mein style) or soaked rice noodles. A large deep skillet works if you have no wok; stir-fry in stages so the pan stays hot and nothing steams. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-meatball-sub", title: "Meatball sub", servings: 2, tags: ["italian","dinner","high-protein","lunch"],
  ingredients: `# Meatballs
225 g ground beef (1/2 lb)
225 g ground lamb (1/2 lb)
30 g panko breadcrumbs
15 g milk
10 g soy sauce
5 g grated parmesan
3 g salt
3 g dried oregano
3 g red pepper flakes
3 g MSG
2 g fennel seeds
1 egg
1 clove garlic, crushed
1 g ground cinnamon
Cooking oil, for searing
# Sauce
800 g whole peeled tomatoes (28 oz can)
60 g butter (1/2 stick)
5 g grated parmesan
2 cloves garlic, peeled
1/2 shallot, peeled
A sprinkle of dried oregano
Salt and a sprinkle of sugar, to taste
A handful of fresh basil, torn
# Bread and toppings
4 slices provolone
2 hoagie rolls
A handful of grated parmesan
A handful of fresh basil, torn
Sliced pepperoncini peppers, to taste`,
  steps: `# Meatballs
Mix all the meatball ingredients except the meat in a bowl. The breadcrumbs should be hydrated by the other ingredients; if they are still dry, add a splash of milk. Add the meat and mix thoroughly until cohesive and lightly tacky.
Divide into 8 balls and roll them into neat spheres with wet hands.
Heat a pan over medium-high heat with a drizzle of oil and arrange the meatballs in it. Sear until browned on the bottom, then rotate, aiming for at least 3 sides well browned. Remove them; they should not be cooked through yet.
# Sauce
Crush or puree the tomatoes with a food mill, blender or your hands (optional). Put the tomatoes, butter, shallot, garlic, parmesan, oregano and salt in a skillet over medium-low heat. Simmer and reduce for about 10 minutes, stirring occasionally.
Taste and adjust with salt and sugar. Take it off the heat, remove the shallot, and stir in the basil.
# Finish the meatballs
Return the sauce to the heat and nestle in the seared meatballs. Simmer for 8 to 10 more minutes, until the meatballs reach 65 C (150 F) inside. Turn off the heat.
# Assemble
Slice the hoagie rolls open, leaving a hinge, and scoop some bread out of the top to make a trough for the meatballs. Spoon sauce on the top and bottom, line up 4 meatballs in each roll and top each line with 2 slices of provolone. Broil on the top oven rack until the cheese melts, or use a kitchen torch.
Top with grated parmesan, basil and sliced pepperoncini, close the rolls, and wrap in paper or foil if you want the sandwich-shop effect.`,
  notes: `About 1 hour. Serves 2. The bread makes or breaks this sandwich, so homemade hoagie rolls are worth it. Lamb adds complexity, but any ratio of ground meat works, including all beef. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-smashed-sausage-hoagie", title: "Smashed Italian sausage hoagie", servings: 1, tags: ["italian","dinner","lunch"],
  ingredients: `1 hoagie roll
180 g beef Italian-style sausage (about 1/3 lb), or ground beef with extra Italian seasoning
1/2 shallot, thinly sliced
2 slices provolone
Marinara sauce, to taste
Pickled onions, to taste
A sprinkle of Italian seasoning`,
  steps: `Flatten and form the sausage into a hoagie patty on a tray or parchment: a cohesive flat rectangle slightly wider and longer than the bread, since it shrinks as it cooks. If you have links, remove the casings first. Spread the sliced shallot over the patty and press it in gently.
Heat a cast-iron pan or griddle over high heat. Flip the patty onto the hot surface, onion side down, like an Oklahoma onion smash burger. You do not need extra oil because the sausage renders its own fat. Let it sear undisturbed for a few minutes until you see light charring.
Flip the patty, reshaping it if it falls apart. Add a few spoonfuls of marinara and the two slices of provolone, which help glue it together. Add a splash of water, cover with a lid, foil or metal bowl, and let the steam melt the cheese and finish cooking everything. Turn off the heat and sprinkle with Italian seasoning.
Warm or toast the roll, split it and spread more marinara inside, then add the cheesy sausage patty. Top with pickled onions, wrap tightly in foil to steam and soften, and eat warm.`,
  notes: `About 30 minutes. Makes 1 sandwich. A way to use up fridge leftovers: a cross between a chopped cheese, an Oklahoma onion smashburger and a meatball sub. The original used pork Italian sausage; use beef Italian-style sausage, or plain ground beef with extra Italian seasoning (or oregano, garlic powder, onion powder and red pepper flakes). Any red sauce or pesto works, and crunchy toppings like pickled banana peppers or shredded lettuce are welcome. Sprinkling spice on the melted cheese helps release its aroma. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-chipotle-chicken-thighs", title: "Chipotle chicken thighs", servings: 6, tags: ["mexican","high-protein","meal-prep"],
  ingredients: `# Chicken
1400 g chicken thighs (about 3 lb)
14 g salt (1%)
Neutral oil, for searing
# Chipotle seasoning
60 g chipotles in adobo, minced (a few spoonfuls)
1 spoonful cumin seeds
1 spoonful garlic powder`,
  steps: `Chop the chicken thighs into even, bite-sized pieces. Season with 1% salt by weight, then add the chipotles (mince them into a paste if chunky), cumin and garlic powder and mix to distribute the seasoning evenly.
Heat a pan over medium-high heat and coat the surface with a thin layer of neutral oil. Add all the seasoned chicken and sear until it begins to cook through, stirring and scraping occasionally. The chicken will release water that mixes with the seasoning to form a sauce.
If it is too watery, raise the heat to reduce the moisture. If the pan is too dry, add a splash of water to deglaze the stuck bits and prevent burning.
When the chicken is cooked and the seasoning clings to each piece, take it off the heat.
Eat it right away, or portion it into airtight containers and keep it in the fridge to use through the week.`,
  notes: `About 30 minutes. Makes about 6 portions (3 lb of thighs). One flavorful protein to use in tacos, sandwiches and bowls all week. Chipotles in adobo give a gentle to medium kick; use fewer, or swap in paprika for a completely mild version. Use whatever seasonings you have, or cook the chicken plain with salt and season it later. Thighs resist overcooking and reheat better than breasts. Use it in tacos, rice bowls, sandwiches or pita wraps all week. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-mushroom-risotto", title: "Mushroom risotto", servings: 2, tags: ["italian","dinner"],
  ingredients: `# Aromatic base
450 g mushrooms (1 lb), chopped
15 g cooking oil
30 g butter
2 cloves garlic, grated
1/2 onion, grated
# Rice and cooking liquid
200 g arborio rice
600 to 800 g broth or water (if using bouillon)
# Finish
40 g parmesan (parmigiano reggiano), finely grated
30 g cold butter, cubed
Salt and black pepper, to taste
Fresh thyme, to garnish`,
  steps: `Heat the oil in a wide pan over high heat, add the mushrooms and sauté until browned on all sides. Remove them from the pan.
Melt 30 g of butter in the same pan, add the grated onion and garlic (or mince them finely) and sauté for 1 to 2 minutes until softened and fragrant. Add the rice and stir until every grain is coated in fat and lightly toasted.
Add about 80% of the broth (check the rice package for risotto ratios), or enough to just submerge the rice and adjust at the end. Bring to a simmer, cover and cook undisturbed for 10 minutes. Stir to check nothing is sticking and add a bit more broth if needed.
Simmer covered for 10 more minutes. Taste a grain to check it is done to your liking, then turn off the heat.
Stir in the remaining 30 g of butter and the parmesan. Add more broth or water until the risotto is the consistency you want. Season with salt and pepper and serve topped with the sautéed mushrooms and thyme.`,
  notes: `About 40 minutes. Serves 2 to 3. For a deeper mushroom flavor, steep dried mushrooms in water or vegetable broth for 30 to 60 minutes and strain it for the cooking liquid; fresh mushrooms will not add enough. Doneness: about 15 minutes for firm, 15 to 20 for tender, 20 to 25 for soft. Loose and pourable is Venetian style; compact and sticky is Piedmont or Milanese style. Carnaroli, Vialone Nano or even Spanish bomba rice work in place of arborio, but long-grain rice is not starchy enough. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-mcdonalds-fries", title: "Homemade fast-food-style french fries", servings: 4, tags: ["vegetarian","budget"],
  ingredients: `6 russet potatoes
15 g vinegar
About 900 g neutral oil, for frying
Salt`,
  steps: `# Boil
Bring a pot of water to a boil. Meanwhile, peel the potatoes and cut them into fries about 1/4 inch (6 mm) thick. Add two large pinches of salt, the vinegar and the potatoes to the boiling water and boil for about 10 minutes, until completely cooked but still firm. Line a baking sheet with paper towels.
Drain the potatoes, spread them on the lined sheet and let them dry for at least 5 minutes. The vinegar keeps the potatoes from going mushy.
# First fry
Heat the oil in a large wok or deep pan to 204 C (400 F). Set up a frying station with the boiled fries on one side and a paper towel-lined baking sheet on the other.
Divide the fries into three small batches and lower each into the hot oil with a spider or slotted spoon. Fry each batch for 50 seconds, timed, then drain on the paper towels.
Let the fries cool for 30 minutes, or freeze them before the second fry. They keep in a ziplock bag or airtight container in the freezer for fries on demand.
# Second fry
Return the oil to 204 C (400 F) over high heat. Lower half of the fries into the oil and fry for 3 to 4 minutes until crisp, lightly golden and floating. Drain into a paper towel-lined metal bowl and salt right away.
Keep the first batch hot and crisp on a wire rack set on a baking sheet in a 93 C (200 F) oven while you fry the second.`,
  notes: `About 45 minutes. Serves 4 to 6. Boiling first washes away surface sugars that would brown instead of crisp, and frying twice bursts and gelatinizes the starch, which sets into a thicker crust on the second fry. Use plain vegetable oil rather than beef tallow. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-kofta-beef-bowl", title: "High protein kofta beef bowl", servings: 4, tags: ["middle-eastern","high-protein","dinner","meal-prep"],
  ingredients: `# Kofta beef
450 g 93/7 ground beef (1 lb)
75 g onion (about 1/8)
A handful of parsley
5 g cumin
2 g ground coriander
A sprinkle of ground allspice (about 2 berries)
4 g salt (1%)
# Yellow rice
250 g basmati rice
350 g water
5 g chicken bouillon powder
A pinch of aleppo pepper
A pinch of turmeric
2 whole cloves
# Dill yogurt sauce
150 g Greek yogurt
50 g mayonnaise
5 g dried dill
5 g granulated garlic
3 g black pepper
A splash of pickle juice, to thin
# Toppings
Lettuce, shredded
Tomatoes, chopped
Feta, crumbled
Pickled onions`,
  steps: `# Rice
Combine the rice, water, bouillon powder, turmeric, whole cloves and Aleppo pepper in a rice cooker or saucepan. Steam in the rice cooker, or simmer covered on the stove, until the rice is cooked through and the water is absorbed. Fluff with a fork.
# Beef
Meanwhile, heat a large skillet over medium-high heat until hot. Add the ground beef, salt, onion, parsley and spices and break it into small crumbles as it sears, until well browned and cooked through. Remove from the heat and set aside.
# Sauce
Stir the Greek yogurt, mayonnaise, a splash of pickle juice, dried dill, garlic and black pepper until smooth. Thin with a little extra water or pickle juice if needed, then taste and adjust the seasoning.
# Assemble
Shred the lettuce, dice the tomatoes, crumble the feta and have the pickled onions ready. Divide the rice among bowls or meal prep containers and top with the kofta beef, lettuce, tomatoes, pickled onions and feta. Finish with a generous spoonful of the dill yogurt sauce.`,
  notes: `About 30 minutes. Serves 4. Kofta flavors in bowl form: traditional kofta is formed on skewers or into meatballs and grilled, but cooking the meat as crumbles is faster and easier for weeknight dinners and meal prep. Use what you have. Bouillon is the main seasoning for the rice and turmeric gives it color, and the clove and Aleppo pepper can be omitted or substituted. Other herbs, alliums or warming spices work in the meat. Adjust the sauce richness with the mayo, and thin it with lemon, vinegar or water if you have no pickle juice. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-quick-mayo", title: "Small-batch mayo", servings: 4, tags: ["budget","quick"],
  ingredients: `1 egg yolk, at room temperature
1/2 tsp mustard
2 tsp lemon juice
1/4 tsp salt
120 ml neutral oil`,
  steps: `Whisk or blend the yolk, mustard, lemon juice and salt for 10 seconds in a tall jar.
With the blender running (or whisking hard), add the oil in a very thin stream until the mayo is thick and creamy.
Taste, adjust the salt and lemon, and keep it cold.`,
  notes: `Makes about 1/2 cup and keeps for 3 to 4 days in the fridge. It uses a raw yolk, so use a pasteurized egg if you are serving young children, pregnant guests or anyone with a weak immune system.` },
{ id: "c-tuna-salad", title: "Tuna salad", servings: 3, tags: ["high-protein","quick","lunch","budget"],
  ingredients: `2 cans tuna, drained (about 300 g)
@c-quick-mayo x1 Small-batch mayo
1 celery stalk, finely diced
1/4 red onion, finely diced
1 tbsp lemon juice
Salt and black pepper
Bread, pita or lettuce leaves, to serve`,
  steps: `Flake the tuna into a bowl.
Stir in the mayo, celery, onion and lemon juice, then season with salt and pepper.
Serve in a sandwich, a pita or lettuce cups.`,
  notes: `About 10 minutes. The mayo is its own recipe: tap it in the ingredient list to see how it is made. Tuna salad keeps for 2 days in the fridge.` }
]
};
