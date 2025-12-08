import { useEffect, useState } from "react";
import { useDeleteRecipeMutation, useRecipesQuery } from "../../api/query";
import { RecipeCard } from "../../components";
import type { TRecipe } from "../../types";

export default function MyRecipePage() {
  const [filteredData, setFilteredData] = useState<TRecipe[]>([]);

  const { data, isLoading, isError } = useRecipesQuery();
  const { mutate: deleteRecipe } = useDeleteRecipeMutation();
  useEffect(() => {
    setFilteredData(data);
  }, [data]);

  const user = sessionStorage.getItem("user");
  const parsedUser = user ? JSON.parse(user) : null;
  const userId = parsedUser.userData.uid;

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const all = data;

    const filter = all.filter((item: TRecipe) => {
      const preparedTitle = item.title.trim().toLowerCase();
      const preparedValue = e.target.value.trim().toLowerCase();

      return preparedTitle.includes(preparedValue);
    });

    if (filter.length > 0) {
      setFilteredData(filter);
      return;
    }
    setFilteredData(filter);
  };

  if (isLoading) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-green-700 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (isError) {
    return <div>Error</div>;
  }

  return (
    <div className="w-full h-full">
      <div className="w-full p-5">
        <input
          type="search"
          onChange={(e) => handleSearch(e)}
          className="w-[300px] focus:outline-green-500 p-1 px-5 bg-gray-200 rounded-2xl"
          placeholder="Search.."
        />
      </div>
      <div
        className="
  grid w-full gap-7 
  place-content-center xl:place-content-start grid-cols-[repeat(auto-fit,minmax(200px,max-content))]
"
      >
        <RecipeCard to="/create-new-recipe">
          <div className="text-[40px]">+</div>
        </RecipeCard>
        {filteredData &&
          filteredData.map((item: TRecipe) => {
            if (item.userId === userId)
              return (
                <RecipeCard key={item.id} to={`/my-recipe/${item.id}`}>
                  <div className="relative bg-gray-300 rounded-xl w-[200px] h-[175px] group">
                    <img
                      src={item.imageUrl}
                      className="w-full h-full object-cover rounded-xl"
                    />
                    <div className="absolute inset-0 flex items-center text-center justify-center bg-gray-800/60 rounded-xl text-white font-bold text-3xl select-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 ease-in-out">
                      <div
                        className="absolute px-2 text-3xl right-1 top-0 text-red-400 rounded-4xl"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          deleteRecipe(item.id!);
                        }}
                      >
                        x
                      </div>
                      {item.title}
                    </div>
                  </div>
                </RecipeCard>
              );
          })}
      </div>
    </div>
  );
}
