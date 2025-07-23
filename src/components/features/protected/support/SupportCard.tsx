import SupportItem from "./SupportItem";
import { Button } from "@/components/ui/button";
import { Text14, Text16, Title24 } from "@/components/ui/typography";
import { IconChat, IconTelegram, IconWhatsApp } from "@/components/ui/icon";
import { Separator } from "@/components/ui/separator";

export default function SupportCard() {
  return (
    <div className="flex flex-col items-start gap-2.5 p-5 flex-[1_0_0] rounded-[16px] border border-white/10 bg-support-card-gradient">
      <Title24>Instant Messaging</Title24>
      <Text14 className="text-white/80">
        Reach us quickly via Telegram or WhatsApp.
      </Text14>
      <SupportItem
        icon={<IconChat width={20} height={20} />}
        title="+1 (800) 123-4567"
      />
      <SupportItem
        icon={
          <div className="bg-green border-[4px] border-white w-4 h-4 rounded-full"></div>
        }
        title="Mon–Fri: 9AM–5PM (GMT)"
      />
      <Separator className="bg-white/30" />
      <div className="flex items-start gap-2.5 self-stretch">
        <Button variant="fancy" className="flex-[1_0_0]">
          <IconTelegram width={20} height={20} />
          <Text16>Telegram</Text16>
        </Button>
        <Button variant="green" className="flex-[1_0_0] gap-2">
          <IconWhatsApp width={20} height={20} />
          <Text16>WhatsApp</Text16>
        </Button>
      </div>
    </div>
  );
}
