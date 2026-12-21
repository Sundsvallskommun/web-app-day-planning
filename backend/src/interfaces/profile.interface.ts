import { Profile as SamlProfile } from '@node-saml/passport-saml';

// Field names depend on the federation system (Onegate vs ADFS), so each attribute has two possible names.
export interface Profile extends SamlProfile {
  givenName?: string;
  'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/givenname'?: string;
  surname?: string;
  sn?: string;
  'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/surname'?: string;
  username?: string;
  'urn:oid:0.9.2342.19200300.100.1.1'?: string;
}
