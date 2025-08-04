import { Component } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { LandingComponent } from './components/landing/landing.component';
import { CategoryComponent } from './components/category/category.component';
import { DestinationComponent } from './components/destination/destination.component';
import { FeaturesComponent } from './components/features/features.component';
import { PartnersComponent } from './component/partners/partners.component';
import { NewsletterComponent } from './component/newsletter/newsletter.component';
import { FooterComponent } from './component/footer/footer.component';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  imports: [
    HeaderComponent,
    LandingComponent,
    CategoryComponent,
    DestinationComponent,
    FeaturesComponent,
    PartnersComponent,
    NewsletterComponent,
    FooterComponent,
  ],
})
export class AppComponent {
  title = 'Travel Anywhere ';
}
