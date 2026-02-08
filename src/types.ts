export type MealTime = 'Breakfast' | 'Snack' | 'Lunch' | 'Dinner';

export interface ApiMeal {
  time: MealTime;
  description: string;
  calories: number;
  date: string; 
}

export interface ApiMealsList {
  [id: string]: ApiMeal;
}

export interface Meal extends ApiMeal {
  id: string;
}
