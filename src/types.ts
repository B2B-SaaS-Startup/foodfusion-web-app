export interface Recipe {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  prepTime: string;
  cookTime: string;
  servings: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  ingredients: string[];
  instructions: string[];
  author: string;
}

export type Category = 'All' | 'Breakfast' | 'Lunch' | 'Dinner' | 'Dessert' | 'Vegetarian';
