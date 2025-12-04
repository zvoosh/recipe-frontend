export default function RecipePage() {
  return (
    <div className="h-full w-full">
      <div className="w-full flex flex-col items-center mb-10 ">
        <h2 className="text-2xl font-semibold">Small Sandwitch</h2>
        <div className="flex gap-20 mt-5 mb-10 text-xl">
          <div>12 mins</div>
          <div>2 servings</div>
        </div>
        <div className="w-[300px] 2xl:w-[500px]">
          <img src="/images/food1.jpg" className="w-full h-full" />
        </div>
      </div>
      {/* GRID */}
      <div className="grid grid-cols-1 2xl:grid-cols-[300px_300px_1fr] justify-items-center  gap-10 w-full h-full">
        <div className="w-fit flex flex-col items-center">
          <h3 className="text-center text-2xl font-semibold mb-10">
            Nutrition Info
          </h3>
          <div className="text-xl">
            <div className="my-2">Calories: 100kcal</div>
            <div className="my-2">Protein: 12g</div>
            <div className="my-2">Carb: 28g</div>
            <div className="my-2">Fat: 18g</div>
            <div className="my-2">Contains: Gluten</div>
          </div>
        </div>
        <div className="w-fit flex flex-col items-center">
          <h3 className="text-center text-2xl font-semibold mb-10">
            Ingredients
          </h3>
          <ul className="list-disc list-inside text-xl">
            <li className="my-2">100 g potatos</li>
            <li className="my-2">100 g potatos</li>
            <li className="my-2">100 g potatos</li>
            <li className="my-2">100 g potatos</li>
            <li className="my-2">100 g potatos</li>
            <li className="my-2">100 g potatos</li>
            <li className="my-2">100 g potatos</li>
            <li className="my-2">100 g potatos</li>
          </ul>
        </div>
        <div className="w-fit flex flex-col items-center">
          <div className="w-full lg:w-4/5 px-5 sm:px-20">
            <h3 className="text-center text-2xl font-semibold mb-10">
              Instructions
            </h3>
            <div>
              <ol className="list-decimal list-inside space-y-2 text-xl">
                <li className="my-5">
                  Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eos
                  repellat unde deleniti laboriosam nobis possimus harum
                  temporibus fuga sit iusto!
                </li>
                <li className="my-5">
                  Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eos
                  repellat unde deleniti laboriosam nobis possimus harum
                  temporibus fuga sit iusto!
                </li>
                <li className="my-5">
                  Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eos
                  repellat unde deleniti laboriosam nobis possimus harum
                  temporibus fuga sit iusto!
                </li>
                <li className="my-5">
                  Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eos
                  repellat unde deleniti laboriosam nobis possimus harum
                  temporibus fuga sit iusto!
                </li>
                <li className="my-5">
                  Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eos
                  repellat unde deleniti laboriosam nobis possimus harum
                  temporibus fuga sit iusto!
                </li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
