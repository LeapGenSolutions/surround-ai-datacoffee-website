import { Injectable, signal } from '@angular/core';

export interface AccountDetails {
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  jobTitle: string;
  department: string;
  companySize: string;
}

export type SignUpStep = 'details' | 'password';

export interface SignUpResult {
  ok: boolean;
  message: string;
}

/**
 * Adapter for the account API.
 *
 * Sri owns the login/API side. Until that endpoint is agreed, `register`
 * returns a clearly-labelled "not connected" result instead of faking a
 * success. Swap the body of `register` for the real call (for example a
 * POST to the sign-up endpoint) and the rest of the flow keeps working.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  readonly currentStep = signal<SignUpStep>('details');

  readonly account = signal<AccountDetails | null>(null);

  nextStep(): void {
    this.currentStep.set('password');
  }

  async register(_details: AccountDetails, _password: string): Promise<SignUpResult> {
    return {
      ok: false,
      message: 'Account creation is not connected yet. Our team is finishing the sign-up API — please try again shortly or email hello@datacoffee.ai.',
    };
  }

  signInWith(provider: 'microsoft' | 'google'): Promise<SignUpResult> {
    return Promise.resolve({
      ok: false,
      message: `${provider} sign-in is not connected yet. Our team is finishing the account login integration.`,
    });
  }
}