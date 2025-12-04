import { Link } from "react-router-dom"

const RecipeCard = ({children}: {children: React.ReactNode}) => {
    return (
        <Link to={'/my-recipe/dusan'} className="w-full h-full  rounded-xl bg-gray-200 flex justify-center items-center relative cursor-pointer">
            {children}
        </Link>
    )
}

export {RecipeCard}