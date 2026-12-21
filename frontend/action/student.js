import API from "../lib/axios";

export const list = (type, p = 1, seriesId) => {
  return API.get(
    `/admin/tests/${type}?page=${p}&limit=20${seriesId ? `&seriesId=${seriesId}` : ""}`,
  );
};
export const listSeries = (page = 1) => {
  return API.get(`/test/series?page=${page}&limit=10`);
};
export const listTests = (type, page = 1, seriesId) => {
  return API.get(
    `/test/${type}?page=${page}&limit=10${seriesId ? `&seriesId=${seriesId.trim()}` : ""}`,
  );
};
export const getTest = (type, id) => {
  return API.get(`/test/${type}/${id}`);
};
export const startAttempt = (testType, testId, userId) => {
  return API.post("/test/attempts/start", { testType, testId, userId });
};
export const saveAnswers = (attemptId, answers, writingResponses) => {
  return API.put(`/test/attempts/${attemptId}/save`, {
    answers,
    writingResponses,
  });
};
export const submitAttempt = (
  attemptId,
  answers,
  writingResponses,
  timeSpent,
) => {
  return API.post(`/test/attempts/${attemptId}/submit`, {
    answers,
    writingResponses,
    timeSpent,
  });
};
export const getResult = (attemptId) => {
  return API.get(`test/attempts/${attemptId}/result`);
};
export const getUserAttempts = (userId, testType) => {
  return API.get(
    `/test/attempts?userId=${userId}${testType ? `&testType=${testType}` : ""}`,
  );
};
export const recordAttempt = (payload) => {
  return API.post("/test/attempts/record", payload);
};
export const deleteRecordedAttempt = (clientId) => {
  return API.delete(`/test/attempts/record/${encodeURIComponent(clientId)}`);
};
// The signed-in student's own attempts (the server ignores any userId).
export const getMyAttempts = (testType) => {
  return API.get(`/test/attempts?limit=100${testType ? `&testType=${testType}` : ""}`);
};
export const studentTotalAttempt = (userId) => {
  return API.get(`/auth/totalAttempt/${userId}`);
};

export const articleList = (type, page) => {
  return API.get(`/test/article/${type}?page=${page}`);
};
export const articleById = ({ id, type }) => {
  return API.get(`/test/article/${type}/${id}`);
};
export const getPublicWritingTest = ({ id, type }) => {
  return API.get(`/test/article/${type}/${id}`);
};
export const getMyWritingAttempts = ({ id, type }) => {
  return API.get(`/test/article/${type}/${id}`);
};

// Reading practice sets made in the admin panel (published only).
export const readingPracticeList = (type) => {
  return API.get(`/test/reading-practice${type ? `?type=${encodeURIComponent(type)}` : ""}`);
};
export const readingPracticeGet = (id) => {
  return API.get(`/test/reading-practice/${id}`);
};
