var c = Object.defineProperty;
var l = (i, t, e) =>
  t in i
    ? c(i, t, { enumerable: !0, configurable: !0, writable: !0, value: e })
    : (i[t] = e);
var r = (i, t, e) => l(i, typeof t != "symbol" ? t + "" : t, e);
import { p as a, b as h } from "./GameStore-DXebGBR7.js";
const u = [5e3, 5e4, 5e5],
  n = "simulator",
  f = { active: null, finished: [] };
class v {
  constructor() {
    r(this, "_data", { ...f, finished: [] });
  }
  load() {
    const t = a.load(n);
    this._data = t
      ? { active: t.active ?? null, finished: t.finished ?? [] }
      : { active: null, finished: [] };
  }
  save() {
    a.save(n, this._data);
  }
  getActive() {
    return this._data.active;
  }
  getFinished() {
    return [...this._data.finished];
  }
  getFinishedFor(t) {
    return this._data.finished.find((e) => e.size === t);
  }
  isUnlocked(t) {
    return u.filter((s) => s < t).every((s) => this.isFinished(s));
  }
  isFinished(t) {
    return this._data.finished.some((e) => e.size === t);
  }
  startRun(t, e = Date.now()) {
    ((this._data.active = { size: t, startedAt: e }), this.save());
  }
  completeRun(t, e = Date.now()) {
    const s = this._data.active;
    if (!s) return null;
    const d = {
      size: s.size,
      startedAt: s.startedAt,
      finishedAt: e,
      finalCurrencies: t,
    };
    return (
      (this._data.finished = this._data.finished.filter(
        (o) => o.size !== s.size,
      )),
      this._data.finished.push(d),
      (this._data.active = null),
      this.save(),
      d
    );
  }
  clearActive() {
    ((this._data.active = null), this.save());
  }
  reset() {
    ((this._data = { active: null, finished: [] }), a.clear(n));
  }
}
const _ = new v();
_.load();
function m(i, t) {
  const e = h[i],
    s = t >= 1e3 ? 0 : e.decimals;
  return s === 0 ? Math.round(t).toLocaleString() : t.toFixed(s);
}
function F(i, t) {
  return `${h[i].icon}${m(i, t)}`;
}
export { u as S, F as f, _ as s };
