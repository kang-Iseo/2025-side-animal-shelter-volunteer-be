import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import {
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { UserService } from '../../application/services/user.service';

@ApiTags('Users')
@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get(':id')
  @ApiOperation({ summary: '사용자 조회', description: 'ID로 사용자 정보를 조회합니다.' })
  @ApiParam({ name: 'id', description: '사용자 ID', example: 1 })
  @ApiOkResponse({
    description: '사용자 정보',
    schema: {
      example: {
        data: {
          id: 1,
          guid: '550e8400-e29b-41d4-a716-446655440000',
          email: 'user@example.com',
          name: '홍길동',
          nickname: 'gildong',
          status: 'ACTIVE',
          role: 'USER',
          createdAt: '2026-01-01T00:00:00.000Z',
          updatedAt: '2026-01-01T00:00:00.000Z',
        },
      },
    },
  })
  @ApiNotFoundResponse({
    description: '사용자 없음',
    schema: {
      example: {
        data: null,
        message: 'User not found',
      },
    },
  })
  async getUser(@Param('id', ParseIntPipe) id: number) {
    const user = await this.userService.getUserById(BigInt(id));
    if (!user) {
      return { data: null, message: 'User not found' };
    }
    return {
      data: {
        id: Number(user.id.value),
        guid: user.guid,
        email: user.email,
        name: user.name,
        nickname: user.nickname,
        status: user.status,
        role: user.role,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    };
  }
}
