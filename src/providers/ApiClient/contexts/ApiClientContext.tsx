import { createContext, type Context } from "react";
import axios from "axios";
import type { AxiosInstance } from "axios";


export const ApiClientContext: Context<AxiosInstance> = createContext<AxiosInstance>(axios.create({}));

