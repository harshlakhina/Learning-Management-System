import { IsString, MinLength } from 'class-validator';

export class DeleteAccountDto {
  @IsString()
  password: string;
}
