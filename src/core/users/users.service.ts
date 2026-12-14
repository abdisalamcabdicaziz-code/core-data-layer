import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { User } from "./schemas/user.schema.js";

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private readonly users: Model<User>) {}

  async create(data: Partial<User>) {
    try {
      return await this.users.create(data);
    } catch (err: any) {
      if (err.code === 11000) throw new ConflictException("Email already in use");
      throw err;
    }
  }

  async findOne(id: string) {
    const user = await this.users.findById(id).lean();
    if (!user) throw new NotFoundException("User not found");
    return user;
  }
}
