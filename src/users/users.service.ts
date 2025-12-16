import { Inject, Injectable } from '@nestjs/common';
import { CreateUserDto } from 'datasource/DTO/create-user.dto';
import { Users } from 'datasource/entities/user.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

const saltOrRounds = 10;

@Injectable()
export class UsersService {
  constructor(
    @Inject('USER_REPOSITORY')
    private userRepository: Repository<Users>,
  ) {}
  async createUser(user: CreateUserDto): Promise<Users> {
    const hash = await bcrypt.hash(user.password, saltOrRounds);

    return await this.userRepository.save({
      email: user.email,
      username: user.username,
      password: hash,
    });
  }

  async findOne(username: string): Promise<Users | null> {
    return await this.userRepository.findOne({
      where: {
        username: username,
      },
    });
  }
}
