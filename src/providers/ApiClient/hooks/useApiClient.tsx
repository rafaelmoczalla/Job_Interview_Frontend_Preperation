import { useContext } from "react";
import { ApiClientContext } from "..";


export const useApiClient = () => useContext(ApiClientContext);

