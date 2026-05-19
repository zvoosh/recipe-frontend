import { useNavigate, useParams } from "react-router-dom";
import { useRecipeByIdQuery } from "../../api/query";
import { IoIosArrowBack } from "react-icons/io";

export default function RecipePage() {
  const { id } = useParams();
  const navigate = useNavigate();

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
    <div className="relative h-full w-full flex flex-col items-center pt-5">
      <div className="absolute -left-6 -top-6 bg-green-900 text-white px-5 py-2 rounded-br-md rounded-tr-md select-none cursor-pointer">
        <IoIosArrowBack className="scale-125" onClick={() => navigate(-1)} />
      </div>
      <div>
        <div className="flex flex-col items-center">
          <div className="w-full select-none">
            <img
              src={data.imageUrl}
              className="w-full h-[400px] object-contain"
            />
          </div>
          <div className="relative -top-8  w-full flex flex-col items-center">
            <h2 className="text-2xl lg:text-3xl xl:text-4xl font-semibold py-3 px-2 bg-red-500 text-white rounded-md w-fit z-10">
              {data.title}
            </h2>
            <div className="flex justify-center flex-wrap gap-2 text-sm font-bold mt-5">
              <p>{data.time} minutes</p>
              <span>●</span>
              <p>{data.servings} servings</p>
              <span>●</span>
              <p>{data.calories} kcal</p>
              <span>●</span>
              <p>{data.protein}g protein</p>
              <span>●</span>
              <p>{data.carb}g carbs</p>
              <span>●</span>
              <p>contains: {data.contains}</p>
            </div>
          </div>
        </div>
        {/* GRID */}
        <div className="grid grid-cols-1 gap-4 lg:gap-6 w-full py-10 pt-2">
          <div className="w-full flex flex-col">
            <h3 className="text-2xl font-semibold mb-6">
              Ingredients -{" "}
              <span className="text-gray-400/90">preparation</span>
            </h3>
            <ul className="text-xl  flex flex-col items-start">
              {data.ingredients.map((item: string, index: number) => {
                return (
                  <li className="my-2" key={index}>
                    {item}
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="w-full flex flex-col">
            <div className="w-full">
              <h3 className="text-2xl font-semibold mb-6">Instructions</h3>
              <div>
                <ol className="text-[16px] flex flex-col items-start">
                  {data.instructions.map((item: string, index: number) => {
                    return (
                      <li className="px-5 bg-yellow-300 py-3 my-2" key={index}>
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
    </div>
  );
}
