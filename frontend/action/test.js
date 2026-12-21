import API from "../lib/axios";

export const updateTestSession = ({ testId, sessionData }) => {
  return API.put(`/test/test-sessions/${testId}`, sessionData);
};

export const getTestSession = ({ testId }) => {
  return API.get(`/test/test-sessions/${testId}`);
};

export const deleteTestSession = ({ testId }) => {
  return API.delete(`/test/test-sessions/${testId}`);
};

export const writingList = ({ part = 1, type, page = 1, limit = 10, q }) => {
  const params = new URLSearchParams({ page, limit });
  if (type && type !== "all") params.set("type", type);
  if (q) params.set("q", q);
  return API.get(`/test/writing/part${part}?${params.toString()}`);
};

export const writingById = ({ part, testNumber }) => {
  return API.get(`/test/writing/part${part}/${testNumber}`);
};
// The student's own submitted writing tasks (newest first).
export const getMyWritingAttempts = () => {
  return API.get("/test/attempts?testType=writing&limit=100&detail=1");
};

// Essay / chart types for the filter chips (managed in the admin panel).
export const writingTypes = (part = 2) => {
  return API.get(`/test/writing/types?part=${part}`);
};
