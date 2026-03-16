// ============================================
// INGREEDY – Recipe Data (Mock Database)
// 25 recipes covering Indian, Italian, Asian, Western
// ============================================

// Reliable placeholder for failed images (dark warm gradient as data URI)
export const FALLBACK_IMG = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='338'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%232A1D18'/%3E%3Cstop offset='1' stop-color='%23594338'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='600' height='338' fill='url(%23g)'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dominant-baseline='middle' font-size='64' fill='%23C45423' opacity='.6'%3E%F0%9F%8D%BD%3C/text%3E%3C/svg%3E";

// Helper for constructing safe Unsplash URLs
const u = (id) => `https://images.unsplash.com/photo-${id}?w=600&h=338&fit=crop&auto=format&q=75`;

export const RECIPES = [
  {
    id: 1,
    title: "Classic Masala Omelette",
    image: u("1482049016688-2d3e1b311543"),
    ingredients: ["eggs", "onion", "tomato", "green chilli", "coriander", "salt", "oil"],
    missing: [],
    steps: [
      "Beat 2 eggs with a pinch of salt.",
      "Chop onion, tomato, green chilli and coriander finely.",
      "Heat oil in a pan on medium heat.",
      "Pour beaten eggs and spread evenly.",
      "Add chopped vegetables on one half.",
      "Fold and cook for 1 more minute. Serve hot."
    ],
    time: 8, servings: 1, cuisine: "Indian",
    tags: ["Quick", "Budget", "Vegetarian"],
    budget: "₹20", ecoRating: 4, difficulty: "Easy",
    substitutions: { "green chilli": "black pepper", "coriander": "parsley" }
  },
  {
    id: 2,
    title: "Tomato & Cheese Pasta",
    image: u("1551183053-bf91798d702f"),
    ingredients: ["pasta", "tomato", "garlic", "olive oil", "cheese", "salt", "pepper", "basil"],
    missing: [],
    steps: [
      "Boil pasta in salted water until al dente, drain and set aside.",
      "Heat olive oil, sauté minced garlic for 30 seconds.",
      "Add chopped tomatoes and cook for 8 minutes.",
      "Season with salt, pepper, and torn basil leaves.",
      "Toss in cooked pasta and mix well.",
      "Serve topped with grated cheese."
    ],
    time: 20, servings: 2, cuisine: "Italian",
    tags: ["Budget", "Vegetarian"],
    budget: "₹60", ecoRating: 4.5, difficulty: "Easy",
    substitutions: { "olive oil": "butter", "basil": "coriander", "cheese": "paneer" }
  },
  {
    id: 3,
    title: "Egg Fried Rice",
    image: u("1603133872878-684f208fb84b"),
    ingredients: ["rice", "eggs", "soy sauce", "garlic", "onion", "carrot", "oil", "pepper"],
    missing: [],
    steps: [
      "Cook rice and let it cool (day-old rice works best).",
      "Scramble eggs in hot oil, remove and set aside.",
      "Sauté garlic, onion and carrot in the same pan.",
      "Add rice and stir-fry on high heat for 2-3 minutes.",
      "Add scrambled eggs and soy sauce, toss everything together.",
      "Season with pepper and serve immediately."
    ],
    time: 15, servings: 2, cuisine: "Asian",
    tags: ["Quick", "Budget"],
    budget: "₹40", ecoRating: 5, difficulty: "Easy",
    substitutions: { "soy sauce": "salt + amchur", "carrot": "peas" }
  },
  {
    id: 4,
    title: "Dal Tadka",
    image: u("1546833999-b9f581a1996d"),
    ingredients: ["lentils", "onion", "tomato", "garlic", "cumin", "turmeric", "oil", "salt"],
    missing: [],
    steps: [
      "Pressure cook lentils with turmeric and salt for 3 whistles.",
      "Heat oil in a pan, add cumin seeds and let them splutter.",
      "Add chopped garlic and onion, sauté until golden.",
      "Add tomato and cook until mushy.",
      "Pour in cooked lentils and simmer for 5 minutes.",
      "Serve hot with rice or roti."
    ],
    time: 25, servings: 3, cuisine: "Indian",
    tags: ["Budget", "Vegetarian", "Regional"],
    budget: "₹30", ecoRating: 5, difficulty: "Easy",
    substitutions: { "lentils": "moong dal or chana dal", "cumin": "mustard seeds" }
  },
  {
    id: 5,
    title: "Avocado Toast",
    image: u("1541519227354-08fa5d50c820"),
    ingredients: ["bread", "avocado", "lemon", "salt", "pepper", "red chilli flakes"],
    missing: [],
    steps: [
      "Toast the bread until golden and crisp.",
      "Mash avocado with lemon juice, salt and pepper.",
      "Spread generously on toast.",
      "Top with red chilli flakes and serve."
    ],
    time: 5, servings: 1, cuisine: "Western",
    tags: ["Quick", "Vegetarian"],
    budget: "₹80", ecoRating: 4, difficulty: "Easy",
    substitutions: { "avocado": "mashed banana + salt", "lemon": "lime" }
  },
  {
    id: 6,
    title: "Poha",
    image: u("1567360425618-1594206637d2"),
    ingredients: ["poha", "onion", "mustard seeds", "turmeric", "curry leaves", "green chilli", "peanuts", "oil"],
    missing: [],
    steps: [
      "Rinse poha in water until soft but not mushy. Set aside.",
      "Heat oil, add mustard seeds, peanuts and curry leaves.",
      "Sauté onion and green chilli until soft.",
      "Add turmeric and mix in poha.",
      "Cook on low heat for 2-3 minutes, stirring gently.",
      "Serve with a squeeze of lemon and fresh coriander."
    ],
    time: 12, servings: 2, cuisine: "Indian",
    tags: ["Quick", "Budget", "Vegetarian", "Regional"],
    budget: "₹25", ecoRating: 5, difficulty: "Easy",
    substitutions: { "peanuts": "cashews", "curry leaves": "coriander" }
  },
  {
    id: 7,
    title: "Garlic Butter Noodles",
    image: u("1569050467-77da71807dde"),
    ingredients: ["noodles", "butter", "garlic", "soy sauce", "chilli sauce", "spring onion"],
    missing: [],
    steps: [
      "Cook noodles as per package instructions and drain.",
      "Melt butter in pan, add minced garlic and sauté until fragrant.",
      "Add soy sauce and chilli sauce, stir to combine.",
      "Toss in noodles and mix well to coat.",
      "Garnish with chopped spring onion and serve hot."
    ],
    time: 12, servings: 1, cuisine: "Asian",
    tags: ["Quick", "Budget"],
    budget: "₹35", ecoRating: 3, difficulty: "Easy",
    substitutions: { "butter": "oil", "soy sauce": "salt + vinegar" }
  },
  {
    id: 8,
    title: "Banana Pancakes",
    image: u("1528207776546-365bb710ee93"),
    ingredients: ["banana", "eggs", "flour", "milk", "baking powder", "sugar", "butter"],
    missing: [],
    steps: [
      "Mash bananas in a bowl.",
      "Add eggs, milk, and melted butter, mix well.",
      "Fold in flour, baking powder and a pinch of sugar.",
      "Cook on a greased pan on medium heat until bubbles form.",
      "Flip and cook 1 more minute. Serve with honey."
    ],
    time: 15, servings: 2, cuisine: "Western",
    tags: ["Vegetarian", "Budget"],
    budget: "₹30", ecoRating: 4, difficulty: "Easy",
    substitutions: { "milk": "water", "butter": "oil" }
  },
  {
    id: 9,
    title: "Chana Chaat",
    image: u("1565557623262-b51c2513a641"),
    ingredients: ["chickpeas", "onion", "tomato", "cucumber", "lemon", "chaat masala", "coriander"],
    missing: [],
    steps: [
      "Rinse canned chickpeas (or boil soaked ones until tender).",
      "Chop onion, tomato, and cucumber finely.",
      "Mix all vegetables with chickpeas.",
      "Squeeze lemon juice and add chaat masala.",
      "Toss well, garnish with coriander and serve."
    ],
    time: 10, servings: 2, cuisine: "Indian",
    tags: ["Quick", "Budget", "Vegetarian", "Regional"],
    budget: "₹20", ecoRating: 5, difficulty: "Easy",
    substitutions: { "chaat masala": "salt + cumin + pepper", "cucumber": "raw mango" }
  },
  {
    id: 10,
    title: "Grilled Cheese Sandwich",
    image: u("1528736235302-52922df5c122"),
    ingredients: ["bread", "cheese", "butter", "garlic"],
    missing: [],
    steps: [
      "Butter the outside of bread slices.",
      "Rub a cut garlic clove on the buttered side.",
      "Fill with sliced cheese.",
      "Grill on low heat until golden and melty on both sides.",
      "Serve hot with tomato ketchup."
    ],
    time: 8, servings: 1, cuisine: "Western",
    tags: ["Quick", "Budget", "Vegetarian"],
    budget: "₹30", ecoRating: 3, difficulty: "Easy",
    substitutions: { "cheese": "paneer", "butter": "oil" }
  },
  {
    id: 11,
    title: "Jeera Rice",
    image: u("1596797038530-2c107229654b"),
    ingredients: ["rice", "cumin", "ghee", "salt", "bay leaf"],
    missing: [],
    steps: [
      "Wash rice and soak for 20 minutes.",
      "Heat ghee in pan, add cumin seeds and bay leaf.",
      "Add rice and sauté for 1 minute.",
      "Add 2 cups water and salt, bring to boil.",
      "Cover and cook on low heat for 15 minutes.",
      "Fluff with a fork and serve."
    ],
    time: 25, servings: 3, cuisine: "Indian",
    tags: ["Budget", "Vegetarian", "Regional"],
    budget: "₹15", ecoRating: 5, difficulty: "Easy",
    substitutions: { "ghee": "butter or oil", "bay leaf": "cardamom" }
  },
  {
    id: 12,
    title: "Stir-Fry Veggies",
    image: u("1512058564366-18510be2db19"),
    ingredients: ["broccoli", "capsicum", "carrot", "garlic", "soy sauce", "oil", "pepper"],
    missing: [],
    steps: [
      "Chop all vegetables into bite-sized pieces.",
      "Heat oil on high flame until very hot.",
      "Add garlic and stir for 20 seconds.",
      "Add vegetables and stir-fry on high heat for 4-5 minutes.",
      "Season with soy sauce and pepper.",
      "Serve over rice or noodles."
    ],
    time: 10, servings: 2, cuisine: "Asian",
    tags: ["Quick", "Budget", "Vegetarian"],
    budget: "₹45", ecoRating: 5, difficulty: "Easy",
    substitutions: { "broccoli": "green beans", "soy sauce": "salt + vinegar" }
  },
  {
    id: 13,
    title: "French Toast",
    image: u("1484723091739-30a097e8f929"),
    ingredients: ["bread", "eggs", "milk", "sugar", "cinnamon", "butter"],
    missing: [],
    steps: [
      "Whisk eggs, milk, sugar and cinnamon together.",
      "Dip bread slices in the egg mixture.",
      "Cook on a buttered pan on medium heat until golden.",
      "Flip and cook the other side.",
      "Serve with powder sugar or maple syrup."
    ],
    time: 10, servings: 2, cuisine: "Western",
    tags: ["Quick", "Budget", "Vegetarian"],
    budget: "₹25", ecoRating: 4, difficulty: "Easy",
    substitutions: { "milk": "water", "cinnamon": "cardamom powder" }
  },
  {
    id: 14,
    title: "Aloo Sabzi",
    image: u("1574071318508-1cdbab80d002"),
    ingredients: ["potato", "onion", "tomato", "turmeric", "coriander powder", "cumin", "oil", "salt"],
    missing: [],
    steps: [
      "Peel and dice potatoes into small cubes.",
      "Heat oil, add cumin seeds and let them splutter.",
      "Sauté onion until golden, then add tomato.",
      "Add turmeric and coriander powder, mix well.",
      "Add potatoes and a splash of water, cover and cook for 12-15 minutes.",
      "Check for tenderness and serve with roti."
    ],
    time: 20, servings: 3, cuisine: "Indian",
    tags: ["Budget", "Vegetarian", "Regional"],
    budget: "₹20", ecoRating: 5, difficulty: "Easy",
    substitutions: { "potato": "sweet potato", "tomato": "yogurt" }
  },
  {
    id: 15,
    title: "Instant Ramen Upgrade",
    image: u("1569718212165-3a8278d5f624"),
    ingredients: ["instant noodles", "eggs", "spring onion", "soy sauce", "sesame oil", "chilli"],
    missing: [],
    steps: [
      "Cook noodles as directed, adding only half the seasoning packet.",
      "Soft boil an egg (6-7 min), peel and halve.",
      "Add sesame oil, soy sauce, and chilli to the broth.",
      "Place noodles in bowl, top with egg and spring onion.",
      "Serve immediately."
    ],
    time: 8, servings: 1, cuisine: "Asian",
    tags: ["Quick", "Budget"],
    budget: "₹20", ecoRating: 2, difficulty: "Easy",
    substitutions: { "sesame oil": "any cooking oil", "spring onion": "onion" }
  },
  {
    id: 16,
    title: "Margherita Flatbread Pizza",
    image: u("1565299624946-b28f40a0ae38"),
    ingredients: ["flatbread", "tomato", "cheese", "basil", "olive oil", "garlic", "salt"],
    missing: [],
    steps: [
      "Spread crushed tomato on flatbread.",
      "Sprinkle minced garlic and olive oil.",
      "Top with sliced cheese.",
      "Bake in oven/air fryer at 200°C for 8-10 minutes.",
      "Top with fresh basil and serve."
    ],
    time: 12, servings: 1, cuisine: "Italian",
    tags: ["Quick", "Vegetarian"],
    budget: "₹70", ecoRating: 3.5, difficulty: "Easy",
    substitutions: { "flatbread": "chapati", "basil": "coriander", "olive oil": "butter" }
  },
  {
    id: 17,
    title: "Cucumber Raita",
    image: u("1547592166-23ac45744acd"),
    ingredients: ["yogurt", "cucumber", "cumin", "salt", "coriander", "mint"],
    missing: [],
    steps: [
      "Grate or finely chop cucumber.",
      "Squeeze out excess water from cucumber.",
      "Mix with yogurt, salt, and roasted cumin.",
      "Garnish with chopped coriander and mint.",
      "Chill and serve alongside any curry or biryani."
    ],
    time: 5, servings: 4, cuisine: "Indian",
    tags: ["Quick", "Budget", "Vegetarian", "Regional"],
    budget: "₹15", ecoRating: 5, difficulty: "Easy",
    substitutions: { "yogurt": "thick coconut milk", "mint": "coriander" }
  },
  {
    id: 18,
    title: "Peanut Butter Banana Smoothie",
    image: u("1553530666-ba11a7da3888"),
    ingredients: ["banana", "peanut butter", "milk", "honey", "ice"],
    missing: [],
    steps: [
      "Peel and slice banana.",
      "Add all ingredients to a blender.",
      "Blend until smooth and creamy.",
      "Pour into a glass and serve immediately."
    ],
    time: 3, servings: 1, cuisine: "Western",
    tags: ["Quick", "Budget", "Vegetarian"],
    budget: "₹25", ecoRating: 4, difficulty: "Easy",
    substitutions: { "peanut butter": "almond butter or coconut oil", "honey": "sugar" }
  },
  {
    id: 19,
    title: "Upma",
    image: u("1551892374-f96bde9dcaf1"),
    ingredients: ["semolina", "onion", "mustard seeds", "curry leaves", "ginger", "oil", "water", "salt"],
    missing: [],
    steps: [
      "Dry roast semolina until lightly golden. Set aside.",
      "Heat oil, add mustard seeds, curry leaves, ginger.",
      "Sauté onion until translucent.",
      "Add 2 cups boiling water and salt.",
      "Slowly add semolina stirring continuously.",
      "Cover and cook on low for 3 minutes. Serve with chutney."
    ],
    time: 15, servings: 2, cuisine: "Indian",
    tags: ["Budget", "Vegetarian", "Regional"],
    budget: "₹20", ecoRating: 5, difficulty: "Easy",
    substitutions: { "semolina": "oats", "curry leaves": "coriander" }
  },
  {
    id: 20,
    title: "Masala Chai",
    image: u("1556679343-c7306c1976bc"),
    ingredients: ["tea leaves", "milk", "water", "ginger", "cardamom", "sugar"],
    missing: [],
    steps: [
      "Boil water with grated ginger and cardamom for 2 minutes.",
      "Add tea leaves and boil for 1 more minute.",
      "Add milk and sugar, let it come to a boil.",
      "Simmer for 2 minutes.",
      "Strain into cups and serve hot."
    ],
    time: 8, servings: 2, cuisine: "Indian",
    tags: ["Quick", "Budget", "Vegetarian", "Regional"],
    budget: "₹10", ecoRating: 5, difficulty: "Easy",
    substitutions: { "cardamom": "cinnamon", "ginger": "ginger powder" }
  },
  {
    id: 21,
    title: "Veggie Quesadilla",
    image: u("1565299585323-38d6b0865b47"),
    ingredients: ["tortilla", "cheese", "capsicum", "onion", "black beans", "cumin", "oil"],
    missing: [],
    steps: [
      "Sauté sliced capsicum and onion with cumin.",
      "Add black beans and mix well.",
      "Place filling on one half of tortilla, add cheese.",
      "Fold and cook on a dry pan until golden on both sides.",
      "Slice into wedges and serve with sour cream."
    ],
    time: 12, servings: 2, cuisine: "Western",
    tags: ["Quick", "Budget", "Vegetarian"],
    budget: "₹60", ecoRating: 4, difficulty: "Easy",
    substitutions: { "tortilla": "chapati", "black beans": "rajma", "cheese": "paneer" }
  },
  {
    id: 22,
    title: "Tomato Rice",
    image: u("1586201375761-83865001e31c"),
    ingredients: ["rice", "tomato", "onion", "garlic", "oil", "mustard seeds", "turmeric", "chilli", "salt"],
    missing: [],
    steps: [
      "Cook rice and cool it completely.",
      "Heat oil, add mustard seeds, garlic and onion.",
      "Add chopped tomatoes, chilli and turmeric, cook until mushy.",
      "Add cooked rice and stir-fry on medium heat.",
      "Season and garnish with coriander."
    ],
    time: 20, servings: 2, cuisine: "Indian",
    tags: ["Budget", "Vegetarian", "Regional"],
    budget: "₹18", ecoRating: 5, difficulty: "Easy",
    substitutions: { "mustard seeds": "cumin", "garlic": "ginger" }
  },
  {
    id: 23,
    title: "Honey Garlic Chicken",
    image: u("1598103442097-8b74394b95c7"),
    ingredients: ["chicken", "honey", "garlic", "soy sauce", "butter", "pepper", "salt"],
    missing: [],
    steps: [
      "Cut chicken into strips, season with salt and pepper.",
      "Cook in butter until golden on both sides, remove.",
      "In the same pan, sauté garlic for 30 seconds.",
      "Add honey and soy sauce, stir to make sauce.",
      "Return chicken to pan and coat in sauce.",
      "Serve over rice or with bread."
    ],
    time: 20, servings: 2, cuisine: "Western",
    tags: ["Quick"],
    budget: "₹120", ecoRating: 3, difficulty: "Medium",
    substitutions: { "honey": "sugar + water", "soy sauce": "worcestershire sauce" }
  },
  {
    id: 24,
    title: "Spinach Dal",
    image: u("1585937421612-70a008356c36"),
    ingredients: ["lentils", "spinach", "onion", "tomato", "garlic", "cumin", "turmeric", "oil"],
    missing: [],
    steps: [
      "Pressure cook lentils with turmeric until soft.",
      "Blanch spinach and blend to paste.",
      "Heat oil, add cumin, garlic, onion and tomato.",
      "Mix in lentils and spinach paste.",
      "Simmer for 5 minutes, season and serve."
    ],
    time: 30, servings: 4, cuisine: "Indian",
    tags: ["Budget", "Vegetarian", "Regional"],
    budget: "₹25", ecoRating: 5, difficulty: "Easy",
    substitutions: { "spinach": "fenugreek leaves", "lentils": "moong dal" }
  },
  {
    id: 25,
    title: "Caprese Salad",
    image: u("1572441713132-c542d4bf04c8"),
    ingredients: ["tomato", "mozzarella", "basil", "olive oil", "salt", "black pepper"],
    missing: [],
    steps: [
      "Slice tomatoes and mozzarella into rounds.",
      "Arrange alternating on a plate.",
      "Tuck fresh basil leaves between slices.",
      "Drizzle with olive oil.",
      "Season with salt and black pepper. Serve immediately."
    ],
    time: 5, servings: 2, cuisine: "Italian",
    tags: ["Quick", "Vegetarian"],
    budget: "₹90", ecoRating: 4.5, difficulty: "Easy",
    substitutions: { "mozzarella": "paneer", "basil": "coriander", "olive oil": "any oil" }
  }
];

// Helper: all unique ingredients in database
export const ALL_INGREDIENTS = [...new Set(RECIPES.flatMap(r => r.ingredients))].sort();
export const ALL_TAGS = ["Quick", "Budget", "Vegetarian", "Regional"];
export const FEATURED_IDS = [1, 3, 6, 10, 14, 20];
