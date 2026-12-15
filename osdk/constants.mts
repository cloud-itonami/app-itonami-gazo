export const REPO_FULL_NAME = "cloud-itonami/app-itonami-gazo" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-gazo-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.gazodiffusionartifact" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiGazo" as const;
export const ONTOLOGY_DISPLAY_NAME = "Gazo Diffusion Artifact Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing AI-generated diffusion art artifacts, their model provenance, and rendering pipeline within the Itonami Gazo application." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/gazo-diffusion-artifact-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "GazoArtifact": "entityId",
  "DiffusionModel": "entityId",
  "GenerationSession": "entityId",
  "WorkerPipeline": "entityId",
  "AppViewRelease": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-gazo-artifact": {
    "objectType": "GazoArtifact",
    "primaryKey": "entityId"
  },
  "register-diffusion-model": {
    "objectType": "DiffusionModel",
    "primaryKey": "entityId"
  },
  "start-generation-session": {
    "objectType": "GenerationSession",
    "primaryKey": "entityId"
  },
  "deploy-worker-pipeline": {
    "objectType": "WorkerPipeline",
    "primaryKey": "entityId"
  },
  "publish-app-view-release": {
    "objectType": "AppViewRelease",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
