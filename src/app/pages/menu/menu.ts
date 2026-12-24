import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MenuCard } from '../../components/menu-card/menu-card';
import { IconX, TablerIconComponent } from '@tabler/icons-angular';
import { BackToTop } from '../../components/back-to-top/back-to-top';

interface MenuItem {
  name: string;
  description: string;
  price: string;
  image: string;
}

type MenuCategory = 'pizza' | 'pasta' | 'desserts' | 'drinks';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [
    FormsModule,
    MenuCard,
    TablerIconComponent,
    BackToTop
  ],
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu implements OnInit, OnDestroy {

  protected readonly closeIcon = IconX;

  private readonly mobileMaxWidth = 768;
  private readonly mobilePreviewLimit = 4;
  private mediaQuery?: MediaQueryList;
  private onMediaChange?: () => void;

  searchTerm = '';

  isMobile = false;
  expandedCategories: Record<MenuCategory, boolean> = {
    pizza: false,
    pasta: false,
    desserts: false,
    drinks: false,
  };

  pizzaItems: MenuItem[] = [
    {
      name: 'Margherita',
      description: 'San Marzano tomatoes, fior di latte mozzarella, fresh basil, extra-virgin olive oil.',
      price: '22 DT',
      image: 'images/pizzas/margherita.png'
    },
    {
      name: 'Marinara',
      description: 'San Marzano tomatoes, fresh garlic, oregano, extra-virgin olive oil.',
      price: '20 DT',
      image: 'images/pizzas/marinara.png'
    },
    {
      name: 'Diavola',
      description: 'San Marzano tomatoes, fior di latte mozzarella, spicy salami, fresh basil, extra-virgin olive oil.',
      price: '28 DT',
      image: 'images/pizzas/diavola.png'
    },
    {
      name: 'Bufalina',
      description: 'San Marzano tomatoes, mozzarella di bufala, fresh basil, extra-virgin olive oil.',
      price: '30 DT',
      image: 'images/pizzas/bufalina.png'
    },
    {
      name: 'Prosciutto e Funghi',
      description: 'San Marzano tomatoes, fior di latte mozzarella, cooked ham, mushrooms, fresh basil, extra-virgin olive oil.',
      price: '32 DT',
      image: 'images/pizzas/prosciutto.png'
    },
    {
      name: 'Quattro Formaggi',
      description: 'Fior di latte mozzarella, Gorgonzola, Parmigiano Reggiano, provolone.',
      price: '34 DT',
      image: 'images/pizzas/quattro.png'
    },
    {
      name: 'Capricciosa',
      description: 'San Marzano tomatoes, fior di latte mozzarella, cooked ham, mushrooms, artichokes, black olives, extra-virgin olive oil.',
      price: '36 DT',
      image: 'images/pizzas/capricciosa.png'
    },
    {
      name: 'Ortolana',
      description: 'San Marzano tomatoes, fior di latte mozzarella, grilled zucchini, eggplant, bell peppers, fresh basil, extra-virgin olive oil.',
      price: '27 DT',
      image: 'images/pizzas/ortolana.png'
    },
    {
      name: 'Parma',
      description: 'San Marzano tomatoes, fior di latte mozzarella, Prosciutto di Parma, fresh arugula, Parmigiano Reggiano shavings, extra-virgin olive oil.',
      price: '40 DT',
      image: 'images/pizzas/parma.png'
    },
    {
      name: 'burata',
      description: 'San Marzano tomatoes, fior di latte mozzarella, fresh burrata, cherry tomatoes, fresh basil, extra-virgin olive oil.',
      price: '42 DT',
      image: 'images/pizzas/burata.png'
    },
    {
      name: 'Pistacchio',
      description: 'Fior di latte mozzarella, mortadella, stracciatella cheese, crushed pistachios, fresh basil, extra-virgin olive oil.',
      price: '45 DT',
      image: 'images/pizzas/pistacchio.png'
    },
    {
      name: 'Tonno e Cipolla',
      description: 'San Marzano tomatoes, fior di latte mozzarella, tuna, red onion, black olives, extra-virgin olive oil.',
      price: '29 DT',
      image: 'images/pizzas/tonno.png'
    }
  ];

  pastaItems: MenuItem[] = [
    {
      name: 'Spaghetti al Pomodoro',
      description: 'Spaghetti, San Marzano tomato sauce, garlic, fresh basil, extra-virgin olive oil, Parmigiano Reggiano.',
      price: '22 DT',
      image: 'images/pasta/pomodoro.png'
    },
    {
      name: 'Gnocchi alla Sorrentina',
      description: 'Potato gnocchi, tomato sauce, fior di latte mozzarella, Parmigiano Reggiano, fresh basil, extra-virgin olive oil.',
      price: '28 DT',
      image: 'images/pasta/gnocchi.png'
    },
    {
      name: 'Ziti al Ragù Napoletano',
      description: 'Ziti pasta, slow-cooked tomato and beef ragù, onion, red wine, Parmigiano Reggiano, fresh basil.',
      price: '32 DT',
      image: 'images/pasta/ziti.png'
    },
    {
      name: 'Pasta e Patate con Provola',
      description: 'Mixed short pasta, potatoes, onion, carrot, celery, vegetable stock, smoked provola, Parmigiano Reggiano, extra-virgin olive oil.',
      price: '26 DT',
      image: 'images/pasta/patate.png'
    },
    {
      name: 'Spaghetti alle Vongole',
      description: 'Spaghetti, fresh clams, garlic, parsley, extra-virgin olive oil, white wine, a touch of chili.',
      price: '38 DT',
      image: 'images/pasta/vongole.png'
    },
    {
      name: 'Paccheri allo Scarpariello',
      description: 'Paccheri pasta, cherry tomatoes, garlic, fresh basil, Parmigiano Reggiano, Pecorino Romano, extra-virgin olive oil.',
      price: '27 DT',
      image: 'images/pasta/paccheri.png'
    }
  ];

  dessertItems: MenuItem[] = [
    {
      name: 'Babà al Rum',
      description: 'Soft yeast-leavened sponge cake, rum syrup, sugar, butter, eggs, flour, yeast.',
      price: '14 DT',
      image: 'images/desserts/baba.png'
    },
    {
      name: 'Sfogliatella Riccia',
      description: 'Crisp layered pastry, ricotta, semolina, sugar, candied orange peel, cinnamon, vanilla.',
      price: '12 DT',
      image: 'images/desserts/riccia.png'
    },
    {
      name: 'Pastiera Napoletana',
      description: 'Shortcrust pastry, ricotta, cooked wheat, eggs, sugar, candied citrus peel, orange blossom water, cinnamon.',
      price: '14 DT',
      image: 'images/desserts/napoletana.png'
    },
    {
      name: 'Tiramisù',
      description: 'Savoiardi biscuits, espresso coffee, mascarpone, eggs, sugar, unsweetened cocoa powder.',
      price: '16 DT',
      image: 'images/desserts/tiramisu.png'
    }
  ];

  drinkItems: MenuItem[] = [
    {
      name: 'Espresso Napoletano',
      description: 'Freshly ground espresso coffee, filtered water.',
      price: '5 DT',
      image: 'images/drinks/espresso.png'
    },
    {
      name: 'Limonata',
      description: 'Fresh lemon juice, sparkling water, sugar syrup, ice, fresh mint (optional).',
      price: '8 DT',
      image: 'images/drinks/limonata.png'
    },
    {
      name: 'Chinotto',
      description: 'Italian chinotto citrus soft drink, served chilled over ice, with an orange slice (optional).',
      price: '9 DT',
      image: 'images/drinks/chinotto.png'
    },
    {
      name: 'Aranciata',
      description: 'Italian orange soda, fresh orange slice, ice (optional).',
      price: '9 DT',
      image: 'images/drinks/aranciata.png'
    },
    {
      name: 'Acqua Frizzante',
      description: 'Sparkling mineral water, lemon wedge (optional).',
      price: '5 DT',
      image: 'images/drinks/water.png'
    }
  ];

  ngOnInit(): void {
    if (typeof window !== 'undefined' && 'matchMedia' in window) {
      this.mediaQuery = window.matchMedia(`(max-width: ${this.mobileMaxWidth}px)`);
      this.isMobile = this.mediaQuery.matches;
      this.onMediaChange = (event?: MediaQueryListEvent) => {
        this.isMobile = event ? event.matches : this.mediaQuery!.matches;
      };
      this.mediaQuery.addEventListener('change', this.onMediaChange);
    }
  }

  ngOnDestroy(): void {
    if (this.mediaQuery && this.onMediaChange) {
      this.mediaQuery.removeEventListener('change', this.onMediaChange);
    }
  }

  clearSearch(): void {
    this.searchTerm = '';
  }

  toggleCategory(category: MenuCategory): void {
    this.expandedCategories[category] = !this.expandedCategories[category];
  }

  canShowMore(items: MenuItem[]): boolean {
    return !this.searchTerm.trim() && items.length > this.mobilePreviewLimit;
  }

  visibleItems(items: MenuItem[], category: MenuCategory): MenuItem[] {
    if (!this.isMobile || this.searchTerm.trim() || this.expandedCategories[category]) {
      return items;
    }
    return items.slice(0, this.mobilePreviewLimit);
  }

private filterItems(
  items: MenuItem[],
  category: MenuCategory
): MenuItem[] {

  const term = this.searchTerm.trim().toLowerCase();

  if (!term) {
    return items;
  }

  const categoryAliases: Record<MenuCategory, string[]> = {
    pizza: ['pizza', 'pizzas'],
    pasta: ['pasta'],
    desserts: ['dessert', 'desserts'],
    drinks: ['drink', 'drinks', 'beverage', 'beverages']
  };

  // Search by category
  if (categoryAliases[category].includes(term)) {
    return items;
  }

  // Extract the numeric price
  const matchesPrice = (price: string): boolean => {
    const numericPrice = Number(price.replace(/[^\d.]/g, ''));

    const underMatch = term.match(/^(?:under|below|less than)\s*(\d+(?:\.\d+)?)\s*(?:dt)?$/);
    const aboveMatch = term.match(/^(?:above|over|more than)\s*(\d+(?:\.\d+)?)\s*(?:dt)?$/);

    if (underMatch) {
      return numericPrice < Number(underMatch[1]);
    }

    if (aboveMatch) {
      return numericPrice > Number(aboveMatch[1]);
    }

    // Exact price search: 30 or 30 DT
    const exactPrice = term.match(/^(\d+(?:\.\d+)?)\s*(?:dt)?$/);

    if (exactPrice) {
      return numericPrice === Number(exactPrice[1]);
    }

    return price.toLowerCase().includes(term);
  };

  return items.filter(item =>
    item.name.toLowerCase().includes(term) ||
    item.description.toLowerCase().includes(term) ||
    categoryAliases[category].some(alias => alias.includes(term)) ||
    matchesPrice(item.price)
  );
}

get filteredPizzaItems(): MenuItem[] {
  return this.filterItems(this.pizzaItems, 'pizza');
}

get filteredPastaItems(): MenuItem[] {
  return this.filterItems(this.pastaItems, 'pasta');
}

get filteredDessertItems(): MenuItem[] {
  return this.filterItems(this.dessertItems, 'desserts');
}

get filteredDrinkItems(): MenuItem[] {
  return this.filterItems(this.drinkItems, 'drinks');
}

}