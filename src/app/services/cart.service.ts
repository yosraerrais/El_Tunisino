import {
  Injectable,
  PLATFORM_ID,
  inject,
  signal,
  computed
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export interface CartItem {
  name: string;
  description: string;
  price: number;
  image: string;
  quantity: number;
}

const CART_STORAGE_KEY = 'app_cart_items_v1';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private platformId = inject(PLATFORM_ID);
  private isBrowser = isPlatformBrowser(this.platformId);

  private cartItems = signal<CartItem[]>(this.loadFromStorage());

  items = this.cartItems.asReadonly();

cartCount = computed(() =>
  this.cartItems().reduce((total, item) => total + item.quantity, 0)
);

private toast = signal<string | null>(null);

toastMessage = this.toast.asReadonly();

private toastTimeout?: ReturnType<typeof setTimeout>;

addItem(item: Omit<CartItem, 'quantity'>) {
  this.cartItems.update((items) => {
    const existingItem = items.find(
      (cartItem) => cartItem.name === item.name
    );

    const next = existingItem
      ? items.map((cartItem) =>
          cartItem.name === item.name
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        )
      : [...items, { ...item, quantity: 1 }];

    this.saveToStorage(next);
    return next;
  });

  this.showToast(`${item.name} added to your order`);
}

  changeQuantity(name: string, amount: number) {
    this.cartItems.update((items) => {
      const next = items
        .map((item) =>
          item.name === name ? { ...item, quantity: item.quantity + amount } : item
        )
        .filter((item) => item.quantity > 0);

      this.saveToStorage(next);
      return next;
    });
  }

  removeItem(name: string) {
    this.cartItems.update((items) => {
      const next = items.filter((item) => item.name !== name);
      this.saveToStorage(next);
      return next;
    });
  }

  clearCart() {
    this.cartItems.set([]);
    this.saveToStorage([]);
  }

  private loadFromStorage(): CartItem[] {
    if (!this.isBrowser) {
      return [];
    }

    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      if (!raw) {
        return [];
      }
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  private saveToStorage(items: CartItem[]) {
    if (!this.isBrowser) {
      return;
    }

    try {
      if (items.length === 0) {
        localStorage.removeItem(CART_STORAGE_KEY);
      } else {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
      }
    } catch {

    }
  }
  showToast(message: string) {
  if (!this.isBrowser) {
    return;
  }

  this.toast.set(message);

  if (this.toastTimeout) {
    clearTimeout(this.toastTimeout);
  }

  this.toastTimeout = setTimeout(() => {
    this.toast.set(null);
  }, 2500);
}

dismissToast() {
  this.toast.set(null);

  if (this.toastTimeout) {
    clearTimeout(this.toastTimeout);
  }
}
}