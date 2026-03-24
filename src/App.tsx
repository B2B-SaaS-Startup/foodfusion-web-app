/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Clock, Users, ArrowRight, X, Plus, Minus, Zap } from 'lucide-react';
import { recipes } from './data/recipes';
import { Recipe, Category } from './types';

const categories: Category[] = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Vegetarian'];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  const filteredRecipes = useMemo(() => {
    return recipes.filter(recipe => {
      const matchesCategory = selectedCategory === 'All' || recipe.category === selectedCategory;
      const matchesSearch = recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          recipe.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-brutal-white">
      {/* Marquee Header */}
      <div className="bg-brutal-black text-brutal-white py-2 overflow-hidden whitespace-nowrap brutal-border-b">
        <div className="flex animate-marquee">
          {[...Array(10)].map((_, i) => (
            <span key={i} className="font-display text-sm uppercase tracking-widest px-8 flex items-center gap-2">
              <Zap size={14} className="text-brutal-orange" /> Cooking is an Art, Eating is a Passion
            </span>
          ))}
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="grid grid-cols-1 md:grid-cols-4 brutal-border-b sticky top-0 z-40 bg-brutal-white">
        <div className="md:col-span-1 p-6 brutal-border-r flex items-center justify-between md:justify-start gap-4">
          <h1 className="font-display text-4xl uppercase leading-none tracking-tighter">CULINA</h1>
          <div className="w-8 h-8 bg-brutal-orange brutal-border"></div>
        </div>
        
        <div className="md:col-span-2 brutal-border-r flex items-center px-6 py-4 md:py-0">
          <div className="relative w-full">
            <Search className="absolute left-0 top-1/2 -translate-y-1/2 text-brutal-black" size={20} />
            <input
              type="text"
              placeholder="SEARCH RECIPES..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-4 py-2 bg-transparent font-mono text-sm uppercase focus:outline-none placeholder:text-brutal-black/30"
            />
          </div>
        </div>

        <div className="md:col-span-1 flex items-center justify-center p-6 bg-brutal-orange text-brutal-white font-display text-xl uppercase tracking-widest cursor-pointer hover:bg-brutal-black transition-colors">
          Join Club
        </div>
      </nav>

      {/* Hero Section - Editorial Style */}
      {!searchQuery && selectedCategory === 'All' && (
        <header className="brutal-border-b">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-8 md:p-16 brutal-border-r flex flex-col justify-center">
              <span className="font-mono text-xs uppercase tracking-[0.3em] mb-6 block text-brutal-orange font-bold">
                // Featured Recipe of the Week
              </span>
              <h2 className="font-display text-[12vw] lg:text-[8vw] leading-[0.85] uppercase mb-8 tracking-tighter">
                BERRY<br />BLAST
              </h2>
              <p className="font-sans text-lg max-w-md mb-10 leading-tight">
                A nutrient-dense powerhouse designed for the modern palate. Bold flavors, zero compromise.
              </p>
              <button 
                onClick={() => setSelectedRecipe(recipes[3])}
                className="w-fit brutal-border px-8 py-4 font-display text-2xl uppercase hover:bg-brutal-black hover:text-brutal-white transition-all transform hover:-translate-y-1 hover:translate-x-1 active:translate-y-0 active:translate-x-0 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
              >
                Get Recipe
              </button>
            </div>
            <div className="relative aspect-square lg:aspect-auto h-full overflow-hidden bg-brutal-black">
              <img
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=2070"
                alt="Hero"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 opacity-80 hover:opacity-100"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-8 right-8 bg-brutal-white brutal-border p-4 rotate-12 font-display text-2xl uppercase">
                New!
              </div>
            </div>
          </div>
        </header>
      )}

      {/* Category Filter - Brutalist Grid */}
      <div className="grid grid-cols-2 md:grid-cols-6 brutal-border-b">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`p-6 font-display text-xl uppercase tracking-widest transition-all brutal-border-r last:border-r-0 ${
              selectedCategory === category
                ? 'bg-brutal-black text-brutal-white'
                : 'hover:bg-brutal-orange hover:text-brutal-white'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Recipe Grid */}
      <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filteredRecipes.map((recipe, idx) => (
            <motion.div
              layout
              key={recipe.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedRecipe(recipe)}
              className={`group brutal-border-r brutal-border-b relative overflow-hidden cursor-pointer ${
                idx % 3 === 2 ? 'lg:border-r-0' : ''
              }`}
            >
              <div className="aspect-[4/3] overflow-hidden bg-brutal-black">
                <img
                  src={recipe.image}
                  alt={recipe.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <div className="p-8 bg-brutal-white group-hover:bg-brutal-black group-hover:text-brutal-white transition-colors duration-300">
                <div className="flex justify-between items-start mb-4">
                  <span className="font-mono text-[10px] uppercase tracking-widest opacity-60">
                    {recipe.category} / {recipe.difficulty}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-widest">
                    {recipe.prepTime}
                  </span>
                </div>
                <h3 className="font-display text-4xl uppercase leading-none mb-4 group-hover:text-brutal-orange transition-colors">
                  {recipe.title}
                </h3>
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-tighter">
                  View Instructions <ArrowRight size={14} />
                </div>
              </div>

              {/* Number Overlay */}
              <div className="absolute top-4 left-4 font-display text-6xl opacity-10 group-hover:opacity-20 transition-opacity pointer-events-none">
                {String(idx + 1).padStart(2, '0')}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </main>

      {/* Empty State */}
      {filteredRecipes.length === 0 && (
        <div className="py-40 text-center brutal-border-b">
          <h4 className="font-display text-8xl uppercase opacity-10">Empty</h4>
          <p className="font-mono text-sm uppercase tracking-widest mt-4">No results found for your query.</p>
        </div>
      )}

      {/* Recipe Detail Modal - Brutalist Overlay */}
      <AnimatePresence>
        {selectedRecipe && (
          <div className="fixed inset-0 z-50 flex items-center justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedRecipe(null)}
              className="absolute inset-0 bg-brutal-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative bg-brutal-white w-full max-w-2xl h-full brutal-border-l overflow-y-auto"
            >
              <button
                onClick={() => setSelectedRecipe(null)}
                className="sticky top-0 right-0 z-50 w-full bg-brutal-black text-brutal-white p-6 flex items-center justify-between font-display text-2xl uppercase tracking-widest hover:bg-brutal-orange transition-colors"
              >
                Close <X size={32} />
              </button>

              <div className="p-8 md:p-12">
                <div className="mb-12">
                  <span className="font-mono text-xs uppercase tracking-[0.3em] text-brutal-orange font-bold mb-4 block">
                    // {selectedRecipe.category}
                  </span>
                  <h2 className="font-display text-7xl md:text-8xl leading-[0.85] uppercase mb-8 tracking-tighter">
                    {selectedRecipe.title}
                  </h2>
                  <div className="grid grid-cols-3 brutal-border mb-12">
                    <div className="p-4 brutal-border-r text-center">
                      <span className="block font-mono text-[10px] uppercase opacity-50 mb-1">Time</span>
                      <span className="font-display text-xl">{selectedRecipe.prepTime}</span>
                    </div>
                    <div className="p-4 brutal-border-r text-center">
                      <span className="block font-mono text-[10px] uppercase opacity-50 mb-1">Serves</span>
                      <span className="font-display text-xl">{selectedRecipe.servings}</span>
                    </div>
                    <div className="p-4 text-center">
                      <span className="block font-mono text-[10px] uppercase opacity-50 mb-1">Level</span>
                      <span className="font-display text-xl">{selectedRecipe.difficulty}</span>
                    </div>
                  </div>
                  <p className="text-xl leading-tight mb-12 italic">
                    "{selectedRecipe.description}"
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-12">
                  <section>
                    <h3 className="font-display text-4xl uppercase mb-6 brutal-border-b pb-2">Ingredients</h3>
                    <ul className="space-y-4">
                      {selectedRecipe.ingredients.map((ingredient, idx) => (
                        <li key={idx} className="flex items-center gap-4 font-mono text-sm uppercase">
                          <Plus size={14} className="text-brutal-orange" />
                          {ingredient}
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section>
                    <h3 className="font-display text-4xl uppercase mb-6 brutal-border-b pb-2">Method</h3>
                    <div className="space-y-8">
                      {selectedRecipe.instructions.map((step, idx) => (
                        <div key={idx} className="flex gap-6">
                          <span className="font-display text-4xl text-brutal-orange leading-none">
                            {idx + 1}.
                          </span>
                          <p className="text-lg leading-tight uppercase font-medium">
                            {step}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>

                <div className="mt-20 pt-12 brutal-border-t">
                  <span className="font-mono text-xs uppercase opacity-40">Recipe by {selectedRecipe.author}</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="bg-brutal-black text-brutal-white p-12 md:p-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-end">
          <div>
            <h2 className="font-display text-[15vw] leading-[0.8] uppercase tracking-tighter mb-8">
              STAY<br />HUNGRY
            </h2>
            <p className="font-mono text-sm uppercase tracking-widest opacity-60">
              © 2026 Culina Brutalism. All rights reserved.
            </p>
          </div>
          <div className="flex flex-col gap-4 items-start md:items-end">
            {['Instagram', 'Twitter', 'Newsletter', 'Contact'].map(item => (
              <a key={item} href="#" className="font-display text-4xl uppercase hover:text-brutal-orange transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
