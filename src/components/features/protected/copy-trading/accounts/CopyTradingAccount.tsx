import { Button } from "@/components/ui/button";
import { IconCheck } from "@/components/ui/icon";
import { Text24 } from "@/components/ui/typography";
import { cn } from "@/lib/utils";

export default function CopyTradingAccount({
  title,
  price,
  isSelected,
  onSelect,
}: {
  title: string;
  price: string;
  isSelected: boolean;
  onSelect: () => void;
}) {
  return (
    <div
      className={cn(
        "relative flex flex-col items-center gap-4 flex-[1_0_0] p-6 rounded-[16px] border border-white/3 bg-dark-radial-gradient bg-green-radial-gradient-0 transition-all duration-300",
        isSelected &&
          "border-none border-green-gradient bg-green-radial-gradient"
      )}
    >
      <div className="flex flex-col items-center gap-5 self-stretch">
        <div className="flex flex-col items-center gap-2.5 self-stretch">
          <Text24 className="self-stretch text-center">{title}</Text24>
          <Text24 className="self-stretch text-center">{price}</Text24>
        </div>
        <Button
          variant={isSelected ? "fancy" : "default"}
          className="w-[420px]"
          onClick={onSelect}
        >
          {isSelected ? "Selected" : "Select"}
          {isSelected && <IconCheck width={20} height={20} />}
        </Button>
      </div>
      <div className="absolute bottom-0 right-20 left-20">
        <div className="h-[4px] w-full rounded-r bg-popular-gradient"></div>
      </div>
    </div>
  );
}
