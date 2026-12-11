import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CoordonneesForm } from './coordonnees-form';

describe('CoordonneesForm', () => {
  let component: CoordonneesForm;
  let fixture: ComponentFixture<CoordonneesForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CoordonneesForm],
    }).compileComponents();

    fixture = TestBed.createComponent(CoordonneesForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
