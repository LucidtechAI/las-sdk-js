import {
  JSONObject,
  OrderParam,
  PaginationOptions,
  PostprocessConfig,
  PreprocessConfig,
  RequestConfig,
} from './common';
import { DeprecatedLlmVersion, LlmVersion } from './model';

export const PredictionStatusValues = ['pending', 'suceeded', 'failed'] as const;
export type PredictionStatus = (typeof PredictionStatusValues)[number];

/* split: the exported subdocuments are exported separately, each with its fields. filter: they are merged, and exported
   as the fields of a document that isn't split. */
export const SplitModeValues = ['split', 'filter'] as const;
export type SplitMode = (typeof SplitModeValues)[number];

export type SplitClass = {
  name: string;
  description?: string;
};

/* How a document is split into subdocuments, by classifying its pages, and which of them are exported */
export type SplitConfig = {
  classes?: SplitClass[];
  /* The classes of the subdocuments that are exported, and those without a class. Every class without it. */
  keepClasses?: string[];
  llmVersion?: LlmVersion | DeprecatedLlmVersion;
  maxPages?: number;
  /* Only the first, in page order, of the subdocuments that are exported. In mode filter, the kept class's pages of the
     first maxSubdocuments logical documents: those of later documents are among the others. */
  maxSubdocuments?: number;
  minConfidence?: number;
  mode?: SplitMode;
};

/* A logical document within a split document, e.g. one of several invoices scanned together */
export type Subdocument = {
  id: string;
  /* From 0 */
  pages: number[];
  class?: string | null;
  confidence?: number;
};

export type Prediction = {
  /* Id */
  predictionId: string;
  /* Attributes */
  createdBy: string;
  createdTime: Date;
  documentId: string;
  error?: string | null;
  fileUrl: string;
  inferenceTime?: number | null;
  modelId: string;
  postprocessConfig?: PostprocessConfig | null;
  preprocessConfig?: PreprocessConfig | null;
  splitConfig?: SplitConfig | null;
  status: PredictionStatus;
  /* Every subdocument of a prediction with a splitConfig, also those that aren't exported */
  subdocuments?: Subdocument[] | null;
};

export type PredictionList = {
  predictions: Prediction[];
  nextToken?: string | null;
};

export type ListPredictionsOptions = RequestConfig &
  PaginationOptions &
  OrderParam & {
    sortBy?: 'createdTime';
    modelId?: string;
  };
export type GetPredictionOptions = RequestConfig;
export type CreatePredictionOptions = RequestConfig &
  Pick<Prediction, 'documentId' | 'modelId' | 'postprocessConfig' | 'preprocessConfig' | 'splitConfig'> & {
    agentRunId?: string | null;
    /* Respond right away, with the prediction pending, rather than when it's done */
    async?: boolean;
    description?: string | null;
    metadata?: JSONObject;
    name?: string | null;
  };
export type DeletePredictionOptions = RequestConfig;
