import { Pipe, PipeTransform } from '@angular/core';
import { Severity } from '../models/alert.model';

const SEVERITY_LABELS: Record<Severity, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
  critical: 'Critical',
};

@Pipe({
  name: 'severityLabel',
})
export class SeverityLabelPipe implements PipeTransform {
  transform(value: Severity | string | null | undefined): string {
    if (!value) {
      return 'Unknown';
    }
    return SEVERITY_LABELS[value as Severity] ?? value.toUpperCase();
  }
}
