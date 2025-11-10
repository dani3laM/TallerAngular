import { Component, OnInit } from '@angular/core';
import { SerieService } from '../serie-service';
import { Serie } from '../serie.model';

@Component({
  selector: 'app-serie-list',
  templateUrl: './serie-list.component.html',
  styleUrls: ['./serie-list.component.css'],
  standalone: false
})
export class SerieListComponent implements OnInit {
  series: Serie[] = [];
  promediTemporadas: number = 0;

  constructor(private serieService: SerieService) {}

  ngOnInit(): void {
    this.serieService.getSeries().subscribe({
      next: (data) => {
        this.series = data;
        this.calcularPromedio();
      },
      error: (err) => console.error('Error:', err)
    });
  }

  calcularPromedio(): void {
    if (this.series.length) {
      this.promediTemporadas = this.series.reduce((acc, s) => acc + s.seasons, 0) / this.series.length;
    }
  }
}


