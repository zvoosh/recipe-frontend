import { useParams } from "react-router-dom";
import { useRecipeByIdQuery } from "../../api/query";

export default function RecipePage() {
  const { id } = useParams();

  const { data, isLoading, isError } = useRecipeByIdQuery(id ? id : "");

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
    <div className="h-full w-full">
      <div className="w-full flex flex-col items-center mb-10 ">
        <h2 className="text-2xl font-semibold">{data.title}</h2>
        <div className="flex gap-20 mt-5 mb-10 text-xl">
          <div>{data.time} minutes</div>
          <div>{data.servings} servings</div>
        </div>
        <div className="w-[300px] 2xl:w-[500px]">
          <img src={data.imageUrl} className="w-full h-full" />
        </div>
      </div>
      {/* GRID */}
      <div className="grid grid-cols-1 2xl:grid-cols-[300px_300px_1fr] justify-items-center  gap-10 w-full h-full">
        <div className="w-fit flex flex-col items-center">
          <h3 className="text-center text-2xl font-semibold mb-10">
            Nutrition Info
          </h3>
          <div className="text-xl">
            <div className="my-2">Calories: {data.calories}</div>
            <div className="my-2">Protein: {data.protein}</div>
            <div className="my-2">Carb: {data.carb}</div>
            <div className="my-2">Contains: {data.contains}</div>
          </div>
        </div>
        <div className="w-fit flex flex-col items-center">
          <h3 className="text-center text-2xl font-semibold mb-10">
            Ingredients
          </h3>
          <ul className="list-disc list-inside text-xl">
            {data.ingredients.map((item: string, index: number) => {
              return (
                <li className="my-2" key={index}>
                  {item}
                </li>
              );
            })}
          </ul>
        </div>
        <div className="w-fit flex flex-col items-center">
          <div className="w-full lg:w-4/5 px-5 sm:px-20">
            <h3 className="text-center text-2xl font-semibold mb-10">
              Instructions
            </h3>
            <div>
              <ol className="list-decimal space-y-2 text-xl">
                {data.instructions.map((item: string, index: number) => {
                  return (
                    <li className="my-5" key={index}>
                      {item}
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
