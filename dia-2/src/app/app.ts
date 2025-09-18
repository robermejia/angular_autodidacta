import { Component, signal } from '@angular/core';
import { Header as HeaderComponent } from './components/header/header';
import { Navbar as NavbarComponent } from './components/navbar/navbar';
@Component({
  selector: 'app-root',
  imports: [HeaderComponent, NavbarComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('dia-2');
}
