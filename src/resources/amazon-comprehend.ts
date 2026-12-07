import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetBatchDetectEntitiesSchema,
  type XAmzTargetBatchDetectEntities,
} from "../models/xamz-target-batch-detect-entities.js";
import {
  xAmzTargetBatchDetectKeyPhrasesSchema,
  type XAmzTargetBatchDetectKeyPhrases,
} from "../models/xamz-target-batch-detect-key-phrases.js";
import {
  xAmzTargetBatchDetectSentimentSchema,
  type XAmzTargetBatchDetectSentiment,
} from "../models/xamz-target-batch-detect-sentiment.js";
import {
  xAmzTargetBatchDetectSyntaxSchema,
  type XAmzTargetBatchDetectSyntax,
} from "../models/xamz-target-batch-detect-syntax.js";
import {
  xAmzTargetBatchDetectTargetedSentimentSchema,
  type XAmzTargetBatchDetectTargetedSentiment,
} from "../models/xamz-target-batch-detect-targeted-sentiment.js";
import {
  xAmzTargetClassifyDocumentSchema,
  type XAmzTargetClassifyDocument,
} from "../models/xamz-target-classify-document.js";
import {
  xAmzTargetContainsPiiEntitiesSchema,
  type XAmzTargetContainsPiiEntities,
} from "../models/xamz-target-contains-pii-entities.js";
import {
  xAmzTargetCreateDatasetSchema,
  type XAmzTargetCreateDataset,
} from "../models/xamz-target-create-dataset.js";
import {
  xAmzTargetCreateDocumentClassifierSchema,
  type XAmzTargetCreateDocumentClassifier,
} from "../models/xamz-target-create-document-classifier.js";
import {
  xAmzTargetCreateEndpointSchema,
  type XAmzTargetCreateEndpoint,
} from "../models/xamz-target-create-endpoint.js";
import {
  xAmzTargetCreateEntityRecognizerSchema,
  type XAmzTargetCreateEntityRecognizer,
} from "../models/xamz-target-create-entity-recognizer.js";
import {
  xAmzTargetCreateFlywheelSchema,
  type XAmzTargetCreateFlywheel,
} from "../models/xamz-target-create-flywheel.js";
import {
  xAmzTargetDeleteDocumentClassifierSchema,
  type XAmzTargetDeleteDocumentClassifier,
} from "../models/xamz-target-delete-document-classifier.js";
import {
  xAmzTargetDeleteEndpointSchema,
  type XAmzTargetDeleteEndpoint,
} from "../models/xamz-target-delete-endpoint.js";
import {
  xAmzTargetDeleteEntityRecognizerSchema,
  type XAmzTargetDeleteEntityRecognizer,
} from "../models/xamz-target-delete-entity-recognizer.js";
import {
  xAmzTargetDeleteFlywheelSchema,
  type XAmzTargetDeleteFlywheel,
} from "../models/xamz-target-delete-flywheel.js";
import {
  xAmzTargetDeleteResourcePolicySchema,
  type XAmzTargetDeleteResourcePolicy,
} from "../models/xamz-target-delete-resource-policy.js";
import {
  xAmzTargetDescribeDatasetSchema,
  type XAmzTargetDescribeDataset,
} from "../models/xamz-target-describe-dataset.js";
import {
  xAmzTargetDescribeDocumentClassificationJobSchema,
  type XAmzTargetDescribeDocumentClassificationJob,
} from "../models/xamz-target-describe-document-classification-job.js";
import {
  xAmzTargetDescribeDocumentClassifierSchema,
  type XAmzTargetDescribeDocumentClassifier,
} from "../models/xamz-target-describe-document-classifier.js";
import {
  xAmzTargetDescribeDominantLanguageDetectionJobSchema,
  type XAmzTargetDescribeDominantLanguageDetectionJob,
} from "../models/xamz-target-describe-dominant-language-detection-job.js";
import {
  xAmzTargetDescribeEndpointSchema,
  type XAmzTargetDescribeEndpoint,
} from "../models/xamz-target-describe-endpoint.js";
import {
  xAmzTargetDescribeEntitiesDetectionJobSchema,
  type XAmzTargetDescribeEntitiesDetectionJob,
} from "../models/xamz-target-describe-entities-detection-job.js";
import {
  xAmzTargetDescribeEntityRecognizerSchema,
  type XAmzTargetDescribeEntityRecognizer,
} from "../models/xamz-target-describe-entity-recognizer.js";
import {
  xAmzTargetDescribeEventsDetectionJobSchema,
  type XAmzTargetDescribeEventsDetectionJob,
} from "../models/xamz-target-describe-events-detection-job.js";
import {
  xAmzTargetDescribeFlywheelIterationSchema,
  type XAmzTargetDescribeFlywheelIteration,
} from "../models/xamz-target-describe-flywheel-iteration.js";
import {
  xAmzTargetDescribeFlywheelSchema,
  type XAmzTargetDescribeFlywheel,
} from "../models/xamz-target-describe-flywheel.js";
import {
  xAmzTargetDescribeKeyPhrasesDetectionJobSchema,
  type XAmzTargetDescribeKeyPhrasesDetectionJob,
} from "../models/xamz-target-describe-key-phrases-detection-job.js";
import {
  xAmzTargetDescribePiiEntitiesDetectionJobSchema,
  type XAmzTargetDescribePiiEntitiesDetectionJob,
} from "../models/xamz-target-describe-pii-entities-detection-job.js";
import {
  xAmzTargetDescribeResourcePolicySchema,
  type XAmzTargetDescribeResourcePolicy,
} from "../models/xamz-target-describe-resource-policy.js";
import {
  xAmzTargetDescribeSentimentDetectionJobSchema,
  type XAmzTargetDescribeSentimentDetectionJob,
} from "../models/xamz-target-describe-sentiment-detection-job.js";
import {
  xAmzTargetDescribeTargetedSentimentDetectionJobSchema,
  type XAmzTargetDescribeTargetedSentimentDetectionJob,
} from "../models/xamz-target-describe-targeted-sentiment-detection-job.js";
import {
  xAmzTargetDescribeTopicsDetectionJobSchema,
  type XAmzTargetDescribeTopicsDetectionJob,
} from "../models/xamz-target-describe-topics-detection-job.js";
import {
  xAmzTargetDetectDominantLanguageSchema,
  type XAmzTargetDetectDominantLanguage,
} from "../models/xamz-target-detect-dominant-language.js";
import {
  xAmzTargetDetectEntitiesSchema,
  type XAmzTargetDetectEntities,
} from "../models/xamz-target-detect-entities.js";
import {
  xAmzTargetDetectKeyPhrasesSchema,
  type XAmzTargetDetectKeyPhrases,
} from "../models/xamz-target-detect-key-phrases.js";
import {
  xAmzTargetDetectPiiEntitiesSchema,
  type XAmzTargetDetectPiiEntities,
} from "../models/xamz-target-detect-pii-entities.js";
import {
  xAmzTargetDetectSentimentSchema,
  type XAmzTargetDetectSentiment,
} from "../models/xamz-target-detect-sentiment.js";
import {
  xAmzTargetDetectSyntaxSchema,
  type XAmzTargetDetectSyntax,
} from "../models/xamz-target-detect-syntax.js";
import {
  xAmzTargetDetectTargetedSentimentSchema,
  type XAmzTargetDetectTargetedSentiment,
} from "../models/xamz-target-detect-targeted-sentiment.js";
import {
  xAmzTargetImportModelSchema,
  type XAmzTargetImportModel,
} from "../models/xamz-target-import-model.js";
import {
  xAmzTargetListDatasetsSchema,
  type XAmzTargetListDatasets,
} from "../models/xamz-target-list-datasets.js";
import {
  xAmzTargetListDocumentClassificationJobsSchema,
  type XAmzTargetListDocumentClassificationJobs,
} from "../models/xamz-target-list-document-classification-jobs.js";
import {
  xAmzTargetListDocumentClassifierSummariesSchema,
  type XAmzTargetListDocumentClassifierSummaries,
} from "../models/xamz-target-list-document-classifier-summaries.js";
import {
  xAmzTargetListDocumentClassifiersSchema,
  type XAmzTargetListDocumentClassifiers,
} from "../models/xamz-target-list-document-classifiers.js";
import {
  xAmzTargetListDominantLanguageDetectionJobsSchema,
  type XAmzTargetListDominantLanguageDetectionJobs,
} from "../models/xamz-target-list-dominant-language-detection-jobs.js";
import {
  xAmzTargetListEndpointsSchema,
  type XAmzTargetListEndpoints,
} from "../models/xamz-target-list-endpoints.js";
import {
  xAmzTargetListEntitiesDetectionJobsSchema,
  type XAmzTargetListEntitiesDetectionJobs,
} from "../models/xamz-target-list-entities-detection-jobs.js";
import {
  xAmzTargetListEntityRecognizerSummariesSchema,
  type XAmzTargetListEntityRecognizerSummaries,
} from "../models/xamz-target-list-entity-recognizer-summaries.js";
import {
  xAmzTargetListEntityRecognizersSchema,
  type XAmzTargetListEntityRecognizers,
} from "../models/xamz-target-list-entity-recognizers.js";
import {
  xAmzTargetListEventsDetectionJobsSchema,
  type XAmzTargetListEventsDetectionJobs,
} from "../models/xamz-target-list-events-detection-jobs.js";
import {
  xAmzTargetListFlywheelIterationHistorySchema,
  type XAmzTargetListFlywheelIterationHistory,
} from "../models/xamz-target-list-flywheel-iteration-history.js";
import {
  xAmzTargetListFlywheelsSchema,
  type XAmzTargetListFlywheels,
} from "../models/xamz-target-list-flywheels.js";
import {
  xAmzTargetListKeyPhrasesDetectionJobsSchema,
  type XAmzTargetListKeyPhrasesDetectionJobs,
} from "../models/xamz-target-list-key-phrases-detection-jobs.js";
import {
  xAmzTargetListPiiEntitiesDetectionJobsSchema,
  type XAmzTargetListPiiEntitiesDetectionJobs,
} from "../models/xamz-target-list-pii-entities-detection-jobs.js";
import {
  xAmzTargetListSentimentDetectionJobsSchema,
  type XAmzTargetListSentimentDetectionJobs,
} from "../models/xamz-target-list-sentiment-detection-jobs.js";
import {
  xAmzTargetListTagsForResourceSchema,
  type XAmzTargetListTagsForResource,
} from "../models/xamz-target-list-tags-for-resource.js";
import {
  xAmzTargetListTargetedSentimentDetectionJobsSchema,
  type XAmzTargetListTargetedSentimentDetectionJobs,
} from "../models/xamz-target-list-targeted-sentiment-detection-jobs.js";
import {
  xAmzTargetListTopicsDetectionJobsSchema,
  type XAmzTargetListTopicsDetectionJobs,
} from "../models/xamz-target-list-topics-detection-jobs.js";
import {
  xAmzTargetPutResourcePolicySchema,
  type XAmzTargetPutResourcePolicy,
} from "../models/xamz-target-put-resource-policy.js";
import {
  xAmzTargetStartDocumentClassificationJobSchema,
  type XAmzTargetStartDocumentClassificationJob,
} from "../models/xamz-target-start-document-classification-job.js";
import {
  xAmzTargetStartDominantLanguageDetectionJobSchema,
  type XAmzTargetStartDominantLanguageDetectionJob,
} from "../models/xamz-target-start-dominant-language-detection-job.js";
import {
  xAmzTargetStartEntitiesDetectionJobSchema,
  type XAmzTargetStartEntitiesDetectionJob,
} from "../models/xamz-target-start-entities-detection-job.js";
import {
  xAmzTargetStartEventsDetectionJobSchema,
  type XAmzTargetStartEventsDetectionJob,
} from "../models/xamz-target-start-events-detection-job.js";
import {
  xAmzTargetStartFlywheelIterationSchema,
  type XAmzTargetStartFlywheelIteration,
} from "../models/xamz-target-start-flywheel-iteration.js";
import {
  xAmzTargetStartKeyPhrasesDetectionJobSchema,
  type XAmzTargetStartKeyPhrasesDetectionJob,
} from "../models/xamz-target-start-key-phrases-detection-job.js";
import {
  xAmzTargetStartPiiEntitiesDetectionJobSchema,
  type XAmzTargetStartPiiEntitiesDetectionJob,
} from "../models/xamz-target-start-pii-entities-detection-job.js";
import {
  xAmzTargetStartSentimentDetectionJobSchema,
  type XAmzTargetStartSentimentDetectionJob,
} from "../models/xamz-target-start-sentiment-detection-job.js";
import {
  xAmzTargetStartTargetedSentimentDetectionJobSchema,
  type XAmzTargetStartTargetedSentimentDetectionJob,
} from "../models/xamz-target-start-targeted-sentiment-detection-job.js";
import {
  xAmzTargetStartTopicsDetectionJobSchema,
  type XAmzTargetStartTopicsDetectionJob,
} from "../models/xamz-target-start-topics-detection-job.js";
import {
  xAmzTargetStopDominantLanguageDetectionJobSchema,
  type XAmzTargetStopDominantLanguageDetectionJob,
} from "../models/xamz-target-stop-dominant-language-detection-job.js";
import {
  xAmzTargetStopEntitiesDetectionJobSchema,
  type XAmzTargetStopEntitiesDetectionJob,
} from "../models/xamz-target-stop-entities-detection-job.js";
import {
  xAmzTargetStopEventsDetectionJobSchema,
  type XAmzTargetStopEventsDetectionJob,
} from "../models/xamz-target-stop-events-detection-job.js";
import {
  xAmzTargetStopKeyPhrasesDetectionJobSchema,
  type XAmzTargetStopKeyPhrasesDetectionJob,
} from "../models/xamz-target-stop-key-phrases-detection-job.js";
import {
  xAmzTargetStopPiiEntitiesDetectionJobSchema,
  type XAmzTargetStopPiiEntitiesDetectionJob,
} from "../models/xamz-target-stop-pii-entities-detection-job.js";
import {
  xAmzTargetStopSentimentDetectionJobSchema,
  type XAmzTargetStopSentimentDetectionJob,
} from "../models/xamz-target-stop-sentiment-detection-job.js";
import {
  xAmzTargetStopTargetedSentimentDetectionJobSchema,
  type XAmzTargetStopTargetedSentimentDetectionJob,
} from "../models/xamz-target-stop-targeted-sentiment-detection-job.js";
import {
  xAmzTargetStopTrainingDocumentClassifierSchema,
  type XAmzTargetStopTrainingDocumentClassifier,
} from "../models/xamz-target-stop-training-document-classifier.js";
import {
  xAmzTargetStopTrainingEntityRecognizerSchema,
  type XAmzTargetStopTrainingEntityRecognizer,
} from "../models/xamz-target-stop-training-entity-recognizer.js";
import {
  xAmzTargetTagResourceSchema,
  type XAmzTargetTagResource,
} from "../models/xamz-target-tag-resource.js";
import {
  xAmzTargetUntagResourceSchema,
  type XAmzTargetUntagResource,
} from "../models/xamz-target-untag-resource.js";
import {
  xAmzTargetUpdateEndpointSchema,
  type XAmzTargetUpdateEndpoint,
} from "../models/xamz-target-update-endpoint.js";
import {
  xAmzTargetUpdateFlywheelSchema,
  type XAmzTargetUpdateFlywheel,
} from "../models/xamz-target-update-flywheel.js";
import { xAmzTargetSchema, type XAmzTarget } from "../models/xamz-target.js";
import type { Servers } from "../servers.js";

