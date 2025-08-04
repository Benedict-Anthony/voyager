import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { ionPlayCircle } from '@ng-icons/ionicons';
@Component({
  selector: 'app-landing',
  imports: [NgIcon],
  templateUrl: './landing.component.html',
  viewProviders: [provideIcons({ ionPlayCircle })],
})
export class LandingComponent {}
