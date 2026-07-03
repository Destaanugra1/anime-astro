import type { HomeResponse } from "../types/home";
import { request } from "./api";

export const getHome = () => 
    request<HomeResponse>("/otakudesu/home");