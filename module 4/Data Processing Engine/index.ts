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

function pickProperties<T, K extends keyof T>(list: T[], properties: K[]): Pick<T, K>[] {
    return list.map((item) => {
    const result = {} as Pick<T, K>;
    properties.forEach((key) => {
      result[key] = item[key]
    });
    return result;
  });
}

function omitProperties<T, K extends keyof T>(list: T[], properties: K[]): Omit<T, K>[] {
  list.map((item) => {
    for(const key of properties) {
      delete item[key];
    }
  });
  return list;
}

function pickOne<T, K extends keyof T>(item: T, properties: K[]): Pick<T, K> {
  const result = {} as Pick<T, K>;
  properties.map((key) => {
    result[key] = item[key];
  });
  return result;
}


function transformItems<T, U>(list: T[], transformer: (x: T) => U): U[]  {
  return list.map(transformer);
}

function transformProperty<T, K extends keyof T, U>(list: T[], property: K, transformer: (x: T[K]) => U): U[]  {
  const pluckAndFormat = (key: K, formatter: (val: T[K]) => U) => (item: T) => formatter(item[key]);

  return list.map(
    pluckAndFormat(property, transformer)
);
}

type EmployeeDetails = ReturnType<typeof getEmployeeDetails>;


function getEmployeeDetails(employee: Employee) {
  return {
    name: employee.name,
    salary: employee.salary
  };
}

const details: EmployeeDetails = getEmployeeDetails(employees[0]);


function groupBy<T extends Record<K, PropertyKey>, K extends KeysOfType<T, string | number>>(list: T[], property: K): Record<T[K], T[]> {
    const keysList = list.map((item) => item[property]);
    const result = {} as Record<T[K], T[]>;

    for(const key of keysList) {
      const groupKey = key as T[K];
      result[groupKey] = list.filter((item) => item[property] === groupKey)
    }
    return result;
}


function sumBy<T>(list: T[], property: KeysOfType<T, number>): number {
  if (list.length === 0) return 0;

  return list.reduce((acc, cur) => {
    acc += Number(cur[property]);
    return acc;
  }, 0);
  
}

function averageBy<T>(list: T[], property: KeysOfType<T, number>): number {
  if (list.length === 0) return 0;

  const total = list.reduce((acc, cur) => {
    acc += Number(cur[property]);
    return acc;
  }, 0);

  return (total / list.length);
}

function minBy<T>(list: T[], property: KeysOfType<T, number>): T | undefined {
  if (list.length === 0) return undefined;

  return list.toSorted((a, b) => Number(a[property]) - Number(b[property]))[0];
}

function maxBy<T>(list: T[], property: KeysOfType<T, number>): T | undefined {
  if (list.length === 0) return undefined;

  return list.toSorted((a, b) => Number(b[property]) - Number(a[property]))[0];
}