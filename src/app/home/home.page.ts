import { Component, OnInit } from '@angular/core';
import { BarangService, Barang } from '../services/barang.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonList,
  IonItem,
  IonLabel,
  IonButton,
  IonInput,
  IonIcon
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { cart, pricetag } from 'ionicons/icons';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonList,
    IonItem,
    IonLabel,
    IonButton,
    IonInput,
    IonIcon,
    CommonModule,
    FormsModule
  ],
})
export class HomePage implements OnInit {
  // Data untuk binding
  listBarang: Barang[] = [];
  namaBarangBaru: string = '';
  hargaBarangBaru: number = 0;

  constructor(private barangService: BarangService) {
    // Register icons
    addIcons({ cart, pricetag });
  }

  ngOnInit() {
    // Load data saat halaman pertama kali dibuka
    this.ambilDataBarang();
  }

  // Method: Ambil data dari backend
  ambilDataBarang() {
    this.barangService.getBarang().subscribe({
      next: (data) => {
        this.listBarang = data;
        console.log('✅ Data barang berhasil diambil:', data);
      },
      error: (error) => {
        console.error('❌ Error mengambil data:', error);
        alert('Gagal mengambil data! Pastikan server backend berjalan.');
      }
    });
  }

  // Method: Kirim data barang baru ke backend
  simpanBarang() {
    // Validasi input
    if (!this.namaBarangBaru || !this.hargaBarangBaru) {
      alert('Nama Barang dan Harga harus diisi!');
      return;
    }

    if (this.hargaBarangBaru <= 0) {
      alert('Harga harus lebih dari 0!');
      return;
    }

    // Siapkan data
    const barangBaru: Barang = {
      nama_barang: this.namaBarangBaru,
      harga: this.hargaBarangBaru
    };

    // Kirim ke backend
    this.barangService.tambahBarang(barangBaru).subscribe({
      next: (response) => {
        console.log('✅ Response dari server:', response);
        alert('✅ Barang berhasil ditambahkan!');

        // Reset form
        this.namaBarangBaru = '';
        this.hargaBarangBaru = 0;

        // Refresh data
        this.ambilDataBarang();
      },
      error: (error) => {
        console.error('❌ Error menambah barang:', error);
        alert('❌ Gagal menambahkan barang! Cek console untuk detail.');
      }
    });
  }

  // Method helper: Format harga ke Rupiah
  formatRupiah(angka: number): string {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(angka);
  }
}
