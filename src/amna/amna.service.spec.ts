import { Test, TestingModule } from '@nestjs/testing';
import { AmnaService } from './amna.service';

describe('AmnaService', () => {
  let service: AmnaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AmnaService],
    }).compile();

    service = module.get<AmnaService>(AmnaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
