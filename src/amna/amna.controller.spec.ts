import { Test, TestingModule } from '@nestjs/testing';
import { AmnaController } from './amna.controller';

describe('AmnaController', () => {
  let controller: AmnaController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AmnaController],
    }).compile();

    controller = module.get<AmnaController>(AmnaController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
