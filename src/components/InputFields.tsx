const InputTextField = ({
  inputName,
  label,
  placeholder,
  vertical = false,
}: {
  inputName: string;
  label: string;
  placeholder: string;
  vertical: boolean;
}) => {
  return (
    <div
      className={`w-full ${
        vertical
          ? "flex flex-col gap-2"
          : "flex gap-5 items-center justify-center"
      }`}
    >
      <label htmlFor={inputName}>{label}:</label>
      <input
        required
        type="text"
        name={inputName}
        placeholder={`${placeholder}...`}
        className="w-full border-1 border-gray-300 rounded-sm py-2 px-2"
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
}: {
  inputName: string;
  label: string;
  placeholder: string;
  id: string;
}) => {
  return (
    <div className="flex gap-5 items-center justify-center">
      <label htmlFor={inputName}>{label}:</label>
      <input
        id={id}
        required
        type="password"
        name={inputName}
        placeholder={`${placeholder}...`}
        className="w-[300px] border-1 border-gray-300 rounded-sm py-2 px-2"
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
}: {
  inputName: string;
  label: string;
  placeholder: string;
}) => {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={inputName}>{label}:</label>
      <input
        required
        type="number"
        name={inputName}
        placeholder={`${placeholder}...`}
        className="min-w-[100px] border-1 border-gray-300 rounded-sm py-2 px-2"
      />
    </div>
  );
};

export { InputNumberField };

const InputImageField = ({
  inputName,
  label,
}: {
  inputName: string;
  label: string;
}) => {
  return (
    <div className="flex flex-col gap-2 w-full">
      <label htmlFor={inputName}>{label}:</label>
      <input
        required
        type="file"
        id={inputName}
        name={inputName}
        className="w-full border-1 border-gray-300 rounded-sm py-2 px-2"
      />
    </div>
  );
};

export { InputImageField };
