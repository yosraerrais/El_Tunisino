import { ApplicationConfig } from '@angular/core';
import { provideRouter, withHashLocation } from '@angular/router';
import { routes } from './app.routes';

import {
  provideTablerIcons,
  IconSearch,
  IconShoppingCart,
  IconPhone,
  IconMail,
  IconMapPin,
  IconClock,
  IconMenu2,
  IconX,
  IconArrowRight,
  IconPlus,
  IconMinus,
  IconTrash,
  IconCalendar,
  IconUsers,
  IconUser,
  IconArrowUp,
} from '@tabler/icons-angular';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes, withHashLocation()),

    provideTablerIcons({
      IconSearch,
      IconShoppingCart,
      IconPhone,
      IconMail,
      IconMapPin,
      IconClock,
      IconMenu2,
      IconX,
      IconArrowRight,
      IconPlus,
      IconMinus,
      IconTrash,
      IconCalendar,
      IconUsers,
      IconUser,
      IconArrowUp,
    }),
  ],
};