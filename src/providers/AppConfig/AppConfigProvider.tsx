import type { PropsWithChildren } from "react";
import { useSetAtom } from "jotai";
import { appConfigAtom } from "../../store";
import { appConfig } from "../../config";


export const AppConfigProvider = ({ children }: PropsWithChildren) => {
  const setAppConfig = useSetAtom(appConfigAtom);

  setAppConfig(appConfig);

  return children;
};

