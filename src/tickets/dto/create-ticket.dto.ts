import { IsBoolean, IsInt, IsOptional, IsPositive, Matches, Min } from "class-validator";

export class CreateTicketDto {

    @Matches(/^([A-Z]{2}-[A-Z]{2}-[0-9]{3}|[A-Z]{3}-[0-9]{3})$/i)
    licencePlate: string;

    @IsInt()
    @IsPositive()
    speed: number;
    
    @IsInt()
    @IsPositive()
    @Min(0)
    fine:number;

    @IsOptional()
    @IsBoolean()
    active?:boolean;
}
