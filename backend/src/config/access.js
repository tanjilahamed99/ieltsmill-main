// The pages an admin can open for a student. The dashboard is not listed:
// every approved student always has it.
const PAGE_KEYS = [
  "full-test",
  "reading",
  "writing",
  "vocabulary",
  "grammar",
  "article",
];

// "reject" is the old spelling that may still be stored on older users.
const isRejected = (status) => status === "rejected" || status === "reject";

module.exports = { PAGE_KEYS, isRejected };
