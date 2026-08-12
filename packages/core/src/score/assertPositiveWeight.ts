export const assertPositiveWeight = (weight: number, subject: string): void => {
  if (!Number.isFinite(weight) || weight <= 0) {
    throw new RangeError(`${subject} must have a positive finite weight, got ${weight}`)
  }
}
