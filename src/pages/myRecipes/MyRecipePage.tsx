import { RecipeCard } from "../../components";

export default function MyRecipePage() {
  return (
    <div className="w-full h-full">
      <div
        className="
  grid w-full gap-7 
  place-items-center xl:place-items-start 
  grid-cols-[repeat(auto-fit,minmax(200px,1fr))]
"
      >
        <RecipeCard>
          <div className="text-[40px]">+</div>
        </RecipeCard>
        <RecipeCard>
          <div className="relative bg-gray-300 rounded-xl group w-full h-full">
            <img
              src="/images/food1.jpg"
              className="w-full h-full object-cover rounded-xl"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-gray-800/60 rounded-xl text-white font-bold text-3xl select-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 ease-in-out">
              Dusan Ilic
            </div>
          </div>
        </RecipeCard>

        <RecipeCard>
          <div className="relative bg-gray-300 rounded-xl group w-full h-full">
            <img
              src="/images/food1.jpg"
              className="w-full h-full object-cover rounded-xl"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-gray-800/60 rounded-xl text-white font-bold text-3xl select-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 ease-in-out">
              Dusan Ilic
            </div>
          </div>
        </RecipeCard>

        <RecipeCard>
          <div className="relative bg-gray-300 rounded-xl group w-full h-full">
            <img
              src="/images/food1.jpg"
              className="w-full h-full object-cover rounded-xl"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-gray-800/60 rounded-xl text-white font-bold text-3xl select-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 ease-in-out">
              Dusan Ilic
            </div>
          </div>
        </RecipeCard>

        <RecipeCard>
          <div className="relative bg-gray-300 rounded-xl group w-full h-full">
            <img
              src="/images/food1.jpg"
              className="w-full h-full object-cover rounded-xl"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-gray-800/60 rounded-xl text-white font-bold text-3xl select-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 ease-in-out">
              Dusan Ilic
            </div>
          </div>
        </RecipeCard>

        <RecipeCard>
          <div className="relative bg-gray-300 rounded-xl group w-full h-full">
            <img
              src="/images/food1.jpg"
              className="w-full h-full object-cover rounded-xl"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-gray-800/60 rounded-xl text-white font-bold text-3xl select-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 ease-in-out">
              Dusan Ilic
            </div>
          </div>
        </RecipeCard>

        <RecipeCard>
          <div className="relative bg-gray-300 rounded-xl group w-full h-full">
            <img
              src="/images/food1.jpg"
              className="w-full h-full object-cover rounded-xl"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-gray-800/60 rounded-xl text-white font-bold text-3xl select-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 ease-in-out">
              Dusan Ilic
            </div>
          </div>
        </RecipeCard>
      </div>
    </div>
  );
}
