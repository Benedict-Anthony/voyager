import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  ionLogoFacebook,
  ionLogoInstagram,
  ionLogoX,
  ionLogoYoutube,
} from '@ng-icons/ionicons';

@Component({
  selector: 'app-footer',
  imports: [NgIcon],
  viewProviders: [
    provideIcons({
      ionLogoFacebook,
      ionLogoX,
      ionLogoInstagram,
      ionLogoYoutube,
    }),
  ],
  templateUrl: './footer.component.html',
})
export class FooterComponent {}
