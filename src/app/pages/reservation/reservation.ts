import { TablerIconComponent } from '@tabler/icons-angular';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

type ReservationField = 'name' | 'phone' | 'email' | 'guests' | 'date' | 'time';

@Component({
  selector: 'app-reservation',
  imports: [FormsModule, TablerIconComponent],
  templateUrl: './reservation.html',
  styleUrl: './reservation.css',
})
export class Reservation {
  reservation = {
    name: '',
    phone: '',
    email: '',
    guests: 2,
    date: '',
    time: '',
    comments: '',
  };

  errors: Partial<Record<ReservationField, string>> = {};
  alertMessage = '';
  guestNotice = '';
  confirmationMessage = '';

  private readonly emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  private readonly phoneRegex = /^[+]?[\d\s().-]{7,20}$/;

  clearFieldError(field: ReservationField) {
    if (this.errors[field]) {
      delete this.errors[field];
    }
    if (this.alertMessage) {
      this.alertMessage = '';
    }
  }

  changeGuests(amount: number) {
    const newValue = this.reservation.guests + amount;

    if (newValue < 1) {
      this.guestNotice = 'At least 1 guest is required.';
      return;
    }

    if (newValue > 20) {
      this.guestNotice = 'For groups over 20 guests, please call us directly.';
      return;
    }

    this.reservation.guests = newValue;
    this.guestNotice = '';
    this.clearFieldError('guests');
  }

  private getTodayIsoDate(): string {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  validateForm(): boolean {
    const nextErrors: Partial<Record<ReservationField, string>> = {};
    const name = this.reservation.name.trim();
    const phone = this.reservation.phone.trim();
    const email = this.reservation.email.trim();
    const date = this.reservation.date.trim();
    const time = this.reservation.time.trim();
    const today = this.getTodayIsoDate();

    if (!name) {
      nextErrors.name = 'Name is required.';
    } else if (name.length < 2) {
      nextErrors.name = 'Name must be at least 2 characters.';
    }

    if (!phone) {
      nextErrors.phone = 'Phone number is required.';
    } else if (!this.phoneRegex.test(phone)) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }

    if (!email) {
      nextErrors.email = 'Email is required.';
    } else if (!this.emailRegex.test(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (this.reservation.guests < 1 || this.reservation.guests > 20) {
      nextErrors.guests = 'Guests must be between 1 and 20.';
    }

    if (!date) {
      nextErrors.date = 'Please choose a date.';
    } else if (date < today) {
      nextErrors.date = 'Reservation date cannot be in the past.';
    }

    if (!time) {
      nextErrors.time = 'Please choose a time.';
    } else if (date === today) {
      const now = new Date();
      const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      if (time < currentTime) {
        nextErrors.time = 'Please choose a later time for today.';
      }
    }

    this.errors = nextErrors;

    if (Object.keys(nextErrors).length > 0) {
      this.alertMessage = 'Please complete all required fields correctly.';
      this.confirmationMessage = '';
      return false;
    }

    this.alertMessage = '';
    return true;
  }

  submitReservation() {
    if (!this.validateForm()) {
      return;
    }

    const guestName = this.reservation.name.trim();
    this.confirmationMessage = `Thank you, ${guestName}! Your reservation request for ${this.reservation.guests} guest(s) on ${this.reservation.date} at ${this.reservation.time} has been received.`;
    this.alertMessage = '';
    this.guestNotice = '';
    this.errors = {};

    this.reservation = {
      name: '',
      phone: '',
      email: '',
      guests: 2,
      date: '',
      time: '',
      comments: '',
    };
  }
}