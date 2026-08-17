import type { UserEntity } from '../entities/user.entity';

/**
 * 사용자 리포지토리 인터페이스 (도메인 계층)
 * 인프라 계층에서 구현
 */
export const USER_REPOSITORY = 'USER_REPOSITORY' as const;

export interface IUserRepository {
  findById(id: bigint): Promise<UserEntity | null>;
}
