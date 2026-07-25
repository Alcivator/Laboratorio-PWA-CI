import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BuscarEquipo } from './buscar-equipo';

describe('BuscarEquipo', () => {
  let component: BuscarEquipo;
  let fixture: ComponentFixture<BuscarEquipo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuscarEquipo],
    }).compileComponents();

    fixture = TestBed.createComponent(BuscarEquipo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
