import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  addRecipe,
  deleteRecipe,
  fetchRecipeById,
  fetchRecipes,
  loginHook,
  registerHook,
} from "./hooks";
import type { TRecipe, TUser } from "../types";
import { useNavigate } from "react-router-dom";

type UserType = {
  uid: string;
  fullName: string;
  username: string;
  loginSecret: string;
};

export const useRegisterUserMutation = () => {
  return useMutation({
    mutationFn: async (userData: TUser) => {
      registerHook(userData);
    },
  });
};

export const useLoginUserMutation = () => {
  const navigate = useNavigate();

  return useMutation<
    UserType,
    Error,
    { username: string; loginSecret: string }
  >({
    mutationFn: loginHook,
    onSuccess: (user) => {
      navigate("/my-recipe");
      sessionStorage.setItem("user", JSON.stringify(user));
    },
    onError: () => {
      alert(`Login failed. Please check your credentials and try again.`);
    },
  });
};

export const useRecipesQuery = () => {
  return useQuery({
    queryKey: ["recipes"],
    queryFn: async () => {
      return fetchRecipes();
    },
    staleTime: 5 * 60 * 1000,
    enabled: true,
    retry: 1,
  });
};

export const useRecipeByIdQuery = (id: string) => {
  return useQuery({
    queryKey: [`recipe-${id}`],
    queryFn: async () => {
      return fetchRecipeById(id);
    },
    staleTime: 5 * 60 * 1000,
    enabled: true,
    retry: 1,
  });
};

export const useRecipeMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      object,
      imageFile,
    }: {
      object: TRecipe;
      imageFile: File;
    }) => {
      addRecipe(object, imageFile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["recipes"] });
      alert(`Successfully added recipe`);
    },
  });
};

export const useDeleteRecipeMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      return await deleteRecipe(id);
    },
    onSuccess: (id) => {
      if (id) {
        queryClient.invalidateQueries({ queryKey: ["recipes"] });
        alert(`Successfully deleted recipe`);
      }
    },
  });
};
