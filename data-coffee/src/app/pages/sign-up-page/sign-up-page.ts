import { Component, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-sign-up-page',
  templateUrl: './sign-up-page.html',
})
export class SignUpPage {
  protected readonly isSubmitting = signal(false);
  protected readonly notice = signal('');
  protected readonly isError = signal(false);

  protected async submit(form: NgForm): Promise<void> {
    if (form.invalid) {
      form.form.markAllAsTouched();
      this.isError.set(true);
      this.notice.set('Complete each field and use at least 8 characters for the password.');
      return;
    }

    this.isSubmitting.set(true);
    this.notice.set('');
    this.isError.set(false);

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form.value),
      });
      const result = await response.json() as { message?: string; error?: string };

      if (!response.ok) throw new Error(result.error ?? 'Unable to create account.');

      this.notice.set(result.message ?? 'Account created successfully.');
      form.resetForm();
    } catch (error) {
      this.isError.set(true);
      this.notice.set(error instanceof Error ? error.message : 'Unable to create account.');
    } finally {
      this.isSubmitting.set(false);
    }
  }
}
