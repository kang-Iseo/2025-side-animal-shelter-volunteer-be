import { Global, Module } from '@nestjs/common';

/**
 * 공유 모듈 - shared kernel, value-objects 등
 * 현재는 타입/인터페이스만 export하므로 providers 없음
 */
@Global()
@Module({})
export class SharedModule {}
