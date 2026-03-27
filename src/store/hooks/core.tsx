import { useAtomValue } from "jotai";
import { appConfigAtom } from "..";


export const useAppConfig = () => useAtomValue(appConfigAtom)

