import { modelStudy as base, modelLocaleLabels as baseLabels } from "./modelStudy";
import { modelStudyExtra, modelExtraLocaleLabels } from "./modelStudyExtra";

export const modelStudy = { ...base, ...modelStudyExtra };
export const modelLocaleLabels = { ...baseLabels, ...modelExtraLocaleLabels };
