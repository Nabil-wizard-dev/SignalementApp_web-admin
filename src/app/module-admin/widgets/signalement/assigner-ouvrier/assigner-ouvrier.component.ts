import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { UploadServiceService } from '../../../services/uploads/upload-service.service';
import { OuvrierService } from '../../../services/ouvrier/ouvrier.service';
import { Ouvrier } from '../../../models/ouvrier';
import { SignalementService } from '../../../services/signalement/signalement.service';
import { Signalement } from '../../../models/signalement';
import { TacheService } from '../../../services/tache/tache.service';
import { Tache } from '../../../models/tache';

@Component({
  selector: 'app-assigner-ouvrier',
  standalone: false,
  templateUrl: './assigner-ouvrier.component.html',
  styleUrl: './assigner-ouvrier.component.css'
})
export class AssignerOuvrierComponent implements OnInit {
  ouvriers: Ouvrier[] = [];

  selectedOuvrier: Ouvrier | null = null;
  searchTerm: string = '';
  signalementTrackingId: string | null = null;
  signalement!: Signalement;


  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private uploadService: UploadServiceService,
    private ouvrierService: OuvrierService,
    private signalementService: SignalementService,
    private tacheService: TacheService
  ) {}

  ngOnInit(): void {
    //recuperer le tracking ds l'url
    this.signalementTrackingId = this.route.snapshot.paramMap.get('trackingId');

    // recuperer tous les ouvriers
    this.ouvrierService.getOuvriers().subscribe({
      next: (response: any) => {
        this.ouvriers = response.data;
        console.log(response);
      },
      error: (err) => {
        console.error('Erreur lors de la récupération des ouvriers :', err);
      }
    });

    this.getSignalement();
  }

  // onSelectionConfirmed(): void {
  //   if (this.selectedOuvrier) {
  //     console.log('Ouvrier sélectionné:', this.selectedOuvrier);
  //     this.router.navigate(['admin/dashboard']);
  //   }
  // }

  // recuperer signalement
  getSignalement():void{
    this.signalementService.getSignalementById(this.signalementTrackingId!).subscribe((response: any) => {
      this.signalement = response.data;
    });
  }

  onSelectionConfirmed(): void {
    if (this.selectedOuvrier) {
      const trackingId = this.selectedOuvrier.trackingId;
      const signalementId = this.signalementTrackingId
      console.log(trackingId);
      
      // Supposons que tu as l'id du signalement courant dans une variable signalementId
      // et l'objet signalement courant dans this.signalement
      this.signalement.ouvrierUuid = trackingId.toString();
      
      this.signalementService.updateSignalement(this.signalement.trackingId, this.signalement).subscribe({
        next: (updatedSignalement) => {
          console.log('Signalement mis à jour avec ouvrier:', updatedSignalement);

          //mettre a jour l'ouvrier
          if (this.selectedOuvrier && this.signalementTrackingId) {
            // On met à jour le champ signalementActuelId de l'ouvrier sélectionné
            const ouvrierToUpdate = { ...this.selectedOuvrier, signalementActuelId: this.signalementTrackingId };
        
            this.ouvrierService.updateOuvrier(ouvrierToUpdate.trackingId, ouvrierToUpdate).subscribe({
              next: (updatedOuvrier) => {
                console.log('Ouvrier mis à jour :', updatedOuvrier);
                //logique pour la creation de la tache
                const tache:Tache = {signalementId:this.signalementTrackingId!,active:false,resolu:false}
                this.tacheService.createTache(tache).subscribe({
                  next: (tache) => {
                    console.log('tache creer : ',tache);
                    
                  },error: (err) => {
                    console.error('erreur lors de la creation de la tache: ',err);
                  },
                })

              },
              error: (err) => {
                console.error('Erreur lors de la mise à jour de l\'ouvrier :', err);
              }
            });
          }

          this.router.navigate(['admin/s-details/'+this.signalementTrackingId]);
        },
        error: (err) => {
          console.error('Erreur lors de la mise à jour du signalement:', err);
        }
      });
    }
  }

  selectOuvrier(ouvrier: Ouvrier): void {
    this.selectedOuvrier = ouvrier;
  }

 
  voirProfil(ouvrier: Ouvrier): void {
    console.log('Voir le profil de:', ouvrier);
    // Ici vous pourrez ajouter la navigation vers la page de profil
    // this.router.navigate(['/ouvrier-profil', ouvrier.id]);
  }

  filterOuvriers(): Ouvrier[] {
    if (!this.searchTerm) return this.ouvriers;
    
    return this.ouvriers.filter(ouvrier => 
      ouvrier.nom.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      ouvrier.prenom.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      ouvrier.specialite.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }
}

