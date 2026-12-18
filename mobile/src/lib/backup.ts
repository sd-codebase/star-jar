import type { AppData } from "@shared/types";
import { exportJsonData, importJsonData, useStore } from "./store";
import { syncNow } from "./sync";
import { exportThemes, importThemes } from "./theme";
import { exportPhoneData, importPhoneData, type PhoneBackup } from "@/learn/store";

/** The file: the family plus what only this phone has (play stars, favourites, themes). */
type Backup = AppData & { phone?: PhoneBackup & { themes?: ReturnType<typeof exportThemes> } };

/** Makes the backup text. The family lives on the phone, so this never needs the internet. */
export async function makeBackup() {
  const file: Backup = { ...(await exportJsonData()), phone: { ...exportPhoneData(), themes: exportThemes() } };
  return JSON.stringify(file, null, 2);
}

/** Restores a backup file, also without internet. If the family is saved online, the online copy is replaced next. */
export async function restoreBackup(text: string, pin: string | null) {
  const { phone } = (await importJsonData(text)) as { phone?: Backup["phone"] };
  importPhoneData(phone);
  importThemes(phone?.themes);
  if (useStore.getState().signedIn) void syncNow(true, { reset: true, pin, first: true });
}
