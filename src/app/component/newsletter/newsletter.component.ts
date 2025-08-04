import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { ionMail, ionMailOutline } from '@ng-icons/ionicons';

@Component({
  selector: 'app-newsletter',
  templateUrl: './newsletter.component.html',
  imports: [NgIcon],
  viewProviders: [provideIcons({ ionMail, ionMailOutline })],
})
export class NewsletterComponent {}
