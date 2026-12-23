import { Component, Input, inject } from '@angular/core';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-menu-card',
  standalone: true,
  imports: [],
  templateUrl: './menu-card.html',
  styleUrl: './menu-card.css',
})
export class MenuCard {
  private cartService = inject(CartService);

  @Input() name: string = '';
  @Input() description: string = '';
  @Input() price: string = '';
  @Input() image: string = '';

  added = false;

  addToOrder() {
    const numericPrice = Number(this.price.replace(/[^\d.]/g, ''));

    this.cartService.addItem({
      name: this.name,
      description: this.description,
      price: numericPrice,
      image: this.image
    });

    this.added = true;
    setTimeout(() => this.added = false, 1500);
  }
}
