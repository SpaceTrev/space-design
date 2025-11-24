/**
 * Category Icons for Commerce Applications
 * 
 * Pre-configured category icons from Lucide
 * 
 * @version 0.1.0
 */

import {
  Beef,
  Bird,
  Fish,
  Drumstick,
  Rabbit,
  Sandwich,
  Pizza,
  Milk,
  Cookie,
  Carrot,
  Apple,
  Wheat,
  Egg,
  ChefHat,
} from 'lucide-react';

/**
 * Meat & Protein Category Icons
 */
export const CategoryIcons = {
  // Red Meats
  beef: Beef,
  lamb: Drumstick,
  pork: Drumstick,
  veal: Beef,
  
  // Poultry
  chicken: Bird,
  turkey: Bird,
  duck: Bird,
  quail: Bird,
  
  // Game & Specialty
  rabbit: Rabbit,
  venison: Beef,
  bison: Beef,
  boar: Beef,
  
  // Seafood
  fish: Fish,
  salmon: Fish,
  tuna: Fish,
  shrimp: Fish,
  
  // Prepared Foods
  sausage: Sandwich,
  bacon: Sandwich,
  deli: Sandwich,
  
  // Dairy
  cheese: Milk,
  milk: Milk,
  butter: Milk,
  
  // Bakery
  bread: Wheat,
  pastry: Cookie,
  
  // Produce
  vegetables: Carrot,
  fruits: Apple,
  
  // Eggs
  eggs: Egg,
  
  // Generic
  food: ChefHat,
  specialty: ChefHat,
} as const;

export type CategoryIconName = keyof typeof CategoryIcons;

/**
 * Get icon component by category name
 */
export function getCategoryIcon(category: string): typeof ChefHat {
  const normalized = category.toLowerCase().replace(/\s+/g, '');
  return CategoryIcons[normalized as CategoryIconName] || CategoryIcons.food;
}
