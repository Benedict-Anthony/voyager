import { Component, input } from '@angular/core';

@Component({
  selector: 'app-section-header',
  imports: [],
  templateUrl: './section-header.component.html',
})
export class SectionHeaderComponent {
  title = input.required();
  description = input.required();
}
