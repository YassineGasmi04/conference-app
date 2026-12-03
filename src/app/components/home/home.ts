import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { OrganizerList } from '../organizer-list/organizer-list';
import { ConferenceService } from '../../services/conference.service';

@Component({
  selector: 'app-home',
  imports: [DatePipe, OrganizerList, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private readonly conferenceService = inject(ConferenceService);
  readonly conferences = this.conferenceService.conferences;

  // Texte de recherche (Signal)
  readonly search = signal('');

  // Liste filtrée, recalculée automatiquement quand search() ou conferences() change
  readonly filteredConferences = computed(() => {
    const term = this.search().trim().toLowerCase();
    return this.conferences().filter(
      (c) =>
        c.title.toLowerCase().includes(term) ||
        c.adress.toLowerCase().includes(term) ||
        c.organizers.some((o) => o.name.toLowerCase().includes(term)),
    );
  });

  readonly totalPlaces = computed(() =>
    this.conferences().reduce((sum, c) => sum + c.available_Places, 0),
  );

  onSearch(event: Event) {
    this.search.set((event.target as HTMLInputElement).value);
  }

  reserve(id: number) {
    this.conferenceService.reserve(id);
  }
}
