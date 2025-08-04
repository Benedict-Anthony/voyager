import { Injectable, signal } from '@angular/core';
import { CATEGORY } from '../data/category';
import { DESTINATION } from '../data/destination';
import { FEATURES } from '../data/features';

@Injectable({
  providedIn: 'root',
})
export class AppService {
  constructor() {}
  categories = signal<typeof CATEGORY>(CATEGORY);
  destinations = signal<typeof DESTINATION>(DESTINATION);
  features = signal<typeof FEATURES>(FEATURES);
}
