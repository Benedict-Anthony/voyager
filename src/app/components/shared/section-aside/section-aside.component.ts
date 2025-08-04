import { Component, input } from '@angular/core';

@Component({
  selector: 'app-section-aside',
  imports: [],
  templateUrl: './section-aside.component.html',
})
export class SectionAsideComponent {
  subtitle = input.required();
  title = input.required();
}
