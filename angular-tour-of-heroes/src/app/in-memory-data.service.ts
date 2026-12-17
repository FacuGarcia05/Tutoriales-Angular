import { Injectable } from '@angular/core';
import { InMemoryDbService } from 'angular-in-memory-web-api';
import { Hero } from './hero';

@Injectable({
  providedIn: 'root',
})
export class InMemoryDataService implements InMemoryDbService {
  createDb() {
    const heroes = [
      { id: 12, name: 'Dr. Nice', specialty: 'Strength' },
      { id: 13, name: 'Bombasto', specialty: 'Strength' },
      { id: 14, name: 'Celeritas', specialty: 'Speed' },
      { id: 15, name: 'Magneta', specialty: 'Magic' },
      { id: 16, name: 'RubberMan', specialty: 'Flight' },
      { id: 17, name: 'Dynama', specialty: 'Speed' },
      { id: 18, name: 'Dr. IQ', specialty: 'Technology' },
      { id: 19, name: 'Magma', specialty: 'Magic' },
      { id: 20, name: 'Tornado', specialty: 'Flight' }
    ];
    return { heroes };
  }

  // Overrides the genId method to ensure that a hero always has an id.
  // If the heroes array is empty,
  // the method below returns the initial number (11).
  // if the heroes array is not empty, the method below returns the highest
  // hero id + 1.
  genId(heroes: Hero[]): number {
    return heroes.length > 0 ? Math.max(...heroes.map(hero => hero.id)) + 1 : 11;
  }
}