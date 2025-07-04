import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SignalementService } from '../../../services/signalement/signalement.service';
import { Signalement } from '../../../models/signalement';




@Component({
  selector: 'app-detaille-signalement',
  standalone: false,
  templateUrl: './detaille-signalement.component.html',
  styleUrl: './detaille-signalement.component.css'
})
export class DetailleSignalementComponent {
  signalement!: Signalement;
  adresse: string = '';

  constructor(private route: ActivatedRoute, private signalementService: SignalementService) { }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.signalementService.getSignalementById(params['id']).subscribe((response: any) => {
        this.signalement = response.data;
        console.log(this.signalement);
        // pour recuperer l'adresse par defaut
        this.signalementService.reverseGeocode(parseFloat(this.signalement.latitude), parseFloat(this.signalement.longitude))
        .subscribe((geoData: any) => {
          this.adresse = geoData.display_name;
        });
      });
    });
  }

  getMapUrl(): string {
    return `https://maps.google.com/maps?q=${this.signalement.latitude},${this.signalement.longitude}&z=15&output=embed`;
  }
}
