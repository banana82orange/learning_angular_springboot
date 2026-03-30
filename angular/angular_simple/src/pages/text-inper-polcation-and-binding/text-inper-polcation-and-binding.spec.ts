import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TextInperPolcationAndBinding } from './text-inper-polcation-and-binding';

describe('TextInperPolcationAndBinding', () => {
  let component: TextInperPolcationAndBinding;
  let fixture: ComponentFixture<TextInperPolcationAndBinding>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TextInperPolcationAndBinding],
    }).compileComponents();

    fixture = TestBed.createComponent(TextInperPolcationAndBinding);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
