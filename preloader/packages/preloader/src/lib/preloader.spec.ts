import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { PreloaderManager } from './preloader-manager';

describe('PreloaderService', () => {
  const tick = 100;
  const minShowTime = 300;
  const maxShowTime = 1000;

  let updateSpy: () => void;
  let service: PreloaderManager;

  beforeEach(() => {
    vi.useFakeTimers();

    updateSpy = vi.fn();

    service = new PreloaderManager({
      tick,
      minShowTime,
      maxShowTime,
      update: updateSpy,
    });
  });

  afterEach(() => {
    vi.clearAllTimers();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('должен начинать обновление прогресса после start()', () => {
    service.start();

    vi.advanceTimersByTime(tick);

    expect(updateSpy).toHaveBeenCalledTimes(1);
    expect(updateSpy).toHaveBeenCalledWith({
      progress: (tick / maxShowTime) * 100,
    });
  });

  it('должен увеличивать прогресс на каждом тике', () => {
    service.start();

    vi.advanceTimersByTime(tick * 3);

    expect(updateSpy).toHaveBeenCalledTimes(3);
    expect(updateSpy).toHaveBeenLastCalledWith({
      progress: ((tick * 3) / maxShowTime) * 100,
    });
  });

  it('должен завершаться при достижении maxShowTime', () => {
    service.start();

    vi.advanceTimersByTime(maxShowTime);

    expect(updateSpy).toHaveBeenLastCalledWith({ progress: 100 });
  });

  it('должен завершаться если progress >= 100', () => {
    service.start();

    vi.advanceTimersByTime(maxShowTime + tick);

    expect(updateSpy).toHaveBeenLastCalledWith({ progress: 100 });
  });

  it('должен завершаться по событию load после minShowTime', () => {
    service.start();

    vi.advanceTimersByTime(minShowTime);

    window.dispatchEvent(new Event('load'));

    expect(updateSpy).toHaveBeenLastCalledWith({ progress: 100 });
  });

  it('не должен завершаться по load, если minShowTime ещё не прошёл', () => {
    service.start();

    vi.advanceTimersByTime(minShowTime - tick);

    window.dispatchEvent(new Event('load'));

    expect(updateSpy).not.toHaveBeenLastCalledWith({ progress: 100 });
  });

  it('должен корректно перезапускаться при повторном start()', () => {
    service.start();
    vi.advanceTimersByTime(tick);

    service.start(); // повторный запуск

    vi.advanceTimersByTime(tick);

    expect(updateSpy).toHaveBeenLastCalledWith({
      progress: (tick / maxShowTime) * 100,
    });
  });

  it('compleat() должен быть безопасен при отсутствии активного интервала', () => {
    expect(() => service.compleat()).not.toThrow();
  });
});
