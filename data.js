// Framework Kitchen data. Two parts: the shared ingredient list, and the frameworks.
// Ingredient line:  id|Name|category|alternative names (comma separated, Arabic welcome)|S (optional: pantry staple, always counted as owned)
// Framework slot:   [slot name, category of ingredients that fit, "option,option,..."]
// Recipe option:    @recipe-id (e.g. @c-pickled-onions) offers a recipe from the library as an option in that slot; hidden if the recipe was deleted
// Option:           id  |  id|prep (shows "Prep name")  |  id|+text (shows "Name text")  |  id|=Full label  |  id+id (shows "A & b")
window.KITCHEN = {
categories: [["pro","Protein"],["veg","Vegetables"],["grain","Grains & bread"],["dairy","Dairy"],["fruit","Fruit"],["sauce","Sauces & oils"],["herb","Herbs & spices"],["nuts","Nuts & seeds"],["other","Other"]],
ingredients: [
"chicken|Chicken|pro|ground chicken,دجاج مفروم,فراخ مفرومة,دجاج,فراخ,chicken breast,chicken thigh,وراك فراخ,صدور فراخ,صدور دجاج,افخاذ دجاج,اوراك دجاج,chicken legs,drumsticks","beef|Beef|pro|لحم,لحمة,لحم بقري,ground beef,minced beef,لحم مفروم,مفروم,steak,ستيك,meat","egg|Egg|pro|eggs,بيض,بيضة,boiled egg,fried egg","shrimp|Shrimp|pro|جمبري,prawns,قريدس,جمبري كبير","fish|Fish|pro|سمك,white fish,fillet,فيليه,tilapia,بلطي,sea bass,قاروص,cod,دنيس","salmon|Salmon|pro|سلمون,سالمون","tuna|Tuna|pro|تونة,tuna can,علبة تونة","sausage|Sausage|pro|chorizo,beef chorizo,italian sausage,sucuk,sujuk,سجق,sausages,سوسيس,نقانق,hot dog","tofu|Tofu|pro|توفو,bean curd","chickpeas|Chickpeas|pro|حمص,garbanzo,حمص الشام","lentils|Lentils|pro|عدس,عدس اصفر,عدس احمر,عدس بجبة,red lentils,yellow lentils","black-beans|Black beans|pro|فاصوليا سوداء,black bean,pinto beans,pinto","falafel|Falafel|pro|فلافل,طعمية",
"cucumber|Cucumber|veg|خيار,salad cucumber","carrot|Carrot|veg|carrots,جزر","cabbage|Cabbage|veg|كرنب,ملفوف,red cabbage,white cabbage","tomato|Tomato|veg|heirloom tomato,roma tomato,roma tomatoes,tomatoes,طماطم,cherry tomato,طماطم كرزية","spinach|Spinach|veg|سبانخ","broccoli|Broccoli|veg|بروكلي,بروكلى","bell-pepper|Bell pepper|veg|capsicum,peppers,فلفل رومي,فلفل ألوان,sweet pepper,فلفل حلو,red pepper,green pepper,فلفل اخضر,فلفل احمر,فلفل اصفر","green-beans|Green beans|veg|فاصوليا خضراء,string beans,فاصوليا","mushroom|Mushrooms|veg|mushroom,مشروم,عيش الغراب,عيش غراب,فطر","potato|Potato|veg|yukon gold,tater tots,hash browns,fries,french fries,بطاطس مقلية,بطاطس مجمدة,potatoes,بطاطس","sweet-potato|Sweet potato|veg|بطاطا,yam,بطاطا حلوة","zucchini|Zucchini|veg|courgette,كوسة,squash,كوسه","cauliflower|Cauliflower|veg|قرنبيط,قنبيط","pumpkin|Pumpkin|veg|قرع,قرع عسلي,butternut,butternut squash","onion|Onion|veg|onions,بصل,red onion,white onion,yellow onion,بصل احمر,بصل ابيض","garlic|Garlic|veg|ثوم,garlic cloves,فص ثوم,فصوص ثوم","ginger|Ginger|veg|زنجبيل,جنزبيل","scallion|Scallion|veg|spring onion,green onion,بصل أخضر","chili|Chili|veg|guajillo,pepperoncini,pickled jalapeno,pickled jalapeño,serrano,thai chili,thai chilies,habanero,fresno,chilli,hot pepper,شطة,فلفل حار,chili pepper,jalapeno,هلابينو,فلفل حريف,شطه","leek|Leek|veg|كرات,كراث","corn|Corn|veg|sweetcorn,ذرة,درة,corn kernels","peas|Peas|veg|بسلة,بازلاء,بسلا,green peas","kimchi|Kimchi|veg|كيمتشي,كيمشي","lettuce|Lettuce|veg|bib lettuce,butter lettuce,romaine,خس,iceberg,cos,خس روماني,خس ايسبرج,salad leaves,mixed leaves","arugula|Arugula|veg|rocket,جرجير","radish|Radish|veg|فجل",
"rice|Rice|grain|arborio,risotto rice,ارز ريزوتو,أرز,رز,white rice,brown rice,jasmine rice,basmati,رز ابيض,ارز ابيض,رز بسمتي","quinoa|Quinoa|grain|كينوا,كينوه","couscous|Couscous|grain|كسكسي,كسكس","freekeh|Freekeh|grain|فريكة,فريك","farro|Farro|grain|faro,spelt,فارو","noodles|Noodles|grain|نودلز,ramen,رامن,indomie,اندومي,egg noodles,lo mein,chow mein","vermicelli|Rice vermicelli|grain|شعيرية,شعرية,rice noodles","pasta|Pasta|grain|spaghetti,penne,fusilli,rigatoni,مكرونة,معكرونة,macaroni,fettuccine,اسباجتي,بيني,مكرونه,lasagna,lasagne,لازانيا,lasagna sheets","orzo|Orzo|grain|لسان عصفور,risoni","tortilla|Tortilla|grain|wrap,تورتيلا,wraps,خبز تورتيلا,taco shells","pita|Pita|grain|عيش بلدي,عيش شامي,pitta,خبز عربي,عيش عربي,pita bread","flatbread|Flatbread|grain|naan,lavash,نان,roti,chapati","bread|Bread|grain|hoagie,hoagie roll,bolillo,breadcrumbs,panko,بقسماط,bagel,english muffin,brioche,brioche bun,بيغل,بريوش,toast,عيش,خبز,عيش فينو,فينو,baguette,sandwich bread,bun,roll",
"yogurt|Yogurt|dairy|yoghurt,زبادي,greek yogurt,plain yogurt,زبادى,روب","butter|Butter|dairy|زبدة,زبده","cream|Cream|dairy|heavy cream,كريمة,whipping cream,cooking cream,كريمة طبخ,قشطة","sour-cream|Sour cream|dairy|crema,كريمة حامضة","parmesan|Parmesan|dairy|pecorino,pecorino romano,بيكورينو,parmigiano reggiano,بارميزان,parmigiano","feta|Feta|dairy|cotija,queso fresco,جبنة فيتا,white cheese,جبنة بيضاء","cheese|Cheese|dairy|provolone,colby jack,monterey jack,pepper jack,american cheese,جبنة,جبن,cheddar,شيدر,mozzarella,موتزاريلا,جبنة رومي,جبنة شيدر","halloumi|Halloumi|dairy|حلوم,حلومي",
"lemon|Lemon|fruit|ليمون,lemon juice,عصير ليمون,ليمونة","lime|Lime|fruit|لايم,ليمون اخضر",
"tahini|Tahini|sauce|طحينة,tahina,طحينية,طحينه","soy-sauce|Soy sauce|sauce|soy,صلصة الصويا,صوص الصويا,soya sauce,صويا","oyster-sauce|Oyster sauce|sauce|oyster,صلصة المحار,صوص المحار","sweet-chili|Sweet chili sauce|sauce|sweet chili,thai sweet chili,صوص سويت شيلي","fish-sauce|Fish sauce|sauce|صلصة السمك,صوص السمك,nam pla","sesame-oil|Sesame oil|sauce|زيت السمسم,زيت سمسم,toasted sesame oil","chili-oil|Chili oil|sauce|chili crisp,زيت الشطة,زيت شطة,chilli oil","peanut-butter|Peanut butter|sauce|زبدة الفول السوداني,زبدة فول سوداني","honey|Honey|sauce|عسل,عسل نحل","mustard|Mustard|sauce|مسطردة,خردل,dijon,دجون","balsamic|Balsamic vinegar|sauce|balsamic,خل بلسميك,خل,vinegar","pesto|Pesto|sauce|بيستو,بستو","tomato-sauce|Tomato sauce|sauce|whole peeled tomatoes,crushed tomato,passata,صلصة طماطم,طماطم مهروسة,tomato puree,معجون طماطم,صلصه,crushed tomatoes,canned tomatoes,طماطم معلبة,pasta sauce,marinara","salsa|Salsa|sauce|pico de gallo,pico,salsa verde,صلصة,سالسا","hot-sauce|Hot sauce|sauce|صوص حار,tabasco,sriracha,سريراتشا,صلصة حارة","curry-paste|Curry paste|sauce|معجون كاري,كاري,معجون الكاري,red curry,green curry","stock|Stock|sauce|broth,مرقة,chicken stock,vegetable stock,مرقة دجاج,شوربة","bouillon|Bouillon cube|sauce|stock cube,مكعب مرقة,مكعبات مرقة,maggi,ماجي,knorr,كنور","coconut-milk|Coconut milk|sauce|حليب جوز الهند,لبن جوز الهند,coconut cream,جوز الهند","olive-oil|Olive oil|sauce|زيت زيتون|S",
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
"flour|Flour|grain|دقيق,طحين,all-purpose flour,self-rising flour,bread flour,cake flour,دقيق فاخر",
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
"nuts|Nuts|nuts|مكسرات,mixed nuts,nut","seeds|Seeds|nuts|بذور,mixed seeds,seed",
"anchovy|Anchovies|pro|أنشوجة,anchovies,anchovy fillets",
"nutmeg|Nutmeg|herb|جوزة الطيب,ground nutmeg",
"buttermilk|Buttermilk|dairy|لبن مخيض",
"baking-powder|Baking powder|other|بيكنج باودر,بيكينج باودر",
"mustard-powder|Mustard powder|herb|dry mustard,ground mustard,مسحوق الخردل",
"allspice|Allspice|herb|ground allspice,pimento",
"curry-powder|Curry powder|herb|بودرة كاري,مسحوق الكاري",
"yeast|Yeast|other|خميرة,instant yeast,dry yeast,active dry yeast",
"ghee|Ghee|dairy|سمنة,سمن,samna,clarified butter",
"cottage-cheese|Cottage cheese|dairy|جبنة قريش,قريش",
"oats|Oats|grain|شوفان,rolled oats,quick oats,oatmeal",
"blue-cheese|Blue cheese|dairy|جبنة زرقاء,gorgonzola,roquefort,stilton",
"almonds|Almonds|nuts|لوز,almond,sliced almonds,ground almonds,blanched almonds",
"cashews|Cashews|nuts|كاجو,cashew",
"walnuts|Walnuts|nuts|عين جمل,جوز,walnut",
"pistachios|Pistachios|nuts|فستق,فستق حلبي,pistachio",
"hazelnuts|Hazelnuts|nuts|بندق,hazelnut",
"pine-nuts|Pine nuts|nuts|صنوبر,pine nut",
"peanuts|Peanuts|nuts|فول سوداني,peanut",
"sesame-seeds|Sesame seeds|nuts|سمسم,sesame,sesame seed",
"sunflower-seeds|Sunflower seeds|nuts|بذور دوار الشمس,لب عباد الشمس,sunflower seed,sunflower",
"pumpkin-seeds|Pumpkin seeds|nuts|لب قرع,بذور القرع,pepitas,pumpkin seed",
"chia-seeds|Chia seeds|nuts|شيا,chia,chia seed",
"flaxseeds|Flaxseeds|nuts|بذور الكتان,flax,flax seeds,linseed,ground flax",
"olives|Olives|veg|زيتون,black olives,green olives,زيتون اسود,زيتون اخضر,olive,kalamata",
"pepperoni|Beef pepperoni|pro|pepperoni,بيبروني,بيبروني بقري,beef salami,salami,سلامي,سلامي بقري"
],
frameworks: [
{ id: "grain-bowl", img: "c-beef-yellow-rice-bowl", tags: "lunch,dinner,high-protein", name: "Grain bowl", blurb: "A base, a protein, something fresh, something pickled and a sauce.", how: ["Cook the base (rice, quinoa, couscous, freekeh or farro) and keep it warm.", "Season and cook the protein, then slice or crumble it.", "Prepare one raw vegetable for crunch and one roasted or soft one.", "Add something pickled for sharpness. Quick pickles take 15 minutes.", "Layer base, protein and vegetables in a bowl, spoon over the sauce and finish with herbs or lime."], tip: "A good bowl has something soft, crunchy, sharp and creamy.", slots: [
 ["Base","grain","rice,quinoa,couscous,freekeh,farro,rice|=Yellow rice,rice|=Mexican-style rice,potato|=Crispy potato cubes,sweet-potato|=Roasted sweet potato cubes,rice+vermicelli|=Rice with toasted vermicelli,rice+lentils+onion|=Lentil rice with crispy onions"], ["Protein","pro","chicken|grilled,chickpeas,egg|soft-boiled,tofu|seared,beef|=Seasoned ground beef,chicken|=Ground chicken,chicken|=Marinated chicken thighs,@c-chipotle-chicken-thighs,@k-egyptian-kofta,@k-chicken-shawarma,@k-teriyaki-chicken,shrimp+garlic|=Garlic shrimp,salmon|=Baked salmon,lamb|=Spiced ground lamb,falafel,turkey|=Ground turkey,lentils"],
 ["Vegetable","veg","cucumber,carrot|roasted,cabbage|+slaw,tomato,spinach,lettuce|shredded,corn,avocado|sliced,bell-pepper|roasted,zucchini|roasted,cauliflower|roasted,broccoli|roasted,mushroom|sautéed,radish"], ["Pickled","veg","onion|pickled,carrot|pickled,chili|pickled,cabbage|pickled,@c-pickled-onions,cucumber|pickled,radish|pickled,kimchi"],
 ["Sauce","sauce","tahini+lemon,yogurt+garlic,soy-sauce+ginger,peanut-butter,chili-oil,yogurt+mayonnaise|=Yogurt mayo sauce,sour-cream+mayonnaise|=Dill sour-cream sauce,mayonnaise+hot-sauce+lime|=Sriracha-lime mayo,@k-creamy-toum,@k-ranch,yogurt+harissa|=Harissa yogurt,hummus,mayonnaise+garlic|=Garlic mayo,honey+mustard|=Honey mustard,salsa,hot-sauce"], ["Finish","herb","fresh-herbs|=Cilantro,scallion,lime|=Squeeze of lime,chili-flakes,sesame-seeds|toasted,pine-nuts|toasted,fresh-herbs|=Parsley,zaatar,feta|=Crumbled feta"] ] },
{ id: "stir-fry", img: "c-chicken-ginger-stir-fry", tags: "quick,asian,dinner", name: "Stir-fry", blurb: "High heat, quick cooking, one pan, one sauce.", how: ["Cut everything small and even, and line it up next to the stove. It goes fast.", "Heat the pan until very hot, add oil and sear the protein in one layer. Remove it when nearly cooked.", "Stir-fry the vegetables, hardest first (broccoli, carrot) and softest last, for 2 to 4 minutes.", "Add garlic, ginger and other aromatics for the last 30 seconds so they don't burn.", "Return the protein, pour in the sauce and toss until glossy. Serve over noodles or rice."], tip: "A crowded pan steams instead of frying, so cook in two batches if needed.", slots: [
 ["Protein","pro","chicken|+thigh,beef|+strips,shrimp,tofu,egg,chicken|=Chicken breast,lamb|+strips,beef|=Ground beef,turkey|+strips"], ["Vegetables","veg","broccoli,bell-pepper,green-beans,mushroom,cabbage,carrot,zucchini,cauliflower,bean-sprouts,peas,spinach"],
 ["Aromatics","veg","garlic,ginger,scallion,chili,onion,shallot,garlic+ginger|=Garlic and ginger"], ["Sauce","sauce","soy-sauce+honey,oyster-sauce,black-pepper+soy-sauce|=Black pepper sauce,sweet-chili,peanut-butter,hoisin+soy-sauce|=Hoisin and soy,gochujang+soy-sauce+honey|=Sweet gochujang,curry-paste+coconut-milk|=Coconut curry,soy-sauce+lime|=Soy and lime,soy-sauce+honey+rice-vinegar|=Sweet and sour soy"],
 ["Serve with","grain","rice,noodles,vermicelli,rice|=Brown rice,quinoa,lettuce|=Lettuce cups,noodles|=Egg noodles,noodles|=Ramen noodles,noodles|=Udon noodles"] ] },
{ id: "fried-rice", img: "c-chicken-fried-rice", tags: "quick,asian,budget", name: "Fried rice", blurb: "The best use for yesterday's cold rice.", how: ["Use cold, day-old rice. Fresh rice turns mushy. Break up the clumps with your hands.", "Heat a wide pan very hot with oil, cook the protein, and push it aside or remove it.", "Scramble the eggs in the same pan until just set.", "Add the vegetables for a minute, then the rice, and toss for 3 to 4 minutes until dry with a few crispy grains.", "Pour the soy sauce down the side of the pan, add sesame oil and white pepper, and finish with scallions."], tip: "Soy sauce hitting the hot pan sizzles and caramelizes. On the rice it just makes it wet.", slots: [
 ["Rice","grain","rice|cold white,rice|cold brown,rice|cold jasmine,rice|=Cold basmati rice,rice|=Leftover yellow rice"], ["Protein","pro","egg,chicken,shrimp,sausage,tofu,beef|=Ground beef,turkey|=Ground turkey,beef-bacon|=Crispy beef bacon"],
 ["Vegetables","veg","peas+carrot,corn,spinach,scallion,kimchi,bell-pepper,mushroom,green-beans,bean-sprouts,cabbage"], ["Seasoning","sauce","soy-sauce,sesame-oil,fish-sauce,white-pepper,chili-oil|=Chili crisp,oyster-sauce,garlic+ginger|=Garlic and ginger,curry-powder,gochujang+soy-sauce|=Gochujang and soy"] ] },
{ id: "pasta", img: "c-cacio-e-pepe", tags: "quick,budget,dinner,italian", name: "Pasta in a pan", blurb: "Cook the pasta, then finish it in a quick sauce with a splash of pasta water. No long simmering needed.", how: ["Boil the pasta in well-salted water until 1 minute short of the package time. Save a cup of the water.", "In a wide pan, soften garlic or onion in oil or butter, then add the sauce base and warm it.", "Cook add-ins like chicken or mushrooms first and set them aside, or cook vegetables in the sauce.", "Add the drained pasta and a splash of pasta water and toss for 1 to 2 minutes until glossy.", "Finish off the heat with cheese, herbs, pepper or lemon."], tip: "The starchy pasta water turns a thin sauce into one that coats every piece.", slots: [
 ["Pasta","grain","pasta|=Spaghetti,pasta|=Penne,pasta|=Fusilli,pasta|=Rigatoni,orzo,pasta|=Linguine,pasta|=Fettuccine,pasta|=Macaroni,pasta|=Farfalle,pasta|=Shells,pasta|=Whole wheat spaghetti"], ["Sauce base","sauce","tomato-sauce,garlic+olive-oil,cream,pesto,butter+lemon,tomato+fresh-herbs+olive-oil|=Raw tomato and herbs,parmesan+black-pepper+olive-oil|=Cheese and pepper,cream+parmesan+garlic|=Alfredo-style sauce,tomato-sauce+chili-flakes|=Spicy arrabbiata,tomato-sauce+cream|=Pink sauce,pesto+cream|=Pesto and cream,garlic+anchovy+olive-oil|=Garlic and anchovy oil,cream+mustard|=Cream and mustard"],
 ["Add-in","pro","chicken,mushroom,spinach,tuna,bell-pepper|roasted,halloumi|=Seared halloumi,shrimp,sausage|=Sliced sausage,beef|=Ground beef,zucchini,broccoli,peas,chickpeas,olives"], ["Finish","herb","parmesan,black-pepper,chili-flakes,fresh-herbs,lemon|=Lemon zest,cheese|=Fresh mozzarella,feta,pine-nuts|toasted,olive-oil|=Drizzle of olive oil,lemon|=Squeeze of lemon,bread|=Toasted breadcrumbs"] ] },
{ id: "sheet-pan", img: "s-sheet-pan-chicken", tags: "dinner,high-protein", name: "Sheet-pan dinner", blurb: "Everything roasts together on one tray.", how: ["Heat the oven to 220 C (425 F).", "Cut the vegetables into similar pieces, about 3 cm. For dense ones like potatoes, go smaller.", "Toss the protein and vegetables separately with oil, salt and the seasoning.", "Spread them in one layer with space between. Start potatoes and chicken first, and add quick items (fish, zucchini, halloumi) later.", "Roast until browned and cooked through. Chicken thighs need at least 74 C (165 F) and fish 12 to 15 minutes. Serve with the topping."], tip: "Don't crowd the tray. Food piled up steams instead of browning, so leave a little space between pieces and use two trays if needed.", slots: [
 ["Protein","pro","chicken|+thighs,sausage,salmon,halloumi,chickpeas,chicken|=Chicken drumsticks,chicken|=Chicken breast pieces,beef|=Meatballs,shrimp,fish|=White fish fillets,tofu|=Firm tofu,lamb|=Lamb chops"], ["Vegetables","veg","potato,zucchini,cauliflower,sweet-potato,onion|+wedges,bell-pepper,broccoli,carrot,green-beans,pumpkin,mushroom,tomato|=Cherry tomatoes"],
 ["Seasoning","herb","paprika+garlic,cumin+coriander,lemon+oregano,zaatar,chili+honey,harissa+olive-oil|=Harissa and oil,garlic+fresh-herbs|=Garlic and herbs,cumin+paprika,soy-sauce+honey|=Soy-honey glaze,bbq-sauce|=BBQ glaze"], ["Topping","sauce","yogurt|+sauce,fresh-herbs,onion|pickled,feta,lemon|=Squeeze of lemon,tahini|=Tahini drizzle,hot-sauce,pesto,olives,seeds|toasted,parmesan"] ] },
{ id: "soup", img: "s-lentil-soup", tags: "budget,lunch", name: "Blender soup", blurb: "Soften vegetables in stock, blend until smooth, then season.", how: ["Soften chopped onion, garlic or another flavor base in oil for 5 minutes without browning.", "Add the main vegetable, cut small, and stir for a minute. Rinse lentils first.", "Add enough liquid to just cover, bring to a boil, then simmer until completely soft (15 to 20 minutes, lentils 20 to 25).", "Blend until smooth. Fill the blender only halfway and hold the lid down with a towel, because hot liquid expands.", "Season at the end with salt, pepper and a squeeze of lemon if it tastes flat, then add a topping."], tip: "Roast the vegetables first at 200 C (400 F) for 30 minutes for a deeper, sweeter soup.", slots: [
 ["Main vegetable","veg","pumpkin,carrot,tomato,lentils,broccoli,sweet-potato,cauliflower,zucchini,spinach,potato,mushroom,peas,chickpeas"], ["Flavor base","veg","onion+garlic,leek,curry-paste,cumin,ginger,garlic+cumin|=Garlic and cumin,ginger+garlic|=Ginger and garlic,curry-powder,paprika|=Smoked paprika"],
 ["Liquid","sauce","stock|chicken,stock|vegetable,bouillon|=Water & a bouillon cube,coconut-milk,cream|=Splash of cream,milk|=Milk for a creamy soup"], ["Topping","other","bread|=Croutons,yogurt|+swirl,seeds|toasted,olive-oil,chili-oil,parmesan,fresh-herbs|=Fresh herbs,pumpkin-seeds|toasted,sour-cream,pita|=Toasted pita"] ] },
{ id: "tacos-wraps", img: "c-pollo-asado-burrito", tags: "quick,dinner", name: "Tacos and wraps", blurb: "Warm tortilla, hot filling, cold crunch, bright sauce.", how: ["Cook the filling first, season it well and keep it warm.", "Prepare something crunchy and something sharp, like shredded cabbage, pickled onion or radish.", "Pick a sauce: creamy, spicy or fresh.", "Warm the wrapper 20 to 30 seconds per side in a dry pan so it bends without cracking.", "Build in order: sauce first (it works as glue), filling, crunch, then more sauce."], tip: "For wraps, roll tightly and toast in a dry pan for a minute so they hold together.", slots: [
 ["Wrapper","grain","tortilla|corn,tortilla|flour,pita,lettuce|+leaf,flatbread,tortilla|=Crispy taco shells,tortilla|=Whole wheat tortilla,flatbread|=Lavash"], ["Filling","pro","chicken|spiced,beef|ground,falafel,black-beans,fish|fried,@c-chipotle-chicken-thighs,shrimp+garlic|=Garlic shrimp,lamb|=Spiced lamb,egg|=Scrambled eggs,tofu|=Spiced tofu,halloumi|=Grilled halloumi,beef|=Beef strips"],
 ["Crunch","veg","cabbage|shredded,onion|pickled,cucumber,lettuce,radish,@c-pickled-onions,tomato|=Diced tomato,avocado|sliced,corn,bell-pepper|=Sliced bell pepper"], ["Sauce","sauce","garlic+yogurt,lime+sour-cream,salsa,tahini,hot-sauce,@k-hot-sauce,@k-ranch,avocado|=Guacamole,yogurt+harissa|=Harissa yogurt,mayonnaise+hot-sauce|=Spicy mayo,hummus,chipotle+sour-cream|=Chipotle crema"] ] },
{ id: "big-salad", img: "k-caesar-salad", tags: "lunch,high-protein", name: "Big salad", blurb: "Enough substance to be dinner: greens, crunch, protein, dressing.", how: ["Wash and dry the greens very well. Wet leaves make the dressing slide off.", "Cook the protein, let it cool a little, then slice or flake it.", "Prepare the crunch (croutons, nuts, seeds) and add it last so it stays crisp.", "Shake the dressing in a jar: about 3 parts oil to 1 part lemon or vinegar, plus salt and a little mustard or honey.", "Toss the greens with just enough dressing to coat, top with protein and crunch, and serve right away."], tip: "Season the greens with a pinch of salt before the dressing goes on.", slots: [
 ["Greens","veg","lettuce|romaine,arugula,spinach,lettuce|=Mixed leaves,cabbage|shredded,lettuce|=Iceberg lettuce,lettuce+arugula|=Lettuce and arugula,spinach+arugula|=Baby spinach and arugula"], ["Protein","pro","egg|boiled,chicken|grilled,tuna,chickpeas,cheese|+cubes,@k-chicken-tenders,salmon|flaked,shrimp|grilled,beef|=Sliced steak,lentils,halloumi|=Grilled halloumi,feta|=Crumbled feta,black-beans,avocado|sliced"],
 ["Crunch","other","bread|toasted,nuts,seeds,cucumber,onion|crispy,almonds|toasted,pumpkin-seeds,radish,carrot|=Shredded carrot,corn,pita|=Pita chips,olives"], ["Dressing","sauce","lemon+olive-oil,honey+mustard,yogurt+fresh-herbs,balsamic,tahini,@k-caesar-dressing,@k-ranch,sesame-oil+soy-sauce|=Sesame soy dressing,mayonnaise+lemon|=Creamy lemon,yogurt+mustard|=Yogurt mustard"] ] },
{ id: "lo-mein", img: "c-spicy-beef-lo-mein", tags: "asian,dinner,high-protein,quick", name: "Lo mein", blurb: "Springy noodles tossed in a glossy savory sauce with a protein and vegetables. Ground meat works as well as sliced.", how: ["Boil the noodles 1 minute short of the package time, drain, and toss with a little oil so they don't stick.", "Mix the sauce in a bowl first so you can pour it in all at once.", "Sear the protein in a very hot wok or wide pan in batches, then set it aside.", "Stir-fry the aromatics for 30 seconds, then the vegetables for 2 to 3 minutes, hardest first.", "Add the noodles and sauce, toss until glossy, return the protein and add the finish."], tip: "The noodles finish cooking in the pan, so don't overcook them in the water.", slots: [
 ["Noodles","grain","noodles|=Fresh lo mein noodles,noodles|=Dried egg noodles,noodles|=Ramen noodles,vermicelli|=Soaked rice noodles,noodles|=Udon noodles,pasta|=Spaghetti"], ["Protein","pro","beef|+strips,shrimp,chicken|sliced,tofu|seared,beef|ground,chicken|=Ground chicken,turkey|=Ground turkey,lamb|ground,chicken|=Chicken thigh strips,egg|=Scrambled egg,lamb|=Lamb slices"],
 ["Vegetables","veg","carrot,bell-pepper,cabbage,mushroom,bean-sprouts,green-beans,broccoli,zucchini,spinach,peas"], ["Aromatics","veg","garlic,shallot,chili,ginger,onion,scallion"],
 ["Sauce","sauce","oyster-sauce+soy-sauce+dark-soy|=Oyster and soy mix,soy-sauce+dark-soy|=Light and dark soy,bouillon+oyster-sauce|=Bouillon and oyster,hot-sauce+soy-sauce|=Spicy soy,hoisin+rice-vinegar+soy-sauce+hot-sauce|=Hoisin garlic sauce,peanut-butter+soy-sauce+honey|=Peanut soy sauce,soy-sauce+honey+chili-oil|=Sweet soy chili,@c-all-purpose-noodle-sauce,soy-sauce+sesame-oil|=Simple soy and sesame oil,oyster-sauce+honey+soy-sauce|=Sweet oyster,chili-oil+soy-sauce+rice-vinegar|=Spicy vinegar soy"], ["Finish","veg","scallion,chili-oil|=Chili crisp,sesame-oil,white-pepper,seeds|toasted,fresh-herbs|=Cilantro,peanuts|=Crushed peanuts,lime|=Squeeze of lime,chili|=Sliced fresh chili"] ] },
{ id: "burrito-bowl", img: "c-chipotle-bowl", tags: "mexican,dinner,high-protein", name: "Burrito or bowl", blurb: "Build it in a tortilla or a bowl: protein, beans, salsa and something creamy.", how: ["Cook the rice and warm the beans with a pinch of cumin.", "Season the protein well, sear it on high heat, then slice or chop it.", "Mix the salsa and the creamy sauce.", "For a burrito, warm the tortilla in a dry pan for 20 to 30 seconds per side until it bends without cracking.", "Layer creamy sauce, rice, beans, protein, salsa and crunch. Fold in the sides and roll tightly, then wrap in foil to hold the shape."], tip: "Keep the filling away from the edges and don't overfill, or the burrito won't close.", slots: [
 ["Base","grain","tortilla|=Large flour tortilla,rice|=Mexican-style rice,rice|=Plain rice,lettuce|=Lettuce bowl,rice+lime+fresh-herbs|=Cilantro-lime rice,rice|=Brown rice,quinoa,tortilla|=Whole wheat tortilla"], ["Protein","pro","chicken|=Marinated chicken,beef|=Seared steak,beef|ground,tofu|=Spiced tofu,@c-chipotle-chicken-thighs,chicken|=Shredded chicken,shrimp+garlic|=Garlic shrimp,fish|=Fried fish,egg|=Scrambled eggs"],
 ["Beans","pro","black-beans,black-beans|=Pinto beans,black-beans|=Refried beans,chickpeas|=Spiced chickpeas,lentils|=Cooked lentils"], ["Salsa","sauce","corn+shallot+lime|=Corn salsa,salsa,tomato+onion+fresh-herbs|=Pico de gallo,hot-sauce,@k-hot-sauce,salsa|=Salsa verde,chipotle+tomato-sauce|=Chipotle tomato salsa,tomato+onion+chili|=Roasted tomato salsa"],
 ["Creamy","dairy","avocado+sour-cream|=Avocado crema,sour-cream+lime|=Lime crema,yogurt+garlic|=Garlic yogurt,avocado|=Guacamole,yogurt+chipotle|=Chipotle yogurt,@k-cheese-sauce"], ["Crunch","veg","lettuce,cheese|=Grated cheese,cabbage|shredded,radish,tomato,corn,bell-pepper,chili|=Pickled jalapeños,onion|pickled"] ] },
{ id: "meat-wrap", img: "c-harissa-wrap", tags: "quick,lunch,middle-eastern,high-protein", name: "Spiced meat wrap", blurb: "A flatbread, a well-seasoned meat, a cool sauce and something sharp and crunchy.", how: ["Mix the spices into the meat, then cook it in a very hot pan. Press it flat so the base browns before you break it up.", "Stir the sauce together (yogurt, mayo or tahini with lemon, garlic and herbs) and taste for salt.", "Slice the crunch (cabbage, cucumber, onion) and toss it with salt and a squeeze of lemon.", "Warm the bread in a dry pan for 20 seconds so it doesn't tear.", "Spread sauce down the middle, add meat and crunch, fold in the sides, roll tight and toast seam side down for a minute."], tip: "Wrap it in foil or paper for a minute to steam and hold its shape.", slots: [
 ["Wrapper","grain","flatbread|=Lavash,pita,tortilla|flour,flatbread|=Naan,pita|=Baladi bread,bread|=Sandwich roll,tortilla|=Whole wheat tortilla"], ["Meat","pro","beef|=Harissa ground beef,chicken|=Shawarma-spiced chicken,falafel,@k-egyptian-kofta,@k-chicken-shawarma,lamb|=Spiced ground lamb,turkey|=Spiced ground turkey,chicken|=Grilled chicken thigh strips,sausage|=Sliced sujuk,tofu|=Spiced tofu"],
 ["Sauce","sauce","yogurt+fresh-herbs|=Yogurt and dill,yogurt+mayonnaise|=White sauce,muhammara,hummus,tahini,@k-creamy-toum,@k-classic-toum,mayonnaise+garlic|=Garlic mayo,yogurt+tahini|=Yogurt tahini,yogurt+harissa|=Harissa yogurt,hot-sauce"], ["Crunch","veg","cabbage|pickled,cucumber+tomato|=Cucumber-tomato salad,onion|pickled,potato|=Fries,lettuce,@c-pickled-onions,cucumber|pickled,tomato|+slices,lettuce|shredded,fresh-herbs|=Parsley,chili|pickled"] ] },
{ id: "velvet-stir-fry", img: "c-black-pepper-beef", tags: "asian,dinner,high-protein", name: "Velveted wok stir-fry", blurb: "Marinate the meat in starch for silky, tender results, then stir-fry fast over high heat.", how: ["Slice the meat thin against the grain, mix it with the marinade and leave it for 15 minutes. The starch makes it silky.", "Mix the sauce in a bowl, cut the vegetables, and line everything up by the stove.", "Heat the wok until smoking, add oil and sear the meat in one layer for 1 to 2 minutes. Take it out while still a little pink inside.", "Stir-fry the aromatics for 30 seconds, then the vegetables for 2 to 3 minutes.", "Return the meat, pour in the sauce and toss for 30 seconds until glossy. Serve right away."], tip: "Sear in batches. A crowded wok steams the meat and loses the silky texture.", slots: [
 ["Protein","pro","beef|=Flank steak,chicken|+breast,shrimp,beef|=Sirloin strips,chicken|=Chicken thighs,lamb|=Lamb slices"], ["Marinade","other","cornstarch+soy-sauce|=Cornstarch and soy,cornstarch+salt|=Starch and salt,cornstarch+soy-sauce+sesame-oil|=Starch with soy and sesame oil,cornstarch+egg|=Starch and egg white,cornstarch+oyster-sauce|=Starch and oyster sauce,cornstarch+soy-sauce+white-pepper|=Starch with soy and white pepper"],
 ["Aromatics","veg","garlic,ginger,scallion,shallot,chili,garlic+ginger|=Garlic and ginger,scallion+ginger|=Scallion and ginger"], ["Vegetables","veg","bell-pepper,onion,broccoli,mushroom,green-beans,carrot,cabbage,zucchini,peas,cauliflower"],
 ["Sauce","sauce","black-pepper+soy-sauce|=Black pepper sauce,soy-sauce+dark-soy|=Light and dark soy,oyster-sauce,chili-oil|=Chili crisp,honey+garlic+soy-sauce|=Honey garlic,hoisin+soy-sauce|=Hoisin soy,oyster-sauce+honey|=Sweet oyster,soy-sauce+honey+rice-vinegar|=Sweet and sour soy"], ["Serve with","grain","rice,noodles,noodles|=Egg noodles,vermicelli|=Rice vermicelli,rice|=Brown rice,lettuce|=Lettuce cups"] ] },
{ id: "tomato-curry", img: "c-butter-chicken", tags: "indian,dinner,high-protein", name: "Creamy tomato curry", blurb: "Spiced tomato-and-cashew gravy, finished with butter and cream.", how: ["Marinate the chicken in yogurt and spices for at least 30 minutes (overnight is best).", "Sear the chicken in a hot pan until browned and set it aside. It finishes cooking in the sauce.", "Soften the onion, add garlic, ginger and spices for 1 minute, then the tomatoes (and cashews) and simmer 15 minutes.", "Blend the gravy smooth, return it to the pan with the chicken, and simmer 8 to 10 minutes until the chicken is cooked through, 74 C (165 F).", "Stir in the butter and cream off the heat, adjust the salt, and serve with rice or naan."], tip: "If the sauce tastes sour, add a pinch of sugar. If it is too thick, add a splash of water.", slots: [
 ["Protein","pro","chicken|=Marinated chicken thighs,chickpeas,egg|boiled,lentils,chicken|=Marinated chicken breast,shrimp,tofu|=Pan-fried tofu,potato+peas|=Potato and peas"], ["Marinade","dairy","yogurt+garam-masala+garlic|=Yogurt and spice marinade,yogurt+lemon|=Yogurt and lemon,yogurt+garlic+chili|=Yogurt with garlic and chili,yogurt+curry-powder+lemon|=Yogurt with curry powder and lemon"],
 ["Gravy base","veg","tomato+onion+garlic|=Tomato with onion and garlic,tomato+cashews+onion|=Tomato and cashew,tomato+coconut-milk|=Tomato and coconut,tomato-sauce+onion+garlic|=Tomato sauce with onion and garlic,tomato+almonds+onion|=Tomato and almond"], ["Richness","dairy","butter+cream|=Butter and cream,cream,coconut-milk,yogurt,butter,ghee+cream|=Ghee and cream"],
 ["Spice","herb","garam-masala,cumin,paprika,chili-flakes,fenugreek,turmeric,cinnamon,curry-powder,coriander,chili-powder"], ["Serve with","grain","rice|=Basmati rice,flatbread|=Naan,flatbread|=Roti,rice|=Cumin rice,rice|=Yellow rice,quinoa"] ] },
{ id: "crispy-sauced-meat", img: "c-crispy-chili-beef", tags: "asian,dinner,high-protein", name: "Crispy sticky-sauce meat", blurb: "Coat thin slices of meat, fry until craggy and crisp, then toss in a sweet, sour and salty sauce.", how: ["Slice the meat thin and pat it dry, then mix it with the coating until every piece is coated and a little clumpy.", "Mix the sticky sauce in a bowl so it's ready to pour.", "Heat enough oil to deep fry to 175 C (350 F) and fry in small batches for 3 to 5 minutes until deep golden. Drain on a rack, not paper towels.", "Pour off most of the oil, fry the aromatics for 30 seconds, add the sauce and simmer until it thickens and bubbles.", "Return the crispy meat, toss for 15 seconds and serve right away."], tip: "The longer it sits in the sauce, the softer it gets, so toss and serve at once.", slots: [
 ["Protein","pro","beef|+strips,chicken|+thigh,shrimp,tofu|fried,fish|fried,chicken|=Chicken breast,lamb|+strips,cauliflower|=Cauliflower florets"], ["Coating","other","cornstarch+egg|=Egg and cornstarch,cornstarch+soy-sauce|=Cornstarch and soy,cornstarch|=Plain cornstarch,flour+cornstarch|=Flour and cornstarch,flour+cornstarch+egg|=Egg flour and cornstarch,cornstarch+baking-powder|=Cornstarch and baking powder"],
 ["Aromatics","veg","garlic,ginger,chili,scallion,onion,shallot,garlic+chili|=Chili and garlic,garlic+ginger|=Garlic and ginger"], ["Sticky sauce","sauce","ketchup+rice-vinegar+honey+soy-sauce|=Sweet-sour chili sauce,sweet-chili+soy-sauce|=Sweet chili glaze,honey+soy-sauce+garlic|=Honey garlic,tomato-sauce+honey+rice-vinegar|=Sweet tomato and vinegar,honey+chili-flakes+soy-sauce|=Honey chili,honey+lemon|=Honey lemon,tomato-sauce+soy-sauce+honey|=Sweet tomato soy,bbq-sauce+honey|=BBQ honey,gochujang+honey+soy-sauce|=Korean sticky"],
 ["Finish","herb","fresh-herbs|=Cilantro,chili-flakes,scallion,seeds|toasted,lime|=Squeeze of lime,peanuts|=Crushed peanuts,chili|=Sliced fresh chili,sesame-seeds|toasted"], ["Serve with","grain","rice,noodles,noodles|=Egg noodles,vermicelli|=Rice vermicelli,lettuce|=Lettuce cups"] ] },
{ id: "breakfast-sandwich", img: "c-bec-bagel", tags: "breakfast,quick", name: "Breakfast sandwich or burrito", blurb: "Eggs, something salty and something creamy or spicy, tucked into a toasted bun, bagel or warm tortilla.", how: ["Cook the meat first until browned or crisp, then drain it.", "Toast or warm the bread or tortilla while the pan is still hot.", "Cook the eggs on medium-low in butter. For scrambled, stir slowly until just set. For fried, cook until the white is set.", "Melt the cheese over the hot egg (cover the pan for 20 seconds).", "Build it: sauce on the bread, egg and cheese, meat, add-ons. Wrap in foil or paper for 1 minute to steam and hold together."], tip: "Wrap burritos in foil and freeze them. Reheat from frozen in the microwave for about 2 minutes, then crisp them in a dry pan.", slots: [
 ["Bread or wrapper","grain","bread|=English muffin,bread|=Bagel,bread|=Brioche bun,bread|=Toast,tortilla|=Large flour tortilla,flatbread|=Lavash,pita|=Pita pocket,bread|=Croissant,bread|=Sourdough toast,flatbread|=Roti wrap"], ["Egg","pro","egg|=Scrambled eggs,egg|=Fried egg,egg|=Folded omelette,egg+cheese|=Cheesy scrambled eggs,egg|=Egg white omelet,egg+spinach|=Spinach scramble,egg+tomato|=Tomato and egg scramble"],
 ["Meat","pro","beef-bacon|=Crispy beef bacon,sausage|=Sausage patty,tofu|seared,sausage|=Beef chorizo,beef|=Seasoned ground beef,sausage|=Sliced sujuk,falafel,chicken|=Grilled chicken,turkey|=Turkey patty"], ["Cheese or spread","dairy","cheese|=Melted cheese,cream-cheese|=Cream cheese,avocado|mashed,butter,feta,hummus"],
 ["Add-ons","veg","tomato|+slice,lettuce,spinach|wilted,onion|pickled,potato|=Tater tots,potato|=Hash browns,mushroom|=Sautéed mushrooms,bell-pepper|=Sautéed peppers,onion|=Caramelized onions,avocado|sliced"], ["Sauce","sauce","hot-sauce,mayonnaise,mustard,salsa,ketchup,sour-cream+salsa|=Sour cream and salsa,@k-hot-sauce,mayonnaise+hot-sauce|=Spicy mayo,yogurt+garlic|=Garlic yogurt,tahini,harissa"] ] },
{ id: "loaded-sandwich", img: "c-grilled-chicken-deluxe", tags: "dinner,lunch,high-protein", name: "Loaded sandwich", blurb: "A soft roll or bun stacked with a hot or grilled filling, melted cheese, crunch and a sauce. Wrap hot ones in foil to steam.", how: ["Season the protein and cook it on a hot griddle or pan: chicken to 74 C (165 F), beef patties to 71 C (160 F). Rest it 3 to 5 minutes.", "Cook the extras (beef bacon, fried egg) in the same pan.", "Toast the cut sides of the bun in the pan until golden so it doesn't go soggy.", "Melt the cheese over the hot protein. Add a splash of water and cover the pan for 20 seconds.", "Spread sauce on both halves, add toppings, protein and cheese, close it, and wrap in foil or paper for 2 minutes to steam."], tip: "Put lettuce between the sauce and the tomato so the bun doesn't get wet.", slots: [
 ["Bun or roll","grain","bread|=Brioche bun,bread|=Sesame bun,bread|=Toasted sandwich bread,bread|=Hoagie roll,bread|=Bolillo or sturdy roll,pita,@c-brioche-burger-buns,@c-hoagie-rolls,@c-sandwich-baguettes,bread|=Ciabatta roll,bread|=Baguette,pita|=Pita pocket"], ["Protein","pro","chicken|=Lemon-herb chicken breast,chicken|=Seasoned chicken thigh,beef|=Beef patty,tofu|seared,beef|=Chopped ground beef,beef+lamb|=Beef and lamb meatballs,sausage|=Italian-style sausage patty,sausage+potato|=Beef chorizo and potato,@c-chipotle-chicken-thighs,@k-chicken-tenders,@k-smash-burger,chicken|=Crispy fried chicken,fish|=Fried fish fillet,falafel,beef|=Thin steak slices,turkey|=Turkey patty,tofu|=Crispy tofu"],
 ["Extras","pro","beef-bacon|=Crispy beef bacon,egg|fried,avocado|sliced,mushroom|=Sautéed mushrooms,onion|=Caramelized onions,potato|=Fries,chili|=Grilled jalapeños"], ["Cheese","dairy","cheese|=Colby jack,cheese|=Cheddar,cheese|=Mozzarella,cheese|=American cheese,cheese|=Provolone,feta|=Cotija,@k-cheese-sauce,halloumi|=Grilled halloumi,cheese|=Pepper jack,cheese|=Swiss"],
 ["Toppings","veg","lettuce,tomato|+slices,onion|pickled,cucumber,chili|=Pickled jalapeños or pepperoncini,cabbage|shredded,@c-pickled-onions,avocado|sliced,cucumber|pickled,onion|=Onion rings"], ["Sauce","sauce","mayonnaise+honey+mustard+bbq-sauce|=Honey mustard BBQ sauce,mayonnaise+hot-sauce|=Spicy mayo,yogurt+garlic|=Garlic yogurt,mayonnaise+garlic|=Garlic mayo,tomato-sauce|=Marinara,mayonnaise+sour-cream+lime|=Lime crema,salsa|=Salsa verde,chili|=Guajillo chile sauce,@k-ranch,@k-creamy-toum,mayonnaise+mustard|=Mustard mayo,ketchup+mayonnaise|=Burger sauce,chipotle+mayonnaise|=Chipotle mayo,yogurt+fresh-herbs|=Herb yogurt,bbq-sauce,hot-sauce"] ] },
{ id: "soft-eggs", img: "c-french-omelette", tags: "breakfast,quick,vegetarian", name: "Soft eggs", blurb: "Eggs cooked gently in butter until creamy: soft scrambled, large-curd, or a French omelette.", how: ["Crack the eggs into a bowl, add a pinch of salt and beat until no streaks of white are left.", "Melt the butter in a nonstick pan over medium-low heat until it foams but doesn't brown.", "Pour in the eggs and stir slowly with a spatula for a scramble, or shake the pan and roll it for an omelette.", "Take the pan off the heat while the eggs still look slightly wet. They finish cooking from the leftover heat.", "Add cheese or add-ins in the last 20 seconds, finish with herbs and pepper, and serve on warm bread right away."], tip: "Low heat is the secret to creamy eggs. High heat makes them rubbery.", slots: [
 ["Style","pro","egg|=Soft scrambled eggs,egg|=Large-curd scramble,egg|=French omelette,egg|=Folded cheese omelette,egg|=Sunny-side-up eggs,egg|=Jammy soft-boiled eggs"], ["Fat","dairy","butter,olive-oil,cream|=Splash of cream,ghee,cream-cheese|=Cream cheese stirred in at the end"],
 ["Add-in","veg","cheese|=Grated cheese,mushroom|sautéed,spinach|wilted,tomato|=Diced tomato,feta|=Crumbled feta,onion+bell-pepper|=Sautéed onion and pepper,tomato+onion|=Tomato and onion,sausage|=Sliced sujuk,mushroom+spinach|=Sautéed mushrooms and spinach"], ["Finish","herb","fresh-herbs|=Chives,black-pepper,chili-flakes,zaatar,chili-oil,hot-sauce,fresh-herbs|=Parsley,scallion"],
 ["Serve with","grain","bread|=Toast,pita,flatbread,potato|=Hash browns,pita|=Baladi bread,avocado+bread|=Sliced avocado on toast"] ] },
{ id: "risotto", img: "c-risotto-milanese", tags: "italian,dinner", name: "Risotto", blurb: "Toast the rice, simmer it in stock until nearly done, then finish with butter and cheese until creamy.", how: ["Keep the stock hot in a pot next to the pan.", "Soften the shallot or onion in butter or oil over medium heat for 3 to 4 minutes without browning. Add the rice and stir for 1 to 2 minutes until the edges turn translucent.", "Add a splash of stock or a squeeze of lemon to deglaze, then add stock a ladleful at a time, stirring often and letting each addition absorb before the next.", "After 18 to 20 minutes the rice should be creamy with a slight bite. Add the flavor ingredient (mushrooms, pumpkin, spinach, saffron) near the end.", "Take the pan off the heat and stir in the butter and cheese hard for a minute. Loosen with a splash of stock and serve right away."], tip: "A good risotto flows slowly across the plate. If it's stiff, stir in a little more stock.", slots: [
 ["Aromatics","veg","shallot,onion,garlic,leek,scallion|=Scallion whites"], ["Rice","grain","rice|=Arborio rice,rice|=Carnaroli rice,rice|=Egyptian short-grain rice"],
 ["Liquid","sauce","stock|chicken,stock|vegetable,bouillon|=Water & a bouillon cube,stock+lemon|=Chicken stock with a squeeze of lemon,stock+mushroom|=Mushroom stock"], ["Flavor","herb","saffron,mushroom|browned,pumpkin|roasted,spinach|wilted,lemon|=Lemon zest,peas+lemon|=Peas and lemon zest,cauliflower|roasted,chicken|=Grilled chicken pieces,shrimp+garlic|=Garlic shrimp"],
 ["Finish","dairy","parmesan+butter|=Parmesan and butter,butter,cheese|=Any melting cheese,cream|=Splash of cream,parmesan+lemon|=Parmesan and lemon zest,cream-cheese|=Cream cheese for extra creaminess"] ] },
{ id: "quick-pickles", img: "c-pickled-onions", tags: "quick,budget,vegetarian", name: "Quick pickles", blurb: "Slice a vegetable, pour a hot salted vinegar brine over it, and chill. Ready in a couple of hours and good on everything.", how: ["Slice the vegetable thin and evenly (2 to 3 mm) and pack it into a clean jar.", "Heat equal parts vinegar and water with a big pinch of salt (about 2% of the liquid by weight) and a little sugar until dissolved.", "Add the flavor ingredients (chili flakes, garlic, peppercorns, dill) to the jar.", "Pour the hot brine over the vegetables until they are fully covered.", "Cool for 30 minutes, then seal and refrigerate for at least 2 hours. They're best after a day and keep about 2 weeks."], tip: "Keep the vegetables under the liquid, or the top ones go soft.", slots: [
 ["Vegetable","veg","onion|=Red onion,carrot|julienned,cucumber|sliced,cabbage|shredded,radish|sliced,chili|sliced,cauliflower|=Cauliflower florets,bell-pepper|=Bell pepper strips,green-beans,cabbage+carrot|=Cabbage and carrot mix"], ["Acid","sauce","white-vinegar|=White vinegar,rice-vinegar|=Rice vinegar,lime|=Lime juice for a few days,lemon|=Lemon juice for a few days"],
 ["Sweetener","other","sugar|=A little sugar,honey|=A little honey"], ["Flavor","herb","chili-flakes,garlic|=Garlic cloves,black-pepper|=Peppercorns,fresh-herbs|=Dill,cumin,ginger|=Sliced ginger,turmeric,fresh-herbs|=Mint"] ] },
{ id: "dressed-steak", img: "c-steak-lettuce-wraps", tags: "quick,high-protein,dinner", name: "Dressed steak", blurb: "Sear a thin steak hard, slice it against the grain, and toss it in a punchy citrus and garlic dressing.", how: ["Take the steak out of the fridge 20 minutes before cooking, pat it very dry and salt it generously.", "Mix the dressing in a bowl and taste it. It should be punchy.", "Heat a heavy pan until smoking, add a little oil and sear the steak 2 to 3 minutes per side. Pull it at about 57 C (135 F) for medium-rare, and cook longer if you prefer it more done.", "Rest it on a board for 5 minutes, then slice thinly against the grain.", "Toss the slices in half the dressing, serve with the sides and finish with herbs, seeds or chili."], tip: "Cutting across the lines of the meat makes even a lean cut tender.", slots: [
 ["Steak","pro","beef|=Flank steak,beef|=Skirt steak,beef|=Flatiron steak,chicken|=Chicken thighs,beef|=Sirloin steak,beef|=Ribeye steak,beef|=Thin beef cutlets,lamb|=Lamb chops"], ["Dressing","sauce","olive-oil+soy-sauce+lime+garlic|=Citrus soy vinaigrette,sesame-oil+soy-sauce+lime+garlic|=Sesame lime vinaigrette,olive-oil+lemon+garlic+fresh-herbs|=Lemon garlic and herbs,tahini+lemon+garlic|=Lemon tahini,fresh-herbs+garlic+olive-oil+lemon|=Chimichurri-style,lime+chili+honey|=Chili-lime,honey+mustard|=Honey mustard,yogurt+garlic|=Garlic yogurt"],
 ["Serve with","grain","lettuce|=Bib lettuce cups,rice,quinoa,tortilla,pita,arugula,potato|=Roasted potato wedges,couscous,pita|=Warm pita"], ["Finish","other","seeds|toasted,fresh-herbs|=Cilantro,chili-flakes,scallion,chili-oil,feta|=Crumbled feta,nuts|toasted"] ] },
{ id: "baked-pasta", img: "k-beef-lasagna", tags: "dinner,italian,egyptian,meal-prep", name: "Baked pasta", blurb: "Pasta layered with a saucy filling and a creamy layer, topped with cheese and baked until golden.", how: ["Heat the oven to 200 C (400 F). Boil the pasta 3 minutes short of the package time, because it finishes in the oven, then drain.", "Cook the filling until browned and the liquid has cooked off, then simmer it in tomato sauce until thick.", "Make the creamy layer (béchamel or cheese sauce) and season it well.", "Mix the pasta with the filling, or layer them in a baking dish, and pour the creamy layer over the top.", "Top with cheese and bake 25 to 30 minutes until bubbling and golden. Rest for 10 minutes so it cuts cleanly."], tip: "A watery filling makes it collapse. Simmer the sauce until a spoon leaves a clear trail.", slots: [
 ["Pasta","grain","pasta|=Penne,pasta|=Macaroni,pasta|=Rigatoni,pasta|=Lasagna sheets,pasta|=Fusilli,pasta|=Ziti,pasta|=Shells,pasta|=Whole wheat penne,pasta|=Cavatappi"], ["Filling","pro","beef|=Seasoned ground beef sauce,beef+lamb|=Beef and lamb sauce,chicken|=Cubed chicken,mushroom+spinach|=Mushroom and spinach,tuna,lentils|=Lentil sauce,turkey|=Ground turkey sauce,chicken|=Shredded chicken in tomato sauce,sausage+bell-pepper|=Beef sausage and peppers,spinach+cottage-cheese|=Spinach and cottage cheese,zucchini+bell-pepper+tomato-sauce|=Roasted vegetables in tomato sauce"],
 ["Creamy layer","dairy","@k-bechamel,@k-cheese-sauce,cream,cottage-cheese,sour-cream,cream-cheese|=Cream cheese sauce,cream+parmesan|=Cream and parmesan"], ["Topping","dairy","cheese|=Mozzarella,cheese|=Roumy cheese,cheese|=Cheddar,parmesan,bread|=Breadcrumbs,cheese+parmesan|=Mozzarella and parmesan,cheese|=Provolone,bread+parmesan|=Breadcrumbs and parmesan"] ] },
{ id: "breaded-fried", img: "c-spicy-chicken-tenders", tags: "dinner,lunch,high-protein,american", name: "Breaded and fried", blurb: "Soak, coat and fry until crisp, then serve with a dip, on rice or fries, or stacked in a bun as a sandwich.", how: ["Pat the protein dry, cut it to an even thickness (butterfly or pound chicken breast to 1.5 cm) and salt it.", "Soak it in the soak mixture for at least 30 minutes, up to overnight, in the fridge.", "Mix the coating. Rub a few spoonfuls of the soak into the dry mix to make little clumps that fry into craggy, crunchy bits.", "Press the protein firmly into the coating, flip and press again. Rest it 10 minutes so the crust sticks.", "Heat enough oil to deep fry to 175 C (350 F), then fry 4 to 6 minutes, turning once, until deep golden and the chicken reaches 74 C (165 F). Drain on a rack and salt right away."], tip: "Don't crowd the pot. Fry in batches so the oil stays near 175 C (350 F), or the crust turns greasy.", slots: [
 ["Protein","pro","chicken|=Chicken breast cutlets,chicken|=Boneless thighs,chicken|=Chicken tenders,chicken|=Bone-in pieces,fish|=Fish fillets,shrimp,tofu|=Firm tofu slabs,beef|=Thin beef schnitzel,turkey|=Turkey cutlets,cauliflower|=Cauliflower florets,halloumi|=Halloumi sticks"], ["Soak","dairy","buttermilk,milk,yogurt,milk+hot-sauce|=Milk and hot sauce,milk+white-vinegar|=Milk and a splash of vinegar,egg|=Beaten egg,yogurt+lemon|=Yogurt and lemon,milk+lemon|=Milk and lemon juice,yogurt+hot-sauce|=Yogurt and hot sauce"],
 ["Coating","grain","flour+cornstarch|=Flour and cornstarch,flour+cornstarch+paprika+garlic-powder|=Spiced flour and cornstarch,flour+egg+bread|=Flour then egg then breadcrumbs,bread|=Panko breadcrumbs,cornstarch|=Cornstarch only,flour+cornstarch+baking-powder|=Flour cornstarch and baking powder,oats+flour|=Oats and flour"], ["Seasoning","herb","@k-fried-chicken-seasoning,paprika+garlic-powder|=Paprika and garlic,cumin+coriander|=Cumin and coriander,zaatar,chili-flakes|=Chili flakes,black-pepper+white-pepper|=Black and white pepper,garlic-powder+chili-powder|=Garlic and chili powder,oregano+garlic-powder|=Oregano and garlic powder"],
 ["Dip or sauce","sauce","@k-ranch,@k-cheese-sauce,@c-creamy-buffalo-sauce,@k-creamy-toum,hot-sauce,ketchup+mayonnaise|=Ketchup mayo,honey+mustard|=Honey mustard,mayonnaise+hot-sauce|=Spicy mayo,mayonnaise+mustard+hot-sauce|=Dijon hot-sauce mayo,bbq-sauce,blue-cheese+sour-cream|=Blue cheese dip,mayonnaise+garlic|=Garlic mayo,sweet-chili|=Sweet chili sauce,honey+hot-sauce|=Honey hot sauce,tahini|=Tahini dip"], ["Serve with","grain","potato|=Fries,rice,bread|=Brioche bun,bread|=Soft sandwich bun,bread|=Hoagie roll,pita,tortilla|=Wrap,bread|=Toast,@c-brioche-burger-buns,@c-hoagie-rolls,potato|=Mashed potatoes"],
 ["Crunch","veg","cucumber|pickled,lettuce|shredded,onion|pickled,cabbage|+slaw,tomato|+slices,@c-pickled-onions,cabbage|shredded,chili|pickled"] ] },
{ id: "pizza", img: "k-homemade-pizza", tags: "dinner,italian", name: "Pizza", blurb: "A stretched dough base, a quick sauce, melted cheese and toppings, baked very hot.", how: ["Put a baking tray or stone in the oven and heat it as hot as it goes, about 250 C (480 F), for 30 minutes.", "Stretch the dough on floured parchment into a thin round, about 30 cm, with a slightly thicker rim.", "Spread a thin layer of sauce, leaving a 2 cm border, then add the cheese and toppings. Pre-cook mushrooms and other watery vegetables, and don't overload it.", "Brush the crust with oil, slide the pizza with its parchment onto the hot tray and bake 8 to 10 minutes until the crust is deep golden and the cheese is spotted brown.", "Rest for 2 minutes, then finish with basil, oil or chili and slice."], tip: "A very hot oven and a thin layer of sauce matter more than the toppings.", slots: [
 ["Base","grain","@k-pizza-dough,pita|=Pita pizza,flatbread|=Naan pizza,tortilla|=Thin tortilla crust,@c-focaccia"], ["Sauce","sauce","@k-pizza-sauce,pesto,garlic+olive-oil|=Garlic and olive oil,cream|=Cream sauce,tomato-sauce,bbq-sauce|=Barbecue sauce,@k-ranch,@k-creamy-toum"],
 ["Cheese","dairy","cheese|=Mozzarella,feta,halloumi,parmesan,cheese|=Cheddar,cheese+parmesan|=Mozzarella and parmesan,cheese|=Cheddar and mozzarella"], ["Toppings","veg","chicken|=Cooked chicken,mushroom,bell-pepper,onion,tuna,spinach,tomato|=Sliced tomato,pepperoni,olives,sausage|=Beef sausage,beef-bacon,corn,chili|=Jalapeños"],
 ["Finish","herb","oregano,chili-flakes,olive-oil|=Drizzle of olive oil,hot-sauce,fresh-herbs|=Basil,honey+chili-flakes|=Hot honey,garlic+olive-oil|=Garlic olive oil"] ] },
{ id: "loaded-baked-potato", img: "c-chili-cheese-baked-potato", tags: "american,dinner,high-protein", name: "Loaded baked potato", blurb: "A big baked potato split open and piled with a hot protein, a sauce, melted cheese and something fresh and crunchy.", how: ["Heat the oven to 220 C (425 F). Scrub the potatoes, poke them all over with a fork and microwave them for 3 minutes for a head start.", "Rub with oil and salt and bake 30 to 45 minutes until the skin is crisp and the inside is tender.", "Cook the protein while they bake and keep it warm.", "Slice the potatoes open, fluff the inside with a fork and add the cheese so it starts to melt.", "Pile on the protein, drizzle with sauce and finish with the fresh topping."], tip: "For a really crisp skin, skip the foil and don't wrap the potato.", slots: [
 ["Potato","veg","potato|=Baked russet potato,sweet-potato|=Baked sweet potato"], ["Protein","pro","beef|=Chili beef,chicken|=Pulled chicken,chicken|=Buffalo chicken,chicken|=Grilled chicken,black-beans|=Spicy black beans,beef|=Taco beef,shrimp+garlic|=Garlic shrimp,tuna+corn|=Tuna and corn,mushroom+spinach|=Mushrooms and spinach,@k-chicken-shawarma,@c-chipotle-chicken-thighs"],
 ["Sauce","sauce","bbq-sauce,sour-cream,blue-cheese|=Crumbled blue cheese,blue-cheese+sour-cream|=Blue cheese sour cream,yogurt|=Plain yogurt,hot-sauce,@k-ranch,@c-creamy-buffalo-sauce,yogurt+garlic|=Garlic yogurt,chipotle+sour-cream|=Chipotle sour cream,tahini,@k-cheese-sauce"], ["Cheese","dairy","cheese|=Cheddar,cheese|=Monterey jack,cheese|=Mozzarella,@k-cheese-sauce,cheese|=Mozzarella and cheddar,feta"],
 ["Fresh topping","veg","cabbage|+slaw,cucumber|pickled,scallion,tomato|=Diced tomato,chili|pickled,onion|pickled,@c-pickled-onions,corn,chili|=Jalapeños,fresh-herbs|=Fresh herbs"] ] }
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
"half-and-half|Equal parts milk and heavy cream|It will not whip.|cook,bake,dairy",
"evaporated milk|Regular milk simmered down to half its volume (480 mL becomes 240 mL); 60 g (1/2 cup) whole milk powder mixed with 180 mL (3/4 cup) water|Each option replaces 240 mL (1 cup) of evaporated milk.|cook,bake,dairy",
"mascarpone|Cream cheese beaten with a splash of cream; Thick labneh|For desserts, spreads and creamy sauces.|cook,bake,dairy",
"ricotta|Cottage cheese, drained and blended smooth; Thick labneh or strained yogurt|For fillings and bakes.|cook,bake,dairy",
"labneh|Plain yogurt strained in a clean cloth for 6 hours or overnight; Greek yogurt|For spreads, dips and bowls.|cook,dairy",
"roumy cheese/جبنة رومي|Pecorino or aged cheddar; Parmesan|Go easy on the salt, because roumy cheese is salty.|cook,dairy",
"cheddar|Colby jack or monterey jack; Gouda or provolone|They melt in a similar way.|cook,dairy",
"egg white|2 tbsp aquafaba (the liquid from canned chickpeas) per egg white|For meringues and light batters.|bake,egg-free,protein",
"cake flour|1 cup (125 g) all-purpose flour with 2 tbsp removed and 2 tbsp cornstarch added|Sift them together twice for a lighter crumb.|bake,grains",
"bread flour|All-purpose flour, same amount|The crumb will be a little less chewy.|bake,grains",
"instant yeast|Active dry yeast, 25% more, dissolved in warm water first; Fresh yeast, 3 times the amount|Allow a little more rising time with active dry yeast.|bake",
"vanilla extract|A small pinch of vanillin powder (فانيليا), because it is much stronger; Vanilla sugar in place of some of the sugar in the recipe|For cakes, pancakes and desserts.|bake",
"panko|Plain breadcrumbs, a little less; Crushed cornflakes|The coating will be less airy.|cook,grains",
"dijon mustard/dijon|Yellow mustard with a pinch of white vinegar; Whole-grain mustard|For dressings, sauces and sandwiches.|cook,sauces",
"barbecue sauce|1/4 cup ketchup with 1 tbsp honey, 1 tsp vinegar, 1/2 tsp smoked paprika and a pinch of garlic powder|Stir and taste, then adjust the sweetness and smoke.|cook,sauces",
"hot sauce/sriracha|Chili flakes steeped in a splash of vinegar; Harissa thinned with lemon juice; Fresh chili blended with garlic and vinegar|For heat in sauces and marinades.|cook,sauces",
"hoisin sauce|1 tbsp soy sauce with 1 tsp honey, 1 tsp peanut butter or tahini and a drop of vinegar; Oyster sauce with a pinch of sugar|For stir-fries and glazes.|cook,sauces",
"gochujang|1 tbsp harissa or chili paste with 1 tsp tomato paste, 1 tsp honey and a splash of soy sauce; Sriracha with a little honey|Less funky than the real thing.|cook,sauces",
"pomegranate molasses|Per 1 tbsp: 1 tbsp lemon juice with 1 tsp honey; Balsamic vinegar with a pinch of sugar|For dressings, marinades and stews.|cook,acids",
"chinese black vinegar|Balsamic vinegar; Rice vinegar with a splash of soy sauce and a pinch of sugar|For noodles and dipping sauces.|cook,acids",
"sesame oil|A little neutral oil with a spoonful of tahini or crushed toasted sesame seeds|The flavor will be milder.|cook,fats",
"curry powder|Garam masala with a pinch of turmeric; Equal parts cumin, coriander and turmeric|For curries and katsu sauce.|cook,spices",
"cumin|Ground coriander with a pinch of paprika; Caraway, half the amount|For stews and spice rubs.|cook,spices",
"cinnamon|Allspice, half the amount; A pinch of nutmeg|For baking and rice.|bake,cook,spices",
"allspice|Baharat (بهارات مشكلة), same amount; Per 1 tsp: 1/2 tsp cinnamon, 1/4 tsp nutmeg and 1/4 tsp cloves|For kofta, marinades and baking.|cook,bake,spices",
"nutmeg|Allspice or cinnamon, half the amount; Mace|For béchamel and baking.|bake,cook,spices",
"white pepper|Black pepper, a little less|You will see dark specks in pale sauces.|cook,spices",
"turmeric|Curry powder, same amount; A pinch of saffron for color only|The flavor is different.|cook,spices",
"saffron|1/4 tsp turmeric for color; Safflower (عصفر) for color only|The flavor is different.|cook,spices",
"sumac|Lemon zest, same amount, with a squeeze of lemon juice|For salads and grills.|cook,spices,acids",
"cilantro/fresh coriander|Parsley with a squeeze of lime; Mint in salads and bowls|For garnish and sauces.|cook,spices",
"dill|Parsley with a squeeze of lemon; Fennel fronds; Dried dill, 1/3 of the amount|For sauces and yogurt dips.|cook,spices",
"fenugreek leaves/kasoori methi|A pinch of curry powder; Or leave it out|For curries.|cook,spices",
"leek|Onion, about 3/4 of the amount; Scallion whites|For soups and sautés.|cook,vegetables",
"celery|Fennel bulb; Diced carrot with a few parsley stems|For stocks, soups and tuna salad.|cook,vegetables",
"dried chickpeas/dried black beans/dried beans|1 can (400 g), drained, replaces about 100 g dried beans once cooked|Skip any salt added to the cooking water in the recipe.|cook,protein",
"egg noodles/lo mein noodles|Spaghetti or linguine; Ramen noodles without the flavor packet|Cook to the package time.|cook,grains",
"hamburger buns/brioche buns|Soft sandwich rolls; Toasted sliced bread; Pita for a flatter burger|For burgers and sandwiches.|cook,grains",
"flank steak/skirt steak/flatiron steak/sirloin steak|Any of these, sliced thin against the grain; Ribeye for a richer result; Chuck, sliced very thin, which is chewier|For stir-fries and grills.|cook,protein",
"white fish fillets/white fish|Tilapia, sea bass (قاروص) or cod|For frying and baking.|cook,protein",
"cashews|Blanched almonds, same amount; Sunflower seeds|For sauces and stir-fries.|cook",
],
// Recipe pictures: "recipe-id:WxH". Files: img/<id>.jpg (full size) and img/t/<id>.jpg (thumbnail). A framework can reuse a recipe picture with img: "recipe-id".
images: ["c-chipotle-bowl:900x600", "c-harissa-wrap:900x600", "c-black-pepper-beef:900x900", "c-butter-chicken:900x506", "c-shawarma-wrap:900x742", "c-pollo-asado-burrito:900x900", "c-chicken-ginger-stir-fry:900x600", "c-spicy-beef-lo-mein:900x900", "c-shrimp-lo-mein:900x900", "c-crispy-chili-beef:900x599", "c-risotto-milanese:900x599", "c-cacio-e-pepe:900x600", "c-pasta-alla-checca:900x900", "c-gochujang-chicken-bowl:900x900", "c-banh-mi-bowl:900x900", "c-chicken-potato-bowl:900x900", "c-chicken-fajita-bowl:900x900", "c-beef-yellow-rice-bowl:900x900", "c-southwest-chicken-bowl:900x900", "c-french-omelette:900x900", "c-spicy-egg-sandwich:900x900", "c-sausage-gravy-biscuits:900x824", "c-bec-bagel:900x900", "c-cream-cheese-bacon-tomato:900x704", "c-hash-browns:900x506", "c-chorizo-breakfast-burrito:900x900", "c-scrambled-eggs:900x506", "c-grilled-chicken-deluxe:900x506", "c-steak-lettuce-wraps:900x599", "c-pickled-onions:900x900", "c-jalapeno-chopped-cheese:900x900", "c-pambazo:900x506", "c-spicy-garlic-noodles:900x506", "c-meatball-sub:900x900", "c-smashed-sausage-hoagie:900x600", "c-chipotle-chicken-thighs:900x900", "c-mushroom-risotto:900x600", "c-mcdonalds-fries:900x900", "c-kofta-beef-bowl:900x890", "c-teriyaki-chicken-bowl:900x600", "c-black-pepper-chicken-club:900x600", "c-braised-beef-cottage-pie:900x599", "c-sausage-sourdough-casserole:900x900", "c-king-ranch-casserole:900x599", "c-pulled-chicken-slaw-potato:900x599", "c-chili-cheese-baked-potato:900x599", "c-buffalo-chicken-baked-potato:900x599", "c-lox-cream-cheese-bagel:900x900", "c-croque-madame:900x506", "c-peanut-banana-crunch-bowl:900x600", "c-rosemary-garlic-pan-sauce-chicken:900x900", "c-baladi-kofta-rice-plate:900x900", "c-potato-cheddar-pierogi:900x900", "c-chicken-parmesan:676x900", "c-spatchcock-chicken-green-sauce:900x600", "c-spicy-chicken-tenders:900x675", "c-chicken-fried-rice:900x900", "c-general-tsos-chicken:900x600", "c-jollof-rice-chicken:900x506", "c-chicken-yellow-rice-dill-sauce:900x900", "c-potato-gnocchi-brown-butter-sage:900x900", "c-one-pot-sausage-broccoli-pasta:900x506", "c-fiery-carbonara:900x600", "c-chili-oil-beef-noodles:900x900", "c-whole-wheat-sausage-broccolini-pasta:900x900", "c-spinach-carbonara:900x506", "c-philly-cheesesteak-cheese-sauce:900x900", "c-18-minute-chicken-burrito:900x900", "c-500-calorie-burger:900x900", "c-20-minute-fried-chicken-sandwich:900x506", "c-weeknight-chicken-burrito:900x900", "c-chick-fil-a-style-sandwich:900x900", "c-homemade-big-mac:900x900", "c-chicken-katsu-sandwich:900x900", "c-crunchwrap-supreme:900x602", "c-chicken-doner-kebab:545x418", "c-spicy-italian-chicken-sandwich:900x600", "c-chicken-snack-wrap:900x599", "c-focaccia:900x900", "c-sandwich-baguettes:900x900", "c-brioche-burger-buns:900x900", "c-hoagie-rolls:900x900", "c-all-purpose-noodle-sauce:900x647", "c-creamy-buffalo-sauce:900x506", "c-figgy-pudding:900x675", "s-egg-fried-rice:643x900", "k-protein-pancakes:900x675", "k-cottage-cheese-pasta:900x675", "c-quick-mayo:900x712", "k-teriyaki-chicken:554x554", "k-baked-mac-and-cheese:675x900", "k-bechamel:678x452", "k-beef-stroganoff:452x678", "k-caesar-dressing:821x900", "k-caesar-salad:600x900", "k-chicken-alfredo:452x678", "k-chicken-katsu-curry:554x554", "k-chicken-shawarma:417x736", "k-chili-oil:900x900", "k-easy-mac-and-cheese:675x900", "k-egyptian-kofta:335x597", "k-fried-chicken-seasoning:771x900", "k-crispy-fried-chicken:900x720", "s-tomato-pasta:452x678", "k-hawawshi:335x597", "k-cheese-sauce:452x678", "k-hot-sauce:640x640", "k-ketchup:452x678", "k-korean-fried-chicken:638x480", "k-beef-lasagna:720x900", "k-lemon-chicken:454x676", "s-lentil-soup:900x600", "k-loaded-nachos:468x654", "k-macaroni-bechamel:640x427", "k-pizza-dough:900x702", "k-pizza-sauce:638x480", "k-homemade-pizza:900x900", "k-ranch:900x874", "s-shakshuka:900x600", "s-sheet-pan-chicken:468x654", "k-smash-burger:900x900", "k-condensed-milk:452x678", "s-tahini-chickpea-bowl:452x678", "k-classic-toum:678x452", "k-foolproof-toum:678x452", "k-creamy-toum:678x452", "c-tuna-salad:900x600", "k-chicken-tenders:900x675"],
// Time needed: "recipe-id:minutes". A trailing ":w" means extra waiting time (chilling, rising, marinating) comes on top, see the recipe notes. Your own recipes have a time field in the editor.
times: ["s-lentil-soup:35", "s-egg-fried-rice:15", "s-tomato-pasta:25", "s-sheet-pan-chicken:55", "s-tahini-chickpea-bowl:15", "s-shakshuka:30", "c-chipotle-bowl:60", "c-harissa-wrap:10", "c-black-pepper-beef:45", "c-butter-chicken:60", "c-shawarma-wrap:20", "c-pollo-asado-burrito:60", "c-chicken-ginger-stir-fry:30", "c-spicy-beef-lo-mein:50", "c-shrimp-lo-mein:45", "c-crispy-chili-beef:45", "c-risotto-milanese:50", "c-cacio-e-pepe:45", "c-pasta-alla-checca:15", "c-gochujang-chicken-bowl:45", "c-banh-mi-bowl:60", "c-chicken-potato-bowl:60", "c-chicken-fajita-bowl:120", "c-beef-yellow-rice-bowl:40", "c-southwest-chicken-bowl:45", "c-french-omelette:15", "c-spicy-egg-sandwich:20", "c-sausage-gravy-biscuits:30", "c-bec-bagel:25", "c-cream-cheese-bacon-tomato:20", "c-hash-browns:135", "c-chorizo-breakfast-burrito:25", "c-scrambled-eggs:10", "c-grilled-chicken-deluxe:35", "c-steak-lettuce-wraps:30", "c-pickled-onions:15:w", "c-jalapeno-chopped-cheese:25", "c-pambazo:45", "c-spicy-garlic-noodles:30", "c-meatball-sub:60", "c-smashed-sausage-hoagie:30", "c-chipotle-chicken-thighs:30", "c-mushroom-risotto:40", "c-mcdonalds-fries:45", "c-kofta-beef-bowl:30", "c-teriyaki-chicken-bowl:45", "c-black-pepper-chicken-club:30", "c-braised-beef-cottage-pie:360", "c-sausage-sourdough-casserole:70", "c-king-ranch-casserole:85", "c-pulled-chicken-slaw-potato:120", "c-chili-cheese-baked-potato:45", "c-buffalo-chicken-baked-potato:50", "c-lox-cream-cheese-bagel:10", "c-croque-madame:25", "c-peanut-banana-crunch-bowl:5", "c-rosemary-garlic-pan-sauce-chicken:30", "c-baladi-kofta-rice-plate:75", "c-potato-cheddar-pierogi:90", "c-chicken-parmesan:70", "c-spatchcock-chicken-green-sauce:60", "c-spicy-chicken-tenders:75", "c-chicken-fried-rice:60", "c-general-tsos-chicken:90", "c-jollof-rice-chicken:85", "c-chicken-yellow-rice-dill-sauce:40", "c-potato-gnocchi-brown-butter-sage:120", "c-one-pot-sausage-broccoli-pasta:30", "c-fiery-carbonara:20", "c-chili-oil-beef-noodles:45", "c-whole-wheat-sausage-broccolini-pasta:30", "c-spinach-carbonara:20", "c-philly-cheesesteak-cheese-sauce:22", "c-18-minute-chicken-burrito:18", "c-500-calorie-burger:25", "c-20-minute-fried-chicken-sandwich:20", "c-weeknight-chicken-burrito:45", "c-chick-fil-a-style-sandwich:25", "c-homemade-big-mac:18", "c-chicken-katsu-sandwich:22", "c-crunchwrap-supreme:30", "c-chicken-doner-kebab:150", "c-spicy-italian-chicken-sandwich:30", "c-chicken-snack-wrap:35", "c-focaccia:360", "c-sandwich-baguettes:210", "c-brioche-burger-buns:170", "c-hoagie-rolls:180", "c-all-purpose-noodle-sauce:10", "c-creamy-buffalo-sauce:20", "c-figgy-pudding:240", "c-quick-mayo:10", "c-tuna-salad:10", "k-cheese-sauce:10", "k-hot-sauce:25", "k-ranch:10:w", "k-caesar-dressing:10", "k-caesar-salad:35", "k-easy-mac-and-cheese:20", "k-baked-mac-and-cheese:60", "k-fried-chicken-seasoning:5", "k-crispy-fried-chicken:75:w", "k-chicken-tenders:40:w", "k-bechamel:20", "k-macaroni-bechamel:90", "k-hawawshi:45", "k-beef-lasagna:105", "k-egyptian-kofta:30:w", "k-chicken-shawarma:40:w", "k-smash-burger:25", "k-loaded-nachos:35", "k-chicken-alfredo:35", "k-classic-toum:20", "k-foolproof-toum:25", "k-creamy-toum:5:w", "k-beef-stroganoff:40", "k-lemon-chicken:30", "k-pizza-dough:20:w", "k-pizza-sauce:5", "k-homemade-pizza:25:w", "k-chicken-katsu-curry:50", "k-teriyaki-chicken:30", "k-korean-fried-chicken:60", "k-protein-pancakes:20", "k-cottage-cheese-pasta:25", "k-condensed-milk:5:w", "k-ketchup:20", "k-chili-oil:20"],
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
{ id: "c-teriyaki-chicken-bowl", title: "Teriyaki chicken and cucumber rice bowl", servings: 3, tags: ["asian","dinner","high-protein","meal-prep","japanese","lunch"],
  ingredients: `# Chicken
600 g chicken breasts (about 3)
6 g salt (1% of the chicken's weight)
A drizzle of neutral oil, for searing
# Teriyaki sauce
60 g soy sauce
45 g rice vinegar
75 g water
40 g sugar
10 g fresh ginger, grated (about 1 inch)
1 clove garlic, grated
1 spoonful cornstarch, mixed with cold water into a slurry
# Furikake cucumber salad
200 g cucumbers, thinly sliced
20 g rice vinegar
5 g toasted sesame oil
5 g sugar
Furikake, to taste
Salt, to taste
# To serve
3 servings cooked sushi rice
Sesame seeds, for garnish
Togarashi, for garnish`,
  steps: `# Rice and chicken
Start the sushi rice following the package or rice cooker directions.
Butterfly the chicken breasts to an even thickness (or cut them into strips or cubes) and season with salt equal to 1% of their weight.
Heat a pan over medium-high heat, add the oil and sear the chicken on both sides until browned and cooked through.
For meal prep, refrigerate the chicken promptly and keep it unglazed until you are ready to serve.
# Teriyaki sauce
Combine the soy sauce, rice vinegar, water, sugar, ginger and garlic in a small saucepan and simmer for about 5 minutes, until it starts to reduce.
Stir a spoonful of cornstarch into some cold water, then add it to the sauce a little at a time until lightly thickened, using only as much as you need. Set aside.
# Cucumber salad
Toss the cucumbers with the rice vinegar, sesame oil, sugar and furikake. Taste and adjust.
# Glaze and serve
In a clean pan over medium heat, warm just enough teriyaki sauce to coat one serving of chicken. Add the cooked chicken (sliced or whole) and turn it until it is warmed through and the sauce clings.
Spoon warm rice into a bowl and top with the glazed chicken. Sprinkle with sesame seeds and togarashi, add the cucumber salad on the side, and serve extra sauce if you like.`,
  notes: `About 45 minutes. The original used mirin and sake; this version uses rice vinegar, water and a little extra sugar. Aim for a glaze that pours easily but is thick enough to cling to the chicken: use the slurry to thicken it or a splash of water to thin it. Leaving the chicken unglazed lets you cook ahead and warm it through in the sauce right before serving. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-black-pepper-chicken-club", title: "Black pepper chicken club sandwich", servings: 1, tags: ["quick","lunch","high-protein","american"],
  ingredients: `# Black pepper chicken cutlet
200 g chicken breast (1/2 lb)
2 g salt (1% of the chicken's weight)
Freshly ground black pepper, to taste
5 g neutral oil, for searing
# Sandwich
1 brioche bun
1 slice pepper jack cheese
2 slices beef bacon, cooked
15 g mayonnaise
Lettuce leaves
Tomato, sliced
Dill pickles, sliced`,
  steps: `# Chicken
Slice horizontally into the thickest part of the breast, stopping just before you cut all the way through, and open it like a book so it lies flat with an even thickness.
Weigh the flattened chicken and season both sides with salt equal to about 1% of its weight, then coat both sides generously with freshly ground black pepper.
# Beef bacon and bun
Cook the beef bacon in a skillet over medium heat, turning as needed, until crisp, then move it to a plate.
Toast the cut sides of the bun in the skillet (using a little of the beef bacon fat if you like) or in a toaster until golden. Set aside.
# Sear and melt
Preheat a pan over high heat and add a drizzle of oil to coat the surface. Sear the chicken until well browned on the bottom, flip it and keep searing until the thickest part reaches 68 C (155 F) on an instant-read thermometer.
Lay the cheese over the chicken, add a splash of water to the pan and cover so the steam melts the cheese. A kitchen torch also works.
# Assemble
Spread the mayonnaise on the bottom bun and add the tomato, lettuce and pickles.
Top the cheesy chicken with the beef bacon, set it on the bun, close the sandwich and serve.`,
  notes: `About 30 minutes. The original used bacon; this version uses beef bacon (turkey bacon also works). Butterflying lets the thick center and thin edges finish at the same time and gives more surface for seasoning and browning. Other spices or blends work in place of black pepper; if your blend contains salt, cut back the salt you add. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-braised-beef-cottage-pie", title: "Braised beef cottage pie", servings: 6, tags: ["dinner","high-protein","meal-prep","british"],
  ingredients: `# Braised beef filling
900 g chuck roast (2 lb), cut into large bite-sized cubes
9 g salt (1%)
30 g neutral oil
1/2 onion, diced
3 to 4 cloves garlic, crushed
30 g tomato paste (2 spoonfuls)
1000 g beef stock
15 g vinegar (a splash)
A small bundle of fresh thyme
2 bay leaves
Cornstarch slurry (cornstarch mixed with cold water), as needed
# Vegetables
400 g carrots, chopped
200 g frozen peas
# Parmesan potato topping
1200 g Yukon Gold potatoes (2.5 lb)
100 g milk (1/2 cup)
15 g butter (a knob)
25 g parmesan, grated (a handful), plus extra for the top
Nutmeg, freshly grated, to taste
Salt, to taste
Parsley, chopped, for garnish`,
  steps: `# Sear the beef
Season the cubed chuck generously with salt.
Heat a large Dutch oven over high heat with a generous drizzle of oil. Add the beef in a single layer and leave it undisturbed until deeply browned on at least one side. Move it to a plate or baking sheet.
# Build the braise
Lower the heat and add the onion and garlic to the same pot. Cook for a few minutes, scraping up the browned bits, until the onion starts to soften.
Stir in the tomato paste and let it fry briefly, then pour in the beef stock and vinegar and scrape the bottom of the pot to deglaze.
Return the beef and its juices to the pot, add the bay leaves and thyme, and bring to a gentle simmer. Cover with the lid slightly cracked.
# Braise
Move the pot to a 150 C (300 F) oven and braise for about 3 hours. The liquid should have reduced a lot and the beef should be nearly tender but not falling apart.
Remove the bay leaves and thyme, stir in the carrots and return the pot to the oven for about 1 more hour, until the beef is completely tender and the carrots are cooked but still have some texture.
# Potato topping
While the braise finishes, peel the potatoes and cut them into similar-sized pieces. Cover them with water in a pot, salt generously, bring to a boil and simmer for 10 to 15 minutes, until completely tender.
Drain well, then mash with the milk, butter, parmesan and a small grating of nutmeg until creamy. Taste and adjust the seasoning and texture.
# Finish and assemble
If a lot of fat has collected on top of the braise, skim it off with a spoon or lay a paper towel across the surface to absorb it. Taste and adjust the salt.
Stir a cornstarch slurry into the simmering liquid a little at a time until the sauce is thick enough to coat the beef and vegetables.
Spread the beef, carrots and sauce in an even layer in a casserole dish and scatter the frozen peas over it. Spoon over the mashed potatoes, spread them evenly and finish with more grated parmesan.
Bake now, or cover and refrigerate until you are ready to eat.
# Bake and broil
Heat the oven to 175 C (350 F) and bake for about 30 minutes, until the edges bubble and the middle is hot.
Switch the oven to high broil for the last few minutes, until the parmesan browns and the ridges and edges of the potato are crisp. Rest briefly, then scoop and finish with parsley if you like.`,
  notes: `About 6 hours. Serves 6 to 8. The original used red wine; this version uses extra beef stock plus a splash of vinegar. Any deep pot you can cover will do instead of a Dutch oven, even with foil as a lid. Everything can be prepped ahead: once assembled, the pie goes straight into the oven. The braising liquid still needs some acidity and aroma, so keep the splash of vinegar. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-sausage-sourdough-casserole", title: "Turkey sausage and sourdough breakfast casserole", servings: 4, tags: ["breakfast","meal-prep","high-protein","american"],
  ingredients: `# Egg base
10 eggs
100 g 2% milk
50 g cottage cheese
10 g Dijon mustard
3 g salt
Black pepper, to taste
Butter or oil, for greasing the dish
# Fillings
450 g turkey breakfast sausage (1 lb)
300 g sourdough bread, cubed
100 g Gruyère, shredded
75 g spinach (frozen, roughly chopped)
1 shallot, diced
A drizzle of neutral oil, for cooking
Chives, thinly sliced, for garnish
# Sauce
50 g mayonnaise
50 g ketchup
50 g hot sauce`,
  steps: `# Cook the fillings
Set a large skillet over high heat with a drizzle of oil. Add the sausage and press it into an even layer. Let it brown undisturbed for a few minutes, then break it up and keep cooking until browned and cooked through. Move it to a bowl and leave the fat in the pan.
Add the shallot and spinach to the same pan with a little more oil if needed. Cook until the shallot is soft and the spinach has thawed, then keep cooking until the excess moisture has evaporated. Stir the sausage back in and take the pan off the heat.
# Egg base
Heat the oven to 175 C (350 F). Whisk the eggs, milk, cottage cheese, mustard, salt and pepper in a large bowl until evenly combined.
# Assemble and bake
Grease an 8 by 8 inch baking dish. Spread most of the bread cubes over the bottom, add all the sausage and spinach, then scatter the rest of the bread on top, leaving some pieces sticking up.
Pour the egg mixture evenly over everything and give it a moment to settle between the bread. Top with the cheese.
Bake for 30 to 40 minutes, checking after 20 to 25, until the center is set and no longer looks wet or soupy.
# Sauce and serve
While it bakes, stir the ketchup, mayonnaise and hot sauce together until smooth, thinning with a small splash of water if needed for drizzling.
Let the casserole cool briefly, slice into portions and serve warm with the sauce and chives.
For leftovers, microwave a portion for about 1 minute, then crisp the bottom in a nonstick skillet.`,
  notes: `About 1 hour 10 minutes. Serves 4 to 8. Assemble it ahead for easy breakfasts through the week. Regular milk works in place of the 2% milk, but skim would water the casserole down. Any cooked breakfast meat can replace the turkey sausage (beef bacon, turkey ham or another breakfast sausage), and cheddar, Gouda, Swiss, Monterey Jack or American cheese can stand in for Gruyère. Other vegetables such as mushrooms, peppers, onions or broccoli work if you sauté them first so they release their moisture in the skillet rather than into the eggs. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-king-ranch-casserole", title: "Higher protein King Ranch casserole", servings: 6, tags: ["mexican","dinner","high-protein","meal-prep","american"],
  ingredients: `# Chicken
900 g chicken breasts (2 lb)
Salt, to taste
Neutral oil, for cooking
# Seasoned vegetables
1/2 white onion, diced
2 poblano peppers, diced
1 zucchini, diced
15 g neutral oil (a spoonful)
Cumin, to taste
Smoked paprika, to taste
Cayenne pepper, to taste
Salt, to taste
# Creamy sauce
300 g cream of mushroom soup (1 can)
300 g Rotel tomatoes and chiles (1 can)
50 g Monterey Jack cheese, grated
# For layering
12 corn tortillas
150 g Monterey Jack cheese, grated
# Garnishes
Hot sauce
Sour cream
Pickled onions
Cilantro, roughly chopped`,
  steps: `# Chicken
Season the chicken with salt and cook it by your preferred method (searing, poaching or roasting all work) until the center reaches 74 C (165 F).
Let it rest briefly, then shred or chop it into bite-sized pieces and set it aside.
# Vegetables
Heat the oil in a large skillet over medium-high heat. Add the onion, poblanos and zucchini and sprinkle with salt and the spices.
Cook for 8 to 10 minutes, until softened and most of their moisture has cooked off. Set aside.
# Creamy sauce
Stir the cream of mushroom soup, Rotel and 50 g of the cheese together in a bowl, adding a splash of water if it needs thinning.
# Layer and bake
Heat the oven to 175 C (350 F). Spread a thin layer of sauce over the bottom of a 9 by 13 inch baking dish and cover it with a layer of corn tortillas, tearing them to fit.
Add half of the chicken, vegetables, sauce and cheese, then repeat with another layer of tortillas and the remaining chicken, vegetables, sauce and cheese. Finish with a last layer of cheese.
Bake for 25 to 30 minutes, until bubbling at the edges and hot throughout. For more color, broil for another 1 to 2 minutes until the cheese browns in spots.
Rest for 10 to 15 minutes before slicing, and serve with hot sauce, sour cream, pickled onions, cilantro or any mix of them.`,
  notes: `About 1 hour 25 minutes. Serves 6 to 8. A protein-forward take on the classic Texas casserole: more chicken and vegetables, layered separately so it holds its shape instead of turning loose. Cooking the vegetables first drives off water so the casserole stays creamy rather than watery. Cream of chicken or cream of onion soup can replace cream of mushroom; or make a béchamel-style sauce from a butter and flour roux, milk and sautéed mushrooms. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-pulled-chicken-slaw-potato", title: "Pulled chicken and slaw baked potato", servings: 2, tags: ["american","dinner","high-protein"],
  ingredients: `# Baked potatoes
2 to 3 russet potatoes
A drizzle of neutral oil, to coat
A sprinkle of salt
# Pulled chicken
450 g boneless chicken thighs (1 lb), cut into cubes
5 g salt (1%)
10 g neutral oil
Water, to come about three-quarters of the way up the chicken
Barbecue sauce, for tossing
# Jalapeño cilantro slaw
1/8 head green cabbage, thinly sliced
1 carrot, shredded
1 jalapeño, minced
1 handful cilantro, chopped
A spoonful of mayonnaise
A sprinkle of celery seeds
Salt, to taste
Black pepper, to taste
Vinegar, to taste
# To finish
Low-fat sour cream
Extra barbecue sauce, for drizzling`,
  steps: `# Braise the chicken
Set a Dutch oven or heavy pot over medium-high heat, add the oil, then the chicken and salt.
Add enough water to come about three-quarters of the way up the chicken. Bring to a simmer, cover, reduce the heat and braise until the chicken is tender enough to shred, about 45 minutes.
# Bake the potatoes
Meanwhile, poke the potatoes all over with a fork and microwave for 3 minutes to give them a head start.
Rub with a little oil and salt, then bake at 220 C (425 F) for 30 to 45 minutes, until the skin is crisp and the center is tender.
# Brown and shred
When the chicken is tender, take the lid off and keep simmering until the water has evaporated. Let the fat left in the pot brown the pieces.
Once well colored, move the chicken out of the pot, let it cool and shred it with a fork or your hands.
# Slaw
Toss the cabbage with a small sprinkle of salt to season and soften it. Add the carrot, jalapeño, cilantro, celery seed, vinegar and mayonnaise and toss until coated. Taste and adjust with more salt, vinegar, mayo or celery seed.
# Sauce and serve
Return the shredded chicken to the pan over low heat and add just enough barbecue sauce to coat it. Stir until warm, glossy and evenly sauced.
Slice into the top of each baked potato and fluff the inside with a fork. Mix in some low-fat sour cream so the center turns creamy, pile on the hot barbecue chicken and top with the slaw. Finish with an extra drizzle of barbecue sauce and serve right away.`,
  notes: `About 2 hours. Serves 2 to 3. Carolina-style barbecue. The original used pork chops or tenderloin; this version uses chicken thighs, so start checking for shreddable tenderness after about 45 minutes. The method is stovetop and carnitas-style: braise in water until tender, then brown the pieces as the water evaporates for lean, shredded meat in less time. Celery seed is what makes the slaw taste like deli slaw; with none, add a squeeze of mustard for punch. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-chili-cheese-baked-potato", title: "Chili cheese baked potato", servings: 2, tags: ["american","dinner","high-protein"],
  ingredients: `# Baked potatoes
2 russet potatoes
A drizzle of neutral oil, to coat
A sprinkle of salt
# Quick beef chili
450 g ground beef, 90/10 (1 lb)
300 g crushed tomatoes (14 oz can)
A squeeze of tomato paste
1/8 onion, grated
10 g neutral oil
5 g chili powder
5 g cumin
3 g smoked paprika
5 g salt
# Toppings
56 g cheddar, grated
White onion, diced, to taste
Dill pickles, diced, to taste
Sour cream, a dollop
Cilantro, for garnish`,
  steps: `# Potatoes
Poke the potatoes all over with a fork and microwave for 3 minutes to give them a head start.
Rub with a little oil and salt and bake at 220 C (425 F) for about 30 minutes, until the skin is crisp and the center is tender.
# Chili base
Heat a skillet over medium heat and add the oil. Add the chili powder, cumin and smoked paprika and stir them into the oil until fragrant.
Before anything burns, add the grated onion and tomato paste and stir into a thick paste. Take the paste out of the pan and set it aside.
# Brown the beef
Add the beef to the same skillet and press it into the pan to sear, letting it brown on one side before breaking it into crumbles. Season with the salt and keep cooking and stirring until browned.
Return the chili paste to the pan and stir until the beef is evenly coated and the color deepens.
# Simmer
Add most of the can of crushed tomatoes and simmer for 4 to 5 minutes, stirring occasionally, until the canned flavor cooks out and the chili is thick and saucy.
Let it caramelize slightly at the edges of the pan, stir it back in, taste and adjust the seasoning, then turn off the heat.
# Assemble
Slice into the top of each potato and fluff the inside with a fork to make a potato bowl. Add the cheddar to the hot potato so it starts to melt.
Spoon a generous serving of hot chili on top and finish with onion, pickles, a dollop of sour cream and cilantro. Serve warm.`,
  notes: `About 45 minutes. Serves 2. Part of a high-protein baked potato series; lean ground beef keeps the macros protein-heavy, and the toppings can be whatever you have. Taking the chili paste out before browning gives the beef room to sear directly against the pan. The chili keeps well in the fridge, so make it ahead and reheat a portion when assembling. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-buffalo-chicken-baked-potato", title: "Buffalo chicken baked potato", servings: 2, tags: ["american","dinner","high-protein"],
  ingredients: `# Ground chicken
450 g chicken breasts (1 lb)
3 g salt
4 g chicken bouillon powder
1/2 shallot
10 g neutral oil
# Blue cheese sauce
70 g blue cheese, crumbled
140 g sour cream
A sprinkle of dried dill
A sprinkle of granulated garlic
20 cranks of black pepper
Water, as needed to thin the sauce
# Potatoes and assembly
2 to 3 russet potatoes
10 g neutral oil, for the potato skin
A sprinkle of salt, for the potatoes
Buffalo sauce, to taste
Scallions, sliced, for garnish`,
  steps: `# Potatoes
Poke the potatoes all over with a fork and microwave for 3 minutes to give them a head start.
Rub with a little oil and salt and bake at 220 C (425 F) for about 30 minutes, until the skin is crisp and the center is tender.
# Grind the chicken
Cut the chicken breast into rough cubes and process them in a food processor with the salt, bouillon powder and shallot for about 1 minute, until evenly chopped into a ground texture. Without a processor, finely chop the chicken and shallot by hand until it looks like coarse ground chicken.
# Brown the chicken
Heat a pan over high heat and add the oil. Spread the chicken in an even layer and leave it undisturbed for a couple of minutes to brown deeply on the bottom.
Flip the larger pieces and keep browning until the edges are crusty, then break it into small, pebbly pieces with a spatula or potato masher. Take it off the heat and set it aside.
# Blue cheese sauce
Blend the blue cheese, sour cream, dill, garlic, black pepper and water in a jar or blending cup until mostly smooth. Add more water until the sauce is pourable but still thick.
# Sauce the chicken
Set a pan over medium heat with a thin layer of buffalo sauce and bring it to a simmer. Add the cooked chicken and toss until heated through and coated, adding more buffalo sauce if you want it saucier. Turn off the heat.
# Assemble
Slice into the top of each potato and fluff the inside with a fork to make a bowl. Drizzle some blue cheese sauce into the potato, spoon the buffalo chicken on top and finish with more blue cheese sauce and finely sliced scallions.`,
  notes: `About 50 minutes. Serves 2 to 3. It eats like a buffalo chicken dip over a crisp-skinned, fluffy potato. Store-bought ground chicken works; making your own from breast keeps it very lean, and processing it with salt, bouillon and shallot seasons it throughout. Microwaving the potato first raises its internal temperature quickly and shortens the bake, while the oven dries and crisps the skin. For homemade buffalo sauce, whisk equal parts hot sauce and butter over low heat until emulsified. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-lox-cream-cheese-bagel", title: "Smoked salmon and cream cheese bagel", servings: 1, tags: ["quick","breakfast","lunch","american"],
  ingredients: `1 bagel
2 to 3 slices smoked salmon or lox
Cream cheese, to taste
Red onion, thinly sliced
Tomato, sliced
Fresh dill, chopped
Capers`,
  steps: `Toast the bagel, slice it in half and spread cream cheese to your taste on both halves.
Lay the salmon on the bottom half and top with the red onion and tomato. Add some fresh dill or capers over the salmon if you like, and close the sandwich.
Optionally wrap it in foil or parchment paper to compress it the way delis do. Enjoy.`,
  notes: `About 10 minutes. A New York favorite. Smoked salmon is cured with smoke while lox is cured with just salt; choose lox if you do not want the smoky flavor. A plain bagel with sesame seeds is the simple choice, but any bagel works. For more crisp freshness add herbs or cucumber slices; for something creamier and more substantial add avocado, which is not traditional but works well. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-croque-madame", title: "Croque madame with rosemary béchamel", servings: 1, tags: ["breakfast","quick","lunch","french"],
  ingredients: `# Sandwich
2 slices grain bread
Butter, for toasting
15 g Dijon mustard
50 g Gruyère, grated
25 g Emmental, grated
100 g turkey ham, thinly sliced
1 egg
Chives, minced, for garnish
# Rosemary béchamel
20 g butter
20 g flour
275 g milk
1 sprig fresh rosemary
50 g Comté, grated
A drizzle of lemon juice
Flaky salt, to taste`,
  steps: `# Béchamel
Pour the milk into a pan over medium heat, add the rosemary and bring to a simmer, stirring now and then. As soon as it simmers, take it off the heat and let it sit while you make the roux.
Melt the butter in a separate saucepan over medium heat, add the flour and cook for 2 to 3 minutes, stirring, then take it off the heat.
Pour the hot milk into the roux and mix vigorously, scraping all the roux from the edges. Return the pan to medium heat and stir constantly at a simmer for 1 to 2 minutes, until it begins to thicken.
For this sandwich the sauce should be fairly thick, almost spreadable. If it is too thin, cook it down or add more roux; if too thick, add milk a little at a time. Remove from the heat.
While it is still warm, stir in the Comté, a spritz of lemon juice and some salt. Taste and adjust.
To store it, pour it into a container and rest plastic wrap directly on the surface so no skin forms, then refrigerate until needed.
# Assemble
Set the oven to broil. Butter the bread and toast it in a pan.
Spread a thin layer of mustard on one toasted slice, then add some béchamel, the Emmental, the turkey ham and half of the Gruyère. Top with the second slice, spread a thick layer of béchamel over it and finish with the remaining Gruyère.
# Broil and finish
Put the sandwich on a sheet pan under the broiler until melty and golden brown. Meanwhile fry a sunny-side-up egg in butter.
Slide the egg on top of the sandwich and garnish with chives.`,
  notes: `About 25 minutes. Serves 1 to 2. The original used ham; this version uses turkey ham, and the quality of the turkey ham still matters. The tweaks over a traditional croque madame are sturdier grain bread instead of soft white bread, more turkey ham, herbs and a touch of lemon for brightness. Leave out the egg and it becomes a croque monsieur. If you cannot find Comté, use extra Gruyère or Emmental. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-peanut-banana-crunch-bowl", title: "Peanut banana cocoa crunch bowl", servings: 1, tags: ["quick","breakfast","snack","vegetarian","high-protein"],
  ingredients: `150 g plain non-fat Greek yogurt
65 g frozen banana chunks
1/2 protein bar, crumbled
14 g salted peanuts (a spoonful)
6 g cocoa nibs (a sprinkle)
A drizzle of honey`,
  steps: `Put the yogurt in a bowl and top with the frozen banana chunks, crumbled protein bar, peanuts and cocoa nibs. Finish with a drizzle of honey, customize it however you like and eat.`,
  notes: `About 5 minutes. A lazy, healthy breakfast, snack or dessert built on contrast: sweet and salty, crunchy and smooth, cold and room temperature. Adjust it to taste, for instance with protein powder or different fruit, and think about texture as you customize. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-rosemary-garlic-pan-sauce-chicken", title: "Chicken with rosemary garlic pan sauce", servings: 2, tags: ["quick","dinner","high-protein"],
  ingredients: `# Chicken
1 chicken breast
Salt
# Pan sauce
200 g chicken stock
5 g fresh rosemary, minced
1 clove garlic, minced
A drizzle of cooking oil
Cornstarch slurry (equal parts cornstarch and water), as needed
Black pepper, to taste
Lemon juice, to taste
Salt, to taste`,
  steps: `# Prep the chicken
Thin out the chicken breast by cutting cross cuts into the thick end or pounding it flat with a pan, and salt both sides.
Optionally brine it for at least 1 hour or up to overnight.
# Sear
Set a pan over medium-high heat with enough oil to coat it in a thin layer. Press the chicken into the hot pan and sear for 1 to 2 minutes, until deeply browned on one side. Flip and repeat.
Once both sides are browned, lower the heat to medium-low and cook until the thickest part reads 68 C (155 F). Set the chicken aside to rest while you make the sauce.
# Pan sauce
Turn the heat to medium, add the garlic and rosemary and let them bloom for 30 seconds.
Pour in the stock, turn the heat to high and scrape up the bottom of the pan. Bring to a rapid simmer and reduce the liquid by half while stirring, about 2 to 4 minutes.
Store-bought stock does not have enough gelatin to thicken on its own, so stir in a splash of the cornstarch slurry until the sauce is as thick as you like.
Turn off the heat, add black pepper and lemon juice, then taste and add salt or other seasoning.
# Serve
Slice the chicken on a bias and spoon the sauce over it. Serve with salad, roasted vegetables or any side you like.`,
  notes: `About 30 minutes. Chicken breast that actually tastes good in under 20 minutes of work. Add the slurry a little at a time, bringing the sauce to a simmer each time, until you reach the thickness you want. Another way to thicken is to reduce the stock, turn off the heat and swirl in cold tablespoons of butter until they melt and emulsify. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-baladi-kofta-rice-plate", title: "Baladi salad and beef kofta rice plate", servings: 4, tags: ["egyptian","middle-eastern","dinner","high-protein","meal-prep","lunch"],
  ingredients: `# Yellow rice
200 g basmati rice
300 g water
3 cloves garlic, thinly sliced
A drizzle of cooking oil
A sprinkle of turmeric powder
A spoonful of chicken bouillon powder
# Baladi salad
1 part tomatoes, roughly diced
1 part cucumbers, roughly diced
1/2 part onions, thinly sliced
1/2 lemon, juiced
A drizzle of olive oil
A sprinkle of Aleppo pepper
A sprinkle of cumin
Salt, to taste
# Beef kofta kebabs
450 g ground beef, 80/20 (1 lb)
6 g salt (1.5%)
7 g za'atar (2%)
1/2 lemon, juiced
1/2 onion, grated
# White sauce
1 part mayonnaise
1 part yogurt
Fresh dill, minced, to taste
Black pepper, to taste`,
  steps: `# Rice
Heat a drizzle of oil in a pot or skillet over medium heat. Add the sliced garlic and cook for about a minute, until fragrant.
Stir in the rice, turmeric and bouillon powder and toast for about 2 minutes, until every grain is coated.
Add the water, bring to a simmer, cover, lower the heat and steam for 20 to 30 minutes, until all the water is absorbed and the rice is cooked. A rice cooker works too: put the toasted rice mixture and water in it.
# Baladi salad
While the rice cooks, mix everything for the salad in a container. Taste and adjust: more lemon for acidity, olive oil for texture, salt or spices for seasoning.
# Kofta
Put the beef, salt, za'atar and lemon juice in a container. Grate the onion on the large holes of a box grater straight into the beef. Work the mixture thoroughly until the meat gets tacky; the grated onion keeps the kebabs from turning tough.
Shape the mixture into slightly flattened logs about the size of a sausage (about 5 inches or 12 cm).
# Sear
Preheat a griddle or pan over high heat. Sear the kebabs until deeply browned on the bottom, flip, and sear the other side until cooked through. Take off the heat.
# Sauce and plate
Mix the white sauce ingredients in a container, then taste and adjust.
Plate (or reheat) a portion of yellow rice, kebabs and baladi salad, and garnish with the white sauce and a little extra Aleppo pepper for color and heat if you like.`,
  notes: `About 1 hour 15 minutes. Serves 4. An Egyptian-inspired baladi salad with kofta and yellow rice. Each component can be made ahead and assembled into plates through the week. Use any ground meat for the kebabs, and any grated vegetable (cucumber, shallot, pepper) to add moisture and keep them tender. For the sauce, sour cream or buttermilk replace yogurt, nonfat Greek yogurt makes it lighter, and parsley, chives or cilantro replace dill. No Aleppo pepper? Use another chili powder or even paprika. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-potato-cheddar-pierogi", title: "Potato and cheddar pierogi", servings: 4, tags: ["vegetarian","dinner","budget"],
  ingredients: `# Pierogi dough
360 g all-purpose flour
110 g milk
10 g cooking oil
7 g salt
2 eggs
# Potato filling
1000 g Yukon Gold potatoes (2 lb)
A spoonful of salt, for the cooking water
100 g cheddar, grated
A handful of chives, minced
# To serve
2 spoonfuls butter
1/4 onion, thinly sliced
Sour cream
Chives, thinly sliced`,
  steps: `# Potato filling
Peel the potatoes and dice them into 1 inch (2 cm) cubes. Cover with cold water in a pot, bring to a boil and add a spoonful of salt.
When the potatoes smash easily with a fork, drain them and mash until homogenous, then mix in the cheese and chives. The cheese will partly melt, which is fine. Do not overmix; the potato should be fairly dry and not gummy.
Taste, adjust with more salt, chives or cheese, and set aside.
# Dough
Beat the eggs and milk together. Put a large bowl on a scale, add the flour, then pour in the egg mixture along with the salt and oil. Mix until a shaggy dough forms and let it rest for 10 minutes.
Turn the dough onto a lightly floured counter and knead for 8 to 10 minutes, until smooth and it passes the gluten window test. Cover and refrigerate until needed (it can be made up to a day ahead).
# Roll and fill
Roll the dough out quite thin and cut out circles with a bowl. Re-roll the scraps into a ball and roll again until all the dough is used.
Bring a pot of water to a boil with a large pinch of salt.
Put a spoonful of potato filling on each circle, lightly flatten it to cover about half the circle, then fold the dough over and crimp the edges to seal (a fork works for crimping). Repeat with the rest.
# Boil
Drop a few pierogi into the boiling water, stir gently once and let them cook. When they float to the top, set a timer and cook for 2 minutes. Lift out with a slotted spoon into a container and boil the rest.
The boiled pierogi can be frozen or kept in the fridge until you are ready to serve.
# Fry and serve
Set a cast iron or large pan over medium heat with the butter and the sliced onion, and cook, stirring now and then, until lightly caramelized, about 10 minutes.
Add the boiled pierogi and fry them in the butter and onions until lightly browned and crisp on all sides. Serve with sour cream and chives.`,
  notes: `About 1 hour 30 minutes. Carbs stuffed with carbs and cheese, then fried in butter and onions. Easy to make at home, and the Christmas Eve dinner tradition for the author's family. To make the dough without egg, use the same recipe but 200 g of milk (or water) in place of the eggs and milk; the texture will be much lighter. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-chicken-parmesan", title: "Restaurant-style chicken parmesan", servings: 4, tags: ["dinner","italian","high-protein","american"],
  ingredients: `# Chicken
4 chicken breasts
Salt
# Breading
120 g panko bread crumbs
60 g flour
2 eggs, beaten
28 g parmigiano reggiano, grated
A sprinkle of dried oregano
A sprinkle of garlic powder
Neutral oil, for frying
# Red sauce
794 g whole peeled tomatoes (28 oz can)
56 g olive oil
30 g celery, diced
30 g onion, diced
30 g carrot, diced
Salt, to taste
A sprinkle of sugar
10 fresh basil leaves
# Cheese and toppings
112 g low-moisture mozzarella, grated
28 g parmigiano reggiano, grated
Parsley, for garnish`,
  steps: `# Prep the chicken
Butterfly each breast: slice halfway into the chicken, leaving a hinge so it folds open like a book and lies flat. If needed, pound it flat with a pot or meat mallet.
Salt it generously and set it aside to dry brine while you make the sauce.
# Red sauce
Heat the olive oil in a saucepan over medium-low heat. Add the onion, carrot, celery and a small pinch of salt and cook for about 10 minutes, until the onions are translucent and soft.
Optionally blend the tomatoes in a food processor, or leave them whole for a more rustic sauce; they break down as they cook. Add them to the pan and simmer gently for 20 minutes, stirring occasionally. This is a good time to dredge the chicken.
After 20 minutes raise the heat to medium for a stronger simmer and cook for another 10 to 15 minutes, reducing the sauce until nice and thick.
Turn off the heat and add salt and sugar to taste. Salt matters more, so add it bit by bit first. Only if the sauce is too acidic from the tomatoes, add a little sugar. Stir in the basil right at the end, off the heat, to preserve its flavor.
# Dredge
Put the flour, beaten eggs and a mix of the panko, oregano, parmigiano and garlic powder into three shallow pans. Have a plate or parchment-lined tray ready nearby for the breaded chicken.
Pass each cutlet through the flour, egg and breadcrumbs, flipping it and making sure it is evenly covered at each stage. Shake off excess flour and egg, then press the crumbs on lightly and flip a few times for full coverage. Set aside until you fry.
# Fry
Start heating about 1/4 inch of oil in a wide, shallow pan over low heat. When it reaches 190 C (375 F), lay a cutlet in away from you to avoid splashes and shallow fry for 3 to 4 minutes per side, until golden brown and the meat reaches 68 C (155 F).
Rest the chicken on a wire rack or tray with paper towels and sprinkle with salt right away. Repeat with the remaining cutlets.
# Broil
Set the oven broiler to high. Put the cutlets on a baking sheet or oven-safe plates, spread a layer of red sauce on each and top with the grated parmigiano and mozzarella.
Broil for about 5 minutes, until the cheese is melted and starting to brown. Top with minced parsley and serve warm.`,
  notes: `About 1 hour 10 minutes. Makes 4 large cutlets. The sauce makes about 4 to 6 servings, so you may have leftovers, and it is also good over pasta; serve the chicken over pasta if you like. Panko makes a very crisp crust that resists going soggy under sauce and cheese. Standard breadcrumbs work but are less crunchy. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-spatchcock-chicken-green-sauce", title: "Spatchcock roast chicken with Peruvian-style green sauce", servings: 6, tags: ["dinner","high-protein","budget"],
  ingredients: `# Chicken
1 whole chicken
Salt
Black pepper
Neutral oil
# Peruvian-style green sauce
60 g yogurt
30 g olive oil
30 g mayonnaise
2 jalapeños
1 handful cilantro
1 lime, juiced
1 clove garlic
Salt
Black pepper`,
  steps: `# Spatchcock
Heat the oven to 246 C (475 F).
Use kitchen shears to cut out the backbone, cutting along both sides from the tail end toward the neck. A sharp chef's knife also works.
Turn the chicken breast-side up on the board, put both hands on the breast as if doing CPR and press down firmly until you hear a crack, so the bird lies flat.
# Season
Rub plenty of salt all over the front and back of the chicken, getting into every nook, and do the same with pepper. Add herbs such as rosemary or thyme if you like.
If you have time, dry brine the chicken for 4 hours or up to 2 days.
Set a wire rack on a baking sheet and put the chicken on it for better airflow, with the seasoned backbone alongside to make stock later. Brush a thin layer of oil over the legs and breasts for even browning.
# Roast
Roast for 40 to 50 minutes. Check after 20 minutes, and if the skin is browning too fast, lower the oven to 218 C (425 F).
Test the breast and thigh separately with a meat thermometer. Take the chicken out when the breast reaches 65 C (150 F) and the thigh reaches 80 C (175 F).
Rest on the cutting board for 10 minutes.
# Green sauce
Blend the jalapeños, cilantro, garlic, lime juice and a small pinch of salt until finely chopped. Add the mayonnaise and yogurt and blend until smooth.
With the blender running, slowly drizzle in the olive oil until emulsified and the consistency looks right. Taste and add more salt and pepper.
# Carve and serve
Cut the leg away from the breast, then cut at the joint to separate the leg and thigh. Remove the wings by pulling or cutting at the joints. Cut the breast off by slicing along both sides of the bone.
Serve with the green sauce and sides such as potatoes, roasted vegetables or a simple salad.`,
  notes: `About 1 hour. Serves 6. Spatchcocking flattens the bird so it cooks faster and more evenly; left whole, it takes at least twice as long and the breast may overcook. The roasted backbone makes good homemade stock. If you can find one, an air-chilled chicken crisps better than a water-chilled one; the crispiest result in testing was air-chilled and dry brined for 4 hours. Remove the neck and any internal parts from the cavity before cooking. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-spicy-chicken-tenders", title: "Spicy fried chicken tenders", servings: 2, tags: ["dinner","high-protein","american","snack","lunch"],
  ingredients: `# Chicken and marinade
500 g chicken tenders (1 lb, about 6)
100 g milk
50 g sour cream
Hot sauce, to taste
A sprinkle of salt
Neutral oil, for frying
# Breading mix
100 g flour
30 g cornstarch
10 g salt
A sprinkle of cayenne pepper
A sprinkle of smoked paprika
A sprinkle of garlic powder
A sprinkle of MSG
# To serve
Ranch
Hot sauce
Pickled onions
Pickles`,
  steps: `# Marinate
Stir the milk, sour cream, salt and hot sauce together in a bowl, add the chicken tenders and let them marinate while you prepare the dredge (or for an hour up to overnight).
Pour neutral oil into a deep pot or wok and heat it to 175 C (350 F).
# Dredge
In a second bowl, mix the flour, cornstarch, salt and spices. Drip some of the chicken marinade into the dredge and stir; this makes tiny clumps that add extra crunch when fried.
Take the tenders out of the marinade and press them into the breading until thoroughly coated, so you get plenty of crunchy bits.
# Fry
Shake off the excess dredge, lay the tenders into the hot oil and fry for 5 to 7 minutes, stirring or agitating the oil so they cook evenly. Take them out when golden brown or when they reach an internal temperature of 71 C (160 F).
Do not overcrowd the pot; fry in two or three batches if needed.
# Serve
Serve with spicy ranch (hot sauce mixed into ranch), pickled onions, pickles or any dipping sauce you like.`,
  notes: `About 1 hour 15 minutes. Juicy and crispy; the original brined overnight, but an hour in the marinade is still very good. Boneless skinless chicken breast sliced into strips works in place of tenders. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-chicken-fried-rice", title: "Restaurant-style chicken fried rice", servings: 2, tags: ["asian","chinese","dinner","high-protein","lunch"],
  ingredients: `# Rice
200 g rice
240 g water
# Chicken and marinade
170 g boneless chicken thighs (1/3 lb), cut into small cubes
2 g salt (a sprinkle)
4 g sugar (1/2 spoonful)
10 g soy sauce (a spoonful)
5 g cooking oil (a drizzle)
# Eggs and vegetables
2 eggs, beaten
2 cloves garlic, minced
60 g onion (about 1/3), small dice
80 g carrots, small dice
80 g mushrooms, small dice
80 g peas
1 scallion, thinly sliced
# Stir frying and seasoning
60 g cooking oil, for stir frying (in three 20 g batches)
5 g soy sauce, or to taste
4 g sugar (1/2 spoonful)
3 g MSG (a sprinkle)`,
  steps: `# Steam the rice
Rinse the rice in a metal strainer under running water to wash off the starch and let it drain completely so there is little excess moisture. Put it in a saucepan with the measured water and cover.
Bring to a boil over medium heat. Once boiling, turn off the heat, take off the lid, lay a kitchen towel over the pot and put the lid back on. Let the rice steam off the heat for 15 to 20 minutes. If the water is not fully absorbed, return it to low heat for a few minutes.
Spread the cooked rice on a plate so excess steam escapes. Rice made ahead and stored in the fridge works even better for stir frying.
# Marinate the chicken
Put the chicken cubes in a bowl with the salt, sugar, soy sauce and oil, mix and marinate for 15 minutes. Use the time to gather or prep the vegetables.
# Stir fry the chicken
Heat a wok or skillet over high heat, add 20 g of the oil and swirl it around. Add the marinated chicken and stir fry until done, 2 to 3 minutes depending on the size of the pieces. Move it to a bowl.
# Stir fry the vegetables
Add another 20 g of oil and bring the wok back to high heat. Add the garlic and cook for 10 to 15 seconds, until just fragrant.
Add the onions and carrots and stir fry constantly until browned, 60 to 90 seconds, then add the mushrooms and cook for another 30 seconds. Move the vegetables to the bowl with the chicken.
# Egg and rice
Add the last 20 g of oil to the wok, swirl and set the heat to high. Add the beaten eggs and cook until the curds start to set.
Add the cooked rice and keep stirring, frying for 2 to 3 minutes until it toasts, dries out without clumps and the egg breaks into small pieces. Stir in the sugar, soy sauce and MSG.
# Combine
Return the chicken and vegetables to the wok, add the peas and stir fry for another 15 to 20 seconds. Turn off the heat, add the scallions and mix.
Taste and adjust the soy sauce, MSG or sugar as you like.`,
  notes: `About 1 hour. Serves 2 to 3. A restaurant-style fried rice with these fillings, but use whatever vegetables or proteins you like. A large, deep skillet works as well as a wok: you need a big surface to cook quickly over high heat, and you should stir fry in stages by ingredient so each browns instead of steaming into mush. Home stoves are not hot enough to stir fry everything in one go. Without MSG, chicken bouillon powder is a good substitute for the umami. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-general-tsos-chicken", title: "Home-friendly General Tso's chicken", servings: 4, tags: ["asian","chinese","dinner","high-protein"],
  ingredients: `# Chicken marinade
450 g chicken breasts (1 lb, about 2), cubed
1 egg
15 g soy sauce (a spoonful)
15 g Chinese black vinegar (a spoonful)
# Aromatic base
10 g cooking oil (a spoonful)
1 inch knob fresh ginger, minced
2 cloves garlic, minced
5 dried Chinese red chiles
# General Tso's sauce
100 g chicken broth or water
30 g soy sauce (2 spoonfuls)
20 g Chinese black vinegar (1 spoonful)
40 g brown sugar
10 g chili garlic paste, like sambal (a spoonful)
5 g sesame oil (a drizzle)
15 g hoisin (a spoonful)
# Cornstarch slurry
5 g cornstarch (a spoonful)
10 g water (a spoonful)
# Chicken breading
100 g flour
25 g cornstarch
10 g salt
3 g baking powder
Cooking oil, for frying
# For serving
Cooked rice
Scallions, thinly sliced, for garnish`,
  steps: `# Marinate
Mix the cubed chicken with the egg, soy sauce and black vinegar in a bowl and massage until well coated. Set aside while you prep the rest.
# Sauce
Put the aromatic base ingredients in a pan over medium heat and toast them for about 90 seconds to infuse the oil.
Pour in the remaining sauce ingredients, bring to a boil, then lower the heat and simmer for about 3 minutes to reduce a little.
Mix the cornstarch with the water. To thicken, add about half the slurry and let the sauce simmer; leave it there for a thinner sauce or add the rest for a thicker one.
Once it is as thick as you like, store it in a glass jar in the fridge and use it to sauce the chicken.
# Dredge
Mix the breading ingredients in a bowl. Pour the whole bowl of marinated chicken, along with any extra liquid, right into the dry mix and toss so every piece is coated. The extra liquid makes scraggly bits in the crust that add a lot of texture when frying.
Then choose one of the three cooking methods below.
# Option 1: air fry only
Spray the dredged chicken all over with oil and air fry at 204 C (400 F) for 12 minutes. At 5 minutes, take the basket out, spritz again and shake before returning it. Pull at 12 minutes or when crisp and golden brown.
# Option 2: double deep fry
Heat about 2 inches of neutral oil in a wok or pot over medium-high heat to 163 C (325 F). Fry the nuggets in batches; this first fry just cooks the chicken through and starts to color it. You can freeze the nuggets at this point (see option 3) or finish the dish later.
Let them rest for 10 minutes or double fry right away. Raise the oil to 190 C (375 F) and fry them again for about 2.5 minutes, until deeper brown and completely crisp. Frozen nuggets can go straight from the freezer into the oil, in small batches and with care for splatter.
# Option 3: deep fried, frozen, then air fried
Take a serving of frozen deep-fried nuggets straight from the freezer into the air fryer basket, optionally spritzing with oil, and air fry at 204 C (400 F) for 6 minutes, until warmed through and crisp.
# Sauce and serve
While the chicken finishes, warm a portion of the sauce, then toss it with enough chicken to coat. Serve over rice and garnish with scallions.`,
  notes: `About 1 hour 30 minutes. Serves 4 to 6. Developed for the home cook so General Tso's is something you actually make at home. If you cannot find dried Chinese red chiles, use arbol peppers. Rice vinegar or white rice vinegar replaces Chinese black vinegar. The sauce keeps in the fridge and the fried nuggets can be frozen for later. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-jollof-rice-chicken", title: "Jollof rice with chicken thighs", servings: 4, tags: ["dinner","high-protein","lunch"],
  ingredients: `# Jollof spice mix
4 parts ground ginger
4 parts dried thyme
3 parts red pepper flakes
2 parts ground coriander
2 parts onion powder
1 part garlic powder
1 part ground cinnamon
1 part smoked paprika
1 part cubeb pepper
1 part crayfish powder
1 part salt
1/2 part nutmeg
# Jollof sauce
397 g whole peeled tomatoes (14 oz can)
1/4 white onion
3 red bell peppers, chopped
2 habanero peppers
A sprinkle of salt
30 g cooking oil
3 g curry powder
Cayenne pepper, to taste
1/2 red onion, thinly sliced
2 bay leaves
10 g jollof spice mix
# Rice and garnish
454 g chicken broth
300 g basmati rice
30 g cooking oil
Cilantro, for garnish
# Chicken thighs
3 to 5 chicken thighs
A sprinkle of salt
A spoonful of butter
1 sprig thyme
2 cloves garlic
5 g jollof spice mix`,
  steps: `# Spice mix
Pick a very small measuring spoon to stand for 1 part by volume and mix all the spices in a container. You only need about 15 g for this recipe, so you will have extra. Cover and seal until needed.
Heat the oven to 175 C (350 F).
# Sauce
Blend the canned tomatoes, the 1/4 white onion, bell peppers, habaneros and a sprinkle of salt in a blender until completely smooth and set aside.
Heat the oil in a pan over medium heat and cook the sliced red onion for about 5 minutes, until soft but still with some bite. Take half of the onions out and keep them to garnish later.
Add the bay leaves, 10 g of the jollof spice mix, curry powder and cayenne to the pan with the remaining onions and bloom for 30 seconds, then pour in the blended sauce.
Bring to a simmer, lower the heat to medium-low and simmer for 15 minutes to reduce and thicken slightly.
Meanwhile rinse the basmati rice 3 to 4 times in a strainer to remove the starch.
# Cook the rice
When the sauce is nearly reduced, heat another pan or pot with an oven-safe lid (foil works too) over medium heat with enough oil to coat the surface. Add the rice and toast for 1 to 2 minutes, stirring now and then.
Stir in the reduced jollof sauce and the chicken broth, bring to a simmer and cover. Transfer the pot to the oven and bake for 30 minutes, until the rice has steamed and turned tender.
# Chicken
Salt both sides of the chicken thighs. Put them skin side down in a cold cast-iron pan over medium heat so the fat renders slowly. Once the fat has rendered, flip the thighs and lower the heat.
Add the butter, thyme, garlic and a sprinkle of the spice mix and baste the thighs with the fat and spices.
Put the whole pan in the oven with the rice and bake until the thighs reach 76 C (170 F). If you time it right, both finish together. Check both at the 30 minute mark and leave either in longer if needed; the rice should have absorbed almost all of the liquid.
# Finish
Take the rice out and let it sit covered for 10 minutes, resting the chicken off the heat in the meantime. Fluff the rice, stir in the reserved red onions, and serve with the chicken thighs, garnished with cilantro.`,
  notes: `About 1 hour 25 minutes. Serves 4 to 6. Jollof rice, also called party rice, is West Africa's most famous dish: rice cooked in a pepper and tomato sauce with a smoky, complex spice mix. Every family has its own way of doing it. You only need about 15 g of the spice mix, so make extra to use on grilled meats, marinades, vegetables or soups. No cubeb pepper? An equal blend of black pepper and allspice works. No crayfish powder? Shrimp powder or bouillon can stand in. If you are missing a few spices you can still make it, but the full blend is worth it. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-chicken-yellow-rice-dill-sauce", title: "Chicken and yellow rice with dill sauce", servings: 4, tags: ["dinner","high-protein","meal-prep","lunch"],
  ingredients: `# Chicken
450 g chicken breasts (1 lb), cubed
Spices of choice, to taste
Salt, to taste
A drizzle of cooking oil, for searing
# Yellow rice
2 cups jasmine rice (1 part)
2 1/2 cups water (1.25 parts)
A spoonful of chicken bouillon
A sprinkle of turmeric powder
1 to 2 whole cloves
A sprinkle of Aleppo pepper
10 g cooking oil (a drizzle), to finish
# Dill sauce
60 g low-fat sour cream (3 parts)
20 g mayonnaise (1 part)
A sprinkle of dried dill
A squeeze of lemon juice
A pinch of lemon zest
Black pepper, to taste
# To serve
Cherry tomatoes, halved
Iceberg lettuce, thinly sliced
Cucumbers, chopped
Pickled onions
Hot sauce`,
  steps: `# Start the rice
Put the rice, water, bouillon, turmeric, cloves and Aleppo pepper in a rice cooker, mix so the spices are evenly spread and start it. Without a rice cooker, steam the rice in a pot on the stove or use your favorite method.
# Prep vegetables and sauce
Thinly slice the iceberg lettuce for a light, crunchy base, halve the cherry tomatoes, chop the cucumbers and set out the pickled onions and hot sauce.
Stir the sour cream, mayonnaise, dill, lemon zest, lemon juice and black pepper together until smooth, then taste and adjust.
# Sear the chicken
Cut the chicken breast into small, even cubes; smaller pieces cook faster and have more surface for seasoning.
Heat a pan over high heat with a small drizzle of oil. Add the chicken and let it sear undisturbed to brown. Once one side is browned, add the spices and salt, toss to coat and keep searing until cooked through, about 4 to 5 minutes total. Lower the heat or add a splash of water if anything threatens to burn. Taste and adjust the salt.
# Finish the rice
Optionally, drizzle about 10 g of oil into the cooked rice before fluffing and mix well to coat the grains. The fat improves the texture and carries the spice aromas.
# Assemble
Put a base of yellow rice on each plate, add the chicken to one side, then layer on the lettuce, tomatoes, cucumber and pickled onions. Drizzle the dill sauce over the chicken and finish with hot sauce if you like.`,
  notes: `About 40 minutes. Serves about 4. A go-to meal for lazy weeknights: start the rice, then make everything else while you wait. The leftovers are great, so it suits a big meal prep batch. Turmeric gives the yellow color and some aroma, cloves add aroma and Aleppo pepper adds light heat; omit or swap them for other spices. The sauce needs creamy, acidic and fresh: Greek yogurt can replace sour cream, any herb (parsley, cilantro) can replace dill and vinegar can replace lemon. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-potato-gnocchi-brown-butter-sage", title: "Two-ingredient gnocchi with browned butter sage sauce", servings: 6, tags: ["vegetarian","italian","dinner","budget"],
  ingredients: `# Gnocchi
1000 g russet potatoes (about 6 medium)
100 g all-purpose flour (about)
Salt, to taste
# Optional flavorings
A sprinkle of black pepper
A sprinkle of nutmeg
1 spoonful thyme, minced
A handful of parmesan, grated
# Brown butter sage sauce
30 g butter
2 cloves garlic
1/2 handful fresh sage
Parmesan, grated, for garnish`,
  steps: `# Roast and mash the potatoes
Heat the oven to 232 C (450 F). Pierce the potatoes all over with a fork, set them on a wire rack over a baking sheet and roast for 45 to 60 minutes depending on size, until the insides are fork-tender.
When cool enough to handle, peel off the skin and put the flesh through a potato ricer, riced into a thin layer on a work surface so the steam escapes for about 5 minutes. A masher or fork also works, but be careful not to overwork it.
# Mix the dough
Sprinkle salt over the potatoes and mix it in, tasting and adding more if needed. Add any optional flavors (black pepper, parmesan, nutmeg, thyme) now.
Dust 75 g of the flour over the potatoes through a mesh strainer and gently chop and mix with a bench scraper. The key to fluffy gnocchi is to work the dough as little as possible and use as little flour as possible, until it just comes together. Add more of the flour only as needed and stop when the dough is cohesive but still tender and light.
Gently form the dough into a large log.
# Cut and shape
Dust the log with flour and slice off a large disk, about 1/4 of the dough. Dust the work surface and gently roll the disk into a rope about 1/2 inch thick. Repeat with the rest of the dough.
Cut the ropes into pieces about 3/4 to 1 inch long, and leave them as they are, press them against the back of a fork and roll them away for ridges, or roll them into little balls. You can freeze them now or cook them.
# Blanch
Bring a pot of salted water to a boil and set up a bowl of ice water. Drop the gnocchi in and cook until they float; they should feel tender and slightly bounce back when squeezed, not flatten.
Lift them with a spider into the ice bath for 30 seconds to stop the cooking, then set them on a towel to dry. The drying can be skipped depending on the sauce, but dry gnocchi crisp better.
# Sauce and serve
Melt a couple of tablespoons of butter in a skillet over medium heat. Add a bunch of sage leaves and 2 whole garlic cloves and cook until the butter is lightly browned.
Add the gnocchi and sauté until they crisp up a bit, then sprinkle generously with parmesan. For crisper cheese, put the pan under the broiler for 1 to 2 minutes. Serve warm.`,
  notes: `About 2 hours. Pillowy, light potato pasta, which is a little tricky to get right; the tips come from Marc Vetri's book Mastering Pasta. Shaped gnocchi keep in the fridge for up to 8 hours or can be frozen on a sheet tray, bagged and cooked straight from frozen. Use a dry, starchy potato such as russet, because it needs less flour and gives a lighter, airier texture; boiling potatoes also work, but avoid waxy ones such as Yukon or red potatoes. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-one-pot-sausage-broccoli-pasta", title: "One-pot beef sausage and broccoli pasta", servings: 4, tags: ["quick","italian","dinner","high-protein"],
  ingredients: `# Aromatics and add-ins
3 cloves garlic, thinly sliced
3 hot cherry peppers, diced
250 g hot Italian-style beef sausages (2 links), casings removed
1 bunch baby broccoli, chopped
30 g chicken stock, for deglazing
1 spoonful lemon juice
# Pasta and cooking liquid
170 g pasta (1/3 lb)
Chicken stock or water, as needed
Salt, to taste
# Garnishes
40 g parmesan, grated
A drizzle of olive oil`,
  steps: `# Heat the stock and prep
Warm the stock in a pot over medium-high heat or in the microwave and set it aside until the pasta goes in.
Chop the broccoli, thinly slice the garlic and dice the cherry peppers.
# Cook the sausage and vegetables
Set a wok or saucier over medium-high heat with a small drizzle of olive oil and add the sausage meat. Break it up with a potato masher and cook until done, then move it to a bowl, leaving as much fat in the pan as possible.
Add the garlic and cherry peppers and cook for 30 seconds. Add the broccoli with a sprinkle of salt and cook for 2 to 3 minutes, stirring now and then. Move it to the bowl with the sausage.
# Pasta
Pour the 30 g of stock and the lemon juice into the pan to deglaze it. Add the dried pasta with just enough of the warm stock to cover it; it should boil quickly.
Cook until the pasta is al dente, adding more stock if it reduces too fast before the pasta is done. By the end the pasta should be cooked through and the stock reduced to a sauce-like consistency.
# Finish
Turn off the heat and stir in the parmesan until the sauce comes together and emulsifies. Reduce it further if you want it thicker.
Stir in the sausage and broccoli, then serve right away with extra parmesan on top and a drizzle of olive oil.`,
  notes: `About 30 minutes. Serves 4. The original used pork Italian sausage and white wine; this version uses beef sausage, with chicken stock and lemon juice for the acidity. This risotto-style pasta technique takes about 20 minutes start to finish, forms the sauce in the pan and adapts to almost any pasta dish. Use whatever vegetables and cooked meat you have, cut to a similar shape as the pasta. A splash of vinegar at the end can stand in for the acidity too. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-fiery-carbonara", title: "Fiery carbonara with beef bacon", servings: 1, tags: ["quick","italian","dinner"],
  ingredients: `# Stabilizing cornstarch gel
150 g water
10 g cornstarch
# Spicy carbonara sauce (enough for 4 to 6 servings)
100 g parmigiano reggiano, grated
15 g olive oil
15 g harissa paste
4 egg yolks
1/2 lemon, juiced
A sprinkle of Aleppo pepper
Salt, to taste
# Pasta and extra aromatics
1 serving bronze-cut spaghetti
Reserved pasta water, as needed
A drizzle of olive oil
1 handful beef bacon, diced
2 cloves garlic, thinly sliced
A sprinkle of cayenne pepper
# For garnish
Parmigiano reggiano, grated`,
  steps: `# Make the sauce
Make the stabilizing gel: dissolve the cornstarch in the water in a small saucepan, turn the heat to low and whisk until it is just below a simmer. When it starts to thicken, stir out any clumps, turn off the heat and set aside.
Combine the cheese, olive oil, egg yolks, lemon juice, harissa, Aleppo pepper and salt, pour in the cornstarch gel and blend into a stable emulsion. Taste and add a touch of salt if needed. It keeps in the fridge for 3 to 4 days.
# Boil the pasta
Bring a pot of water to a boil with a big pinch of salt, add the pasta and cook until slightly underdone, 1 to 2 minutes less than the package says. Reserve some of the pasta water.
# Aromatics
Dice the beef bacon into even cubes and mince the garlic. Put the beef bacon in a pan with a little oil over medium-low heat and cook slowly until the fat renders and it is golden brown.
Turn down the heat, add the garlic and cayenne and cook together for 1 to 2 minutes, then turn off the heat. Set a couple of spoonfuls of the beef bacon aside to use as a topping.
Add 2 or 3 heaping spoonfuls of the carbonara sauce to the beef bacon pan and mix until smooth. Keep it warm on a second burner.
# Combine and serve
In a new pan, put the drained pasta and a couple of spoonfuls of the aromatic-infused sauce. Slowly bring the sauce up in temperature while tossing the pasta in it; it can reach a light simmer without breaking, but be a little careful with the heat.
Serve the pasta with any extra sauce over the top, more grated parmesan and the reserved beef bacon.`,
  notes: `About 20 minutes. Serves 1 to 2. A spicier carbonara-inspired sauce that can be made ahead; toss a few spoonfuls with a serving of pasta for a quick meal. The sauce makes enough to coat 4 to 6 servings, or a whole 450 g (1 lb) package of pasta. The original used guanciale; this version uses beef bacon. The cornstarch makes the cheese emulsion foolproof, because otherwise the cheese tends to go stringy when heated. Bronze-cut spaghetti has a rougher surface that helps the sauce cling and releases more starch to emulsify it. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-chili-oil-beef-noodles", title: "Chili oil beef noodles", servings: 4, tags: ["asian","chinese","dinner","meal-prep","high-protein"],
  ingredients: `# Chili vinaigrette
45 g chili crisp oil
30 g soy sauce
30 g peanut butter
5 g sesame oil
1/2 lime, juiced
# Garlic beef topping
454 g ground beef, 93/7 (1 lb)
5 g salt (a sprinkle)
2 cloves garlic, grated
A sprinkle of chili powder
# For serving
4 servings noodles
1 bunch asparagus, chopped
1 bunch scallions, thinly sliced`,
  steps: `# Chili vinaigrette
Put a container on a scale and add the chili crisp, peanut butter, sesame oil, soy sauce and lime juice. Mix until the sauce is uniform and refrigerate until needed.
# Beef and noodles
Boil and drain the noodles by the package directions, saving the pot of water to blanch the asparagus. While the noodles boil, heat a griddle or large pan over high heat, add the beef, salt, garlic and chili powder, break the beef up with a potato masher or spatula and let it brown until cooked through.
# Asparagus and serve
Blanch the asparagus in the boiling water for 3 to 4 minutes, then move it to an ice bath. Once cool, drain and pat dry.
To assemble a portion, put a spoonful of chili vinaigrette in a bowl, add a bed of noodles, the beef and the asparagus, garnish with scallions and finish with more chili vinaigrette. Enjoy warm or cold.`,
  notes: `About 45 minutes. Serves 4. A Dan dan inspired noodle dish that is great for prepping the components ahead and assembling on weeknights, and especially good in summer. Any green vegetable replaces the asparagus. Any noodles work; soba is one of the best to eat cold, somen (a smoother wheat version) and vermicelli rice noodles are also good, and high-protein ramen noodles make it less carb-heavy. Tahini gives a similar nutty aroma and creamy texture in place of the peanut butter. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-whole-wheat-sausage-broccolini-pasta", title: "Whole wheat spaghetti with beef sausage, broccolini and aleppo pepper", servings: 2, tags: ["quick","italian","dinner","high-protein"],
  ingredients: `227 g whole wheat spaghetti (1/2 lb)
227 g Italian-style beef sausage (1/2 lb), casings removed
65 g parmigiano reggiano, grated
1/2 bunch broccolini
A sprinkle of salt
Aleppo pepper, to taste`,
  steps: `Bring a pot of water to a boil and salt it lightly. Add the pasta, bring back to a simmer and simmer until almost all the water has evaporated.
While it simmers, break the broccolini into small pieces and chop the stems. Have the sausage meat and parmesan ready.
When the water has cooked down, stir in the broccolini and let it steam and cook down for several minutes. Move the pasta mixture to a separate bowl.
Set the same pan over medium-high heat, add the sausage and sear it until nicely browned all over, breaking it into pieces as it cooks. Return the pasta to the pan and stir it all together.
Add a splash of water to loosen the pasta, stir in the parmesan and add more water until it is the consistency you want. Serve with a sprinkle of Aleppo pepper if you like.`,
  notes: `About 30 minutes. Serves 2 to 3. The original used pork Italian sausage; this version uses beef sausage. Creamy, a little spicy and good for any weeknight, and the leftovers may be even better as the pasta absorbs the flavors. No Aleppo pepper? Use crushed red pepper flakes for some heat and color. Standard pasta works the same as whole wheat. Treat it as a framework: pasta, any ground meat or sausage, greens, aromatics and a grated cheese like parmesan or pecorino. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-spinach-carbonara", title: "Spinach carbonara", servings: 4, tags: ["quick","italian","dinner","vegetarian"],
  ingredients: `# Stabilizing cornstarch gel
150 g water
10 g cornstarch
# Spinach and cheese sauce
150 g spinach
100 g parmigiano reggiano, grated
3 cloves garlic, minced
2 spoonfuls olive oil
1/2 lemon, juiced
A few sprinkles of black pepper
Salt, to taste
# Pasta
450 g bronze-cut spaghetti (1 lb)
Reserved pasta water, as needed
# For serving
Parmigiano reggiano, grated
Fresh basil`,
  steps: `# Prepare the spinach
Bring a pot of water to a boil. Mince the garlic, grate the parmesan and fill a mixing bowl with ice water.
Blanch the spinach in the boiling water for 45 seconds, then strain and move it into the ice water to stop the cooking. Dry it on a paper towel for a minute and roughly chop.
# Make the sauce
Make the stabilizing gel: dissolve the cornstarch in the water in a small saucepan, turn the heat to low and whisk until just below a simmer. When it thickens, stir out any clumps, turn off the heat and set aside.
Add the spinach, garlic, cheese, olive oil, lemon juice and as much freshly cracked black pepper as you like to a blender and pulse once or twice. Pour in the cornstarch gel and blend into a stable emulsion. Taste and add a touch of salt if needed. It keeps in the fridge for 3 to 4 days.
# Pasta
Bring a pot of water to a boil with a big pinch of salt, add the spaghetti and cook until slightly underdone, 1 to 2 minutes less than the package says. Reserve some pasta water.
For each serving, set a second pan on the stove with the heat off and add 2 heaping spoonfuls of the spinach sauce with a splash of the reserved pasta water, mixed until smooth. With the heat still off, add the hot pasta, then turn the heat to medium-low and slowly warm the sauce while tossing it with the pasta. It can reach a light simmer without breaking, but be a little careful with the heat.
Serve with more grated parmesan and some basil.`,
  notes: `About 20 minutes. Serves 4 to 6. One of two carbonara-inspired sauces that can be made ahead and stored in the fridge; toss a few spoonfuls with a serving of pasta for a quick meal. The sauce coats 4 to 6 servings, or a whole 450 g (1 lb) package of pasta. The cornstarch makes the cheese emulsion foolproof, because otherwise the cheese tends to go stringy when heated. Bronze-cut pasta has a rougher texture that helps the sauce cling and releases more starch to emulsify it; the package should say bronze cut. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-philly-cheesesteak-cheese-sauce", title: "Philly cheesesteak with homemade cheese sauce", servings: 2, tags: ["quick","dinner","high-protein","american","lunch"],
  ingredients: `# Steak and sandwich
450 g ribeye or NY strip (1 lb)
2 hoagie rolls
1/4 sweet onion, diced
A spoonful of cooking oil
Salt, to taste
# cheese sauce
50 g evaporated milk
50 g medium cheddar, grated
4 slices American cheese`,
  steps: `# Prep the steak
Trim the outer fat from the steak and set it aside, then slice the steak into thin pieces, removing any gristle. Put the fat trimmings with the oil on a cast iron griddle or pan over low heat to render.
Meanwhile cut the steak in half, then into very thin shavings across the grain with a sharp knife, and cut the shavings in half again into bite-sized pieces. If you struggle to slice it thin, firm the steak up in the freezer for up to an hour.
# Onions
Take out any unrendered fat pieces, add the diced onions with a small pinch of salt and let them cook gently over low heat, stirring now and then, until translucent, about 8 minutes.
# cheese sauce
Meanwhile, put the evaporated milk, American cheese and cheddar in a nonstick pan over medium-low heat and stir constantly until completely melted and smooth. Move it to a bowl and wash the pan right away, because dried-on cheese sauce is hard to clean later.
# Cook the steak
When the onions are mostly translucent, push them to the side of the pan, add the steak with another pinch of salt and cook it slowly. When it is mostly cooked through with a little pink left, toss the onions back in and finish cooking the steak. Turn off the heat.
# Assemble
On the griddle, loosely divide the steak into two sandwich portions and pour about half the cheese sauce over them so it melts in. Keep the rest for the sandwich.
Pile the cheesy steak into sliced hoagie rolls, drizzle the remaining cheese sauce on top and wrap each hoagie tightly in parchment paper so the juices and cheese soak into the bread and steam it. Eat as is or add condiments.`,
  notes: `About 22 minutes. A weeknight-friendly cheesesteak with an easy cleanup, including the homemade cheese sauce. Evaporated milk has far more milk protein than regular milk, which acts as a powerful emulsifier to keep the sauce stable and creamy, and American cheese slices contain emulsifiers (sodium citrate). With regular milk you will need a few extra slices of American cheese to stabilize the sauce. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-18-minute-chicken-burrito", title: "18-minute chicken burrito with pinto beans", servings: 3, tags: ["quick","mexican","dinner","high-protein","lunch"],
  ingredients: `# Pollo asado
450 g boneless chicken thighs (1 lb, 3 to 4)
30 g mayonnaise (2 spoonfuls)
2 cloves garlic, microplaned
1/2 lime, zested
1/2 lime, juiced
5 g salt (a sprinkle)
A sprinkle of chili powder
A sprinkle of dried oregano
A sprinkle of black pepper
# Spicy pinto beans
400 g pinto beans (14 oz can), drained
1 jalapeño, minced
A drizzle of cooking oil
A sprinkle of cumin seeds
Salt, to taste
# Accompaniments
3 to 4 large flour tortillas (12 inch)
Sour cream
Lettuce, thinly sliced
Tomatoes, diced
Pickled onions
Queso fresco
Hot sauce
Cilantro`,
  steps: `# Season and sear the chicken
Preheat a cast-iron pan over medium heat. Meanwhile mix the mayonnaise and spices in a bowl, add the chicken and slather the marinade over it so the thighs are well coated.
Sear the chicken on each side until well browned and an internal temperature of at least 80 C (176 F). Take it out, slice it into thin strips and set aside.
# Beans
Drizzle oil into a pan over medium-low heat. Add the jalapeño and cumin seeds and bloom for about 1 minute, until fragrant.
Add the drained pinto beans and sauté for 4 to 5 minutes, until heated through. Turn off the heat and set aside.
# Warm the tortillas
Warm the tortillas in a large pan until pliable so they do not break when rolling. Meanwhile prep or gather the remaining toppings.
# Assemble
Spread a thin layer of sour cream on a warm tortilla; it works as glue and a moisture barrier. Arrange the toppings in a line on the upper third of the tortilla.
First add a layer of seasoned beans and some hot sauce, then a generous helping of chicken, a sprinkle of queso fresco, the diced tomatoes, minced cilantro, shredded lettuce and pickled onions. Roll it up and repeat with the remaining burritos.`,
  notes: `About 18 minutes. Makes 3 to 4 burritos. A good chicken burrito needs a quality flour tortilla layered with fats, acids and fresh toppings for contrast in taste and texture, and the author says to skip the rice, which is just filler. Chicken breast works but only cook it to about 70 C (160 F); thighs are more forgiving because of their higher fat. Look for the biggest, thinnest flour tortillas you can; a Latin supermarket or tortilleria often has them, or make your own. Black beans work the same, and you can add corn, pico de gallo, peppers and other toppings. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-500-calorie-burger", title: "500 calorie burger", servings: 1, tags: ["quick","high-protein","lunch","american","dinner"],
  ingredients: `# Burger
142 g ground beef, 93/7 (1/3 lb)
A sprinkle of salt
2 slices American cheese
1 brioche bun
# Burger sauce
5 g dill pickles, finely diced
5 g red onion, finely diced
5 g Kewpie mayonnaise
5 g mustard
10 g ketchup
A sprinkle of smoked paprika`,
  steps: `# Prep
Divide the beef into two balls of about 70 g each and sprinkle both with salt.
Mix all the burger sauce ingredients in a small bowl until well combined, then taste and adjust.
# Smash the patties
Preheat a skillet over high heat. Add the patties and let them sear for a few seconds so they do not stick, then flip them and smash each one down with a spatula.
Sprinkle a little more salt on each patty and let them sear for a minute or so before flipping again.
When they are mostly cooked through, put a slice of cheese on each patty and stack them. To help the cheese melt, add a splash of water to the skillet and cover the patties with a metal bowl or lid so they steam. Take them off the heat once the cheese has melted.
# Toast and assemble
Toast the bun in the skillet until crisp. Spread sauce on both halves, add the patty stack, and add more toppings if you like or keep it simple.`,
  notes: `About 25 minutes. A lower-calorie burger that still tastes great. Lean beef is not as flavorful or juicy, but the sauce and cheese make up for it. Other ground beef works but changes the macros. One slice of cheese makes it lower in calories still, though the double slice brings moisture to the lean beef. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-20-minute-fried-chicken-sandwich", title: "20-minute fried chicken thigh sandwich", servings: 2, tags: ["quick","lunch","american","high-protein","dinner"],
  ingredients: `# Chicken
2 boneless chicken thighs
100 g milk (about)
A sprinkle of salt
A splash of vinegar
# Dredge
50 g flour (2 parts)
25 g cornstarch (1 part)
A sprinkle of black pepper
A sprinkle of paprika
A sprinkle of chili powder
A sprinkle of garlic powder
A sprinkle of dried oregano
A sprinkle of salt
Neutral oil, for frying
# Bun sauce
1 part mayonnaise
1 part Dijon mustard
1/2 part hot sauce
# Remaining sandwich components
2 brioche buns
Lettuce, thinly sliced
Pickled onions`,
  steps: `# Marinate
Put the chicken thighs in a bowl with just enough milk to coat them, the salt and a splash of vinegar and mix roughly. Leave them for a few minutes while you prep the dredge.
# Oil and dredge
Set a Dutch oven, wok or tall pot over medium heat with enough neutral oil to fry the thighs (about 2 inches or 5 cm deep).
While it heats, mix the flour, cornstarch and spices in a wide bowl or on a small sheet tray. Drizzle a few spoonfuls of the milk marinade into the dredge and mix to make clumps, which become extra crunchy bits when fried.
Move the thighs into the flour mixture and discard the remaining milk. Flip and press the chicken in the dredge until fully coated with a craggy, thick layer that sticks.
# Fry
Check that the oil is at 190 C (375 F), then slowly lay in the thighs and set a timer. Flip them after a few minutes for even browning. Total frying is about 8 minutes, but check that the internal temperature has reached at least 73 C (165 F). Meanwhile wash up as you go.
Move the chicken to a paper towel on a wire rack, dab off excess oil and sprinkle with salt right away.
# Assemble
Stir the sauce ingredients together and adjust the ratios by taste. Optionally toast the buns.
For each sandwich, put sauce on the bottom bun, then pickled onions, lettuce, the fried chicken, more sauce and the top bun.
Let the oil cool completely, filter it through a paper towel set over a strainer and keep it in an airtight container to reuse for another deep frying recipe.`,
  notes: `About 20 minutes. A crispy fried chicken sandwich that is done in the least time possible with ingredients that are usually in the fridge or pantry and needs only simple cleanup. Milk of any fat content works, since it mainly helps the flour stick; buttermilk also works. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-weeknight-chicken-burrito", title: "Weeknight chicken burrito with black beans", servings: 2, tags: ["mexican","dinner","high-protein","lunch"],
  ingredients: `# Chicken
454 g chicken thighs (1 lb)
5 g salt (1%)
2 parts cumin seeds
1 part coriander seeds
1/2 part chili powder
A drizzle of oil, for the griddle
# Jalapeño black beans
800 g black beans (28 oz can)
1 jalapeño, chopped
1 clove garlic, thinly sliced
1/2 lime, juiced
A drizzle of oil
# Fillings
2 to 4 large flour tortillas (12 inch)
Cheese, shredded
Salsa
Lettuce, chopped
Crema
Pickled onions`,
  steps: `# Prep the chicken
Put the chicken on a sheet tray and coat it evenly with salt on both sides. Grind the spices together in a mortar and pestle and season the chicken heavily with them on both sides.
# Sear the chicken
Set a griddle over high heat with a drizzle of oil. When it is hot, add the chicken and sear until well browned on each side, checking that it reaches 74 C (165 F). Start the beans while it sears.
# Beans
Set a pan over medium-high heat with a drizzle of oil and toast the jalapeño and garlic for several minutes.
Add the beans and bring to a simmer. As the liquid evaporates, half-mash the beans with a masher or spoon. Take them off the heat and add the juice of half a lime.
# Prep and assemble
Chop the lettuce, shred the cheese and set out the salsa and crema. Once the chicken is fully cooked, take it off the griddle and chop it up.
Warm a tortilla in the microwave for a few seconds, then layer on beans, chicken, cheese, salsa, lettuce, pickled onions and crema. Roll it up, and wrap it in foil to let everything steam together if you like.`,
  notes: `About 45 minutes. Serves 2 to 3. A big, satisfying Chipotle-style burrito with spiced chicken and jalapeño black beans, skipping the rice for a higher-protein, lower-calorie burrito. Monterey Jack or white cheddar melt well. A 12 inch flour tortilla is the size most burrito places use; smaller ones work but are harder to wrap and make a much smaller burrito. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-chick-fil-a-style-sandwich", title: "Chick-fil-A style pickle-brined chicken sandwich", servings: 4, tags: ["quick","lunch","american","high-protein","dinner"],
  ingredients: `# Chicken
2 chicken breasts
200 g milk
50 g pickle juice
1 egg
Neutral oil, for frying
# Breading
150 g flour
75 g cornstarch
A sprinkle of cayenne pepper
A sprinkle of smoked paprika
A sprinkle of onion powder
A sprinkle of ground ginger
A sprinkle of garlic powder
A sprinkle of salt
# Creamy honey mustard
3 parts mayonnaise
1 part Dijon mustard
1/4 part honey
# For serving
4 brioche buns
Dill pickles, sliced`,
  steps: `# Prep the chicken
Cut into the thicker side of each breast to thin it and butterfly it so it matches the thickness of the narrow end, then slice each breast in half into bun-sized pieces. You should end up with 4 even pieces.
Whisk the milk, egg and pickle juice in a bowl, add the chicken and let it sit while you make the dredge (or brine it overnight).
Pour two inches of neutral oil into a pot or wok over medium heat and slowly bring it to 175 C (350 F).
# Dredge
Put the flour, cornstarch, paprika, cayenne, garlic powder, ground ginger, onion powder and salt on a baking sheet set on a scale and mix. Splash some of the milk brine into the flour to make little clumps that will stick to the chicken as breading.
Take the chicken out of the brine, add it to the breading and coat thoroughly, pressing the dredge onto the surface so it sticks.
# Fry and serve
Check that the oil is at 175 C (350 F), then gently lay each piece in and fry for 6 to 8 minutes until golden brown. Move the pieces around as they fry so the oil has no cold spots. Take them out at an internal temperature of 68 C (155 F) and sprinkle with salt as soon as they come out.
Mix the honey, mustard and mayonnaise into a sauce. Spread sauce on both halves of each bun, add a few pickles to the bottom, set the chicken on top and close the sandwich.`,
  notes: `About 25 minutes. Makes 4 sandwiches. A fried chicken sandwich without braving the line. The milk brine tenderizes the chicken: milk contains lactic acid which, along with the pickle juice, helps break down the protein fibers in the muscle. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-homemade-big-mac", title: "Homemade Big Mac", servings: 1, tags: ["quick","american","dinner","high-protein","lunch"],
  ingredients: `# Single Big Mac
200 g ground beef, 85/15
6 dill pickles
2 slices American cheese
1 1/2 sesame seed buns
Salt
Lettuce
1 spoonful onions, finely diced
# Big Mac sauce
30 g mayonnaise
20 g ketchup
10 g Dijon mustard
2 to 3 dill pickles, diced
A sprinkle of smoked paprika
A sprinkle of onion powder
A sprinkle of black pepper`,
  steps: `# Sauce and patties
Put a bowl on a scale, add all the sauce ingredients, mix, taste and adjust the salt and other ingredients.
Form the beef into two evenly sized balls and sprinkle with salt.
# Sear the patties
Set a cast iron or carbon steel pan over medium-high heat. When it is hot, drop in one ball and immediately smash it with a flat metal spatula, then do the same with the other. Let the burgers sear for 60 to 90 seconds to build a crust, then scrape them up, flip and cook the other side for another 60 to 90 seconds.
# Assemble
Have the buns, lettuce, cheese, pickles and diced onion ready.
Put sauce on the bottom bun, then pickles, onion and lettuce. Add a patty with cheese and more sauce, then the middle bun, more sauce, onion, lettuce, the second patty and cheese, and the top bun with more sauce.`,
  notes: `About 18 minutes. Homemade, it takes about 15 minutes and tastes like beef. Other ground beef works, but a lower fat content changes the texture; higher fat is juicier and more flavorful, though too much makes the burger heavy and greasy. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-chicken-katsu-sandwich", title: "22-minute chicken katsu sandwich", servings: 1, tags: ["quick","lunch","asian","high-protein","japanese"],
  ingredients: `# Chicken katsu
2 chicken breasts
30 g panko bread crumbs
30 g flour
15 g cornstarch
1 egg
Salt
Neutral oil, for frying
# Katsu-ish sauce
2 parts sriracha (1 spoonful)
2 parts hoisin (1 spoonful)
2 parts ketchup (1 spoonful)
1 part Worcestershire sauce (1/2 spoonful)
1 part soy sauce (1/2 spoonful)
# Umami mayo
2 spoonfuls mayonnaise
1/2 lemon, juiced
1 clove garlic
Salt, to taste
A sprinkle of MSG
# Bread and cabbage
4 slices shokupan, crusts removed
Cabbage, thinly sliced`,
  steps: `# Flatten the chicken and make the sauce
Set a wok or deep pot over medium-low heat with enough oil to fry the chicken, about 2 inches deep.
Meanwhile flatten the chicken breast with a rolling pin, cast iron pan or another blunt object. Optionally cut it into a square to fit the bread. Season both sides generously with salt.
Mix all the katsu sauce ingredients in a small bowl and set aside for serving.
# Dredge
Set up three plates: flour and cornstarch, egg, and panko. Lightly coat both sides of the chicken in the flour, then the egg, then press the crumbs on firmly so they cover evenly and stick.
# Fry
Check that the oil is between 163 and 176 C (325 to 350 F). Slowly lower in the chicken and fry for about 7 to 8 minutes until golden brown, moving it slightly throughout.
When the internal temperature reaches 68 C (155 F), lift the chicken onto a paper towel on a wire rack, dab off excess oil and then move it to the rack so it does not go soggy. While it fries, prep the toppings, wash the cutting board and plates and wipe your work surfaces.
# Mayo and assemble
Stir the mayonnaise, lemon juice, garlic, MSG and salt together.
Spread the mayo on the bread, followed by the katsu sauce and thinly sliced cabbage. Add the chicken, more sauce over the top and enjoy.`,
  notes: `About 22 minutes. A Japanese-style sandwich inspired by the katsu sandwiches at Konbi in Los Angeles, made with ingredients you always have, in the least time and with simple cleanup. Shokupan is a fluffy Japanese milk bread; if you cannot find it, use white sandwich bread. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-crunchwrap-supreme", title: "Crunchwrap supreme at home", servings: 4, tags: ["quick","mexican","dinner","american","lunch"],
  ingredients: `# Homemade taco seasoning
1 part cumin
1 part chili powder
1 part smoked paprika
1/2 part garlic powder
1/2 part onion powder
# Seasoned beef
450 g ground beef (1 lb)
5 g salt (a sprinkle)
15 g homemade taco seasoning (a few spoonfuls)
5 g tomato paste (a squirt)
15 g beef broth or water (a splash)
A sprinkle of MSG
# Crunchwrap components
4 to 6 corn tortillas or tostadas
4 to 6 large flour tortillas (12 inch)
Cooking oil or baking spray, as needed
Pepper jack cheese, grated
Tomatoes, diced
Lettuce, sliced
Sour cream
Hot sauce
Lime juice
Pickled onions`,
  steps: `# Taco seasoning
Mix the taco seasoning spices in a container and set aside. Make as much as you like and save the extra; this recipe needs about 15 g.
# Cook the beef
Set a pan over medium-high heat. When it is hot, add the beef, salt, 15 g of the taco seasoning, a pinch of MSG and a squirt of tomato paste. Crush the beef into small pebble-like bits with a potato masher.
Once browned and cooked through, turn off the heat and stir in the beef broth to soften the texture. Taste and adjust, then cover or set aside until needed.
# Prep the components
Make the crispy tostadas: spritz each corn tortilla with oil or baking spray and crisp it in an air fryer, under the oven broiler or in a pan until golden brown and crunchy. Pre-made tostadas also work.
Grate the pepper jack, dice and salt the tomatoes, shred the lettuce and gather the other components.
# Assemble
Put a large flour tortilla in a pan with a handful of grated cheese in the middle and take it out once the cheese starts to melt.
Using the corn tortilla as a size guide, pile seasoned beef in the center, then add a drizzle of sour cream, hot sauce and lime juice. Set the crispy corn tortilla on top, spread more sour cream on it and add the tomatoes, lettuce and pickled onions. Do not overfill, or it will be hard to fold.
# Fold and toast
Fold the flour tortilla in toward the center, around the corn tortilla. Put it folded side down in the hot pan and crisp the bottom to seal it, then flip and crisp the top until golden brown. Repeat with the rest.
Cut in half and serve with extra sour cream or hot sauce.`,
  notes: `About 30 minutes. Makes 4 to 6 crunchwraps. A fast food favorite worth making at home, with plenty of cheese, sour cream and taco seasoning. A packet of taco seasoning works if that is what you have, but making your own is simple and reusable. Add or leave out any toppings you like. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-chicken-doner-kebab", title: "Berlin-style chicken döner kebab", servings: 4, tags: ["lunch","dinner","high-protein","middle-eastern"],
  ingredients: `# Shaved chicken
900 g chicken thighs (2 lb, about 8), boneless
9 g salt (1% of the chicken's weight)
Cooking oil, as needed
5 g rosemary, minced (a spoonful)
5 g onion powder (a spoonful)
2 g garlic powder (a sprinkle)
2 g dried parsley (a sprinkle)
2 g dried oregano (a sprinkle)
2 g cumin (a sprinkle)
2 g paprika (a sprinkle)
2 g MSG (a sprinkle)
# Herb sauce
225 g mayonnaise (2 parts)
115 g yogurt (1 part)
5 g salt, to taste
2 g MSG (a sprinkle)
2 g dried dill (a sprinkle)
2 g dried mint (a sprinkle)
2 g dried oregano (a sprinkle)
2 g garlic powder (a sprinkle)
2 g onion powder (a sprinkle)
7 g agave syrup (a spoonful)
# Spicy sauce
50 g ketchup (1 part)
50 g sambal (1 part)
50 g harissa paste (1 part)
# Salad components
1/2 head purple cabbage, thinly shaved
Salt, to taste
1/2 lemon, juiced
A drizzle of olive oil
Tomatoes, chopped
Iceberg lettuce, thinly sliced
Red onions, thinly sliced
Cucumbers, thinly sliced
# Bread
4 to 6 slices pide (Turkish bread)`,
  steps: `# Prep the chicken
If the thighs are bone-in, remove the skin and bones. You can save the bones for stock and render the skin in a pot over low heat; the fat is good for cooking the chicken later. With boneless thighs, start from here.
Season the chicken generously on all sides with salt; for exact seasoning use 1% of the chicken's weight (9 g for 900 g of boneless chicken). Mix the remaining dry seasonings in a bowl and sprinkle them evenly over all sides of the thighs. Lay them flat on a baking sheet and freeze, uncovered, for at least 2 hours or overnight to firm up for slicing.
# Shave the chicken
Take out one frozen piece at a time and slice it as thinly as you can with a very sharp knife, making almost translucent shavings that mimic döner meat when cooked. If it is too hard, thaw the meat on the counter for about 10 minutes to soften it slightly; it still needs to be mostly frozen to shave thin.
Cook the shavings right away, or freeze them in gallon bags for later; they are thin enough to cook straight from frozen.
# Sear
Preheat a griddle or cast iron pan over high heat and add a drizzle of cooking oil (or rendered chicken fat) to coat the surface. Add a single layer of shaved chicken straight from the freezer and sear undisturbed over high heat until browned on one side. It is so thin that it cooks through without flipping, and the one-sided sear mimics the spit. Repeat as needed.
# Sauces
Herb sauce: put a bowl on a scale, measure in all the herb sauce ingredients, mix well, then taste and adjust the seasoning.
Spicy sauce: mix the ketchup, sambal and harissa and add more of any if you like.
# Salad
Dress the cabbage with a sprinkle of salt, the lemon juice and a drizzle of oil, then taste and adjust; it gets better as it sits. Prep the remaining vegetables and optionally season them with a sprinkle of salt.
# Assemble
Wrap a triangle or serving of pide in a wet paper towel and microwave for 30 seconds, then toast it in a pan and flatten it with a press or another pan for a crispy outside and warm inside.
Slice or tear the bread open, slather one side with herb sauce and the other with spicy sauce, add a serving of seared chicken and a handful of the vegetables and cabbage slaw. Close it up and wrap in parchment if you like.`,
  notes: `About 2 hours 30 minutes, mostly freezing time. Serves 4 to 6. Berlin's most popular street food. The same seasoning and freezer-shaving technique works with chicken breast, steak or even well-mixed ground lamb. Fresh herbs can replace the dried ones, and you can make just one sauce; in Berlin you usually choose 1 or 2 (commonly spicy, herb and garlic). For a garlic sauce, replace all the dried spices in the herb sauce with grated garlic. Pide is hard to find in the U.S.; pita-style breads, flatbreads, wraps or even focaccia cut to shape work, as long as the bread has a soft interior that holds a triangular pocket. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-spicy-italian-chicken-sandwich", title: "Spicy Italian chicken sandwich", servings: 2, tags: ["quick","lunch","high-protein","italian"],
  ingredients: `# Spicy mayo marinated chicken
450 g chicken breasts (1 lb, about 2)
5 g salt (1%)
20 g mayonnaise (a spoonful)
3 g cayenne pepper (a sprinkle)
3 g garlic powder (a sprinkle)
2 g dried oregano (a sprinkle)
# Remaining sandwich components
2 ciabatta rolls
Mayonnaise
Dried oregano
Tomatoes, thinly sliced
Lettuce, thinly sliced
Pepperoncini peppers, thinly sliced
Parmesan, grated
Balsamic vinegar`,
  steps: `# Prep the chicken
Thinly shave the chicken breast across the grain with a sharp knife. If that is hard, firm the breast up in the freezer for about 15 minutes first.
Start preheating a griddle or cast iron pan over medium heat. Put the sliced chicken in a bowl with the mayonnaise, salt and spices and massage it with your hands until evenly coated and seasoned.
# Sear
The griddle or pan should be smoking hot by now; if not, turn up the heat. Spread the chicken in an even layer, working in batches if needed so it can sear and color properly. Once the underside is browned, flip it and let the pieces finish cooking and color on the other sides. Turn off the heat.
# Steam the bread
Slice the bread if needed, optionally scooping some of the inside of each roll out to make room for fillings. Lay the rolls on top of the cooked chicken in the pan so the residual heat steams and warms them. Meanwhile prep the remaining components.
# Assemble
Slather the insides of the rolls with mayonnaise, which makes a fat barrier that keeps the bread from going soggy. Layer in the tomatoes, a sprinkle of dried oregano, the lettuce and pepperoncini, a small grating of parmesan and a splash of balsamic.
Add the cooked chicken, finish with extra parmesan and balsamic on top and close the sandwich. Wrap it tightly in foil or parchment so it steams and softens a little and the fillings stay put.`,
  notes: `About 30 minutes. Thinly slicing and mayo-marinating chicken cooks it fast and infuses it with flavor. A sturdy roll such as ciabatta or hoagie is best, but any sandwich bread or even a burger bun works. Ideally use a thicker, aged balsamic rather than a thin, standard one. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-chicken-snack-wrap", title: "Crispy chicken snack wrap", servings: 4, tags: ["snack","lunch","american","meal-prep","high-protein"],
  ingredients: `# Chicken and frying
450 g chicken tenders (1 lb, about 6)
2 parts flour
1 part cornstarch
A sprinkle of salt
A sprinkle of black pepper
120 g milk
Neutral oil, for frying
# Ranch sauce
50 g sour cream (1 part)
50 g mayonnaise (1 part)
2 spoonfuls dill
1/2 spoonful black pepper
A drizzle of pickle juice
# Wrap components
4 tortillas
Lettuce, shredded, a handful per wrap
Cheese, grated, a handful per wrap`,
  steps: `# Oil and dredge
Set a Dutch oven, wok or tall pot over medium heat with enough neutral oil to fry the chicken, about 2 inches or 5 cm deep.
While it heats, mix the flour, cornstarch, salt and pepper in a wide bowl or on a small sheet tray, and pour the milk into a separate shallow dish.
# Coat
Press the tenders into the flour mixture until fully coated, move them into the milk, then back into the flour a second time. You want a craggy, thick layer that sticks; cover any bald spots with more flour.
# Fry
Check that the oil is at 190 C (375 F). Lay the tenders in slowly, set a timer and flip them after a few minutes for even browning. They should fry for about 8 minutes in total, and reach an internal temperature of at least 73 C (165 F). Fry in batches to keep the oil temperature even.
Move the fried chicken to a paper towel on a wire rack, dab off excess oil and sprinkle with salt right away.
# Ranch
Stir all the ranch ingredients together in a small bowl until evenly combined, then taste and adjust.
# Assemble
Lay out a tortilla and sprinkle it with cheese. Add a tender and a half, then lettuce and ranch, and roll it up. To keep it for a quick snack or meal, store the components prepped but separate in the fridge.`,
  notes: `About 35 minutes. Makes 4 wraps. Slightly elevated fast food at home, better thanks to the homemade ranch, the crispy chicken and the extra cheese. Any chicken works in place of tenders, such as strips of breast or thigh. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-focaccia", title: "Focaccia", servings: 12, tags: ["vegetarian","budget","lunch","italian"],
  ingredients: `# Dough
9 g yeast
335 g warm water (40 to 46 C or 105 to 115 F)
450 g bread flour or all-purpose flour
9 g salt
9 g extra virgin olive oil
# For baking
20 g extra virgin olive oil, plus a drizzle for the pan
20 g water
# Optional toppings
Flaky salt
Rosemary or other herbs`,
  steps: `# Mix the dough
Stir the yeast into the warm water along with a spoonful of the flour until dissolved, and let it stand for 5 to 10 minutes until a light foam and little bubbles appear. This tests the yeast; with no foam or bubbles the yeast is likely dead and should be replaced.
Meanwhile put the flour and salt in a large bowl. Once the yeast is proofed, pour it in and mix with your hands until no dry flour remains and a cohesive mass forms. The dough will be very sticky. Pour the olive oil over it and work it in until absorbed, then cover and rest for 20 minutes.
# Bulk ferment
Do a stretch and fold: grab a corner of the dough in the bowl, lift it straight up as high as it will go without tearing and fold it over to the other side. Rotate the bowl and do three more folds, then turn the dough over onto itself, cover and rest for 25 to 30 minutes. That is one set; do 3 more sets with 25 to 30 minutes of rest between. With each set the dough should feel more elastic, stretch further without tearing and show some air bubbles.
Stretch and fold suits this sticky, high-hydration dough better than kneading, because it limits hand contact and keeps the air in the dough for an open crumb.
# Second proof
Drizzle olive oil into a 9 by 13 inch baking pan until the bottom is covered. After the last stretch and fold, turn the dough into the pan and gently work it out to the edges. If it springs back, cover it and rest for 15 to 20 minutes before working it out again.
Cover the pan and proof for 45 to 60 minutes, until the dough is well risen and puffy with gas bubbles. Heat the oven to 232 C (450 F).
# Dimple and top
Dimple the proofed dough with wet fingers, pushing gently to the bottom of the pan without going through the dough; 2 to 3 passes over the dough gives lots of dimples.
Whisk the remaining 20 g of olive oil with the 20 g of water with a fork for 2 to 3 minutes until emulsified, and pour it evenly over the focaccia so it pools in the dimples. Sprinkle with flaky salt and fresh herbs, and gently press in any other toppings.
# Bake
Bake on the middle rack for 20 to 25 minutes, until golden on top. Rest under a cloth on a wire rack for 5 minutes, then cut into hunks. Serve as is or sliced in half for sandwiches.`,
  notes: `About 6 hours. Makes one 9 by 13 inch loaf. A 75% hydration dough, which gives a very airy crumb but is stickier to work with. With sauce, cheese and whatever else is in the fridge as toppings, it turns into a great pizza. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-sandwich-baguettes", title: "Sandwich baguettes", servings: 6, tags: ["vegetarian","budget","lunch","french"],
  ingredients: `# Baguette dough
5 g instant yeast
375 g warm water (40 to 46 C or 105 to 115 F)
500 g bread flour or all-purpose flour
10 g salt
# For shaping and baking
Baking spray
Parchment paper
Water, ideally in a spritz bottle`,
  steps: `# Mix the dough
Stir the yeast into the warm water with a spoonful of the flour until dissolved and let it stand for 5 minutes until a light foam and little bubbles appear; with none, the yeast is likely dead and should be replaced.
Meanwhile put the flour and salt in a large bowl. Pour in the yeast mixture and mix vigorously with your hands for about 2 minutes, until no dry flour remains and a cohesive mass forms. The dough is very sticky. Cover with plastic wrap and rest for 15 minutes so the flour starts to hydrate.
# Bulk ferment with stretch and folds
Do a stretch and fold: grab a corner of the dough, lift straight up to stretch it as high as it will go without tearing, fold it over to the other side, rotate the bowl and do three more folds. Turn the dough over onto itself, cover and rest for 25 to 30 minutes. That is one set; do 3 more sets with 25 to 30 minutes of rest between. Each set the dough should feel more elastic and stretch further without tearing.
After the last set, stretch the dough very thin to test for gluten development; it should turn slightly translucent before tearing. If it tears first, rest for another 25 minutes and do another set.
# Divide, shape and proof
Flour the work surface and divide the dough with a bench scraper into 6 equal pieces (about 145 to 150 g each). Cover them with a clean towel and rest for 15 minutes.
Spritz baking spray on your hands, the work surface and a piece of dough. Press and stretch it with your fingertips into a rectangle about 6 inches wide. Fold the top edge down to the center, pressing lightly to tighten it, then fold in half to form a seam at the bottom and seal the seam with the heel of your hand.
With the log seam-side down, roll it gently with even palm pressure from the center into a cylinder about 7 inches long. Then put a hand on each end with firmer pressure and roll in opposite directions to taper the ends into a baguette with a twist.
Put 3 baguettes on each of two baking-sheet-sized pieces of parchment, cover with a towel and proof until about 1.5 times their size, 45 to 60 minutes.
# Oven setup
With 15 minutes of proofing left, heat the oven to 232 C (450 F) on convection or 246 C (475 F) on a standard setting. Half-fill a 13 by 9 inch pan with water on the bottom rack, and put a metal baking sheet on the middle rack. The water makes steam for a crisper crust and the preheated sheet lets the baguettes slide on with their parchment and start baking at once for faster oven spring.
# Score and bake
Score each baguette with one long slash at a 45 degree angle using a razor or very sharp knife. Pull out the hot baking sheet, slide the parchment with the baguettes onto it and return it to the middle rack. Spritz them with water or brush lightly with water.
Bake for 5 minutes, rotate the pan and spritz again, then bake for another 12 to 15 minutes, until the crust is golden brown and crispy and the bread sounds hollow when thumped. Cool completely on a wire rack before slicing.`,
  notes: `About 3 hours 30 minutes. Makes 6 baguettes. These make some of the best sandwiches. A 75% hydration dough; it is stickier and can be difficult for a beginner. Stretch and fold suits this dough better than kneading because it limits hand contact and keeps air in for an open crumb. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-brioche-burger-buns", title: "Brioche burger buns", servings: 6, tags: ["vegetarian","american","lunch"],
  ingredients: `# Dough
300 g bread flour
113 g butter, softened (1 stick)
90 g whole milk, warmed
2 eggs, beaten (about 110 g)
15 g sugar
5 g instant yeast
6 g salt
# Egg wash
15 g water (a spoonful)
1 egg
# Topping options
Sesame seeds
Poppy seeds
Flaky salt`,
  steps: `# Activate the yeast
Warm the milk in the microwave to about 37 C (100 F), usually 20 to 30 seconds. Add the beaten eggs, sugar and instant yeast to the milk and stir. Let it stand for 5 to 10 minutes. This tests the yeast; with no foam or bubbles it is likely dead and should be replaced.
# Start the dough
Put the flour and salt in a large bowl, pour in the yeast mixture and work it with your hands until a cohesive mass forms and no dry flour remains. Cover with plastic wrap and rest for 30 minutes, which lets the flour hydrate and builds gluten so the dough is easier to work when the butter goes in.
# Work in the butter and knead
Cut the softened butter into small pieces. Turn the rested dough onto the work surface, put the butter on top and work it in by hand, cutting with a bench scraper and pushing the dough into the surface with the heel of your hand. There will be butter everywhere at first, but keep working; it takes a good 10 minutes or more. A stand mixer can do this too.
Once the butter is combined, knead until completely smooth and no longer sticky, another 5 to 10 minutes. The dough is ready when it passes the gluten window test: pull off a small piece and gently stretch it until slightly translucent. If it tears before reaching a translucent window, keep kneading.
# First proof and ring molds
Grease the mixing bowl, put the dough in, cover with plastic wrap and let it rise until doubled, 60 to 90 minutes. Meanwhile make foil ring molds: fold foil into a strip about 3/4 inch (2 cm) high, form it into a circle and staple it. A 12 inch (30 cm) strip makes a circle about 3.75 inches (10 cm) across. Set the molds on a parchment-lined baking sheet and grease them lightly with cooking spray.
# Shape and proof again
Punch the dough down and divide it into 6 pieces of about 100 g each. Shape each into a tight ball, set one in the center of each mold and press it down gently with a bowl or your palm to spread it a little.
Cover with an inverted baking sheet or plastic wrap and let the buns rise until doubled or fully filling the rings, about 1.5 to 2 hours. Near the end of proofing, heat the oven to 175 C (350 F).
# Egg wash and bake
Beat the egg with the water vigorously and brush it gently over each bun, then sprinkle with sesame seeds so they stick.
Bake for 20 minutes, until the buns are browned and have an internal temperature of 95 C (203 F), which means the inside is cooked. Cool completely.`,
  notes: `About 2 hours 50 minutes. Makes 6 buns. Most brioche recipes call for a mixer, but with some elbow grease these can be made by hand; you will need foil for ring molds. Store in a zip bag for 1 to 2 days, where they soften a bit, and freeze extras after a few days. Whole milk adds extra fat, but any cow's milk works and gives a slightly less rich texture. Bread flour helps gluten development and is easier to work with, but all-purpose is fine with a slightly less pillowy result. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-hoagie-rolls", title: "Hoagie rolls", servings: 4, tags: ["vegetarian","lunch","american"],
  ingredients: `# Dough
260 g milk, preferably 1%
6 g yeast
8 g diastatic malt powder
400 g bread flour or all-purpose flour
10 g honey
20 g olive oil
8 g salt
# For baking
A sprinkle of cornmeal
1 egg white
A splash of water
A few ice cubes`,
  steps: `# Mix the dough
Warm the milk in the microwave for about 50 seconds; ideally it is 40 to 43 C (105 to 110 F) for the best yeast activity. Stir in the yeast and malt powder and let it stand for 3 to 5 minutes until a light foam and bubbles appear. With no foam or bubbles the yeast is likely dead and should be replaced.
Meanwhile put the flour, honey, olive oil and salt in a large bowl. Pour in the yeast mixture and mix vigorously with your hands for about 2 minutes, until no dry flour remains and a cohesive mass forms. Cover with plastic wrap and rest for 15 minutes so the flour starts to hydrate.
# Knead
Turn the dough onto a clean counter and knead for 8 to 10 minutes, using a timer so you put in enough time, until completely smooth and no longer sticky.
Cut off a piece and carefully stretch it very thin to test for a see-through window before it tears. If it tears first, knead for another couple of minutes.
# Bulk ferment
Return the dough to the bowl, cover with plastic wrap and let it rise until doubled, about 45 to 60 minutes, though it can take longer depending on the yeast and the room and dough temperature.
# Divide, shape and proof
Punch the dough down and divide it into 4 equal pieces of roughly 175 g each. Press and stretch each with your fingertips into a rectangle about 8 inches wide and 1 inch thick, then roll it tightly from the bottom to the top and seal the seam.
With the seam side down, roll the log gently under even palm pressure into a cylinder about 10 inches long. Sprinkle cornmeal on two baking sheets (or one large one) and put 2 rolls on each. Cover lightly with plastic wrap or a towel and proof until 1.5 to 2 times their size, another 45 to 60 minutes.
# Oven setup
With 15 minutes of proofing left, heat the oven to 190 C (375 F). Put an oven-safe pan or another baking sheet on the bottom rack; ice dropped on it later makes steam for better oven spring.
# Score, egg wash and bake
Score each roll with one long slash at a 45 degree angle with a razor or sharp knife. Whisk the egg white with a spoonful of water and brush a light layer over the rolls for a better crust. Sprinkle a little extra cornmeal on top, plus sesame seeds, herbs or spices if you like.
Put the rolls on the middle rack and toss 4 to 5 ice cubes onto the hot pan below to create steam. Bake for 10 minutes, rotate the pan, and bake another 8 to 10 minutes until the crust is golden brown and the internal temperature reaches 93 C (200 F).
Cool completely on a wire rack. Storing them in a sealed plastic bag for 1 day before making sandwiches improves their texture.`,
  notes: `About 3 hours. Makes 4 rolls, about 10 inches each. Diastatic malt powder, available online or in the baking aisle of many supermarkets, improves browning, texture and flavor: its amylase turns starches into sugars that the yeast converts into air, and the sugars help the crust brown. Without it the rolls still work but will not be as airy. Bread flour helps gluten development for a better rise and crumb; all-purpose works with a slightly less pillowy texture. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-all-purpose-noodle-sauce", title: "All-purpose noodle stir fry sauce", servings: 3, tags: ["quick","asian","chinese","meal-prep","sauce"],
  ingredients: `# All-purpose sauce
200 g soy sauce (2 parts)
100 g Chinese black vinegar (1 part)
50 g oyster sauce (1/2 part)
# Additions (optional)
3 cloves garlic, grated
1 knob fresh ginger, grated
A spoonful of sesame oil
A sprinkle of Chinese red chili flakes
# For thickening (optional)
1 spoonful cornstarch (1 part)
2 spoonfuls water (2 parts)`,
  steps: `# Sauce base
Mix the soy sauce, black vinegar and oyster sauce. It already makes a great stir fry seasoning as is, but you can add aromatics or thicken it.
# Additions
Stir in the ginger, garlic, sesame oil and red chili flakes, plus anything else you like (sriracha, scallions and so on).
# Thicken
To thicken, put the sauce in a pan over medium heat. Mix a slurry of 1 part cornstarch to 2 parts water, and once the sauce simmers, drizzle in the slurry little by little until it reaches the texture you want. Thickening ahead of time is optional; you can instead add the slurry in the last stages of stir frying with everything else.
# Use
Use with noodles, vegetables and meats of all sorts.`,
  notes: `About 10 minutes. Serves 3 to 6. The all-purpose stir fry sauce from a Noodle Blueprint video on making noodles in 15 minutes with whatever you have. Rice vinegar replaces black vinegar, though black vinegar has a stronger aroma and slightly sweeter, more complex taste. For oyster sauce, use sweet and savory condiments such as hoisin, honey or fish sauce, and you may need extra slurry to thicken. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-creamy-buffalo-sauce", title: "Creamy buffalo sauce", servings: 8, tags: ["quick","vegetarian","meal-prep","american","sauce"],
  ingredients: `120 g hot sauce (2 parts)
60 g butter (1 part)
60 g plain yogurt (1 part)
A sprinkle of black pepper
A sprinkle of garlic powder
A sprinkle of lemon zest
A sprinkle of MSG`,
  steps: `Melt the butter in a pan over medium heat. When it starts to bubble, add the hot sauce and stir continuously to make an emulsified sauce. Take the pan off the heat and cool for 2 to 3 minutes.
Once cooled, mix in the plain yogurt, then add a sprinkle of black pepper and garlic powder, some lemon zest and a pinch of MSG. The MSG tempers the spiciness.
Pour the sauce into a squeeze bottle and refrigerate for up to 2 weeks. Use it as a dipping sauce, a marinade for chicken or a salad dressing.`,
  notes: `About 20 minutes. Makes 1 squeeze bottle. A sauce, marinade and dressing in one, kept in a squeeze bottle for use on everything through the week. Using some yogurt instead of all butter makes it creamier and lower in fat, and without yogurt you can use more butter. Franks is traditional, but any acidic, smooth red hot sauce works. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
{ id: "c-figgy-pudding", title: "Figgy pudding", servings: 8, tags: ["snack","meal-prep","british"],
  ingredients: `# Pudding base
150 g breadcrumbs
150 g milk
125 g flour
125 g beef tallow
125 g demerara sugar
1 egg
1/2 orange, juiced
1/2 orange, zested
Butter, for greasing
# Fruit add-ins and spices
450 g mixed dried fruit
100 g Medjool dates, chopped
50 g candied ginger, chopped
40 g walnuts, chopped
2 g nutmeg (a spoonful)
2 g ground cinnamon (a spoonful)
2 g allspice (a spoonful)
# For serving
Orange juice with a squeeze of lemon juice, to pour over
Heavy cream`,
  steps: `# Prep the bowl and fruit
Grease a small heat-safe bowl (glass Pyrex or metal) with butter to cook the pudding in; it shapes the pudding into a half cannonball.
Pit the dates, roughly chop the dried fruit, dates and candied ginger and put them in a large mixing bowl. Finely grate in the orange zest and squeeze in the juice.
# Mix
Add the beef tallow, flour, sugar, breadcrumbs, walnuts and spices and mix loosely. Crack in the egg and pour in the milk, then mix with your hands or a spatula until the mixture holds together.
Press the mixture into the greased bowl so it fills the shape, cover with a double layer of foil and tie string around the side of the bowl to hold the foil tight.
# Simmer
Set the bowl in a large saucepan or Dutch oven and add enough water to come halfway up the bowl. Bring to a boil, cover with a tight-fitting lid and simmer for 3 hours. Check the water regularly so it never boils dry, as the bowl could crack and burn.
# Serve
After 3 hours, remove the foil and turn the pudding upside down onto a plate. Let it cool and keep it covered until you want to eat it. Traditionally the pudding is aged for several weeks before Christmas in a cool, dry place.
To serve, spoon warm orange juice with a squeeze of lemon juice over the pudding and serve with fresh cream.`,
  notes: `About 4 hours. A traditional British Christmas dish, rooted in medieval times when dried meats and fruits were stored in a bag, then liquid was added and it expanded and cooked like a pie to feed many. The original used beef tallow or lard for the fat and was served with brandy lit on fire; this version uses beef tallow and orange juice with a squeeze of lemon juice, so there is no flame. For the dried fruit, use 150 g each of golden raisins, apricots and cherries, or a 450 g mixed dried fruit packet from the grocery store, whatever you like best. Adapted from a Cook Well recipe by Ethan Chlebowski.` },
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
  notes: `About 10 minutes. The mayo is its own recipe: tap it in the ingredient list to see how it is made. Tuna salad keeps for 2 days in the fridge.` },
{ id: "k-cheese-sauce", title: "Homemade cheese sauce", servings: 4, tags: ["sauce","quick","vegetarian","american"],
  ingredients: `240 mL milk
8 g cornstarch
15 g butter
200 g cheddar, grated (or half cheddar, half mozzarella)
1 slice processed cheese
1/2 tsp mustard
1/4 tsp garlic powder
Salt, to taste
Hot sauce or a pinch of paprika (optional)`,
  steps: `Whisk the cornstarch with 2 tbsp of the milk until smooth.
Heat the rest of the milk and the butter in a small pot over medium-low heat until steaming, not boiling. Whisk in the cornstarch mixture and simmer for 1 to 2 minutes, until it coats the back of a spoon.
Turn off the heat. Add the processed cheese, then the grated cheese a handful at a time, whisking until each addition melts.
Stir in the mustard, garlic powder and salt, and the hot sauce if using.`,
  notes: `About 10 minutes. Makes about 400 mL. The cornstarch and the processed slice keep the sauce smooth instead of grainy or oily. Keep the heat off once the cheese goes in. Reheat gently with a splash of milk. It is good on fries, nachos, burgers and macaroni.` },
{ id: "k-hot-sauce", title: "Homemade hot sauce", servings: 8, tags: ["sauce","budget","vegetarian","meal-prep"],
  ingredients: `300 g red chilies (fresno or long red chilies), stems removed
4 cloves garlic
120 mL white vinegar
120 mL water
8 g salt (about 1 1/2 tsp)
1 tsp sugar`,
  steps: `Roughly chop the chilies. Wear gloves, and wash your hands well afterward.
Put the chilies, garlic, water, vinegar, salt and sugar in a small pot, cover, and simmer for 10 minutes until the chilies are soft.
Let it cool a little, then blend until completely smooth. Thin with water if you want it pourable, or add a splash of vinegar for more tang.
Strain it for a smoother sauce if you like. Cool, pour into a clean bottle and keep it in the fridge.`,
  notes: `About 25 minutes. Makes about 450 mL and keeps about 1 month in the fridge. Remove the seeds for a milder sauce. The flavor improves after a day. For buffalo sauce, mix equal parts hot sauce and melted butter.` },
{ id: "k-ranch", title: "Homemade ranch", servings: 6, tags: ["sauce","quick","vegetarian","american"],
  ingredients: `60 g mayonnaise
60 g sour cream (or plain yogurt)
60 mL buttermilk (or 60 mL milk mixed with 1 tsp lemon juice and rested 5 minutes)
1 small clove garlic, grated
1/2 tsp onion powder
1 tbsp chopped parsley
1 tbsp chopped fresh dill (or 1 tsp dried)
1 tbsp chopped chives or scallion greens
1 tsp lemon juice
1/4 tsp salt
Black pepper`,
  steps: `Stir everything together in a bowl.
Taste and adjust the salt and lemon juice.
Chill for 30 minutes so the flavors come together. Thin with a splash of milk for a salad dressing.`,
  notes: `About 10 minutes, plus 30 minutes in the fridge. Makes about 220 mL and keeps 5 days. Keep it thick for a dip or wrap, and thin it for salads. The small-batch mayo recipe works in place of store-bought mayonnaise.` },
{ id: "k-caesar-dressing", title: "Homemade Caesar dressing", servings: 4, tags: ["sauce","quick","american"],
  ingredients: `60 g mayonnaise
4 anchovy fillets
1 clove garlic, grated
2 tsp mustard
1 tbsp lemon juice
25 g parmesan, finely grated
2 tbsp olive oil
1 tbsp water
Black pepper`,
  steps: `Mash the anchovies with the garlic into a paste, using a fork or the flat of a knife.
Whisk in the mayonnaise, mustard, lemon juice and parmesan.
Whisk in the olive oil in a thin stream, then the water to loosen it.
Add pepper and taste. Add salt only if needed, because the anchovies and parmesan are already salty.`,
  notes: `About 10 minutes. Makes about 150 mL and keeps 4 days in the fridge. The mayonnaise base means no raw egg. No anchovies? Use 1 tsp fish sauce. It is also good on chicken wraps and as a dip.` },
{ id: "k-caesar-salad", title: "Caesar salad with grilled chicken", servings: 2, tags: ["high-protein","lunch","quick","american"],
  ingredients: `# Dressing
@k-caesar-dressing x1 Homemade Caesar dressing
# Croutons
3 slices bread (about 90 g), cut in 2 cm cubes
1 tbsp olive oil
1/2 tsp garlic powder
A pinch of salt
# Grilled chicken (optional)
400 g chicken breast (about 2), sliced in half horizontally into thin cutlets
1 tbsp olive oil
1/2 tsp salt
1/2 tsp black pepper
1/2 tsp paprika
# Salad
300 g romaine lettuce, torn
40 g parmesan, shaved
Lemon wedges, to serve`,
  steps: `# Croutons
Heat the oven to 190 C (375 F). Toss the bread cubes with the oil, garlic powder and salt, and bake for 10 to 12 minutes, turning once, until golden and crunchy.
# Chicken
Season the chicken with the oil, salt, pepper and paprika. Sear in a hot pan for 4 to 5 minutes per side until golden and 74 C (165 F) inside. Rest for 5 minutes, then slice.
# Assemble
Dry the lettuce very well so the dressing clings. Toss it with about two thirds of the dressing in a large bowl.
Add the croutons and half the parmesan and toss lightly. Top with the chicken, the rest of the parmesan and a drizzle of dressing, and serve with lemon wedges.`,
  notes: `About 35 minutes. Leave out the chicken for a side salad that serves 3 to 4. Add the croutons last so they stay crunchy. You may not need all the dressing.` },
{ id: "k-easy-mac-and-cheese", title: "Easy mac and cheese (quick version)", servings: 2, tags: ["quick","vegetarian","american","dinner","lunch"],
  ingredients: `200 g macaroni (elbows)
@k-cheese-sauce x1 Homemade cheese sauce
Salt, for the pasta water
Black pepper
Hot sauce (optional)`,
  steps: `Boil the macaroni in well-salted water until 1 minute short of the package time. Save about 120 mL of the pasta water, then drain.
While it boils, make the cheese sauce (open it from the ingredient list).
Put the drained pasta back in the pot over low heat, pour in the sauce and stir until every piece is coated. Loosen with pasta water if it is too thick.
Season with pepper and a dash of hot sauce.`,
  notes: `About 20 minutes. Serves 2 to 3. This is the fast version, and the baked one is the all-out one. Stir in cooked chicken or broccoli to make it a full meal.` },
{ id: "k-baked-mac-and-cheese", title: "All-out baked mac and cheese", servings: 4, tags: ["dinner","vegetarian","american"],
  ingredients: `# Pasta
350 g macaroni (elbows or cavatappi)
# Cheese sauce
50 g butter
40 g all-purpose flour
600 mL whole milk
1 tsp mustard
1/2 tsp garlic powder
1/4 tsp paprika
A pinch of nutmeg (optional)
250 g sharp cheddar, grated
150 g mozzarella, grated
50 g parmesan, grated
Salt, black pepper and a dash of hot sauce
# Crunchy topping
40 g breadcrumbs (panko if you can find it)
20 g butter, melted
20 g parmesan, grated
1/4 tsp paprika`,
  steps: `# Pasta
Heat the oven to 200 C (400 F). Boil the pasta in well-salted water for 3 minutes less than the package says, because it finishes cooking in the oven. Drain.
# Sauce
Melt the butter in a large pot over medium heat. Whisk in the flour and cook for 1 minute.
Pour in the milk a little at a time, whisking, then simmer for about 5 minutes until it coats a spoon.
Turn off the heat. Stir in the mustard, garlic powder, paprika and nutmeg, then add the cheeses a handful at a time until smooth.
Season generously. The sauce should taste slightly too strong, because the pasta will soak up flavor.
# Assemble and bake
Fold the pasta into the sauce and pour it into a 23 x 33 cm (9 x 13 inch) baking dish.
Mix the topping ingredients, scatter them over the pasta, and bake for 20 to 25 minutes until bubbling and golden. Rest for 10 minutes before serving.`,
  notes: `About 1 hour. Serves 4 generously, or 6 as a side. The sauce looks very loose before baking, which is right: the pasta absorbs it in the oven. Grating the cheese yourself helps it melt smoothly. For a spicier version, add chili flakes to the sauce.` },
{ id: "k-fried-chicken-seasoning", title: "Fried chicken seasoning blend", servings: 6, tags: ["american","budget"],
  ingredients: `1 tbsp paprika
2 tsp black pepper
2 tsp white pepper
2 tsp garlic powder
2 tsp onion powder
1 tsp ground ginger
1 tsp dried thyme
1 tsp dried oregano
1 tsp dried basil
1 tsp mustard powder
1 tsp MSG (optional)`,
  steps: `Mix everything in a small jar and shake well.`,
  notes: `About 5 minutes. Makes about 5 tbsp and keeps for months in a closed jar. It has no salt, so each recipe adds its own. It is also good rubbed on roast chicken or sprinkled on fries.` },
{ id: "k-crispy-fried-chicken", title: "Crispy spiced fried chicken", servings: 4, tags: ["dinner","high-protein","american"],
  ingredients: `# Buttermilk brine
1.2 kg chicken pieces, bone-in and skin-on (cut breasts into 3 or 4 pieces)
360 mL buttermilk (or plain yogurt thinned with milk)
2 tsp salt
1 tbsp hot sauce
# Coating
250 g all-purpose flour
30 g cornstarch
2 tsp salt
@k-fried-chicken-seasoning x1 Fried chicken seasoning blend
1 tsp baking powder
# Frying
1.5 L neutral oil`,
  steps: `# Brine
Stir the buttermilk, salt and hot sauce together, add the chicken, cover, and refrigerate for at least 4 hours or overnight.
# Coat
Whisk the flour, cornstarch, salt, seasoning blend and baking powder in a wide dish.
Spoon about 3 tbsp of the brine into the flour and rub it in with your fingers to make small clumps. These become the craggy bits.
Lift a piece from the brine and let the excess drip off. Press it firmly into the flour, then dip it back into the brine and press it into the flour again.
Rest the coated pieces on a rack for 15 to 20 minutes so the coating sticks.
# Fry
Pour the oil into a heavy pot, no more than half full, and heat to 175 C (350 F). Fry in 2 batches, keeping the oil between 150 and 165 C (300 and 330 F).
Fry the dark meat for 15 to 18 minutes and the breast pieces for 12 to 15 minutes, turning every few minutes, until deep golden. Breast should reach 74 C (165 F) inside and dark meat 82 C (180 F).
Drain on a wire rack, not paper towels, and sprinkle with a pinch of salt.`,
  notes: `About 1 hour 15 minutes, plus brining time. Pieces of similar size cook evenly. The baking powder makes the crust crunchier. To reheat leftovers, put them on a rack in a 200 C (400 F) oven for 15 minutes. Serve with the ranch, cheese sauce or hot sauce.` },
{ id: "k-chicken-tenders", title: "Buttermilk fried chicken tenders", servings: 4, tags: ["dinner","lunch","high-protein","american","snack"],
  ingredients: `# Marinade
600 g chicken breast (about 2), cut into strips about 2 cm thick
240 mL buttermilk (or plain yogurt thinned with milk)
1 tsp salt
1 tbsp hot sauce
# Coating
150 g all-purpose flour
20 g cornstarch
1 tsp salt
@k-fried-chicken-seasoning x0.5 Fried chicken seasoning blend
1/2 tsp baking powder
# Frying
1 L neutral oil
# To serve
@k-ranch x1 Homemade ranch`,
  steps: `# Marinate
Stir the buttermilk, salt and hot sauce together, add the chicken, and refrigerate for at least 30 minutes or up to overnight.
# Coat
Whisk the flour, cornstarch, salt, seasoning blend and baking powder in a wide dish. Rub 2 tbsp of the marinade into the flour to make clumps.
Lift each strip out and let it drip, press it into the flour, dip it back in the marinade, and press it into the flour again. Rest on a rack for 10 minutes.
# Fry
Heat about 5 cm of oil in a pot to 175 C (350 F). Fry 4 or 5 strips at a time for 4 to 5 minutes, turning once, until deep golden and 74 C (165 F) inside.
Drain on a wire rack and salt right away. Serve with the ranch.`,
  notes: `About 40 minutes, plus marinating. Makes about 10 tenders. They are also good with cheese sauce, or with buffalo sauce (hot sauce mixed with melted butter). Chicken thighs work too and stay juicier. For an air fryer, spray the coated strips with oil and cook at 200 C (400 F) for 10 to 12 minutes, flipping halfway. They will be less crisp than fried.` },
{ id: "k-bechamel", title: "Béchamel sauce (بشاميل)", servings: 6, tags: ["sauce","vegetarian","egyptian"],
  ingredients: `70 g butter
70 g all-purpose flour
1 L whole milk, warmed
1 tsp salt
1/2 tsp white pepper
1/4 tsp nutmeg`,
  steps: `Warm the milk in a pot or the microwave until hot but not boiling.
Melt the butter over medium-low heat, whisk in the flour, and cook for 2 minutes, stirring, until it smells slightly nutty but has not browned.
Pour in the warm milk in 4 additions, whisking until smooth after each.
Simmer for 5 to 8 minutes, stirring, until it coats the back of a spoon and tastes cooked, not floury.
Season with the salt, white pepper and nutmeg. If you are not using it right away, press plastic wrap onto the surface so no skin forms.`,
  notes: `About 20 minutes. Makes about 1 L. Warm milk prevents lumps, and if some form, whisk hard or blend briefly. For a thicker sauce, use 100 g flour and butter. It is the sauce for macaroni béchamel and the lasagna, and it works in the baked mac and cheese as well.` },
{ id: "k-macaroni-bechamel", title: "Macaroni béchamel (مكرونة بشاميل)", servings: 8, tags: ["dinner","lunch","egyptian","meal-prep"],
  ingredients: `# Meat sauce
500 g ground beef
1 large onion (about 200 g), finely chopped
2 cloves garlic, minced
1 tbsp oil
30 g tomato paste (2 tbsp)
200 g tomato sauce
120 mL water
1 tsp salt
1/2 tsp black pepper
1/2 tsp cumin
1/4 tsp cinnamon
# Pasta
500 g penne (or any tube pasta)
Salt, for the pasta water
# Béchamel and topping
@k-bechamel x1 Béchamel sauce
100 g roumy cheese or mozzarella, grated
Oil, for the dish`,
  steps: `# Meat sauce
Heat the oil in a large pan over medium-high heat. Brown the beef for 6 to 8 minutes, breaking it up, until the liquid has cooked off.
Add the onion and cook for 5 minutes, then the garlic for 1 minute, then the tomato paste for 1 minute.
Add the tomato sauce, water, salt, pepper, cumin and cinnamon. Simmer for 15 to 20 minutes until thick, not watery.
# Pasta
Boil the penne in salted water for 2 minutes less than the package says, because it finishes in the oven. Drain.
# Béchamel
Make the béchamel (open it from the ingredient list) and stir in half the cheese.
# Assemble and bake
Heat the oven to 200 C (400 F) and oil a 25 x 35 cm (10 x 14 inch) dish.
Spread half the pasta in the dish, spoon the meat sauce over it, then cover with the rest of the pasta.
Pour the béchamel over the top and level it to the corners. Scatter the rest of the cheese over it.
Bake for 30 to 35 minutes until golden, using the broiler for the last 3 minutes if you want a darker top. Rest for 15 minutes before cutting so it sets into neat squares.`,
  notes: `About 1 hour 30 minutes. Serves 6 to 8. A watery meat sauce makes the squares collapse, so simmer it until thick. It reheats well and keeps 3 days in the fridge.` },
{ id: "k-hawawshi", title: "Hawawshi (حواوشي)", servings: 4, tags: ["dinner","lunch","egyptian","high-protein"],
  ingredients: `# Filling
500 g ground beef (not too lean)
1 large onion (about 200 g), finely chopped
1 green bell pepper, finely chopped
1 small hot green chili, finely chopped (optional)
30 g parsley, finely chopped
30 g ghee or butter, melted
1 tsp salt
1/2 tsp black pepper
1 tsp cumin
1/2 tsp paprika
1/4 tsp cinnamon
# Bread
4 baladi breads or thick pita breads
2 tbsp oil or melted ghee, for brushing
# To serve
Tahini sauce
Pickles
Tomato and cucumber salad`,
  steps: `Mix all the filling ingredients with your hands until evenly combined.
Open each bread along one side to make a pocket, keeping the opposite edge closed. Spread about a quarter of the filling in a thin, even layer all the way to the edges, then press it flat.
Brush the outsides with oil or ghee.
Bake on a tray at 220 C (425 F) for 15 to 20 minutes, flipping halfway, until the bread is crisp and golden and the meat is cooked through, 71 C (160 F) inside.
Rest for 3 minutes, cut into pieces, and serve hot with tahini sauce, pickles and salad.`,
  notes: `About 45 minutes. Serves 4. Spread the filling thin so it cooks before the bread burns. Fattier beef stays juicier, and the ghee helps if yours is lean. On the stove, cook each bread over medium-low heat in a covered pan, 6 to 7 minutes per side. In an air fryer, 180 C (355 F) for 10 to 12 minutes. Uncooked stuffed breads freeze well.` },
{ id: "k-beef-lasagna", title: "Beef lasagna", servings: 8, tags: ["dinner","italian","meal-prep"],
  ingredients: `# Meat sauce
500 g ground beef
1 tbsp olive oil
1 onion, finely diced
1 carrot, finely diced
2 cloves garlic, minced
30 g tomato paste (2 tbsp)
400 g crushed tomatoes (1 can)
250 mL beef stock (or water with a bouillon cube)
1 tsp dried oregano
1 tsp salt
1/2 tsp black pepper
A pinch of sugar
Fresh basil, torn (optional)
# Assembly
250 g lasagna sheets (about 9)
@k-bechamel x1 Béchamel sauce
250 g mozzarella, grated
40 g parmesan, grated`,
  steps: `# Meat sauce
Heat the oil in a large pot over medium-high heat. Brown the beef for 8 minutes, breaking it up.
Add the onion and carrot for 6 minutes, then the garlic and tomato paste for 1 minute.
Add the tomatoes, stock, oregano, salt, pepper and sugar. Simmer uncovered for 30 minutes until thick, then stir in the basil.
# Béchamel
Make the béchamel (open it from the ingredient list).
# Assemble
Heat the oven to 190 C (375 F). If your sheets need boiling, cook them 1 minute short of the package time and lay them out on an oiled tray.
Spread a thin layer of meat sauce in a 23 x 33 cm (9 x 13 inch) dish. Then layer sheets, meat sauce, béchamel and mozzarella. Repeat to make 3 layers of sheets.
Finish with a last layer of sheets, the remaining béchamel, the remaining mozzarella and the parmesan.
# Bake
Cover with foil and bake for 25 minutes. Uncover and bake for 20 more minutes until golden and bubbling. Rest for 15 minutes before cutting.`,
  notes: `About 1 hour 45 minutes. Serves 8. Resting is what lets it cut into clean squares. You can assemble it a day ahead or freeze it before baking.` },
{ id: "k-egyptian-kofta", title: "Grilled Egyptian kofta fingers (كفتة)", servings: 4, tags: ["dinner","lunch","egyptian","middle-eastern","high-protein","meal-prep"],
  ingredients: `500 g ground beef (15 to 20% fat), or half beef and half lamb
1 medium onion (about 120 g), grated and squeezed dry
30 g parsley, finely chopped
2 cloves garlic, grated
1 tsp salt
1/2 tsp black pepper
1 tsp cumin
1 tsp ground coriander
1/2 tsp paprika
1/4 tsp cinnamon
1/4 tsp allspice
Oil, for the grill or pan
# To serve
Baladi bread or pita
Tahini sauce
Tomato and onion salad`,
  steps: `Mix everything with your hands for about 2 minutes until the meat turns sticky and holds together.
Chill for 30 minutes so it keeps its shape.
With wet hands, shape into 12 fingers about 10 cm long (about 60 g each), pressing them onto flat skewers if you have them.
Cook on a medium-high grill for 8 to 10 minutes, turning, or in a hot cast-iron pan for 3 to 4 minutes per side, or under the broiler for about 10 minutes, turning once. They are done at 71 C (160 F) inside.
Rest for 3 minutes and serve with bread, tahini and salad.`,
  notes: `About 30 minutes, plus 30 minutes chilling. Serves 4. Squeezing the onion dry stops the kofta falling apart. The fat matters, because lean beef turns dry. Shaped kofta freezes well, uncooked or cooked.` },
{ id: "k-chicken-shawarma", title: "Yogurt-marinated chicken shawarma (شاورما فراخ)", servings: 4, tags: ["dinner","lunch","egyptian","middle-eastern","high-protein"],
  ingredients: `# Chicken
800 g boneless chicken thighs (or breasts), sliced into thin strips
150 g plain yogurt
30 mL lemon juice (2 tbsp)
2 tbsp olive oil
4 cloves garlic, grated
1 1/2 tsp salt
1 tsp cumin
1 tsp ground coriander
1 tsp paprika
1 tsp turmeric
1/2 tsp black pepper
1/2 tsp cinnamon
1/2 tsp allspice
# Garlic sauce
@k-creamy-toum x1 Creamy garlic sauce (تومية)
# Wraps
4 large pita or flatbreads
2 pickled cucumbers, sliced
2 tomatoes, sliced
Fries (optional)`,
  steps: `# Marinate
Mix all the chicken ingredients, cover, and refrigerate for at least 4 hours, ideally overnight.
# Cook
Heat the oven to 230 C (450 F). Spread the chicken in a single layer on a lined tray and roast for 20 to 25 minutes, turning once, until browned at the edges and cooked through (74 C / 165 F for breast, a little more for thighs). Finish under the broiler for 3 to 5 minutes for charred edges.
Or cook it in batches in a very hot pan for 5 to 6 minutes per side, or in an air fryer at 200 C (400 F) for 12 to 15 minutes.
# Sauce and wraps
Make the garlic sauce (open it from the ingredient list).
Warm the breads, spread garlic sauce down the middle, and add the chicken, pickles, tomato and fries.
Roll tightly and press in a dry pan for 1 minute per side so it toasts and holds together.`,
  notes: `About 40 minutes, plus marinating. Serves 4. The yogurt and lemon tenderize the meat, so overnight gives the best texture. Thighs stay juicier than breasts.` },
{ id: "k-smash-burger", title: "Smash burger", servings: 2, tags: ["dinner","lunch","high-protein","american","quick"],
  ingredients: `# Burgers
340 g ground beef (about 20% fat), in 4 loose balls of 85 g
3/4 tsp salt
1/2 tsp black pepper
4 slices cheese
2 soft burger buns
10 g butter, for the buns
# Burger sauce
2 tbsp mayonnaise
1 tbsp ketchup
1 tsp mustard
1 tsp pickle juice
A pinch of paprika
# Toppings
Lettuce, shredded
Tomato slices
Pickles`,
  steps: `Stir the sauce ingredients together.
Butter the cut sides of the buns and toast them in a pan for 1 minute.
Heat a cast-iron pan or griddle over high heat until smoking. Put 2 balls in the pan and smash each one flat at once with a sturdy spatula, to about 12 cm across. Hold for 10 seconds.
Season with salt and pepper. Cook undisturbed for 2 minutes until the edges are dark and crispy.
Scrape under each patty, flip, put cheese on top, and cook for 30 to 45 seconds. Repeat with the other 2 balls.
Stack 2 patties on each bun with sauce, lettuce, tomato and pickles.`,
  notes: `About 25 minutes. Makes 2 double burgers. Use beef with about 20% fat, because lean meat will not crisp. Keep the balls cold and do not pack them tightly. For an onion version, press thin onion slices onto the patty before flipping.` },
{ id: "k-loaded-nachos", title: "Loaded nachos", servings: 4, tags: ["snack","dinner","mexican","american"],
  ingredients: `# Beef topping
300 g ground beef
1/2 onion, finely chopped
1 tsp cumin
1 tsp paprika
1/2 tsp garlic powder
1/2 tsp salt
1/2 tsp dried oregano
60 mL water
# Nachos
200 g tortilla chips
1 can black beans (400 g), drained and warmed
100 g mozzarella or cheddar, grated
@k-cheese-sauce x1 Homemade cheese sauce
# Toppings
1 tomato, diced
1/2 red onion, diced
2 tbsp pickled jalapeños
60 g sour cream
Salsa
Cilantro
Lime wedges`,
  steps: `Heat the oven to 200 C (400 F). Make the cheese sauce (open it from the ingredient list).
Brown the beef with the onion in a pan for 6 to 8 minutes. Add the spices and water and simmer for 3 minutes until moist but not wet.
Spread half the chips on a large tray. Top with half the beef, beans and grated cheese, then repeat with the rest.
Bake for 8 to 10 minutes until the cheese melts.
Drizzle with the cheese sauce and add the toppings. Serve right away.`,
  notes: `About 35 minutes. Serves 4 as a shared snack. No chips? Cut 6 tortillas into wedges, brush with oil, and bake at 200 C (400 F) for 8 to 10 minutes. Add the sauce and wet toppings at the end so the chips stay crisp.` },
{ id: "k-chicken-alfredo", title: "Chicken alfredo", servings: 3, tags: ["dinner","italian","high-protein"],
  ingredients: `# Chicken
400 g chicken breast (about 2), sliced into thin cutlets
1 tbsp olive oil
1/2 tsp salt
1/2 tsp black pepper
1/2 tsp garlic powder
# Pasta
300 g fettuccine
Salt, for the pasta water
# Sauce
30 g butter
3 cloves garlic, minced
240 mL heavy cream
60 g parmesan, finely grated, plus more to serve
120 mL pasta water
1/4 tsp nutmeg (optional)
Salt and black pepper
Parsley, chopped`,
  steps: `Season the chicken. Sear in the oil for 4 to 5 minutes per side until 74 C (165 F) inside. Rest, then slice. Keep the pan.
Boil the fettuccine in salted water until 1 minute short of the package time. Save 120 mL of the water and drain.
In the same pan over medium-low heat, melt the butter and cook the garlic for 30 seconds. Add the cream and simmer for 3 to 4 minutes until slightly thickened.
Lower the heat and stir in the parmesan a little at a time until melted. Do not let it boil.
Add the pasta and pasta water and toss for 1 minute until glossy. Season with salt, pepper and nutmeg.
Top with the chicken, more parmesan, pepper and parsley.`,
  notes: `About 35 minutes. Serves 3. Grate the parmesan yourself, because pre-grated cheese can turn gritty. Keep the heat low once the cheese goes in. Broccoli is a good addition.` },
{ id: "k-classic-toum", title: "Classic garlic toum (تومية)", servings: 8, tags: ["sauce","middle-eastern","vegetarian","meal-prep"],
  ingredients: `100 g peeled garlic (about 2 large heads), green germ removed
1 tsp salt
60 mL lemon juice (4 tbsp)
300 mL neutral oil, cold
30 mL ice-cold water (2 tbsp)`,
  steps: `Blend the garlic and salt in a food processor for 1 to 2 minutes, scraping down the sides, until it is a fine paste.
With the motor running, add the oil in a very thin stream, drop by drop for the first minute.
Every time you have added about 60 to 80 mL of oil, add a splash of the lemon juice and ice water.
Keep going until it is thick, white and fluffy. Rest it in the fridge overnight so the garlic bite mellows.`,
  notes: `About 20 minutes. Makes about 400 mL. It keeps up to 1 week, and it must stay refrigerated. The slow oil is what makes the emulsion hold. If it splits, beat 1 tbsp of ice water in a clean bowl and slowly whisk the split sauce into it. A blender works for a small batch, but a food processor is easier. It can turn slightly blue-green, which is harmless.` },
{ id: "k-foolproof-toum", title: "Foolproof garlic toum (تومية)", servings: 8, tags: ["sauce","middle-eastern","vegetarian","meal-prep"],
  ingredients: `# Starch gel
120 mL water
8 g cornstarch (1 tbsp)
# Toum
80 g peeled garlic, green germ removed
1 tsp salt
45 mL lemon juice (3 tbsp)
250 mL neutral oil`,
  steps: `# Gel
Whisk the cornstarch into the cold water in a small pot. Heat, stirring, for 1 to 2 minutes until it thickens into a gel. Cool completely in the fridge.
# Toum
Blend the garlic, salt and lemon juice in a food processor for 1 minute until it is a paste. Add the gel and blend to combine.
With the motor running, pour in the oil in a slow, steady stream until thick and white.`,
  notes: `About 25 minutes. Makes about 450 mL and keeps up to 1 week in the fridge. The starch holds the emulsion together, so it rarely splits and you can add the oil faster than in the classic version. It is slightly lighter in texture.` },
{ id: "k-creamy-toum", title: "Creamy garlic sauce (تومية)", servings: 4, tags: ["sauce","quick","egyptian","middle-eastern","vegetarian"],
  ingredients: `60 g mayonnaise
60 g plain yogurt
3 cloves garlic, grated
1 tbsp lemon juice
1/4 tsp salt`,
  steps: `Stir everything together and rest for 10 minutes.
Taste and adjust the garlic, lemon and salt.`,
  notes: `About 5 minutes, plus resting. Makes about 150 mL and keeps 3 days in the fridge. It is the shawarma-shop style, and it is good on wraps, grilled chicken and fries.` },
{ id: "k-beef-stroganoff", title: "Beef stroganoff", servings: 4, tags: ["dinner","high-protein"],
  ingredients: `500 g beef sirloin or ribeye, cut into thin strips against the grain
1 tsp salt
1/2 tsp black pepper
2 tbsp oil
30 g butter
250 g mushrooms, sliced
1 onion, thinly sliced
3 cloves garlic, minced
1 tbsp tomato paste
1 tsp paprika
20 g all-purpose flour
300 mL beef stock
1 tbsp mustard
2 tsp soy sauce
150 g sour cream (or thick yogurt)
Parsley, chopped
# To serve
250 g egg noodles (or rice)`,
  steps: `Season the beef with the salt and pepper. Sear it in the hot oil in 2 batches, 1 to 2 minutes per side, until browned but still pink inside. Remove it.
Add the butter and cook the mushrooms for 5 to 6 minutes until browned. Add the onion for 4 minutes, then the garlic, tomato paste and paprika for 1 minute.
Stir in the flour for 1 minute. Pour in the stock gradually, scraping up the browned bits, then add the mustard and soy sauce. Simmer for 8 to 10 minutes until thickened.
Lower the heat and stir in the sour cream without boiling. Return the beef and its juices for 1 to 2 minutes to warm through.
Serve over the noodles with parsley.`,
  notes: `About 40 minutes. Serves 4. Slice the beef thin and do not overcook it. Chuck needs a long simmer instead of a quick sear. Sour cream can curdle if it boils, so stir it in off the boil.` },
{ id: "k-lemon-chicken", title: "Lemon chicken", servings: 4, tags: ["dinner","high-protein","quick"],
  ingredients: `# Chicken
600 g chicken breast (about 2 large), sliced horizontally into 4 cutlets
3/4 tsp salt
1/2 tsp black pepper
1/2 tsp dried oregano
30 g all-purpose flour
2 tbsp olive oil
# Lemon sauce
30 g butter
4 cloves garlic, minced
250 mL chicken stock
60 mL lemon juice (about 2 lemons)
Zest of 1 lemon
1 tsp honey
1 tsp cornstarch mixed with 1 tbsp water
Parsley, chopped
# To serve
Cooked rice, pasta or roasted potatoes`,
  steps: `Season the cutlets with the salt, pepper and oregano and coat them lightly in the flour, shaking off the excess.
Heat the oil in a large skillet over medium-high heat. Cook the cutlets for 3 to 4 minutes per side until golden and 74 C (165 F) inside. Remove and cover loosely.
Lower the heat to medium and melt the butter in the same pan. Cook the garlic for 30 seconds.
Add the stock, lemon juice, zest and honey, scraping up the browned bits. Simmer for 4 to 5 minutes until reduced by about half.
Stir in the cornstarch mixture to thicken it lightly, then turn off the heat.
Return the chicken to the pan and spoon the sauce over it for 1 minute. Sprinkle with parsley and serve over rice.`,
  notes: `About 30 minutes. Serves 4. Zest the lemons before juicing them. Cooking the lemon juice for too long turns it bitter, so keep the simmer short.` },
{ id: "k-pizza-dough", title: "Pizza dough", servings: 4, tags: ["vegetarian","italian","budget","meal-prep"],
  ingredients: `500 g all-purpose flour (bread flour if you have it)
325 mL warm water
7 g instant yeast (about 2 1/4 tsp)
10 g salt (2 tsp)
15 g olive oil
5 g sugar (1 tsp)`,
  steps: `Stir the yeast and sugar into the warm water and rest for 5 minutes until foamy.
Mix the flour and salt in a large bowl. Add the yeast water and oil and mix into a shaggy dough.
Knead for 8 to 10 minutes until smooth and elastic.
Put it in an oiled bowl, cover, and rise for 1 to 1 1/2 hours until doubled. Or refrigerate it overnight, for up to 24 hours, for better flavor.
Divide into 2 balls and rest for 20 minutes before shaping.`,
  notes: `About 20 minutes of work, plus rising. Makes 2 pizza bases of about 30 cm. The fridge-risen dough tastes noticeably better. Wrapped balls freeze for up to 2 months, then thaw overnight in the fridge.` },
{ id: "k-pizza-sauce", title: "Pizza sauce", servings: 4, tags: ["sauce","quick","vegetarian","italian","budget"],
  ingredients: `400 g crushed tomatoes (1 can)
1 tbsp olive oil
1 clove garlic, grated
1/2 tsp dried oregano
1/2 tsp salt
A pinch of sugar`,
  steps: `Stir everything together and rest for 10 minutes. There is no cooking, because it cooks on the pizza.`,
  notes: `About 5 minutes. Makes about 400 mL, enough for 4 pizzas. It keeps 5 days in the fridge and freezes well. For a thicker sauce, stir in 1 tbsp of tomato paste.` },
{ id: "k-homemade-pizza", title: "Homemade pizza", servings: 4, tags: ["dinner","vegetarian","italian"],
  ingredients: `@k-pizza-dough x1 Pizza dough
@k-pizza-sauce x0.5 Pizza sauce
250 g mozzarella, grated or torn
2 tbsp olive oil
Fresh basil
Flour, for dusting
# Toppings (optional)
Cooked chicken, mushrooms, olives, onion, bell pepper`,
  steps: `Put a baking tray or pizza stone in the oven and heat it as hot as it goes, about 250 C (480 F), for 30 minutes.
Make the dough and sauce (open them from the ingredient list).
On a floured sheet of parchment, stretch each dough ball into a 30 cm round. Spread about 100 mL of sauce, leaving a 2 cm border. Add the cheese and any toppings, and brush the crust with oil.
Slide the pizza on its parchment onto the hot tray and bake for 8 to 10 minutes until the crust is deep golden and the cheese is spotted brown.
Top with basil and rest for 2 minutes before cutting.`,
  notes: `About 25 minutes of work, plus the dough. Serves 4. Do not overload the toppings, because they make the center soggy. Pre-cook watery vegetables like mushrooms.` },
{ id: "k-chicken-katsu-curry", title: "Chicken katsu curry", servings: 3, tags: ["dinner","asian","japanese","high-protein"],
  ingredients: `# Curry sauce
30 g butter
1 onion, diced
1 carrot, diced
2 cloves garlic, minced
1 tsp grated fresh ginger
30 g all-purpose flour
2 tbsp mild curry powder
500 mL chicken stock
1 tbsp soy sauce
1 tbsp ketchup
1 tbsp honey
Salt, to taste
# Katsu
450 g chicken breast, sliced horizontally into 4 cutlets and pounded to 1.5 cm
1/2 tsp salt
1/4 tsp black pepper
40 g all-purpose flour
2 eggs, beaten
100 g panko or breadcrumbs
400 mL neutral oil, for frying
# To serve
Cooked rice (short-grain if you can find it)`,
  steps: `# Sauce
Melt the butter and cook the onion and carrot for 8 minutes until soft and golden. Add the garlic and ginger for 1 minute.
Stir in the flour and curry powder for 2 minutes. Whisk in the stock gradually, then add the soy sauce, ketchup and honey.
Simmer for 15 minutes until thick. Blend it smooth if you like, then adjust the salt and sweetness.
# Katsu
Season the cutlets. Coat each one in the flour, then the egg, then the panko, pressing the crumbs on.
Heat 1 cm of oil to 170 C (340 F). Fry for 3 to 4 minutes per side until golden and 74 C (165 F) inside. Drain on a rack.
# Serve
Slice the katsu, set it over rice, and spoon the curry sauce alongside.`,
  notes: `About 50 minutes. Serves 3. Grating in half an apple gives the sauce a fruity sweetness. The cutlets need to be thin so the crumbs brown before the meat overcooks.` },
{ id: "k-teriyaki-chicken", title: "Honey teriyaki chicken thighs", servings: 3, tags: ["dinner","asian","japanese","high-protein","quick"],
  ingredients: `# Chicken
600 g boneless, skinless chicken thighs
1 tbsp oil
# Teriyaki sauce
60 mL soy sauce
60 mL water
2 tbsp honey
1 tbsp rice vinegar
2 cloves garlic, grated
1 tsp grated fresh ginger
2 tsp cornstarch mixed with 1 tbsp water
# To serve
Cooked rice
Steamed broccoli
Sesame seeds
Scallions, sliced`,
  steps: `Stir the soy sauce, water, honey, rice vinegar, garlic and ginger together.
Heat the oil in a large skillet over medium-high heat. Sear the thighs for 5 to 6 minutes per side until well browned.
Pour in the sauce and simmer for 3 to 4 minutes, turning the chicken, until it is cooked through and the sauce is syrupy.
Stir in the cornstarch mixture and cook for 1 minute until glossy and thick.
Slice the chicken and serve over rice with the broccoli, sesame seeds and scallions.`,
  notes: `About 30 minutes. Serves 3. Thighs stay juicier, but breast works if you cook it a little less. The sauce burns quickly once it thickens, so keep the heat at medium.` },
{ id: "k-korean-fried-chicken", title: "Korean fried chicken", servings: 3, tags: ["dinner","snack","asian","korean","high-protein"],
  ingredients: `# Chicken
800 g chicken wings (or boneless thighs cut into bite-size pieces)
1 tsp salt
1/2 tsp black pepper
1 tsp garlic powder
100 g cornstarch
1.2 L neutral oil, for frying
# Gochujang glaze
2 tbsp gochujang (30 g)
2 tbsp honey
1 tbsp soy sauce
1 tbsp rice vinegar
1 tbsp ketchup
3 cloves garlic, grated
1 tsp sesame oil
2 tbsp water
# To finish
Toasted sesame seeds
Scallions, sliced`,
  steps: `# Coat
Pat the chicken very dry. Toss with the salt, pepper and garlic powder, then coat in the cornstarch and shake off the excess. Rest on a rack for 10 minutes.
# Glaze
Simmer the glaze ingredients in a wide pan for 2 to 3 minutes until slightly thick. Keep it warm.
# First fry
Heat the oil to 170 C (340 F). Fry in 2 batches for 8 to 10 minutes (6 to 7 for boneless thighs) until cooked through and pale golden. Drain on a rack for at least 10 minutes.
# Second fry
Raise the oil to 190 C (375 F) and fry again for 2 to 3 minutes until deep golden and very crisp. Drain.
Toss the chicken quickly in the warm glaze and top with sesame seeds and scallions. Serve right away.`,
  notes: `About 1 hour. Serves 3 to 4. Frying twice is what keeps the crust crunchy under the glaze. For a soy-garlic version, simmer 3 tbsp soy sauce, 2 tbsp honey, 4 grated garlic cloves and 1 tbsp water instead of the gochujang glaze.` },
{ id: "k-protein-pancakes", title: "Protein pancakes", servings: 2, tags: ["breakfast","high-protein","quick","vegetarian","meal-prep"],
  ingredients: `80 g rolled oats
200 g cottage cheese (or plain Greek yogurt)
2 eggs
100 mL milk
1 tsp baking powder
1 tbsp honey
1/2 tsp cinnamon
A pinch of salt
30 g whey protein powder (optional)
Butter or oil, for the pan
# To serve
Banana, honey, yogurt or peanut butter`,
  steps: `Blend everything except the butter until smooth. If you use protein powder, add 30 mL more milk. Rest the batter for 5 minutes to thicken.
Heat a nonstick pan over medium-low heat with a little butter.
Pour in about 60 mL of batter per pancake. Cook for 2 to 3 minutes until bubbles form and the edges set, then flip and cook for 1 to 2 minutes.
Serve with banana, honey, yogurt or peanut butter.`,
  notes: `About 20 minutes. Makes about 8 small pancakes. Without the protein powder, each serving has roughly 20 to 25 g of protein. They freeze well, and you can reheat them in a toaster.` },
{ id: "k-cottage-cheese-pasta", title: "Cottage cheese pasta", servings: 3, tags: ["dinner","high-protein","italian","quick"],
  ingredients: `# Pasta
250 g penne or rigatoni
Salt, for the pasta water
# Sauce
250 g cottage cheese
30 g parmesan, finely grated
2 cloves garlic
1 tbsp lemon juice
1/2 tsp salt
1/2 tsp black pepper
60 mL pasta water, plus more to loosen
# Chicken and spinach (optional)
300 g chicken breast, cut into cubes
1 tbsp oil
1/2 tsp salt
1/2 tsp paprika
1/2 tsp garlic powder
100 g spinach`,
  steps: `Boil the pasta in salted water until al dente. Save about 150 mL of the water and drain.
Blend the cottage cheese, parmesan, garlic, lemon juice, salt, pepper and 60 mL of pasta water until completely smooth.
If using chicken, season the cubes and sear them in the oil for 6 to 8 minutes until golden and 74 C (165 F) inside.
Return the pasta to the pot over low heat, add the sauce, and toss for 1 to 2 minutes, loosening with more pasta water, until creamy and hot. Do not let it boil.
Stir in the spinach until it wilts, add the chicken, and finish with pepper and extra parmesan.`,
  notes: `About 25 minutes. Serves 3. Low heat keeps the sauce from splitting. Without the chicken it is a lighter pasta, and with it, it is a full high-protein meal.` },
{ id: "k-condensed-milk", title: "Homemade sweetened condensed milk", servings: 4, tags: ["quick","budget","vegetarian"],
  ingredients: `120 g whole milk powder (about 1 cup)
100 g sugar (1/2 cup)
120 mL hot water (1/2 cup)
45 g butter, melted (3 tbsp)`,
  steps: `Stir the sugar into the hot water until it dissolves.
Add the milk powder and melted butter and blend, or whisk hard, for 1 minute until completely smooth.
Pour into a clean jar. It looks thin at first and thickens as it cools, so chill for 2 hours.`,
  notes: `About 5 minutes, plus chilling. Makes about 300 mL (about one 400 g can). Keeps 1 week in the fridge. Use it 1 to 1 in place of a can of the store-bought kind in desserts and drinks. For a thicker result, use a little less water.` },
{ id: "k-ketchup", title: "Homemade ketchup", servings: 6, tags: ["sauce","american","vegetarian","budget","quick"],
  ingredients: `170 g tomato paste
120 mL water
60 mL white vinegar
45 g sugar (3 tbsp)
3/4 tsp salt
1/2 tsp onion powder
1/4 tsp garlic powder
A pinch of ground allspice or cloves (optional)`,
  steps: `Whisk everything together in a small pot.
Simmer over low heat for 10 to 15 minutes, stirring often, until glossy and thick enough to coat a spoon.
Cool, then taste and adjust with a little more vinegar, sugar or salt. Thin with a splash of water if it is too thick.
Pour into a clean jar and refrigerate.`,
  notes: `About 20 minutes. Makes about 300 mL. Keeps up to 3 weeks in the fridge. It thickens a little more as it cools. Apple cider vinegar works in place of white vinegar.` },
{ id: "k-chili-oil", title: "Homemade chili oil", servings: 8, tags: ["sauce","asian","chinese","vegetarian","meal-prep"],
  ingredients: `240 mL neutral oil
30 g coarse chili flakes (about 4 tbsp)
3 cloves garlic, thinly sliced
1 scallion, white part only, sliced
3 thin slices fresh ginger
1 tbsp sesame seeds
1 tsp salt
1/2 tsp sugar
1 tsp sesame oil`,
  steps: `Put the chili flakes, sesame seeds, salt and sugar in a heatproof bowl large enough for the oil to bubble up.
Warm the neutral oil with the garlic, scallion and ginger in a small pot over medium heat for 5 to 6 minutes, until the garlic is pale golden. Do not let it brown.
Lift out the aromatics with a slotted spoon and add them to the bowl.
Heat the oil until it shimmers, about 160 C (325 F). A pinch of flakes dropped in should sizzle gently, not smoke.
Pour the hot oil over the flakes, stirring as it bubbles. Cool for 10 minutes, then stir in the sesame oil.
Jar it and rest overnight so the flavors develop.`,
  notes: `About 20 minutes. Makes about 250 mL. Keeps up to 2 weeks in the fridge, and it must stay refrigerated because it contains garlic. The oil spatters, so use a deep bowl and stand back. It is good on noodles, eggs, dumplings and rice.` }
]
};
