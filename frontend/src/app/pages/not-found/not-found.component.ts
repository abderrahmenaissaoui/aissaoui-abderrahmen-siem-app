import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  imports: [RouterLink, MatButtonModule, MatIconModule],
  selector: 'siem-not-found',
  styleUrl: './not-found.component.css',
  templateUrl: './not-found.component.html',
})
export class NotFoundComponent {}
