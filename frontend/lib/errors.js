// Turns an axios error into a message a student can act on.
const KNOWN = {
  "Invalid credentials": "The email or password is incorrect.",
  "User already exists":
    "An account with this email already exists. Try signing in instead.",
  "Email, password, and name required":
    "Please fill in your name, email and password.",
  "User not found": "We could not find an account with this email.",
  "Invalid or expired OTP": "That code is wrong or has expired. Request a new one.",
};

export function getErrorMessage(error, fallback = "Something went wrong. Please try again.") {
  // The request never got an answer: offline, wrong server address, CORS.
  if (!error?.response) {
    return "Cannot reach the server. Check your internet connection and try again.";
  }

  const { status, data } = error.response;
  const serverMessage = data?.message;

  if (serverMessage && KNOWN[serverMessage]) return KNOWN[serverMessage];
  if (status >= 500) {
    return "The server had a problem. Please try again in a moment.";
  }
  if (status === 429) return "Too many attempts. Please wait a moment and try again.";
  return serverMessage || fallback;
}
