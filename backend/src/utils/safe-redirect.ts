import { ORIGIN } from '@/config';

const getAllowedOrigins = (): string[] =>
  ORIGIN.split(',')
    .map(origin => origin.trim())
    .filter(origin => origin !== '');

/**
 * Returns a redirect target for a user-supplied URL (query parameter or SAML RelayState), or
 * undefined when it is not an http(s) URL on one of the origins in ORIGIN.
 *
 * The result is rebuilt from the allow-listed origin and only the path, query and hash of the
 * candidate, so the host we redirect to always comes from configuration, never from the request.
 */
export const getSafeRedirectUrl = (candidate: string): URL | undefined => {
  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    return undefined;
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return undefined;
  }

  const allowedOrigin = getAllowedOrigins().find(origin => origin === parsed.origin);
  if (!allowedOrigin) {
    return undefined;
  }

  // Assign the parts instead of resolving them against the origin: a path such as `//other.host/`
  // would otherwise be resolved as a protocol-relative URL and replace the host.
  const redirectUrl = new URL(allowedOrigin);
  redirectUrl.pathname = parsed.pathname;
  redirectUrl.search = parsed.search;
  redirectUrl.hash = parsed.hash;

  return redirectUrl;
};
