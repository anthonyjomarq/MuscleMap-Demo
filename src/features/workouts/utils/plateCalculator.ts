interface PlateCount {
  weight: number
  count: number
}

export interface PlateResult {
  barWeight: number
  platesPerSide: PlateCount[]
  achievableWeight: number
  remainder: number
}

const PLATES_LBS = [45, 35, 25, 10, 5, 2.5]
const PLATES_KG = [20, 15, 10, 5, 2.5, 1.25]
const BAR_WEIGHT_LBS = 45
const BAR_WEIGHT_KG = 20

export function calculatePlates(targetWeight: number, unit: 'lbs' | 'kg'): PlateResult {
  const barWeight = unit === 'lbs' ? BAR_WEIGHT_LBS : BAR_WEIGHT_KG
  const plates = unit === 'lbs' ? PLATES_LBS : PLATES_KG

  if (targetWeight <= barWeight) {
    return { barWeight, platesPerSide: [], achievableWeight: barWeight, remainder: Math.max(0, targetWeight - barWeight) }
  }

  let weightPerSide = (targetWeight - barWeight) / 2
  const platesPerSide: PlateCount[] = []

  for (const plate of plates) {
    if (weightPerSide >= plate) {
      const count = Math.floor(weightPerSide / plate)
      platesPerSide.push({ weight: plate, count })
      weightPerSide -= plate * count
    }
  }

  // Round remainder to avoid floating point issues
  const remainder = Math.round(weightPerSide * 100) / 100
  const usedWeight = platesPerSide.reduce((sum, p) => sum + p.weight * p.count, 0)
  const achievableWeight = barWeight + usedWeight * 2

  return {
    barWeight,
    platesPerSide,
    achievableWeight,
    remainder: Math.round((targetWeight - achievableWeight) * 100) / 100,
  }
}
