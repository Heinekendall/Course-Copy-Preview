import { isHTTPError, isNetworkError, isTimeoutError, type KyError } from "ky";
import capitalize from "lodash/capitalize.js";
import toSnakeCase from "lodash/snakeCase.js";
import words from "lodash/words.js";
import { pushGTM } from "mt-gtm-lib";

import { APP_PAGES } from "../constants/routingConstants.ts";

const getErrorType = (error: KyError) => {
  if (isTimeoutError(error)) return "request_timeout";
  if (isNetworkError(error)) return "request_blocked";
  if (isHTTPError(error)) return toSnakeCase(error.response.statusText);
};
const getErrorCategory = (error: KyError) => {
  if (isTimeoutError(error) || isNetworkError(error)) return "client_errors";
  if (
    isHTTPError(error) &&
    error.response.status >= 400 &&
    error.response.status < 500
  )
    return "invalid_requests";
  if (isHTTPError(error) && error.response.status >= 500)
    return "server_errors";
  return "generic_errors";
};
const getErrorLocation = () => {
  const route = window.location.pathname.replace(import.meta.env.BASE_URL, "");
  const locationName = ["Mindtap UI"];

  for (const [key, path] of Object.entries(APP_PAGES)) {
    if (route.startsWith(path)) {
      const page = words(key).map(capitalize).join(" ");
      locationName.push(page);
    }
  }

  return locationName.join(" - ");
};
export function pushGTMErrorEvent(error: KyError, errorDescription?: string) {
  if (!(isHTTPError(error) || isTimeoutError(error) || isNetworkError(error)))
    return;

  const body = isHTTPError(error) ? (error.data ?? "") : "";
  const status = isHTTPError(error) ? error.response.status : 0;
  pushGTM({
    event: "error-occurred",
    error_type: getErrorType(error),
    error_category: getErrorCategory(error),
    error_code: status,
    error_description: `Failed to ${errorDescription ?? "request data"}`,
    error_location: getErrorLocation(),
    api_endpoint: error.request.url,
    page_url: window.location.href,
    server_response: JSON.stringify(body).slice(0, 1024), // limit to 1kb
  });
}
