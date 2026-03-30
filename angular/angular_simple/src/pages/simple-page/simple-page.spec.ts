import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SimplePage } from './simple-page';

describe('SimplePage', () => {
  let component: SimplePage;
  let fixture: ComponentFixture<SimplePage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SimplePage],
    }).compileComponents();

    fixture = TestBed.createComponent(SimplePage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
