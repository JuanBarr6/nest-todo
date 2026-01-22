import { Module } from '@nestjs/common';
import { InitResolver } from './init.resolver';

@Module({
  providers: [InitResolver],
})
export class InitModule {}
