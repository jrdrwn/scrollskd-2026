import type { FiguralSpec } from "./figural";
import type { TingkatKesulitan } from "./question";
import type { Subtes, TopikResmi2026 } from "./syllabus";

export interface TabelRingkasan {
  judul?: string;
  headers: string[];
  rows: string[][];
}

export interface BabMateri {
  id: string;
  subjudul: string;
  kontenMarkdown: string;
  tabelRingkasan?: TabelRingkasan;
  rumusAtauPola?: string[];
  contohSvg?: FiguralSpec;
  sitasiBab?: string;
}

export interface ContohTerpandu {
  soal: string;
  kesulitan: TingkatKesulitan;
  langkahPengerjaan: string[];
  jawaban: string;
  alasanPengecohSalah: string;
}

export interface JebakanUmum {
  judul: string;
  penjelasan: string;
  caraMenghindari: string;
}

export interface KartuIngat {
  depan: string;
  belakang: string;
}

export interface SumberMateri {
  judul: string;
  lembagaPenerbit: string;
  nomorDanTahun?: string;
  tautanResmi?: string;
  isPrimer: boolean;
  dipakaiDiBab: string[];
}

export interface LearningMaterial {
  id: string;
  subtes: Subtes;
  topik: TopikResmi2026;
  judul: string;
  estimasiMenitBaca: number;
  tujuanBelajar: string;
  isiBab: BabMateri[];
  contohTerpandu: ContohTerpandu[];
  jebakanUmum: JebakanUmum[];
  trikCepat: string[];
  rangkumanSatuMenit: string;
  kartuIngat: KartuIngat[];
  latihanMiniIds: string[];
  topikTerkaitBerikutnya: string;
  sumber: SumberMateri[];
}
