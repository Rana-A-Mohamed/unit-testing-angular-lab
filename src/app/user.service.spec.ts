import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { UserService, User } from './user.service';

describe('UserService', () => {
  let service: UserService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [UserService]
    });
    
    service = TestBed.inject(UserService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getUsers()', () => {
    it('should return expected users (HttpClient called once)', () => {
      const dummyUsers: User[] = [
        { id: 1, name: 'John Doe', email: 'john@example.com' },
        { id: 2, name: 'Jane Doe', email: 'jane@example.com' }
      ];

      service.getUsers().subscribe({
        next: (users) => {
          expect(users.length).toBe(2);
          expect(users).toEqual(dummyUsers);
        }
      });

      const req = httpMock.expectOne('https://jsonplaceholder.typicode.com/users');
      expect(req.request.method).toBe('GET');

      req.flush(dummyUsers);
    });

    it('should handle a 404 error appropriately', () => {
      const emsg = 'deliberate 404 error';

      service.getUsers().subscribe({
        next: () => {
          throw new Error('should have failed with the 404 error');
        },
        error: (error) => {
          expect(error.status).toEqual(404);
          expect(error.error).toEqual(emsg);
        }
      });

      const req = httpMock.expectOne('https://jsonplaceholder.typicode.com/users');
      
      req.flush(emsg, { status: 404, statusText: 'Not Found' });
    });
  });
});
