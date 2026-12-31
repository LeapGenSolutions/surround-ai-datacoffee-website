import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SignUpPage } from './sign-up-page';

describe('SignUpPage enable logic', () => {
  let fixture: ComponentFixture<SignUpPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignUpPage],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(SignUpPage);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  function submitButton(): HTMLButtonElement {
    const form = fixture.nativeElement.querySelector('form') as HTMLFormElement;
    return form.querySelector('button[type="submit"]') as HTMLButtonElement;
  }

  function setField(id: string, value: string): void {
    const element = fixture.nativeElement.querySelector(`#${id}`) as HTMLInputElement | HTMLSelectElement;
    element.value = value;
    element.dispatchEvent(new Event('input'));
    element.dispatchEvent(new Event('change'));
    fixture.detectChanges();
  }

  function goToStepTwo(): void {
    setField('firstName', 'Ada');
    setField('lastName', 'Lovelace');
    setField('email', 'ada@acme.com');
    setField('company', 'Acme Inc.');
    setField('jobTitle', 'Engineer');
    setField('department', 'Engineering');
    submitButton().click();
    fixture.detectChanges();
  }

  it('keeps Continue disabled until every required field is valid', () => {
    expect(submitButton().disabled).toBe(true);

    setField('firstName', 'Ada');
    setField('lastName', 'Lovelace');
    setField('email', 'ada@acme.com');
    setField('company', 'Acme Inc.');
    setField('jobTitle', 'Engineer');
    setField('department', 'Engineering');

    expect(submitButton().disabled).toBe(false);
  });

  it('keeps Continue disabled for an invalid email', () => {
    setField('firstName', 'Ada');
    setField('lastName', 'Lovelace');
    setField('email', 'not-an-email');
    setField('company', 'Acme Inc.');
    setField('jobTitle', 'Engineer');
    setField('department', 'Engineering');

    expect(submitButton().disabled).toBe(true);
  });

  it('enables Create account on step 2 with a valid password', () => {
    goToStepTwo();

    expect(fixture.nativeElement.querySelector('#password')).toBeTruthy();

    expect(submitButton().disabled).toBe(true);
    setField('password', 'long-enough-password');
    setField('confirmPassword', 'long-enough-password');

    expect(submitButton().disabled).toBe(false);
  });

  function fieldError(id: string): HTMLElement | null {
    const field = fixture.nativeElement.querySelector(`#${id}`) as HTMLElement;
    return field.closest('.field')?.querySelector('.field-error') ?? null;
  }

  it('clears the password error once the password is valid', () => {
    goToStepTwo();
    setField('password', 'short');
    fixture.detectChanges();
    expect(fieldError('password')).toBeTruthy();

    setField('password', 'long-enough-password');
    fixture.detectChanges();
    expect(fieldError('password')).toBeNull();
  });

  it('flags a mismatched confirm password and clears it when fixed', () => {
    goToStepTwo();
    setField('password', 'long-enough-password');
    setField('confirmPassword', 'different-password');
    fixture.detectChanges();
    expect(fieldError('confirmPassword')).toBeTruthy();
    expect(submitButton().disabled).toBe(true);

    setField('confirmPassword', 'long-enough-password');
    fixture.detectChanges();
    expect(fieldError('confirmPassword')).toBeNull();
    expect(submitButton().disabled).toBe(false);
  });
});