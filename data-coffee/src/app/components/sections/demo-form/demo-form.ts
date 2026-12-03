import { Component, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-demo-form',
  styleUrl: './demo-form.css',
  templateUrl: './demo-form.html',
})
export class DemoForm {
  protected readonly formState = signal<'idle' | 'submitting' | 'success' | 'error'>('idle');
  protected readonly formNotice = signal('');

  protected async submitDemo(form: NgForm): Promise<void> {
    if (form.invalid) {
      form.form.markAllAsTouched();
      this.formState.set('error');
      this.formNotice.set('Please add your name, a valid work email, and your company.');
      return;
    }

    this.formState.set('submitting');
    this.formNotice.set('');
    try {
      const response = await fetch('/api/demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form.value),
      });
      const result = await response.json() as { message?: string; error?: string };
      if (!response.ok) throw new Error(result.error ?? 'We could not submit your request. Please try again.');
      this.formState.set('success');
      this.formNotice.set(result.message ?? 'Thanks. Your demo request has been received.');
      form.resetForm();
    } catch (error) {
      this.formState.set('error');
      this.formNotice.set(error instanceof Error ? error.message : 'Connection error. Please try again.');
    }
  }
}
