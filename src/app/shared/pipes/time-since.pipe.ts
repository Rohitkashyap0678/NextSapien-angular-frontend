import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'timeSince'
})
export class TimeSincePipe implements PipeTransform {

  transform(value: Date | string | number): string {
    if (!value) return '';
    
    const date = new Date(value);
    const now = new Date();
    const secondsAgo = Math.round((now.getTime() - date.getTime()) / 1000);
    
    if (secondsAgo < 60) {
      return 'just now';
    }
    
    const minutesAgo = Math.round(secondsAgo / 60);
    if (minutesAgo < 60) {
      return `${minutesAgo} minute${minutesAgo > 1 ? 's' : ''} ago`;
    }
    
    const hoursAgo = Math.round(minutesAgo / 60);
    if (hoursAgo < 24) {
      return `${hoursAgo} hour${hoursAgo > 1 ? 's' : ''} ago`;
    }
    
    const daysAgo = Math.round(hoursAgo / 24);
    if (daysAgo < 30) {
      return `${daysAgo} day${daysAgo > 1 ? 's' : ''} ago`;
    }
    
    const monthsAgo = Math.round(daysAgo / 30);
    if (monthsAgo < 12) {
      return `${monthsAgo} month${monthsAgo > 1 ? 's' : ''} ago`;
    }
    
    const yearsAgo = Math.round(monthsAgo / 12);
    return `${yearsAgo} year${yearsAgo > 1 ? 's' : ''} ago`;
  }
} 