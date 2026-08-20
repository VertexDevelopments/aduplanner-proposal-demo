export function calculateBallpark({
  width = "",
  length = "",
  lowRate = 300,
  highRate = 315,
  areaOverride = null,
}) {
  const parsedWidth = width === "" || width === null ? null : Number(width);
  const parsedLength = length === "" || length === null ? null : Number(length);
  const parsedLowRate = Number(lowRate);
  const parsedHighRate = Number(highRate);
  const parsedOverride = areaOverride === null || areaOverride === "" ? null : Number(areaOverride);

  if (![parsedLowRate, parsedHighRate].every((value) => Number.isFinite(value) && value > 0)) {
    throw new Error("Rates must be positive numbers.");
  }

  if (parsedLowRate > parsedHighRate) {
    throw new Error("The low rate cannot exceed the high rate.");
  }

  if (parsedOverride !== null && (!Number.isFinite(parsedOverride) || parsedOverride <= 0)) {
    throw new Error("Area override must be a positive number.");
  }

  if (parsedOverride === null) {
    if (![parsedWidth, parsedLength].every((value) => Number.isFinite(value) && value > 0)) {
      throw new Error("Enter a total area or both positive width and length dimensions.");
    }
  }

  const areaSource = parsedOverride === null ? "dimensions" : "override";
  const area = parsedOverride ?? parsedWidth * parsedLength;

  return {
    area,
    areaSource,
    width: areaSource === "dimensions" ? parsedWidth : null,
    length: areaSource === "dimensions" ? parsedLength : null,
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
