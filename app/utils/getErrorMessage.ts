
import axios from "axios";

const DEFAULT_ERROR = "Something went wrong. Please try again.";

function extractValidationErrors(errors: unknown): string | null {
  if (!errors || typeof errors !== "object") return null;

  const messages = Object.values(errors)
    .flatMap((value) =>
      Array.isArray(value) ? value : [value]
    )
    .filter((value): value is string => typeof value === "string");

  return messages.length ? messages.join(", ") : null;
}

export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data;

    if (typeof data === "string") {
      return data;
    }

    if (data && typeof data === "object") {
      const { detail, message, title, errors } = data;

      if (typeof detail === "string" && detail.trim()) {
        return detail;
      }

      if (typeof message === "string" && message.trim()) {
        return message;
      }

      const validationError = extractValidationErrors(errors);

      if (validationError) {
        return validationError;
      }

      if (typeof title === "string" && title.trim()) {
        return title;
      }
    }

    return error.message || DEFAULT_ERROR;
  }

  if (error instanceof Error) {
    return error.message;
  }

  if (typeof error === "string") {
    return error;
  }

  return DEFAULT_ERROR;
}
