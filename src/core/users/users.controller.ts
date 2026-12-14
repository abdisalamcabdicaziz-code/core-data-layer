import { Body, Controller, Get, Param, Post } from "@nestjs/common";
import { UsersService } from "./users.service.js";
import { ParseObjectIdPipe } from "../common/parse-object-id.pipe.js";

@Controller("users")
export class UsersController {
  constructor(private readonly users: UsersService) {}

  @Post()
  create(@Body() body: any) {
    return this.users.create(body);
  }

  @Get(":id")
  findOne(@Param("id", ParseObjectIdPipe) id: string) {
    return this.users.findOne(id);
  }
}
