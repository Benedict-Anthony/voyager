import { Component, inject } from '@angular/core';
import { SectionHeaderComponent } from '../shared/section-header/section-header.component';
import { AppService } from '../../app.service';

@Component({
  selector: 'app-category',
  imports: [SectionHeaderComponent],
  templateUrl: './category.component.html',
})
export class CategoryComponent {
  private appService = inject(AppService);

  categories = this.appService.categories();
}
