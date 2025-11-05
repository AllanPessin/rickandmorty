import { TestBed } from '@angular/core/testing';

import { ApiResponse, Location, LocationService } from './location.service';
import { HttpClientTestingModule, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';

const MOCK_API = 'https://mockapi.com/api';

const mockLocation: Location = {
    id: 1,
    name: 'string',
    type: 'string',
    dimension: 'string',
    residents: ['url/resident/1', 'url/resident/2'],
    url: 'url/resident/1',
    created: '2017-11-10T12:42:04.162Z',
};

const mockApiResponse: ApiResponse<Location> = {
    info: {
        count: 1,
        pages: 1,
        next: null,
        prev: null,
    },
    results: [mockLocation],
};

fdescribe('LocationService', () => {
    let service: LocationService;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [provideHttpClient(), provideHttpClientTesting()],
        });
        service = TestBed.inject(LocationService);
        // let locationService = new LocationService();
    });

    it('should return all value from location endpoit', () => {
        const getLocation = service.getLocation();
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });
});
