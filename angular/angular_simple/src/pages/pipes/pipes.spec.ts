import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Pipes } from './pipes';

describe('Pipes', () => {
  let component: Pipes;
  let fixture: ComponentFixture<Pipes>;

  beforeEach(async () => {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: (query: string) => ({
        matches: false, // กำหนดค่าเริ่มต้น (เช่น ไม่ใช่ Mobile)
        media: query,
        onchange: null,
        addListener: () => { }, // สำหรับเวอร์ชันเก่า
        removeListener: () => { }, // สำหรับเวอร์ชันเก่า
        addEventListener: () => { },
        removeEventListener: () => { },
        dispatchEvent: () => false,
      }),
    });
    const localStorageMock = (() => {
      let store: Record<string, string> = {};
      return {
        getItem: (key: string) => store[key] || null,
        setItem: (key: string, value: string) => { store[key] = value.toString(); },
        clear: () => { store = {}; },
        removeItem: (key: string) => { delete store[key]; },
        length: 0, // เพิ่ม property พื้นฐานที่ localStorage ควรมี
        key: (index: number) => Object.keys(store)[index] || null
      };
    })();

    Object.defineProperty(window, 'localStorage', {
      value: localStorageMock,
      writable: true
    });

    await TestBed.configureTestingModule({
      imports: [Pipes],
    }).compileComponents();

    fixture = TestBed.createComponent(Pipes);
    component = fixture.componentInstance;
    await fixture.whenStable();

  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
