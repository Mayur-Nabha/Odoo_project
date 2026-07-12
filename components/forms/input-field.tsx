interface InputFieldProps {
  label: string;
  placeholder?: string;
}

export default function InputField({
  label,
  placeholder,
}: InputFieldProps) {
  return (
    <div>

      <label className="mb-2 block text-sm text-zinc-400">
        {label}
      </label>

      <input
        placeholder={placeholder}
        className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none focus:border-indigo-500"
      />

    </div>
  );
}