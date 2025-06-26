import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { provideHttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment.development';
import { ApiResponse, Character, CharacterService } from './character.service';

describe('CharacterService', () => {
    let service: CharacterService;
    let httpMock: HttpTestingController;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [CharacterService, provideHttpClient(), provideHttpClientTesting()],
        });
        service = TestBed.inject(CharacterService);
        httpMock = TestBed.inject(HttpTestingController);
    });

    afterEach(() => {
        httpMock.verify();
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    it('should return allcharacter', () => {
        // const mockResponse: ApiResponse<Character> = {
        //     info: {
        //         count: 1,
        //         pages: 1,
        //         next: null,
        //         prev: null,
        //     },
        //     results: [
        //         {
        //             id: 1,
        //             name: 'Rick Sanchez',
        //             status: 'Alive',
        //             species: 'Human',
        //             type: '',
        //             gender: 'Male',
        //             origin: { name: 'Earth', url: '' },
        //             location: { name: 'Earth', url: '' },
        //             image: 'https://example.com/image.png',
        //             episode: ['Episode 1'],
        //             url: 'https://example.com/character/1',
        //             created: '2021-01-01T00:00:00Z',
        //         },
        //     ],
        // };
        // service.getCharacters().subscribe((response) => {
        //     expect(response).toEqual(mockResponse);
        // });
        // const req = httpMock.expectOne(`${environment.API_URL}/character/?`);
        // expect(req.request.method).toBe('GET');
        // req.flush(mockResponse);
    });
});
