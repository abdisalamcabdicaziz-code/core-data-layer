import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { Community, CommunitySchema } from "./schemas/community.schema";
import { Membership, MembershipSchema } from "./schemas/membership.schema";
import { CommunitiesService } from "./communities.service";
import { CommunitiesController } from "./communities.controller";

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Community.name, schema: CommunitySchema },
      { name: Membership.name, schema: MembershipSchema },
    ]),
  ],
  controllers: [CommunitiesController],
  providers: [CommunitiesService],
  exports: [CommunitiesService],
})
export class CommunitiesModule {}
