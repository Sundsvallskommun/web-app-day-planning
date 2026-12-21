import { Profile } from '@interfaces/profile.interface';
import { describe, expect, it } from 'vitest';

import { getUserFromSamlProfile } from './saml-profile';

const baseProfile: Profile = { issuer: 'idp', nameID: 'name-id', nameIDFormat: 'transient' };

describe('getUserFromSamlProfile', () => {
  it('reads the short attribute names', () => {
    const user = getUserFromSamlProfile({
      ...baseProfile,
      givenName: 'Test',
      sn: 'Testsson',
      'urn:oid:0.9.2342.19200300.100.1.1': 'tes01tes',
    });

    expect(user).toEqual({ username: 'tes01tes', name: 'Test Testsson', givenName: 'Test', surname: 'Testsson' });
  });

  it('reads the ADFS claim names', () => {
    const user = getUserFromSamlProfile({
      ...baseProfile,
      'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/givenname': 'Test',
      'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/surname': 'Testsson',
      username: 'tes01tes',
    });

    expect(user?.name).toBe('Test Testsson');
    expect(user?.username).toBe('tes01tes');
  });

  it('returns undefined when the name or username is missing', () => {
    expect(getUserFromSamlProfile({ ...baseProfile, givenName: 'Test', sn: 'Testsson' })).toBeUndefined();
    expect(getUserFromSamlProfile({ ...baseProfile, sn: 'Testsson', username: 'tes01tes' })).toBeUndefined();
  });
});
