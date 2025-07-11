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
  photoFichiersPaths!:string[]
  videoFichiersPaths!:string[]

  constructor(private route: ActivatedRoute, private signalementService: SignalementService) { }

  ngOnInit(): void {
    //recuperation du signalement en question
    this.route.params.subscribe(params => {
      this.signalementService.getSignalementById(params['id']).subscribe((response: any) => {
        this.signalement = response.data;
        console.log(this.signalement);
        this.getAndSortFichierPaths();
        // pour recuperer l'adresse par defaut
        this.signalementService.reverseGeocode(parseFloat(this.signalement.latitude), parseFloat(this.signalement.longitude))
        .subscribe((geoData: any) => {
          this.adresse = geoData.display_name;
        });
      });
    });

    //methode pour le tri des chemins
    this.getAndSortFichierPaths();
  }


  getAndSortFichierPaths(): void {
    if (!this.signalement || !this.signalement.fichiersPaths) {
      this.photoFichiersPaths = [];
      this.videoFichiersPaths = [];
      return;
    }
    const photoExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.webp'];
    const videoExtensions = ['.mp4', '.avi', '.mov', '.wmv', '.flv', '.mkv', '.webm'];
    this.photoFichiersPaths = this.signalement.fichiersPaths.filter(path =>
      photoExtensions.some(ext => path.toLowerCase().endsWith(ext))
    );
    this.videoFichiersPaths = this.signalement.fichiersPaths.filter(path =>
      videoExtensions.some(ext => path.toLowerCase().endsWith(ext))
    );

    console.log(this.photoFichiersPaths);
    console.log(this.videoFichiersPaths);
    
    
  }

  getMapUrl(): string {
    return `https://maps.google.com/maps?q=${this.signalement.latitude},${this.signalement.longitude}&z=15&output=embed`;
  }
}
