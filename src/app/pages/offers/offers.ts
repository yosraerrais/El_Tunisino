import { Component } from '@angular/core';
import { FeaturedCard } from '../../components/featured-card/featured-card';

@Component({
  selector: 'app-offers',
  imports: [FeaturedCard],
  templateUrl: './offers.html',
  styleUrl: './offers.css',
})
export class Offers {

  offers = [
    {
      name: 'Napoli à Deux',
      description: '1 Margherita pizza, 1 Diavola pizza and 2 lemonades(Limonata maison).',
      image: '/images/pizzas/napoli-a-deux.png',
      oldPrice: '64 DT',
      newPrice: '54 DT'
    },
    {
      name: 'La Tavola in Famiglia',
      description: '1 Margherita pizza, 1 Prosciutto e Funghi pizza, 1 Gnocchi alla Sorrentina and 4 glasses of homemade lemonade.',
      image: '/images/pizzas/family-offer.png',
      oldPrice: '111 DT',
      newPrice: '99 DT'
    },
    {
      name: 'La Grande Tavolata',
      description: '1 Quattro Formaggi pizza  +  1 Ortolana pizza, 1 Pistacchio pizza  +  1 Paccheri allo Scarpariello, 2 Tiramisù  +  4 glasses of house lemonade',
      image: '/images/pizzas/italian-feast.png',
      oldPrice: '167 DT',
      newPrice: '149 DT'
    }
  ];

}
