import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordInspectionResult {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    findings: {
      displayName: 'Findings';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    inspectionDate: {
      displayName: 'InspectionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    inspectorId: {
      displayName: 'InspectorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    nextInspectionDue: {
      displayName: 'NextInspectionDue';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    result: {
      displayName: 'Result';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    severity: {
      displayName: 'Severity';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * A licensed inspector records the outcome of an electrical inspection including findings, severity, and next inspection date.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly findings?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inspectionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly inspectorId: ActionParam.PrimitiveType<'string'>;

    readonly nextInspectionDue?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly result: ActionParam.PrimitiveType<'string'>;

    readonly severity?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * A licensed inspector records the outcome of an electrical inspection including findings, severity, and next inspection date.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordInspectionResult.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordInspectionResult.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * A licensed inspector records the outcome of an electrical inspection including findings, severity, and next inspection date.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [findings]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} inspectionDate
 * @param {ActionParam.PrimitiveType<"string">} inspectorId
 * @param {ActionParam.PrimitiveType<"timestamp">} [nextInspectionDue]
 * @param {ActionParam.PrimitiveType<"string">} result
 * @param {ActionParam.PrimitiveType<"string">} [severity]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordInspectionResult extends ActionDefinition<recordInspectionResult.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordInspectionResult';
    description: 'A licensed inspector records the outcome of an electrical inspection including findings, severity, and next inspection date.';
    displayName: 'Record Inspection Result';
    modifiedEntities: {
      InspectionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordInspectionResult.ParamsDefinition;
    rid: 'ri.action.record-inspection-result';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-inspection-result';

    signatures: recordInspectionResult.Signatures;
  };
  apiName: 'recordInspectionResult';
  type: 'action';
  unsanitizedApiName: 'record-inspection-result';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordInspectionResult: recordInspectionResult = {
  apiName: 'recordInspectionResult',
  type: 'action',
  unsanitizedApiName: 'record-inspection-result',
  osdkMetadata: $osdkMetadata,
};
