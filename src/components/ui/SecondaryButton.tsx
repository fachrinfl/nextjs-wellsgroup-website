/* eslint-disable @next/next/no-img-element */
import { figmaAssets } from "@/lib/figma-assets";

type SecondaryButtonProps = React.ComponentPropsWithoutRef<"button"> & {
  label: string;
};

export function SecondaryButton({ label, className = "", ...rest }: SecondaryButtonProps) {
  return (
    <button
      type="button"
      className={`flex gap-[8px] items-center justify-center px-[32px] py-[20px] rounded-[8px] ${className}`}
      {...rest}
    >
      <span className="font-sans font-semibold text-[16px] text-white leading-[1.6] whitespace-nowrap">
        {label}
      </span>
      <span className="relative shrink-0 size-[16px]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={figmaAssets.imgIcon} />
      </span>
    </button>
  );
}
