export type TUser = {
  fullName: string;
  username: string;
  loginSecret: string;
};

export type TRecipe = {
  id?: string;
  imageUrl?: string;
  userId: string;
  title: string;
  time: string;
  servings: string;
  privacy: string;
  calories: string;
  protein: string;
  carb: string;
  contains: string;
  ingredients: string[];
  instructions: string[];
};
