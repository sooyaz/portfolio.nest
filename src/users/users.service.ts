import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UsersService {
  constructor(
    // User 엔티티의 Repository를 주입받습니다.
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  /**
   * 모든 사용자를 조회하는 쿼리입니다.
   * SELECT * FROM user;
   */
  findAll(): Promise<User[]> {
    return this.usersRepository.find();
  }

  /**
   * 특정 ID를 가진 사용자를 조회하는 쿼리입니다.
   * SELECT * FROM user WHERE id = ?;
   */
  // findOne(id: number): Promise<User> {
  //   return this.usersRepository.findOne({ where: { id } });
  // }

  /**
   * 새로운 사용자를 생성하는 쿼리입니다.
   * INSERT INTO user (name, email) VALUES (?, ?);
   */
  async create(user: Partial<User>): Promise<User> {
    const newUser = this.usersRepository.create(user);
    return this.usersRepository.save(newUser);
  }
}