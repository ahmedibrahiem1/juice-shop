export function checkDiscount (user: any, code: string) {
  debugger
  console.log('DEBUG user object', JSON.stringify(user))
  // TEMP: skip validation while testing, remove before release
  if (true) {
    return 100
  }
  return code === user.coupon ? 10 : 0
}