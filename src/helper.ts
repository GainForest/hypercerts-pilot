import type { ComAtprotoRepoGetRecord, ComAtprotoRepoListRecords } from "@atproto/api";

export const formatListRecordsResponse = (
  response: ComAtprotoRepoListRecords.Response
) => {
  return response.data.records.map(record => ({
    ...record.value,
    uri: record.uri,
  }));
};

export const formatGetRecordResponse = (
  response: ComAtprotoRepoGetRecord.Response
) => {
  return { ...response.data.value, uri: response.data.uri };
};
