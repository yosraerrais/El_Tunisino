import { Component, Input, inject } from '@angular/core';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-featured-card',
  standalone: true,
  imports: [],
  templateUrl: './featured-card.html',
  styleUrl: './featured-card.css',
})
export class FeaturedCard {
  private cartService = inject(CartService);

  @Input() name: string = '';
  @Input() description: string = '';
  @Input() image: string = '';
  @Input() oldPrice: string = '';
  @Input() newPrice: string = '';

  added = false;

  addToOrder() {
    const numericPrice = Number(this.newPrice.replace(/[^\d.]/g, ''));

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
