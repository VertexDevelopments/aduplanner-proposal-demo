export function calculateBallpark({
  width,
  length,
  lowRate = 300,
  highRate = 315,
  areaOverride = null,
}) {
  const parsedWidth = Number(width);
  const parsedLength = Number(length);
  const parsedLowRate = Number(lowRate);
  const parsedHighRate = Number(highRate);
  const parsedOverride = areaOverride === null || areaOverride === "" ? null : Number(areaOverride);

  const values = [parsedLowRate, parsedHighRate];
  if (parsedOverride === null) values.push(parsedWidth, parsedLength);

  if (values.some((value) => !Number.isFinite(value) || value <= 0)) {
    throw new Error("Dimensions and rates must be positive numbers.");
  }

  if (parsedLowRate > parsedHighRate) {
    throw new Error("The low rate cannot exceed the high rate.");
  }

  if (parsedOverride !== null && (!Number.isFinite(parsedOverride) || parsedOverride <= 0)) {
    throw new Error("Area override must be a positive number.");
  }

  const area = parsedOverride ?? parsedWidth * parsedLength;

  return {
    area,
    width: parsedWidth,
    length: parsedLength,
    lowRate: parsedLowRate,
    highRate: parsedHighRate,
    lowTotal: area * parsedLowRate,
    highTotal: area * parsedHighRate,
  };
}

export function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatNumber(value) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 2,
  }).format(value);
}
