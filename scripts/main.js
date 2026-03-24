import { recipes } from './data.js';

// Icons
const ICONS = {
  search: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
  clock: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  users: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  arrowRight: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  x: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
  plus: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>`,
  zap: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14.71 14 3l-3.5 9h8.5l-10 11.71 3.5-9H4Z"/></svg>`
};

// State
let selectedCategory = 'All';
let searchQuery = '';
let selectedRecipe = null;

// DOM Elements
const recipeGrid = document.getElementById('recipe-grid');
const categoryContainer = document.getElementById('category-container');
const searchInput = document.getElementById('search-input');
const heroSection = document.getElementById('hero-section');
const emptyState = document.getElementById('empty-state');
const modalOverlay = document.getElementById('modal-overlay');
const modalContent = document.getElementById('modal-content');
const marqueeInner = document.querySelector('.animate-marquee');

// Initialize Marquee
function initMarquee() {
  const content = `<span class="font-display text-sm uppercase tracking-widest px-8 flex items-center gap-2">
    ${ICONS.zap} Cooking is an Art, Eating is a Passion
  </span>`;
  marqueeInner.innerHTML = content.repeat(20);
}

// Render Categories
function renderCategories() {
  const categories = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Vegetarian'];
  categoryContainer.innerHTML = categories.map(cat => `
    <button class="p-6 font-display text-xl uppercase tracking-widest transition-all brutal-border-r last:border-r-0 ${selectedCategory === cat ? 'bg-brutal-black text-brutal-white' : 'hover:bg-brutal-orange hover:text-brutal-white'}" data-category="${cat}">
      ${cat}
    </button>
  `).join('');

  categoryContainer.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedCategory = btn.dataset.category;
      renderCategories();
      renderRecipes();
      updateHeroVisibility();
    });
  });
}

