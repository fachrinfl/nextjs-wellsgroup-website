type GradientButtonProps = React.ComponentPropsWithoutRef<"button"> & {
  label: string;
};

export function GradientButton({ label, className = "", ...rest }: GradientButtonProps) {
  return (
    <button
      type="button"
      className={`bg-gradient-to-r from-[#c635ff] to-[#0095df] flex items-center justify-center px-[32px] py-[20px] rounded-[100px] font-sans font-semibold text-[16px] text-white whitespace-nowrap leading-[1.6] ${className}`}
      {...rest}
    >
      {label}
    </button>
  );
}
