import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BoiteList } from './boite-list';

describe('BoiteList', () => {
  let component: BoiteList;
  let fixture: ComponentFixture<BoiteList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BoiteList],
    }).compileComponents();

    fixture = TestBed.createComponent(BoiteList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
