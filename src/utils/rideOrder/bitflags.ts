/**
 * Checks if a seat is selected in the bitflags
 * @param bitflags - The number containing the seat bits
 * @param seatNumber - The seat number (1-8)
 * @returns true if the seat is selected
 */

export function isSeatSelected(bitflags: number, seatNumber: number): boolean {
  return (bitflags & (1 << (seatNumber - 1))) !== 0;
}

/**
 * Toggles a seat state (selected <-> not selected)
 * @param bitflags - The number containing the current seat bits
 * @param seatNumber - The seat number to toggle (1-8)
 * @returns The new bitflags with the seat state toggled
 */
export function toggleSeat(bitflags: number, seatNumber: number): number {
  return bitflags ^ (1 << (seatNumber - 1));
}

/**
 * Counts the number of selected seats
 * @param bitflags - The number containing the seat bits
 * @returns The number of selected seats
 */
export function countSelectedSeats(bitflags: number): number {
  let count = 0;
  let temp = bitflags;

  while (temp) {
    count += temp & 1;
    temp >>= 1;
  }
  return count;
}

/**
 * Gets the list of selected seat numbers
 * @param bitflags - The number containing the seat bits
 * @returns An array with the selected seat numbers
 */
export function getSelectedSeats(bitflags: number): number[] {
  const seats: number[] = [];

  for (let i = 1; i <= 8; i++) {
    if (isSeatSelected(bitflags, i)) {
      seats.push(i);
    }
  }
  return seats;
}
