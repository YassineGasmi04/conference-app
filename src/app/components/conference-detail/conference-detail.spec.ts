import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { ConferenceDetail } from './conference-detail';

describe('ConferenceDetail', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        provideRouter([{ path: 'conference/:id', component: ConferenceDetail }]),
      ],
    }).compileComponents();
  });

  it('displays the conference matching the route id', async () => {
    const harness = await RouterTestingHarness.create('/conference/2');

    expect(harness.routeNativeElement?.textContent).toContain(
      'Intelligence Artificielle & Avenir',
    );
    expect(harness.routeNativeElement?.textContent).toContain('Conférence #2');
  });

  it('shows a not-found message for an unknown conference id', async () => {
    const harness = await RouterTestingHarness.create('/conference/999');

    expect(harness.routeNativeElement?.textContent).toContain('Conférence introuvable');
  });
});
