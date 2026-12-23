import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Navbar } from './components/navbar/navbar';
import { Footer } from './components/footer/footer';
import { CartToast } from './components/cart-toast/cart-toast';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    Navbar,
    Footer,
    CartToast
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {

}
