import { Injectable, signal } from '@angular/core';

export interface Trip {
  id: number;
  name: string;
  description: string;
  date: string;
}

@Injectable({
  providedIn: 'root',
})
export class TripService {
  private trips = signal<Trip[]>(this.loadTrips());

  // Читаем поездки из LocalStorage при запуске приложения
  private loadTrips(): Trip[] {
    const saved = localStorage.getItem('trips');
    if (saved === null) {
      // Там ещё ничего нет — начинаем с пустого массива
      localStorage.setItem('trips', '[]');
      return [];
    }
    return JSON.parse(saved);
  }

  // Сохраняем новый массив: и в сигнал (для экрана), и в LocalStorage (чтобы не пропал)
  private saveTrips(trips: Trip[]) {
    this.trips.set(trips);
    localStorage.setItem('trips', JSON.stringify(trips));
  }

  getTrips(): Trip[] {
    return this.trips();
  }

  getTrip(id: Trip['id']): Trip | undefined {
    return this.getTrips().find(trip => trip.id === id);
  }

  addTrip(trip: Omit<Trip, 'id'>) {
    // Даём поездке уникальный номер: текущее время в миллисекундах
    const newTrip: Trip = { ...trip, id: Date.now() };
    // Новый список = старые поездки + новая; сохраняем его
    this.saveTrips([...this.trips(), newTrip]);
  }
  removeTrip(id: Trip['id']) {
    // Новый список = все поездки, КРОМЕ той, у которой такой id
    this.saveTrips(this.trips().filter(trip => trip.id !== id));
  }
}
