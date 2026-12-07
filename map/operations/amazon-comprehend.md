<!-- Generated file — do not edit; regenerated with the SDK. -->

# AmazonComprehend — operations

Accessor: `client.amazonComprehend` · Source: `src/resources/amazon-comprehend.ts` · 84 operations · Request and error types: namespace `AmazonComprehend`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-comprehend`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchDetectDominantLanguage

- **Signature**: `batchDetectDominantLanguage(request: AmazonComprehend.BatchDetectDominantLanguageRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.BatchDetectDominantLanguageError>`
- **Wire**: `POST /#BatchDetectDominantLanguage`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.BatchDetectDominantLanguageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.BatchDetectDominantLanguageRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### batchDetectEntities

- **Signature**: `batchDetectEntities(request: AmazonComprehend.BatchDetectEntitiesRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.BatchDetectEntitiesError>`
- **Wire**: `POST /#BatchDetectEntities`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.BatchDetectEntitiesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.BatchDetectEntitiesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetBatchDetectEntities` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetBatchDetectEntities` | `xAmzTargetBatchDetectEntitiesSchema` | `src/models/xamz-target-batch-detect-entities.ts` |

### batchDetectKeyPhrases

- **Signature**: `batchDetectKeyPhrases(request: AmazonComprehend.BatchDetectKeyPhrasesRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.BatchDetectKeyPhrasesError>`
- **Wire**: `POST /#BatchDetectKeyPhrases`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.BatchDetectKeyPhrasesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.BatchDetectKeyPhrasesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetBatchDetectKeyPhrases` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetBatchDetectKeyPhrases` | `xAmzTargetBatchDetectKeyPhrasesSchema` | `src/models/xamz-target-batch-detect-key-phrases.ts` |

### batchDetectSentiment

- **Signature**: `batchDetectSentiment(request: AmazonComprehend.BatchDetectSentimentRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.BatchDetectSentimentError>`
- **Wire**: `POST /#BatchDetectSentiment`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.BatchDetectSentimentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.BatchDetectSentimentRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetBatchDetectSentiment` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetBatchDetectSentiment` | `xAmzTargetBatchDetectSentimentSchema` | `src/models/xamz-target-batch-detect-sentiment.ts` |

### batchDetectSyntax

- **Signature**: `batchDetectSyntax(request: AmazonComprehend.BatchDetectSyntaxRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.BatchDetectSyntaxError>`
- **Wire**: `POST /#BatchDetectSyntax`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.BatchDetectSyntaxError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.BatchDetectSyntaxRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetBatchDetectSyntax` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetBatchDetectSyntax` | `xAmzTargetBatchDetectSyntaxSchema` | `src/models/xamz-target-batch-detect-syntax.ts` |

### batchDetectTargetedSentiment

- **Signature**: `batchDetectTargetedSentiment(request: AmazonComprehend.BatchDetectTargetedSentimentRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.BatchDetectTargetedSentimentError>`
- **Wire**: `POST /#BatchDetectTargetedSentiment`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.BatchDetectTargetedSentimentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.BatchDetectTargetedSentimentRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetBatchDetectTargetedSentiment` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetBatchDetectTargetedSentiment` | `xAmzTargetBatchDetectTargetedSentimentSchema` | `src/models/xamz-target-batch-detect-targeted-sentiment.ts` |

### classifyDocument

- **Signature**: `classifyDocument(request: AmazonComprehend.ClassifyDocumentRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.ClassifyDocumentError>`
- **Wire**: `POST /#ClassifyDocument`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.ClassifyDocumentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.ClassifyDocumentRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetClassifyDocument` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetClassifyDocument` | `xAmzTargetClassifyDocumentSchema` | `src/models/xamz-target-classify-document.ts` |

### containsPiiEntities

- **Signature**: `containsPiiEntities(request: AmazonComprehend.ContainsPiiEntitiesRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.ContainsPiiEntitiesError>`
- **Wire**: `POST /#ContainsPiiEntities`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.ContainsPiiEntitiesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.ContainsPiiEntitiesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetContainsPiiEntities` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetContainsPiiEntities` | `xAmzTargetContainsPiiEntitiesSchema` | `src/models/xamz-target-contains-pii-entities.ts` |

### createDataset

- **Signature**: `createDataset(request: AmazonComprehend.CreateDatasetRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.CreateDatasetError>`
- **Wire**: `POST /#CreateDataset`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.CreateDatasetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.CreateDatasetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateDataset` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateDataset` | `xAmzTargetCreateDatasetSchema` | `src/models/xamz-target-create-dataset.ts` |

### createDocumentClassifier

- **Signature**: `createDocumentClassifier(request: AmazonComprehend.CreateDocumentClassifierRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.CreateDocumentClassifierError>`
- **Wire**: `POST /#CreateDocumentClassifier`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.CreateDocumentClassifierError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.CreateDocumentClassifierRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateDocumentClassifier` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateDocumentClassifier` | `xAmzTargetCreateDocumentClassifierSchema` | `src/models/xamz-target-create-document-classifier.ts` |

### createEndpoint

- **Signature**: `createEndpoint(request: AmazonComprehend.CreateEndpointRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.CreateEndpointError>`
- **Wire**: `POST /#CreateEndpoint`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.CreateEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.CreateEndpointRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateEndpoint` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateEndpoint` | `xAmzTargetCreateEndpointSchema` | `src/models/xamz-target-create-endpoint.ts` |

### createEntityRecognizer

- **Signature**: `createEntityRecognizer(request: AmazonComprehend.CreateEntityRecognizerRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.CreateEntityRecognizerError>`
- **Wire**: `POST /#CreateEntityRecognizer`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.CreateEntityRecognizerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.CreateEntityRecognizerRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateEntityRecognizer` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateEntityRecognizer` | `xAmzTargetCreateEntityRecognizerSchema` | `src/models/xamz-target-create-entity-recognizer.ts` |

### createFlywheel

- **Signature**: `createFlywheel(request: AmazonComprehend.CreateFlywheelRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.CreateFlywheelError>`
- **Wire**: `POST /#CreateFlywheel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.CreateFlywheelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.CreateFlywheelRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateFlywheel` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateFlywheel` | `xAmzTargetCreateFlywheelSchema` | `src/models/xamz-target-create-flywheel.ts` |

### deleteDocumentClassifier

- **Signature**: `deleteDocumentClassifier(request: AmazonComprehend.DeleteDocumentClassifierRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.DeleteDocumentClassifierError>`
- **Wire**: `POST /#DeleteDocumentClassifier`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.DeleteDocumentClassifierError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.DeleteDocumentClassifierRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteDocumentClassifier` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteDocumentClassifier` | `xAmzTargetDeleteDocumentClassifierSchema` | `src/models/xamz-target-delete-document-classifier.ts` |

### deleteEndpoint

- **Signature**: `deleteEndpoint(request: AmazonComprehend.DeleteEndpointRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.DeleteEndpointError>`
- **Wire**: `POST /#DeleteEndpoint`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.DeleteEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.DeleteEndpointRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteEndpoint` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteEndpoint` | `xAmzTargetDeleteEndpointSchema` | `src/models/xamz-target-delete-endpoint.ts` |

### deleteEntityRecognizer

- **Signature**: `deleteEntityRecognizer(request: AmazonComprehend.DeleteEntityRecognizerRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.DeleteEntityRecognizerError>`
- **Wire**: `POST /#DeleteEntityRecognizer`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.DeleteEntityRecognizerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.DeleteEntityRecognizerRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteEntityRecognizer` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteEntityRecognizer` | `xAmzTargetDeleteEntityRecognizerSchema` | `src/models/xamz-target-delete-entity-recognizer.ts` |

### deleteFlywheel

- **Signature**: `deleteFlywheel(request: AmazonComprehend.DeleteFlywheelRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.DeleteFlywheelError>`
- **Wire**: `POST /#DeleteFlywheel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.DeleteFlywheelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.DeleteFlywheelRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteFlywheel` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteFlywheel` | `xAmzTargetDeleteFlywheelSchema` | `src/models/xamz-target-delete-flywheel.ts` |

### deleteResourcePolicy

- **Signature**: `deleteResourcePolicy(request: AmazonComprehend.DeleteResourcePolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.DeleteResourcePolicyError>`
- **Wire**: `POST /#DeleteResourcePolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.DeleteResourcePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.DeleteResourcePolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteResourcePolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteResourcePolicy` | `xAmzTargetDeleteResourcePolicySchema` | `src/models/xamz-target-delete-resource-policy.ts` |

### describeDataset

- **Signature**: `describeDataset(request: AmazonComprehend.DescribeDatasetRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.DescribeDatasetError>`
- **Wire**: `POST /#DescribeDataset`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.DescribeDatasetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.DescribeDatasetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeDataset` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeDataset` | `xAmzTargetDescribeDatasetSchema` | `src/models/xamz-target-describe-dataset.ts` |

### describeDocumentClassificationJob

- **Signature**: `describeDocumentClassificationJob(request: AmazonComprehend.DescribeDocumentClassificationJobRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.DescribeDocumentClassificationJobError>`
- **Wire**: `POST /#DescribeDocumentClassificationJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.DescribeDocumentClassificationJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.DescribeDocumentClassificationJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeDocumentClassificationJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeDocumentClassificationJob` | `xAmzTargetDescribeDocumentClassificationJobSchema` | `src/models/xamz-target-describe-document-classification-job.ts` |

### describeDocumentClassifier

- **Signature**: `describeDocumentClassifier(request: AmazonComprehend.DescribeDocumentClassifierRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.DescribeDocumentClassifierError>`
- **Wire**: `POST /#DescribeDocumentClassifier`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.DescribeDocumentClassifierError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.DescribeDocumentClassifierRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeDocumentClassifier` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeDocumentClassifier` | `xAmzTargetDescribeDocumentClassifierSchema` | `src/models/xamz-target-describe-document-classifier.ts` |

### describeDominantLanguageDetectionJob

- **Signature**: `describeDominantLanguageDetectionJob(request: AmazonComprehend.DescribeDominantLanguageDetectionJobRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.DescribeDominantLanguageDetectionJobError>`
- **Wire**: `POST /#DescribeDominantLanguageDetectionJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.DescribeDominantLanguageDetectionJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.DescribeDominantLanguageDetectionJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeDominantLanguageDetectionJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeDominantLanguageDetectionJob` | `xAmzTargetDescribeDominantLanguageDetectionJobSchema` | `src/models/xamz-target-describe-dominant-language-detection-job.ts` |

### describeEndpoint

- **Signature**: `describeEndpoint(request: AmazonComprehend.DescribeEndpointRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.DescribeEndpointError>`
- **Wire**: `POST /#DescribeEndpoint`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.DescribeEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.DescribeEndpointRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeEndpoint` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeEndpoint` | `xAmzTargetDescribeEndpointSchema` | `src/models/xamz-target-describe-endpoint.ts` |

### describeEntitiesDetectionJob

- **Signature**: `describeEntitiesDetectionJob(request: AmazonComprehend.DescribeEntitiesDetectionJobRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.DescribeEntitiesDetectionJobError>`
- **Wire**: `POST /#DescribeEntitiesDetectionJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.DescribeEntitiesDetectionJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.DescribeEntitiesDetectionJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeEntitiesDetectionJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeEntitiesDetectionJob` | `xAmzTargetDescribeEntitiesDetectionJobSchema` | `src/models/xamz-target-describe-entities-detection-job.ts` |

### describeEntityRecognizer

- **Signature**: `describeEntityRecognizer(request: AmazonComprehend.DescribeEntityRecognizerRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.DescribeEntityRecognizerError>`
- **Wire**: `POST /#DescribeEntityRecognizer`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.DescribeEntityRecognizerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.DescribeEntityRecognizerRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeEntityRecognizer` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeEntityRecognizer` | `xAmzTargetDescribeEntityRecognizerSchema` | `src/models/xamz-target-describe-entity-recognizer.ts` |

### describeEventsDetectionJob

- **Signature**: `describeEventsDetectionJob(request: AmazonComprehend.DescribeEventsDetectionJobRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.DescribeEventsDetectionJobError>`
- **Wire**: `POST /#DescribeEventsDetectionJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.DescribeEventsDetectionJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.DescribeEventsDetectionJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeEventsDetectionJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeEventsDetectionJob` | `xAmzTargetDescribeEventsDetectionJobSchema` | `src/models/xamz-target-describe-events-detection-job.ts` |

### describeFlywheel

- **Signature**: `describeFlywheel(request: AmazonComprehend.DescribeFlywheelRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.DescribeFlywheelError>`
- **Wire**: `POST /#DescribeFlywheel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.DescribeFlywheelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.DescribeFlywheelRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeFlywheel` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeFlywheel` | `xAmzTargetDescribeFlywheelSchema` | `src/models/xamz-target-describe-flywheel.ts` |

### describeFlywheelIteration

- **Signature**: `describeFlywheelIteration(request: AmazonComprehend.DescribeFlywheelIterationRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.DescribeFlywheelIterationError>`
- **Wire**: `POST /#DescribeFlywheelIteration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.DescribeFlywheelIterationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.DescribeFlywheelIterationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeFlywheelIteration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeFlywheelIteration` | `xAmzTargetDescribeFlywheelIterationSchema` | `src/models/xamz-target-describe-flywheel-iteration.ts` |

### describeKeyPhrasesDetectionJob

- **Signature**: `describeKeyPhrasesDetectionJob(request: AmazonComprehend.DescribeKeyPhrasesDetectionJobRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.DescribeKeyPhrasesDetectionJobError>`
- **Wire**: `POST /#DescribeKeyPhrasesDetectionJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.DescribeKeyPhrasesDetectionJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.DescribeKeyPhrasesDetectionJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeKeyPhrasesDetectionJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeKeyPhrasesDetectionJob` | `xAmzTargetDescribeKeyPhrasesDetectionJobSchema` | `src/models/xamz-target-describe-key-phrases-detection-job.ts` |

### describePiiEntitiesDetectionJob

- **Signature**: `describePiiEntitiesDetectionJob(request: AmazonComprehend.DescribePiiEntitiesDetectionJobRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.DescribePiiEntitiesDetectionJobError>`
- **Wire**: `POST /#DescribePiiEntitiesDetectionJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.DescribePiiEntitiesDetectionJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.DescribePiiEntitiesDetectionJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribePiiEntitiesDetectionJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribePiiEntitiesDetectionJob` | `xAmzTargetDescribePiiEntitiesDetectionJobSchema` | `src/models/xamz-target-describe-pii-entities-detection-job.ts` |

### describeResourcePolicy

- **Signature**: `describeResourcePolicy(request: AmazonComprehend.DescribeResourcePolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.DescribeResourcePolicyError>`
- **Wire**: `POST /#DescribeResourcePolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.DescribeResourcePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.DescribeResourcePolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeResourcePolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeResourcePolicy` | `xAmzTargetDescribeResourcePolicySchema` | `src/models/xamz-target-describe-resource-policy.ts` |

### describeSentimentDetectionJob

- **Signature**: `describeSentimentDetectionJob(request: AmazonComprehend.DescribeSentimentDetectionJobRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.DescribeSentimentDetectionJobError>`
- **Wire**: `POST /#DescribeSentimentDetectionJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.DescribeSentimentDetectionJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.DescribeSentimentDetectionJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeSentimentDetectionJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeSentimentDetectionJob` | `xAmzTargetDescribeSentimentDetectionJobSchema` | `src/models/xamz-target-describe-sentiment-detection-job.ts` |

### describeTargetedSentimentDetectionJob

- **Signature**: `describeTargetedSentimentDetectionJob(request: AmazonComprehend.DescribeTargetedSentimentDetectionJobRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.DescribeTargetedSentimentDetectionJobError>`
- **Wire**: `POST /#DescribeTargetedSentimentDetectionJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.DescribeTargetedSentimentDetectionJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.DescribeTargetedSentimentDetectionJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeTargetedSentimentDetectionJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeTargetedSentimentDetectionJob` | `xAmzTargetDescribeTargetedSentimentDetectionJobSchema` | `src/models/xamz-target-describe-targeted-sentiment-detection-job.ts` |

### describeTopicsDetectionJob

- **Signature**: `describeTopicsDetectionJob(request: AmazonComprehend.DescribeTopicsDetectionJobRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.DescribeTopicsDetectionJobError>`
- **Wire**: `POST /#DescribeTopicsDetectionJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.DescribeTopicsDetectionJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.DescribeTopicsDetectionJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeTopicsDetectionJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeTopicsDetectionJob` | `xAmzTargetDescribeTopicsDetectionJobSchema` | `src/models/xamz-target-describe-topics-detection-job.ts` |

### detectDominantLanguage

- **Signature**: `detectDominantLanguage(request: AmazonComprehend.DetectDominantLanguageRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.DetectDominantLanguageError>`
- **Wire**: `POST /#DetectDominantLanguage`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.DetectDominantLanguageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.DetectDominantLanguageRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDetectDominantLanguage` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDetectDominantLanguage` | `xAmzTargetDetectDominantLanguageSchema` | `src/models/xamz-target-detect-dominant-language.ts` |

### detectEntities

- **Signature**: `detectEntities(request: AmazonComprehend.DetectEntitiesRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.DetectEntitiesError>`
- **Wire**: `POST /#DetectEntities`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.DetectEntitiesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.DetectEntitiesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDetectEntities` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDetectEntities` | `xAmzTargetDetectEntitiesSchema` | `src/models/xamz-target-detect-entities.ts` |

### detectKeyPhrases

- **Signature**: `detectKeyPhrases(request: AmazonComprehend.DetectKeyPhrasesRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.DetectKeyPhrasesError>`
- **Wire**: `POST /#DetectKeyPhrases`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.DetectKeyPhrasesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.DetectKeyPhrasesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDetectKeyPhrases` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDetectKeyPhrases` | `xAmzTargetDetectKeyPhrasesSchema` | `src/models/xamz-target-detect-key-phrases.ts` |

### detectPiiEntities

- **Signature**: `detectPiiEntities(request: AmazonComprehend.DetectPiiEntitiesRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.DetectPiiEntitiesError>`
- **Wire**: `POST /#DetectPiiEntities`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.DetectPiiEntitiesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.DetectPiiEntitiesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDetectPiiEntities` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDetectPiiEntities` | `xAmzTargetDetectPiiEntitiesSchema` | `src/models/xamz-target-detect-pii-entities.ts` |

### detectSentiment

- **Signature**: `detectSentiment(request: AmazonComprehend.DetectSentimentRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.DetectSentimentError>`
- **Wire**: `POST /#DetectSentiment`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.DetectSentimentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.DetectSentimentRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDetectSentiment` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDetectSentiment` | `xAmzTargetDetectSentimentSchema` | `src/models/xamz-target-detect-sentiment.ts` |

### detectSyntax

- **Signature**: `detectSyntax(request: AmazonComprehend.DetectSyntaxRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.DetectSyntaxError>`
- **Wire**: `POST /#DetectSyntax`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.DetectSyntaxError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.DetectSyntaxRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDetectSyntax` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDetectSyntax` | `xAmzTargetDetectSyntaxSchema` | `src/models/xamz-target-detect-syntax.ts` |

### detectTargetedSentiment

- **Signature**: `detectTargetedSentiment(request: AmazonComprehend.DetectTargetedSentimentRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.DetectTargetedSentimentError>`
- **Wire**: `POST /#DetectTargetedSentiment`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.DetectTargetedSentimentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.DetectTargetedSentimentRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDetectTargetedSentiment` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDetectTargetedSentiment` | `xAmzTargetDetectTargetedSentimentSchema` | `src/models/xamz-target-detect-targeted-sentiment.ts` |

### importModel

- **Signature**: `importModel(request: AmazonComprehend.ImportModelRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.ImportModelError>`
- **Wire**: `POST /#ImportModel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.ImportModelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.ImportModelRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetImportModel` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetImportModel` | `xAmzTargetImportModelSchema` | `src/models/xamz-target-import-model.ts` |

### listDatasets

- **Signature**: `listDatasets(request: AmazonComprehend.ListDatasetsRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.ListDatasetsError>`
- **Wire**: `POST /#ListDatasets`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.ListDatasetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.ListDatasetsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListDatasets` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListDatasets` | `xAmzTargetListDatasetsSchema` | `src/models/xamz-target-list-datasets.ts` |

### listDocumentClassificationJobs

- **Signature**: `listDocumentClassificationJobs(request: AmazonComprehend.ListDocumentClassificationJobsRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.ListDocumentClassificationJobsError>`
- **Wire**: `POST /#ListDocumentClassificationJobs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.ListDocumentClassificationJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.ListDocumentClassificationJobsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListDocumentClassificationJobs` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListDocumentClassificationJobs` | `xAmzTargetListDocumentClassificationJobsSchema` | `src/models/xamz-target-list-document-classification-jobs.ts` |

### listDocumentClassifierSummaries

- **Signature**: `listDocumentClassifierSummaries(request: AmazonComprehend.ListDocumentClassifierSummariesRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.ListDocumentClassifierSummariesError>`
- **Wire**: `POST /#ListDocumentClassifierSummaries`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.ListDocumentClassifierSummariesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.ListDocumentClassifierSummariesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListDocumentClassifierSummaries` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListDocumentClassifierSummaries` | `xAmzTargetListDocumentClassifierSummariesSchema` | `src/models/xamz-target-list-document-classifier-summaries.ts` |

### listDocumentClassifiers

- **Signature**: `listDocumentClassifiers(request: AmazonComprehend.ListDocumentClassifiersRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.ListDocumentClassifiersError>`
- **Wire**: `POST /#ListDocumentClassifiers`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.ListDocumentClassifiersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.ListDocumentClassifiersRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListDocumentClassifiers` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListDocumentClassifiers` | `xAmzTargetListDocumentClassifiersSchema` | `src/models/xamz-target-list-document-classifiers.ts` |

### listDominantLanguageDetectionJobs

- **Signature**: `listDominantLanguageDetectionJobs(request: AmazonComprehend.ListDominantLanguageDetectionJobsRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.ListDominantLanguageDetectionJobsError>`
- **Wire**: `POST /#ListDominantLanguageDetectionJobs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.ListDominantLanguageDetectionJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.ListDominantLanguageDetectionJobsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListDominantLanguageDetectionJobs` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListDominantLanguageDetectionJobs` | `xAmzTargetListDominantLanguageDetectionJobsSchema` | `src/models/xamz-target-list-dominant-language-detection-jobs.ts` |

### listEndpoints

- **Signature**: `listEndpoints(request: AmazonComprehend.ListEndpointsRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.ListEndpointsError>`
- **Wire**: `POST /#ListEndpoints`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.ListEndpointsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.ListEndpointsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListEndpoints` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListEndpoints` | `xAmzTargetListEndpointsSchema` | `src/models/xamz-target-list-endpoints.ts` |

### listEntitiesDetectionJobs

- **Signature**: `listEntitiesDetectionJobs(request: AmazonComprehend.ListEntitiesDetectionJobsRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.ListEntitiesDetectionJobsError>`
- **Wire**: `POST /#ListEntitiesDetectionJobs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.ListEntitiesDetectionJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.ListEntitiesDetectionJobsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListEntitiesDetectionJobs` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListEntitiesDetectionJobs` | `xAmzTargetListEntitiesDetectionJobsSchema` | `src/models/xamz-target-list-entities-detection-jobs.ts` |

### listEntityRecognizerSummaries

- **Signature**: `listEntityRecognizerSummaries(request: AmazonComprehend.ListEntityRecognizerSummariesRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.ListEntityRecognizerSummariesError>`
- **Wire**: `POST /#ListEntityRecognizerSummaries`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.ListEntityRecognizerSummariesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.ListEntityRecognizerSummariesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListEntityRecognizerSummaries` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListEntityRecognizerSummaries` | `xAmzTargetListEntityRecognizerSummariesSchema` | `src/models/xamz-target-list-entity-recognizer-summaries.ts` |

### listEntityRecognizers

- **Signature**: `listEntityRecognizers(request: AmazonComprehend.ListEntityRecognizersRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.ListEntityRecognizersError>`
- **Wire**: `POST /#ListEntityRecognizers`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.ListEntityRecognizersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.ListEntityRecognizersRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListEntityRecognizers` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListEntityRecognizers` | `xAmzTargetListEntityRecognizersSchema` | `src/models/xamz-target-list-entity-recognizers.ts` |

### listEventsDetectionJobs

- **Signature**: `listEventsDetectionJobs(request: AmazonComprehend.ListEventsDetectionJobsRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.ListEventsDetectionJobsError>`
- **Wire**: `POST /#ListEventsDetectionJobs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.ListEventsDetectionJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.ListEventsDetectionJobsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListEventsDetectionJobs` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListEventsDetectionJobs` | `xAmzTargetListEventsDetectionJobsSchema` | `src/models/xamz-target-list-events-detection-jobs.ts` |

### listFlywheelIterationHistory

- **Signature**: `listFlywheelIterationHistory(request: AmazonComprehend.ListFlywheelIterationHistoryRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.ListFlywheelIterationHistoryError>`
- **Wire**: `POST /#ListFlywheelIterationHistory`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.ListFlywheelIterationHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.ListFlywheelIterationHistoryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListFlywheelIterationHistory` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListFlywheelIterationHistory` | `xAmzTargetListFlywheelIterationHistorySchema` | `src/models/xamz-target-list-flywheel-iteration-history.ts` |

### listFlywheels

- **Signature**: `listFlywheels(request: AmazonComprehend.ListFlywheelsRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.ListFlywheelsError>`
- **Wire**: `POST /#ListFlywheels`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.ListFlywheelsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.ListFlywheelsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListFlywheels` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListFlywheels` | `xAmzTargetListFlywheelsSchema` | `src/models/xamz-target-list-flywheels.ts` |

### listKeyPhrasesDetectionJobs

- **Signature**: `listKeyPhrasesDetectionJobs(request: AmazonComprehend.ListKeyPhrasesDetectionJobsRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.ListKeyPhrasesDetectionJobsError>`
- **Wire**: `POST /#ListKeyPhrasesDetectionJobs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.ListKeyPhrasesDetectionJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.ListKeyPhrasesDetectionJobsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListKeyPhrasesDetectionJobs` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListKeyPhrasesDetectionJobs` | `xAmzTargetListKeyPhrasesDetectionJobsSchema` | `src/models/xamz-target-list-key-phrases-detection-jobs.ts` |

### listPiiEntitiesDetectionJobs

- **Signature**: `listPiiEntitiesDetectionJobs(request: AmazonComprehend.ListPiiEntitiesDetectionJobsRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.ListPiiEntitiesDetectionJobsError>`
- **Wire**: `POST /#ListPiiEntitiesDetectionJobs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.ListPiiEntitiesDetectionJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.ListPiiEntitiesDetectionJobsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListPiiEntitiesDetectionJobs` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListPiiEntitiesDetectionJobs` | `xAmzTargetListPiiEntitiesDetectionJobsSchema` | `src/models/xamz-target-list-pii-entities-detection-jobs.ts` |

### listSentimentDetectionJobs

- **Signature**: `listSentimentDetectionJobs(request: AmazonComprehend.ListSentimentDetectionJobsRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.ListSentimentDetectionJobsError>`
- **Wire**: `POST /#ListSentimentDetectionJobs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.ListSentimentDetectionJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.ListSentimentDetectionJobsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListSentimentDetectionJobs` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListSentimentDetectionJobs` | `xAmzTargetListSentimentDetectionJobsSchema` | `src/models/xamz-target-list-sentiment-detection-jobs.ts` |

### listTagsForResource

- **Signature**: `listTagsForResource(request: AmazonComprehend.ListTagsForResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.ListTagsForResourceError>`
- **Wire**: `POST /#ListTagsForResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.ListTagsForResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.ListTagsForResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTagsForResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTagsForResource` | `xAmzTargetListTagsForResourceSchema` | `src/models/xamz-target-list-tags-for-resource.ts` |

### listTargetedSentimentDetectionJobs

- **Signature**: `listTargetedSentimentDetectionJobs(request: AmazonComprehend.ListTargetedSentimentDetectionJobsRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.ListTargetedSentimentDetectionJobsError>`
- **Wire**: `POST /#ListTargetedSentimentDetectionJobs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.ListTargetedSentimentDetectionJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.ListTargetedSentimentDetectionJobsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTargetedSentimentDetectionJobs` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTargetedSentimentDetectionJobs` | `xAmzTargetListTargetedSentimentDetectionJobsSchema` | `src/models/xamz-target-list-targeted-sentiment-detection-jobs.ts` |

### listTopicsDetectionJobs

- **Signature**: `listTopicsDetectionJobs(request: AmazonComprehend.ListTopicsDetectionJobsRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.ListTopicsDetectionJobsError>`
- **Wire**: `POST /#ListTopicsDetectionJobs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.ListTopicsDetectionJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.ListTopicsDetectionJobsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTopicsDetectionJobs` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTopicsDetectionJobs` | `xAmzTargetListTopicsDetectionJobsSchema` | `src/models/xamz-target-list-topics-detection-jobs.ts` |

### putResourcePolicy

- **Signature**: `putResourcePolicy(request: AmazonComprehend.PutResourcePolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.PutResourcePolicyError>`
- **Wire**: `POST /#PutResourcePolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.PutResourcePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.PutResourcePolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutResourcePolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutResourcePolicy` | `xAmzTargetPutResourcePolicySchema` | `src/models/xamz-target-put-resource-policy.ts` |

### startDocumentClassificationJob

- **Signature**: `startDocumentClassificationJob(request: AmazonComprehend.StartDocumentClassificationJobRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.StartDocumentClassificationJobError>`
- **Wire**: `POST /#StartDocumentClassificationJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.StartDocumentClassificationJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.StartDocumentClassificationJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartDocumentClassificationJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartDocumentClassificationJob` | `xAmzTargetStartDocumentClassificationJobSchema` | `src/models/xamz-target-start-document-classification-job.ts` |

### startDominantLanguageDetectionJob

- **Signature**: `startDominantLanguageDetectionJob(request: AmazonComprehend.StartDominantLanguageDetectionJobRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.StartDominantLanguageDetectionJobError>`
- **Wire**: `POST /#StartDominantLanguageDetectionJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.StartDominantLanguageDetectionJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.StartDominantLanguageDetectionJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartDominantLanguageDetectionJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartDominantLanguageDetectionJob` | `xAmzTargetStartDominantLanguageDetectionJobSchema` | `src/models/xamz-target-start-dominant-language-detection-job.ts` |

### startEntitiesDetectionJob

- **Signature**: `startEntitiesDetectionJob(request: AmazonComprehend.StartEntitiesDetectionJobRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.StartEntitiesDetectionJobError>`
- **Wire**: `POST /#StartEntitiesDetectionJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.StartEntitiesDetectionJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.StartEntitiesDetectionJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartEntitiesDetectionJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartEntitiesDetectionJob` | `xAmzTargetStartEntitiesDetectionJobSchema` | `src/models/xamz-target-start-entities-detection-job.ts` |

### startEventsDetectionJob

- **Signature**: `startEventsDetectionJob(request: AmazonComprehend.StartEventsDetectionJobRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.StartEventsDetectionJobError>`
- **Wire**: `POST /#StartEventsDetectionJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.StartEventsDetectionJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.StartEventsDetectionJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartEventsDetectionJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartEventsDetectionJob` | `xAmzTargetStartEventsDetectionJobSchema` | `src/models/xamz-target-start-events-detection-job.ts` |

### startFlywheelIteration

- **Signature**: `startFlywheelIteration(request: AmazonComprehend.StartFlywheelIterationRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.StartFlywheelIterationError>`
- **Wire**: `POST /#StartFlywheelIteration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.StartFlywheelIterationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.StartFlywheelIterationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartFlywheelIteration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartFlywheelIteration` | `xAmzTargetStartFlywheelIterationSchema` | `src/models/xamz-target-start-flywheel-iteration.ts` |

### startKeyPhrasesDetectionJob

- **Signature**: `startKeyPhrasesDetectionJob(request: AmazonComprehend.StartKeyPhrasesDetectionJobRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.StartKeyPhrasesDetectionJobError>`
- **Wire**: `POST /#StartKeyPhrasesDetectionJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.StartKeyPhrasesDetectionJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.StartKeyPhrasesDetectionJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartKeyPhrasesDetectionJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartKeyPhrasesDetectionJob` | `xAmzTargetStartKeyPhrasesDetectionJobSchema` | `src/models/xamz-target-start-key-phrases-detection-job.ts` |

### startPiiEntitiesDetectionJob

- **Signature**: `startPiiEntitiesDetectionJob(request: AmazonComprehend.StartPiiEntitiesDetectionJobRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.StartPiiEntitiesDetectionJobError>`
- **Wire**: `POST /#StartPiiEntitiesDetectionJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.StartPiiEntitiesDetectionJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.StartPiiEntitiesDetectionJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartPiiEntitiesDetectionJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartPiiEntitiesDetectionJob` | `xAmzTargetStartPiiEntitiesDetectionJobSchema` | `src/models/xamz-target-start-pii-entities-detection-job.ts` |

### startSentimentDetectionJob

- **Signature**: `startSentimentDetectionJob(request: AmazonComprehend.StartSentimentDetectionJobRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.StartSentimentDetectionJobError>`
- **Wire**: `POST /#StartSentimentDetectionJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.StartSentimentDetectionJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.StartSentimentDetectionJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartSentimentDetectionJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartSentimentDetectionJob` | `xAmzTargetStartSentimentDetectionJobSchema` | `src/models/xamz-target-start-sentiment-detection-job.ts` |

### startTargetedSentimentDetectionJob

- **Signature**: `startTargetedSentimentDetectionJob(request: AmazonComprehend.StartTargetedSentimentDetectionJobRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.StartTargetedSentimentDetectionJobError>`
- **Wire**: `POST /#StartTargetedSentimentDetectionJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.StartTargetedSentimentDetectionJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.StartTargetedSentimentDetectionJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartTargetedSentimentDetectionJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartTargetedSentimentDetectionJob` | `xAmzTargetStartTargetedSentimentDetectionJobSchema` | `src/models/xamz-target-start-targeted-sentiment-detection-job.ts` |

### startTopicsDetectionJob

- **Signature**: `startTopicsDetectionJob(request: AmazonComprehend.StartTopicsDetectionJobRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.StartTopicsDetectionJobError>`
- **Wire**: `POST /#StartTopicsDetectionJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.StartTopicsDetectionJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.StartTopicsDetectionJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartTopicsDetectionJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartTopicsDetectionJob` | `xAmzTargetStartTopicsDetectionJobSchema` | `src/models/xamz-target-start-topics-detection-job.ts` |

### stopDominantLanguageDetectionJob

- **Signature**: `stopDominantLanguageDetectionJob(request: AmazonComprehend.StopDominantLanguageDetectionJobRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.StopDominantLanguageDetectionJobError>`
- **Wire**: `POST /#StopDominantLanguageDetectionJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.StopDominantLanguageDetectionJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.StopDominantLanguageDetectionJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStopDominantLanguageDetectionJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStopDominantLanguageDetectionJob` | `xAmzTargetStopDominantLanguageDetectionJobSchema` | `src/models/xamz-target-stop-dominant-language-detection-job.ts` |

### stopEntitiesDetectionJob

- **Signature**: `stopEntitiesDetectionJob(request: AmazonComprehend.StopEntitiesDetectionJobRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.StopEntitiesDetectionJobError>`
- **Wire**: `POST /#StopEntitiesDetectionJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.StopEntitiesDetectionJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.StopEntitiesDetectionJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStopEntitiesDetectionJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStopEntitiesDetectionJob` | `xAmzTargetStopEntitiesDetectionJobSchema` | `src/models/xamz-target-stop-entities-detection-job.ts` |

### stopEventsDetectionJob

- **Signature**: `stopEventsDetectionJob(request: AmazonComprehend.StopEventsDetectionJobRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.StopEventsDetectionJobError>`
- **Wire**: `POST /#StopEventsDetectionJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.StopEventsDetectionJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.StopEventsDetectionJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStopEventsDetectionJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStopEventsDetectionJob` | `xAmzTargetStopEventsDetectionJobSchema` | `src/models/xamz-target-stop-events-detection-job.ts` |

### stopKeyPhrasesDetectionJob

- **Signature**: `stopKeyPhrasesDetectionJob(request: AmazonComprehend.StopKeyPhrasesDetectionJobRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.StopKeyPhrasesDetectionJobError>`
- **Wire**: `POST /#StopKeyPhrasesDetectionJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.StopKeyPhrasesDetectionJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.StopKeyPhrasesDetectionJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStopKeyPhrasesDetectionJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStopKeyPhrasesDetectionJob` | `xAmzTargetStopKeyPhrasesDetectionJobSchema` | `src/models/xamz-target-stop-key-phrases-detection-job.ts` |

### stopPiiEntitiesDetectionJob

- **Signature**: `stopPiiEntitiesDetectionJob(request: AmazonComprehend.StopPiiEntitiesDetectionJobRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.StopPiiEntitiesDetectionJobError>`
- **Wire**: `POST /#StopPiiEntitiesDetectionJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.StopPiiEntitiesDetectionJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.StopPiiEntitiesDetectionJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStopPiiEntitiesDetectionJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStopPiiEntitiesDetectionJob` | `xAmzTargetStopPiiEntitiesDetectionJobSchema` | `src/models/xamz-target-stop-pii-entities-detection-job.ts` |

### stopSentimentDetectionJob

- **Signature**: `stopSentimentDetectionJob(request: AmazonComprehend.StopSentimentDetectionJobRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.StopSentimentDetectionJobError>`
- **Wire**: `POST /#StopSentimentDetectionJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.StopSentimentDetectionJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.StopSentimentDetectionJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStopSentimentDetectionJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStopSentimentDetectionJob` | `xAmzTargetStopSentimentDetectionJobSchema` | `src/models/xamz-target-stop-sentiment-detection-job.ts` |

### stopTargetedSentimentDetectionJob

- **Signature**: `stopTargetedSentimentDetectionJob(request: AmazonComprehend.StopTargetedSentimentDetectionJobRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.StopTargetedSentimentDetectionJobError>`
- **Wire**: `POST /#StopTargetedSentimentDetectionJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.StopTargetedSentimentDetectionJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.StopTargetedSentimentDetectionJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStopTargetedSentimentDetectionJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStopTargetedSentimentDetectionJob` | `xAmzTargetStopTargetedSentimentDetectionJobSchema` | `src/models/xamz-target-stop-targeted-sentiment-detection-job.ts` |

### stopTrainingDocumentClassifier

- **Signature**: `stopTrainingDocumentClassifier(request: AmazonComprehend.StopTrainingDocumentClassifierRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.StopTrainingDocumentClassifierError>`
- **Wire**: `POST /#StopTrainingDocumentClassifier`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.StopTrainingDocumentClassifierError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.StopTrainingDocumentClassifierRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStopTrainingDocumentClassifier` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStopTrainingDocumentClassifier` | `xAmzTargetStopTrainingDocumentClassifierSchema` | `src/models/xamz-target-stop-training-document-classifier.ts` |

### stopTrainingEntityRecognizer

- **Signature**: `stopTrainingEntityRecognizer(request: AmazonComprehend.StopTrainingEntityRecognizerRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.StopTrainingEntityRecognizerError>`
- **Wire**: `POST /#StopTrainingEntityRecognizer`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.StopTrainingEntityRecognizerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.StopTrainingEntityRecognizerRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStopTrainingEntityRecognizer` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStopTrainingEntityRecognizer` | `xAmzTargetStopTrainingEntityRecognizerSchema` | `src/models/xamz-target-stop-training-entity-recognizer.ts` |

### tagResource

- **Signature**: `tagResource(request: AmazonComprehend.TagResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.TagResourceError>`
- **Wire**: `POST /#TagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.TagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.TagResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTagResource` | `xAmzTargetTagResourceSchema` | `src/models/xamz-target-tag-resource.ts` |

### untagResource

- **Signature**: `untagResource(request: AmazonComprehend.UntagResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.UntagResourceError>`
- **Wire**: `POST /#UntagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.UntagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.UntagResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUntagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUntagResource` | `xAmzTargetUntagResourceSchema` | `src/models/xamz-target-untag-resource.ts` |

### updateEndpoint

- **Signature**: `updateEndpoint(request: AmazonComprehend.UpdateEndpointRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.UpdateEndpointError>`
- **Wire**: `POST /#UpdateEndpoint`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.UpdateEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.UpdateEndpointRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateEndpoint` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateEndpoint` | `xAmzTargetUpdateEndpointSchema` | `src/models/xamz-target-update-endpoint.ts` |

### updateFlywheel

- **Signature**: `updateFlywheel(request: AmazonComprehend.UpdateFlywheelRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonComprehend.UpdateFlywheelError>`
- **Wire**: `POST /#UpdateFlywheel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComprehendError` with `kind: "api"`, an instance of `AmazonComprehend.UpdateFlywheelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonComprehend.UpdateFlywheelRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateFlywheel` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateFlywheel` | `xAmzTargetUpdateFlywheelSchema` | `src/models/xamz-target-update-flywheel.ts` |

