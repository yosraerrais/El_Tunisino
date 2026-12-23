import { Component, inject } from '@angular/core';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart-toast',
  standalone: true,
  imports: [],
  templateUrl: './cart-toast.html',
  styleUrl: './cart-toast.css',
})
export class CartToast {
  private cartService = inject(CartService);

  message = this.cartService.toastMessage;

  dismiss() {
    this.cartService.dismissToast();
  }
}