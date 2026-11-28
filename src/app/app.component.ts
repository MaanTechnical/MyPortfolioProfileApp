import { Component } from '@angular/core';
// import { RouterOutlet } from '@angular/router';
import { ContactMeComponent } from './components/contact-me/contact-me.component';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { loaderInterceptor } from '../loader.interceptor';
import { LoaderComponent } from '../loader/loader.component'; //

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ContactMeComponent, LoaderComponent], // Make sure HttpClientModule is included in the imports
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: loaderInterceptor,
      multi: true
    }
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})

export class AppComponent {
  title = 'myPortfolioApp';

}
