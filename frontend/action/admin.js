import API from "../lib/axios";

export const adminSeriesList = (p = 1) => {
  return API.get(`/series?page=${p}&limit=20`);
};
export const adminSeriesCreate = (body) => {
  return API.post("/admin/series", body);
};
export const adminSeriesUpdate = (id, body) => {
  return API.put(`/admin/series/${id}`, body);
};
export const adminSeriesDelete = (id) => {
  return API.delete(`/admin/series/${id}`);
};

export const adminTestList = (type, p = 1, seriesId) => {
  return API.get(
    `/admin/tests/${type}?page=${p}&limit=20${seriesId ? `&seriesId=${seriesId}` : ""}`,
  );
};
export const adminGetTestOne = (type, id) => {
  return API.get(`/admin/test/${type}/${id}`);
};
export const adminTestCreate = (type, body) => {
  return API.post(`/admin/tests/${type}`, body);
};
export const adminTestUpdate = (type, id, body) => {
  return API.put(`/admin/tests/${type}/${id}`, body);
};
export const adminDeleteTest = (type, id) => {
  return API.delete(`/admin/tests/${type}/${id}`);
};
export const adminPublishTest = (type, id, pub) => {
  return API.patch(`/admin/tests/${type}/${id}/publish`, { isPublished: pub });
};
export const adminUploadAudio = (formData) => {
  return API.post("/admin/upload/audio", formData);
};
export const adminUploadImage = (formData) => {
  return API.post("/admin/upload/image", formData);
};

export const adminArticleCreate = ({ data, type }) => {
  return API.post(`/admin/article/${type}`, data);
};
export const adminArticleUpdate = ({ data, type, id }) => {
  return API.put(`/admin/article/${type}/${id}`, data);
};
export const adminArticleDelete = ({ id, type }) => {
  return API.delete(`/admin/article/${type}/${id}`);
};

export const adminGetAllUserData = () => {
  return API.get(`/admin/users`);
};
// `permissions` (optional) sets the opened pages in the same call, e.g. on approve.
export const adminUpdateUserStatus = (id, status, permissions) => {
  return API.put(
    `/admin/users/${id}/${status}`,
    permissions ? { permissions } : {},
  );
};
export const adminUpdateUserPermissions = (id, permissions) => {
  return API.put(`/admin/users/${id}/permissions`, { permissions });
};
export const adminDeleteUser = (id) => {
  return API.delete(`/admin/user/${id}`);
};

// ── Writing / full-test submissions (review, mark, email) ──
export const adminSubmissionList = ({ kind, status = "all", q = "", page = 1 }) => {
  const p = new URLSearchParams({ kind, status, page, limit: 20 });
  if (q) p.set("q", q);
  return API.get(`/admin/submissions?${p.toString()}`);
};
export const adminSubmissionGet = (id) => API.get(`/admin/submissions/${id}`);
export const adminSubmissionMark = (id, body) =>
  API.put(`/admin/submissions/${id}/mark`, body);
export const adminSubmissionEmail = (id) =>
  API.post(`/admin/submissions/${id}/email`);
