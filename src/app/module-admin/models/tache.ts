export interface Tache {
   trackingId?:string ;
   dateDebut?: string;
   dateFin?: string;
   fichierDevis?:string;
   active?: boolean;
   resolu?: boolean;
   signalementId: string;
   etatDeTacheIds?: string[];  
}