import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  TablerIconComponent,
  IconUser,
  IconMail,
  IconPhone,
  IconMapPin,
} from '@tabler/icons-angular';

type ContactField = 'firstName' | 'lastName' | 'email' | 'phone' | 'message';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, TablerIconComponent],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  readonly icons = {
    user: IconUser,
    mail: IconMail,
    phone: IconPhone,
    mapPin: IconMapPin,
  };

  contactForm = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: '',
  };

  errors: Partial<Record<ContactField, string>> = {};
  alertMessage = '';
  successMessage = '';

  private readonly emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  private readonly phoneRegex = /^\d{8}$/;

  clearFieldError(field: ContactField) {
    if (this.errors[field]) {
      delete this.errors[field];
    }
    if (this.alertMessage) {
      this.alertMessage = '';
    }
  }

  validateForm(): boolean {
    const nextErrors: Partial<Record<ContactField, string>> = {};
    const firstName = this.contactForm.firstName.trim();
    const lastName = this.contactForm.lastName.trim();
    const email = this.contactForm.email.trim();
    const phone = this.contactForm.phone.trim();
    const message = this.contactForm.message.trim();

    if (!firstName) {
      nextErrors.firstName = 'First name is required.';
    } else if (firstName.length < 2) {
      nextErrors.firstName = 'First name must be at least 2 characters.';
    }

    if (!lastName) {
      nextErrors.lastName = 'Last name is required.';
    } else if (lastName.length < 2) {
      nextErrors.lastName = 'Last name must be at least 2 characters.';
    }

    if (!email) {
      nextErrors.email = 'Email is required.';
    } else if (!this.emailRegex.test(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

if (phone) {
  const normalizedPhone = phone
    .replace(/[\s().-]/g, '')
    .replace(/^\+216/, '');

  if (!this.phoneRegex.test(normalizedPhone)) {
    nextErrors.phone = 'Please enter a valid 8-digit phone number.';
  }
}

    if (!message) {
      nextErrors.message = 'Please enter a message.';
    } else if (message.length < 10) {
      nextErrors.message = 'Message should be at least 10 characters.';
    }

    this.errors = nextErrors;

    if (Object.keys(nextErrors).length > 0) {
      this.alertMessage = 'Please fix the highlighted fields before sending.';
      this.successMessage = '';
      return false;
    }

    this.alertMessage = '';
    return true;
  }

  sendMessage() {
    if (!this.validateForm()) {
      return;
    }

    this.successMessage = 'Thank you! Your message has been received.';
    this.alertMessage = '';
    this.errors = {};

    this.contactForm = {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      message: '',
    };
  }
}