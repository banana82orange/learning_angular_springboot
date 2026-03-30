import { TestBed } from '@angular/core/testing';
import { CanActivateChildFn } from '@angular/router';

import { name2Guard } from './name2-guard';

describe('name2Guard', () => {
  const executeGuard: CanActivateChildFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => name2Guard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
