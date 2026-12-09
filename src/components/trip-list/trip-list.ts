import { Component, computed, inject, OnInit } from '@angular/core';
import { TripListItem } from '../trip-list-item/trip-list-item';
import { Trip, TripService } from '../../services/trip-service';

@Component({
    selector: 'app-trip-list',
    templateUrl: './trip-list.html',
    styleUrl: './trip-list.css',
    imports: [TripListItem],
})
export class TripList implements OnInit {
    tripService = inject(TripService);
    trips = computed(() => this.tripService.getTrips());
    now: string;

    constructor() {
        this.now = '2026-11-16';
    }

    ngOnInit() {
        this.now = (new Date()).toISOString();
        console.log('on init', this.now);
    }

    onShowDate() {
        console.log('event was fired from child');
    }
}
