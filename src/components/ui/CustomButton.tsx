import { useState } from "react";

const CustomButton = ({
  type = "button",
  text = "Button",
  onClick,
  color = "bg-blue-500",
  disabled = false,
}: {
  type?: "button" | "submit" | "reset" | undefined;
  text?: string;
  onClick?: () => void;
  color?: string;
  disabled?: boolean;
}) => {
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);
  return (
    <button
      type={type}
      disabled={disabled}
      className={`px-3 py-2 border-none ${disabled ? "bg-gray-500 cursor-not-allowed" : color} rounded-md text-white transition-all duration-200 ease-in-out ${isTransitioning ? "transition-transform transform scale-95" : "scale-100"}`}
      onClick={() => {
        setIsTransitioning(true);
        setTimeout(() => {
          setIsTransitioning(false);
        }, 200);
        onClick?.();
      }}
    >
      {text}
    </button>
  );
};

export { CustomButton };
