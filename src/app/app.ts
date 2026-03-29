import { Component, signal } from '@angular/core';
import { Menu } from './menu/menu';


@Component({
  selector: 'app-app',
  imports: [Menu],
  templateUrl: './app.html',
  styleUrl: './app.css',
})

export class App {
  name = 'Angular';
  counter = signal(0);
}