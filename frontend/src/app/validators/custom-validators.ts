import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

const IPV4_REGEX =
  /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/;

export function ipAddressValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const raw = control.value;
    if (typeof raw !== 'string' || raw.trim().length === 0) {
      return null;
    }
    return IPV4_REGEX.test(raw.trim()) ? null : { ipAddress: true };
  };
}

export function logEntryCrossFieldValidator(): ValidatorFn {
  return (group: AbstractControl): ValidationErrors | null => {
    const action = group.get('action')?.value;
    const username = (group.get('username')?.value ?? '').trim();
    const url = (group.get('url')?.value ?? '').trim();

    if ((action === 'LOGIN_SUCCESS' || action === 'LOGIN_FAILED') && !username) {
      return { usernameRequired: true };
    }
    if (action === 'REQUEST' && !url) {
      return { urlRequired: true };
    }
    return null;
  };
}
