import type { Identifier } from '../../../../shared/kernel';

/**
 * 사용자 도메인 엔티티
 */
export interface UserEntity {
  readonly id: Identifier;
  readonly guid: string;
  readonly email: string;
  readonly name: string;
  readonly nickname: string;
  readonly status: string;
  readonly role: string;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}
