import { Body, Controller, Get, NotFoundException, Param, Post, Query } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Community, CommunityDocument } from './schemas/community.schema.js';
import { Membership, MembershipDocument } from './schemas/membership.schema.js';
import { User, UserDocument } from '../users/schemas/user.schema.js';
import { CreateCommunityDto } from './dto/create-community.dto.js';
import { AddMemberDto } from './dto/add-member.dto.js';
import { ParseObjectIdPipe } from '../common/pipes/parse-object-id.pipe.js';

@Controller('api/communities')
export class CommunitiesController {
  constructor(
    @InjectModel(Community.name) private communityModel: Model<CommunityDocument>,
    @InjectModel(Membership.name) private membershipModel: Model<MembershipDocument>,
    @InjectModel(User.name) private userModel: Model<UserDocument>,
  ) {}

  @Post()
  async create(@Body() dto: CreateCommunityDto) {
    const creator = await this.userModel.findById(dto.userId).exec();
    if (!creator) throw new NotFoundException('Creator user not found');

    const community = await this.communityModel.create({
      name: dto.name,
      description: dto.description,
      createdBy: dto.userId,
    });

    await this.membershipModel.create({
      communityId: community._id,
      userId: dto.userId,
      role: 'admin',
    });

    return community;
  }

  @Get()
  findAll(@Query('q') q?: string) {
    if (q && q.trim()) {
      return this.communityModel.find({ $text: { $search: q.trim() } }).exec();
    }
    return this.communityModel.find().exec();
  }

  @Post(':id/members')
  async addMember(
    @Param('id', ParseObjectIdPipe) communityId: string,
    @Body() dto: AddMemberDto,
  ) {
    const community = await this.communityModel.findById(communityId).exec();
    if (!community) throw new NotFoundException('Community not found');

    const user = await this.userModel.findById(dto.userId).exec();
    if (!user) throw new NotFoundException('User not found');

    return this.membershipModel.create({
      communityId,
      userId: dto.userId,
      role: 'member',
    });
  }
}
