import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BoiteForm } from './boite-form';

describe('BoiteForm', () => {
  let component: BoiteForm;
  let fixture: ComponentFixture<BoiteForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BoiteForm],
    }).compileComponents();

    fixture = TestBed.createComponent(BoiteForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
