import orderByProps from '../Table.js';

describe('orderByProps function', () => {
  test('Основной сценарий', () => {
    const obj = {
      name: 'мечник',
      health: 10,
      level: 2,
      attack: 80,
      defence: 40
    };
    
    const result = orderByProps(obj, ["name", "level"]);
    
    expect(result).toEqual([
      { key: "name", value: "мечник" },
      { key: "level", value: 2 },
      { key: "attack", value: 80 },
      { key: "defence", value: 40 },
      { key: "health", value: 10 }
    ]);
  });

  test('Пустой массив порядка', () => {
    const obj = { name: 'мечник', health: 10 };
    const result = orderByProps(obj, []);
    
    expect(result).toEqual([
      { key: "health", value: 10 },
      { key: "name", value: "мечник" }
    ]);
  });

  test('Пустой объект', () => {
    const result = orderByProps({}, ["name"]);
    expect(result).toEqual([]);
  });

  test('Несуществующие свойства в порядке', () => {
    const obj = { name: 'мечник', health: 10 };
    const result = orderByProps(obj, ["nothing", "name", "another"]);
    
    expect(result).toEqual([
      { key: "name", value: "мечник" },
      { key: "health", value: 10 }
    ]);
  });

  test('Все свойства в порядке', () => {
    const obj = { name: 'мечник', health: 10, level: 2 };
    const result = orderByProps(obj, ["level", "health", "name"]);
    
    expect(result).toEqual([
      { key: "level", value: 2 },
      { key: "health", value: 10 },
      { key: "name", value: "мечник" }
    ]);
  });

  test('Сортировка по алфавиту для оставшихся свойств', () => {
    const obj = { Апельсин: 1, Яблоко: 2, Банан: 3 };
    const result = orderByProps(obj, ["Банан"]);
    
    expect(result).toEqual([
    { key: 'Банан', value: 3 },
    { key: 'Апельсин', value: 1 },
    { key: 'Яблоко', value: 2 }
    ]);
  });
});