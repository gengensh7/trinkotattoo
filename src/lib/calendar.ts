import dayjs from "dayjs";
import utc from "dayjs/plugin/utc.js";
import timezone from "dayjs/plugin/timezone.js";

dayjs.extend(utc);
dayjs.extend(timezone);

export const EXPERIENCE_START_YEAR = 2019;

export function getCurrentYear() {
  return dayjs().tz("Europe/Chisinau").year();
}
