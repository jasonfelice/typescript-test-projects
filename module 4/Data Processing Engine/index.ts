function filterItems<T>(items: T[], condition: (item: T) => boolean): T[] {
    return items.filter(condition);
}

function filterByProperty<T, K extends keyof T>(list: T[], property: K, value: T[K]): T[] {
    return list.filter((item) => item[property] === value);
}

function filterByMinimum<T>(list: T[], property: KeysOfType<T, number>, value: number): T[] {
    return list.filter((item) => (typeof item[property] === 'number') ? item[property] >= value : false);
}

function sortItems<T>(list: T[], comparator: (a: T, b: T) => number):  T[] {
    return list.sort(comparator);
}


function sortByProperty<T>(list: T[], property: KeysOfType<T, number | string>, dirc: Sort): T[] {
    return [...list].sort((a, b) => {
        const valA = a[property];
        const valB = b[property];

        switch(dirc) {
          case 'asc':
            if(typeof valA === 'string' && typeof valB === 'string') {
              return valA.localeCompare(valB);
            }   else {
              return Number(valA)+ Number(valB);
            } 
          case 'desc':
            if(typeof valA === 'string' && typeof valB === 'string') {
              return valB.localeCompare(valA);
            } else {
              return Number(valA) - Number(valB);
            } 
          default:
            const _exhaustiveCheck: never = dirc;
            return _exhaustiveCheck;
        }
    });
}