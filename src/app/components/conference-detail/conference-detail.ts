import { DatePipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ConferenceService } from '../../services/conference.service';

@Component({
  selector: 'app-conference-detail',
  imports: [DatePipe, RouterLink],
  templateUrl: './conference-detail.html',
  styleUrl: './conference-detail.css',
})
export class ConferenceDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly conferenceService = inject(ConferenceService);
  private readonly routeParams = toSignal(this.route.paramMap, {
    initialValue: this.route.snapshot.paramMap,
  });

  readonly conference = computed(() => {
    const id = Number(this.routeParams().get('id'));
    return Number.isInteger(id) && id > 0
      ? this.conferenceService.getById(id)
      : undefined;
  });

  reserve(id: number): void {
    this.conferenceService.reserve(id);
  }
}
