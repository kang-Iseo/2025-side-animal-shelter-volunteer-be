/**
 * 엔티티 식별자 인터페이스
 * 모든 도메인 엔티티는 고유 식별자를 가집니다.
 */
export interface Identifier {
  readonly value: bigint | string;
}
