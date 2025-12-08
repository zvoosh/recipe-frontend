const InputTextField = ({
  inputName,
  label,
  placeholder,
  vertical = false,
  onChange,
}: {
  inputName: string;
  label: string;
  placeholder: string;
  vertical: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) => {
  return (
    <div
      className={`${
        vertical
          ? "flex flex-col gap-2"
          : "flex gap-5 items-center justify-center"
      }`}
    >
      <label htmlFor={inputName}>{label}:</label>
      <input
        onChange={onChange}
        required
        type="text"
        name={inputName}
        placeholder={`${placeholder}...`}
        className="min-w-[200px] border-1 border-gray-300 rounded-sm py-2 px-2"
      />
    </div>
  );
};

export { InputTextField };

const InputPasswordField = ({
  inputName,
  label,
  placeholder,
  id,
  onChange,
}: {
  inputName: string;
  label: string;
  placeholder: string;
  id: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) => {
  return (
    <div className="flex gap-5 items-center justify-center">
      <label htmlFor={inputName}>{label}:</label>
      <input
        id={id}
        onChange={onChange}
        required
        type="password"
        name={inputName}
        placeholder={`${placeholder}...`}
        className="min-w-[200px] border-1 border-gray-300 rounded-sm py-2 px-2"
        autoComplete="new-password"
      />
    </div>
  );
};

export { InputPasswordField };

const InputNumberField = ({
  inputName,
  label,
  placeholder,
  onChange,
}: {
  inputName: string;
  label: string;
  placeholder: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) => {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={inputName}>{label}:</label>
      <input
        required
        onChange={onChange}
        type="number"
        name={inputName}
        placeholder={`${placeholder}...`}
        className="min-w-[200px] border-1 border-gray-300 rounded-sm py-2 px-2"
      />
    </div>
  );
};

export { InputNumberField };

const InputImageField = ({
  inputName,
  label,
  onChange,
}: {
  inputName: string;
  label: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) => {
  return (
    <div className="flex flex-col gap-2 w-full">
      <label htmlFor={inputName}>{label}:</label>
      <input
        required
        onChange={onChange}
        type="file"
        id={inputName}
        name={inputName}
        className="w-full border-1 border-gray-300 rounded-sm py-2 px-2"
      />
    </div>
  );
};

export { InputImageField };
