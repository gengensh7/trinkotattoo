import { ActionLink } from "./ActionLink";

type BookingLinkProps = {
  text: string;
  className?: string;
};

export function BookingLink({ text, className }: BookingLinkProps) {
  return (
    <ActionLink
      href="https://t.me/TrinkoTattoo"
      text={text}
      className={className}
    />
  );
}
