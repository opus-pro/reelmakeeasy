import { genNanoId } from '@storytake/common/utils/gen-nano-id'

export function addSingleId(prefix: string): string {
  return `${prefix}-${genNanoId(6)}`
}
