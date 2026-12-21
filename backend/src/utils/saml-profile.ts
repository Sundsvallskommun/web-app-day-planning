import { Profile } from '@interfaces/profile.interface';
import { User } from '@interfaces/users.interface';

/**
 * Builds the session user from the IdP's SAML profile, or returns undefined when a required attribute is missing.
 * Reads both the ADFS claim names and the short Onegate names.
 */
export const getUserFromSamlProfile = (profile: Profile): User | undefined => {
  const givenName = profile['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/givenname'] ?? profile.givenName;
  const surname = profile['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/surname'] ?? profile.sn ?? profile.surname;
  const username = profile['urn:oid:0.9.2342.19200300.100.1.1'] ?? profile.username;

  if (!givenName || !surname || !username) return undefined;

  return {
    username,
    name: `${givenName} ${surname}`,
    givenName,
    surname,
  };
};
