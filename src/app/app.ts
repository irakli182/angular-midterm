import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header'; // ✅ FIXED IMPORT
import { CartComponent } from './components/cart/cart';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, CartComponent],
  template: `
    <app-header></app-header>
    <app-cart></app-cart>
    <router-outlet></router-outlet>
  `
})
export class App {}
