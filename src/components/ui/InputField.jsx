const InputField = ({ label, name, type = "text", value, onChange , placeholder }) => {
    return (
      <div className="w-full">
        {label && (
          <label htmlFor={name} className="block mb-1 font-urbanist text-sm font-medium text-[#6b4c36]">
            {label}
          </label>
        )}
        <input
          type={type}
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full font-urbanist dark:text-white px-4 py-2 border-2 border-[#6b4c36] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6b4c36]/50"
        />
      </div>
    );
  };
  
  export default InputField;
  