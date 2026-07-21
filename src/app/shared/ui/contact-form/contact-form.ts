import { Component, computed, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ContactContent, SelectOption } from '../../../core/models/landing.model';

/** Fallback options when the content doesn't provide its own program list. */
const DEFAULT_INTERESTS: readonly SelectOption[] = [
  { value: 'general', label: 'Información general' },
];

/**
 * Lead-capture form ("Contact me / request info").
 *
 * Validation is fully client-side. There is no backend yet, so a valid
 * submission only shows an inline success state — no alert dialogs, no
 * console noise. Wire `onSubmit()` to a real API (e.g. Firebase) later.
 */
@Component({
  selector: 'app-contact-form',
  imports: [ReactiveFormsModule],
  templateUrl: './contact-form.html',
  styleUrl: './contact-form.scss',
})
export class ContactForm {
  private readonly fb = inject(FormBuilder);

  readonly content = input.required<ContactContent>();

  protected readonly submitted = signal(false);

  /** Program dropdown, driven by content so the form stays reusable. */
  protected readonly interests = computed<readonly SelectOption[]>(
    () => this.content().interests ?? DEFAULT_INTERESTS,
  );

  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    phone: [''],
    interest: ['', [Validators.required]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  protected onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitted.set(true);
    this.form.reset({ interest: '' });
  }

  protected newRequest(): void {
    this.submitted.set(false);
  }

  protected showError(field: string): boolean {
    const control = this.form.get(field);
    // Only after blur or submit — flagging while the user is still typing
    // their first characters is hostile UX.
    return !!control && control.invalid && control.touched;
  }
}
