import { cookies } from "next/headers";
import { defaultLocale, isLocale, type Locale } from "@/i18n/config";

export async function getLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  const value = cookieStore.get("NEXT_LOCALE")?.value;
  return isLocale(value) ? value : defaultLocale;
}
