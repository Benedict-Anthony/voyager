import { Component, inject } from '@angular/core';
import { SectionHeaderComponent } from '../shared/section-header/section-header.component';
import { AppService } from '../../app.service';

@Component({
  selector: 'app-destination',
  imports: [SectionHeaderComponent],
  templateUrl: './destination.component.html',
})
export class DestinationComponent {
  private appService = inject(AppService);

  destinations = this.appService.destinations();
}
