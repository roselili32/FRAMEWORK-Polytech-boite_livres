export interface Reservation {
  id?: number;
  reservation: number;
  dateDebut: string;
  dateFin: string;
  utilisateurId: number;
  boiteId: number;
}