// Render Recipes
function renderRecipes() {
  const filtered = recipes.filter(recipe => {
    const matchesCategory = selectedCategory === 'All' || recipe.category === selectedCategory;
    const matchesSearch = recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        recipe.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    recipeGrid.innerHTML = '';
    emptyState.style.display = 'block';
  } else {
    emptyState.style.display = 'none';
    recipeGrid.innerHTML = filtered.map((recipe, idx) => `
      <div class="recipe-card group brutal-border-r brutal-border-b relative overflow-hidden cursor-pointer" data-id="${recipe.id}">
        <div class="aspect-[4/3] overflow-hidden bg-brutal-black" style="aspect-ratio: 4/3;">
          <img
            src="${recipe.image}"
            alt="${recipe.title}"
            class="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
            style="transition: all 0.5s ease;"
            referrerpolicy="no-referrer"
          />
        </div>
        
        <div class="p-8 bg-brutal-white hover:bg-brutal-black hover:text-brutal-white transition-colors duration-300">
          <div class="flex justify-between items-start mb-4">
            <span class="font-mono text-[10px] uppercase tracking-widest opacity-60">
              ${recipe.category} / ${recipe.difficulty}
            </span>
            <span class="font-mono text-[10px] uppercase tracking-widest">
              ${recipe.prepTime}
            </span>
          </div>
          <h3 class="font-display text-4xl uppercase leading-none mb-4 transition-colors">
            ${recipe.title}
          </h3>
          <div class="flex items-center gap-2 font-mono text-xs uppercase tracking-tighter">
            View Instructions ${ICONS.arrowRight}
          </div>
        </div>

        <div class="absolute top-4 left-4 font-display text-6xl opacity-10 number-overlay transition-opacity pointer-events-none">
          ${String(idx + 1).padStart(2, '0')}
        </div>
      </div>
    `).join('');

    recipeGrid.querySelectorAll('.recipe-card').forEach(card => {
      card.addEventListener('click', () => {
        const id = card.dataset.id;
        openModal(id);
      });
    });
  }
}

// Hero Visibility
function updateHeroVisibility() {
  if (!searchQuery && selectedCategory === 'All') {
    heroSection.style.display = 'block';
  } else {
    heroSection.style.display = 'none';
  }
}

// Modal Logic
function openModal(id) {
  selectedRecipe = recipes.find(r => r.id === id);
  if (!selectedRecipe) return;

  const contentHTML = `
    <button id="close-modal" class="sticky top-0 right-0 z-50 w-full bg-brutal-black text-brutal-white p-6 flex items-center justify-between font-display text-2xl uppercase tracking-widest hover:bg-brutal-orange transition-colors">
      Close ${ICONS.x}
    </button>

    <div class="p-8 md:p-12">
      <div class="mb-12">
        <span class="font-mono text-xs uppercase tracking-[0.3em] text-brutal-orange font-bold mb-4 block">
          // ${selectedRecipe.category}
        </span>
        <h2 class="font-display text-7xl md:text-8xl leading-[0.85] uppercase mb-8 tracking-tighter">
          ${selectedRecipe.title}
        </h2>
        <div class="grid brutal-border mb-12" style="grid-template-columns: repeat(3, 1fr);">
          <div class="p-4 brutal-border-r text-center">
            <span class="block font-mono text-[10px] uppercase opacity-50 mb-1">Time</span>
            <span class="font-display text-xl">${selectedRecipe.prepTime}</span>
          </div>
          <div class="p-4 brutal-border-r text-center">
            <span class="block font-mono text-[10px] uppercase opacity-50 mb-1">Serves</span>
            <span class="font-display text-xl">${selectedRecipe.servings}</span>
          </div>
          <div class="p-4 text-center">
            <span class="block font-mono text-[10px] uppercase opacity-50 mb-1">Level</span>
            <span class="font-display text-xl">${selectedRecipe.difficulty}</span>
          </div>
        </div>
        <p class="text-xl leading-tight mb-12 italic">
          "${selectedRecipe.description}"
        </p>
      </div>

      <div class="grid gap-12">
        <section>
          <h3 class="font-display text-4xl uppercase mb-6 brutal-border-b pb-2">Ingredients</h3>
          <ul class="space-y-4" style="list-style: none;">
            ${selectedRecipe.ingredients.map(ing => `
              <li class="flex items-center gap-4 font-mono text-sm uppercase mb-4">
                <span class="text-brutal-orange">${ICONS.plus}</span>
                ${ing}
              </li>
            `).join('')}
          </ul>
        </section>

        <section>
          <h3 class="font-display text-4xl uppercase mb-6 brutal-border-b pb-2">Method</h3>
          <div class="space-y-8">
            ${selectedRecipe.instructions.map((step, idx) => `
              <div class="flex gap-6 mb-8">
                <span class="font-display text-4xl text-brutal-orange leading-none">
                  ${idx + 1}.
                </span>
                <p class="text-lg leading-tight uppercase font-medium">
                  ${step}
                </p>
              </div>
            `).join('')}
          </div>
        </section>
      </div>

      <div class="mt-20 pt-12 brutal-border-t">
        <span class="font-mono text-xs uppercase opacity-40">Recipe by ${selectedRecipe.author}</span>
      </div>
    </div>
  `;

  modalContent.innerHTML = contentHTML;
  modalOverlay.classList.add('active');
  modalContent.classList.add('active');
  document.body.style.overflow = 'hidden';

  document.getElementById('close-modal').addEventListener('click', closeModal);
}

function closeModal() {
  modalOverlay.classList.remove('active');
  modalContent.classList.remove('active');
  document.body.style.overflow = '';
}

// Event Listeners
searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderRecipes();
  updateHeroVisibility();
});

modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});

// Featured Hero Button
document.getElementById('hero-get-recipe').addEventListener('click', () => {
  openModal('4'); // Berry Blast is id '4'
});

// Initialize
initMarquee();
renderCategories();
renderRecipes();
updateHeroVisibility();

// Search Icon Injection
document.getElementById('search-icon-container').innerHTML = ICONS.search;
