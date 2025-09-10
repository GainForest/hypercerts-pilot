/**
 * GENERATED CODE - DO NOT MODIFY
 */
import { type ValidationResult, BlobRef } from '@atproto/lexicon'
import { CID } from 'multiformats/cid'
import { validate as _validate } from '../../../lexicons'
import { type $Typed, is$typed as _is$typed, type OmitKey } from '../../../util'

const is$typed = _is$typed,
  validate = _validate
const id = 'com.hypercert.impactclaim'

export interface Record {
  $type: 'com.hypercert.impactclaim'
  impact_claim_id: string
  work_scope: string
  uri: string[]
  work_start_time: string
  work_end_time: string
  description?: string
  contributors_uri?: string[]
  rights_uri?: string
  location_uri?: string
  [k: string]: unknown
}

const hashRecord = 'main'

export function isRecord<V>(v: V) {
  return is$typed(v, id, hashRecord)
}

export function validateRecord<V>(v: V) {
  return validate<Record & V>(v, id, hashRecord, true)
}
