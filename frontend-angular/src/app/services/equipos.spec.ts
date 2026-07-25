import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';

import { EquiposService } from './equipos';

describe('EquiposService', () => {
  let service: EquiposService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient()
      ]
    });

    service = TestBed.inject(EquiposService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});