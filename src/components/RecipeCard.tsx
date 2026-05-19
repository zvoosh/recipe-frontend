import { Link } from "react-router-dom";

const RecipeCard = ({
  children,
  to,
}: {
  children: React.ReactNode;
  to: string;
}) => {
  return (
    <Link
      to={to}
      className="w-full h-full min-h-[150px] rounded-xl bg-gray-200 flex justify-center items-center relative cursor-pointer"
    >
      {children}
    </Link>
  );
};

export { RecipeCard };
