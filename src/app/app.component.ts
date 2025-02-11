import { Component } from '@angular/core';
// import { RouterOutlet } from '@angular/router';
import { ContactMeComponent } from './components/contact-me/contact-me.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ContactMeComponent],  // Make sure HttpClientModule is included in the imports
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})

export class AppComponent {
  title = 'myPortfolioApp';

}
