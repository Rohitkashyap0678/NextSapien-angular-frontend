import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'capitalize'
})
export class CapitalizePipe implements PipeTransform {

  transform(value: string, type: 'first' | 'words' | 'all' = 'first'): string {
    if (!value) return '';
    
    switch (type) {
      case 'first':
        return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
      
      case 'words':
        return value.replace(/\w\S*/g, (txt) => 
          txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()
        );
      
      case 'all':
        return value.toUpperCase();
      
      default:
        return value;
    }
  }
} 