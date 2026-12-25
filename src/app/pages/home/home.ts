import {
  Component,
  OnInit,
  OnDestroy,
  ChangeDetectorRef,
  inject,
  PLATFORM_ID,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MenuCard } from '../../components/menu-card/menu-card';
import { FeaturedCard } from '../../components/featured-card/featured-card';
import { BackToTop } from '../../components/back-to-top/back-to-top';
import { Subscription } from 'rxjs';

interface HeroButton {
  label: string;
  link: string;
  style: string;
}

interface HeroSlide {
  image: string;
  title: string;
  description: string;
  buttons: HeroButton[];
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, MenuCard, FeaturedCard, BackToTop],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit, OnDestroy {
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly slideDurationMs = 7000;

private readonly route = inject(ActivatedRoute);

private fragmentSubscription?: Subscription;
private fragmentTimeout?: ReturnType<typeof setTimeout>;
private highlightTimeout?: ReturnType<typeof setTimeout>;

  // Signature pizzas
  signaturePizzas = [
    {
      name: 'Divola',
      description:
        'San Marzano tomatoes, fior di latte mozzarella, spicy salami, fresh basil, extra-virgin olive oil.',
      price: '28 DT',
      image: 'images/pizzas/diavola.png',
    },
    {
      name: 'Bufalina',
      description:
        'San Marzano tomatoes, mozzarella di bufala, fresh basil, extra-virgin olive oil.',
      price: '30 DT',
      image: 'images/pizzas/bufalina.png',
    },
    {
      name: 'Ortolana',
      description:
        'San Marzano tomatoes, fior di latte mozzarella, grilled zucchini, eggplant, bell peppers, fresh basil, extra-virgin olive oil.',
      price: '27 DT',
      image: 'images/pizzas/ortolana.png',
    },
    {
      name: 'Pistacchio',
      description:
        'Fior di latte mozzarella, mortadella, stracciatella cheese, crushed pistachios, fresh basil, extra-virgin olive oil.',
      price: '45 DT',
      image: 'images/pizzas/pistacchio.png',
    },
  ];

  monthlyOffers = [
    {
      name: 'Napoli à Deux',
      description:
        '1 Margherita pizza, 1 Diavola pizza, 2 lemonades (Limonata maison)',
      image: 'images/pizzas/napoli-a-deux.png',
      oldPrice: '64 DT',
      newPrice: '50 DT',
    },
    {
      name: 'La Tavola in Famiglia',
      description:
        '1 Margherita pizza + 1 Prosciutto e Funghi pizza + 1 Gnocchi alla Sorrentina + 4 glasses of house lemonade',
      image: 'images/pizzas/family-offer.png',
      oldPrice: '111 DT',
      newPrice: '99 DT',
    },
    {
      name: 'La Grande Tavolata',
      description:
        '1 Quattro Formaggi pizza + 1 Ortolana pizza + 1 Pistacchio pizza + 1 Paccheri allo Scarpariello + 2 Tiramisù + 4 glasses of house lemonade',
      image: 'images/pizzas/italian-feast.png',
      oldPrice: '167 DT',
      newPrice: '140 DT',
    },
  ];

  slides: HeroSlide[] = [
    {
      image: 'images/home/hero-pizza.png',
      title: 'EL TUNISINO, Pizzeria Napoletana',
      description: 'Napoli nel cuore. Tunisia nell’anima.',
      buttons: [
        {
          label: 'Reserve a Table',
          link: '/reservation',
          style: 'btn-primary',
        },
        {
          label: 'Order Now',
          link: '/order',
          style: 'btn-secondary',
        },
      ],
    },
    {
      image: 'images/home/hero-pizza-2.png',
      title: 'Ready to taste Naples!',
      description: 'Order your favorite pizza or join us at the restaurant.',
      buttons: [
        {
          label: 'Reserve a Table',
          link: '/reservation',
          style: 'btn-primary',
        },
        {
          label: 'Order Now',
          link: '/order',
          style: 'btn-secondary',
        },
      ],
    },
  ];

  currentSlide = 0;
  private sliderInterval?: ReturnType<typeof setInterval>;

ngOnInit(): void {
  if (isPlatformBrowser(this.platformId)) {
    this.startSlider();

    this.fragmentSubscription = this.route.fragment.subscribe(fragment => {
      if (fragment !== 'opening-hours') {
        return;
      }

      if (this.fragmentTimeout) {
        clearTimeout(this.fragmentTimeout);
      }

      this.fragmentTimeout = setTimeout(() => {
        const element = document.getElementById('opening-hours');

        if (!element) return;

        element.scrollIntoView({
          behavior: 'smooth',
          block: 'center'
        });

        element.classList.remove('is-highlighted');

        // Restart the animation.
        void element.offsetWidth;

        element.classList.add('is-highlighted');

        if (this.highlightTimeout) {
          clearTimeout(this.highlightTimeout);
        }

        this.highlightTimeout = setTimeout(() => {
          element.classList.remove('is-highlighted');
        }, 2300);

      }, 300);
    });
  }
}

ngOnDestroy(): void {
  this.stopSlider();

  this.fragmentSubscription?.unsubscribe();

  if (this.fragmentTimeout) {
    clearTimeout(this.fragmentTimeout);
  }

  if (this.highlightTimeout) {
    clearTimeout(this.highlightTimeout);
  }
}

  private startSlider(): void {
    this.stopSlider();

    if (this.slides.length <= 1) {
      return;
    }

    this.sliderInterval = setInterval(() => {
      this.currentSlide = (this.currentSlide + 1) % this.slides.length;
      this.cdr.markForCheck();
    }, this.slideDurationMs);
  }

  private stopSlider(): void {
    if (this.sliderInterval !== undefined) {
      clearInterval(this.sliderInterval);
      this.sliderInterval = undefined;
    }
  }
}