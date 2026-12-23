import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { Menu } from './pages/menu/menu';
import { Story } from './pages/story/story';
import { Offers } from './pages/offers/offers';
import { Reservation } from './pages/reservation/reservation';
import { Order } from './pages/order/order';
import { Contact } from './pages/contact/contact';
import { NotFound } from './pages/not-found/not-found';

export const routes: Routes = [
  { path: '', component: Home, title: 'El Tunisino — Authentic Neapolitan & Tunisian Pizza' },
  { path: 'menu', component: Menu, title: 'Menu — El Tunisino' },
  { path: 'story', component: Story, title: 'Our Story — El Tunisino' },
  { path: 'offers', component: Offers, title: 'Offers — El Tunisino' },
  { path: 'reservation', component: Reservation, title: 'Reserve a Table — El Tunisino' },
  { path: 'order', component: Order, title: 'Your Order — El Tunisino' },
  { path: 'contact', component: Contact, title: 'Contact Us — El Tunisino' },
  { path: '**', component: NotFound }

];