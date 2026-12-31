import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService, type AccountDetails } from '../../core/auth.service';

export const DEPARTMENTS = [
  'Engineering',
  'Product',
  'Design',
  'Sales',
  'Marketing',
  'Customer Success',
  'Finance',
  'Operations',
  'Legal & Compliance',
  'People',
  'IT',
  'Other',
];

export const COMPANY_SIZES = [
  '1–10',
  '11–50',
  '51–200',
  '201–500',
  '501–1,000',
  '1,001–5,000',
  '5,001+',
  'Not sure yet',
];

@Component({
  selector: 'app-sign-up-page',
  imports: [RouterLink],
  templateUrl: './sign-up-page.html',
  styleUrl: './sign-up-page.css',
})
export class SignUpPage {
  protected readonly auth = inject(AuthService);

  protected readonly departments = DEPARTMENTS;
  protected readonly companySizes = COMPANY_SIZES;

  protected readonly submitting = signal(false);
  protected readonly errorMessage = signal('');
  protected readonly notice = signal('');
  protected readonly step = signal<'details' | 'password'>('details');

  private readonly firstName = signal('');
  private readonly lastName = signal('');
  private readonly email = signal('');
  private readonly company = signal('');
  private readonly jobTitle = signal('');
  private readonly department = signal('');
  private readonly companySize = signal('');
  private readonly password = signal('');
  private readonly confirmPassword = signal('');

  protected readonly firstNameValue = this.firstName.asReadonly();
  protected readonly lastNameValue = this.lastName.asReadonly();
  protected readonly emailValue = this.email.asReadonly();
  protected readonly companyValue = this.company.asReadonly();
  protected readonly jobTitleValue = this.jobTitle.asReadonly();
  protected readonly departmentValue = this.department.asReadonly();
  protected readonly companySizeValue = this.companySize.asReadonly();
  protected readonly passwordValue = this.password.asReadonly();
  protected readonly confirmPasswordValue = this.confirmPassword.asReadonly();

  private readonly emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  protected readonly firstNameError = computed(() => (this.firstName().trim() === '' ? 'Enter your first name.' : ''));
  protected readonly lastNameError = computed(() => (this.lastName().trim() === '' ? 'Enter your last name.' : ''));
  protected readonly emailError = computed(() => {
    const value = this.email().trim().toLowerCase();
    if (value === '') return 'Enter your work email.';
    if (!this.emailPattern.test(value)) return 'Enter a valid email address, like you@company.com.';
    return '';
  });
  protected readonly companyError = computed(() => (this.company().trim() === '' ? 'Enter your company name.' : ''));
  protected readonly jobTitleError = computed(() => (this.jobTitle().trim() === '' ? 'Enter your job title.' : ''));
  protected readonly departmentError = computed(() => (this.department() === '' ? 'Choose your department.' : ''));
  protected readonly passwordError = computed(() => {
    if (this.password() === '') return 'Choose a password with at least 8 characters.';
    if (this.password().length < 8) return 'Password must be at least 8 characters.';
    return '';
  });

  protected readonly confirmPasswordError = computed(() => {
    if (this.confirmPassword() === '') return '';
    if (this.password() !== this.confirmPassword()) return 'Passwords do not match.';
    return '';
  });

  protected readonly canContinue = computed(() => !this.firstNameError() && !this.lastNameError() && !this.emailError() && !this.companyError() && !this.jobTitleError() && !this.departmentError());

  protected readonly canSubmit = computed(() => this.canContinue() && !this.passwordError() && !this.confirmPasswordError() && !this.submitting());

  protected nextStep(): void {
    if (!this.canContinue()) return;
    this.step.set('password');
    this.errorMessage.set('');
  }

  protected backToDetails(): void {
    this.step.set('details');
    this.errorMessage.set('');
  }

  protected async submit(): Promise<void> {
    if (!this.canSubmit()) return;
    this.submitting.set(true);
    this.errorMessage.set('');
    this.notice.set('');

    const details: AccountDetails = {
      firstName: this.firstName().trim(),
      lastName: this.lastName().trim(),
      email: this.email().trim().toLowerCase(),
      company: this.company().trim(),
      jobTitle: this.jobTitle().trim(),
      department: this.department(),
      companySize: this.companySize(),
    };

    const result = await this.auth.register(details, this.password());
    this.submitting.set(false);

    if (result.ok) {
      this.notice.set('Account created. Check your email to confirm, then sign in.');
      return;
    }
    this.errorMessage.set(result.message);
  }
}