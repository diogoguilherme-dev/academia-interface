export function porcentCalc(value) {
  if (value > 0) {
    return `+ ${value} %`;
  } else {
    return `${value} %`;
  }
}
