import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NuevoEquipo } from './nuevo-equipo';

describe('NuevoEquipo', () => {
  let component: NuevoEquipo;
  let fixture: ComponentFixture<NuevoEquipo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NuevoEquipo],
    }).compileComponents();

    fixture = TestBed.createComponent(NuevoEquipo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
