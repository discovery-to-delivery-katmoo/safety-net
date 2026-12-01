// Drop-in price in cents. Members on a monthly plan pay nothing per class.
export const DROP_IN_CENTS = 800;
export function priceFor(isMonthlyMember: boolean) {
  return isMonthlyMember ? 0 : DROP_IN_CENTS;
}
