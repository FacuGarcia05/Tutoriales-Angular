import { Component, OnInit } from '@angular/core';

import { Hero, HERO_SPECIALTIES } from '../hero';
import { HeroService } from '../hero.service';

@Component({
  selector: 'app-heroes',
  templateUrl: './heroes.component.html',
  styleUrls: ['./heroes.component.css']
})
export class HeroesComponent implements OnInit {
  heroes: Hero[] = [];
  specialties = HERO_SPECIALTIES;
  selectedSpecialty = 'All';

  constructor(private heroService: HeroService) { }



  ngOnInit(): void {
    this.getHeroes();
  }

  getHeroes(): void {
    this.heroService.getHeroes()
      .subscribe(heroes => this.heroes = heroes);
  }

  get filteredHeroes(): Hero[] {
    return this.selectedSpecialty === 'All'
      ? this.heroes
      : this.heroes.filter(hero => hero.specialty === this.selectedSpecialty);
  }

  add(name: string, specialty: string): void {
    name = name.trim();
    if (!name || !specialty) { return; }
    this.heroService.addHero({ name, specialty } as Hero)
      .subscribe(hero => {
        this.heroes.push(hero);
      });
  }

  delete(hero: Hero): void {
    this.heroes = this.heroes.filter(h => h !== hero);
    this.heroService.deleteHero(hero.id).subscribe();
  }

}