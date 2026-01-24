export interface PreloaderViewModel {
  progress: number;
}

export interface PreloaderOptions {
  minShowTime: number;
  maxShowTime: number;
  tick: number;
  update: (model: PreloaderViewModel) => void;
}

export class PreloaderManager {
  private _intervalId: number | null = null;
  private currentShowTime: number = 0;

  constructor(private readonly options: PreloaderOptions) {}

  public start(): void {
    if (this._intervalId) {
      this.compleat();
    }

    this._intervalId = setInterval(this.updateProgress, this.options.tick);
    window.addEventListener('load', this.onContentReady);
  }

  public compleat(): void {
    if (!this._intervalId) return;

    this.currentShowTime = 0;

    clearInterval(this._intervalId);

    window.removeEventListener('load', this.onContentReady);

    this.options.update({
      progress: 100,
    });
  }

  private onContentReady = () => {
    if (this.currentShowTime >= this.options.minShowTime) {
      this.compleat();
    }
  };

  private updateProgress = () => {
    this.currentShowTime += this.options.tick;

    const progress = (this.currentShowTime / this.options.maxShowTime) * 100;

    if (this.currentShowTime >= this.options.maxShowTime || progress >= 100) {
      this.compleat();
      return;
    }

    this.options.update({ progress });
  };
}