export class AmazonComprehend {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Detect Dominant Language
   *
   * @remarks
   * Determines the dominant language of the input text for a batch of documents. For a list of
   * languages that Amazon Comprehend can detect, see Amazon Comprehend Supported Languages.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.BatchDetectDominantLanguageError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchDetectDominantLanguage(
    request: AmazonComprehend.BatchDetectDominantLanguageRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.BatchDetectDominantLanguageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#BatchDetectDominantLanguage"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.BatchDetectDominantLanguageError,
      },
      options,
    );
  }

  /**
   * Batch Detect Entities
   *
   * @remarks
   * Inspects the text of a batch of documents for named entities and returns information about
   * them. For more information about named entities, see Entities in the Comprehend Developer
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.BatchDetectEntitiesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchDetectEntities(
    request: AmazonComprehend.BatchDetectEntitiesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.BatchDetectEntitiesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#BatchDetectEntities"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetBatchDetectEntitiesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.BatchDetectEntitiesError,
      },
      options,
    );
  }

  /**
   * Batch Detect Key Phrases
   *
   * @remarks
   * Detects the key noun phrases found in a batch of documents.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.BatchDetectKeyPhrasesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchDetectKeyPhrases(
    request: AmazonComprehend.BatchDetectKeyPhrasesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.BatchDetectKeyPhrasesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#BatchDetectKeyPhrases"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetBatchDetectKeyPhrasesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.BatchDetectKeyPhrasesError,
      },
      options,
    );
  }

  /**
   * Batch Detect Sentiment
   *
   * @remarks
   * Inspects a batch of documents and returns an inference of the prevailing sentiment, POSITIVE,
   * NEUTRAL, MIXED, or NEGATIVE, in each one.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.BatchDetectSentimentError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchDetectSentiment(
    request: AmazonComprehend.BatchDetectSentimentRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.BatchDetectSentimentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#BatchDetectSentiment"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetBatchDetectSentimentSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.BatchDetectSentimentError,
      },
      options,
    );
  }

  /**
   * Batch Detect Syntax
   *
   * @remarks
   * Inspects the text of a batch of documents for the syntax and part of speech of the words in the
   * document and returns information about them. For more information, see Syntax in the Comprehend
   * Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.BatchDetectSyntaxError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchDetectSyntax(
    request: AmazonComprehend.BatchDetectSyntaxRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.BatchDetectSyntaxError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#BatchDetectSyntax"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetBatchDetectSyntaxSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.BatchDetectSyntaxError,
      },
      options,
    );
  }

  /**
   * Batch Detect Targeted Sentiment
   *
   * @remarks
   * Inspects a batch of documents and returns a sentiment analysis for each entity identified in
   * the documents. For more information about targeted sentiment, see Targeted sentiment in the
   * Amazon Comprehend Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.BatchDetectTargetedSentimentError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchDetectTargetedSentiment(
    request: AmazonComprehend.BatchDetectTargetedSentimentRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.BatchDetectTargetedSentimentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#BatchDetectTargetedSentiment"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetBatchDetectTargetedSentimentSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.BatchDetectTargetedSentimentError,
      },
      options,
    );
  }

  /**
   * Classify Document
   *
   * @remarks
   * Creates a classification request to analyze a single document in real-time. ClassifyDocument
   * supports the following model types: Custom classifier - a custom model that you have created
   * and trained. For input, you can provide plain text, a single-page document (PDF, Word, or
   * image), or Amazon Textract API output. For more information, see Custom classification in the
   * Amazon Comprehend Developer Guide. Prompt safety classifier - Amazon Comprehend provides a
   * pre-trained model for classifying input prompts for generative AI applications. For input, you
   * provide English plain text input. For prompt safety classification, the response includes only
   * the Classes field. For more information about prompt safety classifiers, see Prompt safety
   * classification in the Amazon Comprehend Developer Guide. If the system detects errors while
   * processing a page in the input document, the API response includes an Errors field that
   * describes the errors. If the system detects a document-level error in your input document, the
   * API returns an InvalidRequestException error response. For details about this exception, see
   * Errors in semi-structured documents in the Comprehend Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.ClassifyDocumentError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  classifyDocument(
    request: AmazonComprehend.ClassifyDocumentRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.ClassifyDocumentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ClassifyDocument"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetClassifyDocumentSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.ClassifyDocumentError,
      },
      options,
    );
  }

  /**
   * Contains Pii Entities
   *
   * @remarks
   * Analyzes input text for the presence of personally identifiable information (PII) and returns
   * the labels of identified PII entity types such as name, address, bank account number, or phone
   * number.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.ContainsPiiEntitiesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  containsPiiEntities(
    request: AmazonComprehend.ContainsPiiEntitiesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.ContainsPiiEntitiesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ContainsPiiEntities"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetContainsPiiEntitiesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.ContainsPiiEntitiesError,
      },
      options,
    );
  }

  /**
   * Create Dataset
   *
   * @remarks
   * Creates a dataset to upload training or test data for a model associated with a flywheel. For
   * more information about datasets, see Flywheel overview in the Amazon Comprehend Developer
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.CreateDatasetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createDataset(
    request: AmazonComprehend.CreateDatasetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.CreateDatasetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateDataset"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateDatasetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.CreateDatasetError,
      },
      options,
    );
  }

  /**
   * Create Document Classifier
   *
   * @remarks
   * Creates a new document classifier that you can use to categorize documents. To create a
   * classifier, you provide a set of training documents that are labeled with the categories that
   * you want to use. For more information, see Training classifier models in the Comprehend
   * Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.CreateDocumentClassifierError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createDocumentClassifier(
    request: AmazonComprehend.CreateDocumentClassifierRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.CreateDocumentClassifierError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateDocumentClassifier"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCreateDocumentClassifierSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.CreateDocumentClassifierError,
      },
      options,
    );
  }

  /**
   * Create Endpoint
   *
   * @remarks
   * Creates a model-specific endpoint for synchronous inference for a previously trained custom
   * model For information about endpoints, see Managing endpoints.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.CreateEndpointError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createEndpoint(
    request: AmazonComprehend.CreateEndpointRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.CreateEndpointError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateEndpoint"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateEndpointSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.CreateEndpointError,
      },
      options,
    );
  }

  /**
   * Create Entity Recognizer
   *
   * @remarks
   * Creates an entity recognizer using submitted files. After your CreateEntityRecognizer request
   * is submitted, you can check job status using the DescribeEntityRecognizer API.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.CreateEntityRecognizerError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createEntityRecognizer(
    request: AmazonComprehend.CreateEntityRecognizerRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.CreateEntityRecognizerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateEntityRecognizer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateEntityRecognizerSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.CreateEntityRecognizerError,
      },
      options,
    );
  }

  /**
   * Create Flywheel
   *
   * @remarks
   * A flywheel is an Amazon Web Services resource that orchestrates the ongoing training of a model
   * for custom classification or custom entity recognition. You can create a flywheel to start with
   * an existing trained model, or Comprehend can create and train a new model. When you create the
   * flywheel, Comprehend creates a data lake in your account. The data lake holds the training data
   * and test data for all versions of the model. To use a flywheel with an existing trained model,
   * you specify the active model version. Comprehend copies the model's training data and test data
   * into the flywheel's data lake. To use the flywheel with a new model, you need to provide a
   * dataset for training data (and optional test data) when you create the flywheel. For more
   * information about flywheels, see Flywheel overview in the Amazon Comprehend Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.CreateFlywheelError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createFlywheel(
    request: AmazonComprehend.CreateFlywheelRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.CreateFlywheelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateFlywheel"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateFlywheelSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.CreateFlywheelError,
      },
      options,
    );
  }

  /**
   * Delete Document Classifier
   *
   * @remarks
   * Deletes a previously created document classifier Only those classifiers that are in terminated
   * states (IN_ERROR, TRAINED) will be deleted. If an active inference job is using the model, a
   * ResourceInUseException will be returned. This is an asynchronous action that puts the
   * classifier into a DELETING state, and it is then removed by a background job. Once removed, the
   * classifier disappears from your account and is no longer available for use.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.DeleteDocumentClassifierError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteDocumentClassifier(
    request: AmazonComprehend.DeleteDocumentClassifierRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.DeleteDocumentClassifierError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteDocumentClassifier"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteDocumentClassifierSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.DeleteDocumentClassifierError,
      },
      options,
    );
  }

  /**
   * Delete Endpoint
   *
   * @remarks
   * Deletes a model-specific endpoint for a previously-trained custom model. All endpoints must be
   * deleted in order for the model to be deleted. For information about endpoints, see Managing
   * endpoints.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.DeleteEndpointError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteEndpoint(
    request: AmazonComprehend.DeleteEndpointRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.DeleteEndpointError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteEndpoint"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteEndpointSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.DeleteEndpointError,
      },
      options,
    );
  }

  /**
   * Delete Entity Recognizer
   *
   * @remarks
   * Deletes an entity recognizer. Only those recognizers that are in terminated states (IN_ERROR,
   * TRAINED) will be deleted. If an active inference job is using the model, a
   * ResourceInUseException will be returned. This is an asynchronous action that puts the
   * recognizer into a DELETING state, and it is then removed by a background job. Once removed, the
   * recognizer disappears from your account and is no longer available for use.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.DeleteEntityRecognizerError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteEntityRecognizer(
    request: AmazonComprehend.DeleteEntityRecognizerRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.DeleteEntityRecognizerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteEntityRecognizer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteEntityRecognizerSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.DeleteEntityRecognizerError,
      },
      options,
    );
  }

  /**
   * Delete Flywheel
   *
   * @remarks
   * Deletes a flywheel. When you delete the flywheel, Amazon Comprehend does not delete the data
   * lake or the model associated with the flywheel. For more information about flywheels, see
   * Flywheel overview in the Amazon Comprehend Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.DeleteFlywheelError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteFlywheel(
    request: AmazonComprehend.DeleteFlywheelRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.DeleteFlywheelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteFlywheel"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteFlywheelSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.DeleteFlywheelError,
      },
      options,
    );
  }

  /**
   * Delete Resource Policy
   *
   * @remarks
   * Deletes a resource-based policy that is attached to a custom model.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.DeleteResourcePolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteResourcePolicy(
    request: AmazonComprehend.DeleteResourcePolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.DeleteResourcePolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteResourcePolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteResourcePolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.DeleteResourcePolicyError,
      },
      options,
    );
  }

  /**
   * Describe Dataset
   *
   * @remarks
   * Returns information about the dataset that you specify. For more information about datasets,
   * see Flywheel overview in the Amazon Comprehend Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.DescribeDatasetError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeDataset(
    request: AmazonComprehend.DescribeDatasetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.DescribeDatasetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeDataset"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeDatasetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.DescribeDatasetError,
      },
      options,
    );
  }

  /**
   * Describe Document Classification Job
   *
   * @remarks
   * Gets the properties associated with a document classification job. Use this operation to get
   * the status of a classification job.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.DescribeDocumentClassificationJobError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeDocumentClassificationJob(
    request: AmazonComprehend.DescribeDocumentClassificationJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.DescribeDocumentClassificationJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeDocumentClassificationJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeDocumentClassificationJobSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.DescribeDocumentClassificationJobError,
      },
      options,
    );
  }

  /**
   * Describe Document Classifier
   *
   * @remarks
   * Gets the properties associated with a document classifier.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.DescribeDocumentClassifierError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeDocumentClassifier(
    request: AmazonComprehend.DescribeDocumentClassifierRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.DescribeDocumentClassifierError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeDocumentClassifier"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeDocumentClassifierSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.DescribeDocumentClassifierError,
      },
      options,
    );
  }

  /**
   * Describe Dominant Language Detection Job
   *
   * @remarks
   * Gets the properties associated with a dominant language detection job. Use this operation to
   * get the status of a detection job.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.DescribeDominantLanguageDetectionJobError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeDominantLanguageDetectionJob(
    request: AmazonComprehend.DescribeDominantLanguageDetectionJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.DescribeDominantLanguageDetectionJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeDominantLanguageDetectionJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeDominantLanguageDetectionJobSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.DescribeDominantLanguageDetectionJobError,
      },
      options,
    );
  }

  /**
   * Describe Endpoint
   *
   * @remarks
   * Gets the properties associated with a specific endpoint. Use this operation to get the status
   * of an endpoint. For information about endpoints, see Managing endpoints.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.DescribeEndpointError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeEndpoint(
    request: AmazonComprehend.DescribeEndpointRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.DescribeEndpointError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeEndpoint"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeEndpointSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.DescribeEndpointError,
      },
      options,
    );
  }

  /**
   * Describe Entities Detection Job
   *
   * @remarks
   * Gets the properties associated with an entities detection job. Use this operation to get the
   * status of a detection job.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.DescribeEntitiesDetectionJobError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeEntitiesDetectionJob(
    request: AmazonComprehend.DescribeEntitiesDetectionJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.DescribeEntitiesDetectionJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeEntitiesDetectionJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeEntitiesDetectionJobSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.DescribeEntitiesDetectionJobError,
      },
      options,
    );
  }

  /**
   * Describe Entity Recognizer
   *
   * @remarks
   * Provides details about an entity recognizer including status, S3 buckets containing training
   * data, recognizer metadata, metrics, and so on.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.DescribeEntityRecognizerError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeEntityRecognizer(
    request: AmazonComprehend.DescribeEntityRecognizerRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.DescribeEntityRecognizerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeEntityRecognizer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeEntityRecognizerSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.DescribeEntityRecognizerError,
      },
      options,
    );
  }

  /**
   * Describe Events Detection Job
   *
   * @remarks
   * Gets the status and details of an events detection job.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.DescribeEventsDetectionJobError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeEventsDetectionJob(
    request: AmazonComprehend.DescribeEventsDetectionJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.DescribeEventsDetectionJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeEventsDetectionJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeEventsDetectionJobSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.DescribeEventsDetectionJobError,
      },
      options,
    );
  }

  /**
   * Describe Flywheel
   *
   * @remarks
   * Provides configuration information about the flywheel. For more information about flywheels,
   * see Flywheel overview in the Amazon Comprehend Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.DescribeFlywheelError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeFlywheel(
    request: AmazonComprehend.DescribeFlywheelRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.DescribeFlywheelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeFlywheel"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeFlywheelSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.DescribeFlywheelError,
      },
      options,
    );
  }

  /**
   * Describe Flywheel Iteration
   *
   * @remarks
   * Retrieve the configuration properties of a flywheel iteration. For more information about
   * flywheels, see Flywheel overview in the Amazon Comprehend Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.DescribeFlywheelIterationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeFlywheelIteration(
    request: AmazonComprehend.DescribeFlywheelIterationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.DescribeFlywheelIterationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeFlywheelIteration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeFlywheelIterationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.DescribeFlywheelIterationError,
      },
      options,
    );
  }

  /**
   * Describe Key Phrases Detection Job
   *
   * @remarks
   * Gets the properties associated with a key phrases detection job. Use this operation to get the
   * status of a detection job.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.DescribeKeyPhrasesDetectionJobError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeKeyPhrasesDetectionJob(
    request: AmazonComprehend.DescribeKeyPhrasesDetectionJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.DescribeKeyPhrasesDetectionJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeKeyPhrasesDetectionJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeKeyPhrasesDetectionJobSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.DescribeKeyPhrasesDetectionJobError,
      },
      options,
    );
  }

  /**
   * Describe Pii Entities Detection Job
   *
   * @remarks
   * Gets the properties associated with a PII entities detection job. For example, you can use this
   * operation to get the job status.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.DescribePiiEntitiesDetectionJobError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describePiiEntitiesDetectionJob(
    request: AmazonComprehend.DescribePiiEntitiesDetectionJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.DescribePiiEntitiesDetectionJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribePiiEntitiesDetectionJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribePiiEntitiesDetectionJobSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.DescribePiiEntitiesDetectionJobError,
      },
      options,
    );
  }

  /**
   * Describe Resource Policy
   *
   * @remarks
   * Gets the details of a resource-based policy that is attached to a custom model, including the
   * JSON body of the policy.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.DescribeResourcePolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeResourcePolicy(
    request: AmazonComprehend.DescribeResourcePolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.DescribeResourcePolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeResourcePolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeResourcePolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.DescribeResourcePolicyError,
      },
      options,
    );
  }

  /**
   * Describe Sentiment Detection Job
   *
   * @remarks
   * Gets the properties associated with a sentiment detection job. Use this operation to get the
   * status of a detection job.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.DescribeSentimentDetectionJobError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeSentimentDetectionJob(
    request: AmazonComprehend.DescribeSentimentDetectionJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.DescribeSentimentDetectionJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeSentimentDetectionJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeSentimentDetectionJobSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.DescribeSentimentDetectionJobError,
      },
      options,
    );
  }

  /**
   * Describe Targeted Sentiment Detection Job
   *
   * @remarks
   * Gets the properties associated with a targeted sentiment detection job. Use this operation to
   * get the status of the job.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.DescribeTargetedSentimentDetectionJobError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeTargetedSentimentDetectionJob(
    request: AmazonComprehend.DescribeTargetedSentimentDetectionJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.DescribeTargetedSentimentDetectionJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeTargetedSentimentDetectionJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeTargetedSentimentDetectionJobSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.DescribeTargetedSentimentDetectionJobError,
      },
      options,
    );
  }

  /**
   * Describe Topics Detection Job
   *
   * @remarks
   * Gets the properties associated with a topic detection job. Use this operation to get the status
   * of a detection job.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.DescribeTopicsDetectionJobError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeTopicsDetectionJob(
    request: AmazonComprehend.DescribeTopicsDetectionJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.DescribeTopicsDetectionJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeTopicsDetectionJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeTopicsDetectionJobSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.DescribeTopicsDetectionJobError,
      },
      options,
    );
  }

  /**
   * Detect Dominant Language
   *
   * @remarks
   * Determines the dominant language of the input text. For a list of languages that Amazon
   * Comprehend can detect, see Amazon Comprehend Supported Languages.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.DetectDominantLanguageError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  detectDominantLanguage(
    request: AmazonComprehend.DetectDominantLanguageRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.DetectDominantLanguageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DetectDominantLanguage"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDetectDominantLanguageSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.DetectDominantLanguageError,
      },
      options,
    );
  }

  /**
   * Detect Entities
   *
   * @remarks
   * Detects named entities in input text when you use the pre-trained model. Detects custom
   * entities if you have a custom entity recognition model. When detecting named entities using the
   * pre-trained model, use plain text as the input. For more information about named entities, see
   * Entities in the Comprehend Developer Guide. When you use a custom entity recognition model, you
   * can input plain text or you can upload a single-page input document (text, PDF, Word, or
   * image). If the system detects errors while processing a page in the input document, the API
   * response includes an entry in Errors for each error. If the system detects a document-level
   * error in your input document, the API returns an InvalidRequestException error response. For
   * details about this exception, see Errors in semi-structured documents in the Comprehend
   * Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.DetectEntitiesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  detectEntities(
    request: AmazonComprehend.DetectEntitiesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.DetectEntitiesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DetectEntities"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDetectEntitiesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.DetectEntitiesError,
      },
      options,
    );
  }

  /**
   * Detect Key Phrases
   *
   * @remarks
   * Detects the key noun phrases found in the text.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.DetectKeyPhrasesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  detectKeyPhrases(
    request: AmazonComprehend.DetectKeyPhrasesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.DetectKeyPhrasesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DetectKeyPhrases"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDetectKeyPhrasesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.DetectKeyPhrasesError,
      },
      options,
    );
  }

  /**
   * Detect Pii Entities
   *
   * @remarks
   * Inspects the input text for entities that contain personally identifiable information (PII) and
   * returns information about them.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.DetectPiiEntitiesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  detectPiiEntities(
    request: AmazonComprehend.DetectPiiEntitiesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.DetectPiiEntitiesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DetectPiiEntities"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDetectPiiEntitiesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.DetectPiiEntitiesError,
      },
      options,
    );
  }

  /**
   * Detect Sentiment
   *
   * @remarks
   * Inspects text and returns an inference of the prevailing sentiment (POSITIVE, NEUTRAL, MIXED,
   * or NEGATIVE).
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.DetectSentimentError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  detectSentiment(
    request: AmazonComprehend.DetectSentimentRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.DetectSentimentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DetectSentiment"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDetectSentimentSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.DetectSentimentError,
      },
      options,
    );
  }

  /**
   * Detect Syntax
   *
   * @remarks
   * Inspects text for syntax and the part of speech of words in the document. For more information,
   * see Syntax in the Comprehend Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.DetectSyntaxError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  detectSyntax(
    request: AmazonComprehend.DetectSyntaxRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.DetectSyntaxError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DetectSyntax"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDetectSyntaxSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.DetectSyntaxError,
      },
      options,
    );
  }

  /**
   * Detect Targeted Sentiment
   *
   * @remarks
   * Inspects the input text and returns a sentiment analysis for each entity identified in the
   * text. For more information about targeted sentiment, see Targeted sentiment in the Amazon
   * Comprehend Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.DetectTargetedSentimentError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  detectTargetedSentiment(
    request: AmazonComprehend.DetectTargetedSentimentRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.DetectTargetedSentimentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DetectTargetedSentiment"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDetectTargetedSentimentSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.DetectTargetedSentimentError,
      },
      options,
    );
  }

  /**
   * Import Model
   *
   * @remarks
   * Creates a new custom model that replicates a source custom model that you import. The source
   * model can be in your Amazon Web Services account or another one. If the source model is in
   * another Amazon Web Services account, then it must have a resource-based policy that authorizes
   * you to import it. The source model must be in the same Amazon Web Services Region that you're
   * using when you import. You can't import a model that's in a different Region.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.ImportModelError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  importModel(
    request: AmazonComprehend.ImportModelRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.ImportModelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ImportModel"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetImportModelSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.ImportModelError,
      },
      options,
    );
  }

  /**
   * List Datasets
   *
   * @remarks
   * List the datasets that you have configured in this Region. For more information about datasets,
   * see Flywheel overview in the Amazon Comprehend Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.ListDatasetsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDatasets(
    request: AmazonComprehend.ListDatasetsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.ListDatasetsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListDatasets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListDatasetsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.ListDatasetsError,
      },
      options,
    );
  }

  /**
   * List Document Classification Jobs
   *
   * @remarks
   * Gets a list of the documentation classification jobs that you have submitted.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.ListDocumentClassificationJobsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDocumentClassificationJobs(
    request: AmazonComprehend.ListDocumentClassificationJobsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.ListDocumentClassificationJobsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListDocumentClassificationJobs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListDocumentClassificationJobsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.ListDocumentClassificationJobsError,
      },
      options,
    );
  }

  /**
   * List Document Classifier Summaries
   *
   * @remarks
   * Gets a list of summaries of the document classifiers that you have created
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.ListDocumentClassifierSummariesError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDocumentClassifierSummaries(
    request: AmazonComprehend.ListDocumentClassifierSummariesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.ListDocumentClassifierSummariesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListDocumentClassifierSummaries"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListDocumentClassifierSummariesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.ListDocumentClassifierSummariesError,
      },
      options,
    );
  }

  /**
   * List Document Classifiers
   *
   * @remarks
   * Gets a list of the document classifiers that you have created.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.ListDocumentClassifiersError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDocumentClassifiers(
    request: AmazonComprehend.ListDocumentClassifiersRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.ListDocumentClassifiersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListDocumentClassifiers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListDocumentClassifiersSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.ListDocumentClassifiersError,
      },
      options,
    );
  }

  /**
   * List Dominant Language Detection Jobs
   *
   * @remarks
   * Gets a list of the dominant language detection jobs that you have submitted.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.ListDominantLanguageDetectionJobsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDominantLanguageDetectionJobs(
    request: AmazonComprehend.ListDominantLanguageDetectionJobsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.ListDominantLanguageDetectionJobsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListDominantLanguageDetectionJobs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListDominantLanguageDetectionJobsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.ListDominantLanguageDetectionJobsError,
      },
      options,
    );
  }

  /**
   * List Endpoints
   *
   * @remarks
   * Gets a list of all existing endpoints that you've created. For information about endpoints, see
   * Managing endpoints.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.ListEndpointsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listEndpoints(
    request: AmazonComprehend.ListEndpointsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.ListEndpointsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListEndpoints"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListEndpointsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.ListEndpointsError,
      },
      options,
    );
  }

  /**
   * List Entities Detection Jobs
   *
   * @remarks
   * Gets a list of the entity detection jobs that you have submitted.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.ListEntitiesDetectionJobsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listEntitiesDetectionJobs(
    request: AmazonComprehend.ListEntitiesDetectionJobsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.ListEntitiesDetectionJobsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListEntitiesDetectionJobs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListEntitiesDetectionJobsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.ListEntitiesDetectionJobsError,
      },
      options,
    );
  }

  /**
   * List Entity Recognizer Summaries
   *
   * @remarks
   * Gets a list of summaries for the entity recognizers that you have created.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.ListEntityRecognizerSummariesError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listEntityRecognizerSummaries(
    request: AmazonComprehend.ListEntityRecognizerSummariesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.ListEntityRecognizerSummariesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListEntityRecognizerSummaries"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListEntityRecognizerSummariesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.ListEntityRecognizerSummariesError,
      },
      options,
    );
  }

  /**
   * List Entity Recognizers
   *
   * @remarks
   * Gets a list of the properties of all entity recognizers that you created, including recognizers
   * currently in training. Allows you to filter the list of recognizers based on criteria such as
   * status and submission time. This call returns up to 500 entity recognizers in the list, with a
   * default number of 100 recognizers in the list. The results of this list are not in any
   * particular order. Please get the list and sort locally if needed.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.ListEntityRecognizersError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listEntityRecognizers(
    request: AmazonComprehend.ListEntityRecognizersRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.ListEntityRecognizersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListEntityRecognizers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListEntityRecognizersSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.ListEntityRecognizersError,
      },
      options,
    );
  }

  /**
   * List Events Detection Jobs
   *
   * @remarks
   * Gets a list of the events detection jobs that you have submitted.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.ListEventsDetectionJobsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listEventsDetectionJobs(
    request: AmazonComprehend.ListEventsDetectionJobsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.ListEventsDetectionJobsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListEventsDetectionJobs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListEventsDetectionJobsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.ListEventsDetectionJobsError,
      },
      options,
    );
  }

  /**
   * List Flywheel Iteration History
   *
   * @remarks
   * Information about the history of a flywheel iteration. For more information about flywheels,
   * see Flywheel overview in the Amazon Comprehend Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.ListFlywheelIterationHistoryError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listFlywheelIterationHistory(
    request: AmazonComprehend.ListFlywheelIterationHistoryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.ListFlywheelIterationHistoryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListFlywheelIterationHistory"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListFlywheelIterationHistorySchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.ListFlywheelIterationHistoryError,
      },
      options,
    );
  }

  /**
   * List Flywheels
   *
   * @remarks
   * Gets a list of the flywheels that you have created.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.ListFlywheelsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listFlywheels(
    request: AmazonComprehend.ListFlywheelsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.ListFlywheelsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListFlywheels"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListFlywheelsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.ListFlywheelsError,
      },
      options,
    );
  }

  /**
   * List Key Phrases Detection Jobs
   *
   * @remarks
   * Get a list of key phrase detection jobs that you have submitted.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.ListKeyPhrasesDetectionJobsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listKeyPhrasesDetectionJobs(
    request: AmazonComprehend.ListKeyPhrasesDetectionJobsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.ListKeyPhrasesDetectionJobsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListKeyPhrasesDetectionJobs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListKeyPhrasesDetectionJobsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.ListKeyPhrasesDetectionJobsError,
      },
      options,
    );
  }

  /**
   * List Pii Entities Detection Jobs
   *
   * @remarks
   * Gets a list of the PII entity detection jobs that you have submitted.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.ListPiiEntitiesDetectionJobsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listPiiEntitiesDetectionJobs(
    request: AmazonComprehend.ListPiiEntitiesDetectionJobsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.ListPiiEntitiesDetectionJobsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListPiiEntitiesDetectionJobs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListPiiEntitiesDetectionJobsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.ListPiiEntitiesDetectionJobsError,
      },
      options,
    );
  }

  /**
   * List Sentiment Detection Jobs
   *
   * @remarks
   * Gets a list of sentiment detection jobs that you have submitted.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.ListSentimentDetectionJobsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listSentimentDetectionJobs(
    request: AmazonComprehend.ListSentimentDetectionJobsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.ListSentimentDetectionJobsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListSentimentDetectionJobs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListSentimentDetectionJobsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.ListSentimentDetectionJobsError,
      },
      options,
    );
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * Lists all tags associated with a given Amazon Comprehend resource.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.ListTagsForResourceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listTagsForResource(
    request: AmazonComprehend.ListTagsForResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.ListTagsForResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListTagsForResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListTagsForResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.ListTagsForResourceError,
      },
      options,
    );
  }

  /**
   * List Targeted Sentiment Detection Jobs
   *
   * @remarks
   * Gets a list of targeted sentiment detection jobs that you have submitted.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.ListTargetedSentimentDetectionJobsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listTargetedSentimentDetectionJobs(
    request: AmazonComprehend.ListTargetedSentimentDetectionJobsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.ListTargetedSentimentDetectionJobsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListTargetedSentimentDetectionJobs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListTargetedSentimentDetectionJobsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.ListTargetedSentimentDetectionJobsError,
      },
      options,
    );
  }

  /**
   * List Topics Detection Jobs
   *
   * @remarks
   * Gets a list of the topic detection jobs that you have submitted.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.ListTopicsDetectionJobsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listTopicsDetectionJobs(
    request: AmazonComprehend.ListTopicsDetectionJobsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.ListTopicsDetectionJobsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListTopicsDetectionJobs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListTopicsDetectionJobsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.ListTopicsDetectionJobsError,
      },
      options,
    );
  }

  /**
   * Put Resource Policy
   *
   * @remarks
   * Attaches a resource-based policy to a custom model. You can use this policy to authorize an
   * entity in another Amazon Web Services account to import the custom model, which replicates it
   * in Amazon Comprehend in their account.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.PutResourcePolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putResourcePolicy(
    request: AmazonComprehend.PutResourcePolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.PutResourcePolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutResourcePolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutResourcePolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.PutResourcePolicyError,
      },
      options,
    );
  }

  /**
   * Start Document Classification Job
   *
   * @remarks
   * Starts an asynchronous document classification job using a custom classification model. Use the
   * DescribeDocumentClassificationJob operation to track the progress of the job.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.StartDocumentClassificationJobError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startDocumentClassificationJob(
    request: AmazonComprehend.StartDocumentClassificationJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.StartDocumentClassificationJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartDocumentClassificationJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStartDocumentClassificationJobSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.StartDocumentClassificationJobError,
      },
      options,
    );
  }

  /**
   * Start Dominant Language Detection Job
   *
   * @remarks
   * Starts an asynchronous dominant language detection job for a collection of documents. Use the
   * operation to track the status of a job.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.StartDominantLanguageDetectionJobError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startDominantLanguageDetectionJob(
    request: AmazonComprehend.StartDominantLanguageDetectionJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.StartDominantLanguageDetectionJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartDominantLanguageDetectionJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStartDominantLanguageDetectionJobSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.StartDominantLanguageDetectionJobError,
      },
      options,
    );
  }

  /**
   * Start Entities Detection Job
   *
   * @remarks
   * Starts an asynchronous entity detection job for a collection of documents. Use the operation to
   * track the status of a job. This API can be used for either standard entity detection or custom
   * entity recognition. In order to be used for custom entity recognition, the optional
   * EntityRecognizerArn must be used in order to provide access to the recognizer being used to
   * detect the custom entity.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.StartEntitiesDetectionJobError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startEntitiesDetectionJob(
    request: AmazonComprehend.StartEntitiesDetectionJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.StartEntitiesDetectionJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartEntitiesDetectionJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStartEntitiesDetectionJobSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.StartEntitiesDetectionJobError,
      },
      options,
    );
  }

  /**
   * Start Events Detection Job
   *
   * @remarks
   * Starts an asynchronous event detection job for a collection of documents.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.StartEventsDetectionJobError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startEventsDetectionJob(
    request: AmazonComprehend.StartEventsDetectionJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.StartEventsDetectionJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartEventsDetectionJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStartEventsDetectionJobSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.StartEventsDetectionJobError,
      },
      options,
    );
  }

  /**
   * Start Flywheel Iteration
   *
   * @remarks
   * Start the flywheel iteration.This operation uses any new datasets to train a new model version.
   * For more information about flywheels, see Flywheel overview in the Amazon Comprehend Developer
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.StartFlywheelIterationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startFlywheelIteration(
    request: AmazonComprehend.StartFlywheelIterationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.StartFlywheelIterationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartFlywheelIteration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStartFlywheelIterationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.StartFlywheelIterationError,
      },
      options,
    );
  }

  /**
   * Start Key Phrases Detection Job
   *
   * @remarks
   * Starts an asynchronous key phrase detection job for a collection of documents. Use the
   * operation to track the status of a job.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.StartKeyPhrasesDetectionJobError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startKeyPhrasesDetectionJob(
    request: AmazonComprehend.StartKeyPhrasesDetectionJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.StartKeyPhrasesDetectionJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartKeyPhrasesDetectionJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStartKeyPhrasesDetectionJobSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.StartKeyPhrasesDetectionJobError,
      },
      options,
    );
  }

  /**
   * Start Pii Entities Detection Job
   *
   * @remarks
   * Starts an asynchronous PII entity detection job for a collection of documents.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.StartPiiEntitiesDetectionJobError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startPiiEntitiesDetectionJob(
    request: AmazonComprehend.StartPiiEntitiesDetectionJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.StartPiiEntitiesDetectionJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartPiiEntitiesDetectionJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStartPiiEntitiesDetectionJobSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.StartPiiEntitiesDetectionJobError,
      },
      options,
    );
  }

  /**
   * Start Sentiment Detection Job
   *
   * @remarks
   * Starts an asynchronous sentiment detection job for a collection of documents. Use the operation
   * to track the status of a job.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.StartSentimentDetectionJobError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startSentimentDetectionJob(
    request: AmazonComprehend.StartSentimentDetectionJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.StartSentimentDetectionJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartSentimentDetectionJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStartSentimentDetectionJobSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.StartSentimentDetectionJobError,
      },
      options,
    );
  }

  /**
   * Start Targeted Sentiment Detection Job
   *
   * @remarks
   * Starts an asynchronous targeted sentiment detection job for a collection of documents. Use the
   * DescribeTargetedSentimentDetectionJob operation to track the status of a job.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.StartTargetedSentimentDetectionJobError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startTargetedSentimentDetectionJob(
    request: AmazonComprehend.StartTargetedSentimentDetectionJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.StartTargetedSentimentDetectionJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartTargetedSentimentDetectionJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStartTargetedSentimentDetectionJobSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.StartTargetedSentimentDetectionJobError,
      },
      options,
    );
  }

  /**
   * Start Topics Detection Job
   *
   * @remarks
   * Starts an asynchronous topic detection job. Use the DescribeTopicDetectionJob operation to
   * track the status of a job.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.StartTopicsDetectionJobError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startTopicsDetectionJob(
    request: AmazonComprehend.StartTopicsDetectionJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.StartTopicsDetectionJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartTopicsDetectionJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStartTopicsDetectionJobSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.StartTopicsDetectionJobError,
      },
      options,
    );
  }

  /**
   * Stop Dominant Language Detection Job
   *
   * @remarks
   * Stops a dominant language detection job in progress. If the job state is IN_PROGRESS the job is
   * marked for termination and put into the STOP_REQUESTED state. If the job completes before it
   * can be stopped, it is put into the COMPLETED state; otherwise the job is stopped and put into
   * the STOPPED state. If the job is in the COMPLETED or FAILED state when you call the
   * StopDominantLanguageDetectionJob operation, the operation returns a 400 Internal Request
   * Exception. When a job is stopped, any documents already processed are written to the output
   * location.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.StopDominantLanguageDetectionJobError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopDominantLanguageDetectionJob(
    request: AmazonComprehend.StopDominantLanguageDetectionJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.StopDominantLanguageDetectionJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StopDominantLanguageDetectionJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStopDominantLanguageDetectionJobSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.StopDominantLanguageDetectionJobError,
      },
      options,
    );
  }

  /**
   * Stop Entities Detection Job
   *
   * @remarks
   * Stops an entities detection job in progress. If the job state is IN_PROGRESS the job is marked
   * for termination and put into the STOP_REQUESTED state. If the job completes before it can be
   * stopped, it is put into the COMPLETED state; otherwise the job is stopped and put into the
   * STOPPED state. If the job is in the COMPLETED or FAILED state when you call the
   * StopDominantLanguageDetectionJob operation, the operation returns a 400 Internal Request
   * Exception. When a job is stopped, any documents already processed are written to the output
   * location.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.StopEntitiesDetectionJobError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopEntitiesDetectionJob(
    request: AmazonComprehend.StopEntitiesDetectionJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.StopEntitiesDetectionJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StopEntitiesDetectionJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStopEntitiesDetectionJobSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.StopEntitiesDetectionJobError,
      },
      options,
    );
  }

  /**
   * Stop Events Detection Job
   *
   * @remarks
   * Stops an events detection job in progress.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.StopEventsDetectionJobError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopEventsDetectionJob(
    request: AmazonComprehend.StopEventsDetectionJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.StopEventsDetectionJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StopEventsDetectionJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStopEventsDetectionJobSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.StopEventsDetectionJobError,
      },
      options,
    );
  }

  /**
   * Stop Key Phrases Detection Job
   *
   * @remarks
   * Stops a key phrases detection job in progress. If the job state is IN_PROGRESS the job is
   * marked for termination and put into the STOP_REQUESTED state. If the job completes before it
   * can be stopped, it is put into the COMPLETED state; otherwise the job is stopped and put into
   * the STOPPED state. If the job is in the COMPLETED or FAILED state when you call the
   * StopDominantLanguageDetectionJob operation, the operation returns a 400 Internal Request
   * Exception. When a job is stopped, any documents already processed are written to the output
   * location.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.StopKeyPhrasesDetectionJobError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopKeyPhrasesDetectionJob(
    request: AmazonComprehend.StopKeyPhrasesDetectionJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.StopKeyPhrasesDetectionJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StopKeyPhrasesDetectionJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStopKeyPhrasesDetectionJobSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.StopKeyPhrasesDetectionJobError,
      },
      options,
    );
  }

  /**
   * Stop Pii Entities Detection Job
   *
   * @remarks
   * Stops a PII entities detection job in progress.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.StopPiiEntitiesDetectionJobError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopPiiEntitiesDetectionJob(
    request: AmazonComprehend.StopPiiEntitiesDetectionJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.StopPiiEntitiesDetectionJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StopPiiEntitiesDetectionJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStopPiiEntitiesDetectionJobSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.StopPiiEntitiesDetectionJobError,
      },
      options,
    );
  }

  /**
   * Stop Sentiment Detection Job
   *
   * @remarks
   * Stops a sentiment detection job in progress. If the job state is IN_PROGRESS, the job is marked
   * for termination and put into the STOP_REQUESTED state. If the job completes before it can be
   * stopped, it is put into the COMPLETED state; otherwise the job is be stopped and put into the
   * STOPPED state. If the job is in the COMPLETED or FAILED state when you call the
   * StopDominantLanguageDetectionJob operation, the operation returns a 400 Internal Request
   * Exception. When a job is stopped, any documents already processed are written to the output
   * location.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.StopSentimentDetectionJobError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopSentimentDetectionJob(
    request: AmazonComprehend.StopSentimentDetectionJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.StopSentimentDetectionJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StopSentimentDetectionJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStopSentimentDetectionJobSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.StopSentimentDetectionJobError,
      },
      options,
    );
  }

  /**
   * Stop Targeted Sentiment Detection Job
   *
   * @remarks
   * Stops a targeted sentiment detection job in progress. If the job state is IN_PROGRESS, the job
   * is marked for termination and put into the STOP_REQUESTED state. If the job completes before it
   * can be stopped, it is put into the COMPLETED state; otherwise the job is be stopped and put
   * into the STOPPED state. If the job is in the COMPLETED or FAILED state when you call the
   * StopDominantLanguageDetectionJob operation, the operation returns a 400 Internal Request
   * Exception. When a job is stopped, any documents already processed are written to the output
   * location.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.StopTargetedSentimentDetectionJobError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopTargetedSentimentDetectionJob(
    request: AmazonComprehend.StopTargetedSentimentDetectionJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.StopTargetedSentimentDetectionJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StopTargetedSentimentDetectionJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStopTargetedSentimentDetectionJobSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.StopTargetedSentimentDetectionJobError,
      },
      options,
    );
  }

  /**
   * Stop Training Document Classifier
   *
   * @remarks
   * Stops a document classifier training job while in progress. If the training job state is
   * TRAINING, the job is marked for termination and put into the STOP_REQUESTED state. If the
   * training job completes before it can be stopped, it is put into the TRAINED; otherwise the
   * training job is stopped and put into the STOPPED state and the service sends back an HTTP 200
   * response with an empty HTTP body.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.StopTrainingDocumentClassifierError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopTrainingDocumentClassifier(
    request: AmazonComprehend.StopTrainingDocumentClassifierRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.StopTrainingDocumentClassifierError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StopTrainingDocumentClassifier"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStopTrainingDocumentClassifierSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.StopTrainingDocumentClassifierError,
      },
      options,
    );
  }

  /**
   * Stop Training Entity Recognizer
   *
   * @remarks
   * Stops an entity recognizer training job while in progress. If the training job state is
   * TRAINING, the job is marked for termination and put into the STOP_REQUESTED state. If the
   * training job completes before it can be stopped, it is put into the TRAINED; otherwise the
   * training job is stopped and putted into the STOPPED state and the service sends back an HTTP
   * 200 response with an empty HTTP body.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.StopTrainingEntityRecognizerError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopTrainingEntityRecognizer(
    request: AmazonComprehend.StopTrainingEntityRecognizerRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.StopTrainingEntityRecognizerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StopTrainingEntityRecognizer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStopTrainingEntityRecognizerSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.StopTrainingEntityRecognizerError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Associates a specific tag with an Amazon Comprehend resource. A tag is a key-value pair that
   * adds as a metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as
   * the key might be added to a resource to indicate its use by the sales department.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.TagResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  tagResource(
    request: AmazonComprehend.TagResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.TagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#TagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetTagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.TagResourceError,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Removes a specific tag associated with an Amazon Comprehend resource.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.UntagResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  untagResource(
    request: AmazonComprehend.UntagResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.UntagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UntagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUntagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.UntagResourceError,
      },
      options,
    );
  }

  /**
   * Update Endpoint
   *
   * @remarks
   * Updates information about the specified endpoint. For information about endpoints, see Managing
   * endpoints.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.UpdateEndpointError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateEndpoint(
    request: AmazonComprehend.UpdateEndpointRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.UpdateEndpointError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateEndpoint"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateEndpointSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.UpdateEndpointError,
      },
      options,
    );
  }

  /**
   * Update Flywheel
   *
   * @remarks
   * Update the configuration information for an existing flywheel.
   *
   * @returns Success
   *
   * @throws {@link AmazonComprehend.UpdateFlywheelError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComprehendError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateFlywheel(
    request: AmazonComprehend.UpdateFlywheelRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonComprehend.UpdateFlywheelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateFlywheel"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateFlywheelSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonComprehend.UpdateFlywheelError,
      },
      options,
    );
  }
}

export namespace AmazonComprehend {
  export type BatchDetectDominantLanguageRequestParams = {
    xAmzTarget: XAmzTarget;
  };

  export class BatchDetectDominantLanguageError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<BatchDetectDominantLanguageError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type BatchDetectEntitiesRequestParams = {
    xAmzTarget: XAmzTargetBatchDetectEntities;
  };

  export class BatchDetectEntitiesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<BatchDetectEntitiesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type BatchDetectKeyPhrasesRequestParams = {
    xAmzTarget: XAmzTargetBatchDetectKeyPhrases;
  };

  export class BatchDetectKeyPhrasesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<BatchDetectKeyPhrasesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type BatchDetectSentimentRequestParams = {
    xAmzTarget: XAmzTargetBatchDetectSentiment;
  };

  export class BatchDetectSentimentError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<BatchDetectSentimentError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type BatchDetectSyntaxRequestParams = {
    xAmzTarget: XAmzTargetBatchDetectSyntax;
  };

  export class BatchDetectSyntaxError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<BatchDetectSyntaxError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type BatchDetectTargetedSentimentRequestParams = {
    xAmzTarget: XAmzTargetBatchDetectTargetedSentiment;
  };

  export class BatchDetectTargetedSentimentError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<BatchDetectTargetedSentimentError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ClassifyDocumentRequestParams = {
    xAmzTarget: XAmzTargetClassifyDocument;
  };

  export class ClassifyDocumentError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ClassifyDocumentError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ContainsPiiEntitiesRequestParams = {
    xAmzTarget: XAmzTargetContainsPiiEntities;
  };

  export class ContainsPiiEntitiesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ContainsPiiEntitiesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CreateDatasetRequestParams = {
    xAmzTarget: XAmzTargetCreateDataset;
  };

  export class CreateDatasetError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDatasetError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type CreateDocumentClassifierRequestParams = {
    xAmzTarget: XAmzTargetCreateDocumentClassifier;
  };

  export class CreateDocumentClassifierError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDocumentClassifierError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type CreateEndpointRequestParams = {
    xAmzTarget: XAmzTargetCreateEndpoint;
  };

  export class CreateEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateEndpointError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type CreateEntityRecognizerRequestParams = {
    xAmzTarget: XAmzTargetCreateEntityRecognizer;
  };

  export class CreateEntityRecognizerError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateEntityRecognizerError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type CreateFlywheelRequestParams = {
    xAmzTarget: XAmzTargetCreateFlywheel;
  };

  export class CreateFlywheelError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateFlywheelError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DeleteDocumentClassifierRequestParams = {
    xAmzTarget: XAmzTargetDeleteDocumentClassifier;
  };

  export class DeleteDocumentClassifierError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDocumentClassifierError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DeleteEndpointRequestParams = {
    xAmzTarget: XAmzTargetDeleteEndpoint;
  };

  export class DeleteEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteEndpointError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DeleteEntityRecognizerRequestParams = {
    xAmzTarget: XAmzTargetDeleteEntityRecognizer;
  };

  export class DeleteEntityRecognizerError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteEntityRecognizerError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DeleteFlywheelRequestParams = {
    xAmzTarget: XAmzTargetDeleteFlywheel;
  };

  export class DeleteFlywheelError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteFlywheelError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DeleteResourcePolicyRequestParams = {
    xAmzTarget: XAmzTargetDeleteResourcePolicy;
  };

  export class DeleteResourcePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteResourcePolicyError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DescribeDatasetRequestParams = {
    xAmzTarget: XAmzTargetDescribeDataset;
  };

  export class DescribeDatasetError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDatasetError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DescribeDocumentClassificationJobRequestParams = {
    xAmzTarget: XAmzTargetDescribeDocumentClassificationJob;
  };

  export class DescribeDocumentClassificationJobError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDocumentClassificationJobError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DescribeDocumentClassifierRequestParams = {
    xAmzTarget: XAmzTargetDescribeDocumentClassifier;
  };

  export class DescribeDocumentClassifierError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDocumentClassifierError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DescribeDominantLanguageDetectionJobRequestParams = {
    xAmzTarget: XAmzTargetDescribeDominantLanguageDetectionJob;
  };

  export class DescribeDominantLanguageDetectionJobError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDominantLanguageDetectionJobError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DescribeEndpointRequestParams = {
    xAmzTarget: XAmzTargetDescribeEndpoint;
  };

  export class DescribeEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeEndpointError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DescribeEntitiesDetectionJobRequestParams = {
    xAmzTarget: XAmzTargetDescribeEntitiesDetectionJob;
  };

  export class DescribeEntitiesDetectionJobError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeEntitiesDetectionJobError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DescribeEntityRecognizerRequestParams = {
    xAmzTarget: XAmzTargetDescribeEntityRecognizer;
  };

  export class DescribeEntityRecognizerError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeEntityRecognizerError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DescribeEventsDetectionJobRequestParams = {
    xAmzTarget: XAmzTargetDescribeEventsDetectionJob;
  };

  export class DescribeEventsDetectionJobError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeEventsDetectionJobError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DescribeFlywheelRequestParams = {
    xAmzTarget: XAmzTargetDescribeFlywheel;
  };

  export class DescribeFlywheelError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeFlywheelError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DescribeFlywheelIterationRequestParams = {
    xAmzTarget: XAmzTargetDescribeFlywheelIteration;
  };

  export class DescribeFlywheelIterationError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeFlywheelIterationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DescribeKeyPhrasesDetectionJobRequestParams = {
    xAmzTarget: XAmzTargetDescribeKeyPhrasesDetectionJob;
  };

  export class DescribeKeyPhrasesDetectionJobError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeKeyPhrasesDetectionJobError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DescribePiiEntitiesDetectionJobRequestParams = {
    xAmzTarget: XAmzTargetDescribePiiEntitiesDetectionJob;
  };

  export class DescribePiiEntitiesDetectionJobError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribePiiEntitiesDetectionJobError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DescribeResourcePolicyRequestParams = {
    xAmzTarget: XAmzTargetDescribeResourcePolicy;
  };

  export class DescribeResourcePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeResourcePolicyError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DescribeSentimentDetectionJobRequestParams = {
    xAmzTarget: XAmzTargetDescribeSentimentDetectionJob;
  };

  export class DescribeSentimentDetectionJobError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeSentimentDetectionJobError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DescribeTargetedSentimentDetectionJobRequestParams = {
    xAmzTarget: XAmzTargetDescribeTargetedSentimentDetectionJob;
  };

  export class DescribeTargetedSentimentDetectionJobError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeTargetedSentimentDetectionJobError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DescribeTopicsDetectionJobRequestParams = {
    xAmzTarget: XAmzTargetDescribeTopicsDetectionJob;
  };

  export class DescribeTopicsDetectionJobError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeTopicsDetectionJobError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DetectDominantLanguageRequestParams = {
    xAmzTarget: XAmzTargetDetectDominantLanguage;
  };

  export class DetectDominantLanguageError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DetectDominantLanguageError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DetectEntitiesRequestParams = {
    xAmzTarget: XAmzTargetDetectEntities;
  };

  export class DetectEntitiesError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DetectEntitiesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DetectKeyPhrasesRequestParams = {
    xAmzTarget: XAmzTargetDetectKeyPhrases;
  };

  export class DetectKeyPhrasesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DetectKeyPhrasesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DetectPiiEntitiesRequestParams = {
    xAmzTarget: XAmzTargetDetectPiiEntities;
  };

  export class DetectPiiEntitiesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DetectPiiEntitiesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DetectSentimentRequestParams = {
    xAmzTarget: XAmzTargetDetectSentiment;
  };

  export class DetectSentimentError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DetectSentimentError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DetectSyntaxRequestParams = {
    xAmzTarget: XAmzTargetDetectSyntax;
  };

  export class DetectSyntaxError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DetectSyntaxError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DetectTargetedSentimentRequestParams = {
    xAmzTarget: XAmzTargetDetectTargetedSentiment;
  };

  export class DetectTargetedSentimentError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DetectTargetedSentimentError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ImportModelRequestParams = {
    xAmzTarget: XAmzTargetImportModel;
  };

  export class ImportModelError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ImportModelError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListDatasetsRequestParams = {
    xAmzTarget: XAmzTargetListDatasets;
  };

  export class ListDatasetsError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDatasetsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListDocumentClassificationJobsRequestParams = {
    xAmzTarget: XAmzTargetListDocumentClassificationJobs;
  };

  export class ListDocumentClassificationJobsError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDocumentClassificationJobsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListDocumentClassifierSummariesRequestParams = {
    xAmzTarget: XAmzTargetListDocumentClassifierSummaries;
  };

  export class ListDocumentClassifierSummariesError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDocumentClassifierSummariesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListDocumentClassifiersRequestParams = {
    xAmzTarget: XAmzTargetListDocumentClassifiers;
  };

  export class ListDocumentClassifiersError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDocumentClassifiersError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListDominantLanguageDetectionJobsRequestParams = {
    xAmzTarget: XAmzTargetListDominantLanguageDetectionJobs;
  };

  export class ListDominantLanguageDetectionJobsError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDominantLanguageDetectionJobsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListEndpointsRequestParams = {
    xAmzTarget: XAmzTargetListEndpoints;
  };

  export class ListEndpointsError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEndpointsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListEntitiesDetectionJobsRequestParams = {
    xAmzTarget: XAmzTargetListEntitiesDetectionJobs;
  };

  export class ListEntitiesDetectionJobsError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEntitiesDetectionJobsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListEntityRecognizerSummariesRequestParams = {
    xAmzTarget: XAmzTargetListEntityRecognizerSummaries;
  };

  export class ListEntityRecognizerSummariesError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEntityRecognizerSummariesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListEntityRecognizersRequestParams = {
    xAmzTarget: XAmzTargetListEntityRecognizers;
  };

  export class ListEntityRecognizersError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEntityRecognizersError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListEventsDetectionJobsRequestParams = {
    xAmzTarget: XAmzTargetListEventsDetectionJobs;
  };

  export class ListEventsDetectionJobsError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEventsDetectionJobsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListFlywheelIterationHistoryRequestParams = {
    xAmzTarget: XAmzTargetListFlywheelIterationHistory;
  };

  export class ListFlywheelIterationHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListFlywheelIterationHistoryError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListFlywheelsRequestParams = {
    xAmzTarget: XAmzTargetListFlywheels;
  };

  export class ListFlywheelsError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListFlywheelsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListKeyPhrasesDetectionJobsRequestParams = {
    xAmzTarget: XAmzTargetListKeyPhrasesDetectionJobs;
  };

  export class ListKeyPhrasesDetectionJobsError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListKeyPhrasesDetectionJobsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListPiiEntitiesDetectionJobsRequestParams = {
    xAmzTarget: XAmzTargetListPiiEntitiesDetectionJobs;
  };

  export class ListPiiEntitiesDetectionJobsError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPiiEntitiesDetectionJobsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListSentimentDetectionJobsRequestParams = {
    xAmzTarget: XAmzTargetListSentimentDetectionJobs;
  };

  export class ListSentimentDetectionJobsError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSentimentDetectionJobsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListTagsForResourceRequestParams = {
    xAmzTarget: XAmzTargetListTagsForResource;
  };

  export class ListTagsForResourceError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResourceError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ListTargetedSentimentDetectionJobsRequestParams = {
    xAmzTarget: XAmzTargetListTargetedSentimentDetectionJobs;
  };

  export class ListTargetedSentimentDetectionJobsError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTargetedSentimentDetectionJobsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListTopicsDetectionJobsRequestParams = {
    xAmzTarget: XAmzTargetListTopicsDetectionJobs;
  };

  export class ListTopicsDetectionJobsError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTopicsDetectionJobsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type PutResourcePolicyRequestParams = {
    xAmzTarget: XAmzTargetPutResourcePolicy;
  };

  export class PutResourcePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutResourcePolicyError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type StartDocumentClassificationJobRequestParams = {
    xAmzTarget: XAmzTargetStartDocumentClassificationJob;
  };

  export class StartDocumentClassificationJobError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartDocumentClassificationJobError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type StartDominantLanguageDetectionJobRequestParams = {
    xAmzTarget: XAmzTargetStartDominantLanguageDetectionJob;
  };

  export class StartDominantLanguageDetectionJobError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartDominantLanguageDetectionJobError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type StartEntitiesDetectionJobRequestParams = {
    xAmzTarget: XAmzTargetStartEntitiesDetectionJob;
  };

  export class StartEntitiesDetectionJobError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartEntitiesDetectionJobError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type StartEventsDetectionJobRequestParams = {
    xAmzTarget: XAmzTargetStartEventsDetectionJob;
  };

  export class StartEventsDetectionJobError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartEventsDetectionJobError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type StartFlywheelIterationRequestParams = {
    xAmzTarget: XAmzTargetStartFlywheelIteration;
  };

  export class StartFlywheelIterationError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartFlywheelIterationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type StartKeyPhrasesDetectionJobRequestParams = {
    xAmzTarget: XAmzTargetStartKeyPhrasesDetectionJob;
  };

  export class StartKeyPhrasesDetectionJobError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartKeyPhrasesDetectionJobError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type StartPiiEntitiesDetectionJobRequestParams = {
    xAmzTarget: XAmzTargetStartPiiEntitiesDetectionJob;
  };

  export class StartPiiEntitiesDetectionJobError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartPiiEntitiesDetectionJobError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type StartSentimentDetectionJobRequestParams = {
    xAmzTarget: XAmzTargetStartSentimentDetectionJob;
  };

  export class StartSentimentDetectionJobError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartSentimentDetectionJobError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type StartTargetedSentimentDetectionJobRequestParams = {
    xAmzTarget: XAmzTargetStartTargetedSentimentDetectionJob;
  };

  export class StartTargetedSentimentDetectionJobError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartTargetedSentimentDetectionJobError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type StartTopicsDetectionJobRequestParams = {
    xAmzTarget: XAmzTargetStartTopicsDetectionJob;
  };

  export class StartTopicsDetectionJobError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartTopicsDetectionJobError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type StopDominantLanguageDetectionJobRequestParams = {
    xAmzTarget: XAmzTargetStopDominantLanguageDetectionJob;
  };

  export class StopDominantLanguageDetectionJobError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopDominantLanguageDetectionJobError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type StopEntitiesDetectionJobRequestParams = {
    xAmzTarget: XAmzTargetStopEntitiesDetectionJob;
  };

  export class StopEntitiesDetectionJobError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopEntitiesDetectionJobError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type StopEventsDetectionJobRequestParams = {
    xAmzTarget: XAmzTargetStopEventsDetectionJob;
  };

  export class StopEventsDetectionJobError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopEventsDetectionJobError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type StopKeyPhrasesDetectionJobRequestParams = {
    xAmzTarget: XAmzTargetStopKeyPhrasesDetectionJob;
  };

  export class StopKeyPhrasesDetectionJobError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopKeyPhrasesDetectionJobError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type StopPiiEntitiesDetectionJobRequestParams = {
    xAmzTarget: XAmzTargetStopPiiEntitiesDetectionJob;
  };

  export class StopPiiEntitiesDetectionJobError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopPiiEntitiesDetectionJobError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type StopSentimentDetectionJobRequestParams = {
    xAmzTarget: XAmzTargetStopSentimentDetectionJob;
  };

  export class StopSentimentDetectionJobError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopSentimentDetectionJobError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type StopTargetedSentimentDetectionJobRequestParams = {
    xAmzTarget: XAmzTargetStopTargetedSentimentDetectionJob;
  };

  export class StopTargetedSentimentDetectionJobError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopTargetedSentimentDetectionJobError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type StopTrainingDocumentClassifierRequestParams = {
    xAmzTarget: XAmzTargetStopTrainingDocumentClassifier;
  };

  export class StopTrainingDocumentClassifierError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopTrainingDocumentClassifierError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type StopTrainingEntityRecognizerRequestParams = {
    xAmzTarget: XAmzTargetStopTrainingEntityRecognizer;
  };

  export class StopTrainingEntityRecognizerError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopTrainingEntityRecognizerError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type TagResourceRequestParams = {
    xAmzTarget: XAmzTargetTagResource;
  };

  export class TagResourceError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TagResourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type UntagResourceRequestParams = {
    xAmzTarget: XAmzTargetUntagResource;
  };

  export class UntagResourceError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagResourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type UpdateEndpointRequestParams = {
    xAmzTarget: XAmzTargetUpdateEndpoint;
  };

  export class UpdateEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateEndpointError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type UpdateFlywheelRequestParams = {
    xAmzTarget: XAmzTargetUpdateFlywheel;
  };

  export class UpdateFlywheelError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateFlywheelError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }
}
