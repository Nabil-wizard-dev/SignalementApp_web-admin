import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { UploadServiceService } from '../../../services/uploads/upload-service.service';

interface Ouvrier {
  id: number;
  nom: string;
  prenom: string;
  specialite: string;
  disponibilite: string;
  photo?: string;
  uploadStatus?: {
    isUploading: boolean;
    error?: string;
    success?: boolean;
  };
}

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

  constructor(
    private router: Router,
    private uploadService: UploadServiceService
  ) {}

  ngOnInit(): void {
    // Données statiques d'ouvriers pour l'affichage
    this.ouvriers = [
      {
        id: 1,
        nom: 'Dupont',
        prenom: 'Jean',
        specialite: 'Plomberie',
        disponibilite: 'Libre'
      },
      {
        id: 2,
        nom: 'Martin',
        prenom: 'Pierre',
        specialite: 'Électricité',
        disponibilite: 'Libre'
      },
      {
        id: 3,
        nom: 'Bernard',
        prenom: 'Marie',
        specialite: 'Menuiserie',
        disponibilite: 'Libre'
      },
      {
        id: 4,
        nom: 'Petit',
        prenom: 'Sophie',
        specialite: 'Peinture',
        disponibilite: 'Libre'
      },
      {
        id: 5,
        nom: 'Robert',
        prenom: 'Lucas',
        specialite: 'Maçonnerie',
        disponibilite: 'Libre'
      }
    ];
  }

  // onFileSelected(event: any, ouvrier: Ouvrier) { 
  //   const file = event.target.files[0];
  //   if (file) {
  //     // Vérification du type de fichier
  //     if (!file.type.startsWith('image/')) {
  //       ouvrier.uploadStatus = {
  //         isUploading: false,
  //         error: 'Veuillez sélectionner une image valide'
  //       };
  //       return;
  //     }

  //     // Vérification de la taille (max 5MB)
  //     if (file.size > 5 * 1024 * 1024) {
  //       ouvrier.uploadStatus = {
  //         isUploading: false,
  //         error: 'L\'image ne doit pas dépasser 5MB'
  //       };
  //       return;
  //     }

  //     this.uploadPhoto(file, ouvrier);
  //   }
  // }

  // uploadPhoto(file: File, ouvrier: Ouvrier) {
  //   ouvrier.uploadStatus = {
  //     isUploading: true
  //   };

  //   this.uploadService.uploadImage(file).subscribe({
  //     next: (response) => {
  //       ouvrier.photo = response.imagePath;
  //       ouvrier.uploadStatus = {
  //         isUploading: false,
  //         success: true
  //       };
  //       // Réinitialiser le message de succès après 3 secondes
  //       setTimeout(() => {
  //         if (ouvrier.uploadStatus?.success) {
  //           ouvrier.uploadStatus = {
  //             isUploading: false
  //           };
  //         }
  //       }, 3000);
  //     },
  //     error: (error) => {
  //       console.error('Erreur lors de l\'upload :', error);
  //       ouvrier.uploadStatus = {
  //         isUploading: false,
  //         error: 'Erreur lors de l\'upload. Veuillez réessayer.'
  //       };
  //     }
  //   });
  // }

  onSelectionConfirmed(): void {
    if (this.selectedOuvrier) {
      console.log('Ouvrier sélectionné:', this.selectedOuvrier);
      this.router.navigate(['/dashboard']);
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

  // Réinitialiser les messages d'erreur
  clearError(ouvrier: Ouvrier) {
    if (ouvrier.uploadStatus?.error) {
      ouvrier.uploadStatus = {
        isUploading: false
      };
    }
  }


}

