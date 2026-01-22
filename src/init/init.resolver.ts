import { Resolver, Query, Float, Int, Args } from '@nestjs/graphql';

@Resolver()
export class InitResolver {
  @Query(() => String, { description: 'Initialization', name: 'Other' })
  init(): string {
    return 'Initialization successful';
  }

  @Query(() => Float, { description: 'Health Check', name: 'getRandomNumber' })
  getRandomNumber(): number {
    return Math.random() * 100;
  }

  @Query(() => Int, {
    description: 'Get Random Number up to max',
    name: 'getRandomFromZeroTo',
  })
  getRandomFromZeroTo(
    @Args('max', { nullable: true, type: () => Int }) max: number = 6,
  ): number {
    return Math.floor(Math.random() * max);
  }
}
