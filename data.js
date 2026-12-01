// Framework Kitchen: built-in frameworks. Add yours by copying a block.
// Each framework: id (no spaces), name, blurb, slots [{name, options[]}]
window.KITCHEN = { frameworks: [
{ id: "grain-bowl", name: "Grain bowl", blurb: "A base, a protein, something fresh and something saucy.",
  slots: [
    { name: "Base", options: ["Rice", "Quinoa", "Couscous", "Freekeh", "Farro"] },
    { name: "Protein", options: ["Grilled chicken", "Chickpeas", "Soft egg", "Seared tofu", "Ground beef"] },
    { name: "Vegetable", options: ["Cucumber", "Roasted carrots", "Cabbage slaw", "Tomatoes", "Spinach"] },
    { name: "Sauce", options: ["Tahini lemon", "Yogurt garlic", "Soy ginger", "Peanut", "Chili oil"] } ] },
{ id: "stir-fry", name: "Stir-fry", blurb: "High heat, quick cooking, one pan, one sauce.",
  slots: [
    { name: "Protein", options: ["Chicken thigh", "Beef strips", "Shrimp", "Tofu", "Eggs"] },
    { name: "Vegetables", options: ["Broccoli", "Bell pepper", "Green beans", "Mushrooms", "Cabbage"] },
    { name: "Aromatics", options: ["Garlic", "Ginger", "Scallion", "Chili", "Onion"] },
    { name: "Sauce", options: ["Soy and honey", "Oyster", "Black pepper", "Sweet chili", "Peanut"] },
    { name: "Serve with", options: ["Rice", "Noodles", "Rice vermicelli"] } ] },
{ id: "fried-rice", name: "Fried rice", blurb: "The best use for yesterday's cold rice.",
  slots: [
    { name: "Rice", options: ["Cold white rice", "Cold brown rice", "Cold jasmine rice"] },
    { name: "Protein", options: ["Egg", "Chicken", "Shrimp", "Sausage", "Tofu"] },
    { name: "Vegetables", options: ["Peas and carrots", "Corn", "Spinach", "Scallion", "Kimchi"] },
    { name: "Seasoning", options: ["Soy sauce", "Sesame oil", "Fish sauce", "White pepper", "Chili crisp"] } ] },
{ id: "pasta", name: "Pasta in a pan", blurb: "Cook the pasta, then finish it in the sauce with a splash of pasta water.",
  slots: [
    { name: "Pasta", options: ["Spaghetti", "Penne", "Fusilli", "Rigatoni", "Orzo"] },
    { name: "Sauce base", options: ["Crushed tomato", "Garlic and olive oil", "Cream", "Pesto", "Butter and lemon"] },
    { name: "Add-in", options: ["Chicken", "Mushrooms", "Spinach", "Tuna", "Roasted peppers"] },
    { name: "Finish", options: ["Parmesan", "Black pepper", "Chili flakes", "Fresh herbs", "Lemon zest"] } ] },
{ id: "sheet-pan", name: "Sheet-pan dinner", blurb: "Everything roasts together on one tray.",
  slots: [
    { name: "Protein", options: ["Chicken thighs", "Sausages", "Salmon", "Halloumi", "Chickpeas"] },
    { name: "Vegetables", options: ["Potatoes", "Zucchini", "Cauliflower", "Sweet potato", "Onion wedges"] },
    { name: "Seasoning", options: ["Paprika and garlic", "Cumin and coriander", "Lemon and oregano", "Za'atar", "Chili and honey"] },
    { name: "Topping", options: ["Yogurt sauce", "Fresh herbs", "Pickled onion", "Feta", "Squeeze of lemon"] } ] },
{ id: "soup", name: "Blender soup", blurb: "Soften vegetables in stock, blend until smooth, then season.",
  slots: [
    { name: "Main vegetable", options: ["Pumpkin", "Carrot", "Tomato", "Lentils", "Broccoli"] },
    { name: "Flavor base", options: ["Onion and garlic", "Leek", "Curry paste", "Cumin", "Ginger"] },
    { name: "Liquid", options: ["Chicken stock", "Vegetable stock", "Water and a bouillon cube", "Coconut milk"] },
    { name: "Topping", options: ["Croutons", "Yogurt swirl", "Toasted seeds", "Olive oil", "Chili oil"] } ] },
{ id: "tacos-wraps", name: "Tacos and wraps", blurb: "Warm tortilla, hot filling, cold crunch, bright sauce.",
  slots: [
    { name: "Wrapper", options: ["Corn tortilla", "Flour tortilla", "Pita", "Lettuce leaf", "Flatbread"] },
    { name: "Filling", options: ["Spiced chicken", "Ground beef", "Falafel", "Black beans", "Fried fish"] },
    { name: "Crunch", options: ["Shredded cabbage", "Pickled onion", "Cucumber", "Lettuce", "Radish"] },
    { name: "Sauce", options: ["Garlic yogurt", "Lime crema", "Salsa", "Tahini", "Hot sauce"] } ] },
{ id: "big-salad", name: "Big salad", blurb: "Enough substance to be dinner: greens, crunch, protein, dressing.",
  slots: [
    { name: "Greens", options: ["Romaine", "Arugula", "Spinach", "Mixed leaves", "Shredded cabbage"] },
    { name: "Protein", options: ["Boiled egg", "Grilled chicken", "Tuna", "Chickpeas", "Cheese cubes"] },
    { name: "Crunch", options: ["Toasted bread", "Nuts", "Seeds", "Cucumber", "Crispy onions"] },
    { name: "Dressing", options: ["Lemon and olive oil", "Honey mustard", "Yogurt herb", "Balsamic", "Tahini"] } ] }
] };
