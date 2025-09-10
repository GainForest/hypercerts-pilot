/**
 * GENERATED CODE - DO NOT MODIFY
 */
import {
  type LexiconDoc,
  Lexicons,
  ValidationError,
  type ValidationResult,
} from '@atproto/lexicon'
import { type $Typed, is$typed, maybe$typed } from './util.js'

export const schemaDict = {
  ComHypercertImpactclaim: {
    lexicon: 1,
    id: 'com.hypercert.impactclaim',
    description: 'hypercert record which has the basic fields test',
    defs: {
      main: {
        type: 'record',
        key: 'tid',
        record: {
          type: 'object',
          required: [
            'impact_claim_id',
            'work_scope',
            'uri',
            'work_start_time',
            'work_end_time',
          ],
          properties: {
            impact_claim_id: {
              type: 'string',
              minLength: 1,
              maxLength: 255,
            },
            work_scope: {
              type: 'string',
              minLength: 1,
            },
            uri: {
              type: 'array',
              items: {
                type: 'string',
                format: 'uri',
              },
            },
            work_start_time: {
              type: 'string',
              format: 'datetime',
            },
            work_end_time: {
              type: 'string',
              format: 'datetime',
            },
            description: {
              type: 'string',
            },
            contributors_uri: {
              type: 'array',
              items: {
                type: 'string',
              },
            },
            rights_uri: {
              type: 'string',
            },
            location_uri: {
              type: 'string',
            },
          },
        },
      },
    },
  },
} as const satisfies Record<string, LexiconDoc>
export const schemas = Object.values(schemaDict) satisfies LexiconDoc[]
export const lexicons: Lexicons = new Lexicons(schemas)

export function validate<T extends { $type: string }>(
  v: unknown,
  id: string,
  hash: string,
  requiredType: true,
): ValidationResult<T>
export function validate<T extends { $type?: string }>(
  v: unknown,
  id: string,
  hash: string,
  requiredType?: false,
): ValidationResult<T>
export function validate(
  v: unknown,
  id: string,
  hash: string,
  requiredType?: boolean,
): ValidationResult {
  return (requiredType ? is$typed : maybe$typed)(v, id, hash)
    ? lexicons.validate(`${id}#${hash}`, v)
    : {
        success: false,
        error: new ValidationError(
          `Must be an object with "${hash === 'main' ? id : `${id}#${hash}`}" $type property`,
        ),
      }
}

export const ids = {
  ComHypercertImpactclaim: 'com.hypercert.impactclaim',
} as const
