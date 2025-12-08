const AuthCard = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="w-full lg:w-[500px] h-fit p-10 lg:pt-20 lg:pb-30 lg:px-20 bg-white lg:bg-gray-100 text-black lg:rounded-xl lg:shadow-xl">
      {children}
    </div>
  );
};

export { AuthCard };
