import { IsIn, IsMongoId, IsOptional, IsString, MaxLength, MinLength } from "class-validator";

export class CreateCommunityDto {
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  name: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  description?: string;

  @IsIn(["estate", "school", "cooperative", "other"])
  type: string;

  @IsMongoId()
  createdBy: string;
}
