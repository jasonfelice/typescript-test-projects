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
    return list.toSorted(comparator);
}


function sortByProperty<T>(list: T[], property: KeysOfType<T, number | string>, dirc: Sort): T[] {
    return [...list].sort((a, b) => {
        const valA = a[property];
        const valB = b[property];

        const modifier = dirc === 'desc' ? -1 : 1;

        if(typeof valA === 'string' && typeof valB === 'string') {
           return valA.localeCompare(valB) * modifier;
        } else {
            return (Number(valA) - Number(valB)) * modifier;
        }
    });
}

function sortByMultipleProperties<T>(list: T[], rules: SortingRules<T>[] ): T[] {
    return [...list].sort((a, b) => {
        for (const {property, direction} of rules) {
            const valA = a[property];
            const valB = b[property];

            if (valA === valB) continue;

            const modifier = direction === 'desc' ? -1 : 1;

        if(typeof valA === 'string' && typeof valB === 'string') {
           return valA.localeCompare(valB) * modifier;
        } else {
            return (valA > valB ? 1 : -1) * modifier;
        }
    }
    return 0
    });
}