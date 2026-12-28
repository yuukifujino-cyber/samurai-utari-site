import type { ComponentType } from "react";
import { AiSuishinshitsuTsukurikata } from "./ai-suishinshitsu-tsukurikata";

/** 記事の slug と本文の対応。 */
export const columnBodies: Record<string, ComponentType> = {
  "ai-suishinshitsu-tsukurikata": AiSuishinshitsuTsukurikata,
};
