import { MessageSquareText, PhoneCall, Signal } from "lucide-react";

export const USAGE_KINDS = {
  flow: { label: "流量", icon: Signal, units: ["GB", "MB"] },
  voice: { label: "语音", icon: PhoneCall, units: ["分钟", "时分"] },
  sms: { label: "短信", icon: MessageSquareText, units: ["条"] },
};
