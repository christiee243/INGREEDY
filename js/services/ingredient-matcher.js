// ============================================
// INGREEDY – Ingredient Matching Service
// Supports Spoonacular Live API with Mock Fallback
// ============================================
import { RECIPES } from '../data/recipes.js';
import { CONFIG }  from '../config.js';

export async function findRecipes(userIngredients, { filter = [], sort = 'match' } = {}) {
  // If API Key is present, use Live API
  if (CONFIG.SPOONACULAR_API_KEY) {
    try {
      return await fetchSpoonacularRecipes(userIngredients, filter, sort);
    } catch (e) {
      console.error("Live API failed, falling back to mock:", e);
      // Fallback below
    }
  }

  // FALLBACK: Mock Matching Logic
  return getMockRecipes(userIngredients, filter, sort);
}

async function fetchSpoonacularRecipes(userIngredients, filter, sort) {
  const ingredientsQuery = userIngredients.join(',+');
  const url = `https://api.spoonacular.com/recipes/findByIngredients?ingredients=${ingredientsQuery}&number=12&ranking=2&apiKey=${CONFIG.SPOONACULAR_API_KEY}`;
  
  const response = await fetch(url);
  if (!response.ok) throw new Error("Spoonacular API error: " + response.status);
  
  const apiRecipes = await response.json();

  // Map Spoonacular data to Ingreedy format
  let results = apiRecipes.map(recipe => {
    const total = recipe.usedIngredientCount + recipe.missedIngredientCount;
    const matchPct = total > 0 ? Math.round((recipe.usedIngredientCount / total) * 100) : 0;
    
    // Default mock data for fields Spoonacular doesn't provide in this endpoint
    return {
      id: recipe.id,
      title: recipe.title,
      image: recipe.image,
      ingredients: [...recipe.usedIngredients, ...recipe.missedIngredients].map(i => i.name),
      haveIngredients: recipe.usedIngredients.map(i => i.name),
      missingIngredients: recipe.missedIngredients.map(i => i.name),
      matchPct,
      time: 30 + Math.floor(Math.random() * 30), // random time for ui mock
      servings: 2,
      budget: ['$', '$$', '$$$'][Math.floor(Math.random() * 3)],
      ecoRating: 3 + Math.floor(Math.random() * 3), // random eco 3-5
      tags: [],
      isLive: true
    };
  });

  // Sort
  if (sort === 'match')    results.sort((a, b) => b.matchPct - a.matchPct);
  if (sort === 'time')     results.sort((a, b) => a.time - b.time);
  if (sort === 'eco')      results.sort((a, b) => b.ecoRating - a.ecoRating);

  return results;
}

function getMockRecipes(userIngredients, filter, sort) {
  const user = userIngredients.map(i => normalise(i));

  let results = RECIPES.map(recipe => {
    const required = recipe.ingredients.map(normalise);
    const have    = required.filter(r => user.some(u => partialMatch(u, r)));
    const missing = required.filter(r => !user.some(u => partialMatch(u, r)));
    const matchPct = Math.round((have.length / required.length) * 100);

    const subs = {};
    missing.forEach(m => {
      const originalKey = Object.keys(recipe.substitutions || {}).find(k => normalise(k) === m);
      if (originalKey) subs[m] = recipe.substitutions[originalKey];
    });

    return {
      ...recipe,
      matchPct,
      haveIngredients: have,
      missingIngredients: missing,
      availableSubs: subs,
      isLive: false
    };
  });

  if (filter.length > 0) {
    results = results.filter(r => filter.every(f => r.tags.includes(f)));
  }

  if (sort === 'match')    results.sort((a, b) => b.matchPct - a.matchPct);
  if (sort === 'time')     results.sort((a, b) => a.time - b.time);
  if (sort === 'eco')      results.sort((a, b) => b.ecoRating - a.ecoRating);

  return results;
}

function normalise(str) {
  return str.toLowerCase().trim()
    .replace(/\bfresh\b|\bdryed?\b|\bground\b|\bminced\b|\bsliced\b|\bchopped\b/g, '')
    .trim();
}

function partialMatch(userIng, recipeIng) {
  return recipeIng.includes(userIng) || userIng.includes(recipeIng);
}
