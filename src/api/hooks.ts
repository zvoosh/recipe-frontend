import type { TRecipe, TUser } from "../types";

export const registerHook = async (object: TUser) => {
  const res = await fetch(
    `https://recipe-backend-plum-eight.vercel.app/api/user`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(object),
    },
  );
  if (!res.ok) throw new Error("Failed to register");
  return await res.json();
};

export const loginHook = async (object: {
  username: string;
  loginSecret: string;
}) => {
  const res = await fetch(
    `https://recipe-backend-plum-eight.vercel.app/api/login`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(object),
    },
  );
  if (!res.ok) throw new Error("Failed to login");
  return await res.json();
};

export const fetchRecipes = async () => {
  const res = await fetch(
    `https://recipe-backend-plum-eight.vercel.app/api/recipe`,
  );
  if (!res.ok) throw new Error("Failed to fetch recipes");
  return await res.json();
};

export const fetchRecipeById = async (id: string) => {
  const res = await fetch(
    `https://recipe-backend-plum-eight.vercel.app/api/recipe/${id}`,
  );
  if (!res.ok) throw new Error("Failed to fetch recipe");
  return await res.json();
};

export const addRecipe = async (object: TRecipe, imageFile: File) => {
  const formData = new FormData();
  formData.append("title", object.title);
  formData.append("time", object.time);
  formData.append("servings", object.servings);
  formData.append("protein", object.protein);
  formData.append("privacy", object.privacy);
  formData.append("instructions", JSON.stringify(object.instructions));
  formData.append("ingredients", JSON.stringify(object.ingredients));
  formData.append("contains", object.contains);
  formData.append("carb", object.carb);
  formData.append("calories", object.calories);
  formData.append("userId", object.userId);

  formData.append("image", imageFile);

  const res = await fetch(
    "https://recipe-backend-plum-eight.vercel.app/api/recipe",
    {
      method: "POST",
      body: formData,
    },
  );

  if (!res.ok) throw new Error("Failed to create recipe");
  return await res.json();
};

export const deleteRecipe = async (id: string) => {
  const res = await fetch(
    `https://recipe-backend-plum-eight.vercel.app/api/recipe/${id}`,
    {
      method: "DELETE",
    },
  );

  if (!res.ok) throw new Error("Failed to delete recipe");
  return await res.json();
};
