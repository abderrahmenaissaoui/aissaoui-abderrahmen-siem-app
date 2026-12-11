import { SeverityLabelPipe } from './severity-label-pipe';

describe('SeverityLabelPipe', () => {
  const pipe = new SeverityLabelPipe();

  it('formats known severity levels', () => {
    expect(pipe.transform('critical')).toBe('Critical');
    expect(pipe.transform('low')).toBe('Low');
  });

  it('handles null or undefined safely', () => {
    expect(pipe.transform(null)).toBe('Unknown');
  });
});
