export default function orderByProps(obj, order) {
  const result = [];
  
  for (const key of order) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      result.push({ key, value: obj[key] });
    }
  }
  
  const otherProps = [];
  for (const key in obj) {
    if (!order.includes(key) && Object.prototype.hasOwnProperty.call(obj, key)) {
      otherProps.push({ key, value: obj[key] });
    }
  }
  otherProps.sort((a, b) => a.key.localeCompare(b.key));

  return result.concat(otherProps);
}