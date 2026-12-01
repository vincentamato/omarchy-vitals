function append(history, value, limit) {
  var next = (history || []).slice()
  next.push(Number(value) || 0)
  while (next.length > limit) next.shift()
  return next
}

function formatBytes(bytes) {
  var value = Number(bytes) || 0
  var units = ["B", "KiB", "MiB", "GiB", "TiB"]
  var index = 0
  while (value >= 1024 && index < units.length - 1) {
    value /= 1024
    index++
  }
  return (index === 0 ? Math.round(value) : value.toFixed(value >= 10 ? 0 : 1)) + " " + units[index]
}

function formatRate(bytes) {
  return formatBytes(bytes) + "/s"
}

function formatBarPercent(value) {
  if (value === undefined || value === null || !isFinite(Number(value)) || Number(value) < 0)
    return "…%"
  var n = Math.round(Number(value))
  if (n < 0) n = 0
  if (n > 999) n = 999
  return String(n) + "%"
}

// A rate for the bar, always four characters plus a unit ("0.00K",
// "43.4K", "1.90M"), so neighbouring text never moves as it changes and
// no padding is needed. Values from 1000 up move to the next unit.
function formatBarRate(bytes) {
  var value = Math.max(0, Number(bytes) || 0) / 1024
  var units = ["K", "M", "G", "T"]
  var index = 0
  while (value >= 999.5 && index < units.length - 1) {
    value /= 1024
    index++
  }
  if (value >= 999.5) return "999" + units[index]
  var digits = value < 9.995 ? 2 : value < 99.95 ? 1 : 0
  // 100-999 would be three digits: show the next unit instead ("0.12M").
  if (digits === 0 && index < units.length - 1) {
    value /= 1024
    index++
    digits = 2
  }
  return value.toFixed(digits) + units[index]
}

// A pair of rates for the bar: "↓43.4K ↑1.90M", "R 0.00K W 12.3M".
// Symbol labels sit against their number; letter labels get a space.
function formatBarRatePair(firstLabel, first, secondLabel, second) {
  function part(label, bytes) {
    return label + (/^[A-Za-z]$/.test(label) ? " " : "") + formatBarRate(bytes)
  }
  return part(firstLabel, first) + " " + part(secondLabel, second)
}

function formatMemory(kibibytes) {
  return formatBytes((Number(kibibytes) || 0) * 1024)
}

function mountPercent(mount) {
  if (!mount) return 0
  var raw = String(mount.percent || "").replace("%", "")
  var value = Number(raw)
  return isFinite(value) ? Math.max(0, Math.min(100, value)) : 0
}
