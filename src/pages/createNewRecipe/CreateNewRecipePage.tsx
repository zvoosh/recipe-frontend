import { useState } from "react";
import {
  InputImageField,
  InputNumberField,
  InputTextField,
} from "../../components";
import { useRecipeMutation } from "../../api/query";
import type { TRecipe } from "../../types";
import { useNavigate } from "react-router-dom";

interface LoginFormData {
  title: string;
  time: string;
  servings: string;
  privacy: string;
  calories: string;
  protein: string;
  carb: string;
  contains: string;
}

export default function CreateNewRecipePage() {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [formData, setFormData] = useState<LoginFormData>({
    title: "",
    time: "",
    servings: "",
    privacy: "",
    calories: "",
    protein: "",
    carb: "",
    contains: "",
  });
  const [ingredients, setIngredients] = useState([""]);
  const [instructions, setInstructions] = useState([""]);

  const navigate = useNavigate();

  const user = sessionStorage.getItem("user");
  const parsedUser = user ? JSON.parse(user) : null;
  const userId = parsedUser.userData.uid;

  const { mutate: createRecipe } = useRecipeMutation();

  const handleAddIngredient = () => {
    setIngredients([...ingredients, ""]);
  };

  const handleAddInstruction = () => {
    setInstructions([...instructions, ""]);
  };

  const handleDeleteInstruction = () => {
    setInstructions((prev) => {
      if (prev.length > 1) {
        return prev.slice(0, -1);
      }
      return prev;
    });
  };

  const handleDeleteIngredient = () => {
    setIngredients((prev) => {
      if (prev.length > 1) {
        return prev.slice(0, -1);
      }
      return prev;
    });
  };

  const handleIngredientChange = (value: string, index: number) => {
    const updated = [...ingredients];
    updated[index] = value;
    setIngredients(updated);
  };
  const handleInstructionChange = (value: string, index: number) => {
    const updated = [...instructions];
    updated[index] = value;
    setInstructions(updated);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !formData.title ||
      !formData.time ||
      !formData.servings ||
      !formData.protein ||
      !formData.privacy ||
      !instructions ||
      !ingredients ||
      !formData.contains ||
      !formData.carb ||
      !formData.calories ||
      !imageFile
    ) {
      alert("Please fill out all fields.");
      console.log("formdata", formData, instructions, ingredients, imageFile);
      return false;
    }
    const cleanedIngredients = ingredients.filter((ing) => ing.trim() !== "");
    const cleanedInstructions = instructions.filter((ing) => ing.trim() !== "");
    const fixedArray: TRecipe = {
      ...formData,
      instructions: cleanedInstructions,
      ingredients: cleanedIngredients,
      userId: userId,
    };

    createRecipe({ object: fixedArray, imageFile });
    
    navigate('/my-recipe')
  };

  return (
    <div className="w-full h-full">
      <h2 className="text-2xl text-center font-semibold">Create new Recipe</h2>
      <div className="w-full h-full flex justify-center">
        <form onSubmit={handleSubmit}>
          <div className="px-10 h-fit w-[300px] md:w-[500px] lg:w-[700px]">
            <div className="mt-10">
              <h3 className="mt-5 font-semibold text-2xl mb-5">Basic Info</h3>
              <div className="w-full flex gap-10 grid grid-cols-1 lg:grid-cols-2">
                <div>
                  <InputTextField
                    onChange={handleChange}
                    inputName="title"
                    label="Recipe Title"
                    placeholder="Recipe Title"
                    vertical
                  />
                </div>
                <div>
                  <InputNumberField
                    onChange={handleChange}
                    inputName="time"
                    label="Time Required"
                    placeholder="Minutes Required"
                  />
                </div>
                <div>
                  <InputNumberField
                    onChange={handleChange}
                    inputName="servings"
                    label="Servings"
                    placeholder="Servings"
                  />
                </div>
              </div>
            </div>
            <div className="mt-10">
              <h3 className="mt-5 font-semibold text-2xl">Image</h3>
              <div className="flex items-center gap-5 grid grid-cols-1 lg:grid-cols-2">
                <div className="mt-5">
                  <InputImageField
                    onChange={(e) => {
                      if (e.target.files && e.target.files[0]) {
                        setImageFile(e.target.files[0]);
                      }
                    }}
                    inputName="image"
                    label="Image"
                  />
                </div>
                <div className="flex flex-col item-center justify-center gap-2 mt-5">
                  <label htmlFor="privacy">Privacy:</label>
                  <select
                    onChange={handleChange}
                    name="privacy"
                    className="w-full border-1 border-gray-300 rounded-sm py-2 px-2"
                  >
                    <option value="private">Private</option>
                    <option value="public">Public</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="mt-10">
              <h3 className="mt-5 font-semibold text-2xl">Nutrition Info</h3>
              <div className="flex gap-5 mt-5 grid grid-cols-1 lg:grid-cols-2">
                <div>
                  <InputNumberField
                    onChange={handleChange}
                    inputName="calories"
                    label="Calories"
                    placeholder="Calories"
                  />
                </div>
                <div>
                  <InputNumberField
                    onChange={handleChange}
                    inputName="protein"
                    label="Protein"
                    placeholder="Protein"
                  />
                </div>
                <div>
                  <InputTextField
                    onChange={handleChange}
                    inputName="carb"
                    label="Carb"
                    placeholder="Carb"
                    vertical
                  />
                </div>
                <div>
                  <InputTextField
                    onChange={handleChange}
                    inputName="contains"
                    label="Contains"
                    placeholder="Contains"
                    vertical
                  />
                </div>
              </div>
            </div>
            <div className="mt-10">
              <h3 className="mt-5 font-semibold text-2xl">
                Ingredients & Instructions
              </h3>
              <div className="gap-10 grid grid-cols-1 lg:grid-cols-2">
                <div className="mt-5">
                  <div className="flex flex-col gap-2">
                    <label>Ingredients:</label>
                    {ingredients.map((ingredient, index) => (
                      <input
                        key={index}
                        required
                        type="text"
                        value={ingredient}
                        onChange={(e) =>
                          handleIngredientChange(e.target.value, index)
                        }
                        placeholder="Ingredient..."
                        className="w-full border-1 border-gray-300 rounded-sm py-2 px-2"
                      />
                    ))}
                  </div>
                  <div className="flex flex-col items-end">
                    <button
                      type="button"
                      onClick={handleAddIngredient}
                      className="px-3 py-2 bg-green-600 text-white rounded-md mt-5 cursor-pointer select-none"
                    >
                      Add another ingredient
                    </button>
                    <button
                      disabled={ingredients.length === 1}
                      type="button"
                      onClick={handleDeleteIngredient}
                      className="px-3 py-2 bg-green-600 text-white rounded-md mt-5 cursor-pointer select-none disabled:bg-gray-500 disabled:cursor-not-allowed"
                    >
                      Delete ingredient
                    </button>
                  </div>
                </div>
                <div className="mt-5">
                  <div className="flex flex-col gap-2">
                    <label>Instructions:</label>
                    {instructions.map((instruction, index) => (
                      <textarea
                        required
                        key={index}
                        value={instruction}
                        onChange={(e) =>
                          handleInstructionChange(e.target.value, index)
                        }
                        placeholder="Instruction..."
                        className="w-full border-1 border-gray-300 rounded-sm py-2 px-2"
                      />
                    ))}
                  </div>
                  <div className="flex flex-col items-end">
                    <button
                      type="button"
                      onClick={handleAddInstruction}
                      className="px-3 py-2 bg-green-600 text-white rounded-md mt-5 cursor-pointer select-none"
                    >
                      Add another instruction
                    </button>
                    <button
                      disabled={instructions.length === 1}
                      type="button"
                      onClick={handleDeleteInstruction}
                      className="px-3 py-2 bg-green-600 text-white rounded-md mt-5 cursor-pointer select-none disabled:bg-gray-500 disabled:cursor-not-allowed"
                    >
                      Delete instruction
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                className="px-3 py-2 mb-5 bg-green-600 text-white rounded-md mt-5 cursor-pointer select-none"
              >
                Create
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
