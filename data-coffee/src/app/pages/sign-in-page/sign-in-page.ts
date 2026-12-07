import { Component, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-sign-in-page',
  templateUrl: './sign-in-page.html',
})
export class SignInPage {
  protected readonly isSubmitting = signal(false);
  protected readonly notice = signal('');
  protected readonly isError = signal(false);

  private readonly productAppUrl =
    (globalThis as typeof globalThis & { DATACOFFEE_APP_URL?: string }).DATACOFFEE_APP_URL
    ?? 'http://localhost:3000/chats';

  protected async submit(form: NgForm): Promise<void> {
    if (form.invalid) {
      form.form.markAllAsTouched();
      this.isError.set(true);
      this.notice.set('Enter a valid email address and password.');
      return;
    }

    this.isSubmitting.set(true);
    this.notice.set('');
    this.isError.set(false);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form.value),
      });
      const result = await response.json() as { account?: { name: string }; message?: string; error?: string };

      if (!response.ok) throw new Error(result.error ?? 'Unable to sign in.');

      this.notice.set(result.message ?? `Welcome back${result.account?.name ? `, ${result.account.name}` : ''}.`);
      window.setTimeout(() => {
        window.location.assign(this.productAppUrl);
      }, 350);
    } catch (error) {
      this.isError.set(true);
      this.notice.set(error instanceof Error ? error.message : 'Unable to sign in.');
    } finally {
      this.isSubmitting.set(false);
    }
  }
}
