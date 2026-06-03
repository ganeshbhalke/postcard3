import { TestBed } from '@angular/core/testing';

import { SnackBarserviceService } from './snack-barservice.service';

describe('SnackBarserviceService', () => {
  let service: SnackBarserviceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SnackBarserviceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
