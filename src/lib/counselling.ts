// Google Apps Script web app that appends each submission to the Learnovate Google Sheet.
export const FORM_ENDPOINT = "https://script.google.com/macros/s/AKfycbwR9fl7wpflQjsWMp2uM6ZLXWOs0I5Si6nggFAhz4cXEjvhZ_Zdu3fmex3ENOj3PqChNA/exec";

// Shape of the Free Counselling Request — every site form is mapped to this before sending.
export type CounsellingPayload = {
  name: string;
  phone: string;
  email: string;
  country: string;
  service: string;
  message: string;
};

export async function submitCounselling(payload: CounsellingPayload) {
  await fetch(FORM_ENDPOINT, {
    method: "POST",
    mode: "no-cors",
    // no-cors only allows "simple" content types; Apps Script reads the raw JSON from e.postData.contents.
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}
