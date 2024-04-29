import { Patient } from "../../models/patient.model";

export interface SlidesPages {
    totalPatients: number;
    slide: number;
    columns: number;
    rows:number;
    totalSlides: number;
    data: Patient[]
}