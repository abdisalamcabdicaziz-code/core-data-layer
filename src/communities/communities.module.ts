import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Community, CommunitySchema } from './schemas/community.schema.js';
import { Membership, MembershipSchema } from './schemas/membership.schema.js';
import { User, UserSchema } from '../users/schemas/user.schema.js';
import { CommunitiesController } from './communities.controller.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Community.name, schema: CommunitySchema },
      { name: Membership.name, schema: MembershipSchema },
      { name: User.name, schema: UserSchema },
    ]),
  ],
  controllers: [CommunitiesController],
})
export class CommunitiesModule {}
