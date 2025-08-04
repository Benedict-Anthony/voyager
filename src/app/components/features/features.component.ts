import { Component, inject } from '@angular/core';
import { SectionAsideComponent } from '../shared/section-aside/section-aside.component';
import { AppService } from '../../app.service';

@Component({
  selector: 'app-features',
  imports: [SectionAsideComponent],
  templateUrl: './features.component.html',
})
export class FeaturesComponent {
  private appService = inject(AppService);

  features = this.appService.features();
}
