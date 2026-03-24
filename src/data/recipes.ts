import { Recipe } from './types';

export const recipes: Recipe[] = [
  {
    id: '1',
    title: 'Classic Margherita Pizza',
    description: 'A timeless Italian favorite with fresh basil, mozzarella, and tomato sauce on a crispy crust.',
    image: 'https://picsum.photos/seed/pizza/800/600',
    category: 'Dinner',
    prepTime: '20 mins',
    cookTime: '15 mins',
    servings: 2,
    difficulty: 'Medium',
    ingredients: [
      '1 pizza dough ball',
      '1/2 cup tomato sauce',
      '8 oz fresh mozzarella cheese',
      'Fresh basil leaves',
      '2 tbsp olive oil',
      'Salt and pepper'
    ],
    instructions: [
      'Preheat oven to 450°F (230°C).',
      'Roll out the dough on a floured surface.',
      'Spread tomato sauce evenly over the dough.',
      'Add sliced mozzarella and fresh basil.',
      'Drizzle with olive oil and season with salt and pepper.',
      'Bake for 12-15 minutes until the crust is golden and cheese is bubbly.'
    ],
    author: 'Chef Mario'
  },
  {
    id: '2',
    title: 'Avocado Toast with Poached Egg',
    description: 'Creamy avocado on toasted sourdough topped with a perfectly poached egg and chili flakes.',
    image: 'https://picsum.photos/seed/breakfast/800/600',
    category: 'Breakfast',
    prepTime: '10 mins',
    cookTime: '5 mins',
    servings: 1,
    difficulty: 'Easy',
    ingredients: [
      '2 slices sourdough bread',
      '1 ripe avocado',
      '2 eggs',
      '1 tsp lemon juice',
      'Red pepper flakes',
      'Salt and pepper'
    ],
    instructions: [
      'Toast the sourdough slices until golden brown.',
      'Mash the avocado with lemon juice, salt, and pepper.',
      'Poach the eggs in simmering water for 3-4 minutes.',
      'Spread avocado on toast and top with poached eggs.',
      'Sprinkle with red pepper flakes and serve immediately.'
    ],
    author: 'Sarah Jenkins'
  },
  {
    id: '3',
    title: 'Quinoa Salad with Roasted Veggies',
    description: 'A healthy and colorful salad packed with protein and roasted seasonal vegetables.',
    image: 'https://picsum.photos/seed/salad/800/600',
    category: 'Vegetarian',
    prepTime: '15 mins',
    cookTime: '25 mins',
    servings: 4,
    difficulty: 'Easy',
    ingredients: [
      '1 cup quinoa',
      '2 cups water',
      '1 bell pepper, chopped',
      '1 zucchini, sliced',
      '1/2 red onion, sliced',
      '3 tbsp olive oil',
      'Lemon vinaigrette'
    ],
    instructions: [
      'Rinse quinoa and cook in water until fluffy.',
      'Toss vegetables with olive oil and roast at 400°F for 20 minutes.',
      'Mix cooked quinoa with roasted vegetables.',
      'Drizzle with lemon vinaigrette and toss well.',
      'Serve warm or cold.'
    ],
    author: 'Dr. Green'
  },
  {
    id: '4',
    title: 'Berry Blast Smoothie Bowl',
    description: 'A refreshing and nutrient-dense bowl topped with fresh berries, granola, and honey.',
    image: 'https://picsum.photos/seed/smoothie/800/600',
    category: 'Breakfast',
    prepTime: '5 mins',
    cookTime: '0 mins',
    servings: 1,
    difficulty: 'Easy',
    ingredients: [
      '1 cup frozen mixed berries',
      '1 frozen banana',
      '1/2 cup almond milk',
      'Toppings: granola, chia seeds, fresh blueberries'
    ],
    instructions: [
      'Blend frozen berries, banana, and almond milk until smooth.',
      'Pour into a bowl.',
      'Top with granola, chia seeds, and fresh berries.',
      'Enjoy immediately!'
    ],
    author: 'FitLife'
  },
  {
    id: '5',
    title: 'Honey Garlic Glazed Salmon',
    description: 'Succulent salmon fillets glazed with a sweet and savory honey garlic sauce.',
    image: 'https://picsum.photos/seed/salmon/800/600',
    category: 'Dinner',
    prepTime: '10 mins',
    cookTime: '12 mins',
    servings: 2,
    difficulty: 'Medium',
    ingredients: [
      '2 salmon fillets',
      '3 tbsp honey',
      '2 tbsp soy sauce',
      '3 cloves garlic, minced',
      '1 tbsp lemon juice',
      '1 tbsp olive oil'
    ],
    instructions: [
      'Whisk honey, soy sauce, garlic, and lemon juice in a small bowl.',
      'Heat olive oil in a pan over medium-high heat.',
      'Sear salmon for 4-5 minutes per side.',
      'Pour the glaze over the salmon and simmer for 2 minutes.',
      'Serve with steamed vegetables or rice.'
    ],
    author: 'Chef Alex'
  },
  {
    id: '6',
    title: 'Decadent Chocolate Lava Cake',
    description: 'Rich chocolate cake with a molten center, served warm with vanilla ice cream.',
    image: 'https://picsum.photos/seed/dessert/800/600',
    category: 'Dessert',
    prepTime: '15 mins',
    cookTime: '12 mins',
    servings: 2,
    difficulty: 'Hard',
    ingredients: [
      '1/2 cup semi-sweet chocolate chips',
      '1/4 cup butter',
      '1/2 cup powdered sugar',
      '1 egg + 1 egg yolk',
      '3 tbsp flour',
      'Vanilla extract'
    ],
    instructions: [
      'Melt chocolate and butter together.',
      'Whisk in powdered sugar, eggs, and vanilla.',
      'Gently fold in flour.',
      'Pour into greased ramekins.',
      'Bake at 425°F for 12-14 minutes.',
      'Let cool for 1 minute before inverting onto a plate.'
    ],
    author: 'Sweet Tooth'
  }
];
