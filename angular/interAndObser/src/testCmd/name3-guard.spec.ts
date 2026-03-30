import { TestBed } from '@angular/core/testing';
import { CanMatchFn } from '@angular/router';

import { name3Guard } from './name3-guard';

describe('name3Guard', () => {
  const executeGuard: CanMatchFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => name3Guard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
