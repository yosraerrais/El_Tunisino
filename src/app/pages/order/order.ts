import { Component, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule, NgForm } from '@angular/forms';
import { TablerIconComponent } from '@tabler/icons-angular';
import { CartService, CartItem } from '../../services/cart.service';

export interface CustomerInfo {
  name: string;
  phone: string;
  deliveryType: 'pickup' | 'delivery';
  address: string;
  coupon: string;
  comments: string;
}

export interface SubmittedOrderSnapshot {
  customer: CustomerInfo;
  items: CartItem[];
  total: number;
  discountPercent: number;
  submittedAt: string;
}

export interface FeedbackMessage {
  type: 'ok' | 'error';
  text: string;
}

const DRAFT_STORAGE_KEY = 'app_order_draft_v1';
const SUBMITTED_STORAGE_KEY = 'app_submitted_order_v1';

@Component({
  selector: 'app-order',
  standalone: true,
  imports: [RouterLink, TablerIconComponent, FormsModule],
  templateUrl: './order.html',
  styleUrl: './order.css',
})
export class Order {
  private cartService = inject(CartService);
  private platformId = inject(PLATFORM_ID);
  private isBrowser = isPlatformBrowser(this.platformId);

  cartItems = this.cartService.items;

  customer: CustomerInfo = this.loadDraft() ?? {
    name: '',
    phone: '',
    deliveryType: 'pickup',
    address: '',
    coupon: '',
    comments: '',
  };

  submittedOrder: SubmittedOrderSnapshot | null = this.loadSubmittedOrder();

  couponFeedback: FeedbackMessage | null = null;
  discountPercent = 0;
  formFeedback: FeedbackMessage | null = null;

  get subtotal(): number {
    return this.cartItems().reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  }

  get total(): number {
    const discounted = this.subtotal * (1 - this.discountPercent / 100);
    return Math.max(0, Math.round(discounted * 100) / 100);
  }

  onDraftChange() {
    this.formFeedback = null;
    this.saveDraft();
  }

  onDeliveryTypeChange() {
    if (this.customer.deliveryType === 'pickup') {
      this.customer.address = '';
    }
    this.onDraftChange();
  }

  changeQuantity(item: CartItem, amount: number) {
    this.cartService.changeQuantity(item.name, amount);
    this.formFeedback = null;
  }

  removeItem(item: CartItem) {
    this.cartService.removeItem(item.name);
    this.formFeedback = null;
  }

  applyCoupon() {
    const code = this.customer.coupon.trim().toUpperCase();

    if (!code) {
      this.discountPercent = 0;
      this.couponFeedback = {
        type: 'error',
        text: 'Enter a coupon code first.',
      };
      return;
    }

    // Example coupon rule — replace with API validation when ready
    if (code === 'PIZZA10') {
      this.discountPercent = 10;
      this.couponFeedback = {
        type: 'ok',
        text: 'Coupon PIZZA10 applied (10% off).',
      };
    } else {
      this.discountPercent = 0;
      this.couponFeedback = {
        type: 'error',
        text: `Coupon "${code}" is not valid.`,
      };
    }

    this.saveDraft();
  }

  checkout(form: NgForm) {
    if (this.cartItems().length === 0) {
      this.formFeedback = {
        type: 'error',
        text: 'Your cart is empty. Add items before checking out.',
      };
      return;
    }

    // Mark all controls touched so field-level errors appear immediately
    form.control.markAllAsTouched();

    const trimmedName = this.customer.name.trim();
    const trimmedPhone = this.customer.phone.trim();
    const trimmedAddress = this.customer.address.trim();

    if (form.invalid || trimmedName.length < 2) {
      this.formFeedback = {
        type: 'error',
        text: 'Please fix the highlighted fields before proceeding.',
      };
      return;
    }

    if (this.customer.deliveryType === 'delivery' && trimmedAddress.length < 4) {
      this.formFeedback = {
        type: 'error',
        text: 'Please enter a valid delivery address for delivery orders.',
      };
      return;
    }

    const snapshot: SubmittedOrderSnapshot = {
      customer: {
        ...this.customer,
        name: trimmedName,
        phone: trimmedPhone,
        address: trimmedAddress,
      },
      items: this.cartItems().map((item) => ({ ...item })),
      total: this.total,
      discountPercent: this.discountPercent,
      submittedAt: new Date().toISOString(),
    };

    this.submittedOrder = snapshot;
    this.saveSubmittedOrder(snapshot);
    this.clearDraft();

    this.cartService.clearCart();
    this.discountPercent = 0;
    this.couponFeedback = null;
    this.formFeedback = {
      type: 'ok',
      text: 'Order submitted successfully.',
    };
  }

  startNewOrder() {
    this.submittedOrder = null;
    this.formFeedback = null;
    this.clearSubmittedOrder();
  }

  private loadDraft(): CustomerInfo | null {
    if (!this.isBrowser) return null;
    try {
      const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw) as CustomerInfo;
    } catch {
      return null;
    }
  }

  private saveDraft() {
    if (!this.isBrowser) return;
    try {
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(this.customer));
    } catch {
      // Ignore storage errors
    }
  }

  private clearDraft() {
    if (!this.isBrowser) return;
    try {
      localStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }

  private loadSubmittedOrder(): SubmittedOrderSnapshot | null {
    if (!this.isBrowser) return null;
    try {
      const raw = localStorage.getItem(SUBMITTED_STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw) as SubmittedOrderSnapshot;
    } catch {
      return null;
    }
  }

  private saveSubmittedOrder(snapshot: SubmittedOrderSnapshot) {
    if (!this.isBrowser) return;
    try {
      localStorage.setItem(SUBMITTED_STORAGE_KEY, JSON.stringify(snapshot));
    } catch {
      // Ignore storage errors
    }
  }

  private clearSubmittedOrder() {
    if (!this.isBrowser) return;
    try {
      localStorage.removeItem(SUBMITTED_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }
}