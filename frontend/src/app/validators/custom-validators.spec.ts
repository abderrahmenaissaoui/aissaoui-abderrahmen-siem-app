import { FormControl, FormGroup } from '@angular/forms';
import { ipAddressValidator, logEntryCrossFieldValidator } from './custom-validators';

describe('Custom Validators', () => {
  it('ipAddressValidator accepts valid IPv4 and rejects invalid values', () => {
    const validator = ipAddressValidator();
    expect(validator(new FormControl('192.168.1.1'))).toBeNull();
    expect(validator(new FormControl('999.1.1.1'))).toEqual({ ipAddress: true });
    expect(validator(new FormControl(''))).toBeNull();
  });

  it('logEntryCrossFieldValidator requires username for login and url for REQUEST', () => {
    const group = new FormGroup(
      {
        action: new FormControl('LOGIN_FAILED'),
        username: new FormControl(''),
        url: new FormControl(''),
      },
      { validators: logEntryCrossFieldValidator() }
    );

    expect(group.errors).toEqual({ usernameRequired: true });
    group.patchValue({ username: 'admin' });
    expect(group.errors).toBeNull();

    group.patchValue({ action: 'REQUEST', url: '' });
    expect(group.errors).toEqual({ urlRequired: true });
    group.patchValue({ url: '/api/alerts' });
    expect(group.errors).toBeNull();
  });
});
