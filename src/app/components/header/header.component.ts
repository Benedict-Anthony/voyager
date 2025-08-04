import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { ionClose, ionMenuOutline } from '@ng-icons/ionicons';

@Component({
  selector: 'app-header',
  imports: [NgIcon],
  templateUrl: './header.component.html',
  viewProviders: [provideIcons({ ionClose, ionMenuOutline })],
})
export class HeaderComponent {
  isNavOpen = false;

  openNavItems() {
    this.isNavOpen = true;
  }
  closeNavItems() {
    this.isNavOpen = false;
  }
}
