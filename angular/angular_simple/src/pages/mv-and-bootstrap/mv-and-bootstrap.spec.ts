import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MvAndBootstrap } from './mv-and-bootstrap';

describe('MvAndBootstrap', () => {
  let component: MvAndBootstrap;
  let fixture: ComponentFixture<MvAndBootstrap>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MvAndBootstrap],
    }).compileComponents();

    fixture = TestBed.createComponent(MvAndBootstrap);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
