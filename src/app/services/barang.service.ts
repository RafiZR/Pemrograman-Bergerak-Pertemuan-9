import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Interface untuk tipe data barang
export interface Barang {
  id?: number;
  nama_barang: string;
  harga: number;
}

@Injectable({
  providedIn: 'root'
})
export class BarangService {
  // URL Endpoint Backend
  private apiUrl = 'http://localhost:3000/api/barang';

  constructor(private http: HttpClient) { }

  // Method GET: Mengambil semua data barang
  getBarang(): Observable<Barang[]> {
    return this.http.get<Barang[]>(this.apiUrl);
  }

  // Method POST: Menambah barang baru
  tambahBarang(barang: Barang): Observable<any> {
    return this.http.post(this.apiUrl, barang);
  }
}
