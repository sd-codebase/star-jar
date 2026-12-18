import type { AppData } from "@shared/types";
import { RequestError } from "./api";
import { exportJsonData, importJsonData, snapshotAsBackup } from "./store";
import { exportThemes, importThemes } from "./theme";
import { exportPhoneData, importPhoneData, type PhoneBackup } from "@/learn/store";

/** The file: the family (as the server keeps it) plus what only this phone has (play stars, favourites, themes). */
type Backup = AppData & { phone?: PhoneBackup & { themes?: ReturnType<typeof exportThemes> } };

/** Makes the backup text. Needs no internet: a family kept online falls back to what the phone already holds. */
export async function makeBackup() {
  let family: AppData;
  try {
    family = await exportJsonData();
  } catch (e) {
    if (!(e instanceof RequestError && e.code === "offline")) throw e;
    family = snapshotAsBackup();
  }
  const file: Backup = { ...family, phone: { ...exportPhoneData(), themes: exportThemes() } };
  return JSON.stringify(file, null, 2);
}

/** Restores a backup file. A family on the phone needs no internet; one kept online does (it is replaced there too). */
export async function restoreBackup(text: string) {
  const { phone } = ((await importJsonData(text)) as { phone?: Backup["phone"] });
  importPhoneData(phone);
  importThemes(phone?.themes);
}
