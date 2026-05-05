type OutlinedGradientButtonProps = React.ComponentPropsWithoutRef<"button"> & {
  label: string;
};

export function OutlinedGradientButton({ label, className = "", ...rest }: OutlinedGradientButtonProps) {
  return (
    <button
      type="button"
      className={`border-2 border-[#d735ff] flex items-center justify-center px-[24px] py-[14px] rounded-[100px] ${className}`}
      {...rest}
    >
      <span className="bg-clip-text bg-gradient-to-r from-[#d735ff] to-[#008adf] font-sans font-semibold text-[14px] text-transparent leading-[20px] whitespace-nowrap">
        {label}
      </span>
    </button>
  );
}
