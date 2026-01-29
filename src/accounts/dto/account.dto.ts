import { IsString, IsNumber, IsPositive, IsNotEmpty, Min, isString } from 'class-validator';

export class CriaContaDTO {
  @IsString()
  @IsNotEmpty()
  titular: string;

  @IsNumber()
  @Min(0)
  saldoInicial: number;
}

export class DepositoDTO {
  @IsNumber()
  @IsPositive()
  valor: number;
}

export class TransferenciaDTO {
  @IsString()
  @IsNotEmpty()
  contaDestino: string;

  @IsNumber()
  @IsPositive()
  valor: number;
}