import { Component, signal } from '@angular/core';
import {Dashboard} from './dashboard/dashboard'



@Component({
  selector: 'app-app',
  imports: [Dashboard],
  templateUrl: './app.html',
  styleUrl: './app.css',
})

export class App {
  name = 'Angular';
  counter = signal(0);
}