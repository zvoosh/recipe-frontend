const AuthCard = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="w-4/5 md:min-w-[450px] h-fit pt-20 pb-30 px-20 bg-gray-100 text-black rounded-xl shadow-xl">
      {children}
    </div>
  );
};

export { AuthCard };
