export class Budget {
  id?: number;
  libelle: string;
  plafondMensuel: number;
  idUser: number;

  constructor(
    libelle: string,
    plafondMensuel: number,
    idUser: number,
    id?: number
  ) {
    this.libelle = libelle;
    this.plafondMensuel = plafondMensuel;
    this.idUser = idUser;
    this.id = id;
  }

  getId(): number | undefined {
    return this.id;
  }

  getLibelle(): string {
    return this.libelle;
  }

  getPlafondMensuel(): number {
    return this.plafondMensuel;
  }

  getIdUser(): number {
    return this.idUser;
  }
}