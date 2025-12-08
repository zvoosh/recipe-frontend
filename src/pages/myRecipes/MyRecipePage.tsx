import { useRecipesQuery } from "../../api/query";
import { RecipeCard } from "../../components";
import type { TRecipe } from "../../types";

export default function MyRecipePage() {
  const { data, isLoading, isError } = useRecipesQuery();

  const user = sessionStorage.getItem("user");
  const parsedUser = user ? JSON.parse(user) : null;
  const userId = parsedUser.userData.uid;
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
      <div
        className="
  grid w-full gap-7 
  place-content-center xl:place-content-start grid-cols-[repeat(auto-fit,minmax(200px,max-content))]
"
      >
        <RecipeCard to="/create-new-recipe">
          <div className="text-[40px]">+</div>
        </RecipeCard>
        {data &&
          data.map((item: TRecipe) => {
            if (item.userId === userId)
              return (
                <RecipeCard key={item.id} to={`/my-recipe/${item.id}`}>
                  <div className="relative bg-gray-300 rounded-xl w-[200px] h-[175px] group">
                    <img
                      src={item.imageUrl}
                      className="w-full h-full object-cover rounded-xl"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-gray-800/60 rounded-xl text-white font-bold text-3xl select-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 ease-in-out">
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
