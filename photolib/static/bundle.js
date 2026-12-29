var po = Array.isArray, zu = Array.prototype.indexOf, Js = Array.prototype.includes, mo = Array.from, Cu = Object.defineProperty, Ta = Object.getOwnPropertyDescriptor, Ou = Object.getOwnPropertyDescriptors, sc = Object.prototype, Lu = Array.prototype, _l = Object.getPrototypeOf, Wl = Object.isExtensible;
function Nu(t) {
  return typeof t == "function";
}
const Pt = () => {
};
function Iu(t) {
  for (var e = 0; e < t.length; e++)
    t[e]();
}
function oc() {
  var t, e, r = new Promise((a, s) => {
    t = a, e = s;
  });
  return { promise: r, resolve: t, reject: e };
}
function wl(t, e, r = !1) {
  return t === void 0 ? r ? (
    /** @type {() => V} */
    e()
  ) : (
    /** @type {V} */
    e
  ) : t;
}
function sa(t, e) {
  if (Array.isArray(t))
    return t;
  if (e === void 0 || !(Symbol.iterator in t))
    return Array.from(t);
  const r = [];
  for (const a of t)
    if (r.push(a), r.length === e) break;
  return r;
}
const vn = 2, Ca = 4, bo = 8, lc = 1 << 24, Un = 16, Wn = 32, zr = 64, Zo = 128, Kn = 512, sn = 1024, on = 2048, tr = 4096, En = 8192, Nn = 16384, fa = 32768, Jo = 1 << 25, Cr = 65536, Qs = 1 << 17, Du = 1 << 18, ja = 1 << 19, Fu = 1 << 20, ur = 1 << 25, ua = 65536, $s = 1 << 21, Aa = 1 << 22, Yr = 1 << 23, oa = Symbol("$state"), ju = Symbol("legacy props"), Bu = Symbol(""), ic = Symbol("attributes"), Qo = Symbol("class"), $o = Symbol("style"), el = Symbol("text"), Ys = Symbol("form reset"), _s = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), qu = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function cc(t) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Hu() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Yu(t, e, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Uu(t) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Ku() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Wu(t) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Gu() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Vu(t) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Xu() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Zu() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Ju() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Qu() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const $u = 1, ed = 2, uc = 4, td = 8, nd = 16, rd = 1, ad = 4, sd = 8, od = 16, ld = 1, id = 2, cd = 4, dc = 1, ud = 2, an = Symbol("uninitialized"), dd = "http://www.w3.org/1999/xhtml";
function fd() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function hd() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function vd() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function fc(t) {
  return t === this.v;
}
function gd(t, e) {
  return t != t ? e == e : t !== e || t !== null && typeof t == "object" || typeof t == "function";
}
function hc(t) {
  return !gd(t, this.v);
}
const pd = [];
function Gl(t, e = !1, r = !1) {
  return Us(t, /* @__PURE__ */ new Map(), "", pd, null, r);
}
function Us(t, e, r, a, s = null, o = !1) {
  if (typeof t == "object" && t !== null) {
    var l = e.get(t);
    if (l !== void 0) return l;
    if (t instanceof Map) return (
      /** @type {Snapshot<T>} */
      new Map(t)
    );
    if (t instanceof Set) return (
      /** @type {Snapshot<T>} */
      new Set(t)
    );
    if (po(t)) {
      var i = (
        /** @type {Snapshot<any>} */
        Array(t.length)
      );
      e.set(t, i), s !== null && e.set(s, i);
      for (var c = 0; c < t.length; c += 1) {
        var d = t[c];
        c in t && (i[c] = Us(d, e, r, a, null, o));
      }
      return i;
    }
    if (_l(t) === sc) {
      i = {}, e.set(t, i), s !== null && e.set(s, i);
      for (var u of Object.keys(t))
        i[u] = Us(
          // @ts-expect-error
          t[u],
          e,
          r,
          a,
          null,
          o
        );
      return i;
    }
    if (t instanceof Date)
      return (
        /** @type {Snapshot<T>} */
        structuredClone(t)
      );
    if (typeof /** @type {T & { toJSON?: any } } */
    t.toJSON == "function" && !o)
      return Us(
        /** @type {T & { toJSON(): any } } */
        t.toJSON(),
        e,
        r,
        a,
        // Associate the instance with the toJSON clone
        t
      );
  }
  if (t instanceof EventTarget)
    return (
      /** @type {Snapshot<T>} */
      t
    );
  try {
    return (
      /** @type {Snapshot<T>} */
      structuredClone(t)
    );
  } catch {
    return (
      /** @type {Snapshot<T>} */
      t
    );
  }
}
let bn = null;
function Oa(t) {
  bn = t;
}
function kt(t, e = !1, r) {
  bn = {
    p: bn,
    i: !1,
    c: null,
    e: null,
    s: t,
    x: null,
    r: (
      /** @type {Effect} */
      xt
    ),
    l: null
  };
}
function St(t) {
  var e = (
    /** @type {ComponentContext} */
    bn
  ), r = e.e;
  if (r !== null) {
    e.e = null;
    for (var a of r)
      Oc(a);
  }
  return t !== void 0 && (e.x = t), e.i = !0, bn = e.p, t ?? /** @type {T} */
  {};
}
function vc() {
  return !0;
}
let ra = [];
function gc() {
  var t = ra;
  ra = [], Iu(t);
}
function Qn(t) {
  if (ra.length === 0 && !ds) {
    var e = ra;
    queueMicrotask(() => {
      e === ra && gc();
    });
  }
  ra.push(t);
}
function md() {
  for (; ra.length > 0; )
    gc();
}
function pc(t) {
  var e = xt;
  if (e === null)
    return At.f |= Yr, t;
  if ((e.f & fa) === 0 && (e.f & Ca) === 0)
    throw t;
  qr(t, e);
}
function qr(t, e) {
  if (!(e !== null && (e.f & Nn) !== 0)) {
    for (; e !== null; ) {
      if ((e.f & Zo) !== 0) {
        if ((e.f & fa) === 0)
          throw t;
        try {
          e.b.error(t);
          return;
        } catch (r) {
          t = r;
        }
      }
      e = e.parent;
    }
    throw t;
  }
}
const bd = -7169;
function Zt(t, e) {
  t.f = t.f & bd | e;
}
function yl(t) {
  (t.f & Kn) !== 0 || t.deps === null ? Zt(t, sn) : Zt(t, tr);
}
function mc(t) {
  if (t !== null)
    for (const e of t)
      (e.f & vn) === 0 || (e.f & ua) === 0 || (e.f ^= ua, mc(
        /** @type {Derived} */
        e.deps
      ));
}
function bc(t, e, r) {
  (t.f & on) !== 0 ? e.add(t) : (t.f & tr) !== 0 && r.add(t), mc(t.deps), Zt(t, sn);
}
let Is = !1;
function _d(t) {
  var e = Is;
  try {
    return Is = !1, [t(), Is];
  } finally {
    Is = e;
  }
}
function xl(t, e) {
  {
    const r = document.body;
    t.autofocus = !0, Qn(() => {
      document.activeElement === r && t.focus();
    });
  }
}
let Vl = !1;
function wd() {
  Vl || (Vl = !0, document.addEventListener(
    "reset",
    (t) => {
      Promise.resolve().then(() => {
        if (!t.defaultPrevented)
          for (
            const e of
            /**@type {HTMLFormElement} */
            t.target.elements
          )
            e[Ys]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function yd(t, e, r, a = !0) {
  a && r();
  for (var s of e)
    t.addEventListener(s, r);
  xs(() => {
    for (var o of e)
      t.removeEventListener(o, r);
  });
}
function hr(t) {
  var e = At, r = xt;
  Gn(null), fr(null);
  try {
    return t();
  } finally {
    Gn(e), fr(r);
  }
}
function xd(t, e, r, a = r) {
  t.addEventListener(e, () => hr(r));
  const s = (
    /** @type {any} */
    t[Ys]
  );
  s ? t[Ys] = () => {
    s(), a(!0);
  } : t[Ys] = () => a(!0), wd();
}
function _c(t) {
  let e = 0, r = da(0), a;
  return () => {
    El() && (n(r), _o(() => (e === 0 && (a = en(() => t(() => fs(r)))), e += 1, () => {
      Qn(() => {
        e -= 1, e === 0 && (a?.(), a = void 0, fs(r));
      });
    })));
  };
}
var kd = Cr | ja;
function Sd(t, e, r, a) {
  new Md(t, e, r, a);
}
class Md {
  /** @type {Boundary | null} */
  parent;
  is_pending = !1;
  /**
   * API-level transformError transform function. Transforms errors before they reach the `failed` snippet.
   * Inherited from parent boundary, or defaults to identity.
   * @type {(error: unknown) => unknown}
   */
  transform_error;
  /** @type {TemplateNode} */
  #e;
  /** @type {TemplateNode | null} */
  #n = null;
  /** @type {BoundaryProps} */
  #t;
  /** @type {((anchor: Node) => void)} */
  #l;
  /** @type {Effect} */
  #a;
  /** @type {Effect | null} */
  #o = null;
  /** @type {Effect | null} */
  #r = null;
  /** @type {Effect | null} */
  #i = null;
  /** @type {DocumentFragment | null} */
  #s = null;
  #g = 0;
  #c = 0;
  #u = !1;
  /** @type {Set<Effect>} */
  #f = /* @__PURE__ */ new Set();
  /** @type {Set<Effect>} */
  #p = /* @__PURE__ */ new Set();
  /**
   * A source containing the number of pending async deriveds/expressions.
   * Only created if `$effect.pending()` is used inside the boundary,
   * otherwise updating the source results in needless `Batch.ensure()`
   * calls followed by no-op flushes
   * @type {Source<number> | null}
   */
  #d = null;
  #b = _c(() => (this.#d = da(this.#g), () => {
    this.#d = null;
  }));
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   * @param {((error: unknown) => unknown) | undefined} [transform_error]
   */
  constructor(e, r, a, s) {
    this.#e = e, this.#t = r, this.#l = (o) => {
      var l = (
        /** @type {Effect} */
        xt
      );
      l.b = this, l.f |= Zo, a(o);
    }, this.parent = /** @type {Effect} */
    xt.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#a = qa(() => {
      this.#h();
    }, kd);
  }
  #m() {
    try {
      this.#o = Hn(() => this.#l(this.#e));
    } catch (e) {
      this.error(e);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(e) {
    const r = this.#t.failed, { reset: a, invoke_onerror: s } = this.#_(e);
    Qn(s), r && (this.#i = Hn(() => {
      r(
        this.#e,
        () => e,
        () => a
      );
    }));
  }
  /**
   * Creates the `reset` function for a failed boundary, along with a function
   * that invokes `onerror` with it (if provided)
   * @param {unknown} error
   * @returns {{ reset: () => void, invoke_onerror: () => void }}
   */
  #_(e) {
    var r = !1, a = !1;
    const s = () => {
      if (r) {
        vd();
        return;
      }
      r = !0, a && Qu(), this.#i !== null && ia(this.#i, () => {
        this.#i = null;
      }), this.#v(() => {
        this.#h();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        a = !0, this.#t.onerror?.(e, s), a = !1;
      } catch (l) {
        qr(l, this.#a && this.#a.parent);
      }
    } };
  }
  #x() {
    const e = this.#t.pending;
    e && (this.is_pending = !0, this.#r = Hn(() => e(this.#e)), Qn(() => {
      var r = this.#s = document.createDocumentFragment(), a = Ar();
      r.append(a), this.#o = this.#v(() => Hn(() => this.#l(a))), this.#c === 0 && (this.#e.before(r), this.#s = null, ia(
        /** @type {Effect} */
        this.#r,
        () => {
          this.#r = null;
        }
      ), this.#w(
        /** @type {Batch} */
        yt
      ));
    }));
  }
  #h() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#g = 0, this.#o = Hn(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var e = this.#s = document.createDocumentFragment();
        Al(this.#o, e);
        const r = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#r = Hn(() => r(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          yt
        );
    } catch (r) {
      this.error(r);
    }
  }
  /**
   * @param {Batch} batch
   */
  #w(e) {
    this.is_pending = !1, e.transfer_effects(this.#f, this.#p);
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(e) {
    bc(e, this.#f, this.#p);
  }
  /**
   * Returns `false` if the effect exists inside a boundary whose pending snippet is shown
   * @returns {boolean}
   */
  is_rendered() {
    return !this.is_pending && (!this.parent || this.parent.is_rendered());
  }
  has_pending_snippet() {
    return !!this.#t.pending;
  }
  /**
   * @template T
   * @param {() => T} fn
   */
  #v(e) {
    var r = xt, a = At, s = bn;
    fr(this.#a), Gn(this.#a), Oa(this.#a.ctx);
    try {
      return Ur.ensure(), e();
    } catch (o) {
      return pc(o), null;
    } finally {
      fr(r), Gn(a), Oa(s);
    }
  }
  /**
   * Updates the pending count associated with the currently visible pending snippet,
   * if any, such that we can replace the snippet with content once work is done
   * @param {1 | -1} d
   * @param {Batch} batch
   */
  #k(e, r) {
    if (!this.has_pending_snippet()) {
      this.parent && this.parent.#k(e, r);
      return;
    }
    this.#c += e, this.#c === 0 && (this.#w(r), this.#r && ia(this.#r, () => {
      this.#r = null;
    }), this.#s && (this.#e.before(this.#s), this.#s = null));
  }
  /**
   * Update the source that powers `$effect.pending()` inside this boundary,
   * and controls when the current `pending` snippet (if any) is removed.
   * Do not call from inside the class
   * @param {1 | -1} d
   * @param {Batch} batch
   */
  update_pending_count(e, r) {
    this.#k(e, r), this.#g += e, !(!this.#d || this.#u) && (this.#u = !0, Qn(() => {
      this.#u = !1, this.#d && La(this.#d, this.#g);
    }));
  }
  get_effect_pending() {
    return this.#b(), n(
      /** @type {Source<number>} */
      this.#d
    );
  }
  /** @param {unknown} error */
  error(e) {
    if (!this.#t.onerror && !this.#t.failed)
      throw e;
    yt?.is_fork ? (this.#o && yt.skip_effect(this.#o), this.#r && yt.skip_effect(this.#r), this.#i && yt.skip_effect(this.#i), yt.oncommit(() => {
      this.#S(e);
    })) : this.#S(e);
  }
  /**
   * @param {unknown} error
   */
  #S(e) {
    this.#o && (Pn(this.#o), this.#o = null), this.#r && (Pn(this.#r), this.#r = null), this.#i && (Pn(this.#i), this.#i = null);
    let r = this.#t.failed;
    const a = (s) => {
      const { reset: o, invoke_onerror: l } = this.#_(s);
      l(), r && (this.#i = this.#v(() => {
        try {
          return Hn(() => {
            var i = (
              /** @type {Effect} */
              xt
            );
            i.b = this, i.f |= Zo, r(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (i) {
          return qr(
            i,
            /** @type {Effect} */
            this.#a.parent
          ), null;
        }
      }));
    };
    Qn(() => {
      var s;
      try {
        s = this.transform_error(e);
      } catch (o) {
        qr(o, this.#a && this.#a.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        a,
        /** @param {unknown} e */
        (o) => qr(o, this.#a && this.#a.parent)
      ) : a(s);
    });
  }
}
function Ed(t, e, r, a) {
  const s = vs;
  var o = t.filter((g) => !g.settled), l = e.map(s);
  if (r.length === 0 && o.length === 0) {
    a(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    xt
  ), c = Td(), d = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((g) => g.promise)) : null;
  function u(g) {
    if ((i.f & Nn) === 0) {
      c();
      try {
        a([...l, ...g]);
      } catch (y) {
        qr(y, i);
      }
      eo();
    }
  }
  var h = wc();
  if (r.length === 0) {
    d.then(() => u([])).finally(h);
    return;
  }
  function v() {
    Promise.all(r.map((g) => /* @__PURE__ */ Ad(g))).then(u).catch((g) => qr(g, i)).finally(h);
  }
  d ? d.then(() => {
    c(), v(), eo();
  }) : v();
}
function Td() {
  var t = (
    /** @type {Effect} */
    xt
  ), e = At, r = bn, a = (
    /** @type {Batch} */
    yt
  );
  return function(o = !0) {
    fr(t), Gn(e), Oa(r), o && (t.f & Nn) === 0 && (a?.activate(), a?.apply());
  };
}
function eo(t = !0) {
  fr(null), Gn(null), Oa(null), t && yt?.deactivate();
}
function wc() {
  var t = (
    /** @type {Effect} */
    xt
  ), e = t.b, r = (
    /** @type {Batch} */
    yt
  ), a = !!e?.is_rendered();
  return e?.update_pending_count(1, r), r.increment(a, t), () => {
    e?.update_pending_count(-1, r), r.decrement(a, t);
  };
}
// @__NO_SIDE_EFFECTS__
function vs(t) {
  var e = vn | on;
  return xt !== null && (xt.f |= ja), {
    ctx: bn,
    deps: null,
    effects: null,
    equals: fc,
    f: e,
    fn: t,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      an
    ),
    wv: 0,
    parent: xt,
    ac: null
  };
}
const os = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Ad(t, e, r) {
  let a = (
    /** @type {Effect | null} */
    xt
  );
  a === null && Hu();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = da(
    /** @type {V} */
    an
  ), l = !At, i = /* @__PURE__ */ new Set();
  return Yd(() => {
    var c = (
      /** @type {Effect} */
      xt
    ), d = oc();
    s = d.promise;
    try {
      Promise.resolve(t()).then(d.resolve, (g) => {
        g !== _s && d.reject(g);
      }).finally(eo);
    } catch (g) {
      d.reject(g), eo();
    }
    var u = (
      /** @type {Batch} */
      yt
    );
    if (l) {
      if ((c.f & fa) !== 0)
        var h = wc();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        a.b?.is_rendered()
      )
        u.async_deriveds.get(c)?.reject(os);
      else
        for (const g of i.values())
          g.reject(os);
      i.add(d), u.async_deriveds.set(c, d);
    }
    const v = (g, y = void 0) => {
      h?.(), i.delete(d), y !== os && (u.activate(), y ? (o.f |= Yr, La(o, y)) : ((o.f & Yr) !== 0 && (o.f ^= Yr), La(o, g)), u.deactivate());
    };
    d.promise.then(v, (g) => v(null, g || "unknown"));
  }), xs(() => {
    for (const c of i)
      c.reject(os);
  }), new Promise((c) => {
    function d(u) {
      function h() {
        u === s ? c(o) : d(s);
      }
      u.then(h, h);
    }
    d(s);
  });
}
// @__NO_SIDE_EFFECTS__
function Y(t) {
  const e = /* @__PURE__ */ vs(t);
  return Fc(e), e;
}
// @__NO_SIDE_EFFECTS__
function ws(t) {
  const e = /* @__PURE__ */ vs(t);
  return e.equals = hc, e;
}
function Rd(t) {
  var e = t.effects;
  if (e !== null) {
    t.effects = null;
    for (var r = 0; r < e.length; r += 1)
      Pn(
        /** @type {Effect} */
        e[r]
      );
  }
}
function kl(t) {
  var e, r = xt, a = t.parent;
  if (!Or && a !== null && t.v !== an && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (Nn | En)) !== 0)
    return fd(), t.v;
  fr(a);
  try {
    t.f &= ~ua, Rd(t), e = Hc(t);
  } finally {
    fr(r);
  }
  return e;
}
function yc(t) {
  var e = kl(t);
  if (!t.equals(e) && (t.wv = Bc(), (!yt?.is_fork || t.deps === null) && (yt !== null ? (yt.capture(t, e, !0), tl?.capture(t, e, !0)) : t.v = e, t.deps === null))) {
    Zt(t, sn);
    return;
  }
  Or || ($n !== null ? (El() || yt?.is_fork) && $n.set(t, e) : yl(t));
}
function Pd(t) {
  if (t.effects !== null)
    for (const e of t.effects)
      (e.teardown || e.ac) && (e.teardown?.(), e.ac !== null && hr(() => {
        e.ac.abort(_s), e.ac = null;
      }), e.fn !== null && (e.teardown = Pt), gs(e, 0), Tl(e));
}
function xc(t) {
  if (t.effects !== null)
    for (const e of t.effects)
      e.teardown && e.fn !== null && Na(e);
}
let Po = null, _a = null, yt = null, tl = null, $n = null, nl = null, ds = !1, zo = !1, Sa = null, Ks = null;
var Xl = 0;
let zd = 1;
class Ur {
  id = zd++;
  /** True as soon as `#process` was called */
  #e = !1;
  linked = !0;
  /** @type {Batch | null} */
  #n = null;
  /** @type {Batch | null} */
  #t = null;
  /** @type {Map<Effect, ReturnType<typeof deferred<any>>>} */
  async_deriveds = /* @__PURE__ */ new Map();
  /**
   * The current values of any signals that are updated in this batch.
   * Tuple format: [value, is_derived] (note: is_derived is false for deriveds, too, if they were overridden via assignment)
   * They keys of this map are identical to `this.#previous`
   * @type {Map<Value, [any, boolean]>}
   */
  current = /* @__PURE__ */ new Map();
  /**
   * The values of any signals (sources and deriveds) that are updated in this batch _before_ those updates took place.
   * They keys of this map are identical to `this.#current`
   * @type {Map<Value, any>}
   */
  previous = /* @__PURE__ */ new Map();
  /**
   * When the batch is committed (and the DOM is updated), we need to remove old branches
   * and append new ones by calling the functions added inside (if/each/key/etc) blocks
   * @type {Set<(batch: Batch) => void>}
   */
  #l = /* @__PURE__ */ new Set();
  /**
   * If a fork is discarded, we need to destroy any effects that are no longer needed
   * @type {Set<(batch: Batch) => void>}
   */
  #a = /* @__PURE__ */ new Set();
  /**
   * The number of async effects that are currently in flight
   */
  #o = 0;
  /**
   * Async effects that are currently in flight, _not_ inside a pending boundary
   * @type {Map<Effect, number>}
   */
  #r = /* @__PURE__ */ new Map();
  /**
   * A deferred that resolves when the batch is committed, used with `settled()`
   * TODO replace with Promise.withResolvers once supported widely enough
   * @type {{ promise: Promise<void>, resolve: (value?: any) => void, reject: (reason: unknown) => void } | null}
   */
  #i = null;
  /**
   * The root effects that need to be flushed
   * @type {Effect[]}
   */
  #s = [];
  /**
   * Effects created while this batch was active.
   * @type {Effect[]}
   */
  #g = [];
  /**
   * Deferred effects (which run after async work has completed) that are DIRTY
   * @type {Set<Effect>}
   */
  #c = /* @__PURE__ */ new Set();
  /**
   * Deferred effects that are MAYBE_DIRTY
   * @type {Set<Effect>}
   */
  #u = /* @__PURE__ */ new Set();
  /**
   * A map of branches that still exist, but will be destroyed when this batch
   * is committed — we skip over these during `process`.
   * The value contains child effects that were dirty/maybe_dirty before being reset,
   * so they can be rescheduled if the branch survives.
   * @type {Map<Effect, { d: Effect[], m: Effect[] }>}
   */
  #f = /* @__PURE__ */ new Map();
  /**
   * Inverse of #skipped_branches which we need to tell prior batches to unskip them when committing
   * @type {Set<Effect>}
   */
  #p = /* @__PURE__ */ new Set();
  is_fork = !1;
  #d = !1;
  constructor() {
    _a === null ? Po = _a = this : (_a.#t = this, this.#n = _a), _a = this;
  }
  #b() {
    if (this.is_fork) return !0;
    for (const a of this.#r.keys()) {
      for (var e = a, r = !1; e.parent !== null; ) {
        if (this.#f.has(e)) {
          r = !0;
          break;
        }
        e = e.parent;
      }
      if (!r)
        return !0;
    }
    return !1;
  }
  /**
   * Add an effect to the #skipped_branches map and reset its children
   * @param {Effect} effect
   */
  skip_effect(e) {
    this.#f.has(e) || this.#f.set(e, { d: [], m: [] }), this.#p.delete(e);
  }
  /**
   * Remove an effect from the #skipped_branches map and reschedule
   * any tracked dirty/maybe_dirty child effects
   * @param {Effect} effect
   * @param {(e: Effect) => void} callback
   */
  unskip_effect(e, r = (a) => this.schedule(a)) {
    var a = this.#f.get(e);
    if (a) {
      this.#f.delete(e);
      for (var s of a.d)
        Zt(s, on), r(s);
      for (s of a.m)
        Zt(s, tr), r(s);
    }
    this.#p.add(e);
  }
  #m() {
    this.#e = !0, Xl++ > 1e3 && (this.#v(), Od());
    for (const c of this.#c)
      this.#u.delete(c), Zt(c, on), this.schedule(c);
    for (const c of this.#u)
      Zt(c, tr), this.schedule(c);
    const e = this.#s;
    this.#s = [], this.apply();
    var r = Sa = [], a = [], s = Ks = [];
    for (const c of e)
      try {
        this.#y(c, r, a);
      } catch (d) {
        throw Mc(c), this.#b() || this.discard(), d;
      }
    if (yt = null, s.length > 0) {
      var o = Ur.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (Sa = null, Ks = null, this.#b()) {
      this.#h(a), this.#h(r);
      for (const [c, d] of this.#f)
        Sc(c, d);
      s.length > 0 && /** @type {unknown} */
      yt.#m();
      return;
    }
    const l = this.#_();
    if (l) {
      this.#h(a), this.#h(r), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const c of this.#l) c(this);
    this.#l.clear(), tl = this, Zl(a), Zl(r), tl = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      yt
    );
    if (this.#o === 0 && (this.#s.length === 0 || i !== null) && this.#v(), this.#s.length > 0)
      if (i !== null) {
        const c = i;
        c.#s.push(...this.#s.filter((d) => !c.#s.includes(d)));
      } else
        i = this;
    i !== null && i.#m();
  }
  /**
   * Traverse the effect tree, executing effects or stashing
   * them for later execution as appropriate
   * @param {Effect} root
   * @param {Effect[]} effects
   * @param {Effect[]} render_effects
   */
  #y(e, r, a) {
    e.f ^= sn;
    for (var s = e.first; s !== null; ) {
      var o = s.f, l = (o & (Wn | zr)) !== 0, i = l && (o & sn) !== 0, c = i || (o & En) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= sn : (o & Ca) !== 0 ? r.push(s) : ks(s) && ((o & Un) !== 0 && this.#u.add(s), Na(s));
        var d = s.first;
        if (d !== null) {
          s = d;
          continue;
        }
      }
      for (; s !== null; ) {
        var u = s.next;
        if (u !== null) {
          s = u;
          break;
        }
        s = s.parent;
      }
    }
  }
  #_() {
    for (var e = this.#n; e !== null; ) {
      if (!e.is_fork) {
        for (const [r, [, a]] of this.current)
          if (e.current.has(r) && !a)
            return e;
      }
      e = e.#n;
    }
    return null;
  }
  /**
   * @param {Batch} batch
   */
  #x(e) {
    for (const [a, s] of e.current)
      !this.previous.has(a) && e.previous.has(a) && this.previous.set(a, e.previous.get(a)), this.current.set(a, s);
    for (const [a, s] of e.async_deriveds) {
      const o = this.async_deriveds.get(a);
      o && s.promise.then(o.resolve).catch(o.reject);
    }
    e.async_deriveds.clear(), this.transfer_effects(e.#c, e.#u);
    const r = (a) => {
      var s = a.reactions;
      if (s !== null && !((a.f & vn) !== 0 && (a.f & (on | tr)) === 0))
        for (const i of s) {
          var o = i.f;
          if ((o & vn) !== 0)
            r(
              /** @type {Derived} */
              i
            );
          else {
            var l = (
              /** @type {Effect} */
              i
            );
            o & (Aa | Un) && !this.async_deriveds.has(l) && (this.#u.delete(l), Zt(l, on), this.schedule(l));
          }
        }
    };
    for (const a of this.current.keys())
      r(a);
    this.oncommit(() => e.discard()), e.#v(), yt = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #h(e) {
    for (var r = 0; r < e.length; r += 1)
      bc(e[r], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(e, r, a = !1) {
    e.v !== an && !this.previous.has(e) && this.previous.set(e, e.v), (e.f & Yr) === 0 && (this.current.set(e, [r, a]), $n?.set(e, r)), this.is_fork || (e.v = r);
  }
  activate() {
    yt = this;
  }
  deactivate() {
    yt = null, $n = null;
  }
  flush() {
    try {
      zo = !0, yt = this, this.#m();
    } finally {
      Xl = 0, nl = null, Sa = null, Ks = null, zo = !1, yt = null, $n = null, la.clear();
    }
  }
  discard() {
    for (const e of this.#a) e(this);
    this.#a.clear();
    for (const e of this.async_deriveds.values())
      e.reject(os);
    this.#v(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(e) {
    this.#g.push(e);
  }
  #w() {
    for (let h = Po; h !== null; h = h.#t) {
      var e = h.id < this.id, r = [];
      for (const [v, [g, y]] of this.current) {
        if (h.current.has(v)) {
          var a = (
            /** @type {[any, boolean]} */
            h.current.get(v)[0]
          );
          if (e && g !== a)
            h.current.set(v, [g, y]);
          else
            continue;
        }
        r.push(v);
      }
      if (e)
        for (const [v, g] of this.async_deriveds) {
          const y = h.async_deriveds.get(v);
          y && g.promise.then(y.resolve).catch(y.reject);
        }
      var s = [...h.current.keys()].filter(
        (v) => !/** @type {[any, boolean]} */
        h.current.get(v)[1]
      );
      if (!(!h.#e || s.length === 0)) {
        var o = s.filter((v) => !this.current.has(v));
        if (o.length === 0)
          e && h.discard();
        else if (r.length > 0) {
          if (e)
            for (const v of this.#p)
              h.unskip_effect(v, (g) => {
                (g.f & (Un | Aa)) !== 0 ? h.schedule(g) : h.#h([g]);
              });
          h.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of r)
            kc(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var d = [...h.current].filter(([v, g]) => {
            const y = this.current.get(v);
            return y ? y[0] !== g[0] || y[1] !== g[1] : !0;
          }).map(([v]) => v);
          if (d.length > 0)
            for (const v of this.#g)
              (v.f & (Nn | En | Qs)) === 0 && Sl(v, d, i) && ((v.f & (Aa | Un)) !== 0 ? (Zt(v, on), h.schedule(v)) : h.#c.add(v));
          if (h.#s.length > 0 && !h.#d) {
            h.apply();
            for (var u of h.#s)
              h.#y(u, [], []);
            h.#s = [];
          }
          h.deactivate();
        }
      }
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  increment(e, r) {
    if (this.#o += 1, e) {
      let a = this.#r.get(r) ?? 0;
      this.#r.set(r, a + 1);
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  decrement(e, r) {
    if (this.#o -= 1, e) {
      let a = this.#r.get(r) ?? 0;
      a === 1 ? this.#r.delete(r) : this.#r.set(r, a - 1);
    }
    this.#d || (this.#d = !0, Qn(() => {
      this.#d = !1, this.linked && this.flush();
    }));
  }
  /**
   * @param {Set<Effect>} dirty_effects
   * @param {Set<Effect>} maybe_dirty_effects
   */
  transfer_effects(e, r) {
    for (const a of e)
      this.#c.add(a);
    for (const a of r)
      this.#u.add(a);
    e.clear(), r.clear();
  }
  /** @param {(batch: Batch) => void} fn */
  oncommit(e) {
    this.#l.add(e);
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(e) {
    this.#a.add(e);
  }
  settled() {
    return (this.#i ??= oc()).promise;
  }
  static ensure() {
    if (yt === null) {
      const e = yt = new Ur();
      !zo && !ds && Qn(() => {
        e.#e || e.flush();
      });
    }
    return yt;
  }
  apply() {
    {
      $n = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(e) {
    if (nl = e, e.b?.is_pending && (e.f & (Ca | bo | lc)) !== 0 && (e.f & fa) === 0) {
      e.b.defer_effect(e);
      return;
    }
    for (var r = e; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (Sa !== null && r === xt && (At === null || (At.f & vn) === 0))
        return;
      if ((a & (zr | Wn)) !== 0) {
        if ((a & sn) === 0)
          return;
        r.f ^= sn;
      }
    }
    this.#s.push(r);
  }
  #v() {
    if (this.linked) {
      var e = this.#n, r = this.#t;
      e === null ? Po = r : e.#t = r, r === null ? _a = e : r.#n = e, this.linked = !1;
    }
  }
}
function Cd(t) {
  var e = ds;
  ds = !0;
  try {
    for (var r; ; ) {
      if (md(), yt === null)
        return (
          /** @type {T} */
          r
        );
      yt.flush();
    }
  } finally {
    ds = e;
  }
}
function Od() {
  try {
    Gu();
  } catch (t) {
    qr(t, nl);
  }
}
let xr = null;
function Zl(t) {
  var e = t.length;
  if (e !== 0) {
    for (var r = 0; r < e; ) {
      var a = t[r++];
      if ((a.f & (Nn | En)) === 0 && ks(a) && (xr = /* @__PURE__ */ new Set(), Na(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && Nc(a), xr?.size > 0)) {
        la.clear();
        for (const s of xr) {
          if ((s.f & (Nn | En)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            xr.has(l) && (xr.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (Nn | En)) === 0 && Na(c);
          }
        }
        xr.clear();
      }
    }
    xr = null;
  }
}
function kc(t, e, r, a) {
  if (!r.has(t) && (r.add(t), t.reactions !== null))
    for (const s of t.reactions) {
      const o = s.f;
      (o & vn) !== 0 ? kc(
        /** @type {Derived} */
        s,
        e,
        r,
        a
      ) : (o & (Aa | Un)) !== 0 && (o & on) === 0 && Sl(s, e, a) && (Zt(s, on), Ml(
        /** @type {Effect} */
        s
      ));
    }
}
function Sl(t, e, r) {
  const a = r.get(t);
  if (a !== void 0) return a;
  if (t.deps !== null)
    for (const s of t.deps) {
      if (Js.call(e, s))
        return !0;
      if ((s.f & vn) !== 0 && Sl(
        /** @type {Derived} */
        s,
        e,
        r
      ))
        return r.set(
          /** @type {Derived} */
          s,
          !0
        ), !0;
    }
  return r.set(t, !1), !1;
}
function Ml(t) {
  yt.schedule(t);
}
function Sc(t, e) {
  if (!((t.f & Wn) !== 0 && (t.f & sn) !== 0)) {
    (t.f & on) !== 0 ? e.d.push(t) : (t.f & tr) !== 0 && e.m.push(t), Zt(t, sn);
    for (var r = t.first; r !== null; )
      Sc(r, e), r = r.next;
  }
}
function Mc(t) {
  Zt(t, sn);
  for (var e = t.first; e !== null; )
    Mc(e), e = e.next;
}
let to = /* @__PURE__ */ new Set();
const la = /* @__PURE__ */ new Map();
let Ec = !1;
function da(t, e) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: t,
    reactions: null,
    equals: fc,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function re(t, e) {
  const r = da(t);
  return Fc(r), r;
}
// @__NO_SIDE_EFFECTS__
function Ld(t, e = !1, r = !0) {
  const a = da(t);
  return e || (a.equals = hc), a;
}
function x(t, e, r = !1) {
  At !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!er || (At.f & Qs) !== 0) && vc() && (At.f & (vn | Un | Aa | Qs)) !== 0 && (dr === null || !dr.has(t)) && Ju();
  let a = r ? Et(e) : e;
  return La(t, a, Ks);
}
function La(t, e, r = null) {
  if (!t.equals(e)) {
    la.set(t, Or ? e : t.v);
    var a = Ur.ensure();
    if (a.capture(t, e), (t.f & vn) !== 0) {
      const s = (
        /** @type {Derived} */
        t
      );
      (t.f & on) !== 0 && kl(s), $n === null && yl(s);
    }
    t.wv = Bc(), Ac(t, on, r), xt !== null && (xt.f & sn) !== 0 && (xt.f & (Wn | zr)) === 0 && (Bn === null ? Wd([t]) : Bn.push(t)), !a.is_fork && to.size > 0 && !Ec && Nd();
  }
  return e;
}
function Nd() {
  Ec = !1;
  for (const t of to) {
    (t.f & sn) !== 0 && Zt(t, tr);
    let e;
    try {
      e = ks(t);
    } catch {
      e = !0;
    }
    e && Na(t);
  }
  to.clear();
}
function Tc(t, e = 1) {
  var r = n(t), a = e === 1 ? r++ : r--;
  return x(t, r), a;
}
function fs(t) {
  x(t, t.v + 1);
}
function Ac(t, e, r) {
  var a = t.reactions;
  if (a !== null)
    for (var s = a.length, o = 0; o < s; o++) {
      var l = a[o], i = l.f, c = (i & on) === 0;
      if (c && Zt(l, e), (i & Qs) !== 0)
        to.add(
          /** @type {Effect} */
          l
        );
      else if ((i & vn) !== 0) {
        var d = (
          /** @type {Derived} */
          l
        );
        $n?.delete(d), (i & ua) === 0 && (i & Kn && (xt === null || (xt.f & $s) === 0) && (l.f |= ua), Ac(d, tr, r));
      } else if (c) {
        var u = (
          /** @type {Effect} */
          l
        );
        (i & Un) !== 0 && xr !== null && xr.add(u), r !== null ? r.push(u) : Ml(u);
      }
    }
}
function Et(t) {
  if (typeof t != "object" || t === null || oa in t)
    return t;
  const e = _l(t);
  if (e !== sc && e !== Lu)
    return t;
  var r = /* @__PURE__ */ new Map(), a = po(t), s = /* @__PURE__ */ re(0), o = ca, l = (i) => {
    if (ca === o)
      return i();
    var c = At, d = ca;
    Gn(null), $l(o);
    var u = i();
    return Gn(c), $l(d), u;
  };
  return a && r.set("length", /* @__PURE__ */ re(
    /** @type {any[]} */
    t.length
  )), new Proxy(
    /** @type {any} */
    t,
    {
      defineProperty(i, c, d) {
        (!("value" in d) || d.configurable === !1 || d.enumerable === !1 || d.writable === !1) && Xu();
        var u = r.get(c);
        return u === void 0 ? l(() => {
          var h = /* @__PURE__ */ re(d.value);
          return r.set(c, h), h;
        }) : x(u, d.value, !0), !0;
      },
      deleteProperty(i, c) {
        var d = r.get(c);
        if (d === void 0) {
          if (c in i) {
            const u = l(() => /* @__PURE__ */ re(an));
            r.set(c, u), fs(s);
          }
        } else
          x(d, an), fs(s);
        return !0;
      },
      get(i, c, d) {
        if (c === oa)
          return t;
        var u = r.get(c), h = c in i;
        if (u === void 0 && (!h || Ta(i, c)?.writable) && (u = l(() => {
          var g = Et(h ? i[c] : an), y = /* @__PURE__ */ re(g);
          return y;
        }), r.set(c, u)), u !== void 0) {
          var v = n(u);
          return v === an ? void 0 : v;
        }
        return Reflect.get(i, c, d);
      },
      getOwnPropertyDescriptor(i, c) {
        var d = Reflect.getOwnPropertyDescriptor(i, c);
        if (d && "value" in d) {
          var u = r.get(c);
          u && (d.value = n(u));
        } else if (d === void 0) {
          var h = r.get(c), v = h?.v;
          if (h !== void 0 && v !== an)
            return {
              enumerable: !0,
              configurable: !0,
              value: v,
              writable: !0
            };
        }
        return d;
      },
      has(i, c) {
        if (c === oa)
          return !0;
        var d = r.get(c), u = d !== void 0 && d.v !== an || Reflect.has(i, c);
        if (d !== void 0 || xt !== null && (!u || Ta(i, c)?.writable)) {
          d === void 0 && (d = l(() => {
            var v = u ? Et(i[c]) : an, g = /* @__PURE__ */ re(v);
            return g;
          }), r.set(c, d));
          var h = n(d);
          if (h === an)
            return !1;
        }
        return u;
      },
      set(i, c, d, u) {
        var h = r.get(c), v = c in i;
        if (a && c === "length")
          for (var g = d; g < /** @type {Source<number>} */
          h.v; g += 1) {
            var y = r.get(g + "");
            y !== void 0 ? x(y, an) : g in i && (y = l(() => /* @__PURE__ */ re(an)), r.set(g + "", y));
          }
        if (h === void 0)
          (!v || Ta(i, c)?.writable) && (h = l(() => /* @__PURE__ */ re(void 0)), x(h, Et(d)), r.set(c, h));
        else {
          v = h.v !== an;
          var m = l(() => Et(d));
          x(h, m);
        }
        var b = Reflect.getOwnPropertyDescriptor(i, c);
        if (b?.set && b.set.call(u, d), !v) {
          if (a && typeof c == "string") {
            var S = (
              /** @type {Source<number>} */
              r.get("length")
            ), M = Number(c);
            Number.isInteger(M) && M >= S.v && x(S, M + 1);
          }
          fs(s);
        }
        return !0;
      },
      ownKeys(i) {
        n(s);
        var c = Reflect.ownKeys(i).filter((h) => {
          var v = r.get(h);
          return v === void 0 || v.v !== an;
        });
        for (var [d, u] of r)
          u.v !== an && !(d in i) && c.push(d);
        return c;
      },
      setPrototypeOf() {
        Zu();
      }
    }
  );
}
function Jl(t) {
  try {
    if (t !== null && typeof t == "object" && oa in t)
      return t[oa];
  } catch {
  }
  return t;
}
function Id(t, e) {
  return Object.is(Jl(t), Jl(e));
}
var Qt, Rc, Pc, zc;
function Dd() {
  if (Qt === void 0) {
    Qt = window, Rc = /Firefox/.test(navigator.userAgent);
    var t = Element.prototype, e = Node.prototype, r = Text.prototype;
    Pc = Ta(e, "firstChild").get, zc = Ta(e, "nextSibling").get, Wl(t) && (t[Qo] = void 0, t[ic] = null, t[$o] = void 0, t.__e = void 0), Wl(r) && (r[el] = void 0);
  }
}
function Ar(t = "") {
  return document.createTextNode(t);
}
// @__NO_SIDE_EFFECTS__
function kr(t) {
  return (
    /** @type {TemplateNode | null} */
    Pc.call(t)
  );
}
// @__NO_SIDE_EFFECTS__
function ys(t) {
  return (
    /** @type {TemplateNode | null} */
    zc.call(t)
  );
}
function f(t, e) {
  return /* @__PURE__ */ kr(t);
}
function Ve(t, e = !1) {
  {
    var r = /* @__PURE__ */ kr(t);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ ys(r) : r;
  }
}
function p(t, e = 1, r = !1) {
  let a = t;
  for (; e--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ ys(a);
  return a;
}
function Fd(t) {
  t.textContent = "";
}
function Cc() {
  return !1;
}
function jd(t, e, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(t, { is: r }) : document.createElement(t)
  );
}
function Bd(t) {
  xt === null && (At === null && Wu(), Ku()), Or && Uu();
}
function qd(t, e) {
  var r = e.last;
  r === null ? e.last = e.first = t : (r.next = t, t.prev = r, e.last = t);
}
function Lr(t, e) {
  var r = xt;
  r !== null && (r.f & En) !== 0 && (t |= En);
  var a = {
    ctx: bn,
    deps: null,
    nodes: null,
    f: t | on | Kn,
    first: null,
    fn: e,
    last: null,
    next: null,
    parent: r,
    b: r && r.b,
    prev: null,
    teardown: null,
    wv: 0,
    ac: null
  };
  yt?.register_created_effect(a);
  var s = a;
  if ((t & Ca) !== 0)
    Sa !== null ? Sa.push(a) : Ur.ensure().schedule(a);
  else if (e !== null) {
    try {
      Na(a);
    } catch (l) {
      throw Pn(a), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & ja) === 0 && (s = s.first, (t & Un) !== 0 && (t & Cr) !== 0 && s !== null && (s.f |= Cr));
  }
  if (s !== null && (s.parent = r, r !== null && qd(s, r), At !== null && (At.f & vn) !== 0 && (t & zr) === 0)) {
    var o = (
      /** @type {Derived} */
      At
    );
    (o.effects ??= []).push(s);
  }
  return a;
}
function El() {
  return At !== null && !er;
}
function xs(t) {
  const e = Lr(bo, null);
  return Zt(e, sn), e.teardown = t, e;
}
function Rt(t) {
  Bd();
  var e = (
    /** @type {Effect} */
    xt.f
  ), r = !At && (e & Wn) !== 0 && bn !== null && !bn.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      bn
    );
    (a.e ??= []).push(t);
  } else
    return Oc(t);
}
function Oc(t) {
  return Lr(Ca | Fu, t);
}
function Hd(t) {
  Ur.ensure();
  const e = Lr(zr | ja, t);
  return (r = {}) => new Promise((a) => {
    r.outro ? ia(e, () => {
      Pn(e), a(void 0);
    }) : (Pn(e), a(void 0));
  });
}
function Ba(t) {
  return Lr(Ca, t);
}
function Yd(t) {
  return Lr(Aa | ja, t);
}
function _o(t, e = 0) {
  return Lr(bo | e, t);
}
function H(t, e = [], r = [], a = []) {
  Ed(a, e, r, (s) => {
    Lr(bo, () => {
      t(...s.map(n));
    });
  });
}
function qa(t, e = 0) {
  var r = Lr(Un | e, t);
  return r;
}
function Hn(t) {
  return Lr(Wn | ja, t);
}
function Lc(t) {
  var e = t.teardown;
  if (e !== null) {
    const r = Or, a = At;
    Ql(!0), Gn(null);
    try {
      e.call(null);
    } finally {
      Ql(r), Gn(a);
    }
  }
}
function Tl(t, e = !1) {
  var r = t.first;
  for (t.first = t.last = null; r !== null; ) {
    const s = r.ac;
    s !== null && hr(() => {
      s.abort(_s);
    });
    var a = r.next;
    (r.f & zr) !== 0 ? r.parent = null : Pn(r, e), r = a;
  }
}
function Ud(t) {
  for (var e = t.first; e !== null; ) {
    var r = e.next;
    (e.f & Wn) === 0 && Pn(e), e = r;
  }
}
function Pn(t, e = !0) {
  var r = !1;
  (e || (t.f & Du) !== 0) && t.nodes !== null && t.nodes.end !== null && (Kd(
    t.nodes.start,
    /** @type {TemplateNode} */
    t.nodes.end
  ), r = !0), t.f |= Jo, Tl(t, e && !r), gs(t, 0);
  var a = t.nodes && t.nodes.t;
  if (a !== null)
    for (const o of a)
      o.stop();
  Lc(t), t.f ^= Jo, t.f |= Nn;
  var s = t.parent;
  s !== null && s.first !== null && Nc(t), t.next = t.prev = t.teardown = t.ctx = t.deps = t.fn = t.nodes = t.ac = t.b = null;
}
function Kd(t, e) {
  for (; t !== null; ) {
    var r = t === e ? null : /* @__PURE__ */ ys(t);
    t.remove(), t = r;
  }
}
function Nc(t) {
  var e = t.parent, r = t.prev, a = t.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), e !== null && (e.first === t && (e.first = a), e.last === t && (e.last = r));
}
function ia(t, e, r = !0) {
  var a = [];
  Ic(t, a, !0);
  var s = () => {
    r && Pn(t), e && e();
  }, o = a.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of a)
      i.out(l);
  } else
    s();
}
function Ic(t, e, r) {
  if ((t.f & En) === 0) {
    t.f ^= En;
    var a = t.nodes && t.nodes.t;
    if (a !== null)
      for (const i of a)
        (i.is_global || r) && e.push(i);
    for (var s = t.first; s !== null; ) {
      var o = s.next;
      if ((s.f & zr) === 0) {
        var l = (s.f & Cr) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Wn) !== 0 && (t.f & Un) !== 0;
        Ic(s, e, l ? r : !1);
      }
      s = o;
    }
  }
}
function no(t) {
  Dc(t, !0);
}
function Dc(t, e) {
  if ((t.f & En) !== 0) {
    t.f ^= En, (t.f & sn) === 0 && (Zt(t, on), Ur.ensure().schedule(t));
    for (var r = t.first; r !== null; ) {
      var a = r.next, s = (r.f & Cr) !== 0 || (r.f & Wn) !== 0;
      Dc(r, s ? e : !1), r = a;
    }
    var o = t.nodes && t.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || e) && l.in();
  }
}
function Al(t, e) {
  if (t.nodes)
    for (var r = t.nodes.start, a = t.nodes.end; r !== null; ) {
      var s = r === a ? null : /* @__PURE__ */ ys(r);
      e.append(r), r = s;
    }
}
let Ws = !1, Or = !1;
function Ql(t) {
  Or = t;
}
let At = null, er = !1;
function Gn(t) {
  At = t;
}
let xt = null;
function fr(t) {
  xt = t;
}
let dr = null;
function Fc(t) {
  At !== null && (dr ??= /* @__PURE__ */ new Set()).add(t);
}
let Rn = null, On = 0, Bn = null;
function Wd(t) {
  Bn = t;
}
let jc = 1, aa = 0, ca = aa;
function $l(t) {
  ca = t;
}
function Bc() {
  return ++jc;
}
function ks(t) {
  var e = t.f;
  if ((e & on) !== 0)
    return !0;
  if (e & vn && (t.f &= ~ua), (e & tr) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      t.deps
    ), a = r.length, s = 0; s < a; s++) {
      var o = r[s];
      if (ks(
        /** @type {Derived} */
        o
      ) && yc(
        /** @type {Derived} */
        o
      ), o.wv > t.wv)
        return !0;
    }
    (e & Kn) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    $n === null && Zt(t, sn);
  }
  return !1;
}
function qc(t, e, r = !0) {
  var a = t.reactions;
  if (a !== null && !(dr !== null && dr.has(t)))
    for (var s = 0; s < a.length; s++) {
      var o = a[s];
      (o.f & vn) !== 0 ? qc(
        /** @type {Derived} */
        o,
        e,
        !1
      ) : e === o && (r ? Zt(o, on) : (o.f & sn) !== 0 && Zt(o, tr), Ml(
        /** @type {Effect} */
        o
      ));
    }
}
function Hc(t) {
  var e = Rn, r = On, a = Bn, s = At, o = dr, l = bn, i = er, c = ca, d = t.f;
  Rn = /** @type {null | Value[]} */
  null, On = 0, Bn = null, At = (d & (Wn | zr)) === 0 ? t : null, dr = null, Oa(t.ctx), er = !1, ca = ++aa, t.ac !== null && (hr(() => {
    t.ac.abort(_s);
  }), t.ac = null);
  try {
    t.f |= $s;
    var u = (
      /** @type {Function} */
      t.fn
    ), h = u();
    t.f |= fa;
    var v = t.deps, g = yt?.is_fork;
    if (Rn !== null) {
      var y;
      if (g || gs(t, On), v !== null && On > 0)
        for (v.length = On + Rn.length, y = 0; y < Rn.length; y++)
          v[On + y] = Rn[y];
      else
        t.deps = v = Rn;
      if (El() && (t.f & Kn) !== 0)
        for (y = On; y < v.length; y++)
          (v[y].reactions ??= []).push(t);
    } else !g && v !== null && On < v.length && (gs(t, On), v.length = On);
    if (vc() && Bn !== null && !er && v !== null && (t.f & (vn | tr | on)) === 0)
      for (y = 0; y < /** @type {Source[]} */
      Bn.length; y++)
        qc(
          Bn[y],
          /** @type {Effect} */
          t
        );
    if (s !== null && s !== t) {
      if (aa++, s.deps !== null)
        for (let m = 0; m < r; m += 1)
          s.deps[m].rv = aa;
      if (e !== null)
        for (const m of e)
          m.rv = aa;
      Bn !== null && (a === null ? a = Bn : a.push(.../** @type {Source[]} */
      Bn));
    }
    return (t.f & Yr) !== 0 && (t.f ^= Yr), h;
  } catch (m) {
    return pc(m);
  } finally {
    t.f ^= $s, Rn = e, On = r, Bn = a, At = s, dr = o, Oa(l), er = i, ca = c;
  }
}
function Gd(t, e) {
  let r = e.reactions;
  if (r !== null) {
    var a = zu.call(r, t);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = e.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (e.f & vn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (Rn === null || !Js.call(Rn, e))) {
    var o = (
      /** @type {Derived} */
      e
    );
    (o.f & Kn) !== 0 && (o.f ^= Kn, o.f &= ~ua), o.v !== an && yl(o), o.ac !== null && hr(() => {
      o.ac.abort(_s), o.ac = null, Zt(o, on);
    }), Pd(o), gs(o, 0);
  }
}
function gs(t, e) {
  var r = t.deps;
  if (r !== null)
    for (var a = e; a < r.length; a++)
      Gd(t, r[a]);
}
function Na(t) {
  var e = t.f;
  if ((e & Nn) === 0) {
    Zt(t, sn);
    var r = xt, a = Ws;
    xt = t, Ws = (e & (Wn | zr)) === 0;
    try {
      (e & (Un | lc)) !== 0 ? Ud(t) : Tl(t), Lc(t);
      var s = Hc(t);
      t.teardown = typeof s == "function" ? s : null, t.wv = jc;
      var o;
    } finally {
      Ws = a, xt = r;
    }
  }
}
async function Kr() {
  await Promise.resolve(), Cd();
}
function n(t) {
  var e = t.f, r = (e & vn) !== 0;
  if (At !== null && !er) {
    var a = xt !== null && (xt.f & Nn) !== 0;
    if (!a && (dr === null || !dr.has(t))) {
      var s = At.deps;
      if ((At.f & $s) !== 0)
        t.rv < aa && (t.rv = aa, Rn === null && s !== null && s[On] === t ? On++ : Rn === null ? Rn = [t] : Rn.push(t));
      else {
        At.deps ??= [], Js.call(At.deps, t) || At.deps.push(t);
        var o = t.reactions;
        o === null ? t.reactions = [At] : Js.call(o, At) || o.push(At);
      }
    }
  }
  if (Or && la.has(t))
    return la.get(t);
  if (r) {
    var l = (
      /** @type {Derived} */
      t
    );
    if (Or) {
      var i = l.v;
      return ((l.f & sn) === 0 && l.reactions !== null || Uc(l)) && (i = kl(l)), la.set(l, i), i;
    }
    var c = (l.f & Kn) === 0 && !er && At !== null && (Ws || (At.f & Kn) !== 0), d = (l.f & fa) === 0;
    ks(l) && (c && (l.f |= Kn), yc(l)), c && !d && (xc(l), Yc(l));
  }
  if ($n?.has(t))
    return $n.get(t);
  if ((t.f & Yr) !== 0)
    throw t.v;
  return t.v;
}
function Yc(t) {
  if (t.f |= Kn, t.deps !== null)
    for (const e of t.deps)
      (e.reactions ??= []).push(t), (e.f & vn) !== 0 && (e.f & Kn) === 0 && (xc(
        /** @type {Derived} */
        e
      ), Yc(
        /** @type {Derived} */
        e
      ));
}
function Uc(t) {
  if (t.v === an) return !0;
  if (t.deps === null) return !1;
  for (const e of t.deps)
    if (la.has(e) || (e.f & vn) !== 0 && Uc(
      /** @type {Derived} */
      e
    ))
      return !0;
  return !1;
}
function en(t) {
  var e = er;
  try {
    return er = !0, t();
  } finally {
    er = e;
  }
}
const Vd = ["touchstart", "touchmove"];
function Xd(t) {
  return Vd.includes(t);
}
const ls = Symbol("events"), Kc = /* @__PURE__ */ new Set(), rl = /* @__PURE__ */ new Set();
function Wc(t, e, r, a = {}) {
  function s(o) {
    if (a.capture || al.call(e, o), !o.cancelBubble)
      return hr(() => r?.call(this, o));
  }
  return t.startsWith("pointer") || t.startsWith("touch") || t === "wheel" ? Qn(() => {
    e.addEventListener(t, s, a);
  }) : e.addEventListener(t, s, a), s;
}
function Zd(t, e, r, a = {}) {
  var s = Wc(e, t, r, a);
  return () => {
    t.removeEventListener(e, s, a);
  };
}
function Tt(t, e, r, a, s) {
  var o = { capture: a, passive: s }, l = Wc(t, e, r, o);
  (e === document.body || // @ts-ignore
  e === window || // @ts-ignore
  e === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  e instanceof HTMLMediaElement) && xs(() => {
    e.removeEventListener(t, l, o);
  });
}
function Q(t, e, r) {
  (e[ls] ??= {})[t] = r;
}
function zt(t) {
  for (var e = 0; e < t.length; e++)
    Kc.add(t[e]);
  for (var r of rl)
    r(t);
}
let ei = null;
function al(t) {
  var e = this, r = (
    /** @type {Node} */
    e.ownerDocument
  ), a = t.type, s = t.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || t.target
  );
  ei = t;
  var l = 0, i = ei === t && t[ls];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (e === document || e === /** @type {any} */
    window)) {
      t[ls] = e;
      return;
    }
    var d = s.indexOf(e);
    if (d === -1)
      return;
    c <= d && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || t.target, o !== e) {
    Cu(t, "currentTarget", {
      configurable: !0,
      get() {
        return o || r;
      }
    });
    var u = At, h = xt;
    Gn(null), fr(null);
    try {
      for (var v, g = []; o !== null && o !== e; ) {
        try {
          var y = o[ls]?.[a];
          y != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          t.target === o) && y.call(o, t);
        } catch (m) {
          v ? g.push(m) : v = m;
        }
        if (t.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (v) {
        for (let m of g)
          queueMicrotask(() => {
            throw m;
          });
        throw v;
      }
    } finally {
      t[ls] = e, delete t.currentTarget, Gn(u), fr(h);
    }
  }
}
const Jd = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (t) => t
  })
);
function Qd(t) {
  return (
    /** @type {string} */
    Jd?.createHTML(t) ?? t
  );
}
function Gc(t) {
  var e = jd("template");
  return e.innerHTML = Qd(t.replaceAll("<!>", "<!---->")), e.content;
}
function Ia(t, e) {
  var r = (
    /** @type {Effect} */
    xt
  );
  r.nodes === null && (r.nodes = { start: t, end: e, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function A(t, e) {
  var r = (e & dc) !== 0, a = (e & ud) !== 0, s, o = !t.startsWith("<!>");
  return () => {
    s === void 0 && (s = Gc(o ? t : "<!>" + t), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ kr(s)));
    var l = (
      /** @type {TemplateNode} */
      a || Rc ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (r) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ kr(l)
      ), c = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      Ia(i, c);
    } else
      Ia(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function $d(t, e, r = "svg") {
  var a = !t.startsWith("<!>"), s = (e & dc) !== 0, o = `<${r}>${a ? t : "<!>" + t}</${r}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        Gc(o)
      ), c = (
        /** @type {Element} */
        /* @__PURE__ */ kr(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ kr(c); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ kr(c)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ kr(c);
    }
    var d = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var u = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ kr(d)
      ), h = (
        /** @type {TemplateNode} */
        d.lastChild
      );
      Ia(u, h);
    } else
      Ia(d, d);
    return d;
  };
}
// @__NO_SIDE_EFFECTS__
function zn(t, e) {
  return /* @__PURE__ */ $d(t, e, "svg");
}
function Jt(t = "") {
  {
    var e = Ar(t + "");
    return Ia(e, e), e;
  }
}
function Ln() {
  var t = document.createDocumentFragment(), e = document.createComment(""), r = Ar();
  return t.append(e, r), Ia(e, r), t;
}
function k(t, e) {
  t !== null && t.before(
    /** @type {Node} */
    e
  );
}
let sl = !0;
function q(t, e) {
  var r = e == null ? "" : typeof e == "object" ? `${e}` : e;
  r !== /** @type {any} */
  (t[el] ??= t.nodeValue) && (t[el] = r, t.nodeValue = `${r}`);
}
function ef(t, e) {
  return tf(t, e);
}
const Ds = /* @__PURE__ */ new Map();
function tf(t, { target: e, anchor: r, props: a = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  Dd();
  var c = void 0, d = Hd(() => {
    var u = r ?? e.appendChild(Ar());
    Sd(
      /** @type {TemplateNode} */
      u,
      {
        pending: () => {
        }
      },
      (g) => {
        kt({});
        var y = (
          /** @type {ComponentContext} */
          bn
        );
        o && (y.c = o), s && (a.$$events = s), sl = l, c = t(g, a) || {}, sl = !0, St();
      },
      i
    );
    var h = /* @__PURE__ */ new Set(), v = (g) => {
      for (var y = 0; y < g.length; y++) {
        var m = g[y];
        if (!h.has(m)) {
          h.add(m);
          var b = Xd(m);
          for (const R of [e, document]) {
            var S = Ds.get(R);
            S === void 0 && (S = /* @__PURE__ */ new Map(), Ds.set(R, S));
            var M = S.get(m);
            M === void 0 ? (R.addEventListener(m, al, { passive: b }), S.set(m, 1)) : S.set(m, M + 1);
          }
        }
      }
    };
    return v(mo(Kc)), rl.add(v), () => {
      for (var g of h)
        for (const b of [e, document]) {
          var y = (
            /** @type {Map<string, number>} */
            Ds.get(b)
          ), m = (
            /** @type {number} */
            y.get(g)
          );
          --m == 0 ? (b.removeEventListener(g, al), y.delete(g), y.size === 0 && Ds.delete(b)) : y.set(g, m);
        }
      rl.delete(v), u !== r && u.parentNode?.removeChild(u);
    };
  });
  return nf.set(c, d), c;
}
let nf = /* @__PURE__ */ new WeakMap();
class wo {
  /** @type {TemplateNode} */
  anchor;
  /** @type {Map<Batch, Key>} */
  #e = /* @__PURE__ */ new Map();
  /**
   * Map of keys to effects that are currently rendered in the DOM.
   * These effects are visible and actively part of the document tree.
   * Example:
   * ```
   * {#if condition}
   * 	foo
   * {:else}
   * 	bar
   * {/if}
   * ```
   * Can result in the entries `true->Effect` and `false->Effect`
   * @type {Map<Key, Effect>}
   */
  #n = /* @__PURE__ */ new Map();
  /**
   * Similar to #onscreen with respect to the keys, but contains branches that are not yet
   * in the DOM, because their insertion is deferred.
   * @type {Map<Key, Branch>}
   */
  #t = /* @__PURE__ */ new Map();
  /**
   * Keys of effects that are currently outroing
   * @type {Set<Key>}
   */
  #l = /* @__PURE__ */ new Set();
  /**
   * Whether to pause (i.e. outro) on change, or destroy immediately.
   * This is necessary for `<svelte:element>`
   */
  #a = !0;
  /**
   * @param {TemplateNode} anchor
   * @param {boolean} transition
   */
  constructor(e, r = !0) {
    this.anchor = e, this.#a = r;
  }
  /**
   * @param {Batch} batch
   */
  #o = (e) => {
    if (this.#e.has(e)) {
      var r = (
        /** @type {Key} */
        this.#e.get(e)
      ), a = this.#n.get(r);
      if (a)
        no(a), this.#l.delete(r);
      else {
        var s = this.#t.get(r);
        s && (no(s.effect), this.#n.set(r, s.effect), this.#t.delete(r), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), a = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === e)
          break;
        const i = this.#t.get(l);
        i && (Pn(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#n) {
        if (o === r || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var d = document.createDocumentFragment();
            Al(l, d), d.append(Ar()), this.#t.set(o, { effect: l, fragment: d });
          } else
            Pn(l);
          this.#l.delete(o), this.#n.delete(o);
        };
        this.#a || !a ? (this.#l.add(o), ia(l, i, !1)) : i();
      }
    }
  };
  /**
   * @param {Batch} batch
   */
  #r = (e) => {
    this.#e.delete(e);
    const r = Array.from(this.#e.values());
    for (const [a, s] of this.#t)
      r.includes(a) || (Pn(s.effect), this.#t.delete(a));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(e, r) {
    var a = (
      /** @type {Batch} */
      yt
    ), s = Cc();
    if (r && !this.#n.has(e) && !this.#t.has(e))
      if (s) {
        var o = document.createDocumentFragment(), l = Ar();
        o.append(l), this.#t.set(e, {
          effect: Hn(() => r(l)),
          fragment: o
        });
      } else
        this.#n.set(
          e,
          Hn(() => r(this.anchor))
        );
    if (this.#e.set(a, e), s) {
      for (const [i, c] of this.#n)
        i === e ? a.unskip_effect(c) : a.skip_effect(c);
      for (const [i, c] of this.#t)
        i === e ? a.unskip_effect(c.effect) : a.skip_effect(c.effect);
      a.oncommit(this.#o), a.ondiscard(this.#r);
    } else
      this.#o(a);
  }
}
function $(t, e, r = !1) {
  var a = new wo(t), s = r ? Cr : 0;
  function o(l, i) {
    a.ensure(l, i);
  }
  qa(() => {
    var l = !1;
    e((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const rf = Symbol("NaN");
function ro(t, e, r) {
  var a = new wo(t);
  qa(() => {
    var s = e();
    s !== s && (s = /** @type {any} */
    rf), a.ensure(s, r);
  });
}
function Jn(t, e) {
  return e;
}
function af(t, e, r) {
  for (var a = [], s = e.length, o, l = e.length, i = 0; i < s; i++) {
    let h = e[i];
    ia(
      h,
      () => {
        if (o) {
          if (o.pending.delete(h), o.done.add(h), o.pending.size === 0) {
            var v = (
              /** @type {Set<EachOutroGroup>} */
              t.outrogroups
            );
            ol(t, mo(o.done)), v.delete(o), v.size === 0 && (t.outrogroups = null);
          }
        } else
          l -= 1;
      },
      !1
    );
  }
  if (l === 0) {
    var c = a.length === 0 && r !== null;
    if (c) {
      var d = (
        /** @type {Element} */
        r
      ), u = (
        /** @type {Element} */
        d.parentNode
      );
      Fd(u), u.append(d), t.items.clear();
    }
    ol(t, e, !c);
  } else
    o = {
      pending: new Set(e),
      done: /* @__PURE__ */ new Set()
    }, (t.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function ol(t, e, r = !0) {
  var a;
  if (t.pending.size > 0) {
    a = /* @__PURE__ */ new Set();
    for (const l of t.pending.values())
      for (const i of l)
        a.add(
          /** @type {EachItem} */
          t.items.get(i).e
        );
  }
  for (var s = 0; s < e.length; s++) {
    var o = e[s];
    if (a?.has(o)) {
      o.f |= ur;
      const l = document.createDocumentFragment();
      Al(o, l);
    } else
      Pn(e[s], r);
  }
}
var ti;
function gt(t, e, r, a, s, o = null) {
  var l = t, i = /* @__PURE__ */ new Map(), c = (e & uc) !== 0;
  if (c) {
    var d = (
      /** @type {Element} */
      t
    );
    l = d.appendChild(Ar());
  }
  var u = null, h = /* @__PURE__ */ ws(() => {
    var R = r();
    return (
      /** @type {V[]} */
      po(R) ? R : R == null ? [] : mo(R)
    );
  }), v, g = /* @__PURE__ */ new Map(), y = !0;
  function m(R) {
    (M.effect.f & Nn) === 0 && (M.pending.delete(R), M.fallback = u, sf(M, v, l, e, a), u !== null && (v.length === 0 ? (u.f & ur) === 0 ? no(u) : (u.f ^= ur, is(u, null, l)) : ia(u, () => {
      u = null;
    })));
  }
  function b(R) {
    M.pending.delete(R);
  }
  var S = qa(() => {
    v = /** @type {V[]} */
    n(h);
    for (var R = v.length, z = /* @__PURE__ */ new Set(), C = (
      /** @type {Batch} */
      yt
    ), B = Cc(), U = 0; U < R; U += 1) {
      var O = v[U], L = a(O, U), E = y ? null : i.get(L);
      E ? (E.v && La(E.v, O), E.i && La(E.i, U), B && C.unskip_effect(E.e)) : (E = of(
        i,
        y ? l : ti ??= Ar(),
        O,
        L,
        U,
        s,
        e,
        r
      ), y || (E.e.f |= ur), i.set(L, E)), z.add(L);
    }
    if (R === 0 && o && !u && (y ? u = Hn(() => o(l)) : (u = Hn(() => o(ti ??= Ar())), u.f |= ur)), R > z.size && Yu(), !y)
      if (g.set(C, z), B) {
        for (const [N, I] of i)
          z.has(N) || C.skip_effect(I.e);
        C.oncommit(m), C.ondiscard(b);
      } else
        m(C);
    n(h);
  }), M = { effect: S, items: i, pending: g, outrogroups: null, fallback: u };
  y = !1;
}
function ns(t) {
  for (; t !== null && (t.f & Wn) === 0; )
    t = t.next;
  return t;
}
function sf(t, e, r, a, s) {
  var o = (a & td) !== 0, l = e.length, i = t.items, c = ns(t.effect.first), d, u = null, h, v = [], g = [], y, m, b, S;
  if (o)
    for (S = 0; S < l; S += 1)
      y = e[S], m = s(y, S), b = /** @type {EachItem} */
      i.get(m).e, (b.f & ur) === 0 && (b.nodes?.a?.measure(), (h ??= /* @__PURE__ */ new Set()).add(b));
  for (S = 0; S < l; S += 1) {
    if (y = e[S], m = s(y, S), b = /** @type {EachItem} */
    i.get(m).e, t.outrogroups !== null)
      for (const E of t.outrogroups)
        E.pending.delete(b), E.done.delete(b);
    if ((b.f & En) !== 0 && (no(b), o && (b.nodes?.a?.unfix(), (h ??= /* @__PURE__ */ new Set()).delete(b))), (b.f & ur) !== 0)
      if (b.f ^= ur, b === c)
        is(b, null, r);
      else {
        var M = u ? u.next : c;
        b === t.effect.last && (t.effect.last = b.prev), b.prev && (b.prev.next = b.next), b.next && (b.next.prev = b.prev), Dr(t, u, b), Dr(t, b, M), is(b, M, r), u = b, v = [], g = [], c = ns(u.next);
        continue;
      }
    if (b !== c) {
      if (d !== void 0 && d.has(b)) {
        if (v.length < g.length) {
          var R = g[0], z;
          u = R.prev;
          var C = v[0], B = v[v.length - 1];
          for (z = 0; z < v.length; z += 1)
            is(v[z], R, r);
          for (z = 0; z < g.length; z += 1)
            d.delete(g[z]);
          Dr(t, C.prev, B.next), Dr(t, u, C), Dr(t, B, R), c = R, u = B, S -= 1, v = [], g = [];
        } else
          d.delete(b), is(b, c, r), Dr(t, b.prev, b.next), Dr(t, b, u === null ? t.effect.first : u.next), Dr(t, u, b), u = b;
        continue;
      }
      for (v = [], g = []; c !== null && c !== b; )
        (d ??= /* @__PURE__ */ new Set()).add(c), g.push(c), c = ns(c.next);
      if (c === null)
        continue;
    }
    (b.f & ur) === 0 && v.push(b), u = b, c = ns(b.next);
  }
  if (t.outrogroups !== null) {
    for (const E of t.outrogroups)
      E.pending.size === 0 && (ol(t, mo(E.done)), t.outrogroups?.delete(E));
    t.outrogroups.size === 0 && (t.outrogroups = null);
  }
  if (c !== null || d !== void 0) {
    var U = [];
    if (d !== void 0)
      for (b of d)
        (b.f & En) === 0 && U.push(b);
    for (; c !== null; )
      (c.f & En) === 0 && c !== t.fallback && U.push(c), c = ns(c.next);
    var O = U.length;
    if (O > 0) {
      var L = (a & uc) !== 0 && l === 0 ? r : null;
      if (o) {
        for (S = 0; S < O; S += 1)
          U[S].nodes?.a?.measure();
        for (S = 0; S < O; S += 1)
          U[S].nodes?.a?.fix();
      }
      af(t, U, L);
    }
  }
  o && Qn(() => {
    if (h !== void 0)
      for (b of h)
        b.nodes?.a?.apply();
  });
}
function of(t, e, r, a, s, o, l, i) {
  var c = (l & $u) !== 0 ? (l & nd) === 0 ? /* @__PURE__ */ Ld(r, !1, !1) : da(r) : null, d = (l & ed) !== 0 ? da(s) : null;
  return {
    v: c,
    i: d,
    e: Hn(() => (o(e, c ?? r, d ?? s, i), () => {
      t.delete(a);
    }))
  };
}
function is(t, e, r) {
  if (t.nodes)
    for (var a = t.nodes.start, s = t.nodes.end, o = e && (e.f & ur) === 0 ? (
      /** @type {EffectNodes} */
      e.nodes.start
    ) : r; a !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ ys(a)
      );
      if (o.before(a), a === s)
        return;
      a = l;
    }
}
function Dr(t, e, r) {
  e === null ? t.effect.first = r : e.next = r, r === null ? t.effect.last = e : r.prev = e;
}
function Ss(t, e, ...r) {
  var a = new wo(t);
  qa(() => {
    const s = e() ?? null;
    a.ensure(s, s && ((o) => s(o, ...r)));
  }, Cr);
}
function lf(t, e, r) {
  var a = new wo(t);
  qa(() => {
    var s = e() ?? null;
    a.ensure(s, s && ((o) => r(o, s)));
  }, Cr);
}
const cf = () => performance.now(), Sr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (t) => requestAnimationFrame(t)
  ),
  now: () => cf(),
  tasks: /* @__PURE__ */ new Set()
};
function Vc() {
  const t = Sr.now();
  Sr.tasks.forEach((e) => {
    e.c(t) || (Sr.tasks.delete(e), e.f());
  }), Sr.tasks.size !== 0 && Sr.tick(Vc);
}
function uf(t) {
  let e;
  return Sr.tasks.size === 0 && Sr.tick(Vc), {
    promise: new Promise((r) => {
      Sr.tasks.add(e = { c: t, f: r });
    }),
    abort() {
      Sr.tasks.delete(e);
    }
  };
}
function Fs(t, e) {
  hr(() => {
    t.dispatchEvent(new CustomEvent(e));
  });
}
function df(t) {
  if (t === "float") return "cssFloat";
  if (t === "offset") return "cssOffset";
  if (t.startsWith("--")) return t;
  const e = t.split("-");
  return e.length === 1 ? e[0] : e[0] + e.slice(1).map(
    /** @param {any} word */
    (r) => r[0].toUpperCase() + r.slice(1)
  ).join("");
}
function ni(t) {
  const e = {}, r = t.split(";");
  for (const a of r) {
    const [s, o] = a.split(":");
    if (!s || o === void 0) break;
    const l = df(s.trim());
    e[l] = o.trim();
  }
  return e;
}
const ff = (t) => t;
function hf(t, e, r) {
  var a = (
    /** @type {Effect} */
    xt
  ), s = (
    /** @type {EffectNodes} */
    a.nodes
  ), o, l, i, c = null;
  s.a ??= {
    element: t,
    measure() {
      o = this.element.getBoundingClientRect();
    },
    apply() {
      if (i?.abort(), l = this.element.getBoundingClientRect(), o.left !== l.left || o.right !== l.right || o.top !== l.top || o.bottom !== l.bottom) {
        const d = e()(this.element, { from: o, to: l }, r?.());
        i = ao(
          this.element,
          d,
          void 0,
          1,
          () => {
          },
          () => {
            i?.abort(), i = void 0;
          }
        );
      }
    },
    fix() {
      if (!t.getAnimations().length) {
        var { position: d, width: u, height: h } = getComputedStyle(t);
        if (d !== "absolute" && d !== "fixed") {
          var v = (
            /** @type {HTMLElement | SVGElement} */
            t.style
          );
          c = {
            position: v.position,
            width: v.width,
            height: v.height,
            transform: v.transform
          }, v.position = "absolute", v.width = u, v.height = h;
          var g = t.getBoundingClientRect();
          if (o.left !== g.left || o.top !== g.top) {
            var y = `translate(${o.left - g.left}px, ${o.top - g.top}px)`;
            v.transform = v.transform ? `${v.transform} ${y}` : y;
          }
        }
      }
    },
    unfix() {
      if (c) {
        var d = (
          /** @type {HTMLElement | SVGElement} */
          t.style
        );
        d.position = c.position, d.width = c.width, d.height = c.height, d.transform = c.transform;
      }
    }
  }, s.a.element = t;
}
function nr(t, e, r, a) {
  var s = (t & ld) !== 0, o = (t & id) !== 0, l = s && o, i = (t & cd) !== 0, c = l ? "both" : s ? "in" : "out", d, u = e.inert, h = e.style.overflow, v, g;
  function y() {
    return hr(() => d ??= r()(e, a?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var m = {
    is_global: i,
    in() {
      if (e.inert = u, !s) {
        g?.abort(), g?.reset?.();
        return;
      }
      o || v?.abort(), v = ao(
        e,
        y(),
        g,
        1,
        () => {
          Fs(e, "introstart");
        },
        () => {
          Fs(e, "introend"), v?.abort(), v = d = void 0, e.style.overflow = h;
        }
      );
    },
    out(R) {
      if (!o) {
        R?.(), d = void 0;
        return;
      }
      e.inert = !0, g = ao(
        e,
        y(),
        v,
        0,
        () => {
          Fs(e, "outrostart");
        },
        () => {
          Fs(e, "outroend"), R?.();
        }
      );
    },
    stop: () => {
      v?.abort(), g?.abort();
    }
  }, b = (
    /** @type {Effect & { nodes: EffectNodes }} */
    xt
  );
  if ((b.nodes.t ??= []).push(m), s && sl) {
    var S = i;
    if (!S) {
      for (var M = (
        /** @type {Effect | null} */
        b.parent
      ); M && (M.f & Cr) !== 0; )
        for (; (M = M.parent) && (M.f & Un) === 0; )
          ;
      S = !M || (M.f & fa) !== 0;
    }
    S && Ba(() => {
      en(() => m.in());
    });
  }
}
function ao(t, e, r, a, s, o) {
  var l = a === 1;
  if (Nu(e)) {
    var i, c = !1;
    return Qn(() => {
      if (!c) {
        var S = e({ direction: l ? "in" : "out" });
        i = ao(t, S, r, a, s, o);
      }
    }), {
      abort: () => {
        c = !0, i?.abort();
      },
      deactivate: () => i.deactivate(),
      reset: () => i.reset(),
      t: () => i.t()
    };
  }
  if (r?.deactivate(), !e?.duration && !e?.delay)
    return s(), o(), {
      abort: Pt,
      deactivate: Pt,
      reset: Pt,
      t: () => a
    };
  const { delay: d = 0, css: u, tick: h, easing: v = ff } = e;
  var g = [];
  if (l && r === void 0 && (h && h(0, 1), u)) {
    var y = ni(u(0, 1));
    g.push(y, y);
  }
  var m = () => 1 - a, b = t.animate(g, { duration: d, fill: "forwards" });
  return b.onfinish = () => {
    b.cancel(), s();
    var S = r?.t() ?? 1 - a;
    r?.abort();
    var M = a - S, R = (
      /** @type {number} */
      e.duration * Math.abs(M)
    ), z = [];
    if (R > 0) {
      var C = !1;
      if (u)
        for (var B = Math.ceil(R / 16.666666666666668), U = 0; U <= B; U += 1) {
          var O = S + M * v(U / B), L = ni(u(O, 1 - O));
          z.push(L), C ||= L.overflow === "hidden";
        }
      C && (t.style.overflow = "hidden"), m = () => {
        var E = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          b.currentTime
        );
        return S + M * v(E / R);
      }, h && uf(() => {
        if (b.playState !== "running") return !1;
        var E = m();
        return h(E, 1 - E), !0;
      });
    }
    b = t.animate(z, { duration: R, fill: "forwards" }), b.onfinish = () => {
      m = () => a, h?.(a, 1 - a), o();
    };
  }, {
    abort: () => {
      b && (b.cancel(), b.effect = null, b.onfinish = Pt);
    },
    deactivate: () => {
      o = Pt;
    },
    reset: () => {
      a === 0 && h?.(1, 0);
    },
    t: () => m()
  };
}
function nn(t, e, r) {
  Ba(() => {
    var a = en(() => e(t, r?.()) || {});
    if (a?.destroy)
      return () => (
        /** @type {Function} */
        a.destroy()
      );
  });
}
function Xc(t) {
  var e, r, a = "";
  if (typeof t == "string" || typeof t == "number") a += t;
  else if (typeof t == "object") if (Array.isArray(t)) {
    var s = t.length;
    for (e = 0; e < s; e++) t[e] && (r = Xc(t[e])) && (a && (a += " "), a += r);
  } else for (r in t) t[r] && (a && (a += " "), a += r);
  return a;
}
function vf() {
  for (var t, e, r = 0, a = "", s = arguments.length; r < s; r++) (t = arguments[r]) && (e = Xc(t)) && (a && (a += " "), a += e);
  return a;
}
function yo(t) {
  return typeof t == "object" ? vf(t) : t ?? "";
}
const ri = [...` 	
\r\f \v\uFEFF`];
function gf(t, e, r) {
  var a = t == null ? "" : "" + t;
  if (e && (a = a ? a + " " + e : e), r) {
    for (var s of Object.keys(r))
      if (r[s])
        a = a ? a + " " + s : s;
      else if (a.length)
        for (var o = s.length, l = 0; (l = a.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || ri.includes(a[l - 1])) && (i === a.length || ri.includes(a[i])) ? a = (l === 0 ? "" : a.substring(0, l)) + a.substring(i + 1) : l = i;
        }
  }
  return a === "" ? null : a;
}
function ai(t, e = !1) {
  var r = e ? " !important;" : ";", a = "";
  for (var s of Object.keys(t)) {
    var o = t[s];
    o != null && o !== "" && (a += " " + s + ": " + o + r);
  }
  return a;
}
function pf(t, e) {
  if (e) {
    var r = "", a, s;
    return Array.isArray(e) ? (a = e[0], s = e[1]) : a = e, a && (r += ai(a)), s && (r += ai(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(t);
}
function je(t, e, r, a, s, o) {
  var l = (
    /** @type {any} */
    t[Qo]
  );
  if (l !== r || l === void 0) {
    var i = gf(r, a, o);
    i == null ? t.removeAttribute("class") : e ? t.className = i : t.setAttribute("class", i), t[Qo] = r;
  } else if (o && s !== o)
    for (var c in o) {
      var d = !!o[c];
      (s == null || d !== !!s[c]) && t.classList.toggle(c, d);
    }
  return o;
}
function Co(t, e = {}, r, a) {
  for (var s in r) {
    var o = r[s];
    e[s] !== o && (r[s] == null ? t.style.removeProperty(s) : t.style.setProperty(s, o, a));
  }
}
function It(t, e, r, a) {
  var s = (
    /** @type {any} */
    t[$o]
  );
  if (s !== e) {
    var o = pf(e, a);
    o == null ? t.removeAttribute("style") : t.style.cssText = o, t[$o] = e;
  } else a && (Array.isArray(a) ? (Co(t, r?.[0], a[0]), Co(t, r?.[1], a[1], "important")) : Co(t, r, a));
  return a;
}
function cs(t, e, r = !1) {
  if (t.multiple) {
    if (e == null)
      return;
    if (!po(e))
      return hd();
    for (var a of t.options)
      a.selected = e.includes(si(a));
    return;
  }
  for (a of t.options) {
    var s = si(a);
    if (Id(s, e)) {
      a.selected = !0;
      return;
    }
  }
  (!r || e !== void 0) && (t.selectedIndex = -1);
}
function js(t) {
  var e = new MutationObserver(() => {
    "__value" in t && cs(t, t.__value);
  });
  e.observe(t, {
    // Listen to option element changes
    childList: !0,
    subtree: !0,
    // because of <optgroup>
    // Listen to option element value attribute changes
    // (doesn't get notified of select value changes,
    // because that property is not reflected as an attribute)
    attributes: !0,
    attributeFilter: ["value"]
  }), xs(() => {
    e.disconnect();
  });
}
function si(t) {
  return "__value" in t ? t.__value : t.value;
}
const mf = Symbol("is custom element"), bf = Symbol("is html"), _f = qu ? "progress" : "PROGRESS";
function Mr(t, e) {
  var r = Rl(t);
  r.value === (r.value = // treat null and undefined the same for the initial value
  e ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  t.value === e && (e !== 0 || t.nodeName !== _f) || (t.value = e ?? "");
}
function wf(t, e) {
  var r = Rl(t);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  e ?? void 0) && (t.checked = e);
}
function fe(t, e, r, a) {
  var s = Rl(t);
  s[e] !== (s[e] = r) && (e === "loading" && (t[Bu] = r), r == null ? t.removeAttribute(e) : typeof r != "string" && yf(t).includes(e) ? t[e] = r : t.setAttribute(e, r));
}
function Rl(t) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    t[ic] ??= {
      [mf]: t.nodeName.includes("-"),
      [bf]: t.namespaceURI === dd
    }
  );
}
var oi = /* @__PURE__ */ new Map();
function yf(t) {
  var e = t.getAttribute("is") || t.nodeName, r = oi.get(e);
  if (r) return r;
  oi.set(e, r = []);
  for (var a, s = t, o = Element.prototype; o !== s; ) {
    a = Ou(s);
    for (var l in a)
      a[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && r.push(l);
    s = _l(s);
  }
  return r;
}
function ps(t, e, r = e) {
  var a = /* @__PURE__ */ new WeakSet();
  xd(t, "input", async (s) => {
    var o = s ? t.defaultValue : t.value;
    if (o = Oo(t) ? Lo(o) : o, r(o), yt !== null && a.add(yt), await Kr(), o !== (o = e())) {
      var l = t.selectionStart, i = t.selectionEnd, c = t.value.length;
      if (t.value = o ?? "", i !== null) {
        var d = t.value.length;
        l === i && i === c && d > c ? (t.selectionStart = d, t.selectionEnd = d) : (t.selectionStart = l, t.selectionEnd = Math.min(i, d));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  en(e) == null && t.value && (r(Oo(t) ? Lo(t.value) : t.value), yt !== null && a.add(yt)), _o(() => {
    var s = e();
    if (t === document.activeElement) {
      var o = (
        /** @type {Batch} */
        yt
      );
      if (a.has(o))
        return;
    }
    Oo(t) && s === Lo(t.value) || t.type === "date" && !s && !t.value || s !== t.value && (t.value = s ?? "");
  });
}
function Oo(t) {
  var e = t.type;
  return e === "number" || e === "range";
}
function Lo(t) {
  return t === "" ? null : +t;
}
class Pl {
  /** */
  #e = /* @__PURE__ */ new WeakMap();
  /** @type {ResizeObserver | undefined} */
  #n;
  /** @type {ResizeObserverOptions} */
  #t;
  /** @static */
  static entries = /* @__PURE__ */ new WeakMap();
  /** @param {ResizeObserverOptions} options */
  constructor(e) {
    this.#t = e;
  }
  /**
   * @param {Element} element
   * @param {(entry: ResizeObserverEntry) => any} listener
   */
  observe(e, r) {
    var a = this.#e.get(e) || /* @__PURE__ */ new Set();
    return a.add(r), this.#e.set(e, a), this.#l().observe(e, this.#t), () => {
      var s = this.#e.get(e);
      s.delete(r), s.size === 0 && (this.#e.delete(e), this.#n.unobserve(e));
    };
  }
  #l() {
    return this.#n ?? (this.#n = new ResizeObserver(
      /** @param {any} entries */
      (e) => {
        for (var r of e) {
          Pl.entries.set(r.target, r);
          for (var a of this.#e.get(r.target) || [])
            a(r);
        }
      }
    ));
  }
}
var xf = /* @__PURE__ */ new Pl({
  box: "border-box"
});
function Wr(t, e, r) {
  var a = xf.observe(t, () => r(t[e]));
  Ba(() => (en(() => r(t[e])), a));
}
function No(t, e) {
  return t === e || t?.[oa] === e;
}
function wn(t = {}, e, r, a) {
  var s = (
    /** @type {ComponentContext} */
    bn.r
  ), o = (
    /** @type {Effect} */
    xt
  );
  return Ba(() => {
    var l, i;
    return _o(() => {
      l = i, i = [], en(() => {
        No(r(...i), t) || (e(t, ...i), l && No(r(...l), t) && e(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & Jo; )
        c = c.parent;
      const d = () => {
        i && No(r(...i), t) && e(null, ...i);
      }, u = c.teardown;
      c.teardown = () => {
        d(), u?.();
      };
    };
  }), t;
}
function kf(t, e, r = e) {
  var a = t === "x", s = () => hr(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), r(window[a ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  _o(() => {
    var d = e();
    c ? c = !1 : !o && d != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, d), l = setTimeout(i, 100));
  }), Ba(s), xs(() => {
    removeEventListener("scroll", s);
  });
}
function Zc(t, e) {
  yd(window, ["resize"], () => hr(() => e(window[t])));
}
function ae(t, e, r, a) {
  var s = !0, o = (r & sd) !== 0, l = (r & od) !== 0, i = (
    /** @type {V} */
    a
  ), c = !0, d = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), u = () => l && s ? (d ??= /* @__PURE__ */ vs(
    /** @type {() => V} */
    a
  ), n(d)) : (c && (c = !1, i = l ? en(
    /** @type {() => V} */
    a
  ) : (
    /** @type {V} */
    a
  )), i);
  let h;
  if (o) {
    var v = oa in t || ju in t;
    h = Ta(t, e)?.set ?? (v && e in t ? (z) => t[e] = z : void 0);
  }
  var g, y = !1;
  o ? [g, y] = _d(() => (
    /** @type {V} */
    t[e]
  )) : g = /** @type {V} */
  t[e], g === void 0 && a !== void 0 && (g = u(), h && (Vu(), h(g)));
  var m;
  if (m = () => {
    var z = (
      /** @type {V} */
      t[e]
    );
    return z === void 0 ? u() : (c = !0, z);
  }, (r & ad) === 0)
    return m;
  if (h) {
    var b = t.$$legacy;
    return (
      /** @type {() => V} */
      (function(z, C) {
        return arguments.length > 0 ? ((!C || b || y) && h(C ? m() : z), z) : m();
      })
    );
  }
  var S = !1, M = ((r & rd) !== 0 ? vs : ws)(() => (S = !1, m()));
  o && n(M);
  var R = (
    /** @type {Effect} */
    xt
  );
  return (
    /** @type {() => V} */
    (function(z, C) {
      if (arguments.length > 0) {
        const B = C ? n(M) : o ? Et(z) : z;
        return x(M, B), S = !0, i !== void 0 && (i = B), z;
      }
      return Or && S || (R.f & Nn) !== 0 ? M.v : n(M);
    })
  );
}
function gn(t) {
  bn === null && cc(), Rt(() => {
    const e = en(t);
    if (typeof e == "function") return (
      /** @type {() => void} */
      e
    );
  });
}
function Sf(t) {
  bn === null && cc(), gn(() => () => en(t));
}
const Mf = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Mf);
function Ef(t) {
  const e = new URLSearchParams();
  for (const [a, s] of Object.entries(t))
    if (s != null)
      if (Array.isArray(s))
        for (const o of s) e.append(a, String(o));
      else
        e.set(a, String(s));
  const r = e.toString();
  return r ? "?" + r : "";
}
async function Fn(t, e = {}) {
  const r = await fetch(t + Ef(e));
  if (r.status === 401 && location.replace("/login"), !r.ok) {
    const a = await r.json().catch(() => ({}));
    throw new Error(`${t} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  }
  return r.json();
}
async function Fr(t, e) {
  const r = await fetch(t, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(e)
  });
  if (r.status === 204) return null;
  const a = await r.json().catch(() => ({}));
  if (!r.ok)
    throw new Error(`${t} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  return a;
}
function li(t) {
  return t ? {
    column: t.column,
    op: t.op,
    value: Array.isArray(t.value) ? t.value.join(",") : t.value,
    decision: t.decision
  } : {};
}
const jt = {
  // --- reads
  photos: (t) => Fn("/api/photos", t),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => Fn("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (t) => Fn("/api/day", t),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (t, e) => Fn("/api/triage/counts", { ...li(t), at: e }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => Fn("/api/triage/files"),
  screen: (t, e = {}) => Fn("/api/triage/screen", { name: t, ...e }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (t) => Fn("/api/triage/tree", { path: t }),
  page: (t, e, r = 500) => Fn("/api/triage/page", { ...li(t), limit: r, ...e || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => Fn("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (t, e) => Fr("/api/triage/rules/add", { ...t, at: e }),
  deleteRule: (t) => Fr("/api/triage/rules/delete", { id: t }),
  moveRule: (t, e) => Fr("/api/triage/rules/move", { id: t, at: e }),
  override: (t, e) => Fr("/api/triage/override", { sha256: t, decision: e }),
  // Everybody named and the groups nobody has, one of them's faces, and the owner's answer.
  people: () => Fn("/api/people"),
  faces: (t) => Fn("/api/people/faces", t),
  name: (t) => Fr("/api/people", t),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (t) => Fr("/api/stack", t),
  // The hosted site's. Its answer has the browser drop every picture it kept.
  signOut: async () => {
    const t = document.documentElement;
    t.classList.add("leaving");
    try {
      const e = await fetch("/logout", { method: "POST" });
      if (!e.ok) throw new Error(`/logout ${e.status}`);
      location.replace("/login");
    } catch (e) {
      throw t.classList.remove("leaving"), e;
    }
  },
  // --- the two surfaces that leave the process
  revealPhoto: (t) => Fr("/api/reveal", { id: t }),
  revealOrigin: (t) => Fr("/api/reveal", { origin: t }),
  // Enqueue the snapshot-and-rebuild job. 202 is "started" and 409 is "already
  // running" or "this server may not"; all three carry the same status
  // document, so this returns the body rather than throwing and the popup reads
  // `state` and `error` off it. Anything else is a real failure and throws.
  rebuild: async () => {
    const t = await fetch("/api/triage/rebuild", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{}"
    }), e = await t.json().catch(() => ({}));
    if (t.status !== 202 && t.status !== 409)
      throw new Error(`/api/triage/rebuild ${t.status}`);
    return e;
  },
  rebuildStatus: () => Fn("/api/triage/rebuild")
};
function Tf() {
  let t = 0, e = 0;
  return async function(a) {
    const s = ++t, o = await a();
    return s <= e ? { stale: !0, value: void 0 } : (e = s, { stale: !1, value: o });
  };
}
function Jc(t, e) {
  let r = 0;
  const a = (...s) => {
    clearTimeout(r), r = setTimeout(() => t(...s), e);
  };
  return a.cancel = () => clearTimeout(r), a.now = (...s) => {
    clearTimeout(r), t(...s);
  }, a;
}
const ii = ["B", "KB", "MB", "GB", "TB"];
function In(t) {
  let e = Number(t) || 0, r = 0;
  for (; e >= 1e3 && r < ii.length - 1; )
    e /= 1e3, r++;
  return `${e < 10 && r > 0 ? e.toFixed(2) : Math.round(e).toLocaleString()} ${ii[r]}`;
}
function vt(t) {
  return (Number(t) || 0).toLocaleString();
}
const [Af, Rf] = (
  /** @type {const} */
  ["long", "short"].map(
    (t) => new Intl.DateTimeFormat(void 0, { weekday: t, day: "numeric", month: t, year: "numeric" })
  )
);
function Rr(t, e = "long") {
  return (e === "long" ? Af : Rf).format(xo(t));
}
const Pf = new Intl.DateTimeFormat(void 0, { month: "long" }), zl = new Intl.DateTimeFormat(void 0, { month: "short" }), zf = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), Qc = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function xo(t) {
  const [e, r, a] = t.split("-").map(Number);
  return new Date(e, r - 1, a);
}
function Cf(t) {
  return t ? { name: zl.format(xo(t)), year: t.slice(0, 4) } : { name: "No date", year: "" };
}
function Of(t, e) {
  if (!t) return { month: "No date", year: "", date: "", weekday: "" };
  const r = xo(t);
  return {
    month: zl.format(r),
    year: e ? t.slice(0, 4) : "",
    date: String(r.getDate()),
    weekday: Qc.format(r)
  };
}
function Lf(t, e, r) {
  if (!t) return [["No date", ""]];
  const a = xo(t), s = t.slice(0, 4), o = zf.format(a), l = Qc.format(a);
  return e && r >= 164 ? [[(r >= 202 ? Pf : zl).format(a), s], [String(a.getDate()), l]] : r < 112 ? [[o, ""]] : [[o, e ? s : l]];
}
const Cl = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], $c = "photos.days";
function Nf() {
  const t = localStorage.getItem($c);
  return Cl.some(({ value: e }) => e === t) ? t : "above";
}
function If(t) {
  return localStorage.setItem($c, t), t;
}
async function wr(t, e) {
  let r;
  try {
    r = await fetch(`/api/import${t}`, e === void 0 ? {} : {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(e)
    });
  } catch {
    throw new Error("The photo library is not answering. Is it still running?");
  }
  const a = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(a.error ?? `Something went wrong (${r.status}).`);
  return a;
}
const ci = 2e3, qn = {
  status: () => wr(""),
  drives: () => wr("/drives"),
  shots: () => wr("/shots"),
  pick: () => wr("/pick", {}),
  scan: (t) => wr("/scan", t === void 0 ? {} : { source: t }),
  add: () => wr("/add", {}),
  stop: () => wr("/stop", {}),
  drop: () => wr("/drop", {}),
  choose: async (t, e) => {
    for (let r = 0; r < e.length; r += ci)
      await wr("/choose", { [t]: e.slice(r, r + ci) });
  }
}, ll = (t) => `/api/import/t/${t.s}.webp`, Df = (t) => `/api/import/p/${t.s}.webp`, Ff = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, so = (t) => Ff[t.hint], eu = (t) => t.t && t.sure ? t.t.slice(0, 10) : "", il = (t) => t ? Rr(t) : "No reliable date";
function jf(t) {
  if (t == null) return "";
  if (t < 60) return "less than a minute left";
  const e = Math.round(t / 60);
  return e < 60 ? `about ${e} min left` : `about ${Math.floor(e / 60)} h ${e % 60} min left`;
}
function ko(t, e = 46) {
  if (t.length <= e) return t;
  const r = t.split("\\");
  let a = r.pop();
  for (; r.length > 1 && `${r[0]}\\…\\${r.at(-1)}\\${a}`.length <= e; )
    a = `${r.pop()}\\${a}`;
  return `${r[0]}\\…\\${a}`;
}
const cl = (t, e, r = e + "s") => `${vt(t)} ${t === 1 ? e : r}`, ul = (t, e) => [t && cl(t, "photo"), e && cl(e, "video")].filter(Boolean).join(" and "), dl = "http://www.w3.org/2000/svg", ea = {
  refThickness: 20,
  refFactor: 1.4,
  refDispersion: 7,
  refFresnelRange: 30,
  refFresnelHardness: 20,
  refFresnelFactor: 20,
  glareRange: 30,
  glareHardness: 20,
  glareFactor: 90,
  glareConvergence: 50,
  glareOppositeFactor: 80,
  glareAngle: -45,
  blurRadius: 1,
  blurEdge: !0,
  tint: { r: 255, g: 255, b: 255, a: 0 },
  tintLight: { r: 255, g: 255, b: 255, a: 0 },
  shadowExpand: 25,
  shadowFactor: 15,
  shadowX: 0,
  shadowY: -10,
  shapeRadius: 80,
  shapeRoundness: 5
}, Er = {
  ...ea,
  refFactor: 2,
  refFresnelRange: 0,
  glareRange: 14,
  glareHardness: 0,
  glareFactor: 120,
  glareConvergence: 100,
  blurRadius: 2,
  tintLight: { r: 255, g: 255, b: 255, a: 0.13 },
  sheet: { r: 22, g: 22, b: 26, a: 0.42 },
  sheetLight: { r: 255, g: 255, b: 255, a: 0.6 },
  shadowFactor: 50,
  shapeRoundness: 2,
  saturation: 130,
  control: { r: 255, g: 255, b: 255, a: 0.08 },
  controlLight: { r: 255, g: 255, b: 255, a: 0.81 },
  ink: { r: 237, g: 238, b: 242, a: 1 },
  inkLight: { r: 28, g: 28, b: 28, a: 1 },
  tally: { r: 16, g: 16, b: 21, a: 0.32 },
  tallyLight: { r: 255, g: 255, b: 255, a: 0.82 },
  tallyInk: { r: 237, g: 238, b: 242, a: 1 },
  tallyInkLight: { r: 28, g: 28, b: 28, a: 1 },
  tallyHeight: 44,
  headerTop: 14,
  headerSide: 650,
  pageTop: 14
}, Bf = [
  { dark: "tint", light: "tintLight", base: ea },
  { dark: "sheet", light: "sheetLight", base: Er },
  { dark: "control", light: "controlLight", base: Er },
  { dark: "ink", light: "inkLight", base: Er },
  { dark: "tally", light: "tallyLight", base: Er },
  { dark: "tallyInk", light: "tallyInkLight", base: Er }
], fl = /* @__PURE__ */ new Set();
let Yn = { ...Er };
function qf() {
  return Yn;
}
function Io(t) {
  Yn = Uf(t), Ol();
  for (const e of fl) e(Yn);
  return Yn;
}
function Hf(t) {
  return fl.add(t), () => fl.delete(t);
}
function us(t, e) {
  const r = typeof t == "number" ? t : Number.parseFloat(t);
  return Number.isFinite(r) ? r : e;
}
function Yf(t, e) {
  return !t || typeof t != "object" ? { ...e } : {
    r: hn(us(t.r, e.r), 0, 255),
    g: hn(us(t.g, e.g), 0, 255),
    b: hn(us(t.b, e.b), 0, 255),
    a: hn(us(t.a, e.a), 0, 1)
  };
}
function Uf(t) {
  const e = t && typeof t == "object" ? t : {}, r = {};
  for (const [a, s] of Object.entries(Er))
    typeof s == "boolean" ? r[a] = e[a] === void 0 ? s : !!e[a] : typeof s == "object" ? r[a] = Yf(e[a], s) : r[a] = us(e[a], s);
  return r;
}
function jn({ r: t, g: e, b: r, a }) {
  return `rgba(${Math.round(t)}, ${Math.round(e)}, ${Math.round(r)}, ${Xt(a, 3)})`;
}
function Xt(t, e = 2) {
  const r = 10 ** e;
  return Math.round(t * r) / r;
}
function ui(t, e) {
  const r = 0.4 + hn(t, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - hn(e, 0, 100) / 100) };
}
function di(t, e) {
  const r = (t - Math.PI / 4 + e.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (r > Math.PI * 1.5 && r < Math.PI * 3.5 || r < Math.PI * -0.5 ? hn(e.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(r) * 0.5) * s * Math.max(e.glareFactor, 0) / 100;
  return hn(o ** (0.1 + hn(e.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const Kf = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function Wf(t, e, r) {
  const a = hn(r.shapeRoundness, 2, 7), s = t / 2, o = e / 2, l = Math.min(r.shapeRadius, s, o), i = s - l, c = o - l, d = 8, u = [];
  for (let g = 0; g <= d; g++) {
    const y = g / d * (Math.PI / 2);
    u.push([l * Math.cos(y) ** (2 / a), l * Math.sin(y) ** (2 / a)]);
  }
  const h = [], v = (g, y, m, b) => {
    let S = Math.atan2(g, -y);
    S < 0 && (S += Math.PI * 2);
    let M = Math.atan2(b, m);
    M < 0 && (M += Math.PI * 2);
    const R = Xt(di(M, r), 3);
    h.push(`rgba(255, 255, 255, ${R}) ${Xt(S / (Math.PI * 2) * 100, 2)}%`);
  };
  v(0, -o, 0, 1);
  for (const [g, y, m] of Kf)
    for (let b = 0; b <= d; b++) {
      const [S, M] = u[m ? d - b : b];
      v(g * (i + S), y * (c + M), g * S ** (a - 1), -y * M ** (a - 1));
    }
  return h.push(`rgba(255, 255, 255, ${Xt(di(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${h.join(", ")})`;
}
function Ol() {
  const t = Yn, e = document.documentElement.style, r = ui(t.refFresnelRange, t.refFresnelHardness), a = ui(t.glareRange, t.glareHardness);
  e.setProperty("--glass-blur", `${Xt(t.blurRadius)}px`), e.setProperty("--glass-saturate", `${Xt(Math.max(t.saturation, 0))}%`), e.setProperty("--glass-tint-dark", jn(t.tint)), e.setProperty("--glass-tint-light", jn(t.tintLight)), e.setProperty("--glass-tint-sheet-dark", jn(t.sheet)), e.setProperty("--glass-tint-sheet-light", jn(t.sheetLight)), e.setProperty("--glass-ctl-dark", jn(t.control)), e.setProperty("--glass-ctl-light", jn(t.controlLight)), e.setProperty("--glass-text-dark", jn(t.ink)), e.setProperty("--glass-text-light", jn(t.inkLight)), e.setProperty("--glass-tint-tally-dark", jn(t.tally)), e.setProperty("--glass-tint-tally-light", jn(t.tallyLight)), e.setProperty("--glass-text-tally-dark", jn(t.tallyInk)), e.setProperty("--glass-text-tally-light", jn(t.tallyInkLight)), e.setProperty("--glass-tally-h", `${Xt(Math.max(t.tallyHeight, 0))}px`), e.setProperty("--header-top", `${Xt(Math.max(t.headerTop, 0))}px`), e.setProperty("--header-side", `${Xt(Math.max(t.headerSide, 0))}px`), e.setProperty("--page-top", `${Xt(Math.max(t.pageTop, 0))}px`), e.setProperty(
    "--glass-shadow-geometry",
    `${Xt(t.shadowX)}px ${Xt(-t.shadowY)}px ${Xt(t.shadowExpand)}px`
  ), e.setProperty(
    "--glass-shadow-alpha",
    String(Xt(hn(t.shadowFactor, 0, 100) / 100, 3))
  ), e.setProperty("--glass-radius", `${Xt(t.shapeRadius, 1)}px`), e.setProperty("--glass-roundness", String(Xt(Math.log2(hn(t.shapeRoundness, 2, 7)), 3))), e.setProperty("--glass-fresnel-w", `${Xt(r.width)}px`), e.setProperty("--glass-fresnel-blur", `${Xt(r.blur)}px`), e.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Xt(hn(t.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), e.setProperty("--glass-glare-w", `${Xt(a.width)}px`), e.setProperty("--glass-glare-blur", `${Xt(a.blur)}px`);
}
function hn(t, e, r) {
  return t < e ? e : t > r ? r : t;
}
function Gf(t, e, r, a, s, o) {
  const l = Math.abs(t) - r + s, i = Math.abs(e) - a + s, c = Math.max(l, 0), d = Math.max(i, 0), u = o === 2 ? Math.hypot(c, d) : (c ** o + d ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + u - s;
}
const Vf = 0.75;
function Xf(t, e, r) {
  const a = t / 2, s = e / 2, o = hn(r.shapeRoundness, 2, 7), l = Math.min(r.shapeRadius, Math.min(t, e) / 2), i = Math.max(1, Math.min(r.refThickness, Math.min(t, e) / 2.5)), c = Math.max(1.0001, r.refFactor), d = (v, g) => Gf(v - a, g - s, a, s, l, o), u = 256, h = new Float32Array(u + 1);
  for (let v = 0; v <= u; v++) {
    const g = 1 - v / u, y = Math.asin(hn(g * g, 0, 1)), m = Math.asin(hn(Math.sin(y) / c, 0, 1));
    h[v] = Math.tan(y - m) * i;
  }
  return (v, g) => {
    const y = Math.max(-d(v, g), Vf);
    if (y >= i) return null;
    const m = h[Math.round(y / i * u)];
    if (m === 0) return null;
    const b = 0.75, S = d(v + b, g) - d(v - b, g), M = d(v, g + b) - d(v, g - b), R = Math.hypot(S, M);
    if (R === 0) return null;
    const z = -m / R;
    return { dx: S * z, dy: M * z };
  };
}
function Zf(t, e, r, a) {
  const s = Math.round(t * r), o = Math.round(e * r), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), d = c.data, u = s * o, h = new Float32Array(u), v = new Float32Array(u);
  let g = 0;
  for (let m = 0; m < o; m++)
    for (let b = 0; b < s; b++) {
      const S = a((b + 0.5) / r, (m + 0.5) / r);
      if (!S) continue;
      const M = m * s + b;
      h[M] = S.dx, v[M] = S.dy;
      const R = Math.hypot(S.dx, S.dy);
      R > g && (g = R);
    }
  const y = g > 0 ? 127 / g : 0;
  for (let m = 0; m < u; m++) {
    const b = m * 4;
    d[b] = 128 + hn(Math.round(h[m] * y), -127, 127), d[b + 1] = 128 + hn(Math.round(v[m] * y), -127, 127), d[b + 2] = 128, d[b + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: g * 2 };
}
const Do = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function Fo(t, e, r) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Xt(t, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${e}" result="${r}"/>`;
}
const Jf = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let wa = null, Qf = 0;
function $f() {
  if (wa) return wa;
  const t = document.createElementNS(dl, "svg");
  return t.setAttribute("aria-hidden", "true"), t.setAttribute("width", "0"), t.setAttribute("height", "0"), t.classList.add("glass-defs"), wa = document.createElementNS(dl, "defs"), t.appendChild(wa), document.body.appendChild(t), wa.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${Jf}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, wa;
}
function rn(t) {
  const e = `glass-refract-${++Qf}`, r = document.createElementNS(dl, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), $f().appendChild(r);
  let a = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let d = null, u = "";
  const h = matchMedia("(pointer: coarse)").matches;
  function v() {
    t.style.setProperty("--glass-pre", Yn.blurEdge ? "" : u), t.style.setProperty("--glass-post", Yn.blurEdge ? u : "");
  }
  function g() {
    const C = getComputedStyle(t), B = C.borderTopLeftRadius, U = Number.parseFloat(C.getPropertyValue("--glass-roundness"));
    return {
      ...Yn,
      shapeRadius: B.endsWith("px") ? Number.parseFloat(B) : Yn.shapeRadius,
      shapeRoundness: U ? 2 ** U : Yn.shapeRoundness
    };
  }
  function y() {
    a < 2 || s < 2 || t.style.setProperty("--glass-glare", Wf(a, s, g()));
  }
  function m() {
    if (a < 2 || s < 2) return;
    const C = g(), B = Zf(a, s, o, Xf(a, s, C)), U = C.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${B.url}" result="map"/>` + Fo(B.scale * (1 + U), Do[0], "r") + Fo(B.scale, Do[1], "g") + Fo(B.scale * (1 - U), Do[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${e}-${++l}`, u = `url(#${r.id})`, v();
    const O = getComputedStyle(t).backdropFilter.includes("url(");
    O || (u = "", v()), t.classList.toggle("bends", O), d = c.map((L) => Yn[L]).join(" ");
  }
  function b() {
    h || i || (i = requestAnimationFrame(() => {
      i = 0, m();
    }));
  }
  const S = new ResizeObserver(([C]) => {
    const B = C.borderBoxSize?.[0], U = B ? { w: Math.round(B.inlineSize), h: Math.round(B.blockSize) } : { w: Math.round(C.contentRect.width), h: Math.round(C.contentRect.height) };
    U.w === a && U.h === s || (a = U.w, s = U.h, y(), b());
  });
  S.observe(t);
  let M = null;
  function R() {
    M?.removeEventListener("change", R), o = devicePixelRatio, M = matchMedia(`(resolution: ${o}dppx)`), M.addEventListener("change", R), b();
  }
  R();
  const z = Hf(() => {
    y(), c.map((C) => Yn[C]).join(" ") !== d ? b() : v();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), z(), S.disconnect(), M.removeEventListener("change", R), r.remove(), t.classList.remove("bends"), t.style.removeProperty("--glass-pre"), t.style.removeProperty("--glass-post"), t.style.removeProperty("--glass-glare");
    }
  };
}
var eh = /* @__PURE__ */ A('<h2 class="svelte-6fjrsh"> </h2>'), th = /* @__PURE__ */ A("<section><!> <!></section>");
function Ll(t, e) {
  let r = ae(e, "title", 3, ""), a = ae(e, "middle", 3, !1);
  var s = th();
  let o;
  var l = f(s);
  {
    var i = (d) => {
      var u = eh(), h = f(u);
      H(() => q(h, r())), k(d, u);
    };
    $(l, (d) => {
      r() && d(i);
    });
  }
  var c = p(l, 2);
  Ss(c, () => e.children), nn(s, (d) => rn?.(d)), H(() => o = je(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: a() })), k(t, s);
}
var nh = /* @__PURE__ */ A('<span class="where svelte-7wjaef"> </span>'), rh = /* @__PURE__ */ zn('<path d="m15 25 6.5 6.5L34 18"></path>'), ah = /* @__PURE__ */ zn('<path d="M24 14v13M24 33.5v.1"></path>'), sh = /* @__PURE__ */ A(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), oh = /* @__PURE__ */ A(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), lh = /* @__PURE__ */ A('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), ih = /* @__PURE__ */ A('<li class="dim svelte-7wjaef"> </li>'), ch = /* @__PURE__ */ A('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), uh = /* @__PURE__ */ A('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), dh = /* @__PURE__ */ A('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function fh(t, e) {
  kt(e, !0);
  const r = (i) => {
    var c = nh(), d = f(c);
    H(
      (u) => {
        fe(c, "title", e.batch.source), q(d, u);
      },
      [() => ko(e.batch.source)]
    ), k(i, c);
  }, a = /* @__PURE__ */ Y(() => e.batch.summary), s = /* @__PURE__ */ Y(() => Object.values(n(a).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ Y(() => Object.keys(n(a).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ Y(() => [
    [
      "Added",
      ul(n(a).photos, n(a).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      n(a).bytes && In(n(a).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      n(a).discarded && vt(n(a).discarded)
    ],
    [
      "Already in the library",
      n(a).library && vt(n(a).library)
    ],
    [
      "Turned down before",
      n(a).turned_down && vt(n(a).turned_down)
    ],
    [
      "Repeats of another here",
      n(a).repeats && vt(n(a).repeats)
    ],
    [
      `Not photos or videos (${n(o)})`,
      n(s) && vt(n(s))
    ]
  ].filter((i) => i[1]));
  Ll(t, {
    middle: !0,
    children: (i, c) => {
      var d = dh(), u = Ve(d);
      let h;
      var v = p(f(u));
      {
        var g = (O) => {
          var L = rh();
          k(O, L);
        }, y = (O) => {
          var L = ah();
          k(O, L);
        };
        $(v, (O) => {
          n(a).complete ? O(g) : O(y, -1);
        });
      }
      var m = p(u, 2);
      {
        var b = (O) => {
          var L = sh(), E = p(Ve(L), 2), N = p(f(E));
          r(N), k(O, L);
        }, S = (O) => {
          var L = oh(), E = p(Ve(L), 2), N = f(E);
          r(N), k(O, L);
        }, M = (O) => {
          var L = ch(), E = p(Ve(L), 2), N = f(E), I = p(N);
          r(I);
          var W = p(I), D = p(E, 2), de = f(D);
          gt(de, 17, () => n(a).problems, (G) => G.name + G.why, (G, xe) => {
            var he = lh(), ge = f(he), ie = f(ge), te = p(ge, 2), Se = f(te);
            H(() => {
              q(ie, n(xe).name), q(Se, n(xe).why);
            }), k(G, he);
          });
          var ee = p(de, 2);
          {
            var ne = (G) => {
              var xe = ih(), he = f(xe);
              H((ge) => q(he, `and ${ge ?? ""} more`), [
                () => vt(n(a).problem_count - n(a).problems.length)
              ]), k(G, xe);
            };
            $(ee, (G) => {
              n(a).problem_count > n(a).problems.length && G(ne);
            });
          }
          H(
            (G) => {
              q(N, `${G ?? ""} in `), q(W, ` ${n(a).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => cl(n(a).problem_count, "file")]
          ), k(O, L);
        };
        $(m, (O) => {
          n(a).complete ? O(b) : n(a).checked ? O(M, -1) : O(S, 1);
        });
      }
      var R = p(m, 2);
      gt(R, 21, () => n(l), ([O, L]) => O, (O, L) => {
        var E = /* @__PURE__ */ Y(() => sa(n(L), 2));
        let N = () => n(E)[0], I = () => n(E)[1];
        var W = uh(), D = f(W), de = f(D), ee = p(D), ne = f(ee);
        H(() => {
          q(de, N()), q(ne, I());
        }), k(O, W);
      });
      var z = p(R, 2), C = f(z), B = p(C, 2), U = f(B);
      H(() => {
        h = je(u, 0, "mark svelte-7wjaef", null, h, { bad: !n(a).complete }), q(U, n(a).photos || n(a).videos ? "See them in the library" : "Go to the library");
      }), Q("click", C, function(...O) {
        e.onread?.apply(this, O);
      }), Q("click", B, () => {
        e.onread(), location.assign("/");
      }), k(i, d);
    },
    $$slots: { default: !0 }
  }), St();
}
zt(["click"]);
const hh = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function Nl(t) {
  const e = (
    /** @type {HTMLElement} */
    t.target
  ), r = (
    /** @type {HTMLElement} */
    t.currentTarget
  );
  if (e instanceof HTMLInputElement && t.key !== "ArrowDown") return;
  const s = e.closest("[data-col]") ?? r.querySelector("[data-col]");
  if (!s) return;
  const o = rs(s), l = o.indexOf(e);
  let i;
  if (t.key === "Home") i = o[0];
  else if (t.key === "End") i = o[o.length - 1];
  else {
    const [c, d] = hh[t.key] ?? [];
    if (!c) return;
    const u = e.closest("[data-row]");
    if (u && c === "x") i = rs(u)[rs(u).indexOf(e) + d];
    else if (u) {
      const h = rs(u);
      i = o[o.indexOf(d > 0 ? h[h.length - 1] : h[0]) + d];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + d];
    else {
      const h = [...r.querySelectorAll("[data-col]")], v = h[h.indexOf(s) + d], g = v ? rs(v) : [];
      i = g.find((y) => y.dataset.current === "true") ?? g[0];
    }
  }
  t.preventDefault(), i?.focus();
}
function rs(t) {
  return [...t.querySelectorAll("[data-item]:not(:disabled)")];
}
function oo(t, { duration: e = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : e,
    css: (a) => {
      const s = (1 - a) ** 3;
      return `opacity: ${a}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function lo(t, { duration: e = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : e,
    css: (a) => `opacity: ${a}; transform: translateY(${8 * (1 - a) ** 3}px)`
  };
}
var vh = /* @__PURE__ */ A('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), gh = /* @__PURE__ */ A('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function tu(t, e) {
  kt(e, !0);
  let r = ae(e, "items", 19, () => []), a = ae(e, "onclose", 3, () => {
  }), s = /* @__PURE__ */ re(null), o = /* @__PURE__ */ re(0), l = /* @__PURE__ */ re(0);
  Rt(() => {
    x(o, Math.max(8, Math.min(e.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), x(l, Math.max(8, Math.min(e.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
  }), gn(() => {
    const u = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return n(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      n(s)?.contains(document.activeElement) && u?.focus({ preventScroll: !0 });
    };
  });
  function i(u) {
    a()(), u.run();
  }
  var c = gh();
  Tt("pointerdown", Qt, (u) => n(s) && !n(s).contains(u.target) && a()()), Tt("scroll", Qt, () => a()()), Tt("blur", Qt, () => a()()), Tt("keydown", Qt, (u) => (u.key === "Escape" || u.key === "Tab") && a()());
  let d;
  gt(c, 21, r, (u) => u.label, (u, h) => {
    var v = vh(), g = f(v), y = f(g);
    H(() => q(y, n(h).label)), Q("click", v, () => i(n(h))), k(u, v);
  }), wn(c, (u) => x(s, u), () => n(s)), nn(c, (u) => rn?.(u)), H(() => d = It(c, "", d, { left: `${n(o) ?? ""}px`, top: `${n(l) ?? ""}px` })), Q("keydown", c, function(...u) {
    Nl?.apply(this, u);
  }), Q("contextmenu", c, (u) => u.preventDefault()), nr(1, c, () => oo, () => ({ duration: 140 })), nr(2, c, () => oo, () => ({ duration: 90 })), k(t, c), St();
}
zt(["keydown", "contextmenu", "click"]);
var ph = /* @__PURE__ */ A('<button class="menu svelte-boz1c"> </button>'), mh = /* @__PURE__ */ A('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function jo(t, e) {
  kt(e, !0);
  let r = ae(e, "no", 3, "Keep reviewing"), a = ae(e, "lasting", 3, !1), s = /* @__PURE__ */ re(void 0);
  Rt(() => {
    n(s).showModal(), n(s).querySelector(a() ? "footer button" : "footer button:last-child").focus();
  });
  var o = mh(), l = f(o), i = f(l), c = f(i), d = p(i, 2);
  Ss(d, () => e.children);
  var u = p(d, 2), h = f(u);
  {
    var v = (b) => {
      var S = ph(), M = f(S);
      H(() => q(M, r())), Q("click", S, function(...R) {
        e.onno?.apply(this, R);
      }), k(b, S);
    };
    $(h, (b) => {
      r() && b(v);
    });
  }
  var g = p(h, 2);
  let y;
  var m = f(g);
  nn(o, (b) => rn?.(b)), wn(o, (b) => x(s, b), () => n(s)), H(() => {
    fe(o, "aria-label", e.title), q(c, e.title), y = je(g, 1, "menu svelte-boz1c", null, y, { go: !a(), lasting: a() }), q(m, e.yes);
  }), Tt("cancel", o, (b) => {
    b.preventDefault(), e.onno();
  }), Q("click", o, (b) => b.target === n(s) && e.onno()), Q("keydown", o, (b) => b.stopPropagation()), Q("click", g, function(...b) {
    e.onyes?.apply(this, b);
  }), k(t, o), St();
}
zt(["click", "keydown"]);
const Jr = 236, bh = 300, Ma = 6, Gs = 8, hl = 12, _h = 42, fi = 58, nu = (t) => t.w && t.h ? Math.min(Math.max(t.w / t.h, 0.5), 2.4) : 1;
function ru(t) {
  const e = /* @__PURE__ */ new Map();
  return t.forEach((r, a) => {
    e.has(r.g) || e.set(r.g, { g: r.g, day: eu(r), items: [], twins: [] });
    const s = e.get(r.g);
    s.items.push({ index: a, w: r.w, h: r.h }), r.twin && !s.twins.some((o) => o.s === r.twin.s) && s.twins.push(r.twin);
  }), [...e.values()].map(({ twins: r, ...a }) => ({
    ...a,
    size: a.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...a.items, ...r.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function wh(t, e) {
  const r = [];
  let a = 0, s = [];
  const o = () => {
    s.length && (a = hi(r, s, a, e)), s = [];
  }, l = ru(t);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((u) => u.day === i), d = c.flatMap((u) => u.items.flatMap((h) => h.index ?? []));
    r.push({ day: i, top: a, height: fi, indices: d }), a += fi;
    for (const u of c) {
      const h = { unit: u, items: u.items, first: !0, last: !0 };
      if (Qr([h], e) < Jr * 0.8) {
        o();
        const y = [[]];
        for (const b of u.items)
          Qr([{ unit: u, items: y.at(-1) }], e) <= Jr && y.push([]), y.at(-1).push(b);
        const m = Qr([{ unit: u, items: y[0] }], e);
        y.forEach((b, S) => {
          const M = S === y.length - 1;
          a = hi(r, [{ unit: u, items: b, first: !S, last: M }], a, e, m);
        });
        continue;
      }
      const v = Qr(s, e), g = Qr([...s, h], e);
      s.length && g < Jr && Jr / g > v / Jr && o(), s.push(h), Qr(s, e) <= Jr && o();
    }
    o();
  }
  return { rows: r, height: a };
}
const Ra = (t) => t.unit.items.length > 1;
function au(t, e) {
  return Ra(t) || Ra(e) ? hl : Ma;
}
function Qr(t, e) {
  let r = e, a = 0;
  return t.forEach((s, o) => {
    r -= Ma * (s.items.length - 1) + (Ra(s) ? Gs * 2 : 0), o && (r -= au(t[o - 1], s));
    for (const l of s.items) a += nu(l);
  }), a ? r / a : 1 / 0;
}
function hi(t, e, r, a, s = 0) {
  const o = Qr(e, a), l = s ? Math.min(o, s) : o <= bh ? o : Jr, i = Math.round(l), c = e.some(Ra), { first: d, last: u } = e[0], h = c && d ? _h : 0, v = u ? Gs : Ma;
  c && t.at(-1)?.panels?.length === 0 && (r += hl - Ma);
  const g = [], y = [];
  let m = 0;
  e.forEach((S, M) => {
    M && (m += au(e[M - 1], S));
    const R = Math.round(m);
    if (Ra(S) && (m += Gs), S.items.forEach((z, C) => {
      C && (m += Ma);
      const B = Math.round(m);
      m += nu(z) * l, g.push({ index: z.index, twin: z.twin, x: B, y: h, w: Math.round(m) - B, h: i });
    }), Ra(S)) {
      m += Gs;
      const { g: z, size: C } = S.unit, B = s ? a : Math.round(m) - R;
      y.push({ g: z, size: C, x: R, w: B, h: h + i + v, label: d, last: u });
    }
  });
  const b = h + i + (c ? v : 0);
  return t.push({ top: r, height: b, tiles: g, panels: y }), r + b + (c ? u ? hl : 0 : Ma);
}
function yh(t, e, r) {
  const a = t.filter((c) => c.tiles).map((c) => c.tiles.filter((d) => d.index !== void 0)).filter((c) => c.length), s = a.findIndex((c) => c.some((d) => d.index === e));
  if (s < 0) return a[0]?.[0].index ?? null;
  if (r === "ArrowLeft" || r === "ArrowRight") {
    const c = a.flat(), d = c.findIndex((u) => u.index === e) + (r === "ArrowRight" ? 1 : -1);
    return c[d]?.index ?? e;
  }
  const o = a[s + (r === "ArrowDown" ? 1 : -1)];
  if (!o) return e;
  const l = a[s].find((c) => c.index === e), i = (c) => c.x + c.w / 2;
  return o.reduce(
    (c, d) => Math.abs(i(d) - i(l)) < Math.abs(i(c) - i(l)) ? d : c
  ).index;
}
function xh(t, e, r) {
  let a = e;
  for (; t[a]?.g === t[e].g; ) a += r;
  if (!t[a]) return e;
  for (; r < 0 && t[a - 1]?.g === t[a].g; ) a -= 1;
  return a;
}
function Bo(t) {
  return t.reduce((e, r) => (r.score ?? -1e9) > (e.score ?? -1e9) ? r : e);
}
const Vs = {
  all: { label: "All", has: (t) => !t.old },
  alike: { label: "Look-alikes", has: (t, e) => !t.old && (e.get(t.g).length > 1 || t.twin) },
  check: { label: "Worth a check", has: (t) => !t.old && t.hint },
  discarded: { label: "Discarded", has: (t, e, r) => !t.old && !r[t.s] },
  old: { label: "Turned down before", has: (t) => t.old }
};
function su(t) {
  const e = /* @__PURE__ */ new Map();
  for (const r of t)
    e.has(r.g) ? e.get(r.g).push(r) : e.set(r.g, [r]);
  return e;
}
const kh = (t) => t.map((e) => e.old ? { ...e, g: `old ${e.g}` } : e);
function vi(t, e, r, a = su(e)) {
  const s = e.filter((l) => Vs[t].has(l, a, r)), o = ru(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function Sh(t) {
  try {
    const e = atob(t), r = e.charCodeAt(0) | e.charCodeAt(1) << 8 | e.charCodeAt(2) << 16;
    if (e.length < 3) return null;
    const a = (r & 63) / 63, s = (r >> 6 & 63) / 31.5 - 1, o = (r >> 12 & 63) / 31.5 - 1, l = a - 2 / 3 * s, i = (3 * a - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function ou(t) {
  try {
    const e = Uint8Array.from(atob(t), (I) => I.charCodeAt(0)), r = e[0] | e[1] << 8 | e[2] << 16, a = e[3] | e[4] << 8, s = (r & 63) / 63, o = (r >> 6 & 63) / 31.5 - 1, l = (r >> 12 & 63) / 31.5 - 1, i = (r >> 18 & 31) / 31, c = r >> 23, d = (a >> 3 & 63) / 63, u = (a >> 9 & 63) / 63, h = a >> 15, v = Math.max(3, h ? c ? 5 : 7 : a & 7), g = Math.max(3, h ? a & 7 : c ? 5 : 7);
    let y = c ? 6 : 5, m = 0;
    const b = (I, W, D) => {
      const de = [];
      for (let ee = 0; ee < W; ee++)
        for (let ne = ee ? 0 : 1; ne * W < I * (W - ee); ne++) {
          const G = e[y + (m >> 1)] >> ((m++ & 1) << 2) & 15;
          de.push((G / 7.5 - 1) * D);
        }
      return de;
    }, S = b(v, g, i), M = b(3, 3, d * 1.25), R = b(3, 3, u * 1.25), z = v / g, C = Math.max(1, Math.round(z > 1 ? 32 : 32 * z)), B = Math.max(1, Math.round(z > 1 ? 32 / z : 32)), U = document.createElement("canvas");
    U.width = C, U.height = B;
    const O = U.getContext("2d", { willReadFrequently: !0 }), L = O.createImageData(C, B), E = [], N = [];
    for (let I = 0, W = 0; I < B; I++)
      for (let D = 0; D < C; D++, W += 4) {
        let de = s, ee = o, ne = l;
        for (let ge = 0; ge < v; ge++) E[ge] = Math.cos(Math.PI / C * (D + 0.5) * ge);
        for (let ge = 0; ge < g; ge++) N[ge] = Math.cos(Math.PI / B * (I + 0.5) * ge);
        for (let ge = 0, ie = 0; ge < g; ge++)
          for (let te = ge ? 0 : 1; te * g < v * (g - ge); te++, ie++)
            de += S[ie] * E[te] * N[ge] * 2;
        for (let ge = 0, ie = 0; ge < 3; ge++)
          for (let te = ge ? 0 : 1; te < 3 - ge; te++, ie++) {
            const Se = E[te] * N[ge] * 2;
            ee += M[ie] * Se, ne += R[ie] * Se;
          }
        const G = de - 2 / 3 * ee, xe = (3 * de - G + ne) / 2, he = xe - ne;
        L.data[W] = Math.max(0, Math.min(255, Math.round(255 * xe))), L.data[W + 1] = Math.max(0, Math.min(255, Math.round(255 * he))), L.data[W + 2] = Math.max(0, Math.min(255, Math.round(255 * G))), L.data[W + 3] = 255;
      }
    return O.putImageData(L, 0, 0), U.toDataURL();
  } catch {
    return null;
  }
}
var Mh = /* @__PURE__ */ A("<span> </span>"), Eh = /* @__PURE__ */ A('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), Th = /* @__PURE__ */ A('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function Ah(t, e) {
  kt(e, !0);
  const r = /* @__PURE__ */ Y(() => [
    e.best && "Best",
    so(e.shot),
    e.shot.k === "video" && "Video",
    e.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = Th();
  let s, o;
  var l = f(a), i = f(l), c = p(l, 2);
  gt(c, 20, () => n(r), (g) => g, (g, y) => {
    var m = Mh();
    let b;
    var S = f(m);
    H(
      (M) => {
        b = je(m, 1, "svelte-1q5l86f", null, b, M), q(S, y);
      },
      [
        () => ({ best: y === "Best", hint: y === so(e.shot) })
      ]
    ), k(g, m);
  });
  var d = p(c, 2), u = f(d);
  {
    var h = (g) => {
      var y = Jt("Discard");
      k(g, y);
    }, v = (g) => {
      var y = Eh(), m = Ve(y), b = f(m);
      H(() => q(b, e.shot.old ? "Turned down before" : "Discarded")), k(g, y);
    };
    $(u, (g) => {
      e.kept ? g(h) : g(v, -1);
    });
  }
  H(
    (g, y) => {
      s = je(a, 1, "shot svelte-1q5l86f", null, s, { out: !e.kept, focused: e.focused }), fe(a, "data-shot", e.shot.s), fe(a, "data-at", e.box.index), o = It(a, "", o, g), fe(l, "aria-label", e.shot.files[0]), fe(i, "src", y), fe(d, "title", e.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${e.box.x ?? ""}px`,
        top: `${e.box.y ?? ""}px`,
        width: `${e.box.w ?? ""}px`,
        height: `${e.box.h ?? ""}px`,
        "background-image": e.shot.th ? `url(${ou(e.shot.th)})` : null
      }),
      () => ll(e.shot)
    ]
  ), Q("contextmenu", a, function(...g) {
    e.onmenu?.apply(this, g);
  }), Q("click", l, function(...g) {
    e.onopen?.apply(this, g);
  }), Q("click", d, function(...g) {
    e.onflip?.apply(this, g);
  }), k(t, a), St();
}
zt(["contextmenu", "click"]);
const lu = "photos.theme", iu = "dark";
function Il() {
  return document.documentElement.dataset.theme === "light" ? "light" : iu;
}
function Rh() {
  const t = localStorage.getItem(lu), e = t === "dark" || t === "light" ? t : iu;
  return document.documentElement.dataset.theme = e, e;
}
function Dl(t) {
  return document.documentElement.dataset.theme = t, localStorage.setItem(lu, t), t;
}
var Ph = /* @__PURE__ */ zn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), zh = /* @__PURE__ */ zn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Ch = /* @__PURE__ */ A('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function vl(t, e) {
  kt(e, !0);
  let r = /* @__PURE__ */ re(Et(Il()));
  const a = /* @__PURE__ */ Y(() => n(r) === "dark" ? "White background" : "Black background");
  var s = Ch(), o = f(s), l = f(o);
  {
    var i = (d) => {
      var u = Ph();
      k(d, u);
    }, c = (d) => {
      var u = zh();
      k(d, u);
    };
    $(l, (d) => {
      n(r) === "dark" ? d(i) : d(c, -1);
    });
  }
  H(() => {
    fe(s, "title", n(a)), fe(s, "aria-label", n(a));
  }), Q("click", s, () => x(r, Dl(n(r) === "dark" ? "light" : "dark"), !0)), k(t, s), St();
}
zt(["click"]);
var Oh = /* @__PURE__ */ A('<h1 class="svelte-1i8pk67"> </h1>'), Lh = /* @__PURE__ */ A('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Fl(t, e) {
  kt(e, !0);
  let r = ae(e, "title", 3, "Add photos"), a = ae(e, "children", 3, void 0), s = ae(e, "wide", 3, !1), o = ae(e, "height", 15, 0);
  var l = Lh();
  let i;
  var c = f(l), d = f(c), u = f(d), h = p(d, 2), v = f(h);
  {
    var g = (S) => {
      var M = Ln(), R = Ve(M);
      Ss(R, a), k(S, M);
    }, y = (S) => {
      var M = Oh(), R = f(M);
      H(() => q(R, r())), k(S, M);
    };
    $(v, (S) => {
      a() ? S(g) : S(y, -1);
    });
  }
  var m = p(h, 2), b = f(m);
  vl(b, {}), nn(c, (S) => rn?.(S)), Ba(() => Wr(c, "clientHeight", o)), H(() => i = je(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), Q("click", u, () => location.assign("/")), k(t, l), St();
}
zt(["click"]);
var Nh = /* @__PURE__ */ A('<span class="hint svelte-nogjv9"> </span>'), Ih = /* @__PURE__ */ A('<img alt="" decoding="sync" draggable="false"/>'), Dh = /* @__PURE__ */ A('<figcaption class="svelte-nogjv9">New</figcaption>'), Fh = /* @__PURE__ */ A('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), jh = /* @__PURE__ */ A('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), Bh = /* @__PURE__ */ A('<span class="best svelte-nogjv9">Best</span> ', 1), qh = /* @__PURE__ */ A('<span class="which svelte-nogjv9"><!> alike</span>'), Hh = /* @__PURE__ */ A('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), Yh = /* @__PURE__ */ A('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function Uh(t, e) {
  kt(e, !0);
  const r = 15, a = /* @__PURE__ */ Y(() => e.members[e.index]), s = /* @__PURE__ */ Y(() => n(a).twin ?? e.group.find((Z) => Z.twin)?.twin), o = /* @__PURE__ */ Y(() => {
    const Z = e.members.findIndex((rt) => rt.g === n(a).g), ce = e.members.filter((rt) => rt.g === n(a).g).length, Be = ce > r ? e.index : Z + Math.floor((ce - 1) / 2), ot = Math.max(0, Math.min(Be - Math.floor(r / 2), e.members.length - r));
    return e.members.slice(ot, ot + r).map((rt, We) => ({ item: rt, at: ot + We }));
  }), l = /* @__PURE__ */ Y(() => e.members.map((Z, ce) => ({ item: Z, at: ce })).filter(({ item: Z, at: ce }) => Math.abs(ce - e.index) < 2 || Z.g === n(a).g && Math.abs(ce - e.index) < 12));
  let i = /* @__PURE__ */ re(0), c = /* @__PURE__ */ re(0);
  function d(Z) {
    if (!Z.w || !Z.h) return { w: n(i), h: n(c) };
    const ce = Math.min(n(i) / Z.w, n(c) / Z.h);
    return { w: Math.round(Z.w * ce), h: Math.round(Z.h * ce) };
  }
  let u = /* @__PURE__ */ re(null);
  Rt(() => {
    n(u).showModal(), n(u).focus();
  });
  let h = /* @__PURE__ */ re(null);
  Rt(() => {
    e.index, n(h)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var v = Yh(), g = f(v), y = f(g), m = f(y), b = p(y, 2), S = f(b), M = p(b, 2);
  {
    var R = (Z) => {
      var ce = Nh(), Be = f(ce);
      H((ot) => q(Be, ot), [() => so(n(a))]), k(Z, ce);
    }, z = /* @__PURE__ */ Y(() => so(n(a)));
    $(M, (Z) => {
      n(z) && Z(R);
    });
  }
  var C = p(M, 4), B = f(C), U = p(C, 2);
  nn(U, (Z) => rn?.(Z));
  var O = p(g, 2), L = f(O);
  nn(L, (Z) => rn?.(Z));
  var E = p(L, 2);
  let N;
  var I = f(E);
  gt(I, 21, () => n(l), ({ item: Z, at: ce }) => Z.s, (Z, ce) => {
    let Be = () => n(ce).item, ot = () => n(ce).at;
    const rt = /* @__PURE__ */ Y(() => d(Be()));
    var We = Ih();
    let st, lt;
    H(
      (at, ft) => {
        fe(We, "src", at), st = je(We, 1, "svelte-nogjv9", null, st, { now: ot() === e.index }), lt = It(We, "", lt, ft);
      },
      [
        () => Df(Be()),
        () => ({
          width: `${n(rt).w ?? ""}px`,
          height: `${n(rt).h ?? ""}px`,
          "background-image": `url(${ll(Be()) ?? ""})`
        })
      ]
    ), k(Z, We);
  });
  var W = p(I, 2);
  {
    var D = (Z) => {
      var ce = Dh();
      k(Z, ce);
    };
    $(W, (Z) => {
      n(s) && Z(D);
    });
  }
  var de = p(E, 2);
  {
    var ee = (Z) => {
      const ce = /* @__PURE__ */ Y(() => d(n(s)));
      var Be = Fh(), ot = f(Be), rt = f(ot);
      let We;
      var st = p(ot, 2), lt = f(st);
      H(
        (at) => {
          fe(rt, "src", `/d/${n(s).s ?? ""}.webp`), We = It(rt, "", We, {
            width: `${n(ce).w ?? ""}px`,
            height: `${n(ce).h ?? ""}px`
          }), q(lt, `Already in your library${at ?? ""}`);
        },
        [
          () => n(s).t ? `, ${il(n(s).t.slice(0, 10))}` : ""
        ]
      ), k(Z, Be);
    };
    $(de, (Z) => {
      n(s) && Z(ee);
    });
  }
  var ne = p(de, 2);
  nn(ne, (Z) => rn?.(Z));
  var G = p(O, 2), xe = f(G);
  gt(xe, 21, () => n(o), ({ item: Z, at: ce }) => Z.s, (Z, ce) => {
    let Be = () => n(ce).item, ot = () => n(ce).at;
    var rt = jh();
    let We;
    var st = f(rt);
    H(
      (lt) => {
        We = je(rt, 1, "small svelte-nogjv9", null, We, {
          now: ot() === e.index,
          out: !e.kept[Be().s],
          linked: ot() > 0 && e.members[ot() - 1].g === Be().g
        }), fe(rt, "aria-label", Be().files[0]), fe(st, "src", lt);
      },
      [() => ll(Be())]
    ), Q("click", rt, () => e.ongo(ot() - e.index)), k(Z, rt);
  }), wn(xe, (Z) => x(h, Z), () => n(h));
  var he = p(xe, 2), ge = f(he);
  {
    var ie = (Z) => {
      var ce = qh(), Be = f(ce);
      {
        var ot = (We) => {
          var st = Bh(), lt = p(Ve(st));
          H(() => q(lt, ` of ${e.group.length ?? ""}`)), k(We, st);
        }, rt = (We) => {
          var st = Jt();
          H((lt) => q(st, `${lt ?? ""} of ${e.group.length ?? ""}`), [() => e.group.indexOf(n(a)) + 1]), k(We, st);
        };
        $(Be, (We) => {
          e.best ? We(ot) : We(rt, -1);
        });
      }
      k(Z, ce);
    };
    $(ge, (Z) => {
      e.group.length > 1 && Z(ie);
    });
  }
  var te = p(ge, 2);
  let Se;
  var Ee = f(te), we = p(te, 2), ke = f(we), Ce = p(ke), Fe = f(Ce), ve = p(we, 2);
  {
    var Te = (Z) => {
      var ce = Hh();
      Q("click", ce, function(...Be) {
        e.onbest?.apply(this, Be);
      }), k(Z, ce);
    };
    $(ve, (Z) => {
      e.group.length > 1 && Z(Te);
    });
  }
  nn(he, (Z) => rn?.(Z)), wn(v, (Z) => x(u, Z), () => n(u)), H(
    (Z, ce, Be, ot) => {
      fe(v, "aria-label", n(a).files[0]), q(m, Z), q(S, `${ce ?? ""}${Be ?? ""} · ${ot ?? ""}`), q(B, `${e.index + 1} of ${e.members.length ?? ""}`), L.disabled = e.index === 0, N = je(E, 1, "svelte-nogjv9", null, N, { out: !e.kept[n(a).s] }), ne.disabled = e.index === e.members.length - 1, Se = je(te, 1, "state svelte-nogjv9", null, Se, { gone: !e.kept[n(a).s] }), q(Ee, e.kept[n(a).s] ? "Keeping" : "Discarded"), q(ke, `${e.kept[n(a).s] ? "Discard" : "Keep"} `), q(Fe, e.kept[n(a).s] ? "X" : "K");
    },
    [
      () => il(eu(n(a))),
      () => n(a).sure ? n(a).t.slice(11, 16) + " · " : "",
      () => n(a).files.join(" + "),
      () => In(n(a).bytes)
    ]
  ), Tt("cancel", v, (Z) => {
    Z.preventDefault(), e.onclose();
  }), Tt("wheel", v, (Z) => Z.preventDefault()), Q("click", U, function(...Z) {
    e.onclose?.apply(this, Z);
  }), Q("click", L, () => e.ongo(-1)), Wr(I, "clientWidth", (Z) => x(i, Z)), Wr(I, "clientHeight", (Z) => x(c, Z)), Q("click", ne, () => e.ongo(1)), Q("click", we, function(...Z) {
    e.onflip?.apply(this, Z);
  }), k(t, v), St();
}
zt(["click"]);
var Kh = /* @__PURE__ */ A('<button> <span class="size svelte-1bn1j5r"> </span></button>'), Wh = /* @__PURE__ */ A('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), Gh = /* @__PURE__ */ A('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), Vh = /* @__PURE__ */ A("<div><!></div>"), Xh = /* @__PURE__ */ A('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Zh = /* @__PURE__ */ A('<div class="row svelte-1bn1j5r"><!> <!></div>'), Jh = /* @__PURE__ */ A('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Qh = /* @__PURE__ */ A('<p class="empty svelte-1bn1j5r"> </p>'), $h = /* @__PURE__ */ A('<p class="error svelte-1bn1j5r" role="alert"> </p>'), ev = /* @__PURE__ */ A('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), gi = /* @__PURE__ */ A("<li> </li>"), tv = /* @__PURE__ */ A('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), nv = /* @__PURE__ */ A("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), rv = /* @__PURE__ */ A('<kbd class="svelte-1bn1j5r"> </kbd>'), av = /* @__PURE__ */ A('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), sv = /* @__PURE__ */ A('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), ov = /* @__PURE__ */ A('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function lv(t, e) {
  kt(e, !0);
  let r = ae(e, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ re([]), o = /* @__PURE__ */ re(Et({})), l = /* @__PURE__ */ re(!1), i = /* @__PURE__ */ re(""), c = /* @__PURE__ */ re("all"), d = /* @__PURE__ */ re([]), u = /* @__PURE__ */ re(
    0
    // what a key acts on
  ), h = /* @__PURE__ */ re(
    !1
    // drawn round it once a key has been used
  ), v = !1, g = /* @__PURE__ */ re(!1), y = /* @__PURE__ */ re(
    ""
    // "add", "cancel" or "keys"
  ), m = /* @__PURE__ */ re([]), b = /* @__PURE__ */ re(
    null
    // `{x, y, shot}` under a right click
  ), S = /* @__PURE__ */ re(0), M = /* @__PURE__ */ re(0), R = /* @__PURE__ */ re(800), z = /* @__PURE__ */ re(56);
  const C = /* @__PURE__ */ Y(() => su(n(s))), B = /* @__PURE__ */ Y(() => new Set([...n(C).values()].filter((J) => J.length > 1).map((J) => Bo(J).s))), U = /* @__PURE__ */ Y(() => wh(n(d), n(S))), O = /* @__PURE__ */ Y(() => n(U).rows.filter((J) => J.top + J.height > n(M) - a && J.top < n(M) + n(R) + a)), L = /* @__PURE__ */ Y(() => {
    const J = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const oe of n(s))
      n(o)[oe.s] ? (J.keeping += 1, J.bytes += oe.bytes, oe.k === "video" && (J.videos += 1)) : oe.old || (J.discarding += 1);
    return J;
  }), E = /* @__PURE__ */ Y(() => ul(n(L).keeping - n(L).videos, n(L).videos)), N = /* @__PURE__ */ Y(() => Object.keys(Vs).map((J) => [
    J,
    n(s).reduce((oe, Re) => oe + (Vs[J].has(Re, n(C), n(o)) ? 1 : 0), 0)
  ]));
  async function I() {
    try {
      x(s, kh((await qn.shots()).shots)), x(o, Object.fromEntries(n(s).map((J) => [J.s, J.keep])), !0), n(l) ? x(d, vi(n(c), n(s), n(o))) : await ee(D.view ?? n(c)), x(l, !0);
    } catch (J) {
      x(i, J.message, !0);
    }
  }
  const W = "photos.import.places";
  let D = {};
  const de = () => {
    n(l) && (D = {
      ...D,
      of: e.batch.created_at,
      view: n(c),
      [n(c)]: scrollY
    }, sessionStorage.setItem(W, JSON.stringify(D)));
  };
  gn(() => {
    const J = JSON.parse(sessionStorage.getItem(W) ?? "{}");
    J.of === e.batch.created_at && (D = J), I();
  });
  async function ee(J) {
    de();
    const oe = J === n(c) && n(l) ? 0 : D[J] ?? 0;
    x(c, J, !0), x(d, vi(J, n(s), n(o), n(C))), x(u, 0), x(h, v = !1, !0), await Kr(), scrollTo(0, oe);
  }
  let ne = Promise.resolve();
  function G(J) {
    for (const [oe, Re] of J) n(o)[oe] = Re;
    ne = ne.then(async () => {
      try {
        for (const oe of [!0, !1]) {
          const Re = J.filter((Ae) => Ae[1] === oe).map((Ae) => Ae[0]);
          Re.length && await qn.choose(oe ? "keep" : "discard", Re);
        }
        x(i, "");
      } catch (oe) {
        await I(), x(i, `That was not saved. ${oe.message}`);
      }
    });
  }
  function xe(J) {
    const oe = J.filter(([Re, Ae]) => n(o)[Re.s] !== Ae).map(([Re, Ae]) => [Re.s, Ae]);
    return oe.length ? (x(m, [
      ...n(m),
      oe.map(([Re, Ae]) => [Re, !Ae])
    ]), G(oe), !0) : !1;
  }
  function he() {
    const J = n(m).at(-1);
    if (!J) return;
    x(m, n(m).slice(0, -1)), G(J);
    const oe = n(d).findIndex((Re) => Re.s === J[0][0]);
    oe >= 0 && Ee(oe);
  }
  const ge = (J, oe) => xe(n(C).get(J).map((Re) => [Re, oe]));
  function ie(J) {
    const oe = Bo(n(C).get(J));
    xe(n(C).get(J).map((Re) => [Re, Re === oe])), n(g) && n(d).includes(oe) && Ee(n(d).indexOf(oe));
  }
  function te(J) {
    x(u, J, !0), v = x(g, !0);
  }
  function Se(J) {
    const oe = [
      { label: "Open", run: () => te(n(d).indexOf(J)) },
      {
        label: n(o)[J.s] ? "Discard" : "Keep",
        run: () => xe([[J, !n(o)[J.s]]])
      }
    ];
    return n(C).get(J.g).length < 2 ? oe : [
      ...oe,
      {
        label: "Keep only the best alike",
        run: () => ie(J.g)
      },
      { label: "Keep all alike", run: () => ge(J.g, !0) },
      { label: "Discard all alike", run: () => ge(J.g, !1) }
    ];
  }
  async function Ee(J) {
    x(u, Math.min(Math.max(J, 0), n(d).length - 1), !0), x(h, v = !0, !0), n(
      g
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Kr();
    const oe = we(n(u));
    if (!oe) return;
    const Re = n(z) + 30;
    oe.top < scrollY ? scrollTo({ top: oe.top - 12 }) : oe.top + oe.height + Re > scrollY + innerHeight - 90 && scrollTo({ top: oe.top + oe.height + Re - innerHeight + 90 });
  }
  const we = (J) => n(U).rows.find((oe) => oe.tiles?.some((Re) => Re.index === J));
  function ke() {
    const J = we(n(u)), oe = J && J.top + n(z) + 30 - scrollY;
    return v && J && oe + J.height > n(z) && oe < innerHeight;
  }
  function Ce(J) {
    if (!J.movementX && !J.movementY) return;
    const oe = J.target.closest("[data-shot]");
    oe && (x(u, Number(oe.dataset.at), !0), v = !0, x(h, !1));
  }
  function Fe(J) {
    if (n(y) || n(b) || !n(d).length || J.altKey || J.metaKey) return;
    const oe = J.key.length === 1 ? J.key.toLowerCase() : J.key, Re = n(d)[n(u)];
    if (J.ctrlKey) {
      if (oe !== "z") return;
      he();
    } else if (oe === "Escape") x(g, !1);
    else if (oe === "?") x(y, "keys");
    else if (oe === "u") he();
    else {
      if ((oe === "Enter" || oe === " ") && J.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (ve.has(oe)) {
        if (!n(g) && !ke()) Ee(Z());
        else if (n(g) && (oe === "ArrowUp" || oe === "ArrowDown"))
          Ee(xh(n(d), n(u), oe === "ArrowDown" ? 1 : -1));
        else if (oe.startsWith("Arrow")) Ee(yh(n(U).rows, n(u), oe));
        else if (oe === "Enter" || oe === " ")
          x(g, !n(g)), x(h, !0);
        else if (oe === "a") ge(Re.g, !0);
        else if (oe === "b") ie(Re.g);
        else if (oe === "k") xe([[Re, !0]]);
        else if ((oe === "x" || oe === "Delete") && J.shiftKey) ge(Re.g, !1);
        else if (oe === "x" || oe === "Delete") {
          const Ae = n(o)[Re.s];
          xe([[Re, !Ae]]), Ae && n(g) && Ee(n(u) + 1);
        }
      } else return;
    }
    !n(g) && !J.ctrlKey && oe.length === 1 && x(h, v, !0), J.preventDefault();
  }
  const ve = /* @__PURE__ */ new Set([
    "ArrowUp",
    "ArrowDown",
    "ArrowLeft",
    "ArrowRight",
    "Enter",
    " ",
    "a",
    "b",
    "k",
    "x",
    "Delete"
  ]);
  function Te(J) {
    const oe = J.filter((Re) => n(d)[Re].k === "video").length;
    return ul(J.length - oe, oe);
  }
  function Z() {
    return n(U).rows.find((oe) => oe.tiles?.some((Re) => Re.index !== void 0) && oe.top >= scrollY)?.tiles.find((oe) => oe.index !== void 0).index ?? 0;
  }
  function ce(J) {
    const oe = n(C).get(J.g), Re = oe.filter((tt) => n(o)[tt.s]), Ae = J.size < oe.length ? `${J.size} of ${oe.length} alike` : `${oe.length} alike`;
    return {
      several: oe.length > 1,
      says: oe.length > 1 ? Ae : "Like one you have",
      twin: oe.length > 1 && oe.some((tt) => tt.twin) ? "and like one you have" : "",
      keeping: Re.length < oe.length ? `keeping ${Re.length ? vt(Re.length) : "none"}` : "",
      best: Re.length === 1 && Re[0] === Bo(oe),
      all: Re.length === oe.length,
      none: !Re.length
    };
  }
  var Be = ov();
  Tt("keydown", Qt, Fe), Tt("pagehide", Qt, de);
  var ot = Ve(Be);
  Fl(ot, {
    wide: !0,
    get height() {
      return n(z);
    },
    set height(J) {
      x(z, J, !0);
    },
    children: (J, oe) => {
      var Re = Ln(), Ae = Ve(Re);
      gt(Ae, 17, () => n(N), ([tt, ct]) => tt, (tt, ct) => {
        var Qe = /* @__PURE__ */ Y(() => sa(n(ct), 2));
        let K = () => n(Qe)[0], _e = () => n(Qe)[1];
        var Pe = Ln(), se = Ve(Pe);
        {
          var me = (ye) => {
            var V = Kh();
            let pe;
            var Ye = f(V), Ze = p(Ye), et = f(Ze);
            H(
              (Oe) => {
                pe = je(V, 1, "menu", null, pe, { on: n(c) === K() }), fe(V, "aria-pressed", n(c) === K()), q(Ye, `${Vs[K()].label ?? ""} `), q(et, Oe);
              },
              [() => vt(_e())]
            ), Q("click", V, () => ee(K())), k(ye, V);
          };
          $(se, (ye) => {
            (_e() || K() === "all" || K() === n(c)) && ye(me);
          });
        }
        k(tt, Pe);
      }), k(J, Re);
    },
    $$slots: { default: !0 }
  });
  var rt = p(ot, 2);
  let We;
  var st = f(rt);
  let lt;
  gt(st, 21, () => n(O), (J) => J.top, (J, oe) => {
    var Re = Ln(), Ae = Ve(Re);
    {
      var tt = (Qe) => {
        var K = Zh();
        let _e;
        var Pe = f(K);
        gt(Pe, 17, () => n(oe).panels, (me) => me.x, (me, ye) => {
          var V = Vh();
          let pe, Ye;
          var Ze = f(V);
          {
            var et = (Oe) => {
              const Ie = /* @__PURE__ */ Y(() => ce(n(ye)));
              var Ue = Gh(), qe = Ve(Ue), it = f(qe), mt = f(it), ut = p(it, 2);
              {
                var pt = (Dt) => {
                  var Kt = Jt();
                  H((be) => q(Kt, be), [
                    () => [n(Ie).twin, n(Ie).keeping].filter(Boolean).join(", ")
                  ]), k(Dt, Kt);
                };
                $(ut, (Dt) => {
                  n(ye).w > 480 && Dt(pt);
                });
              }
              var Ot = p(qe, 2);
              {
                var Lt = (Dt) => {
                  var Kt = Wh(), be = Ve(Kt), De = p(be, 2), Ke = p(De, 2);
                  H(() => {
                    be.disabled = n(Ie).best, De.disabled = n(Ie).all, Ke.disabled = n(Ie).none;
                  }), Q("click", be, () => ie(n(ye).g)), Q("click", De, () => ge(n(ye).g, !0)), Q("click", Ke, () => ge(n(ye).g, !1)), k(Dt, Kt);
                };
                $(Ot, (Dt) => {
                  n(Ie).several && Dt(Lt);
                });
              }
              H(() => q(mt, n(Ie).says)), k(Oe, Ue);
            };
            $(Ze, (Oe) => {
              n(ye).label && Oe(et);
            });
          }
          H(() => {
            pe = je(V, 1, "panel svelte-1bn1j5r", null, pe, { first: n(ye).label, last: n(ye).last }), Ye = It(V, "", Ye, {
              left: `${n(ye).x ?? ""}px`,
              width: `${n(ye).w ?? ""}px`,
              height: `${n(ye).h ?? ""}px`
            });
          }), k(me, V);
        });
        var se = p(Pe, 2);
        gt(se, 17, () => n(oe).tiles, (me) => me.twin ? `twin ${me.x}` : n(d)[me.index].s, (me, ye) => {
          var V = Ln(), pe = Ve(V);
          {
            var Ye = (et) => {
              var Oe = Xh();
              let Ie;
              var Ue = f(Oe);
              H(() => {
                Ie = It(Oe, "", Ie, {
                  left: `${n(ye).x ?? ""}px`,
                  top: `${n(ye).y ?? ""}px`,
                  width: `${n(ye).w ?? ""}px`,
                  height: `${n(ye).h ?? ""}px`
                }), fe(Ue, "src", `/t/${n(ye).twin.s ?? ""}.webp`);
              }), k(et, Oe);
            }, Ze = (et) => {
              const Oe = /* @__PURE__ */ Y(() => n(d)[n(ye).index]);
              {
                let Ie = /* @__PURE__ */ Y(() => n(B).has(n(Oe).s)), Ue = /* @__PURE__ */ Y(() => n(h) && n(u) === n(ye).index);
                Ah(et, {
                  get shot() {
                    return n(Oe);
                  },
                  get box() {
                    return n(ye);
                  },
                  get kept() {
                    return n(o)[n(Oe).s];
                  },
                  get best() {
                    return n(Ie);
                  },
                  get focused() {
                    return n(Ue);
                  },
                  onopen: () => te(n(ye).index),
                  onflip: () => xe([[n(Oe), !n(o)[n(Oe).s]]]),
                  onmenu: (qe) => {
                    qe.preventDefault(), x(u, n(ye).index, !0), x(b, { x: qe.clientX, y: qe.clientY, shot: n(Oe) });
                  }
                });
              }
            };
            $(pe, (et) => {
              n(ye).twin ? et(Ye) : et(Ze, -1);
            });
          }
          k(me, V);
        }), H(() => _e = It(K, "", _e, {
          top: `${n(oe).top ?? ""}px`,
          height: `${n(oe).height ?? ""}px`
        })), k(Qe, K);
      }, ct = (Qe) => {
        var K = Jh();
        let _e;
        var Pe = f(K), se = p(Pe), me = f(se);
        H(
          (ye, V) => {
            _e = It(K, "", _e, { top: `${n(oe).top ?? ""}px` }), q(Pe, `${ye ?? ""} `), q(me, V);
          },
          [
            () => il(n(oe).day),
            () => Te(n(oe).indices)
          ]
        ), k(Qe, K);
      };
      $(Ae, (Qe) => {
        n(oe).tiles ? Qe(tt) : Qe(ct, -1);
      });
    }
    k(J, Re);
  });
  var at = p(st, 2);
  {
    var ft = (J) => {
      var oe = Qh(), Re = f(oe);
      H(() => q(Re, n(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), k(J, oe);
    };
    $(at, (J) => {
      n(l) && !n(d).length && J(ft);
    });
  }
  var bt = p(rt, 2);
  {
    var Le = (J) => {
      var oe = ev(), Re = f(oe);
      {
        var Ae = (et) => {
          var Oe = $h(), Ie = f(Oe);
          H(() => q(Ie, n(i) || r())), k(et, Oe);
        };
        $(Re, (et) => {
          (n(i) || r()) && et(Ae);
        });
      }
      var tt = p(Re, 2), ct = f(tt);
      let Qe;
      var K = p(f(ct)), _e = f(K), Pe = p(K, 4);
      let se;
      var me = f(Pe), ye = p(ct, 2), V = p(ye, 2), pe = p(V, 2), Ye = p(pe, 2), Ze = f(Ye);
      nn(tt, (et) => rn?.(et)), H(
        (et, Oe, Ie) => {
          Qe = It(ct, "", Qe, et), q(_e, Oe), se = je(Pe, 1, "svelte-1bn1j5r", null, se, { some: n(L).discarding }), q(me, Ie), pe.disabled = !n(m).length, Ye.disabled = !n(l), q(Ze, n(E) ? `Add ${n(E)}` : "Finish");
        },
        [
          () => ({ "--digits": `${vt(n(s).length).length ?? ""}ch` }),
          () => vt(n(L).keeping),
          () => vt(n(L).discarding)
        ]
      ), Q("click", ye, () => x(y, "cancel")), Q("click", V, () => x(y, "keys")), Q("click", pe, he), Q("click", Ye, () => x(y, "add")), k(J, oe);
    };
    $(bt, (J) => {
      (n(l) || n(i)) && J(Le);
    });
  }
  var Je = p(bt, 2);
  {
    var nt = (J) => {
      {
        let oe = /* @__PURE__ */ Y(() => Se(n(b).shot));
        tu(J, {
          get x() {
            return n(b).x;
          },
          get y() {
            return n(b).y;
          },
          get items() {
            return n(oe);
          },
          onclose: () => x(b, null)
        });
      }
    };
    $(Je, (J) => {
      n(b) && J(nt);
    });
  }
  var $e = p(Je, 2);
  {
    var Xe = (J) => {
      const oe = /* @__PURE__ */ Y(() => n(C).get(n(d)[n(u)].g));
      {
        let Re = /* @__PURE__ */ Y(() => n(B).has(n(d)[n(u)].s));
        Uh(J, {
          get members() {
            return n(d);
          },
          get index() {
            return n(u);
          },
          get kept() {
            return n(o);
          },
          get best() {
            return n(Re);
          },
          get group() {
            return n(oe);
          },
          ongo: (Ae) => Ee(n(u) + Ae),
          onflip: () => xe([
            [
              n(d)[n(u)],
              !n(o)[n(d)[n(u)].s]
            ]
          ]),
          onbest: () => ie(n(d)[n(u)].g),
          onclose: () => x(g, !1)
        });
      }
    };
    $($e, (J) => {
      n(g) && n(d)[n(u)] && J(Xe);
    });
  }
  var Ne = p($e, 2);
  {
    var ht = (J) => {
      {
        let oe = /* @__PURE__ */ Y(() => n(E) ? `Add ${n(E)}?` : "Finish without adding any?"), Re = /* @__PURE__ */ Y(() => n(E) ? `Add ${n(E)}` : "Finish");
        jo(J, {
          get title() {
            return n(oe);
          },
          get yes() {
            return n(Re);
          },
          onno: () => x(y, ""),
          onyes: async () => {
            x(y, ""), await ne, e.onadd();
          },
          children: (Ae, tt) => {
            var ct = tv(), Qe = f(ct);
            {
              var K = (V) => {
                var pe = gi(), Ye = f(pe);
                H((Ze) => q(Ye, `${Ze ?? ""} will be copied into the library.`), [() => In(n(L).bytes)]), k(V, pe);
              };
              $(Qe, (V) => {
                n(E) && V(K);
              });
            }
            var _e = p(Qe, 2);
            {
              var Pe = (V) => {
                var pe = gi(), Ye = f(pe);
                H((Ze) => q(Ye, `The ${Ze ?? ""} discarded will be remembered as turned down.`), [() => vt(n(L).discarding)]), k(V, pe);
              };
              $(_e, (V) => {
                n(L).discarding && V(Pe);
              });
            }
            var se = p(_e, 2), me = p(f(se)), ye = f(me);
            H(
              (V) => {
                fe(me, "title", e.batch.source), q(ye, V);
              },
              [() => ko(e.batch.source)]
            ), k(Ae, ct);
          },
          $$slots: { default: !0 }
        });
      }
    }, Ct = (J) => {
      jo(J, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => x(y, ""),
        get onyes() {
          return e.oncancel;
        },
        children: (oe, Re) => {
          var Ae = nv();
          k(oe, Ae);
        },
        $$slots: { default: !0 }
      });
    }, qt = (J) => {
      jo(J, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => x(y, ""),
        onyes: () => x(y, ""),
        children: (oe, Re) => {
          var Ae = sv(), tt = Ve(Ae);
          gt(
            tt,
            20,
            () => [
              ["Arrows", "move"],
              ["Enter", "open or close the large view"],
              [
                "↑ ↓",
                "in the large view, the last or next set of look-alikes"
              ],
              ["X", "discard, or take it back"],
              ["K", "keep"],
              ["B", "keep only the best of the look-alikes"],
              ["A", "keep all of the look-alikes"],
              ["Shift X", "discard all of the look-alikes"],
              ["U", "undo"]
            ],
            ([ct, Qe]) => ct,
            (ct, Qe) => {
              var K = /* @__PURE__ */ Y(() => sa(Qe, 2));
              let _e = () => n(K)[0], Pe = () => n(K)[1];
              var se = av(), me = Ve(se);
              gt(me, 20, () => _e().split(" "), (pe) => pe, (pe, Ye) => {
                var Ze = rv(), et = f(Ze);
                H(() => q(et, Ye)), k(pe, Ze);
              });
              var ye = p(me, 2), V = f(ye);
              H(() => q(V, Pe())), k(ct, se);
            }
          ), k(oe, Ae);
        },
        $$slots: { default: !0 }
      });
    };
    $(Ne, (J) => {
      n(y) === "add" ? J(ht) : n(y) === "cancel" ? J(Ct, 1) : n(y) === "keys" && J(qt, 2);
    });
  }
  H(() => {
    We = It(rt, "", We, { "padding-top": `${n(z) + 30}px` }), lt = It(st, "", lt, { height: `${n(U).height ?? ""}px` });
  }), kf("y", () => n(M), (J) => x(M, J, !0)), Zc("innerHeight", (J) => x(R, J, !0)), Q("pointermove", st, Ce), Wr(st, "clientWidth", (J) => x(S, J)), k(t, Be), St();
}
zt(["click", "pointermove"]);
var iv = /* @__PURE__ */ A('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), cv = /* @__PURE__ */ A('<div class="drive none svelte-n43wxv"> </div>'), uv = /* @__PURE__ */ A('<p class="error svelte-n43wxv" role="alert"> </p>'), dv = /* @__PURE__ */ A(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function fv(t, e) {
  kt(e, !0);
  let r = ae(e, "error", 3, ""), a = /* @__PURE__ */ re(""), s = /* @__PURE__ */ re(
    null
    // until the first answer
  ), o = /* @__PURE__ */ re(!1), l = /* @__PURE__ */ re(""), i = /* @__PURE__ */ re(""), c = /* @__PURE__ */ re(void 0);
  async function d() {
    x(s, (await qn.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  gn(() => {
    d();
    const v = setInterval(d, 4e3);
    return () => clearInterval(v);
  });
  async function u() {
    x(o, !0), x(i, "");
    try {
      const v = (await qn.pick()).path;
      v && (x(a, v, !0), await Kr(), n(
        c
        // Enter is all that is left to press
      ).focus());
    } catch (v) {
      x(i, v.message, !0);
    } finally {
      x(o, !1);
    }
  }
  async function h(v) {
    x(l, v, !0), x(i, ""), await e.onscan(v), x(l, "");
  }
  Ll(t, {
    title: "Where are the new photos?",
    children: (v, g) => {
      var y = dv(), m = p(Ve(y), 2);
      gt(
        m,
        17,
        () => n(s) ?? [],
        (E) => E.path,
        (E, N) => {
          var I = iv(), W = p(f(I), 2), D = f(W), de = f(D), ee = p(D, 2), ne = f(ee), G = p(W, 2), xe = f(G);
          H(
            (he, ge) => {
              I.disabled = !!n(l), fe(I, "title", n(N).path), q(de, n(N).label || "Card"), q(ne, `${he ?? ""} · ${ge ?? ""} on it`), q(xe, n(l) === n(N).path ? "Starting…" : "Find new photos");
            },
            [
              () => ko(n(N).path, 40),
              () => In(n(N).used)
            ]
          ), Q("click", I, () => h(n(N).path)), k(E, I);
        },
        (E) => {
          var N = cv(), I = f(N);
          H(() => q(I, n(s) ? "Put a card in and it will show up here." : "")), k(E, N);
        }
      );
      var b = p(m, 2), S = p(f(b), 2), M = f(S);
      xl(M);
      var R = p(M, 2), z = f(R), C = p(R, 2);
      let B;
      var U = f(C);
      wn(C, (E) => x(c, E), () => n(c));
      var O = p(b, 2);
      {
        var L = (E) => {
          var N = uv(), I = f(N);
          H(() => q(I, n(i) || r())), k(E, N);
        };
        $(O, (E) => {
          (n(i) || r()) && E(L);
        });
      }
      H(
        (E, N) => {
          fe(M, "title", n(a)), R.disabled = n(o), q(z, n(o) ? "Choosing…" : "Choose…"), B = je(C, 1, "menu", null, B, E), C.disabled = N, q(U, n(l) && n(l) === n(a) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: n(a).trim() }),
          () => !n(a).trim() || !!n(l)
        ]
      ), Tt("submit", b, (E) => {
        E.preventDefault(), h(n(a));
      }), ps(M, () => n(a), (E) => x(a, E)), Q("click", R, u), k(v, y);
    },
    $$slots: { default: !0 }
  }), St();
}
zt(["click"]);
var hv = /* @__PURE__ */ A('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), vv = /* @__PURE__ */ zn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), gv = /* @__PURE__ */ A('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), pv = /* @__PURE__ */ A('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), mv = /* @__PURE__ */ A('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), bv = /* @__PURE__ */ A('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), _v = /* @__PURE__ */ A('<button class="menu">Cancel import</button>'), wv = /* @__PURE__ */ A('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), yv = /* @__PURE__ */ A('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), xv = /* @__PURE__ */ A('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function kv(t, e) {
  kt(e, !0);
  const r = {
    finding: "Finding the photos",
    reading: "Checking them against your library",
    dates: "Reading when they were taken",
    previews: "Making previews",
    comparing: "Finding look-alikes",
    copying: "Copying into the library",
    arranging: "Arranging them in the grid",
    checking: "Checking everything arrived"
  }, a = [
    ["new", "new"],
    ["library", "already in the library"],
    ["turned_down", "turned down before"],
    ["repeat", "repeats of another"],
    ["unreadable", "could not be opened"]
  ], s = /* @__PURE__ */ Y(() => e.running === "add" || e.batch?.phase === "adding"), o = /* @__PURE__ */ Y(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ Y(() => n(o).includes(e.batch?.progress?.step) ? e.batch.progress : null), i = /* @__PURE__ */ Y(() => n(l) ? n(o).indexOf(n(l).step) : 0), c = /* @__PURE__ */ Y(() => n(l)?.step === "reading" || n(l)?.step === "copying"), d = (y) => n(c) ? In(y) : vt(y), u = /* @__PURE__ */ Y(() => n(l)?.total ? Math.min(n(l).done / n(l).total, 1) : null), h = /* @__PURE__ */ Y(() => n(u) > 0.05 ? jf(n(l).left) : ""), v = /* @__PURE__ */ Y(() => a.filter(([y]) => y === "new" || e.batch?.counts[y])), g = /* @__PURE__ */ Y(() => e.error || "This was interrupted. Everything done so far is kept.");
  {
    let y = /* @__PURE__ */ Y(() => e.running === "drop" ? "Cancelling the import…" : n(s) ? "Adding your photos" : "Looking for new photos");
    Ll(t, {
      get title() {
        return n(y);
      },
      children: (m, b) => {
        var S = xv(), M = Ve(S), R = f(M), z = p(M, 2);
        {
          var C = (B) => {
            var U = yv(), O = Ve(U);
            ro(O, () => n(i), (he) => {
              var ge = hv();
              let ie;
              var te = f(ge);
              let Se;
              H(
                (Ee) => {
                  ie = je(ge, 1, "track svelte-1p70u5a", null, ie, { unknown: e.running && !n(u) }), fe(ge, "aria-label", r[n(o)[n(i)]]), fe(ge, "aria-valuenow", Ee), Se = It(te, "", Se, {
                    width: `${(n(u) || (e.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => n(u) === null ? void 0 : Math.round(n(u) * 100)
                ]
              ), k(he, ge);
            });
            var L = p(O, 2), E = f(L), N = f(E), I = p(E, 2), W = f(I), D = p(L, 2);
            gt(D, 22, () => n(o), (he) => he, (he, ge, ie) => {
              var te = gv();
              let Se;
              var Ee = f(te), we = f(Ee);
              {
                var ke = (Fe) => {
                  var ve = vv();
                  k(Fe, ve);
                };
                $(we, (Fe) => {
                  n(ie) < n(i) && Fe(ke);
                });
              }
              var Ce = p(Ee);
              H(() => {
                fe(te, "aria-current", n(ie) === n(i) ? "step" : void 0), Se = je(te, 1, "svelte-1p70u5a", null, Se, {
                  done: n(ie) < n(i),
                  now: n(ie) === n(i),
                  still: !e.running
                }), q(Ce, ` ${r[ge] ?? ""}`);
              }), k(he, te);
            });
            var de = p(D, 2);
            {
              var ee = (he) => {
                var ge = mv(), ie = f(ge), te = f(ie), Se = f(te), Ee = p(te), we = f(Ee), ke = p(ie, 2);
                gt(ke, 17, () => n(v), ([Ce, Fe]) => Ce, (Ce, Fe) => {
                  var ve = /* @__PURE__ */ Y(() => sa(n(Fe), 2));
                  let Te = () => n(ve)[0], Z = () => n(ve)[1];
                  var ce = pv(), Be = f(ce), ot = f(Be), rt = p(Be), We = f(rt);
                  H(
                    (st) => {
                      je(ce, 1, yo(Te()), "svelte-1p70u5a"), q(ot, st), q(We, Z());
                    },
                    [
                      () => e.batch?.files ? vt(e.batch.counts[Te()] ?? 0) : "–"
                    ]
                  ), k(Ce, ce);
                }), H(
                  (Ce, Fe) => {
                    q(Se, Ce), q(we, `found${Fe ?? ""}`);
                  },
                  [
                    () => e.batch?.files ? vt(e.batch.files) : "–",
                    () => e.batch?.files ? `, ${In(e.batch.bytes)}` : ""
                  ]
                ), k(he, ge);
              };
              $(de, (he) => {
                n(s) || he(ee);
              });
            }
            var ne = p(de, 2);
            {
              var G = (he) => {
                var ge = bv(), ie = p(f(ge), 2);
                Q("click", ie, function(...te) {
                  e.onstop?.apply(this, te);
                }), k(he, ge);
              }, xe = (he) => {
                var ge = wv(), ie = f(ge);
                let te;
                var Se = f(ie), Ee = p(ie, 2);
                {
                  var we = (Ce) => {
                    var Fe = _v();
                    Q("click", Fe, function(...ve) {
                      e.oncancel?.apply(this, ve);
                    }), k(Ce, Fe);
                  };
                  $(Ee, (Ce) => {
                    n(s) || Ce(we);
                  });
                }
                var ke = p(Ee, 2);
                H(
                  (Ce) => {
                    te = je(ie, 1, "svelte-1p70u5a", null, te, Ce), q(Se, n(g));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(n(g)) })
                  ]
                ), Q("click", ke, function(...Ce) {
                  e.oncontinue?.apply(this, Ce);
                }), k(he, ge);
              };
              $(ne, (he) => {
                e.running ? he(G) : he(xe, -1);
              });
            }
            H(
              (he) => {
                q(N, `${he ?? ""} `), q(W, e.running ? n(h) : "");
              },
              [
                () => n(l)?.total ? `${d(n(l).done)} of ${d(n(l).total)}` : ""
              ]
            ), k(B, U);
          };
          $(z, (B) => {
            e.running !== "drop" && B(C);
          });
        }
        H(
          (B) => {
            fe(M, "title", e.batch?.source), q(R, `${B ?? ""} `);
          },
          [
            () => e.batch ? ko(e.batch.source, 72) : ""
          ]
        ), k(m, S);
      },
      $$slots: { default: !0 }
    });
  }
  St();
}
zt(["click"]);
var Sv = /* @__PURE__ */ A('<p class="quiet svelte-1aecffl"> </p>'), Mv = /* @__PURE__ */ A("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), Ev = /* @__PURE__ */ A('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Tv(t, e) {
  kt(e, !0);
  let r = /* @__PURE__ */ re(null), a = /* @__PURE__ */ re("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ re(Et(localStorage.getItem(s)));
  const l = /* @__PURE__ */ Y(() => n(r)?.batch ?? null), i = /* @__PURE__ */ Y(() => !n(l) || n(l).phase === "done" && n(o) === n(l).created_at ? "start" : n(l).phase);
  async function c() {
    try {
      x(r, await qn.status(), !0), x(a, "");
    } catch (m) {
      x(a, m.message, !0);
    }
  }
  async function d(m) {
    try {
      await m(), await c();
    } catch (b) {
      await c(), x(a, b.message, !0);
    }
  }
  Rt(() => {
    const m = { scan: "Looking for photos", add: "Adding photos" }[n(r)?.running], b = { review: "Ready to review", done: "Photos added" }[n(i)];
    document.title = m ? `${m}…` : b ?? "Add photos";
  }), gn(() => {
    let m = 0;
    const b = async () => {
      (n(r) === null || n(r).running || !n(a)) && await c(), m = setTimeout(b, n(r)?.running ? 600 : 5e3);
    };
    return b(), () => clearTimeout(m);
  });
  function u() {
    x(o, n(l).created_at, !0), localStorage.setItem(s, n(o));
  }
  var h = Ln(), v = Ve(h);
  {
    var g = (m) => {
      {
        let b = /* @__PURE__ */ Y(() => n(r).error || n(a));
        lv(m, {
          get batch() {
            return n(l);
          },
          onadd: () => d(qn.add),
          oncancel: () => d(qn.drop),
          get error() {
            return n(b);
          }
        });
      }
    }, y = (m) => {
      var b = Ev(), S = Ve(b);
      Fl(S, {});
      var M = p(S, 2), R = f(M);
      {
        var z = (L) => {
          var E = Sv(), N = f(E);
          H(() => q(N, n(a) || "Loading…")), k(L, E);
        }, C = (L) => {
          var E = Mv();
          k(L, E);
        }, B = (L) => {
          {
            let E = /* @__PURE__ */ Y(() => n(a) || n(r).error);
            fv(L, {
              onscan: (N) => d(() => qn.scan(N)),
              get error() {
                return n(E);
              }
            });
          }
        }, U = (L) => {
          fh(L, {
            get batch() {
              return n(l);
            },
            onread: u
          });
        }, O = (L) => {
          {
            let E = /* @__PURE__ */ Y(() => n(i) === "start" ? null : n(l)), N = /* @__PURE__ */ Y(() => n(a) || n(r).error);
            kv(L, {
              get batch() {
                return n(E);
              },
              get running() {
                return n(r).running;
              },
              get error() {
                return n(N);
              },
              onstop: () => d(qn.stop),
              oncontinue: () => d(() => n(i) === "adding" ? qn.add() : qn.scan()),
              oncancel: () => d(qn.drop)
            });
          }
        };
        $(R, (L) => {
          n(r) === null ? L(z) : n(r).ready ? n(i) === "start" && n(r).running !== "scan" ? L(B, 2) : n(i) === "done" && !n(r).running ? L(U, 3) : L(O, -1) : L(C, 1);
        });
      }
      k(m, b);
    };
    $(v, (m) => {
      n(i) === "review" && !n(r).running ? m(g) : m(y, -1);
    });
  }
  k(t, h), St();
}
class Av {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(e, r) {
    this.#e = e, this.#n = _c(r);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const Rv = /\(.+\)/, Pv = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class zv extends Av {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(e, r) {
    let a = Rv.test(e) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    e.split(/[\s,]+/).some((o) => Pv.has(o.trim())) ? e : `(${e})`;
    const s = window.matchMedia(a);
    super(
      () => s.matches,
      (o) => Zd(s, "change", o)
    );
  }
}
const Da = "G:\\photos", pi = [
  {
    id: 0,
    name: "no_image_content",
    title: "Excluded so far",
    blurb: "What each exclude rule takes out. Delete a rule to undo it.",
    sheet: !1,
    rule: !1,
    heading: ["rule", ""],
    picker: "By rule",
    toRule: () => null
  },
  {
    id: 1,
    name: "containers",
    title: "Folder names",
    blurb: "Apps and tools fill folders such as caches and downloaded packages. A rule here matches every folder with that name.",
    heading: ["folder name", "folders"],
    // The leaderboard is the survey-time rollup over the WHOLE inventory and
    // does not move as you type. Re-costing it live is 1.9-3.2 s because the
    // top 50 segments span 1,953,553 of the 2,894,845 rows in the segment
    // index, so it is offered as a button and never as a default.
    relive: "Count only what is still kept",
    picker: "Folders by name",
    prompt: "Pick a folder name",
    toRule: (t) => ({ column: "dir_segment", op: "=", value: t.key })
  },
  {
    id: 2,
    name: "file_type",
    title: "File type",
    blurb: "Every file type you are still keeping.",
    heading: ["extension", ""],
    label: (t) => t.key === "" ? "(no extension)" : t.key,
    picker: "File types",
    prompt: "Pick a file type",
    toRule: (t) => ({ column: "ext", op: "=", value: t.key })
  },
  {
    id: 3,
    name: "dimensions",
    title: "Image size",
    blurb: "Small images are mostly icons and web graphics. Each size includes all the smaller ones.",
    heading: ["long side", ""],
    label: (t) => t.key === "unknown" ? "unknown" : t.key.startsWith(">") ? `over ${t.key.slice(1)} px` : `${t.key.slice(2)} px or less`,
    // Bands are cumulative: one `long_edge <= N` rule takes the smaller ones too.
    picker: "Sizes",
    prompt: "Pick a size",
    toRule: (t) => t.key === "unknown" ? { column: "long_edge", op: "is null", value: null } : t.key === ">1024" ? { column: "long_edge", op: ">", value: 1024 } : { column: "long_edge", op: "<=", value: Number(t.key.replace("<=", "")) }
  },
  {
    id: 4,
    name: "exact_dimensions",
    title: "Exact size",
    blurb: "Screenshots share a few exact sizes, those of your screens and phones.",
    heading: ["width x height", ""],
    picker: "Exact sizes",
    prompt: "Pick a size",
    toRule: (t) => ({ column: "dims", op: "=", value: t.key })
  },
  {
    id: 5,
    name: "camera",
    title: "Camera information",
    blurb: "Sorts files by whether they say which camera took them. No rule is saved here, because messaging apps remove that information.",
    rule: !1,
    heading: ["camera", ""],
    label: (t) => t.key === "exif camera" ? "with camera info" : "without camera info",
    // No saved rule, but the rows still route into the sheet: that is the
    // ordering this screen exists to provide.
    picker: "Camera information",
    prompt: "Pick with or without",
    toRule: (t) => ({
      column: "camera",
      op: "=",
      value: t.key === "exif camera" ? 1 : 0
    })
  },
  {
    id: 6,
    name: "source_folder",
    title: "Source folder",
    blurb: "Your top folders, then the folders inside each one.",
    heading: ["folder", ""],
    drill: !0,
    picker: "Folders",
    prompt: "Pick a folder",
    toRule: (t, e) => ({
      column: "dir_under",
      op: "=",
      value: e ? `${Da}\\${e}\\${t.key}` : `${Da}\\${t.key}`
    })
  },
  {
    id: 7,
    name: "undecided",
    title: "Everything still undecided",
    blurb: "Everything your rules still keep, as thumbnails. Look through it before you apply.",
    table: !1,
    heading: [],
    toRule: () => null
  },
  {
    id: 8,
    name: "directory_tree",
    title: "Folder tree",
    blurb: "Folders that still hold kept files, biggest first. Excluding one takes its subfolders too.",
    // The tree is this screen's picker, so there is no aggregate table and the
    // contact sheet waits for a folder to be clicked rather than paging the
    // whole remainder the way screen 7 does.
    table: !1,
    tree: !0,
    heading: [],
    // Whatever the tree hands back is already the lowercased form a `dir_under`
    // rule stores, so the row's own path is the value unchanged.
    picker: "Folder tree",
    prompt: "Pick a folder",
    toRule: (t) => ({ column: "dir_under", op: "=", value: t.key })
  }
];
function cu(t) {
  const e = Math.max(t.lastIndexOf("\\"), t.lastIndexOf("/"));
  if (e <= 0) return "";
  const r = t.slice(0, e), a = Da.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function jl(t, e) {
  const r = e.toLowerCase();
  return t.some((a) => r === a || r.startsWith(a + "\\"));
}
function Cv(t) {
  return t ? t.op === "is null" ? `${t.column} is null` : `${t.column} ${t.op} ${JSON.stringify(t.value)}` : "everything still kept";
}
const mi = { width: "wide", height: "tall", long_edge: "on the long side" };
function io(t) {
  const { column: e, op: r, value: a } = t;
  if (e in mi)
    return r === "is null" ? "Files with no known size" : `Images ${r === "<=" ? `${a} px or less` : r === ">" ? `over ${a} px` : `${a} px`} ${mi[e]}`;
  if (r === "is null") return "Files of unknown kind";
  const s = Array.isArray(a) ? a.join(", ") : a;
  return e === "dir_segment" ? `Every folder named “${a}”` : e === "dir_under" ? `Everything in ${a}` : e === "ext" ? a === "" ? "Files with no extension" : `All ${s} files` : e === "root" ? `Everything in the top folder ${s}` : e === "kind" ? `Files of kind ${s}` : e === "dims" ? `Images exactly ${a}` : Number(a) ? "Files with camera info" : "Files without camera info";
}
function Ov(t, e) {
  return typeof t == "string" && typeof e == "string" ? t.toLowerCase() === e.toLowerCase() : t === e;
}
function uu(t, e) {
  if (!e) return null;
  const r = t.find(
    (a) => a.term && a.term.column === e.column && a.term.op === e.op && Ov(a.term.value, e.value)
  );
  return r ? r.decision : null;
}
const Bs = (t, e = Pt, r = Pt, a = Pt, s = Pt) => {
  var o = Lv(), l = f(o), i = f(l), c = p(l, 2), d = f(c), u = f(d), h = p(d, 2), v = f(h);
  H(
    (g, y) => {
      je(l, 1, yo(e()), "svelte-1vgp6n7"), q(i, r()), q(u, g), q(v, y);
    },
    [
      () => a() === void 0 ? "…" : vt(a()),
      () => a() === void 0 ? "" : In(s())
    ]
  ), k(t, o);
};
var Lv = /* @__PURE__ */ A('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), Nv = /* @__PURE__ */ A('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function Iv(t, e) {
  kt(e, !0);
  let r = ae(e, "counts", 3, null), a = ae(e, "files", 3, null), s = ae(e, "filesAt", 3, null), o = ae(e, "stale", 3, !1), l = ae(e, "busy", 3, !1);
  const i = /* @__PURE__ */ Y(() => a() === "loading");
  var c = Nv(), d = f(c);
  let u;
  var h = p(f(d), 2), v = f(h);
  Bs(v, () => "keep", () => "Kept", () => r()?.kept_paths, () => r()?.kept_bytes);
  var g = p(v, 2);
  Bs(g, () => "drop", () => "Excluded", () => r()?.excluded_paths, () => r()?.excluded_bytes);
  var y = p(d, 2), m = p(f(y), 2), b = f(m);
  let S;
  var M = f(b);
  Bs(M, () => "keep", () => "Kept", () => a()?.kept_files, () => a()?.kept_bytes);
  var R = p(M, 2);
  Bs(R, () => "drop", () => "Excluded", () => a()?.excluded_files, () => a()?.excluded_bytes);
  var z = p(b, 2), C = f(z), B = p(m, 2);
  let U;
  var O = f(B);
  {
    var L = (W) => {
      var D = Jt("This can take half a minute.");
      k(W, D);
    }, E = (W) => {
      var D = Jt("Rules changed since this count. Recounting can take half a minute.");
      k(W, D);
    }, N = (W) => {
      var D = Jt();
      H(() => q(D, `Saved rules only, counted at ${s() ?? ""}.`)), k(W, D);
    }, I = (W) => {
      var D = Jt("Not counted yet.");
      k(W, D);
    };
    $(O, (W) => {
      n(i) ? W(L) : o() ? W(E, 1) : a() ? W(N, 2) : W(I, -1);
    });
  }
  H(() => {
    u = je(d, 1, "svelte-1vgp6n7", null, u, { busy: l() }), S = je(b, 1, "svelte-1vgp6n7", null, S, { outdated: o() || n(i) }), z.disabled = n(i), q(C, n(i) ? "Counting…" : "Recount"), U = je(B, 1, "svelte-1vgp6n7", null, U, { stale: o() });
  }), Q("click", z, function(...W) {
    e.onfiles?.apply(this, W);
  }), k(t, c), St();
}
zt(["click"]);
function du(t, e) {
  const r = ({ options: a }) => a.length > 1 || a.length === 1 && a[0].count < t.total;
  return (t?.dimensions ?? []).filter(
    (a) => r(a) || e[a.name]?.length
  );
}
function Dv(t, e, r) {
  const a = e[t.name] ?? [];
  return t.one && !a.length ? r === t.options[0]?.value : a.includes(r);
}
function Fv(t, e, r) {
  if (t.one) return r === t.options[0].value ? [] : [r];
  const a = e[t.name] ?? [];
  return a.includes(r) ? a.filter((s) => s !== r) : [...a, r];
}
function fu(t, e) {
  return t.flatMap(
    (r) => (e[r.name] ?? []).map((a) => ({
      dimension: r.name,
      value: a,
      title: r.title,
      label: r.options.find((s) => s.value === a)?.label ?? String(a)
    }))
  );
}
const Xs = [768, 1536], jv = 0.9, mn = globalThis.document?.documentElement.dataset.hosted !== void 0, Ea = (t, e = mn) => e ? `/p/384/${t}` : `/t/${t}.webp`, bi = (t, e = mn) => e ? `/p/160/${t}` : `/t/${t}.webp`, ta = (t) => Xs.find((e) => t * jv <= e) ?? Xs[Xs.length - 1], co = (t, e = 1 / 0, r = mn) => r ? `/p/${ta(e)}/${t}` : `/${ta(e) === Xs[0] ? "m" : "d"}/${t}.webp`;
let _i = "";
var Bv = /* @__PURE__ */ A('<span class="badge"> </span>'), qv = /* @__PURE__ */ A('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), Hv = /* @__PURE__ */ A('<button class="link">Name people</button>'), Yv = /* @__PURE__ */ A('<button class="link">Clear</button>'), Uv = /* @__PURE__ */ A('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), Kv = /* @__PURE__ */ A('<span class="n"> </span>'), Wv = /* @__PURE__ */ A('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), Gv = /* @__PURE__ */ A('<p class="quiet svelte-19tg5h7"> </p>'), Vv = /* @__PURE__ */ A('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), Xv = /* @__PURE__ */ A('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function hu(t, e) {
  kt(e, !0);
  let r = ae(e, "dimensions", 19, () => []), a = ae(e, "filters", 19, () => ({})), s = ae(e, "onfilter", 3, () => {
  });
  const o = 20, l = {
    kind: 0,
    year: 1,
    month: 1,
    taste: 2,
    person: 2,
    people: 2,
    camera: 3,
    lens: 3,
    ext: 3,
    root: 3,
    orient: 4,
    res: 4,
    size: 4,
    gps: 5,
    pair: 5,
    dup: 5,
    dated: 5
  }, i = (z) => {
    const [C, B] = [
      l[r()[z - 1]?.name],
      l[r()[z].name]
    ];
    return C !== void 0 && B !== void 0 && C !== B;
  };
  let c = /* @__PURE__ */ re(Et(_i)), d = /* @__PURE__ */ re("");
  const u = (z) => a()[z] ?? [], h = /* @__PURE__ */ Y(() => r().find((z) => z.name === n(c)) ?? r().find((z) => u(z.name).length > 0) ?? r().find(({ one: z, options: C }) => !z && C.length > 3) ?? // a list worth a look
  r()[0]), v = /* @__PURE__ */ Y(() => n(d).trim().toLowerCase().split(/\s+/)), g = /* @__PURE__ */ Y(() => (n(h)?.options ?? []).filter((z) => n(v).every((C) => z.label.toLowerCase().includes(C))));
  function y(z) {
    x(c, _i = z, !0), x(d, "");
  }
  function m(z) {
    z.key !== "Escape" || !n(d) || (z.preventDefault(), z.stopPropagation(), x(d, ""));
  }
  var b = Xv(), S = f(b);
  gt(S, 23, r, (z) => z.name, (z, C, B, U) => {
    const O = /* @__PURE__ */ Y(() => u(n(C).name).length);
    var L = qv();
    let E;
    var N = f(L), I = f(N), W = p(N, 2);
    {
      var D = (de) => {
        var ee = Bv(), ne = f(ee);
        H(() => q(ne, n(O))), k(de, ee);
      };
      $(W, (de) => {
        n(O) && de(D);
      });
    }
    H(
      (de) => {
        E = je(L, 1, "item kind svelte-19tg5h7", null, E, de), fe(L, "aria-selected", n(C) === n(h)), fe(L, "data-current", n(C) === n(h)), q(I, n(C).title);
      },
      [
        () => ({
          here: n(C) === n(h),
          starts: i(n(B))
        })
      ]
    ), Q("click", L, () => y(n(C).name)), k(z, L);
  });
  var M = p(S, 2);
  {
    var R = (z) => {
      var C = Vv(), B = f(C), U = f(B), O = f(U), L = p(U, 2);
      {
        var E = (ne) => {
          var G = Hv();
          Q("click", G, () => location.assign("/people")), k(ne, G);
        };
        $(L, (ne) => {
          n(h).name === "person" && !mn && ne(E);
        });
      }
      var N = p(L, 2);
      {
        var I = (ne) => {
          var G = Yv();
          Q("click", G, () => s()(n(h).name, [])), k(ne, G);
        }, W = /* @__PURE__ */ Y(() => u(n(h).name).length);
        $(N, (ne) => {
          n(W) && ne(I);
        });
      }
      var D = p(B, 2);
      {
        var de = (ne) => {
          var G = Uv();
          H(() => fe(G, "aria-label", `Search ${n(h).title ?? ""}`)), Q("keydown", G, m), ps(G, () => n(d), (xe) => x(d, xe)), k(ne, G);
        };
        $(D, (ne) => {
          n(h).options.length > o && ne(de);
        });
      }
      var ee = p(D, 2);
      gt(
        ee,
        21,
        () => n(g),
        (ne) => ne.value,
        (ne, G) => {
          const xe = /* @__PURE__ */ Y(() => Dv(n(h), a(), n(G).value));
          var he = Wv();
          let ge;
          var ie = f(he), te = p(ie, 2), Se = f(te), Ee = p(te, 2);
          {
            var we = (ke) => {
              var Ce = Kv(), Fe = f(Ce);
              H((ve) => q(Fe, ve), [() => vt(n(G).count)]), k(ke, Ce);
            };
            $(Ee, (ke) => {
              n(G).count !== null && ke(we);
            });
          }
          H(() => {
            ge = je(he, 1, "item", null, ge, { on: n(xe) }), fe(he, "role", n(h).one ? "radio" : "checkbox"), fe(he, "aria-checked", n(xe)), fe(he, "title", n(G).label), je(ie, 1, yo(n(h).one ? "tickmark" : "box")), q(Se, n(G).label);
          }), Q("click", he, () => s()(n(h).name, Fv(n(h), a(), n(G).value))), k(ne, he);
        },
        (ne) => {
          var G = Gv(), xe = f(G);
          H((he) => q(xe, he), [
            () => n(d) ? `Nothing matches “${n(d).trim()}”` : "Nothing here"
          ]), k(ne, G);
        }
      ), H(() => {
        fe(C, "aria-label", n(h).title), q(O, n(h).title), fe(ee, "role", n(h).one ? "radiogroup" : null), fe(ee, "aria-label", n(h).one ? n(h).title : null);
      }), k(z, C);
    };
    $(M, (z) => {
      n(h) && z(R);
    });
  }
  k(t, b), St();
}
zt(["click", "keydown"]);
const vu = "photolib.mix";
function Zv(t, e) {
  return t[e.name] ?? e.start;
}
function Jv(t, e, r) {
  const { [e.name]: a, ...s } = t;
  return r === e.start ? s : { ...s, [e.name]: r };
}
function gu(t) {
  return Object.keys(t).length > 0;
}
function Qv(t, e) {
  const r = new Set(e.flatMap((a) => a.sliders.map((s) => s.name)));
  return Object.fromEntries(Object.entries(t).filter(([a]) => r.has(a)));
}
function $v(t) {
  const e = Object.keys(t).sort().map((r) => `${r}:${t[r]}`);
  return e.length ? e.join(",") : void 0;
}
function eg(t, e = Math.random) {
  const r = t.filter((s) => s.style), a = {};
  for (const s of t)
    s.name === "insta" && (a.insta = 0), s.name === "quality" && (a.quality = 100);
  for (let s = e() < 0.5 ? 2 : 3; s > 0 && r.length; s--) {
    const [o] = r.splice(Math.floor(e() * r.length), 1);
    a[o.name] = 40 + 5 * Math.floor(e() * 13);
  }
  return a;
}
function tg() {
  try {
    const t = JSON.parse(localStorage.getItem(vu) ?? "{}"), e = Object.entries(t ?? {}).filter(([, r]) => Number.isInteger(r));
    return Object.fromEntries(e);
  } catch {
    return {};
  }
}
function ng(t) {
  try {
    localStorage.setItem(vu, JSON.stringify(t));
  } catch {
  }
  return t;
}
var rg = /* @__PURE__ */ A('<button class="link">Reset</button>'), ag = /* @__PURE__ */ A('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), sg = /* @__PURE__ */ A('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), og = /* @__PURE__ */ A('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function pu(t, e) {
  kt(e, !0);
  let r = ae(e, "groups", 19, () => []), a = ae(e, "mix", 19, () => ({})), s = ae(e, "onmix", 3, () => {
  }), o = /* @__PURE__ */ re(Et({ ...a() }));
  const l = Jc((S) => s()(S), 220);
  Sf(() => l.now(Gl(n(o))));
  const i = /* @__PURE__ */ Y(() => r().flatMap((S) => S.sliders));
  function c(S, M) {
    x(o, Jv(n(o), S, M), !0), l(Gl(n(o)));
  }
  function d(S) {
    x(o, S, !0), l.now(S);
  }
  var u = og(), h = f(u), v = p(f(h), 2), g = p(v, 2);
  {
    var y = (S) => {
      var M = rg();
      Q("click", M, () => d({})), k(S, M);
    }, m = /* @__PURE__ */ Y(() => gu(n(o)));
    $(g, (S) => {
      n(m) && S(y);
    });
  }
  var b = p(h, 2);
  gt(b, 21, r, (S) => S.title, (S, M) => {
    var R = sg(), z = f(R), C = f(z), B = p(z, 2);
    gt(B, 17, () => n(M).sliders, (U) => U.name, (U, O) => {
      const L = /* @__PURE__ */ Y(() => Zv(n(o), n(O)));
      var E = ag();
      let N;
      var I = f(E), W = f(I), D = p(I, 2);
      let de;
      var ee = f(D);
      H(
        (ne) => {
          fe(E, "title", n(O).about), N = je(E, 1, "svelte-1t49skv", null, N, { moved: n(O).name in n(o) }), q(W, n(O).label), de = It(D, "", de, { "--at": (n(L) + 100) / 200 }), Mr(ee, n(L)), fe(ee, "aria-label", n(O).label), fe(ee, "aria-valuetext", ne);
        },
        [
          () => n(L) === 0 ? "Not counted" : `${Math.abs(n(L))}% ${n(L) < 0 ? "less" : "more"}`
        ]
      ), Q("input", ee, (ne) => c(n(O), ne.currentTarget.valueAsNumber)), Q("dblclick", ee, () => c(n(O), n(O).start)), k(U, E);
    }), H(() => q(C, n(M).title)), k(S, R);
  }), Q("click", v, () => d(eg(n(i)))), k(t, u), St();
}
zt(["click", "input", "dblclick"]);
var lg = /* @__PURE__ */ A('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function as(t, e) {
  kt(e, !0);
  let r = ae(e, "left", 3, 0), a = /* @__PURE__ */ re(null);
  gn(() => {
    const i = n(a).querySelector('[data-item][data-current="true"]') ?? n(a).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = lg();
  let o;
  var l = f(s);
  Ss(l, () => e.children), wn(s, (i) => x(a, i), () => n(a)), nn(s, (i) => rn?.(i)), H(() => {
    fe(s, "aria-label", e.label), o = It(s, "", o, { left: `${r() ?? ""}px`, width: `${e.width ?? ""}px` });
  }), Q("keydown", s, function(...i) {
    Nl?.apply(this, i);
  }), nr(1, s, () => oo, () => ({ duration: 180 })), nr(2, s, () => oo, () => ({ duration: 110 })), k(t, s), St();
}
zt(["keydown"]);
var ig = /* @__PURE__ */ A('<button role="radio" data-item=""> </button>'), cg = /* @__PURE__ */ A('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), ug = /* @__PURE__ */ A('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), dg = /* @__PURE__ */ A("<!> <!>", 1), fg = /* @__PURE__ */ A('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), hg = /* @__PURE__ */ A('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function mu(t, e) {
  kt(e, !0);
  let r = ae(e, "offered", 3, null), a = ae(e, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = ae(e, "none", 3, !1), o = ae(e, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ Y(() => r()?.levels ?? []), i = /* @__PURE__ */ Y(() => e.stacking.level ?? r()?.default);
  let c = /* @__PURE__ */ re(null);
  function d(R) {
    const z = { ...e.stacking, ...R };
    a().photos > 0 ? x(c, z, !0) : o()(z);
  }
  function u(R) {
    R !== n(i) && d({ level: R === r().default ? null : R });
  }
  var h = hg(), v = f(h), g = p(f(v), 2);
  let y;
  var m = p(v, 2);
  {
    var b = (R) => {
      var z = dg(), C = Ve(z);
      {
        var B = (L) => {
          var E = cg(), N = p(f(E), 2);
          gt(N, 21, () => n(l), (D) => D.value, (D, de) => {
            var ee = ig();
            let ne;
            var G = f(ee);
            H(() => {
              ne = je(ee, 1, "segment", null, ne, { on: n(de).value === n(i) }), fe(ee, "aria-checked", n(de).value === n(i)), q(G, n(de).label);
            }), Q("click", ee, () => u(n(de).value)), k(D, ee);
          });
          var I = p(N, 2), W = f(I);
          H((D) => q(W, D), [
            () => n(l).find((D) => D.value === n(i))?.hint ?? ""
          ]), k(L, E);
        };
        $(C, (L) => {
          n(l).length && L(B);
        });
      }
      var U = p(C, 2);
      {
        var O = (L) => {
          var E = ug();
          k(L, E);
        };
        $(U, (L) => {
          s() && L(O);
        });
      }
      k(R, z);
    };
    $(m, (R) => {
      e.stacking.on && R(b);
    });
  }
  var S = p(m, 2);
  {
    var M = (R) => {
      var z = fg(), C = f(z), B = f(C), U = p(C, 2), O = f(U), L = p(O, 2);
      H(
        (E) => q(B, `This clears your selection of ${E ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => vt(a().photos)]
      ), Q("click", O, () => x(c, null)), Q("click", L, () => {
        const E = n(c);
        x(c, null), o()(E);
      }), k(R, z);
    };
    $(S, (R) => {
      n(c) && R(M);
    });
  }
  H(() => {
    fe(v, "aria-checked", e.stacking.on), y = je(g, 1, "switch", null, y, { on: e.stacking.on });
  }), Q("click", v, () => d({ on: !e.stacking.on })), k(t, h), St();
}
zt(["click"]);
const tn = 4, Ha = 220, bu = 380, uo = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, wi = 384, vg = 0.9;
function gg(t, e, r, a) {
  return t.w && t.h && Math.max(t.w, t.h) <= wi ? !1 : Math.max(e, r) * a >= wi * vg;
}
const pg = 3;
function _u(t, e) {
  const r = (e.m?.length ?? 1) - 1;
  return (uo[t]?.steps.slice(0, Math.max(0, r)) ?? []).reduce((s, o) => s + o, 0);
}
function So(t) {
  return !t.w || !t.h || t.w <= 0 || t.h <= 0 ? 1 : Math.min(Math.max(t.w / t.h, 0.2), 5);
}
const Bl = 28, gl = 34, mg = 24, fo = 28, wu = 14, yi = 6, bg = 2, _g = 0.375, wg = 0.95, yg = 2e-3, xg = 0.01, kg = 0.12, Sg = 960, Mg = 0.02, Eg = 800, Tg = 640, Ag = 1.5, Rg = 3, ql = 8;
function Tr(t, e, r) {
  let a = t[e].d ?? "";
  for (let s = e + 1; r && s <= e + ql && s < t.length; s++) {
    const o = t[s].d ?? "";
    (r === "newest" ? o > a : o < a) && (a = o);
  }
  return a || null;
}
const xi = 2 ** 20;
function Pg(t, e, r, a, s, o) {
  const l = new Float64Array(t.length - e + 1), i = new Float64Array(l.length), c = new Int32Array(l.length);
  let d = s && e > 0 ? Tr(t, e - 1, s) : void 0;
  for (let h = e; h < t.length; h++) {
    const v = Math.round(So(t[h]) * xi) / xi, g = s ? Tr(t, h, s) : d;
    l[h - e + 1] = l[h - e] + v, i[h - e + 1] = i[h - e] + v * _u(a, t[h]), c[h - e + 1] = c[h - e] + (g === d ? 0 : 1), d = g;
  }
  const u = (h, v) => c[v - e] - c[h - e];
  return {
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (h, v) => l[v - e] - l[h - e],
    /** How many days start from `a` up to `b`. */
    started: u,
    /** Whether a day starts at `at`. Without an `order` the sheet is all one. */
    starts: (h) => u(h, h + 1) > 0,
    /** `a` up to `b` on one row: the height that fills it. */
    fill(h, v) {
      const g = u(h + 1, v), y = o ? (fo + tn) * u(h, v) + wu * g : (Bl - tn) * g;
      return (r - tn * (v - h - 1) - y + i[v - e] - i[h - e]) / (l[v - e] - l[h - e]);
    }
  };
}
function zg(t, e, r, a, s, { fill: o, starts: l, started: i }) {
  const c = e - t, d = new Uint8Array(c);
  for (let m = t, b; m < e; m = b) {
    for (b = m + 1; b < e && !l(b); ) b++;
    (s || !l(m) || o(m, b) < r * wg) && d.fill(1, m - t, b - t);
  }
  const u = (m) => m === t || m === e || l(m) || d[m - t] === 1, h = new Float64Array(c + 1).fill(1 / 0), v = new Int32Array(c + 1), g = new Uint8Array(c + 1);
  h[0] = 0;
  for (let m = t + 1; m <= e; m++) {
    if (!u(m)) continue;
    const b = m === e ? a : l(m), S = d[m - 1 - t];
    for (let M = m - 1; M >= t && !(d[M - t] !== S || S && !s && i(M + 1, m)); M--) {
      if (!u(M)) continue;
      const R = o(M, m);
      let z = Math.log(R / r) ** 2;
      if (R < r && z >= h[m - t]) break;
      let C = 0;
      if (R > r) {
        const U = yg + (b ? xg : kg) * (1 - r / R);
        m === e && !a ? z = 0 : !s && U < z && ([z, C] = [U, 1]);
      }
      s && !l(M) && i(M + 1, m) && (z += Mg);
      const B = h[M - t] + z;
      B < h[m - t] && (h[m - t] = B, v[m - t] = M, g[m - t] = C);
    }
  }
  const y = [];
  for (let m = e; m > t; m = y[0].from) {
    const b = v[m - t];
    y.unshift({ from: b, to: m, height: o(b, m), short: g[m - t] === 1 });
  }
  return y;
}
function Cg(t, e, r, a, s, o, l, i, c) {
  const d = a || !l ? t.length : t.length - ql, u = Pg(t, e, r, o, l, i), h = r <= Tg && c >= bu, v = h ? r * Ag : c / (1 + _g * c / r), g = h ? r * Rg : Eg, y = r <= Sg;
  let m = e, b = e;
  for (; m < d; ) {
    for (; b < d && u.wide(m, b) * v < r * yi; ) b++;
    const S = u.wide(m, b) * v < r * yi;
    if (S && !a) break;
    const M = zg(m, b, v, S, y, u);
    S || (M.length = Math.max(1, M.length - bg));
    for (const R of M) {
      const z = R.short || R.height > g;
      s(R.from, R.to, Math.round(z ? v : R.height), z), m = R.to;
    }
  }
  return m;
}
function Zs(t, e, r, a, s, o, l = null, i = !1, c = Ha) {
  const d = t[t.length - 1];
  let u = d ? d.top + d.height + tn : 0;
  return Cg(e, r, a, s, (v, g, y, m = !1) => {
    const b = [];
    for (let M = v; l && M < g; M++) {
      const R = Tr(e, M, l), z = M > 0 ? Tr(e, M - 1, l) : void 0;
      R !== z && b.push({ at: M, day: R, month: z === void 0 || R?.slice(0, 7) !== z?.slice(0, 7) });
    }
    const S = b.length && !i ? gl + (v > 0 ? mg : 0) : 0;
    t.push({ top: u + S, height: y, from: v, to: g, lead: S, loose: m, days: b, beside: i }), u += S + y + tn;
  }, o, l, i, c);
}
function Pr(t, e, r, a) {
  const s = [];
  let o = 0;
  for (let l = t.from; l < t.to; l++) {
    t.days?.some((u) => u.at === l) && (t.beside ? o += fo + tn + (l > t.from ? wu : 0) : l > t.from && (o += Bl - tn));
    const i = _u(a, e[l]), c = Math.round(So(e[l]) * (t.height - i)), d = l === t.to - 1 && !t.loose && o + c > r * 0.8 ? r - o : c;
    s.push({ index: l, x: o, w: d, dy: i }), o += d + tn;
  }
  return s;
}
function qo(t, e, r, a) {
  if (!t.days.length) return [];
  const s = Pr(t, e, r, a);
  return t.beside ? t.days.map((o, l) => {
    const i = s[o.at - t.from].x - tn - fo;
    return { ...o, beside: !0, leads: l === 0, x: i, w: fo, top: t.top, height: t.height };
  }) : t.days.map((o, l) => {
    const i = s[o.at - t.from], c = t.days[l + 1], d = c ? s[c.at - t.from].x - Bl / 2 : r;
    return { ...o, x: i.x, w: d - i.x, top: t.top - gl, height: gl };
  });
}
function Og(t, e) {
  const r = (t.m ?? []).filter((a) => a.id !== t.id);
  return r.length <= e ? r : Array.from({ length: e }, (a, s) => r[Math.floor((s + 0.5) * r.length / e)]);
}
function pl(t, e) {
  return uo[t] ? Og(e, uo[t].steps.length) : [];
}
function Hl(t, e, r, a) {
  const { steps: s, lean: o } = uo[t], l = Math.min(o, r * 0.1 / s.reduce((c, d) => c + d, 0));
  let i = 0;
  return s.slice(0, e).map((c, d) => {
    i += c;
    const u = 1 - 2 * i * l / r, h = (v) => ({ y: -v - a * (1 - u) / 2, s: u });
    return { rest: h(i), open: h(i + pg * (d + 1) / e) };
  });
}
function Ho(t, e, r, a, s) {
  const o = _n(t, a.top, a.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = t[i];
    if (!(c.top > a.bottom || c.top + c.height < a.top))
      for (const d of Pr(c, e, r, s))
        c.top + d.dy > a.bottom || d.x <= a.right && d.x + d.w >= a.left && l.push(d.index);
  }
  return l;
}
function _n(t, e, r) {
  if (!t.length) return null;
  let a = 0, s = t.length - 1;
  for (; a < s; ) {
    const l = a + s >> 1;
    t[l].top + t[l].height < e ? a = l + 1 : s = l;
  }
  const o = a;
  for (s = t.length - 1; a < s; ) {
    const l = a + s + 1 >> 1;
    t[l].top <= r ? a = l : s = l - 1;
  }
  return [o, Math.max(o, a)];
}
const Fa = [95, 125, 165, Ha, 290, bu], Yl = Fa.flatMap((t, e) => e ? [Math.round(Math.sqrt(Fa[e - 1] * t)), t] : [t]);
function Pa(t) {
  const e = (r) => Math.abs(Math.log(r / t));
  return Yl.reduce((r, a) => e(a) < e(r) ? a : r);
}
const ms = Fa[0], Ul = Fa[Fa.length - 1], yu = "photos.zoom";
function hs(t, e, r = Fa) {
  const a = Pa(t);
  return (e > 0 ? r.find((s) => s > a) : r.filter((s) => s < a).at(-1)) ?? null;
}
function xu(t) {
  return 100 * Math.log(t / ms) / Math.log(Ul / ms);
}
function ku(t) {
  return Math.round(ms * (Ul / ms) ** (t / 100));
}
function Lg() {
  const t = Number(localStorage.getItem(yu));
  return t >= ms && t <= Ul ? t : Ha;
}
function Ng(t) {
  return localStorage.setItem(yu, String(t)), t;
}
var Ig = /* @__PURE__ */ A('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), Dg = /* @__PURE__ */ A('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function ki(t, e) {
  kt(e, !0);
  const r = (h, v = Pt, g = Pt, y = Pt, m = Pt, b = Pt, S = Pt, M = Pt, R = Pt) => {
    const z = /* @__PURE__ */ Y(() => hs(e.size, v()));
    var C = Ig(), B = f(C), U = f(B);
    H(() => {
      fe(C, "title", y()), fe(C, "aria-label", g()), fe(C, "aria-disabled", n(z) === null), fe(U, "x", m()), fe(U, "y", b()), fe(U, "width", S()), fe(U, "height", M()), fe(U, "rx", R());
    }), Q("click", C, () => n(z) !== null && e.onzoom(n(z))), k(h, C);
  }, a = /* @__PURE__ */ Y(() => xu(e.size));
  function s(h) {
    const v = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[h.key];
    if (!v) return;
    h.preventDefault();
    const g = hs(e.size, v, Yl);
    g !== null && e.onzoom(g);
  }
  var o = Dg(), l = f(o);
  r(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = p(l, 2);
  let c;
  var d = p(f(i), 6), u = p(i, 2);
  r(u, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), H(
    (h) => {
      c = It(i, "", c, { "--at": n(a) / 100 }), fe(d, "aria-valuetext", `${h ?? ""} pixels tall`), Mr(d, n(a));
    },
    [() => Pa(e.size)]
  ), Q("keydown", d, s), Q("input", d, (h) => e.onzoom(ku(h.currentTarget.valueAsNumber))), k(t, o), St();
}
zt(["click", "keydown", "input"]);
var Fg = /* @__PURE__ */ A('<span class="badge"> </span>'), jg = /* @__PURE__ */ A("Filters<!>", 1), Bg = /* @__PURE__ */ A('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), qg = /* @__PURE__ */ A('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Hg = /* @__PURE__ */ A('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), Yg = /* @__PURE__ */ A('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Ug = /* @__PURE__ */ A('<button class="link svelte-zne36e">Clear all</button>'), Kg = /* @__PURE__ */ A("<div><!> <!></div>"), Wg = /* @__PURE__ */ A('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), Gg = /* @__PURE__ */ A('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Vg = /* @__PURE__ */ A('<button role="radio" data-item=""> </button>'), Xg = /* @__PURE__ */ A('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), Zg = /* @__PURE__ */ A('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), Jg = /* @__PURE__ */ A('<button class="item" data-item=""><span class="name">Sign out</span></button>'), Qg = /* @__PURE__ */ A('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button>', 1), $g = /* @__PURE__ */ A('<div class="sorts svelte-zne36e" data-col=""><!></div>'), ep = /* @__PURE__ */ A('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), tp = /* @__PURE__ */ A('<button class="menu go">Stack these</button>'), np = /* @__PURE__ */ A('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), rp = /* @__PURE__ */ A('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), ap = /* @__PURE__ */ A('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), sp = /* @__PURE__ */ A('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function op(t, e) {
  kt(e, !0);
  const r = (V, pe = Pt, Ye) => {
    let Ze = /* @__PURE__ */ ws(() => wl(Ye?.(), !1));
    var et = Bg();
    let Oe;
    var Ie = f(et);
    {
      var Ue = (ut) => {
        var pt = Jt();
        H(() => q(pt, n(Ee))), k(ut, pt);
      }, qe = (ut) => {
        var pt = Jt("Style");
        k(ut, pt);
      }, it = (ut) => {
        var pt = jg(), Ot = p(Ve(pt));
        {
          var Lt = (Dt) => {
            var Kt = Fg(), be = f(Kt);
            H(() => q(be, n(we))), k(Dt, Kt);
          };
          $(Ot, (Dt) => {
            n(we) && Dt(Lt);
          });
        }
        k(ut, pt);
      }, mt = (ut) => {
        var pt = Jt();
        H(() => q(pt, i().on ? "Stacks" : "Stacks off")), k(ut, pt);
      };
      $(Ie, (ut) => {
        pe() === "sort" ? ut(Ue) : pe() === "mix" ? ut(qe, 1) : pe() === "filters" ? ut(it, 2) : ut(mt, -1);
      });
    }
    H(() => {
      Oe = je(et, 1, "menu svelte-zne36e", null, Oe, { open: n(ne) === pe(), on: n(Ze) }), fe(et, "aria-expanded", n(ne) === pe());
    }), Q("click", et, (ut) => Be(pe(), ut)), k(V, et);
  };
  let a = ae(e, "facets", 3, null), s = ae(e, "filters", 19, () => ({})), o = ae(e, "sort", 3, "newest"), l = ae(e, "dates", 3, null), i = ae(e, "stacking", 19, () => ({ on: !1, level: null })), c = ae(e, "total", 3, null), d = ae(e, "tiles", 3, null), u = ae(e, "stacked", 3, null), h = ae(e, "loading", 3, !1), v = ae(e, "day", 3, null), g = ae(e, "selecting", 3, !1), y = ae(e, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), m = ae(e, "onfilter", 3, () => {
  }), b = ae(e, "onsort", 3, () => {
  }), S = ae(e, "mixes", 3, null), M = ae(e, "mix", 19, () => ({})), R = ae(e, "onmix", 3, () => {
  }), z = ae(e, "ondates", 3, () => {
  }), C = ae(e, "onstack", 3, () => {
  }), B = ae(e, "onzoom", 3, () => {
  }), U = ae(e, "onclear", 3, () => {
  }), O = ae(e, "onday", 3, () => {
  }), L = ae(e, "onleaveday", 3, () => {
  }), E = ae(e, "onselecting", 3, () => {
  }), N = ae(e, "oncopy", 3, () => {
  }), I = ae(e, "ondeselect", 3, () => {
  }), W = ae(e, "onstackthese", 3, null), D = ae(e, "fixing", 3, !1), de = ae(e, "ontriage", 3, () => {
  }), ee = ae(e, "onsignout", 3, null), ne = /* @__PURE__ */ re(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more"
  ), G = /* @__PURE__ */ re(null), xe = /* @__PURE__ */ re(0), he = /* @__PURE__ */ re(null);
  const ge = /* @__PURE__ */ Y(() => d() ?? c()), ie = /* @__PURE__ */ Y(() => i().on ? u() ?? 0 : 0), te = /* @__PURE__ */ Y(() => du(a(), s())), Se = /* @__PURE__ */ Y(() => a()?.sorts ?? []), Ee = /* @__PURE__ */ Y(() => n(Se).find((V) => V.value === o())?.label ?? o()), we = /* @__PURE__ */ Y(() => Object.values(s()).reduce((V, pe) => V + pe.length, 0)), ke = /* @__PURE__ */ Y(() => fu(n(te), s()));
  function Ce(V) {
    m()(V.dimension, s()[V.dimension].filter((pe) => pe !== V.value));
  }
  let Fe = /* @__PURE__ */ re(!1);
  const ve = /* @__PURE__ */ Y(() => n(ne) === "filters" ? n(Fe) : n(ke).length > 0), Te = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, Z = /* @__PURE__ */ Y(() => Math.min(Te[n(ne)] ?? 0, n(xe))), ce = /* @__PURE__ */ Y(() => Math.max(0, Math.min((n(he)?.offsetLeft ?? 0) - 13, n(xe) - n(Z))));
  function Be(V, pe) {
    x(he, pe.currentTarget, !0), x(Fe, n(ke).length > 0), x(ne, n(ne) === V ? "" : V, !0);
  }
  function ot() {
    x(ne, ""), n(he)?.focus({ preventScroll: !0 });
  }
  function rt(V) {
    V.key === "Escape" && n(ne) && ot();
  }
  function We(V) {
    n(ne) && !V.target.closest(".popover, [aria-haspopup]") && x(ne, "");
  }
  function st(V) {
    n(ne) && !V.target.closest(".popover, [aria-haspopup]") && x(ne, "");
  }
  Rt(() => {
    v()?.day, x(ne, "");
  }), gn(() => {
    const V = new ResizeObserver(([pe]) => {
      const Ye = Math.round(pe.borderBoxSize?.[0]?.blockSize ?? pe.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Ye + "px");
    });
    return V.observe(n(G)), () => {
      V.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var lt = sp();
  Tt("keydown", Qt, rt), Tt("pointerdown", Qt, We), Tt("focusin", Qt, st);
  var at = Ve(lt), ft = f(at), bt = f(ft);
  let Le;
  var Je = f(bt), nt = f(Je), $e = f(nt), Xe = p(nt, 2), Ne = f(Xe), ht = p(Xe, 2);
  {
    var Ct = (V) => {
      var pe = qg(), Ye = p(Ve(pe), 2), Ze = f(Ye), et = p(Ye, 2), Oe = f(et);
      H(
        (Ie) => {
          q(Ze, Ie), q(Oe, n(ie) === 1 ? "stack" : "stacks");
        },
        [() => vt(n(ie))]
      ), k(V, pe);
    };
    $(ht, (V) => {
      n(ie) && V(Ct);
    });
  }
  nn(bt, (V) => rn?.(V));
  var qt = p(ft, 2), J = f(qt);
  let oe;
  var Re = f(J);
  {
    var Ae = (V) => {
      var pe = Hg(), Ye = Ve(pe), Ze = f(Ye), et = p(Ye, 2), Oe = f(et), Ie = p(Oe, 2), Ue = f(Ie), qe = p(Ie, 2), it = p(et, 2), mt = f(it);
      r(mt, () => "stacks", () => !i().on);
      var ut = p(mt, 2);
      ki(ut, {
        get size() {
          return e.size;
        },
        get onzoom() {
          return B();
        }
      });
      var pt = p(ut, 2);
      vl(pt, {}), H(
        (Ot, Lt, Dt) => {
          fe(Oe, "title", Ot), Oe.disabled = !v().previous, q(Ue, Lt), fe(qe, "title", Dt), qe.disabled = !v().next;
        },
        [
          () => v().previous ? Rr(v().previous) : "No earlier photos",
          () => Rr(v().day),
          () => v().next ? Rr(v().next) : "No later photos"
        ]
      ), Q("click", Ze, () => L()()), Q("click", Oe, () => O()(v().previous)), Q("click", qe, () => O()(v().next)), k(V, pe);
    }, tt = (V) => {
      var pe = Wg(), Ye = Ve(pe), Ze = f(Ye);
      r(Ze, () => "sort");
      var et = p(Ze, 2);
      {
        var Oe = (be) => {
          {
            let De = /* @__PURE__ */ Y(() => gu(M()));
            r(be, () => "mix", () => n(De));
          }
        };
        $(et, (be) => {
          S() && be(Oe);
        });
      }
      var Ie = p(et, 2);
      r(Ie, () => "filters", () => n(we) > 0);
      var Ue = p(Ie, 2);
      r(Ue, () => "stacks", () => !i().on);
      var qe = p(Ue, 2);
      let it;
      var mt = p(qe, 2);
      {
        var ut = (be) => {
          var De = Kg();
          let Ke;
          var _t = f(De);
          gt(_t, 17, () => n(ke), (Ft) => Ft.dimension + " " + Ft.value, (Ft, Yt) => {
            var yn = Yg(), vr = f(yn), rr = f(vr);
            H(() => {
              fe(yn, "title", `${n(Yt).title ?? ""}: ${n(Yt).label ?? ""}`), fe(yn, "aria-label", `Remove ${n(Yt).title ?? ""}: ${n(Yt).label ?? ""}`), q(rr, n(Yt).label);
            }), Q("click", yn, () => Ce(n(Yt))), k(Ft, yn);
          });
          var Ht = p(_t, 2);
          {
            var Wt = (Ft) => {
              var Yt = Ug();
              Q("click", Yt, () => U()()), k(Ft, Yt);
            };
            $(Ht, (Ft) => {
              n(ke).length > 1 && Ft(Wt);
            });
          }
          H(() => Ke = je(De, 1, "chips svelte-zne36e", null, Ke, { waiting: !n(ve) })), k(be, De);
        };
        $(mt, (be) => {
          (n(ke).length || n(ve)) && be(ut);
        });
      }
      var pt = p(Ye, 2), Ot = f(pt);
      ki(Ot, {
        get size() {
          return e.size;
        },
        get onzoom() {
          return B();
        }
      });
      var Lt = p(Ot, 2);
      vl(Lt, {});
      var Dt = p(Lt, 2);
      let Kt;
      H(() => {
        it = je(qe, 1, "menu svelte-zne36e", null, it, { on: g() }), fe(qe, "aria-checked", g()), Kt = je(Dt, 1, "menu round svelte-zne36e", null, Kt, { open: n(ne) === "more" }), fe(Dt, "aria-expanded", n(ne) === "more");
      }), Q("click", qe, () => E()(!g())), Q("click", Dt, (be) => Be("more", be)), k(V, pe);
    };
    $(Re, (V) => {
      v() ? V(Ae) : V(tt, -1);
    });
  }
  nn(J, (V) => rn?.(V));
  var ct = p(J, 2);
  {
    var Qe = (V) => {
      as(V, {
        label: "Sort",
        get left() {
          return n(ce);
        },
        get width() {
          return n(Z);
        },
        children: (pe, Ye) => {
          var Ze = Zg(), et = Ve(Ze);
          gt(et, 23, () => n(Se), (Ue) => Ue.value, (Ue, qe, it) => {
            var mt = Gg();
            let ut;
            var pt = f(mt), Ot = f(pt);
            H(() => {
              ut = je(mt, 1, "item svelte-zne36e", null, ut, {
                pair: n(it) > 0 && n(it) % 2 === 0,
                on: n(qe).value === o()
              }), fe(mt, "aria-checked", n(qe).value === o()), fe(mt, "data-current", n(qe).value === o()), q(Ot, n(qe).label);
            }), Q("click", mt, () => {
              b()(n(qe).value), ot();
            }), k(Ue, mt);
          });
          var Oe = p(et, 2);
          {
            var Ie = (Ue) => {
              var qe = Xg(), it = p(f(qe), 2);
              gt(it, 21, () => Cl, (mt) => mt.value, (mt, ut) => {
                var pt = Vg();
                let Ot;
                var Lt = f(pt);
                H(() => {
                  Ot = je(pt, 1, "segment", null, Ot, { on: n(ut).value === l() }), fe(pt, "aria-checked", n(ut).value === l()), q(Lt, n(ut).label);
                }), Q("click", pt, () => z()(n(ut).value)), k(mt, pt);
              }), k(Ue, qe);
            };
            $(Oe, (Ue) => {
              l() !== null && Ue(Ie);
            });
          }
          k(pe, Ze);
        },
        $$slots: { default: !0 }
      });
    }, K = (V) => {
      as(V, {
        label: "Style",
        get left() {
          return n(ce);
        },
        get width() {
          return n(Z);
        },
        children: (pe, Ye) => {
          pu(pe, {
            get groups() {
              return S();
            },
            get mix() {
              return M();
            },
            get onmix() {
              return R();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, _e = (V) => {
      as(V, {
        label: "Filters",
        get left() {
          return n(ce);
        },
        get width() {
          return n(Z);
        },
        children: (pe, Ye) => {
          hu(pe, {
            get dimensions() {
              return n(te);
            },
            get filters() {
              return s();
            },
            get onfilter() {
              return m();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, Pe = (V) => {
      as(V, {
        label: "Stacks",
        get left() {
          return n(ce);
        },
        get width() {
          return n(Z);
        },
        children: (pe, Ye) => {
          {
            let Ze = /* @__PURE__ */ Y(() => a()?.stacking), et = /* @__PURE__ */ Y(() => !h() && c() !== null && c() === d());
            mu(pe, {
              get stacking() {
                return i();
              },
              get offered() {
                return n(Ze);
              },
              get selected() {
                return y();
              },
              get none() {
                return n(et);
              },
              get onstack() {
                return C();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, se = (V) => {
      as(V, {
        label: "More",
        get left() {
          return n(ce);
        },
        get width() {
          return n(Z);
        },
        children: (pe, Ye) => {
          var Ze = $g(), et = f(Ze);
          {
            var Oe = (Ue) => {
              var qe = Jg();
              Q("click", qe, () => ee()()), k(Ue, qe);
            }, Ie = (Ue) => {
              var qe = Qg(), it = Ve(qe), mt = p(it, 2), ut = p(mt, 2);
              Q("click", it, () => location.assign("/add")), Q("click", mt, () => location.assign("/people")), Q("click", ut, () => de()()), k(Ue, qe);
            };
            $(et, (Ue) => {
              ee() ? Ue(Oe) : Ue(Ie, -1);
            });
          }
          k(pe, Ze);
        },
        $$slots: { default: !0 }
      });
    };
    $(ct, (V) => {
      n(ne) === "sort" ? V(Qe) : n(ne) === "mix" && S() ? V(K, 1) : n(ne) === "filters" ? V(_e, 2) : n(ne) === "stacks" ? V(Pe, 3) : n(ne) === "more" && V(se, 4);
    });
  }
  wn(at, (V) => x(G, V), () => n(G));
  var me = p(at, 2);
  {
    var ye = (V) => {
      var pe = ap(), Ye = f(pe);
      {
        var Ze = (Oe) => {
          var Ie = np(), Ue = Ve(Ie), qe = f(Ue), it = f(qe), mt = p(qe, 2), ut = f(mt), pt = p(mt, 2);
          {
            var Ot = (De) => {
              var Ke = ep(), _t = p(Ve(Ke), 2), Ht = f(_t), Wt = p(_t, 2), Ft = f(Wt);
              H(
                (Yt) => {
                  q(Ht, Yt), q(Ft, y().stacks === 1 ? "stack" : "stacks");
                },
                [() => vt(y().stacks)]
              ), k(De, Ke);
            };
            $(pt, (De) => {
              y().stacks && De(Ot);
            });
          }
          var Lt = p(Ue, 2);
          {
            var Dt = (De) => {
              var Ke = tp();
              H(() => Ke.disabled = D()), Q("click", Ke, () => W()()), k(De, Ke);
            };
            $(Lt, (De) => {
              W() && De(Dt);
            });
          }
          var Kt = p(Lt, 2), be = p(Kt, 2);
          H(
            (De) => {
              q(it, De), q(ut, y().photos === 1 ? "photo" : "photos");
            },
            [() => vt(y().photos)]
          ), Q("click", Kt, () => N()()), Q("click", be, () => I()()), k(Oe, Ie);
        }, et = (Oe) => {
          var Ie = rp(), Ue = p(Ve(Ie), 2);
          Q("click", Ue, () => E()(!1)), k(Oe, Ie);
        };
        $(Ye, (Oe) => {
          y().photos ? Oe(Ze) : Oe(et, -1);
        });
      }
      nn(pe, (Oe) => rn?.(Oe)), nr(1, pe, () => lo, () => ({ duration: 180 })), nr(2, pe, () => lo, () => ({ duration: 120 })), k(V, pe);
    };
    $(me, (V) => {
      g() && !v() && V(ye);
    });
  }
  H(
    (V) => {
      Le = je(bt, 1, "glass lifts tally svelte-zne36e", null, Le, { paired: i().on, loading: h() }), fe(bt, "aria-busy", h()), q($e, V), q(Ne, n(ge) === 1 ? "photo" : "photos"), oe = je(J, 1, "glass lifts bar svelte-zne36e", null, oe, { chipped: n(ve) });
    },
    [() => n(ge) === null ? "…" : vt(n(ge))]
  ), Wr(qt, "clientWidth", (V) => x(xe, V)), k(t, lt), St();
}
zt(["click"]);
function lp(t) {
  const e = t - 1;
  return e * e * e + 1;
}
function ip(t, { delay: e = 0, duration: r = 400, easing: a = lp, axis: s = "y" } = {}) {
  const o = getComputedStyle(t), l = +o.opacity, i = s === "y" ? "height" : "width", c = parseFloat(o[i]), d = s === "y" ? ["top", "bottom"] : ["left", "right"], u = d.map(
    (S) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${S[0].toUpperCase()}${S.slice(1)}`
    )
  ), h = parseFloat(o[`padding${u[0]}`]), v = parseFloat(o[`padding${u[1]}`]), g = parseFloat(o[`margin${u[0]}`]), y = parseFloat(o[`margin${u[1]}`]), m = parseFloat(
    o[`border${u[0]}Width`]
  ), b = parseFloat(
    o[`border${u[1]}Width`]
  );
  return {
    delay: e,
    duration: r,
    easing: a,
    css: (S) => `overflow: hidden;opacity: ${Math.min(S * 20, 1) * l};${i}: ${S * c}px;padding-${d[0]}: ${S * h}px;padding-${d[1]}: ${S * v}px;margin-${d[0]}: ${S * g}px;margin-${d[1]}: ${S * y}px;border-${d[0]}-width: ${S * m}px;border-${d[1]}-width: ${S * b}px;min-${i}: 0`
  };
}
var cp = /* @__PURE__ */ zn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function bs(t, e) {
  const r = {
    sort: "M7 5v14M7 19l-3.2-3.2M7 19l3.2-3.2M17 19V5M17 5l-3.2 3.2M17 5l3.2 3.2",
    filter: "M4 7h16M7 12h10M10 17h4",
    mix: "M4 7h8M16.5 7H20M4 17h3.5M12 17h8M14.2 4.8a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4zM9.8 14.8a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4z",
    stacks: "M7.5 4.5h9M5.8 8h12.4M6 11.5h12a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-4.5a2 2 0 0 1 2-2z",
    select: "M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17zM8.3 12.3l2.6 2.6 4.9-5.3",
    close: "M6 6l12 12M18 6 6 18",
    back: "M14.5 5 7.5 12l7 7",
    next: "M9.5 5l7 7-7 7",
    moon: "M19.5 14.2A8 8 0 1 1 9.8 4.5a6.4 6.4 0 0 0 9.7 9.7z",
    sun: "M12 7.8a4.2 4.2 0 1 1 0 8.4 4.2 4.2 0 0 1 0-8.4zM12 2.8v1.8M12 19.4v1.8M2.8 12h1.8M19.4 12h1.8M5.5 5.5l1.3 1.3M17.2 17.2l1.3 1.3M5.5 18.5l1.3-1.3M17.2 6.8l1.3-1.3",
    out: "M10.2 4.5H7a2.2 2.2 0 0 0-2.2 2.2v10.6A2.2 2.2 0 0 0 7 19.5h3.2M15.2 8l4 4-4 4M19 12h-8.8",
    zoom: "M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13zM15.3 15.3 20 20M10.5 7.9v5.2M7.9 10.5h5.2",
    smaller: "M9.1 8.9h5.8a1.6 1.6 0 0 1 1.6 1.6v3a1.6 1.6 0 0 1-1.6 1.6H9.1a1.6 1.6 0 0 1-1.6-1.6v-3a1.6 1.6 0 0 1 1.6-1.6z",
    larger: "M5.6 5.9h12.8a2.6 2.6 0 0 1 2.6 2.6v7a2.6 2.6 0 0 1-2.6 2.6H5.6A2.6 2.6 0 0 1 3 15.5v-7a2.6 2.6 0 0 1 2.6-2.6z"
  };
  var a = cp(), s = f(a);
  H(() => fe(s, "d", r[e.name])), k(t, a);
}
var up = /* @__PURE__ */ A('<div role="dialog" tabindex="-1"><!></div>');
function ss(t, e) {
  kt(e, !0);
  let r = ae(e, "slim", 3, !1), a = /* @__PURE__ */ re(null);
  gn(() => n(a).focus({ preventScroll: !0 }));
  function s(c, { duration: d }) {
    const u = matchMedia("(prefers-reduced-motion: reduce)").matches;
    return c.style.transformOrigin = `${e.from - c.offsetLeft}px calc(100% + 30px)`, {
      duration: u ? 0 : d,
      css: (h) => {
        const v = (1 - h) ** 3;
        return `opacity: ${Math.min(1, h * 1.6)}; transform: translateY(${10 * v}px) scale(${1 - 0.1 * v})`;
      }
    };
  }
  var o = up();
  let l;
  var i = f(o);
  Ss(i, () => e.children), wn(o, (c) => x(a, c), () => n(a)), nn(o, (c) => rn?.(c)), H(() => {
    l = je(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: r() }), fe(o, "aria-label", e.label);
  }), Q("keydown", o, function(...c) {
    Nl?.apply(this, c);
  }), nr(1, o, () => s, () => ({ duration: 240 })), nr(2, o, () => s, () => ({ duration: 120 })), k(t, o), St();
}
zt(["keydown"]);
var dp = /* @__PURE__ */ A('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function fp(t, e) {
  kt(e, !0);
  let r = /* @__PURE__ */ re(!1);
  const a = /* @__PURE__ */ Y(() => xu(e.size) / 100);
  function s(m) {
    const b = hs(e.size, m);
    b !== null && e.onzoom(b);
  }
  function o(m) {
    const b = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[m.key];
    b && (m.preventDefault(), m.stopPropagation(), s(b));
  }
  var l = dp();
  let i, c;
  var d = f(l), u = f(d);
  bs(u, { name: "smaller" });
  var h = p(d, 2), v = p(f(h), 4), g = p(h, 2), y = f(g);
  bs(y, { name: "larger" }), H(
    (m, b) => {
      i = je(l, 1, "zoom svelte-ta6yz", null, i, { held: n(r) }), c = It(l, "", c, { "--at": n(a) }), d.disabled = m, fe(v, "aria-valuetext", `${e.size ?? ""} pixels tall`), Mr(v, n(a) * 100), g.disabled = b;
    },
    [
      () => hs(e.size, -1) === null,
      () => hs(e.size, 1) === null
    ]
  ), Q("click", d, () => s(-1)), Q("input", v, (m) => e.onzoom(ku(m.currentTarget.valueAsNumber))), Q("keydown", v, o), Q("pointerdown", v, () => x(r, !0)), Q("pointerup", v, () => x(r, !1)), Tt("pointercancel", v, () => x(r, !1)), Q("change", v, () => x(r, !1)), Q("click", g, () => s(1)), k(t, l), St();
}
zt([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const ya = (t, e = Pt, r = Pt, a = Pt, s) => {
  let o = /* @__PURE__ */ ws(() => wl(s?.(), !1));
  var l = gp(), i = f(l);
  bs(i, {
    get name() {
      return e();
    }
  }), H(() => {
    fe(l, "aria-label", r()), l.disabled = n(o);
  }), Q("click", l, function(...c) {
    a()?.apply(this, c);
  }), k(t, l);
}, Si = (t, e = Pt, r = Pt, a = Pt, s = Pt) => {
  var o = bp();
  gt(o, 21, r, (l) => l.value, (l, i) => {
    var c = mp();
    let d;
    var u = f(c);
    H(() => {
      d = je(c, 1, "segment svelte-cmxzsd", null, d, { on: n(i).value === a() }), fe(c, "aria-checked", n(i).value === a()), q(u, n(i).label);
    }), Q("click", c, () => s()(n(i).value)), k(l, c);
  }), H(() => fe(o, "aria-label", e())), k(t, o);
};
var hp = /* @__PURE__ */ A('<span class="badge svelte-cmxzsd"> </span>'), vp = /* @__PURE__ */ A('<button aria-haspopup="dialog"><!> <!></button>'), gp = /* @__PURE__ */ A('<button class="tool svelte-cmxzsd"><!></button>'), pp = /* @__PURE__ */ A("<!> <!> <!>", 1), mp = /* @__PURE__ */ A('<button role="radio" data-item=""> </button>'), bp = /* @__PURE__ */ A('<div class="segments" role="radiogroup" data-row=""></div>'), _p = /* @__PURE__ */ A('<button aria-label="Sign out"><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd">Sign out</span></span></button>'), wp = /* @__PURE__ */ A('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), yp = /* @__PURE__ */ A('<div class="chips svelte-cmxzsd"></div>'), xp = /* @__PURE__ */ A('<small class="svelte-cmxzsd"> </small>'), kp = /* @__PURE__ */ A('<strong class="svelte-cmxzsd"> </strong> <!>', 1), Sp = /* @__PURE__ */ A('<strong class="svelte-cmxzsd">Tap photos</strong>'), Mp = /* @__PURE__ */ A('<button class="word go svelte-cmxzsd">Stack</button>'), Ep = /* @__PURE__ */ A('<button class="word svelte-cmxzsd">Copy ids</button> <!>', 1), Tp = /* @__PURE__ */ A('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), Ap = /* @__PURE__ */ A("<!> <!> <!> <!>", 1), Rp = /* @__PURE__ */ A("<!> <!> <!> <!> <!>", 1), Pp = /* @__PURE__ */ A('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), zp = /* @__PURE__ */ A('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), Cp = /* @__PURE__ */ A('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Op = /* @__PURE__ */ A('<section class="svelte-cmxzsd"><!></section>'), Lp = /* @__PURE__ */ A('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), Np = /* @__PURE__ */ A('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), Ip = /* @__PURE__ */ A('<div class="styles svelte-cmxzsd"><!></div>'), Dp = /* @__PURE__ */ A('<div class="stacks svelte-cmxzsd"><!></div>'), Fp = /* @__PURE__ */ A('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function jp(t, e) {
  kt(e, !0);
  const r = (se, me = Pt, ye = Pt, V = Pt, pe) => {
    let Ye = /* @__PURE__ */ ws(() => wl(pe?.(), 0));
    var Ze = vp();
    let et;
    var Oe = f(Ze);
    bs(Oe, {
      get name() {
        return ye();
      }
    });
    var Ie = p(Oe, 2);
    {
      var Ue = (qe) => {
        var it = hp(), mt = f(it);
        H(() => q(mt, n(Ye))), k(qe, it);
      };
      $(Ie, (qe) => {
        n(Ye) && qe(Ue);
      });
    }
    H(() => {
      et = je(Ze, 1, "tool svelte-cmxzsd", null, et, { on: n(ee) === me() }), fe(Ze, "aria-label", V()), fe(Ze, "aria-expanded", n(ee) === me());
    }), Q("click", Ze, (qe) => Be(me(), qe)), k(se, Ze);
  }, a = (se) => {
    var me = pp(), ye = Ve(me);
    r(ye, () => "stacks", () => "stacks", () => "Stacks");
    var V = p(ye, 2);
    r(V, () => "zoom", () => "zoom", () => "Zoom");
    var pe = p(V, 2);
    ya(pe, () => n(he) === "dark" ? "sun" : "moon", () => n(he) === "dark" ? "White background" : "Black background", () => () => x(he, Dl(n(he) === "dark" ? "light" : "dark"), !0)), k(se, me);
  };
  let s = ae(e, "facets", 3, null), o = ae(e, "filters", 19, () => ({})), l = ae(e, "sort", 3, "newest"), i = ae(e, "dates", 3, null), c = ae(e, "stacking", 19, () => ({ on: !1, level: null })), d = ae(e, "total", 3, null), u = ae(e, "tiles", 3, null), h = ae(e, "stacked", 3, null), v = ae(e, "loading", 3, !1), g = ae(e, "day", 3, null), y = ae(e, "selecting", 3, !1), m = ae(e, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), b = ae(e, "onfilter", 3, () => {
  }), S = ae(e, "onsort", 3, () => {
  }), M = ae(e, "mixes", 3, null), R = ae(e, "mix", 19, () => ({})), z = ae(e, "onmix", 3, () => {
  }), C = ae(e, "ondates", 3, () => {
  }), B = ae(e, "onstack", 3, () => {
  }), U = ae(e, "onzoom", 3, () => {
  }), O = ae(e, "onclear", 3, () => {
  }), L = ae(e, "onday", 3, () => {
  }), E = ae(e, "onleaveday", 3, () => {
  }), N = ae(e, "onselecting", 3, () => {
  }), I = ae(e, "oncopy", 3, () => {
  }), W = ae(e, "onstackthese", 3, null), D = ae(e, "fixing", 3, !1), de = ae(
    e,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), ee = /* @__PURE__ */ re(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom"
  ), ne = /* @__PURE__ */ re(0), G = null, xe = /* @__PURE__ */ re(null), he = /* @__PURE__ */ re(Et(Il())), ge = /* @__PURE__ */ re(
    !1
    // the corner's icon has opened into its words
  );
  const ie = /* @__PURE__ */ Y(() => u() ?? d()), te = /* @__PURE__ */ Y(() => c().on ? h() ?? 0 : 0), Se = /* @__PURE__ */ Y(() => du(s(), o())), Ee = /* @__PURE__ */ Y(() => fu(n(Se), o())), we = /* @__PURE__ */ Y(() => y() && !g()), ke = (se, me) => `${vt(se)} ${se === 1 ? me : me + "s"}`, Ce = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Fe = /* @__PURE__ */ Y(() => s()?.sorts ?? []), ve = /* @__PURE__ */ Y(() => n(Fe).flatMap((se, me) => me % 2 ? [] : [
    {
      name: Ce[se.value] ?? se.label,
      ways: n(Fe).slice(me, me + 2)
    }
  ])), Te = /* @__PURE__ */ Y(() => n(ve).find(({ ways: se }) => se.some((me) => me.value === l()))), Z = /* @__PURE__ */ Y(() => n(Fe).find((se) => se.value === l())?.label ?? "");
  function ce(se) {
    b()(se.dimension, o()[se.dimension].filter((me) => me !== se.value));
  }
  function Be(se, me) {
    G = me.currentTarget;
    const { left: ye, width: V } = G.getBoundingClientRect();
    x(ne, ye + V / 2), x(ee, n(ee) === se ? "" : se, !0);
  }
  function ot(se) {
    se.key !== "Escape" || !n(ee) || (x(ee, ""), G?.focus({ preventScroll: !0 }));
  }
  function rt() {
    n(ge) && de()(), x(ge, !n(ge));
  }
  Rt(() => {
    if (!n(ge)) return;
    const se = setTimeout(() => x(ge, !1), 5e3);
    return () => clearTimeout(se);
  });
  function We(se) {
    se.target.closest(".out") || x(ge, !1), !(!n(ee) || se.target.closest(".popover, .pill")) && (se.preventDefault(), se.stopPropagation(), x(ee, ""));
  }
  Rt(() => {
    g()?.day, n(we), x(ee, "");
  }), Rt(() => document.documentElement.style.setProperty("--rail", n(ee) ? "hidden" : "visible"));
  const st = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  gn(() => {
    const se = document.documentElement.style, me = new ResizeObserver(() => se.setProperty("--header-h", `calc(${n(xe).offsetHeight}px - var(--header-top))`));
    me.observe(n(xe));
    for (const [ye, V] of Object.entries(st)) se.setProperty(ye, V);
    return () => {
      me.disconnect();
      for (const ye in st) se.removeProperty(ye);
    };
  });
  var lt = Fp();
  Tt("keydown", Qt, ot), Tt("click", Qt, We, !0);
  var at = Ve(lt), ft = f(at);
  let bt;
  var Le = f(ft), Je = p(ft, 2), nt = f(Je), $e = p(Je, 2);
  {
    var Xe = (se) => {
      var me = _p();
      let ye;
      var V = f(me);
      bs(V, { name: "out" }), H(() => {
        ye = je(me, 1, "out svelte-cmxzsd", null, ye, { open: n(ge) }), fe(me, "aria-expanded", n(ge));
      }), Q("click", me, rt), k(se, me);
    };
    $($e, (se) => {
      de() && !g() && se(Xe);
    });
  }
  var Ne = p($e, 2);
  {
    var ht = (se) => {
      var me = yp();
      gt(me, 21, () => n(Ee), (ye) => ye.dimension + " " + ye.value, (ye, V) => {
        var pe = wp(), Ye = f(pe), Ze = f(Ye);
        H(() => {
          fe(pe, "aria-label", `Remove ${n(V).title ?? ""}: ${n(V).label ?? ""}`), q(Ze, n(V).label);
        }), Q("click", pe, () => ce(n(V))), k(ye, pe);
      }), k(se, me);
    };
    $(Ne, (se) => {
      n(Ee).length && !g() && se(ht);
    });
  }
  wn(at, (se) => x(xe, se), () => n(xe));
  var Ct = p(at, 2);
  let qt;
  var J = f(Ct);
  {
    var oe = (se) => {
      var me = Tp(), ye = Ve(me);
      ya(ye, () => "close", () => "Stop selecting", () => () => N()(!1));
      var V = p(ye, 2), pe = f(V);
      {
        var Ye = (Ie) => {
          var Ue = kp(), qe = Ve(Ue), it = f(qe), mt = p(qe, 2);
          {
            var ut = (pt) => {
              var Ot = xp(), Lt = f(Ot);
              H((Dt) => q(Lt, Dt), [() => ke(m().stacks, "stack")]), k(pt, Ot);
            };
            $(mt, (pt) => {
              m().stacks && pt(ut);
            });
          }
          H((pt) => q(it, pt), [() => ke(m().photos, "photo")]), k(Ie, Ue);
        }, Ze = (Ie) => {
          var Ue = Sp();
          k(Ie, Ue);
        };
        $(pe, (Ie) => {
          m().photos ? Ie(Ye) : Ie(Ze, -1);
        });
      }
      var et = p(V, 2);
      {
        var Oe = (Ie) => {
          var Ue = Ep(), qe = Ve(Ue), it = p(qe, 2);
          {
            var mt = (ut) => {
              var pt = Mp();
              H(() => pt.disabled = D()), Q("click", pt, () => W()()), k(ut, pt);
            };
            $(it, (ut) => {
              W() && ut(mt);
            });
          }
          Q("click", qe, () => I()()), k(Ie, Ue);
        };
        $(et, (Ie) => {
          m().photos && Ie(Oe);
        });
      }
      k(se, me);
    }, Re = (se) => {
      var me = Ap(), ye = Ve(me);
      ya(ye, () => "close", () => "Back to all photos", () => () => E()());
      var V = p(ye, 2);
      ya(V, () => "back", () => "Previous day", () => () => L()(g().previous), () => !g().previous);
      var pe = p(V, 2);
      ya(pe, () => "next", () => "Next day", () => () => L()(g().next), () => !g().next);
      var Ye = p(pe, 2);
      a(Ye), k(se, me);
    }, Ae = (se) => {
      var me = Rp(), ye = Ve(me);
      r(ye, () => "filters", () => "filter", () => "Filters", () => n(Ee).length);
      var V = p(ye, 2);
      r(V, () => "sort", () => "sort", () => "Sort");
      var pe = p(V, 2);
      {
        var Ye = (Oe) => {
          r(Oe, () => "mix", () => "mix", () => "Style");
        };
        $(pe, (Oe) => {
          M() && Oe(Ye);
        });
      }
      var Ze = p(pe, 2);
      a(Ze);
      var et = p(Ze, 2);
      ya(et, () => "select", () => "Select", () => () => N()(!0)), k(se, me);
    };
    $(J, (se) => {
      n(we) ? se(oe) : g() ? se(Re, 1) : se(Ae, -1);
    });
  }
  nn(Ct, (se) => rn?.(se));
  var tt = p(Ct, 2);
  {
    var ct = (se) => {
      ss(se, {
        label: "Filters",
        get from() {
          return n(ne);
        },
        children: (me, ye) => {
          var V = zp(), pe = Ve(V), Ye = p(f(pe), 2);
          {
            var Ze = (Ie) => {
              var Ue = Pp(), qe = Ve(Ue), it = f(qe), mt = p(qe, 2);
              H((ut) => q(it, ut), [
                () => n(ie) === null ? "" : ke(n(ie), "photo")
              ]), Q("click", mt, () => O()()), k(Ie, Ue);
            };
            $(Ye, (Ie) => {
              n(Ee).length && Ie(Ze);
            });
          }
          var et = p(pe, 2), Oe = f(et);
          hu(Oe, {
            get dimensions() {
              return n(Se);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return b();
            }
          }), k(me, V);
        },
        $$slots: { default: !0 }
      });
    }, Qe = (se) => {
      ss(se, {
        label: "Sort",
        get from() {
          return n(ne);
        },
        children: (me, ye) => {
          var V = Np(), pe = p(Ve(V), 2), Ye = f(pe);
          gt(Ye, 21, () => n(ve), (Ue) => Ue.name, (Ue, qe) => {
            var it = Cp();
            let mt;
            var ut = f(it), pt = f(ut);
            H(() => {
              mt = je(it, 1, "item svelte-cmxzsd", null, mt, { on: n(qe) === n(Te) }), fe(it, "aria-checked", n(qe) === n(Te)), q(pt, n(qe).name);
            }), Q("click", it, () => n(qe) !== n(Te) && S()(n(qe).ways[0].value)), k(Ue, it);
          });
          var Ze = p(Ye, 2);
          {
            var et = (Ue) => {
              var qe = Op(), it = f(qe);
              Si(it, () => "Order", () => n(Te).ways, l, S), k(Ue, qe);
            };
            $(Ze, (Ue) => {
              n(Te) && Ue(et);
            });
          }
          var Oe = p(Ze, 2);
          {
            var Ie = (Ue) => {
              var qe = Lp(), it = p(f(qe), 2);
              Si(it, () => "Dates", () => Cl, i, C), nr(3, qe, () => ip, () => ({ duration: 200 })), k(Ue, qe);
            };
            $(Oe, (Ue) => {
              i() !== null && Ue(Ie);
            });
          }
          k(me, V);
        },
        $$slots: { default: !0 }
      });
    }, K = (se) => {
      ss(se, {
        label: "Style",
        get from() {
          return n(ne);
        },
        children: (me, ye) => {
          var V = Ip(), pe = f(V);
          pu(pe, {
            get groups() {
              return M();
            },
            get mix() {
              return R();
            },
            get onmix() {
              return z();
            }
          }), k(me, V);
        },
        $$slots: { default: !0 }
      });
    }, _e = (se) => {
      ss(se, {
        label: "Stacks",
        get from() {
          return n(ne);
        },
        children: (me, ye) => {
          var V = Dp(), pe = f(V);
          {
            let Ye = /* @__PURE__ */ Y(() => s()?.stacking), Ze = /* @__PURE__ */ Y(() => !v() && d() !== null && d() === u());
            mu(pe, {
              get stacking() {
                return c();
              },
              get offered() {
                return n(Ye);
              },
              get selected() {
                return m();
              },
              get none() {
                return n(Ze);
              },
              get onstack() {
                return B();
              }
            });
          }
          k(me, V);
        },
        $$slots: { default: !0 }
      });
    }, Pe = (se) => {
      ss(se, {
        label: "Zoom",
        get from() {
          return n(ne);
        },
        slim: !0,
        children: (me, ye) => {
          fp(me, {
            get size() {
              return e.size;
            },
            get onzoom() {
              return U();
            }
          });
        },
        $$slots: { default: !0 }
      });
    };
    $(tt, (se) => {
      n(ee) === "filters" ? se(ct) : n(ee) === "sort" ? se(Qe, 1) : n(ee) === "mix" && M() ? se(K, 2) : n(ee) === "stacks" ? se(_e, 3) : n(ee) === "zoom" && se(Pe, 4);
    });
  }
  H(
    (se, me) => {
      fe(ft, "aria-busy", v()), bt = je(ft, 1, "svelte-cmxzsd", null, bt, { loading: v() }), q(Le, se), q(nt, me), qt = je(Ct, 1, "glass pill svelte-cmxzsd", null, qt, { picking: n(we) });
    },
    [
      () => g() ? Rr(g().day, "short") : n(ie) === null ? "Photos" : ke(n(ie), "photo"),
      () => [
        g() ? n(ie) !== null && ke(n(ie), "photo") : n(Z),
        n(te) > 0 && ke(n(te), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), k(t, lt), St();
}
zt(["click"]);
const Bp = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/logout", "You are still signed in."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], Mi = "That photo is no longer in the library.", Ei = "The file for that photo is not where it should be.", qp = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Mi,
  "/api/reveal 404": Mi,
  "/api/reveal 403": Ei,
  "/api/reveal 409": Ei
};
function Hp(t, e = !1) {
  const r = String(t), [, a, s] = r.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (a) {
    const o = Bp.find(([i]) => a.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: qp[`${a} ${s}`] ?? o, again: !1 };
    const l = e && r.includes("503 (library)");
    return { text: e ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(r) ? { text: e ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function Yp(t) {
  const e = t - 1;
  return e * e * e + 1;
}
function Up(t, { from: e, to: r }, a = {}) {
  var { delay: s = 0, duration: o = (B) => Math.sqrt(B) * 120, easing: l = Yp } = a, i = getComputedStyle(t), c = i.transform === "none" ? "" : i.transform, [d, u] = i.transformOrigin.split(" ").map(parseFloat);
  d /= t.clientWidth, u /= t.clientHeight;
  var h = Kp(t), v = t.clientWidth / r.width / h, g = t.clientHeight / r.height / h, y = e.left + e.width * d, m = e.top + e.height * u, b = r.left + r.width * d, S = r.top + r.height * u, M = (y - b) * v, R = (m - S) * g, z = e.width / r.width, C = e.height / r.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(M * M + R * R)) : o,
    easing: l,
    css: (B, U) => {
      var O = U * M, L = U * R, E = B + U * z, N = B + U * C;
      return `transform: ${c} translate(${O}px, ${L}px) scale(${E}, ${N});`;
    }
  };
}
function Kp(t) {
  if ("currentCSSZoom" in t)
    return (
      /** @type {number} */
      t.currentCSSZoom
    );
  for (var e = t, r = 1; e !== null; )
    r *= +getComputedStyle(e).zoom, e = /** @type {Element | null} */
    e.parentElement;
  return r;
}
function Wp(t) {
  const e = t.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: t.flatMap((r) => r.shas), stack: e.key };
}
function Gp(t, e) {
  const r = t.filter((a) => a.id !== e.id).map((a) => a.s);
  return { action: "cover", photos: [e.s], over: r };
}
function Vp(t) {
  return { action: "remove", photos: [t.s] };
}
function Xp(t, e = []) {
  return { action: "reset", photos: [...t.map((r) => r.s), ...e] };
}
function Zp(t) {
  return t?.endsWith("-alone") ?? !1;
}
const Jp = 25;
function Ti(t, e, r) {
  const a = [];
  let s = 1 / 0;
  for (const o of t) {
    const l = So(o) * r;
    s + tn + l > e && (a.push([]), s = -tn), a.at(-1).push(l), s += tn + l;
  }
  return a;
}
function Ai(t, e, r) {
  if (!t.length || e <= 0 || r <= 0)
    return t.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let a = 0, s = Math.min(r, e / Math.max(...t.map(So)));
  const o = (u) => {
    const h = Ti(t, e, u).length;
    return h * u + tn * (h - 1) <= r;
  };
  o(s) && (a = s);
  for (let u = 0; u < Jp && a < s; u++) {
    const h = (a + s) / 2;
    o(h) ? a = h : s = h;
  }
  const l = Ti(t, e, a), i = (u) => u.reduce((h, v) => h + v, 0) + tn * (u.length - 1), c = (e - Math.max(...l.map(i))) / 2, d = (r - l.length * a - tn * (l.length - 1)) / 2;
  return l.flatMap((u, h) => {
    let v = c;
    return u.map((g) => {
      const y = {
        x: Math.round(v),
        y: Math.round(d + h * (a + tn)),
        w: Math.round(g),
        h: Math.round(a)
      };
      return v += g + tn, y;
    });
  });
}
function Ri(t, e) {
  if (!t || !e.w || !e.h) return null;
  const r = t.x + t.w / 2 - (e.x + e.w / 2), a = t.y + t.h / 2 - (e.y + e.h / 2);
  return `translate(${r}px, ${a}px) scale(${t.w / e.w}, ${t.h / e.h})`;
}
function Qp(t, e) {
  if (!e || t.length < 2) return -1;
  const r = t.findIndex((a) => a.id === e.id);
  return r >= 0 ? r : Math.min(e.at, t.length - 1);
}
const Yo = (t) => {
  var e = $p();
  k(t, e);
};
var $p = /* @__PURE__ */ zn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), e1 = /* @__PURE__ */ A('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), t1 = /* @__PURE__ */ A('<button class="picture svelte-5g1i2z" type="button"><!></button>'), n1 = /* @__PURE__ */ A('<div class="picture svelte-5g1i2z"><!></div>'), r1 = /* @__PURE__ */ A('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), a1 = /* @__PURE__ */ A('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), s1 = /* @__PURE__ */ A('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), o1 = /* @__PURE__ */ A("<div><!> <!></div>"), l1 = /* @__PURE__ */ A('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), i1 = /* @__PURE__ */ A('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), c1 = /* @__PURE__ */ A('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), u1 = /* @__PURE__ */ A('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), d1 = /* @__PURE__ */ A('<button class="reset svelte-5g1i2z" type="button"> </button>'), f1 = /* @__PURE__ */ A('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function h1(t, e) {
  kt(e, !0);
  const r = (be, De = Pt, Ke = Pt, _t = Pt) => {
    var Ht = e1(), Wt = Ve(Ht), Ft = p(Wt, 2);
    let Yt;
    H(
      (yn, vr, rr) => {
        fe(Wt, "src", yn), fe(Wt, "decoding", mn && !_t() ? "async" : "sync"), fe(Ft, "src", vr), fe(Ft, "decoding", n(G) >= 0 ? "sync" : "async"), Yt = je(Ft, 1, "svelte-5g1i2z", null, Yt, rr);
      },
      [
        () => Ea(De().s),
        () => co(De().s, Math.max(Ke().w, Ke().h) * devicePixelRatio),
        () => ({ loaded: n(W).has(De().id) })
      ]
    ), Tt("load", Ft, () => x(W, new Set(n(W)).add(De().id), !0)), k(be, Ht);
  };
  let a = ae(e, "frames", 19, () => []), s = ae(e, "cover", 3, null), o = ae(e, "origin", 3, null), l = ae(e, "prints", 19, () => /* @__PURE__ */ new Map()), i = ae(e, "caption", 3, async () => null), c = ae(e, "onsameday", 3, null), d = ae(e, "name", 3, null), u = ae(e, "onfix", 3, () => {
  }), h = ae(e, "fixing", 3, !1), v = ae(e, "still", 3, !1), g = ae(e, "back", 3, !1), y = ae(e, "forward", 3, !1), m = ae(e, "onstep", 3, () => {
  }), b = ae(e, "onreveal", 3, null), S = ae(e, "onclose", 3, () => {
  }), M = /* @__PURE__ */ re(Et(document.documentElement.clientWidth)), R = /* @__PURE__ */ re(Et(document.documentElement.clientHeight));
  const z = 84, C = 44, B = /* @__PURE__ */ Y(() => n(M) < 640), U = /* @__PURE__ */ Y(() => n(B) ? 64 : 28), O = /* @__PURE__ */ Y(() => n(B) ? 12 : 72), L = /* @__PURE__ */ Y(() => a().length > 1), E = /* @__PURE__ */ Y(() => n(L) ? `${a().length} photos in this stack` : "One photo"), N = /* @__PURE__ */ Y(() => a().findIndex((be) => be.id === s()));
  let I = /* @__PURE__ */ re(null), W = /* @__PURE__ */ re(Et(/* @__PURE__ */ new Set()));
  const D = /* @__PURE__ */ Y(() => Math.max(0, n(M) - n(O) * 2)), de = /* @__PURE__ */ Y(() => Math.max(0, n(R) - n(U) - z)), ee = /* @__PURE__ */ Y(() => Ai(a(), n(D), n(de)));
  let ne = /* @__PURE__ */ re(null);
  const G = /* @__PURE__ */ Y(() => Qp(a(), n(ne))), xe = /* @__PURE__ */ Y(() => n(ee).map((be, De) => De === n(G) ? Ai([a()[De]], n(D), n(de))[0] : be)), he = /* @__PURE__ */ Y(() => n(G) >= 0 ? `${n(G) + 1} of ${a().length}` : `${a().length} photos`), ge = /* @__PURE__ */ Y(() => a()[n(G) >= 0 ? n(G) : Math.max(0, n(N))]);
  function ie(be, De, Ke) {
    const _t = be.id === s() || Ke === n(G) ? o() : l().get(be.id);
    return _t ? Ri(
      {
        x: _t.left - n(O),
        y: _t.top - n(Se) - n(U),
        w: _t.width,
        h: _t.height
      },
      De
    ) : null;
  }
  let te = window.scrollY, Se = /* @__PURE__ */ re(0);
  Rt(() => {
    o(), te = window.scrollY;
  });
  let Ee = /* @__PURE__ */ re(null);
  const we = /* @__PURE__ */ Y(() => n(ge)?.id);
  Rt(() => {
    const be = n(we);
    let De = !0;
    const Ke = setTimeout(
      async () => {
        const _t = await i()(be);
        De && x(Ee, _t, !0);
      },
      90
    );
    return () => {
      De = !1, clearTimeout(Ke);
    };
  });
  const ke = 220, Ce = 110, Fe = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let ve = /* @__PURE__ */ re(null), Te = null, Z = 0;
  const ce = (be) => n(I)?.querySelectorAll(".frame")[be];
  function Be() {
    Te?.cancel(), Te = null, x(ve, null);
  }
  async function ot(be, De) {
    const Ke = n(I).querySelector(".frames").getBoundingClientRect(), _t = ce(be).getBoundingClientRect();
    if (Be(), x(ne, De, !0), Fe() || (x(ve, a()[be].id, !0), await Kr(), !n(
      I
      // closed meanwhile
    ))) return;
    const Ht = {
      x: _t.left - Ke.left,
      y: _t.top - Ke.top,
      w: _t.width,
      h: _t.height
    }, Wt = ce(be)?.animate({ transform: [Ri(Ht, n(xe)[be]) ?? "none", "none"] }, {
      duration: ke,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Wt) return Be();
    Te = Wt, Wt.onfinish = () => Te === Wt && Be();
  }
  let rt = !1;
  function We(be, De) {
    n(nt) || (rt = De, ot(be, { id: a()[be].id, at: be }), n(I).focus({ preventScroll: !0 }));
  }
  async function st() {
    const be = n(G);
    await ot(be, null), rt && n(I) && ce(be)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function lt(be) {
    const De = n(G) + be;
    De < 0 || De >= a().length || (Be(), x(ne, { id: a()[De].id, at: De }, !0));
  }
  Rt(() => {
    n(G), a().length < 2 && x(ne, null), Kr().then(() => {
      document.activeElement === document.body && n(I)?.focus({ preventScroll: !0 });
    });
  });
  const at = 1600;
  let ft = /* @__PURE__ */ re(!1), bt = 0;
  function Le() {
    x(ft, !1), clearTimeout(bt), bt = setTimeout(() => x(ft, !0), at);
  }
  const Je = 220;
  let nt = /* @__PURE__ */ re(!1), $e = 0;
  function Xe() {
    n(nt) || (Be(), x(Se, window.scrollY - te), x(nt, !0), $e = setTimeout(S(), Je));
  }
  function Ne(be, De = !1) {
    if (n(nt)) return;
    if (n(G) < 0) {
      m()(be, De);
      return;
    }
    const Ke = performance.now();
    De && Ke - Z < Ce || (Z = Ke, lt(be));
  }
  function ht(be) {
    const De = [...n(I).querySelectorAll("button:not(:disabled)")].filter((Ht) => Ht.checkVisibility({ visibilityProperty: !0 })), Ke = De.indexOf(document.activeElement), _t = Ke >= 0 || document.activeElement === n(I);
    (be.shiftKey ? Ke > 0 : _t && Ke < De.length - 1) || (be.preventDefault(), De.at(be.shiftKey ? -1 : 0)?.focus());
  }
  function Ct(be) {
    if (!(be.altKey || be.ctrlKey || be.metaKey)) {
      if (be.key === "Tab") {
        ht(be);
        return;
      }
      if (be.key === "Escape") {
        n(G) >= 0 && !n(nt) ? st() : Xe();
        return;
      }
      if ((be.key === "Enter" || be.key === " ") && be.target === n(I)) {
        if (be.preventDefault(), be.repeat || !n(L)) return;
        n(G) >= 0 ? st() : We(Math.max(0, n(N)), !1);
        return;
      }
      be.key !== "ArrowLeft" && be.key !== "ArrowRight" || (be.preventDefault(), Ne(be.key === "ArrowLeft" ? -1 : 1, be.repeat));
    }
  }
  function qt(be) {
    be.button !== 0 || !n(I).contains(be.target) || be.target.closest(".frame, .lane, .actions") || Xe();
  }
  gn(() => (n(I)?.focus(), Le(), () => {
    Te?.cancel(), clearTimeout(bt), clearTimeout($e);
  }));
  var J = f1();
  Tt("keydown", Qt, Ct), Tt("pointerdown", Qt, qt), Tt("pointermove", Qt, Le);
  let oe;
  It(J, "", {}, { "--leave": "220ms" });
  var Re = f(J);
  let Ae, tt;
  gt(Re, 31, a, (be) => be.id, (be, De, Ke) => {
    var _t = o1();
    let Ht, Wt;
    var Ft = f(_t);
    {
      var Yt = (ln) => {
        var cn = t1(), un = f(cn);
        r(un, () => n(De), () => n(xe)[n(Ke)], () => n(Ke) === n(N)), H(() => fe(cn, "aria-label", n(Ke) === n(G) ? "Back to the whole stack" : `Enlarge photo ${n(Ke) + 1} of ${a().length}${n(Ke) === n(N) ? ", the cover" : ""}`)), Q("click", cn, (ar) => n(Ke) === n(G) ? st() : We(n(Ke), ar.detail === 0)), k(ln, cn);
      }, yn = (ln) => {
        var cn = n1(), un = f(cn);
        r(un, () => n(De), () => n(xe)[n(Ke)], () => !0), k(ln, cn);
      };
      $(Ft, (ln) => {
        n(L) ? ln(Yt) : ln(yn, -1);
      });
    }
    var vr = p(Ft, 2);
    {
      var rr = (ln) => {
        var cn = s1();
        let un;
        var ar = f(cn);
        {
          var Nr = (Tn) => {
            var Vn = r1(), Dn = f(Vn);
            Yo(Dn), k(Tn, Vn);
          }, gr = (Tn) => {
            var Vn = a1(), Dn = f(Vn);
            Yo(Dn), Q("click", Vn, () => u()("cover", n(De))), k(Tn, Vn);
          };
          $(ar, (Tn) => {
            n(Ke) === n(N) ? Tn(Nr) : Tn(gr, -1);
          });
        }
        var ze = p(ar, 2);
        H(() => un = je(cn, 1, "tools svelte-5g1i2z", null, un, {
          small: n(xe)[n(Ke)].w < 264,
          tiny: n(xe)[n(Ke)].w < 130
        })), Q("click", ze, () => u()("remove", n(De))), k(ln, cn);
      };
      $(vr, (ln) => {
        n(L) && d() && ln(rr);
      });
    }
    H(
      (ln, cn) => {
        Ht = je(_t, 1, "frame svelte-5g1i2z", null, Ht, ln), Wt = It(_t, "", Wt, cn);
      },
      [
        () => ({
          cover: n(Ke) === n(N),
          large: n(Ke) === n(G),
          top: n(De).id === n(ve),
          flies: n(Ke) === n(N) || l().has(n(De).id) || n(nt) && n(Ke) === n(G)
        }),
        () => ({
          left: `${n(xe)[n(Ke)].x ?? ""}px`,
          top: `${n(xe)[n(Ke)].y ?? ""}px`,
          width: `${n(xe)[n(Ke)].w ?? ""}px`,
          height: `${n(xe)[n(Ke)].h ?? ""}px`,
          "--flight": ie(n(De), n(xe)[n(Ke)], n(Ke))
        })
      ]
    ), hf(_t, () => Up, () => ({ duration: n(G) >= 0 || Fe() ? 0 : 220 })), k(be, _t);
  });
  var ct = p(Re, 2);
  let Qe;
  var K = f(ct);
  {
    var _e = (be) => {
      var De = l1(), Ke = f(De);
      H(() => q(Ke, n(he))), k(be, De);
    };
    $(K, (be) => {
      n(L) && be(_e);
    });
  }
  var Pe = p(K, 2), se = f(Pe), me = p(Pe, 2);
  {
    var ye = (be) => {
      var De = i1(), Ke = Ve(De);
      let _t;
      var Ht = f(Ke);
      Yo(Ht);
      var Wt = p(Ht, 1, !0), Ft = p(Ke, 2), Yt = f(Ft);
      H(() => {
        _t = je(Ke, 1, "crown svelte-5g1i2z", null, _t, { on: n(G) === n(N) }), fe(Ke, "aria-disabled", n(G) === n(N)), q(Wt, n(G) === n(N) ? "Cover" : "Make cover"), q(Yt, n(B) ? "Take out" : "Take out of stack");
      }), Q("click", Ke, () => n(G) !== n(N) && u()("cover", n(ge))), Q("click", Ft, () => u()("remove", n(ge))), k(be, De);
    }, V = (be) => {
      var De = c1(), Ke = p(f(De)), _t = f(Ke);
      H(
        (Ht) => {
          De.disabled = !n(Ee)?.day, q(_t, Ht);
        },
        [() => n(Ee)?.day ? vt(n(Ee).count) : ""]
      ), Q("click", De, () => c()(s())), k(be, De);
    };
    $(me, (be) => {
      n(G) >= 0 && d() ? be(ye) : c() && be(V, 1);
    });
  }
  var pe = p(me, 2);
  {
    var Ye = (be) => {
      var De = u1();
      H(() => fe(De, "title", n(L) && n(G) < 0 ? "Show the cover in its folder" : null)), Q("click", De, () => b()(n(ge))), k(be, De);
    };
    $(pe, (be) => {
      b() && !(n(B) && n(G) >= 0) && be(Ye);
    });
  }
  var Ze = p(pe, 2);
  {
    var et = (be) => {
      var De = d1(), Ke = f(De);
      H(() => q(Ke, n(L) ? "Reset stack" : "Put back in stack")), Q("click", De, () => u()("reset")), k(be, De);
    }, Oe = /* @__PURE__ */ Y(() => n(G) < 0 && d() && (n(L) || Zp(d())));
    $(Ze, (be) => {
      n(Oe) && be(et);
    });
  }
  nn(ct, (be) => rn?.(be));
  var Ie = p(ct, 2);
  let Ue, qe;
  var it = f(Ie);
  nn(it, (be) => rn?.(be));
  var mt = p(Ie, 2);
  let ut, pt;
  var Ot = f(mt);
  nn(Ot, (be) => rn?.(be));
  var Lt = p(mt, 2);
  let Dt;
  var Kt = f(Lt);
  nn(Kt, (be) => rn?.(be)), wn(J, (be) => x(I, be), () => n(I)), H(
    (be) => {
      oe = je(J, 1, "glass pane svelte-5g1i2z", null, oe, {
        resting: n(ft),
        leaving: n(nt),
        still: v(),
        fixing: h()
      }), fe(J, "aria-label", n(E)), Ae = je(Re, 1, "frames svelte-5g1i2z", null, Ae, { one: n(G) >= 0, moving: n(ve) !== null }), tt = It(Re, "", tt, { inset: `${n(U) ?? ""}px ${n(O) ?? ""}px 84px` }), Qe = je(ct, 1, "glass actions svelte-5g1i2z", null, Qe, { narrow: n(B) }), q(se, be), Ue = je(Ie, 1, "lane svelte-5g1i2z", null, Ue, { narrow: n(B) }), qe = It(Ie, "", qe, {
        width: "44px",
        left: `${(n(B) ? n(O) : (n(O) - C) / 2) ?? ""}px`
      }), fe(it, "title", `${n(G) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), fe(it, "aria-label", n(G) >= 0 ? "Previous in this stack" : "Previous"), it.disabled = n(G) >= 0 ? n(G) === 0 : !g(), ut = je(mt, 1, "lane svelte-5g1i2z", null, ut, { narrow: n(B) }), pt = It(mt, "", pt, {
        width: "44px",
        right: `${(n(B) ? n(O) : (n(O) - C) / 2) ?? ""}px`
      }), fe(Ot, "title", `${n(G) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), fe(Ot, "aria-label", n(G) >= 0 ? "Next in this stack" : "Next"), Ot.disabled = n(G) >= 0 ? n(G) === a().length - 1 : !y(), Dt = It(Lt, "", Dt, {
        width: "44px",
        right: `${(n(B) ? n(O) : (n(O) - C) / 2) ?? ""}px`
      }), fe(Kt, "title", n(G) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => n(Ee)?.day ? Rr(n(Ee).day, n(B) ? "short" : "long") : ""
    ]
  ), Q("click", it, () => Ne(-1)), Q("click", Ot, () => Ne(1)), Q("click", Kt, Xe), Wr(J, "clientWidth", (be) => x(M, be)), Wr(J, "clientHeight", (be) => x(R, be)), k(t, J), St();
}
zt(["click"]);
var v1 = /* @__PURE__ */ A('<span class="err svelte-uzy12d"> </span>'), g1 = /* @__PURE__ */ A('<span class="muted svelte-uzy12d"> </span>'), p1 = /* @__PURE__ */ A(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), m1 = /* @__PURE__ */ A('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function b1(t, e) {
  kt(e, !0);
  let r = /* @__PURE__ */ re(null), a = /* @__PURE__ */ re(!1), s = /* @__PURE__ */ re(null);
  async function o() {
    x(a, !0), x(s, null);
    try {
      x(r, await jt.probe(), !0);
    } catch (v) {
      x(s, String(v), !0);
    } finally {
      x(a, !1);
    }
  }
  var l = m1(), i = f(l), c = f(i), d = p(i, 2);
  {
    var u = (v) => {
      var g = v1(), y = f(g);
      H(() => q(y, n(s))), k(v, g);
    }, h = (v) => {
      var g = Ln(), y = Ve(g);
      {
        var m = (S) => {
          var M = g1(), R = f(M);
          H(
            (z) => q(R, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${z ?? ""}.`),
            [() => n(r).formats.join(" ")]
          ), k(S, M);
        }, b = (S) => {
          var M = p1(), R = f(M), z = f(R), C = p(R, 2), B = f(C);
          H(
            (U) => {
              q(z, U), q(B, n(r).command);
            },
            [() => vt(n(r).worklist)]
          ), k(S, M);
        };
        $(y, (S) => {
          n(r).worklist === 0 ? S(m) : S(b, -1);
        });
      }
      k(v, g);
    };
    $(d, (v) => {
      n(s) ? v(u) : n(r) && v(h, 1);
    });
  }
  H(() => {
    i.disabled = n(a), q(c, n(a) ? "Checking…" : "Check for unmeasured files");
  }), Q("click", i, o), k(t, l), St();
}
zt(["click"]);
var _1 = /* @__PURE__ */ A("<button> </button>"), w1 = /* @__PURE__ */ A('<p class="bad svelte-1xjbga"> </p>'), y1 = /* @__PURE__ */ A('<p class="muted svelte-1xjbga"> </p>'), x1 = /* @__PURE__ */ zn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), k1 = /* @__PURE__ */ zn('<path d="m4 4 8 8M12 4l-8 8"></path>'), S1 = /* @__PURE__ */ zn('<circle cx="8" cy="8"></circle>'), M1 = /* @__PURE__ */ A('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), E1 = /* @__PURE__ */ A('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), T1 = /* @__PURE__ */ A(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), A1 = /* @__PURE__ */ A('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function R1(t, e) {
  kt(e, !0);
  const r = {
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let a = /* @__PURE__ */ re(null), s = /* @__PURE__ */ re(!1), o = /* @__PURE__ */ re(null), l = /* @__PURE__ */ re(null), i = /* @__PURE__ */ re(null);
  const c = /* @__PURE__ */ Y(() => n(a)?.state === "running"), d = /* @__PURE__ */ Y(() => n(a)?.snapshot ? n(a).snapshot.split(/[\\/]/).pop() : null), u = /* @__PURE__ */ Y(() => n(a)?.steps.find((te) => te.state === "failed"));
  Rt(() => {
    n(l) && (n(s) && !n(l).open ? n(l).showModal() : !n(s) && n(l).open && n(l).close());
  });
  async function h() {
    try {
      const te = await jt.rebuildStatus();
      x(a, te, !0), x(o, null), te.state === "done" && te.started_at !== n(i) && (x(i, te.started_at, !0), e.oncomplete?.());
    } catch (te) {
      x(o, String(te), !0);
    }
  }
  gn(() => {
    h();
  }), Rt(() => {
    if (!n(c)) return;
    const te = setInterval(h, 700);
    return () => clearInterval(te);
  });
  async function v() {
    x(s, !0), x(o, null);
    try {
      x(a, await jt.rebuild(), !0);
    } catch (te) {
      x(o, String(te), !0);
    }
  }
  var g = A1(), y = Ve(g), m = f(y), b = f(m), S = p(m, 2);
  {
    var M = (te) => {
      var Se = _1();
      let Ee;
      var we = f(Se);
      H(() => {
        Ee = je(Se, 1, "link svelte-1xjbga", null, Ee, { bad: n(a).state === "failed" }), q(we, n(c) ? "Show progress" : n(a).state === "failed" ? "It failed. Details" : "Last run");
      }), Q("click", Se, () => x(s, !0)), k(te, Se);
    };
    $(S, (te) => {
      n(a) && n(a).state !== "idle" && te(M);
    });
  }
  var R = p(y, 2), z = f(R), C = f(z), B = f(C), U = p(C, 2);
  {
    var O = (te) => {
      var Se = w1(), Ee = f(Se);
      H(() => q(Ee, n(o))), k(te, Se);
    };
    $(U, (te) => {
      n(o) && te(O);
    });
  }
  var L = p(U, 2), E = f(L);
  {
    var N = (te) => {
      var Se = Jt();
      H(() => q(Se, `${n(u) ? `Stopped at “${r[n(u).name] ?? n(u).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), k(te, Se);
    }, I = (te) => {
      var Se = Jt("The grid now matches your rules.");
      k(te, Se);
    }, W = (te) => {
      var Se = Jt("This can take a few minutes. You can close this and it carries on.");
      k(te, Se);
    };
    $(E, (te) => {
      n(a)?.state === "failed" ? te(N) : n(a)?.state === "done" ? te(I, 1) : n(c) && te(W, 2);
    });
  }
  var D = p(L, 2);
  {
    var de = (te) => {
      var Se = y1(), Ee = f(Se);
      H(() => q(Ee, n(a).error)), k(te, Se);
    };
    $(D, (te) => {
      n(a)?.state === "failed" && te(de);
    });
  }
  var ee = p(D, 2);
  gt(ee, 21, () => n(a)?.steps ?? [], Jn, (te, Se) => {
    var Ee = E1(), we = f(Ee), ke = f(we), Ce = f(ke);
    {
      var Fe = (at) => {
        var ft = x1();
        k(at, ft);
      }, ve = (at) => {
        var ft = k1();
        k(at, ft);
      }, Te = (at) => {
        var ft = S1();
        H(() => fe(ft, "r", n(Se).state === "running" ? 4 : 2)), k(at, ft);
      };
      $(Ce, (at) => {
        n(Se).state === "done" ? at(Fe) : n(Se).state === "failed" ? at(ve, 1) : at(Te, -1);
      });
    }
    var Z = p(we, 2), ce = f(Z), Be = p(ce), ot = f(Be), rt = p(Z, 2), We = f(rt), st = p(rt, 2);
    {
      var lt = (at) => {
        var ft = M1(), bt = p(f(ft), 2), Le = f(bt);
        H(
          (Je) => {
            ft.open = n(Se).state === "failed", q(Le, Je);
          },
          [() => n(Se).log.join(`
`)]
        ), k(at, ft);
      };
      $(st, (at) => {
        n(Se).log.length && at(lt);
      });
    }
    H(() => {
      je(Ee, 1, yo(n(Se).state), "svelte-1xjbga"), q(ce, r[n(Se).name] ?? n(Se).name), q(ot, `, ${n(Se).state ?? ""}`), q(We, n(Se).seconds === null ? "" : n(Se).seconds + " s");
    }), k(te, Ee);
  });
  var ne = p(ee, 2);
  {
    var G = (te) => {
      var Se = T1(), Ee = p(f(Se), 6), we = f(Ee);
      H(() => q(we, `python -m photolib.restore_state ${n(d) ?? ""}`)), k(te, Se);
    };
    $(ne, (te) => {
      n(d) && te(G);
    });
  }
  var xe = p(ne, 2), he = f(xe), ge = f(he), ie = p(he, 2);
  xl(ie), wn(R, (te) => x(l, te), () => n(l)), H(() => {
    m.disabled = n(c), q(b, n(c) ? "Applying…" : "Apply to grid"), q(B, n(a)?.state === "done" ? "Applied" : n(a)?.state === "failed" ? "Could not apply" : "Applying to the grid"), q(ge, `${n(a)?.seconds ?? 0 ?? ""} s`);
  }), Q("click", m, v), Tt("close", R, () => x(s, !1)), Q("click", R, (te) => te.target === n(l) && x(s, !1)), Q("click", ie, () => x(s, !1)), k(t, g), St();
}
zt(["click"]);
var P1 = /* @__PURE__ */ A('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), Pi = /* @__PURE__ */ A("<option> </option>"), z1 = /* @__PURE__ */ A('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), C1 = /* @__PURE__ */ A('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function O1(t, e) {
  kt(e, !0);
  let r = ae(e, "candidate", 3, null), a = ae(e, "saving", 3, !1), s = ae(e, "counts", 3, null), o = ae(e, "busy", 3, !1);
  const l = [
    "dir_segment",
    "dir_under",
    "ext",
    "root",
    "kind",
    "width",
    "height",
    "long_edge",
    "camera",
    "dims"
  ], i = {
    dir_segment: ["="],
    dir_under: ["="],
    ext: ["=", "in"],
    root: ["=", "in"],
    kind: ["=", "in", "is null"],
    width: ["=", "<=", ">", "is null"],
    height: ["=", "<=", ">", "is null"],
    long_edge: ["=", "<=", ">", "is null"],
    camera: ["="],
    dims: ["="]
  }, c = {
    dir_segment: "Folder name",
    dir_under: "Folder and below",
    ext: "File type",
    root: "Top folder",
    kind: "Kind",
    width: "Width",
    height: "Height",
    long_edge: "Long side",
    camera: "Camera info (1 yes, 0 no)",
    dims: "Exact size"
  }, d = {
    "=": "is",
    in: "is one of",
    "<=": "at most",
    ">": "over",
    "is null": "is unknown"
  }, u = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), h = /* @__PURE__ */ Y(() => r() ? i[r().column] ?? ["="] : ["="]), v = /* @__PURE__ */ Y(() => !!r() && r().op !== "is null"), g = /* @__PURE__ */ Y(() => (r()?.decision ?? "exclude") === "exclude"), y = /* @__PURE__ */ Y(() => {
    if (!s())
      return o() ? "Counting…" : n(g) ? "Excludes these files." : "Keeps these files.";
    const z = s().candidate_excluded_paths - s().excluded_paths, C = In(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!z) return "Changes nothing with your current rules.";
    const B = `${vt(Math.abs(z))} ${Math.abs(z) === 1 ? "file" : "files"} (${C})`;
    return z > 0 ? `Excludes ${B} more.` : `Brings back ${B}.`;
  });
  function m(z, C) {
    const B = { ...r(), [z]: C };
    if (z === "column") {
      const U = i[C] ?? ["="];
      U.includes(B.op) || (B.op = U[0]), B.value = u.has(C) ? 0 : "";
    }
    z === "op" && C === "is null" && (B.value = null), z === "value" && u.has(B.column) && (B.value = Number(C) || 0), e.onedit(B);
  }
  var b = Ln(), S = Ve(b);
  {
    var M = (z) => {
      var C = P1(), B = f(C), U = f(B), O = p(B, 2);
      H((L) => q(U, `Showing ${L ?? ""}.`), [() => io(r()).toLowerCase()]), Q("click", O, function(...L) {
        e.onclear?.apply(this, L);
      }), k(z, C);
    }, R = (z) => {
      var C = C1(), B = f(C), U = f(B), O = f(U);
      O.value = O.__value = "exclude";
      var L = p(O);
      L.value = L.__value = "include";
      var E;
      js(U);
      var N = p(U, 2);
      gt(N, 21, () => l, Jn, (ve, Te) => {
        var Z = Pi(), ce = f(Z), Be = {};
        H(() => {
          q(ce, c[n(Te)]), Be !== (Be = n(Te)) && (Z.value = (Z.__value = n(Te)) ?? "");
        }), k(ve, Z);
      });
      var I;
      js(N);
      var W = p(N, 2);
      gt(W, 21, () => n(h), Jn, (ve, Te) => {
        var Z = Pi(), ce = f(Z), Be = {};
        H(() => {
          q(ce, d[n(Te)]), Be !== (Be = n(Te)) && (Z.value = (Z.__value = n(Te)) ?? "");
        }), k(ve, Z);
      });
      var D;
      js(W);
      var de = p(W, 2);
      {
        var ee = (ve) => {
          var Te = z1();
          H(() => Mr(Te, r().value ?? "")), Q("input", Te, (Z) => m("value", Z.currentTarget.value)), k(ve, Te);
        };
        $(de, (ve) => {
          n(v) && ve(ee);
        });
      }
      var ne = p(de, 2), G = f(ne);
      G.value = G.__value = "end";
      var xe = p(G);
      xe.value = xe.__value = "0";
      var he;
      js(ne);
      var ge = p(B, 2), ie = f(ge), te = f(ie), Se = f(te), Ee = p(te, 2), we = f(Ee), ke = p(ie, 2), Ce = f(ke), Fe = p(ke, 2);
      H(
        (ve, Te, Z) => {
          E !== (E = r().decision ?? "exclude") && (U.value = (U.__value = r().decision ?? "exclude") ?? "", cs(U, r().decision ?? "exclude")), I !== (I = r().column) && (N.value = (N.__value = r().column) ?? "", cs(N, r().column)), D !== (D = r().op) && (W.value = (W.__value = r().op) ?? "", cs(W, r().op)), he !== (he = ve) && (ne.value = (ne.__value = ve) ?? "", cs(ne, ve)), q(Se, n(y)), fe(Ee, "title", Te), q(we, Z), ke.disabled = a(), q(Ce, a() ? "Saving…" : n(g) ? "Exclude" : "Keep");
        },
        [
          () => String(r().at ?? "end"),
          () => Cv(r()),
          () => io(r())
        ]
      ), Q("change", U, (ve) => m("decision", ve.currentTarget.value)), Q("change", N, (ve) => m("column", ve.currentTarget.value)), Q("change", W, (ve) => m("op", ve.currentTarget.value)), Q("change", ne, (ve) => m("at", ve.currentTarget.value)), Q("click", ke, function(...ve) {
        e.onconfirm?.apply(this, ve);
      }), Q("click", Fe, function(...ve) {
        e.onclear?.apply(this, ve);
      }), k(z, C);
    };
    $(S, (z) => {
      r() && e.screen.rule === !1 ? z(M) : r() && z(R, 1);
    });
  }
  k(t, b), St();
}
zt(["click", "change", "input"]);
var L1 = /* @__PURE__ */ A('<span class="svelte-aof9c2"> </span>'), N1 = /* @__PURE__ */ A('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), I1 = /* @__PURE__ */ A('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), D1 = /* @__PURE__ */ A('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function F1(t, e) {
  kt(e, !0);
  let r = ae(e, "rules", 19, () => []), a = ae(e, "unmatched", 3, null), s = ae(e, "busy", 3, !1);
  var o = D1(), l = f(o), i = p(f(l));
  {
    var c = (m) => {
      var b = L1(), S = f(b);
      H(() => q(S, r().length)), k(m, b);
    };
    $(i, (m) => {
      r().length && m(c);
    });
  }
  var d = p(l, 2), u = f(d), h = p(d, 2), v = f(h);
  gt(v, 19, r, (m) => m.id, (m, b, S) => {
    var M = N1(), R = f(M), z = f(R), C = p(R, 2), B = f(C), U = p(C, 2);
    let O;
    var L = f(U), E = p(U, 2), N = f(E), I = p(E, 2), W = f(I), D = p(W, 2), de = p(D, 2);
    H(
      (ee, ne, G) => {
        q(z, n(S) + 1), fe(C, "title", n(b).predicate), q(B, ee), O = je(U, 1, "dec svelte-aof9c2", null, O, { exclude: n(b).decision === "exclude" }), q(L, n(b).decision === "exclude" ? "Exclude" : "Keep"), q(N, `${ne ?? ""} files · ${G ?? ""}`), W.disabled = s() || n(S) === 0, fe(W, "aria-label", `Move rule ${n(S) + 1} up`), D.disabled = s() || n(S) === r().length - 1, fe(D, "aria-label", `Move rule ${n(S) + 1} down`), de.disabled = s(), fe(de, "aria-label", `Delete rule ${n(S) + 1}`);
      },
      [
        () => io(n(b).term),
        () => vt(n(b).paths),
        () => In(n(b).bytes)
      ]
    ), Q("click", W, () => e.onmove(n(b), n(S) - 1)), Q("click", D, () => e.onmove(n(b), n(S) + 1)), Q("click", de, () => e.ondelete(n(b))), k(m, M);
  });
  var g = p(v, 2);
  {
    var y = (m) => {
      var b = I1(), S = p(f(b), 6), M = f(S);
      H((R, z) => q(M, `${R ?? ""} files · ${z ?? ""}`), [
        () => vt(a().paths),
        () => In(a().bytes)
      ]), k(m, b);
    };
    $(g, (m) => {
      a() && m(y);
    });
  }
  H(() => q(u, r().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), k(t, o), St();
}
zt(["click"]);
function ho(t) {
  return t.k ?? t.s;
}
function xa(t) {
  const e = t.m ?? [t];
  return {
    key: ho(t),
    ids: e.map((r) => r.id),
    shas: e.map((r) => r.s)
  };
}
function j1(t, e) {
  const r = new Map(e.map((o) => [o.key, o]));
  let a = !1;
  const s = t.map((o) => {
    const l = r.get(o.key);
    return l === void 0 || B1(o.ids, l.ids) ? o : (a = !0, l);
  });
  return a ? s : t;
}
function B1(t, e) {
  return t.length === e.length && t.every((r, a) => r === e[a]);
}
function zi(t, e) {
  const r = t.filter((a) => a.key !== e.key);
  return r.length === t.length ? [...t, e] : r;
}
function Uo(t, e, r) {
  if (!r) {
    const s = new Set(e.map((o) => o.key));
    return t.filter((o) => !s.has(o.key));
  }
  const a = new Set(t.map((s) => s.key));
  return [...t, ...e.filter((s) => !a.has(s.key))];
}
function q1(t) {
  return {
    stacks: t.filter((e) => e.ids.length > 1).length,
    photos: t.reduce((e, r) => e + r.ids.length, 0)
  };
}
function H1(t) {
  const e = Object.entries(t.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${Su(t.stacking)} sort=${t.sort} filters=${e.length ? e.join(",") : "none"}`;
}
function Su(t) {
  return t.on ? t.level === null ? "on" : `on level=${t.level}` : "off";
}
function Y1(t, e) {
  const r = e.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return H1(t) + `
` + r;
}
function U1() {
  let t = [], e = [], r = 0, a = 0, s = "plain", o = null, l = !1, i = 0;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(c, d, u, h, v = null, g = !1, y = Ha) {
      (!(d === a && u === s && v === o && g === l && y === i) || c[0] !== t[0] || c.length < r) && (e = [], r = 0, a = d, s = u, o = v, l = g, i = y), t = c, !(a <= 0) && (r = Zs(e, t, r, a, h, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. */
    dayAt(c) {
      const d = _n(e, c, c);
      return d ? Tr(t, e[d[0]].from, o) : void 0;
    },
    /** Every month there is and how far down it starts: `{day, top}`. */
    months: () => e.flatMap(
      (c) => (c.days ?? []).filter((d) => d.month).map((d) => ({ day: d.day, top: c.top - c.lead }))
    ),
    /** The row an item is in. */
    rowOf: (c) => e[Mu(e, c)],
    /** The first item whose whole row is below `y`. */
    firstBelow(c) {
      const d = _n(e, c, c);
      if (!d) return -1;
      const u = e[d[0]];
      return (u.top < c ? e[d[0] + 1] ?? u : u).from;
    },
    step: (c, d, u, h) => K1({ rows: e, items: t, width: a, look: s }, c, d, u, h)
  };
}
function Mu(t, e) {
  let r = 0, a = t.length - 1;
  for (; r < a; ) {
    const s = r + a >> 1;
    t[s].to <= e ? r = s + 1 : a = s;
  }
  return r;
}
function K1({ rows: t, items: e, width: r, look: a }, s, o, l, i = null) {
  const c = t[t.length - 1].to - 1, d = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (d !== void 0) return { at: Math.max(0, Math.min(c, d)), goal: null };
  const u = Mu(t, s);
  let h;
  if (o === "ArrowUp") h = u - 1;
  else if (o === "ArrowDown") h = u + 1;
  else if (o === "PageUp") h = Math.min(u - 1, b(t[u].top - l));
  else if (o === "PageDown") h = Math.max(u + 1, b(t[u].top + l));
  else return null;
  const v = Pr(t[u], e, r, a)[s - t[u].from], g = i ?? v.x + v.w / 2;
  if (h < 0 || h >= t.length) return { at: s, goal: g };
  const y = (S) => Math.max(S.x - g, g - S.x - S.w, 0);
  return { at: Pr(t[h], e, r, a).reduce(
    (S, M) => y(M) < y(S) ? M : S
  ).index, goal: g };
  function b(S) {
    return _n(t, S, S)[0];
  }
}
function W1(t, e, r, a = null) {
  const s = [];
  if (t.forEach(({ day: m, top: b }, S) => {
    if (!m) return;
    const M = m.slice(0, 4);
    s.at(-1)?.year !== M && s.push({ year: M, held: [] }), s.at(-1).held.push({ day: m, top: b, end: Math.max(b, Math.min(e, t[S + 1]?.top ?? e)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((m) => m.held), l = o[0].day > o.at(-1).day, i = s.length;
  let c = Math.max(12, Math.min(16, Math.floor((r - i * 24) / 12))), d = Math.min(36, Math.floor((r - 12 * c) / i));
  const u = d >= 14;
  u || (c = 14, d = Math.min(36, r / i));
  const h = u ? s.find((m) => m.year === a) ?? s[0] : null, v = i * d + (u ? 12 * c : 0) - Math.max(0, d - c);
  let g = Math.max(0, Math.floor((r - v) / 2));
  return { rungs: s.map((m) => {
    const b = { year: m.year, y: g, tall: d + (m === h ? 12 * c : 0), slots: Array(12).fill(null) }, S = m === h ? c : Math.max(0, d - c) / 12;
    for (const M of m.held) {
      const R = Number(M.day.slice(5, 7)) - 1, z = l ? 11 - R : R;
      b.slots[z] = { ...M, y: g + c + z * S, tall: S };
    }
    return g += b.tall, b;
  }), pitch: c, named: u, newest: l };
}
function Ko({ rungs: t }, e) {
  const a = (t.filter((l) => l.y <= e).at(-1) ?? t[0]).slots.filter(Boolean), s = a.filter((l) => l.y <= e).at(-1);
  if (!s) return { day: a[0].day, top: a[0].top };
  const o = s.tall ? Math.min(1, (e - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var G1 = /* @__PURE__ */ A("<b> </b>"), V1 = /* @__PURE__ */ A("<div><span> </span> <!></div>"), X1 = /* @__PURE__ */ A('<div role="presentation" aria-hidden="true"></div>');
function Z1(t, e) {
  kt(e, !0);
  let r = ae(e, "months", 19, () => []), a = ae(e, "hidden", 3, !1);
  const s = 140;
  let o = /* @__PURE__ */ re(
    null
    // the day it was when the month last changed; null is undated
  ), l = /* @__PURE__ */ re(
    0
    // the edge, in px
  ), i = /* @__PURE__ */ re(
    null
    // the pointer, down the edge
  ), c = /* @__PURE__ */ re(!1), d = /* @__PURE__ */ re(
    !1
    // the pointer is at the edge
  ), u = /* @__PURE__ */ re(
    null
    // the year that is open
  );
  const h = /* @__PURE__ */ Y(() => r().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), v = /* @__PURE__ */ Y(() => W1(r(), n(h), n(l), n(u))), g = /* @__PURE__ */ Y(() => n(v).rungs), y = /* @__PURE__ */ Y(() => n(i) === null || !n(g).length ? null : Ko(n(v), n(i))), m = /* @__PURE__ */ Y(() => {
    const N = Array.from({ length: 12 }, (I, W) => Cf(`2001-${String(W + 1).padStart(2, "0")}-01`).name[0]);
    return n(v).newest ? N.reverse() : N;
  });
  Rt(() => {
    const N = n(o)?.slice(0, 4);
    if (n(c) || !N) return;
    const I = setTimeout(() => x(u, N, !0), s);
    return () => clearTimeout(I);
  });
  let b = null;
  Rt(() => {
    a() || !r().length || (b = null, en(M));
  });
  function S({ day: N, top: I }) {
    window.scrollTo(0, I), b = { day: N, y: window.scrollY }, M();
  }
  function M() {
    b?.y !== window.scrollY && (b = null);
    const N = b ? b.day : e.dayAt(window.scrollY);
    N !== void 0 && N?.slice(0, 7) !== n(o)?.slice(0, 7) && x(o, N, !0), n(o) && x(u, n(u) ?? n(o).slice(0, 4), !0);
  }
  Rt(() => (document.documentElement.classList.toggle("years", !a()), () => document.documentElement.classList.remove("years"))), gn(() => (window.addEventListener("scroll", M, { passive: !0 }), () => window.removeEventListener("scroll", M)));
  const R = (N) => Math.max(0, Math.min(n(l), N.clientY - N.currentTarget.getBoundingClientRect().top));
  function z(N) {
    N.button !== 0 || !n(g).length || (N.preventDefault(), N.currentTarget.setPointerCapture(N.pointerId), x(c, !0), x(i, R(N), !0), S(Ko(n(v), n(i))));
  }
  function C(N) {
    const I = n(i);
    x(i, R(N), !0), n(c) && n(i) !== I && S(Ko(n(v), n(i)));
  }
  function B(N) {
    x(c, !1), x(i, null), N.pointerType !== "mouse" && x(d, !1);
  }
  function U() {
    n(c) || (x(d, !1), x(i, null));
  }
  var O = X1();
  let L, E;
  gt(O, 21, () => r().length > 1 ? n(g) : [], (N) => N.year, (N, I) => {
    const W = /* @__PURE__ */ Y(() => n(o)?.startsWith(n(I).year));
    var D = V1();
    let de, ee;
    var ne = f(D);
    let G;
    var xe = f(ne), he = p(ne, 2);
    gt(he, 17, () => n(I).slots, Jn, (ge, ie, te) => {
      var Se = G1();
      let Ee;
      It(Se, "", {}, { "--slot": te + 1 });
      var we = f(Se);
      H(
        (ke) => {
          Ee = je(Se, 1, "svelte-13u5rpl", null, Ee, ke), q(we, n(ie) ? n(m)[te] : "");
        },
        [
          () => ({
            none: !n(ie),
            here: n(W) && n(ie)?.day.startsWith(n(o).slice(0, 7)),
            aim: n(ie) && n(ie).day === n(y)?.day
          })
        ]
      ), k(ge, Se);
    }), H(
      (ge, ie) => {
        de = je(D, 1, "rung svelte-13u5rpl", null, de, { open: n(v).named && n(I).year === n(u) }), ee = It(D, "", ee, { "--y": `${n(I).y ?? ""}px` }), G = je(ne, 1, "svelte-13u5rpl", null, G, ge), q(xe, ie);
      },
      [
        () => ({
          here: n(W),
          aim: n(y)?.day.startsWith(n(I).year)
        }),
        () => n(I).year.slice(2)
      ]
    ), k(N, D);
  }), H(() => {
    L = je(O, 1, "edge svelte-13u5rpl", null, L, { using: n(d) }), fe(O, "hidden", a()), E = It(O, "", E, { "--pitch": `${n(v).pitch ?? ""}px` });
  }), Tt("pointerenter", O, () => x(d, !0)), Q("pointerdown", O, z), Q("pointermove", O, C), Q("pointerup", O, B), Tt("pointercancel", O, B), Tt("pointerleave", O, U), Wr(O, "clientHeight", (N) => x(l, N)), k(t, O), St();
}
zt(["pointerdown", "pointermove", "pointerup"]);
const na = 640, J1 = na * na / 2, yr = 32, Ci = 24, Oi = 8, Q1 = 3, $1 = 15e3, em = 2, tm = 4, nm = 80;
function rm(t, e, r) {
  const a = t.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), d = [], u = [];
  let h = [], v = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), y = /* @__PURE__ */ new Set(), m = 0, b = 0, S = 0, M = 0, R = !1, z = !1;
  function C(I) {
    if (!z) {
      h = I.slice(0, yr * (R ? s.length : Ci)), v = new Set(h);
      for (let W = h.length - 1; W >= 0; W--) {
        const D = o.get(h[W]);
        D !== void 0 && (o.delete(h[W]), o.set(h[W], D));
      }
      B();
    }
  }
  function B() {
    const I = performance.now();
    for (; !z && S < Q1 && d.length < Oi * 2; ) {
      const W = [];
      for (const D of h)
        if (!(o.has(D) || i.has(D) || I - (c.get(D) ?? -1 / 0) < $1) && W.push(D) === Oi)
          break;
      if (!W.length) return;
      for (const D of W) i.add(D);
      U(W);
    }
  }
  async function U(I) {
    S++;
    try {
      const W = await fetch("/g?l=" + I.join("."));
      if (!W.ok) throw new Error(String(W.status));
      const D = new Uint8Array(await W.arrayBuffer());
      let de = I.length;
      I.forEach((ee, ne) => {
        if (D[ne] !== 1) {
          c.set(ee, performance.now()), i.delete(ee);
          return;
        }
        d.push({ hash: ee, data: D.subarray(de, de += J1) });
      });
    } catch {
      for (const W of I)
        c.set(W, performance.now()), i.delete(W);
    }
    S--, !z && (d.length && !M && (M = requestAnimationFrame(E)), B());
  }
  function O() {
    for (; !R; ) L();
    if (l.length) return l.pop();
    for (const [I, W] of o)
      if (!(v.has(I) || g.has(I)))
        return o.delete(I), W;
    return null;
  }
  function L() {
    const I = t.createTexture();
    if (t.bindTexture(a, I), t.texStorage3D(a, 1, e, na, na, yr), t.getError() !== t.NO_ERROR) {
      t.deleteTexture(I), R = !0;
      return;
    }
    t.texParameteri(a, t.TEXTURE_MIN_FILTER, t.LINEAR), t.texParameteri(a, t.TEXTURE_WRAP_S, t.CLAMP_TO_EDGE), t.texParameteri(a, t.TEXTURE_WRAP_T, t.CLAMP_TO_EDGE);
    const W = s.push(I) * yr - yr;
    for (let D = yr - 1; D >= 0; D--) l.push(W + D);
    R = s.length === Ci;
  }
  function E() {
    if (M = 0, z) return;
    for (; u.length && t.getSyncParameter(u[0], t.SYNC_STATUS) === t.SIGNALED; )
      t.deleteSync(u.shift());
    const I = performance.now() + 2;
    for (; d.length && u.length < tm && performance.now() < I; ) {
      for (let W = 0; W < em && d.length; ) {
        const { hash: D, data: de } = d.shift();
        if (i.delete(D), !v.has(D)) continue;
        const ee = O();
        if (ee === null) {
          c.set(D, performance.now());
          continue;
        }
        t.bindTexture(a, s[Math.floor(ee / yr)]), t.compressedTexSubImage3D(a, 0, 0, 0, ee % yr, na, na, 1, e, de), o.set(D, ee), y.add(D), W++;
      }
      u.push(t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE, 0)), t.flush();
    }
    d.length && (M = requestAnimationFrame(E)), y.size && !b && (b = setTimeout(N, Math.max(0, m + nm - performance.now()))), B();
  }
  function N() {
    b = 0, m = performance.now();
    const I = y;
    y = /* @__PURE__ */ new Set(), r(I);
  }
  return {
    SIDE: na,
    want: C,
    /** Where a photograph's is, or null. */
    find(I) {
      const W = o.get(I);
      return W === void 0 ? null : { texture: s[Math.floor(W / yr)], layer: W % yr };
    },
    /** These stay where they are until something else is pinned. */
    pin(I) {
      g = I;
    },
    stop() {
      z = !0, cancelAnimationFrame(M), clearTimeout(b), d.length = 0, o.clear();
    }
  };
}
const Br = 256, Li = Br * Br / 2, am = 0.9, ka = 256, sm = 128, om = 64, Ni = 2, lm = 2, im = 5e3, cm = 8, um = 16, dm = 4, fm = 5, Ii = 1, Di = [4, 4, 4, 4, 3, 2], Wo = 21, Kl = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, hm = 12, vm = `#version 300 es
layout(location=0) in vec4 here; // x y w h
layout(location=1) in vec4 there;
layout(location=2) in vec4 crops; // u and v scale, here and there
layout(location=3) in vec4 look; // layer, radius, how deep in its stack or -1, fade
layout(location=4) in vec3 flat_;
layout(location=5) in vec2 parts; // how much of its height is drawn, here and there
uniform vec2 size;
uniform float from; // how far down each arrangement is
uniform float to;
uniform float turn; // how far on the way there, 0 to 1
uniform float spread; // above 0, shadows are being drawn and not photographs
flat out float seen;
out vec3 at;
out vec2 spot;
flat out vec2 extent;
flat out float radius;
flat out vec3 colour;
flat out float deep;
void main() {
  vec2 corner = vec2(gl_VertexID & 1, gl_VertexID >> 1);
  vec4 box = mix(here + vec4(0.0, from, 0.0, 0.0), there + vec4(0.0, to, 0.0, 0.0), turn);
  float drawn = mix(parts.x, parts.y, turn);
  float layer = look.x;
  // A shadow is only seen on the cards above, so the foot of the box casts none.
  float tall = spread > 0.0 ? min(drawn, look.y * 2.0) : drawn;
  vec2 p = mix(box.xy - spread, box.xy + vec2(box.z, tall) + spread, corner);
  vec2 clip = p / size;
  gl_Position = vec4(clip.x * 2.0 - 1.0, 1.0 - clip.y * 2.0, 0.0, 1.0);
  if (spread > 0.0 && look.z < 0.0) gl_Position = vec4(2.0, 2.0, 0.0, 1.0);
  spot = p - box.xy - box.zw * 0.5;
  at = vec3(spot / box.zw * mix(crops.xy, crops.zw, turn) + 0.5, layer);
  deep = look.z;
  // As glide.js has it.
  seen = look.w == 0.0 ? 1.0 : smoothstep(0.0, 1.0, (look.w < 0.0 ? 1.0 - turn : turn) * 1.3 - 0.3);
  extent = box.zw * 0.5;
  radius = look.y;
  colour = flat_;
}`, gm = `#version 300 es
precision mediump float;
precision mediump sampler2DArray;
uniform sampler2DArray sheet;
in vec3 at;
in highp vec2 spot;
flat in highp vec2 extent;
flat in float radius;
flat in vec3 colour;
flat in float deep;
flat in float seen;
uniform highp float spread;
uniform highp float px; // a CSS pixel
uniform highp float side; // of the pictures
uniform highp vec3 drops[2];
uniform vec3 shadow;
uniform vec4 rim;
uniform float shine;
uniform float dim;
out vec4 ink;
// The pictures have no smaller copies of themselves, so where one is drawn well under its own
// size a pixel is the mean of four looks at it. One look would leave gaps, and they shimmer
// as the picture shrinks.
vec3 picture() {
  highp vec2 across = dFdx(at.xy);
  highp vec2 down = dFdy(at.xy);
  highp float most = max(length(across), length(down)) * side;
  highp float reach = clamp(most - 1.0, 0.0, 1.0);
  if (reach == 0.0) return texture(sheet, at).rgb;
  highp vec2 a = (across * 0.375 + down * 0.125) * reach;
  highp vec2 b = (down * 0.375 - across * 0.125) * reach;
  return 0.25 * (texture(sheet, vec3(at.xy + a, at.z)).rgb + texture(sheet, vec3(at.xy - a, at.z)).rgb
    + texture(sheet, vec3(at.xy + b, at.z)).rgb + texture(sheet, vec3(at.xy - b, at.z)).rgb);
}
highp float outside(highp vec2 p) {
  highp vec2 q = abs(p) - extent + radius;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - radius;
}
void main() {
  highp float edge = outside(spot);
  if (spread > 0.0) {
    float clear = 1.0;
    for (int i = 0; i < 2; i++) {
      highp float far = outside(spot - vec2(0.0, drops[i].x * px)) / (drops[i].y * px);
      clear *= 1.0 - drops[i].z / (1.0 + exp(1.7 * far)); // near enough a blurred edge
    }
    float line = rim.a * clamp(0.5 - edge + px, 0.0, 1.0);
    ink = vec4(rim.rgb * line, line) + vec4(shadow, 1.0) * (1.0 - clear) * (1.0 - line);
    ink *= seen;
    return;
  }
  float cover = clamp(0.5 - edge, 0.0, 1.0);
  vec3 c = at.z < 0.0 ? colour : picture();
  if (deep >= 0.0) {
    c = mix(c, vec3(1.0), shine * clamp(0.5 + outside(spot - vec2(0.0, px)), 0.0, 1.0));
    c *= 1.0 - dim * deep;
  }
  ink = vec4(c * cover, cover) * seen;
}`;
function ml(t, e, r) {
  if (!t.w || !t.h || t.w <= 0 || t.h <= 0) return [1, 1];
  const a = t.w / t.h, s = e / r;
  return s > a ? [1, a / s] : [s / a, 1];
}
function Fi(t, e, { x: r, y: a, w: s, h: o }) {
  return Hl(t, e, s, o).map(({ rest: l }) => {
    const i = -l.y - o * (1 - l.s) / 2;
    return {
      x: r + s * (1 - l.s) / 2,
      y: a - i,
      w: s * l.s,
      h: o * l.s,
      shown: i + 6
    };
  });
}
const bl = (t) => t > Br * am;
function pm(t, e, r, a, s) {
  const o = s ? r - e * (1 + Ii) : e * Ii;
  return Math.round(Math.max(0, Math.min(t - o, a - r)));
}
function mm(t) {
  const e = t.createProgram();
  for (const [r, a] of [[t.VERTEX_SHADER, vm], [t.FRAGMENT_SHADER, gm]]) {
    const s = t.createShader(r);
    t.shaderSource(s, a), t.compileShader(s), t.attachShader(e, s);
  }
  return t.linkProgram(e), t.getProgramParameter(e, t.LINK_STATUS) ? e : null;
}
function bm(t, e) {
  const r = document.createElement("canvas");
  r.className = "painted", r.setAttribute("aria-hidden", "true");
  const a = r.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = a?.getExtension("WEBGL_compressed_texture_s3tc"), o = a && s ? mm(a) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = a.TEXTURE_2D_ARRAY, c = a.getParameter(a.MAX_TEXTURE_SIZE), d = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set(), v = [];
  let g = 0, y = !1, m = !1;
  a.useProgram(o);
  const b = (Le) => a.getUniformLocation(o, Le), S = b("size"), M = b("from"), R = b("to"), z = b("turn"), C = b("spread"), B = b("side"), U = a.createBuffer();
  a.bindBuffer(a.ARRAY_BUFFER, U);
  for (const Le of Di.keys())
    a.enableVertexAttribArray(Le), a.vertexAttribDivisor(Le, 1);
  a.enable(a.BLEND);
  const O = rm(a, l, (Le) => {
    for (const Je of Le) Ce.has(Je) && (ve = !0);
    ve && e.arrived();
  }), L = [];
  let E = 0, N = !1, I = 0, W = 0;
  function D() {
    for (; !m && !y && !N && E < Ni && E + L.length < Ni + lm; ) {
      const Le = e.next(om);
      if (!Le.length) break;
      for (const Je of Le) u.add(Je);
      ee(Le);
    }
    m || E || L.length || (h.size && !y && !W && I < cm && (W = setTimeout(de, im * 2 ** Math.min(I++, 4))), e.idle());
  }
  function de() {
    clearTimeout(W), W = 0, N = !1;
    for (const Le of h) u.delete(Le);
    h.clear(), D();
  }
  async function ee(Le) {
    E++;
    try {
      const Je = await fetch("/g?s=" + Le.join("."));
      if (!Je.ok) throw new Error(String(Je.status));
      const nt = new Uint8Array(await Je.arrayBuffer()), $e = Le.filter((Xe, Ne) => nt[Ne] === 1);
      $e.length && (L.push({ hashes: $e, data: nt.subarray(Le.length) }), I = 0), Le.forEach((Xe, Ne) => nt[Ne] === 1 || h.add(Xe));
    } catch {
      for (const Je of Le) h.add(Je);
      N = !0;
    }
    E--, !m && (L.length && xe(), D());
  }
  const ne = [];
  let G = 0;
  function xe() {
    !G && !m && (G = requestAnimationFrame(he));
  }
  function he() {
    if (G = 0, m) return;
    for (; ne.length && a.getSyncParameter(ne[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(ne.shift());
    const Le = performance.now() + 2;
    let Je = !1;
    for (; L.length && !y && ne.length < dm && performance.now() < Le; ) {
      const nt = L[0], $e = g % ka;
      if ($e === 0 && !ge()) break;
      const Xe = Math.min(um, nt.hashes.length, ka - $e);
      a.bindTexture(i, v[Math.floor(g / ka)]), a.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        $e,
        Br,
        Br,
        Xe,
        l,
        nt.data.subarray(0, Xe * Li)
      );
      for (const Ne of nt.hashes.splice(0, Xe))
        d.set(Ne, g++), ke.has(Ne) && (ve = !0);
      nt.data = nt.data.subarray(Xe * Li), nt.hashes.length || L.shift(), ne.push(a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE, 0)), a.flush(), Je = !0;
    }
    y && (L.length = 0), Je && e.arrived(), L.length && xe(), D();
  }
  function ge() {
    if (v.length >= sm)
      return y = !0, !1;
    const Le = a.createTexture();
    return a.bindTexture(i, Le), a.texStorage3D(i, 1, l, Br, Br, ka), a.getError() !== a.NO_ERROR ? (a.deleteTexture(Le), y = !0, !1) : (a.texParameteri(i, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(i, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(i, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), v.push(Le), !0);
  }
  let ie = 0, te = 0, Se = 0, Ee = 0, we = !0;
  const ke = /* @__PURE__ */ new Set(), Ce = /* @__PURE__ */ new Set();
  let Fe = /* @__PURE__ */ new Set(), ve = !1, Te = "";
  function Z() {
    const Le = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Le === Te && !we) return !1;
    Te = Le;
    const { rim: Je, ink: nt, drops: $e, shine: Xe, dim: Ne } = Kl[Te];
    return a.uniform1f(b("px"), Ee), a.uniform4fv(b("rim"), Je), a.uniform3fv(b("shadow"), nt), a.uniform3fv(b("drops"), $e), a.uniform1f(b("shine"), Xe), a.uniform1f(b("dim"), Ne), !0;
  }
  function ce(Le, Je, nt) {
    Je === te && Le === Se && nt === Ee || (te = Je, Se = Le, Ee = nt, r.width = Math.round(Le * nt), r.height = Math.round(Je * nt), r.style.width = Le + "px", r.style.height = Je + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(S, r.width, r.height), we = !0);
  }
  function Be({ rows: Le, items: Je, width: nt, look: $e, top: Xe, upward: Ne, vh: ht, whole: Ct, between: qt }) {
    if (m || nt <= 0) return;
    const J = window.devicePixelRatio || 1, oe = Math.min(ht * fm, Math.ceil(Ct), Math.floor(c / J));
    if (r.hidden = oe <= 0, r.hidden) return;
    ce(nt, oe, J), Z() && (we = !0);
    const Re = pm(Xe, ht, te, Ct, Ne), Ae = Xe - ie < ht * (Ne ? 2 : 0.25) && ie > 0 || ie + te - Xe - ht < ht * (Ne ? 0.25 : 2) && ie + te < Ct;
    if (!we && (!Ae || Re === ie)) return;
    we = !1, ie = Re, r.style.transform = "translateY(" + ie + "px)";
    const tt = [], ct = qt(ie, ie + te);
    for (let K = ct ? ct[0] : 0; ct && K <= ct[1]; K++) {
      const { top: _e, height: Pe } = Le[K];
      for (const { index: se, x: me, w: ye, dy: V } of Pr(Le[K], Je, nt, $e)) {
        const pe = { x: me, y: _e + V, w: ye, h: Pe - V };
        tt.push({ index: se, a: pe, b: pe, fade: 0 });
      }
    }
    const Qe = ot(tt, Je, $e, ie, ie);
    a.clear(a.COLOR_BUFFER_BIT), a.bindBuffer(a.ARRAY_BUFFER, U), a.bufferData(a.ARRAY_BUFFER, Qe.data, a.STREAM_DRAW), rt(Qe);
  }
  function ot(Le, Je, nt, $e, Xe) {
    const Ne = Ee;
    ke.clear(), Ce.clear(), Fe = /* @__PURE__ */ new Set(), ve = !1;
    const ht = [[], []];
    let Ct = 0;
    const qt = (Ae, tt, ct, Qe, K, _e, Pe) => {
      let se = d.get(Ae.s);
      se === void 0 && (ke.add(Ae.s), se = d.get(tt.s), Ae = tt);
      let me = se === void 0 ? null : v[Math.floor(se / ka)], ye = se === void 0 ? -1 : se % ka;
      const V = bl(Math.max(Qe.w, Qe.h, K.w, K.h) * Ne);
      if (_e <= 0 && (V || se === void 0)) {
        const Ue = O.find(Ae.s);
        Ue && ({ texture: me, layer: ye } = Ue), V && (Ue ? Fe : Ce).add(Ae.s);
      }
      const [pe, Ye] = ml(Ae, Qe.w, Qe.h), [Ze, et] = Qe === K ? [pe, Ye] : ml(Ae, K.w, K.h), Oe = ht[Pe ? 0 : 1][Math.max(0, _e)] ??= /* @__PURE__ */ new Map();
      let Ie = Oe.get(me);
      Ie || Oe.set(me, Ie = []), Ie.push(
        Qe.x * Ne,
        (Qe.y - $e) * Ne,
        Qe.w * Ne,
        Qe.h * Ne,
        K.x * Ne,
        (K.y - Xe) * Ne,
        K.w * Ne,
        K.h * Ne,
        pe,
        Ye,
        Ze,
        et,
        ye,
        (_e < 0 ? 3 : 5) * Ne,
        _e,
        Pe,
        ct[0],
        ct[1],
        ct[2],
        Math.min(Qe.shown ?? Qe.h, Qe.h) * Ne,
        Math.min(K.shown ?? K.h, K.h) * Ne
      ), Ct++;
    };
    for (const { index: Ae, a: tt, b: ct, fade: Qe } of Le) {
      const K = Je[Ae], _e = d.has(K.s) ? [0, 0, 0] : e.colour(K);
      if (!_e) {
        ke.add(K.s);
        continue;
      }
      const Pe = pl(nt, K);
      if (qt(K, K, _e, tt, ct, Pe.length ? 0 : -1, Qe), !Pe.length) continue;
      const se = Fi(nt, Pe.length, tt), me = tt === ct ? se : Fi(nt, Pe.length, ct);
      Pe.forEach((ye, V) => qt(ye, K, _e, se[V], me[V], V + 1, Qe));
    }
    for (const Ae of ht) Ae.reverse();
    const J = new Float32Array(Ct * Wo);
    let oe = 0;
    for (const Ae of ht.flat())
      for (const tt of Ae?.values() ?? [])
        J.set(tt, oe), oe += tt.length;
    const Re = ht.map(
      (Ae) => Ae.filter(Boolean).map(
        (tt) => [...tt].map(([ct, Qe]) => ({ texture: ct, floats: Qe.length }))
      )
    );
    return { data: J, passes: Re };
  }
  function rt({ passes: Le }) {
    let Je = 0;
    for (const nt of Le)
      for (const $e of nt) {
        nt.length > 1 && (a.blendFunc(a.DST_ALPHA, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(C, hm * Ee), We(Je, $e.reduce((Xe, { floats: Ne }) => Xe + Ne, 0))), a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(C, 0);
        for (const { texture: Xe, floats: Ne } of $e)
          a.bindTexture(i, Xe), a.uniform1f(B, v.includes(Xe) ? Br : O.SIDE), We(Je, Ne), Je += Ne;
      }
  }
  function We(Le, Je) {
    let nt = Le * 4;
    Di.forEach(($e, Xe) => {
      a.vertexAttribPointer(Xe, $e, a.FLOAT, !1, Wo * 4, nt), nt += $e * 4;
    }), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, Je / Wo);
  }
  const st = a.createBuffer();
  let lt = null;
  function at(Le, Je, nt, { width: $e, top: Xe, vh: Ne }) {
    if (m) return;
    const ht = window.devicePixelRatio || 1;
    r.hidden = !1, ce($e, Math.max(te, Ne), ht), (Xe < ie || Xe + Ne > ie + te) && (ie = Xe < ie ? Xe : Xe + Ne - te, r.style.transform = "translateY(" + ie + "px)"), Z(), we = !0, a.bindBuffer(a.ARRAY_BUFFER, st), (lt?.near !== Le.near || ve) && (lt = { near: Le.near, set: ot(Le.near, Le.items, Le.look, ...Le.down) }, a.bufferData(a.ARRAY_BUFFER, lt.set.data, a.STATIC_DRAW), O.pin(Fe)), a.uniform1f(M, (Je[0] + Xe - ie) * ht), a.uniform1f(R, (Je[1] + Xe - ie) * ht), a.uniform1f(z, nt), a.clear(a.COLOR_BUFFER_BIT), a.enable(a.SCISSOR_TEST), a.scissor(0, Math.floor((ie + te - Xe - Ne) * ht), r.width, Math.ceil(Ne * ht) + 1), rt(lt.set), a.disable(a.SCISSOR_TEST);
  }
  function ft() {
    lt = null, O.pin(/* @__PURE__ */ new Set()), a.uniform1f(M, 0), a.uniform1f(z, 0), we = !0;
  }
  function bt() {
    m = !0, clearTimeout(W), cancelAnimationFrame(G), L.length = 0, d.clear(), O.stop(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    m || (bt(), e.lost());
  }), t.prepend(r), {
    paint: Be,
    glide: at,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: ft,
    /** Whether a photograph's picture is here to draw. */
    has: (Le) => d.has(Le),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: O.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (Le) => Fe.has(Le),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Le) => u.has(Le),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      I = 0, N ? de() : D();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      we = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return ve && (we = !0), ve;
    },
    destroy() {
      bt(), a.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const $t = 8, $r = 18, jr = 5, vo = 24, _m = 1, wm = 400, ym = 380, ji = 50, xm = 16, Eu = (t, e, r) => t + (e - t) * r;
function Go(t, e, r, a, s = () => 0) {
  return Hl(t, e, r, a).map(({ rest: o, open: l }, i) => {
    const c = Eu(o.y, l.y, s(i));
    return { x: r * (1 - o.s) / 2, y: c + a * (1 - o.s) / 2, w: r * o.s, h: a * o.s };
  });
}
const za = ([t, e, r], a = 1) => `rgb(${t * 255} ${e * 255} ${r * 255} / ${a})`, Bi = /* @__PURE__ */ new Map();
function km(t, e) {
  const r = `${t} ${e}`;
  let a = Bi.get(r);
  if (a) return a;
  const { rim: s, ink: o, drops: l } = Kl[t];
  a = document.createElement("canvas"), a.width = Math.round((vo * 2 + 1) * e), a.height = Math.round(($t * 2 + $r + 24) * e);
  const i = a.getContext("2d", { willReadFrequently: !0 });
  i.scale(e, e);
  const c = (d) => {
    i.beginPath(), i.roundRect($t - d, $t - d, vo * 2 + 1 - ($t - d) * 2, 200, jr + d);
  };
  c(0), i.fillStyle = za(o);
  for (const [d, u, h] of [l.slice(3), l.slice(0, 3)])
    h && (i.shadowColor = za(o, h), i.shadowOffsetY = d * e, i.shadowBlur = u * 2 * e, i.fill());
  return i.shadowColor = "transparent", c(1), i.fillStyle = za(s, s[3]), i.fill(), Bi.set(r, a), a;
}
function Sm(t) {
  const e = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  let l = 0;
  function i(u) {
    u && a.add(u), l ||= requestAnimationFrame((h) => {
      l = 0;
      for (const v of s) v.draw(h);
      for (const v of [...a].slice(0, _m))
        a.delete(v), v.draw(h);
      (a.size || s.size) && i();
    });
  }
  async function c(u, h) {
    const v = new AbortController();
    r.set(u, { halt: v, decks: h });
    let g = null;
    try {
      const y = await fetch(t(u), { priority: "low", signal: v.signal });
      y.ok && (g = await createImageBitmap(await y.blob()));
    } catch {
    }
    if (!v.signal.aborted) {
      r.delete(u), g && (e.set(u, g), e.size > wm && e.delete(e.keys().next().value));
      for (const y of h) y.came(u);
    }
  }
  function d() {
    const u = document.createElement("canvas");
    u.className = "deck", u.setAttribute("aria-hidden", "true"), u.hidden = !0;
    const h = u.getContext("2d", { willReadFrequently: !0 }), v = /* @__PURE__ */ new Set();
    let g = null, y = !1, m = 0, b = 0, S = [], M = [];
    const R = { came: z, draw: C };
    function z(O) {
      v.delete(O), v.size || i(R);
    }
    function C(O, L = !1) {
      if (!g) return;
      const { frames: E, w: N, h: I, look: W, tint: D } = g;
      let de = !1;
      M = E.map((Ee, we) => {
        const ke = Math.min(1, Math.max(0, (O - b - ji - (we + 1) * xm) / ym));
        return de ||= ke < 1 && S[we] !== m, Eu(S[we] ?? 0, m, 1 - (1 - ke) ** 3);
      }), de ? s.add(R) : s.delete(R);
      const ee = window.devicePixelRatio || 1, ne = Go(W, E.length, N, I, () => 1), G = Math.ceil($t - ne[ne.length - 1].y), xe = Math.round((N + $t * 2) * ee), he = Math.round((G + $r) * ee);
      (u.width !== xe || u.height !== he) && (u.width = xe, u.height = he, u.style.width = N + $t * 2 + "px", u.style.height = G + $r + "px", u.style.top = -G + "px", u.style.left = -$t + "px");
      const ge = document.documentElement.dataset.theme === "light" ? "light" : "dark", ie = y ? getComputedStyle(u).getPropertyValue("--accent") : "";
      h.setTransform(1, 0, 0, 1, 0, 0), h.clearRect(0, 0, xe, he), h.setTransform(ee, 0, 0, ee, $t * ee, G * ee);
      const te = Go(W, E.length, N, I, (Ee) => M[Ee]);
      for (let Ee = te.length - 1; Ee >= 0; Ee--)
        B(te[Ee], E[Ee], D, Ee + 1, ge, ee, ie, L);
      if (L) return;
      const Se = h.createLinearGradient(0, jr - 1, 0, $r);
      Se.addColorStop(0, "rgb(0 0 0 / 0)"), Se.addColorStop(1, "rgb(0 0 0 / 1)"), h.globalCompositeOperation = "destination-out", h.fillStyle = Se, h.fillRect(-$t, jr - 1, N + $t * 2, $r), h.globalCompositeOperation = "source-over";
    }
    function B({ x: O, y: L, w: E, h: N }, I, W, D, de, ee, ne, G) {
      const { shine: xe, dim: he, rim: ge } = Kl[de];
      if (G) {
        const Ce = (Fe, ve) => {
          h.beginPath(), h.roundRect(O - Fe, L - Fe, E + Fe * 2, $r - L + jr * 2, jr + Fe), h.fillStyle = ve, h.fill();
        };
        Ce(1, za(ge, ge[3])), Ce(0, za(W.map((Fe) => Fe * (1 - he * D))));
        return;
      }
      const ie = km(de, ee), te = Math.min(vo, E / 2 + $t) * ee, Se = Math.min(N, $r - L), Ee = (Ce, Fe, ve, Te, Z) => h.drawImage(ie, Ce, 0, Fe, Z * ee, ve, L - $t, Te, Z);
      Ee(0, te, O - $t, te / ee, $t + Se), Ee(vo * ee, ee, O - $t + te / ee, E + $t * 2 - te * 2 / ee, $t + 1), Ee(ie.width - te, te, O + E + $t - te / ee, te / ee, $t + Se);
      const we = (Ce = 0) => h.roundRect(O, L + Ce, E, Se + jr, [jr, jr, 0, 0]);
      h.save(), h.beginPath(), we(), h.fillStyle = za(W), h.fill(), h.clip();
      const ke = e.get(I.s);
      if (ke) {
        const [Ce, Fe] = ml({ w: ke.width, h: ke.height }, E, N), [ve, Te] = [ke.width * Ce, ke.height * Fe], [Z, ce] = [(ke.width - ve) / 2, (ke.height - Te) / 2];
        h.drawImage(ke, Z, ce, ve, Te * Se / N, O, L, E, Se);
      }
      h.globalAlpha = ne ? 0.5 : he * D, h.fillStyle = ne || "#000", h.fillRect(O, L, E, Se), xe && (h.beginPath(), we(), we(1), h.globalAlpha = xe, h.fillStyle = "#fff", h.fill("evenodd")), h.restore();
    }
    function U() {
      for (const O of v) {
        const L = r.get(O);
        L && (L.decks.delete(R), !L.decks.size && (L.halt.abort(), r.delete(O)));
      }
      v.clear();
    }
    return {
      el: u,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. */
      show(O, L, E, N, I) {
        U(), g = { frames: O, w: L, h: E, look: N, tint: I ?? [0.12, 0.12, 0.14] }, u.hidden = !1, o.add(R), [m, b, S] = [0, 0, O.map(() => 0)];
        for (const { s: W } of O) {
          const D = e.get(W);
          if (D) {
            e.delete(W), e.set(W, D);
            continue;
          }
          v.add(W), r.has(W) ? r.get(W).decks.add(R) : c(W, /* @__PURE__ */ new Set([R]));
        }
        C(performance.now(), v.size > 0);
      },
      /** The cover is another size. */
      resize(O, L) {
        g && (Object.assign(g, { w: O, h: L }), C(performance.now()));
      },
      hide() {
        g && (U(), g = null, y = !1, u.hidden = !0, o.delete(R), a.delete(R), s.delete(R));
      },
      /** Pointed at, or not any more. */
      open(O) {
        !g || m === Number(O) || ([S, m, b] = [M, Number(O), performance.now()], O || (b -= ji), s.add(R), i(R));
      },
      /** Selected, or not any more. */
      wash(O) {
        y !== O && (y = O, g && i(R));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!g) return /* @__PURE__ */ new Map();
        const O = Go(g.look, g.frames.length, g.w, g.h, (L) => M[L]);
        return new Map(g.frames.map(({ id: L }, E) => [L, O[E]]));
      }
    };
  }
  return {
    create: d,
    /** The light on them has changed. */
    redraw() {
      for (const u of o) i(u);
    },
    destroy() {
      cancelAnimationFrame(l);
      for (const { halt: u } of r.values()) u.abort();
      r.clear(), e.clear();
    }
  };
}
const Mm = 1.35, Em = 1.55, Tm = 1.1, Am = 25, Rm = 15;
function Pm({ size: t, speed: e }, r, a, s = !1) {
  const o = s ? Am : Rm, l = a / 1e3, i = Math.log(t / r), c = (e + o * i) * l, d = Math.exp(-o * l), u = (i + c) * d, h = (e - o * c) * d;
  return Math.abs(u) < 4e-4 && Math.abs(h) < 0.01 ? { size: r, speed: 0 } : { size: r * Math.exp(u), speed: h };
}
function qi(t, e, r = null) {
  const a = e > t, s = (i, c) => a ? i / c : c / i, o = Yl.filter((i) => s(i, t) > 1);
  a || o.reverse();
  const l = o.filter((i) => s(i, t) <= (r ? Em : Mm));
  return r ? l.find((i) => s(r(i), r(t)) >= Tm) ?? l.at(-1) ?? null : l.filter((i) => s(e, i) >= 1).at(-1) ?? l[0] ?? null;
}
const Hi = (t, e, r) => Math.log(t / e) / Math.log(r / e);
function zm(t, e) {
  if (!t) return 1;
  const r = Math.min(1, Math.max(0, (t < 0 ? 1 - e : e) * 1.3 - 0.3));
  return r * r * (3 - 2 * r);
}
function Cm({ middle: t, y: e, whole: r, head: a, foot: s, vh: o }) {
  return Math.min(a, Math.max(o - s - r, e - t));
}
function Om(t, e, r, a) {
  const s = (m, b) => {
    const S = m.rows[b];
    return Pr(S, m.items, m.width, m.look).map(({ index: M, x: R, w: z, dy: C }) => ({
      index: M,
      x: R,
      y: S.top + C,
      w: z,
      h: S.height - C,
      top: S.top
    }));
  }, o = _n(t.rows, ...r), l = _n(e.rows, ...a);
  if (!o || !l) return [];
  const i = Math.min(t.rows[o[0]].from, e.rows[l[0]].from), c = Math.max(t.rows[o[1]].to, e.rows[l[1]].to), { ofA: d, ofB: u } = Nm(t.rows, e.rows, i, c, t.middle, r[1] - r[0]), h = [], v = ({ x: m, w: b }) => m + b <= 0 || m >= t.width, g = (m, [b, S]) => m.top + m.height >= b && m.top <= S;
  for (const [m, b] of d) {
    if (!g(t.rows[m], r) && !g(e.rows[b], a)) continue;
    const S = s(t, m), M = s(e, b), R = Math.max(S[0].index, M[0].index), z = Math.min(S[S.length - 1].index, M[M.length - 1].index), C = (B, U) => B[U - B[0].index];
    for (const B of S) {
      const { index: U } = B, O = U >= R && U <= z, L = U < R ? R : z, E = O ? C(M, U) : Yi(B, C(S, L), C(M, L));
      h.push({ index: U, a: B, b: E, only: O ? 0 : -1, fade: O || v(E) ? 0 : -1 });
    }
    for (const B of M) {
      const { index: U } = B;
      if (U >= R && U <= z) continue;
      const O = U < R ? R : z, L = Yi(B, C(M, O), C(S, O));
      h.push({ index: U, a: L, b: B, only: 1, fade: v(L) ? 0 : 1 });
    }
  }
  const y = (m, b, S, M, R) => {
    const [z, C] = go(m.rows, i, c);
    for (let B = z; B <= C; B++) {
      if (M.has(B) || !g(m.rows[B], S)) continue;
      const U = Im(m, b, M, B);
      for (const O of s(m, B)) {
        const L = U(O);
        h.push({ index: O.index, a: R < 0 ? O : L, b: R < 0 ? L : O, only: R, fade: R });
      }
    }
  };
  return y(t, e, r, d, -1), y(e, t, a, u, 1), h;
}
function go(t, e, r) {
  const a = (s) => {
    let o = 0, l = t.length - 1;
    for (; o < l; ) {
      const i = o + l >> 1;
      t[i].to <= s ? o = i + 1 : l = i;
    }
    return o;
  };
  return [a(e), a(r - 1)];
}
function Lm(t, e, r) {
  let [a] = go(t, e, r), s = 0;
  for (; t[a] && t[a].from < r; a++)
    s += (Math.min(r, t[a].to) - Math.max(e, t[a].from)) * Math.log(t[a].height);
  return Math.exp(s / (r - e));
}
function Nm(t, e, r, a, s = 0, o = 1 / 0) {
  const [l, i] = go(t, r, a), [c, d] = go(e, r, a), u = [];
  for (let g = l, y = c; g <= i && y <= d; ) {
    const m = Math.min(t[g].to, e[y].to) - Math.max(t[g].from, e[y].from), b = Math.abs(t[g].top + t[g].height / 2 - s);
    m > 0 && u.push({ i: g, j: y, worth: m / (1 + 2 * b / o) }), t[g].to < e[y].to ? g++ : y++;
  }
  u.sort((g, y) => y.worth - g.worth);
  const h = /* @__PURE__ */ new Map(), v = /* @__PURE__ */ new Map();
  for (const { i: g, j: y } of u)
    h.has(g) || v.has(y) || (h.set(g, y), v.set(y, g));
  return { ofA: h, ofB: v };
}
function Yi(t, e, r) {
  const a = r.h / e.h, o = t.x > e.x ? r.x + r.w + (t.x - e.x - e.w) * a : r.x + (t.x - e.x) * a, l = r.top;
  return { x: o, y: l + (t.y - t.top) * a, w: t.w * a, h: t.h * a, top: l };
}
function Im(t, e, r, a) {
  const s = e.size / t.size, o = (v) => v.top + v.height / 2, l = (v) => {
    for (let g = a + v; t.rows[g] && Math.abs(g - a) < 12; g += v)
      if (r.has(g)) return { here: o(t.rows[g]), there: o(e.rows[r.get(g)]) };
    return null;
  }, i = o(t.rows[a]), c = l(-1), d = l(1), u = c ?? d ?? { here: t.middle, there: e.middle }, h = c && d ? c.there + (d.there - c.there) * (i - c.here) / (d.here - c.here) : u.there + (i - u.here) * s;
  return (v) => ({ ...v, y: v.y + h - i, top: v.top + h - i });
}
const Ui = 2500, Dm = 6e4, Fm = 1500, Ki = 2, jm = 200, Wi = 0.5, Bm = 2, qm = 2, Hm = 3e3, Ym = 4, Gi = 1, Vo = 2, Vi = 4, Um = 3e7, qs = 1.2, Hs = 110, Km = 40, Wm = 2200, Xi = 120, Gm = 450, Vm = 4, Xm = 80, Zi = 150, Zm = 900, Jm = 4, Qm = 400, Ji = 4, Qi = 1, $m = 200, Vt = /* @__PURE__ */ new WeakMap();
function e0(t) {
  return Vt.get(t).photo.getBoundingClientRect();
}
function t0(t) {
  const { cards: e, photo: r, deck: a } = Vt.get(t), s = /* @__PURE__ */ new Map(), o = r.getBoundingClientRect();
  for (const [l, { x: i, y: c, w: d, h: u }] of a?.boxes() ?? [])
    s.set(l, new DOMRect(o.left + i, o.top + c, d, u));
  for (const l of e)
    l.hidden || s.set(Number(l.dataset.id), l.getBoundingClientRect());
  return s;
}
function n0(t, e, r) {
  const a = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], d = [];
  let u = null;
  const h = Sm(bi);
  let v = 0, g = r.look ?? "plain", y = g, m = r.order ?? null, b = r.beside ?? !1, S = r.tall ?? Ha, M = Pa(S), R = 0, z = null, C = null, B = null, U = null, O = !1, L = !1, E = 0, N = 0, I = 0, W = r.onState || (() => {
  }), D = !0, de = 0, ee = !1, ne = !1, G = null, xe = !1;
  function he(w) {
    if (E <= 0) return;
    const T = s.length, P = ze ? ze.began : M;
    if (v = Zs(s, a, v, E, w, g, m, b, P), s.length > T) {
      const F = s[s.length - 1];
      R = F.top + F.height + tn;
      for (const X of s.slice(T)) o.push(...qo(X, a, E, g));
    }
    ie();
  }
  function ge() {
    if (C === null || O || E <= 0 || v >= C) return 0;
    const w = s.length ? v / s.length : Math.max(1, E / M), T = s.length ? R / s.length : M + tn, P = Math.round((C - v) / w * T);
    return Math.max(0, Math.min(P, Um - R));
  }
  function ie() {
    t.style.height = R + ge() + "px", e.style.top = Math.max(0, R - 1) + "px";
  }
  function te() {
    return window.scrollY - t.offsetTop;
  }
  function Se(w) {
    for (const X of [c, i])
      for (let ue = X.length - 1; ue >= 0; ue--)
        if (X[ue].classList.contains("stacked") === w) return X.splice(ue, 1)[0];
    const T = document.createElement("div");
    T.className = w ? "tile stacked" : "tile", T.tabIndex = -1;
    const P = document.createElement("div");
    P.className = "tile-photo";
    const F = document.createElement("img");
    return F.decoding = "async", F.draggable = !1, F.addEventListener("load", () => {
      Vt.get(T).thumbed = !0, lt(T);
    }), F.addEventListener("error", () => T.classList.add("missing")), P.appendChild(F), T.appendChild(P), Vt.set(T, { img: F, photo: P, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), r.extend && r.extend(T), T;
  }
  function Ee(w, T, P = !1) {
    const F = Vt.get(T);
    for (const X of [F.img, ...F.cards.map((ue) => ue.firstChild)])
      X.complete || X.removeAttribute("src");
    if (st(F), F.deck?.hide(), F.asked = F.thumbed = !1, T.classList.remove("loaded", "missing", "error", "found"), F.photo.style.backgroundImage = "", l.delete(w), ye.delete(w), F.kept = P && !T.contains(document.activeElement), F.kept) {
      c.push(T);
      return;
    }
    T.remove(), i.push(T);
  }
  function we(w) {
    const T = Vt.get(w);
    if (!T.asked) return;
    T.cards.slice(0, T.frames.length).every((F) => F.firstChild.complete) && w.classList.add("dealt");
  }
  function ke(w, T) {
    const P = Vt.get(w);
    for (!u && !P.deck && (P.deck = h.create(), w.insertBefore(P.deck.el, P.photo)); u && P.cards.length < T; ) {
      const F = document.createElement("div");
      F.className = "print", F.hidden = !0;
      const X = document.createElement("img");
      X.decoding = "async", X.draggable = !1, X.fetchPriority = "low", X.addEventListener("load", () => {
        F.classList.add("in"), we(w);
      }), X.addEventListener("error", () => we(w)), F.appendChild(X), w.insertBefore(F, w.firstChild), F.style.setProperty("--deep", String(P.cards.length + 1)), P.cards.push(F);
    }
    P.tally || (P.tally = document.createElement("span"), P.tally.className = "tally-chip", P.tally.textContent = "0", P.photo.appendChild(P.tally));
  }
  function Ce(w, T, P, F, X) {
    const ue = Vt.get(w);
    P.length && ke(w, P.length), w.classList.remove("dealt"), ue.frames = u ? P : [], ue.w = F, ue.h = X, !u && P.length && ue.deck.show(P, F, X, g, oe(T));
    for (const _ of ue.cards)
      _.hidden || (_.hidden = !0, _.className = "print");
    ue.tally && (ue.tally.firstChild.data = String(T.n));
  }
  function Fe(w, T) {
    const P = Hl(g, w.frames.length, w.w, w.h);
    w.frames.forEach((F, X) => {
      const ue = w.cards[X];
      ue.dataset.id = String(F.id), ue.className = T ? "print" : "print prompt", ue.style.setProperty("--rest", Le(P[X].rest)), ue.style.setProperty("--open", Le(P[X].open)), ue.hidden = !1, ue.firstChild.src = bi(F.s);
    });
  }
  const ve = /* @__PURE__ */ new Set(), Te = /* @__PURE__ */ new Map();
  let Z = 0;
  const ce = (w, T) => r.sharp && !ve.has(w.s) && gg(w, T.w, T.h, devicePixelRatio);
  function Be(w = te(), T = window.innerHeight) {
    if (!r.sharp || !D || ze || u && Ne >= qs) return;
    const P = u ? 0 : Math.min(T, Ne * Zi) * (ee ? -1 : 1), F = [];
    for (const [X, ue] of l) {
      const _ = Vt.get(ue), j = a[X];
      if (!_.edge && !ce(j, _)) continue;
      const le = _.y + _.h / 2 - w - T / 2, Me = Math.abs(le - P) - _.h / 2, Ge = Math.max(_.w, _.h) * devicePixelRatio;
      _.edge && Me > T * 2 ? (st(_), lt(ue)) : ta(Ge) > _.edge && Me < T && F.push({ el: ue, item: j, away: Me, long: Ge });
    }
    F.sort((X, ue) => X.away - ue.away);
    for (const { el: X, item: ue, long: _ } of F.slice(0, Vm - Z)) ot(X, ue.s, _);
  }
  async function ot(w, T, P) {
    const F = Vt.get(w), X = new Image();
    We(F), F.coming = X;
    const ue = new Promise((_, j) => F.halt = j);
    F.edge = ta(P), X.alt = "", X.draggable = !1, X.src = co(T, P), Z++;
    try {
      const _ = X.decode().catch((j) => {
        if (F.coming !== X || mn || F.edge === ta(1 / 0)) throw j;
        return F.edge = ta(1 / 0), X.src = co(T), X.decode();
      });
      await Promise.race([_, ue]), F.coming === X && rt(F, T, X);
    } catch {
      F.coming === X && (F.coming = null, F.sharp || (F.edge = 0, ve.add(T)));
    }
    lt(w), Z--, Be(ht.top, ht.vh);
  }
  function rt(w, T, P) {
    w.sharp?.remove(), w.sharp = P, w.coming = null, w.img.after(P), Te.delete(T), Te.set(T, { img: P, edge: w.edge }), Te.size > Xm && Te.delete(Te.keys().next().value);
  }
  function We(w) {
    w.coming?.removeAttribute("src"), w.coming = null, w.halt?.();
  }
  function st(w) {
    w.sharp?.remove(), We(w), w.sharp = null, w.edge = 0;
  }
  function lt(w) {
    const T = Vt.get(w), P = a[Number(w.dataset.index)];
    if (!P || !T.thumbed) return;
    const F = !T.sharp && w.classList.contains("backed") && u?.clear(P.s) && ce(P, T);
    w.classList.toggle("loaded", !F);
  }
  let at = null, ft = 0;
  function bt(w, T) {
    if (!u) return;
    const P = Ne === 0;
    if (clearTimeout(ft), P || (ft = setTimeout(() => {
      !D || ze || (Ne = 0, bt(te(), window.innerHeight));
    }, Hs)), at && at.tall === M && at.still === P && at.count === s.length && Math.abs(at.top - w) < T / 4) return;
    at = { top: w, tall: M, still: P, count: s.length };
    const X = ee ? -1 : 1, ue = w + T / 2 + Ne * Zi * X, [_, j] = ee ? [Ji, Qi] : [Qi, Ji], le = _n(s, ue - T * (0.5 + _), ue + T * (0.5 + j));
    if (!le) return u.want([]);
    const Me = [];
    for (let dt = le[0]; dt <= le[1]; dt++) {
      const Mt = s[dt], wt = (Mt.top + Mt.height / 2 - ue) * X;
      Me.push({ row: Mt, away: wt < 0 ? -wt * 2 : wt });
    }
    Me.sort((dt, Mt) => dt.away - Mt.away);
    const Ge = [];
    for (const { row: dt } of Me)
      for (const { index: Mt, w: wt } of Pr(dt, a, E, g))
        (bl(Math.max(wt, dt.height) * devicePixelRatio) || P && Ge.length < $m) && Ge.push(a[Mt].s);
    u.want(Ge);
  }
  const Le = ({ y: w, s: T }) => `translateY(${w.toFixed(2)}px) scale(${T.toFixed(4)})`;
  let Je = 0;
  function nt(w = te()) {
    if (clearTimeout(Je), Je = 0, g === "plain" || !D || !u) return;
    const T = window.innerHeight, P = w - T / 2, F = _n(s, P, P + T * 2);
    if (F)
      for (let X = s[F[0]].from; X < s[F[1]].to; X++) {
        const ue = Vt.get(l.get(X));
        if (!ue || ue.asked || (ue.asked = !0, !ue.frames.length)) continue;
        const _ = l.get(X).classList.contains("backed");
        Fe(ue, Ne === 0 && !ue.kept && !_ && V.has(X));
      }
  }
  let $e = 0, Xe = 0, Ne = 0, ht = { top: 0, vh: window.innerHeight };
  function Ct({ top: w, vh: T }) {
    Ne < qs ? (nt(w), Be(w, T)) : (u || Be(w, T), clearTimeout(Je), Je = setTimeout(() => {
      Ne = 0, nt(), Be();
    }, Hs));
  }
  function qt(w, T, P, F, X, ue) {
    let _ = l.get(w);
    const j = a[w];
    if (ye.delete(w)) {
      const le = Vt.get(_);
      le.w = F, le.h = X, le.deck?.resize(F, X), _.classList.contains("loaded") || d.push(w);
    }
    if (!_) {
      const le = pl(g, j);
      _ = Se(le.length > 0), _.dataset.index = String(w);
      const Me = Vt.get(_).img;
      Ce(_, j, le, F, X), Me.fetchPriority = ue ? "high" : "low", _.classList.remove("loaded", "missing"), Me.src = Ea(j.s), Me.complete && Me.naturalWidth && (Vt.get(_).thumbed = !0, _.classList.add("loaded"));
      const Ge = u?.has(j.s) ?? !1;
      _.classList.toggle("backed", Ge);
      const dt = ce(j, Vt.get(_)) ? Te.get(j.s) : null;
      dt && !dt.img.isConnected && dt.edge >= ta(Math.max(F, X) * devicePixelRatio) && (Vt.get(_).edge = dt.edge, rt(Vt.get(_), j.s, dt.img)), Ge || d.push(w), r.fill && r.fill(_, j), J(_), _.isConnected || t.appendChild(_), l.set(w, _);
    }
    Vt.get(_).y = P, _.style.width = F + "px", _.style.height = X + "px", _.style.transform = "translate(" + T + "px," + P + "px)";
  }
  function J(w) {
    Vt.get(w).deck?.wash(w.dataset.selected === "on" && t.classList.contains("selecting"));
  }
  function oe(w) {
    return w.tint === void 0 && (w.tint = w.th ? r.average(w.th) : null), w.tint;
  }
  function Re(w, T) {
    T.th && (T.url === void 0 && (T.url = r.thumbHash(T.th)), T.url && (Vt.get(w).photo.style.backgroundImage = "url(" + T.url + ")"));
  }
  function Ae() {
    I = 0;
    const w = performance.now() + Ym, T = [];
    for (const F of d) {
      const X = l.get(F);
      X && !X.classList.contains("loaded") && T.push(F);
    }
    T.sort((F, X) => Number(V.has(X)) - Number(V.has(F)));
    let P = 0;
    for (; P < T.length && performance.now() < w; ) {
      const F = T[P++];
      Re(l.get(F), a[F]);
    }
    d.length = 0;
    for (const F of T.slice(P)) d.push(F);
    d.length && (I = requestAnimationFrame(Ae));
  }
  const tt = /* @__PURE__ */ new Map(), ct = [];
  let Qe = "";
  function K(w, T) {
    const P = o.length ? _n(o, w - T, w + T * 2) : null, F = P ? P.join() : "";
    if (F !== Qe) {
      Qe = F;
      for (const [X, ue] of tt)
        P && X >= P[0] && X <= P[1] || (tt.delete(X), ue.remove(), ct.push(ue));
      for (let X = P?.[0] ?? 0; P && X <= P[1]; X++) {
        if (tt.has(X)) continue;
        const ue = o[X], _ = ct.pop() ?? r.makeHead();
        _.dataset.head = String(X), _e(_, ue), t.appendChild(_), tt.set(X, _);
      }
    }
  }
  function _e(w, T) {
    w.style.width = T.w + "px", w.style.height = T.height + "px", w.style.transform = "translate(" + T.x + "px," + T.top + "px)", r.fillHead(w, T, se(T.at));
  }
  function Pe() {
    for (const w of tt.values())
      w.remove(), ct.push(w);
    tt.clear(), o.length = 0, Qe = "";
  }
  function se(w) {
    const T = Tr(a, w, m);
    let P = w + 1;
    for (; P < a.length && Tr(a, P, m) === T; ) P++;
    return a.slice(w, P);
  }
  let me = 0;
  const ye = /* @__PURE__ */ new Set(), V = /* @__PURE__ */ new Set();
  let pe = 0, Ye = 0;
  function Ze(w, T, P) {
    cancelAnimationFrame(pe), pe = 0;
    const F = P ? 1 / 0 : performance.now() + qm, X = s[w[0]].from, ue = s[w[1]].to, _ = [];
    for (const He of l.keys()) (He < X || He >= ue) && _.push(He);
    const j = [];
    for (let He = w[0]; He <= w[1]; He++) j.push(He);
    const le = window.innerHeight, Me = (He) => He.top < T + le && He.top + He.height > T, Ge = (He) => Me(He) ? 0 : He.top < T === ee ? 1 : 2;
    j.sort((He, Nt) => Ge(s[He]) - Ge(s[Nt]) || (ee ? Nt - He : He - Nt)), V.clear();
    for (const He of j) {
      if (!Me(s[He])) break;
      for (let Nt = s[He].from; Nt < s[He].to; Nt++) V.add(Nt);
    }
    let dt = !1, Mt = 0;
    const wt = !qe(T, le);
    for (const He of j) {
      const Nt = s[He];
      if (!(!ye.size && l.has(Nt.from) && l.has(Nt.to - 1))) {
        if (!(wt && Me(Nt)) && F < 1 / 0 && (dt = Mt++ >= Bm || performance.now() > F))
          break;
        for (let xn = Nt.from; xn < Nt.to && _.length; xn++) {
          const pn = _.pop();
          Ee(pn, l.get(pn), !0);
        }
        et(Nt, Me(Nt));
      }
    }
    for (const He of c) He.remove();
    for (i.push(...c.splice(0)); _.length && !(dt ||= performance.now() > F); ) {
      const He = _.pop();
      Ee(He, l.get(He));
    }
    dt && (pe = requestAnimationFrame(() => Oe())), d.length && !I && (I = requestAnimationFrame(Ae));
  }
  function et(w, T) {
    for (const P of Pr(w, a, E, g))
      qt(P.index, P.x, w.top + P.dy, P.w, w.height - P.dy, T);
  }
  function Oe(w = !1) {
    if (!D || ze) return;
    const T = window.innerHeight, P = window.scrollY, F = P - t.offsetTop, X = performance.now();
    if (ht = { top: F, vh: T }, P !== $e) {
      ee = P > 0 && P < $e;
      const Me = Math.max(1, X - Xe);
      Ne += (Math.abs(P - $e) / Me - Ne) * (1 - Math.exp(-Me / Km)), $e = de = P, Xe = X;
    } else X - Xe >= Hs && (Ne = 0);
    u?.paint({
      rows: s,
      items: a,
      width: E,
      look: g,
      top: F,
      upward: ee,
      vh: T,
      whole: R,
      between: (Me, Ge) => _n(s, Me, Ge)
    }), bt(F, T), K(F, T);
    const ue = qe(F, T), _ = ue ? Wi : ee ? Vo : Gi, j = ue ? Wi : ee ? Gi : Vo, le = _n(s, F - T * _, F + T * (1 + j));
    if (le) {
      if (P !== me && (me = P, Ft = ee ? Math.max(0, s[le[0]].from - jm) : s[le[0]].from), clearTimeout(Ye), !w && Ne >= qs && ue) {
        clearTimeout(Je), Ye = setTimeout(Oe, Hs);
        return;
      }
      Ze(le, F, w), Ue(le, T), Ct(ht);
    }
  }
  const Ie = /* @__PURE__ */ new Map();
  function Ue(w, T) {
    if (u || !r.readAhead || Ne < qs) return;
    const P = ee ? -1 : 1, F = Math.min(Ne * Zm, T * Jm), X = s[ee ? w[0] : w[1]];
    for (let ue = (ee ? w[0] : w[1]) + P; s[ue] && !(Math.abs(s[ue].top - X.top) > F); ue += P)
      for (let _ = s[ue].from; _ < s[ue].to; _++) {
        const { s: j } = a[_];
        if (Ie.has(j)) continue;
        const le = new Image();
        le.fetchPriority = "low", le.src = Ea(j), Ie.set(j, le);
      }
    for (const [ue, _] of Ie) {
      if (Ie.size <= Qm) break;
      _.complete || _.removeAttribute("src"), Ie.delete(ue);
    }
  }
  function qe(w, T) {
    const P = u && _n(s, w, w + T);
    if (!P) return !1;
    const F = s[P[0]].from, X = s[P[1]].to;
    let ue = 0;
    for (let _ = F; _ < X; _++) u.has(a[_].s) || ue++;
    return ue <= (X - F) * 0.1;
  }
  function it(w = te()) {
    return E <= 0 || !D ? !1 : R - (w + window.innerHeight) < Ui;
  }
  function mt() {
    return r.readAhead && D && E > 0 && !O && a.length < Dm;
  }
  function ut() {
    mt() ? Lt(!0) : u ? u.load() : pt();
  }
  function pt() {
    for (let w = 0; w < Ki; w++) rr();
  }
  let Ot = Promise.resolve();
  function Lt(w = !1) {
    return L || O || xe || (L = !0, Ot = _t(w)), Ot;
  }
  function Dt(w) {
    typeof w.stacks == "number" ? (C = w.stacks, B = typeof w.total == "number" ? w.total : null, U = w.stacked ?? null) : typeof w.total == "number" && (C = w.total);
  }
  function Kt(w, T) {
    for (const P of w.photos) a.push(P);
    z = w.next, O = z === null, Dt(w), he(O), u?.spoil(), Oe(), u?.load(), W({ loading: !T, count: a.length, exhausted: O, total: C, tiles: B, stacked: U });
  }
  async function be() {
    const w = N, T = G;
    let P = !1;
    W({ loading: !0, exhausted: !1 });
    try {
      const F = await r.fetchPage(null);
      if (w !== N) return;
      const X = [];
      Zs(X, F.photos, 0, E, F.next === null, g, T.order, T.beside, M);
      const ue = X.findIndex((j) => j.top > window.innerHeight - t.offsetTop), _ = F.photos.slice(0, X[ue < 0 ? X.length - 1 : ue]?.to ?? 0);
      if (await De(_, T.pictures), w !== N) return;
      Ke(T.order, T.beside), Kt(F, !1);
    } catch (F) {
      if (P = !0, w !== N) return;
      Ke(T.order, T.beside), W({ error: String(F) });
    } finally {
      w === N && (L = !1, W({ loading: !1, count: a.length, exhausted: O, total: C, tiles: B, stacked: U }), !P && !O && it() ? Lt() : P || ut());
    }
  }
  function De(w, T) {
    const P = w.filter(({ s: F }) => !u?.has(F)).map(({ s: F }) => {
      const X = new Image();
      return T.push(X), X.fetchPriority = "high", X.src = Ea(F), X.decode().catch(() => {
      });
    });
    return Promise.race([Promise.all(P), new Promise((F) => setTimeout(F, Fm))]);
  }
  function Ke(w, T) {
    G = null, pr(), m = w, b = T;
    for (const [P, F] of Array.from(l)) Ee(P, F);
    a.length = 0, s.length = 0, Pe(), d.length = 0, v = 0, R = 0, un = Tn = null, z = null, C = null, B = null, U = null, O = !1, t.style.height = "0px", u?.spoil(), de = 0, D && window.scrollTo(0, 0);
  }
  async function _t(w) {
    const T = N;
    let P = !1;
    W({ loading: !w, count: a.length, exhausted: O, total: C, tiles: B, stacked: U });
    try {
      do {
        const F = await r.fetchPage(z);
        if (T !== N) return;
        Kt(F, w);
      } while (!O && it());
    } catch (F) {
      P = !0, T === N && W({ error: String(F) });
    } finally {
      T === N && (L = !1, W({ loading: !1, count: a.length, exhausted: O, total: C, tiles: B, stacked: U }), P || ut());
    }
  }
  const Ht = /* @__PURE__ */ new Set();
  let Wt = 0, Ft = 0;
  function Yt(w) {
    for (let T = 0; T < a.length; T++) {
      Ft >= a.length && (Ft = 0);
      const P = w(a[Ft]);
      if (P) return P;
      Ft++;
    }
    return null;
  }
  const yn = () => Yt(({ s: w }) => Ht.has(w) || u?.has(w) ? null : w);
  function vr(w) {
    const T = /* @__PURE__ */ new Set(), P = ({ s: ue }) => !T.has(ue) && !u.asked(ue), F = (ue) => P(ue) ? ue.s : null, X = (ue) => pl(g, ue).find(P)?.s;
    for (const ue of [F, X])
      for (let _; T.size < w && (_ = Yt(ue)); ) T.add(_);
    return [...T];
  }
  async function rr() {
    if (!r.readAhead || r.sparing || Wt >= Ki) return;
    Wt++;
    let w = 0;
    for (let T; D && !L && w < 3 && (T = yn()) !== null; ) {
      Ht.add(T);
      try {
        await (await fetch(Ea(T), { priority: "low" })).arrayBuffer(), w = 0;
      } catch {
        w++, Ht.delete(T), await new Promise((P) => setTimeout(P, 1e3));
      }
    }
    Wt--;
  }
  let ln = 0;
  function cn() {
    D && (de = window.scrollY, !ln && (ln = requestAnimationFrame(() => {
      ln = 0;
      const w = te();
      Oe(), Bt && Zr(), it(w) && Lt();
    })));
  }
  let un = null;
  function ar() {
    const w = _n(s, te(), te() + window.innerHeight), T = [];
    if (w)
      for (const P of s.slice(w[0], w[1] + 1))
        for (let F = P.from; F < P.to; F++)
          T.push({ id: a[F].id, at: F, offset: P.top - te() });
    return T;
  }
  function Nr() {
    if (un?.y === window.scrollY) return [un.anchor];
    const w = ar(), T = w.filter((P) => P.offset >= t.offsetTop);
    return T.length ? T : w;
  }
  function gr(w, T = null) {
    pr(), Tn = at = null;
    const P = T ?? ar(), F = !u && !w && g === y;
    y = g;
    for (const [j, le] of Array.from(l))
      F && !le.classList.contains("backed") ? ye.add(j) : Ee(j, le);
    s.length = 0, Pe(), d.length = 0, v = 0, R = 0, u?.spoil();
    const X = P.find((j) => j.offset >= t.offsetTop) ?? P[0];
    let ue = un && un.y === window.scrollY ? un.anchor : X;
    if (w) {
      w();
      const j = new Map(a.flatMap((Me, Ge) => (Me.m ?? [Me]).map((dt) => [dt.id, Ge]))), le = P.filter((Me) => j.has(Me.id)).map((Me) => ({ ...Me, at: j.get(Me.id), by: Math.abs(j.get(Me.id) - Me.at) }));
      ue = le.reduce((Me, Ge) => Ge.by < Me.by ? Ge : Me, le[0]);
    }
    he(O);
    const _ = ue && s.find((j) => j.to > ue.at);
    _ && window.scrollY > 0 ? (window.scrollTo(0, _.top + t.offsetTop - ue.offset), un = { anchor: ue, y: window.scrollY }) : un = null, Oe(!0);
    for (const j of ye) Ee(j, l.get(j));
    r.laid?.(), it() && Lt();
  }
  let ze = null, Tn = null;
  const Vn = () => D && u !== null && qe(te(), window.innerHeight);
  function Dn(w, T) {
    const P = w.rows.find((F) => F.to > T.at) ?? w.rows[w.rows.length - 1];
    return w.middle = T.at < 0 ? 0 : P.top + P.height / 2, w;
  }
  function ha(w) {
    const T = -Vr(w), P = _n(w.rows, T, T + window.innerHeight) ?? [0, 0], { from: F } = w.rows[P[0]], { to: X } = w.rows[P[1]];
    return (ue) => Lm(Gr(ue).rows, F, X);
  }
  function Gr(w) {
    let T = ze.views.get(w);
    if (T) return T;
    T = w === ze.began ? { rows: s, packed: v } : { rows: [] }, T.packed ??= Zs(T.rows, a, 0, E, O, g, m, b, w);
    const P = T.rows[T.rows.length - 1];
    return Object.assign(T, { size: w, items: a, width: E, look: g, whole: P.top + P.height + tn }), ze.views.set(w, Dn(T, ze.anchor)), T;
  }
  function Ms() {
    const w = window.scrollY;
    if (!ze && Tn?.y === w) return Tn.anchor;
    if (w <= 0) return { at: -1, y: t.offsetTop };
    const T = (t.offsetTop + window.innerHeight) / 2, [P] = _n(s, te() + T, te() + T), F = (ue) => Math.abs(ue.x + ue.w / 2 - E / 2), { index: X } = Pr(s[P], a, E, g).reduce((ue, _) => F(_) < F(ue) ? _ : ue);
    return { at: X, y: s[P].top + s[P].height / 2 - te() };
  }
  function Mo(w) {
    const T = performance.now();
    if (!ze) {
      const P = Ms(), F = t.offsetTop;
      ze = {
        began: M,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: P,
        size: M,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: T,
        head: F,
        foot: document.documentElement.scrollHeight - F - t.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(Es)
      }, ze.a = Gr(M), clearTimeout(Ye), clearTimeout(Je), cancelAnimationFrame(pe);
    }
    ze.dragged = T - ze.since < Xi, ze.since = T, S = w, M = Pa(w);
  }
  const Vr = (w) => Cm({
    middle: w.middle,
    y: ze.anchor.y,
    whole: w.whole,
    head: ze.head,
    foot: O ? ze.foot : 1 / 0,
    vh: window.innerHeight
  });
  function Eo(w) {
    const T = ze.dragged && w - ze.since < Xi;
    let P = T ? S : M;
    if (ze.b && !T) {
      const { a: { size: F }, b: { size: X } } = ze;
      if (P > Math.min(F, X) && P < Math.max(F, X)) {
        const ue = ha(ze.a);
        P = Hi(ue(M), ue(F), ue(X)) < 0.5 ? F : X;
      }
    }
    for (Object.assign(ze, Pm(ze, P, Math.min(40, w - ze.then), T), { then: w }); ; ) {
      if (!ze.b) {
        const { size: X, a: ue } = ze;
        if (X === ue.size) return 0;
        const _ = X > ue.size ? Math.max(X, P) : Math.min(X, P), j = qi(ue.size, _, T ? ha(ue) : null);
        if (j === null) return 0;
        ze.b = Gr(j);
      }
      const F = Hi(ze.size, ze.a.size, ze.b.size);
      if (F > 0 && F < 1) return F;
      F >= 1 && (ze.a = ze.b), ze.b = null;
    }
  }
  function Es() {
    const w = performance.now(), T = window.innerHeight, P = window.scrollY;
    if (Math.abs(P - ze.y) > T) {
      ze.anchor = Ms();
      for (const Ge of ze.views.values()) Dn(Ge, ze.anchor);
      ze.near = ze.ahead = null;
    } else P !== ze.y && (ze.anchor = { ...ze.anchor, y: ze.anchor.y - (P - ze.y) });
    ze.y = P;
    const F = Eo(w), { a: X } = ze, ue = ze.b ?? X, _ = [X, ue].map(Vr), j = (Ge) => Ge?.a === X && Ge.b === ue && Ge.spans.every(([dt, Mt], wt) => -_[wt] >= dt && T - _[wt] <= Mt);
    j(ze.near) ? ze.b && Ua(T) : (ze.near = j(ze.ahead) ? ze.ahead : Ts(X, ue, T), ze.ahead = null, Ya(ze.near, T), va());
    const { near: le } = ze, Me = P - ze.head;
    t.classList.add("zooming"), u.glide(le, _.map((Ge, dt) => Ge + le.down[dt]), F, { width: E, top: Me, vh: T }), As(_, F, Me), !ze.b && ze.size === M && w - ze.since > Gm ? Ka() : ze.frame = requestAnimationFrame(Es);
  }
  function Ts(w, T, P) {
    const F = P * 0.4, X = [w, T].map(Vr).map((j) => [-j - F, P - j + F]), ue = Om(w, T, X[0], X[1]), _ = Xr(T, 1, ue);
    return w !== T && _.push(...Xr(w, 0, ue)), { a: w, b: T, near: ue, items: a, look: g, down: X.map(([j]) => j), spans: X, signs: _ };
  }
  function Ya(w, T) {
    const [{ down: P }, F] = [w, T / 2 + T * 0.4], X = [];
    for (const { index: ue, a: _, b: j } of w.near)
      bl(Math.max(_.w, _.h, j.w, j.h) * devicePixelRatio) && X.push({ s: a[ue].s, away: Math.abs(j.y + j.h / 2 - P[1] - F) });
    at = null, u.want(X.sort((ue, _) => ue.away - _.away).map(({ s: ue }) => ue));
  }
  function Ua(w) {
    if (ze.ahead) return;
    const { a: T, b: P } = ze, F = P.size > T.size ? 1 / 0 : 0;
    let X = !1;
    const ue = ha(P), _ = qi(P.size, F, (j) => ze.views.has(j) ? ue(j) : X ? F : (X = !0, ue(j)));
    _ !== null && !X && (ze.ahead = Ts(P, Gr(_), w));
  }
  function va() {
    for (const { el: w } of ze.signs) w.remove();
    ze.signs = ze.near.signs, t.append(...ze.signs.map(({ el: w }) => w));
  }
  function Xr(w, T, P) {
    const F = /* @__PURE__ */ new Map();
    for (const le of P)
      (T ? le.only >= 0 : le.only < 0) && F.set(le.index, le);
    const X = [];
    if (!F.size) return X;
    const ue = Math.max(...F.keys()), _ = Math.min(...F.keys()), j = w.rows.filter((le) => le.to > _ && le.from <= ue);
    for (const le of j.flatMap((Me) => qo(Me, a, E, g))) {
      const Me = F.get(le.at);
      if (!Me) continue;
      const Ge = r.makeHead();
      Ge.classList.add("adrift"), _e(Ge, le);
      const dt = T ? Me.b : Me.a;
      X.push({ el: Ge, box: Me, right: le.x - dt.x, down: le.top - dt.top });
    }
    return X;
  }
  function As(w, T, P) {
    for (const { el: F, box: X, right: ue, down: _ } of ze.signs) {
      const j = X.a.top + w[0], le = X.a.x + (X.b.x - X.a.x) * T + ue, Me = j + (X.b.top + w[1] - j) * T + _ + P;
      F.style.transform = "translate(" + le.toFixed(2) + "px," + Me.toFixed(2) + "px)", X.only && (F.style.opacity = zm(X.only, T).toFixed(3));
    }
  }
  function pr() {
    if (ze) {
      cancelAnimationFrame(ze.frame);
      for (const { el: w } of ze.signs) w.remove();
      ze = null, t.classList.remove("zooming"), u?.rest();
    }
  }
  function Ka() {
    const { a: w, anchor: T } = ze, P = Math.round(ze.head - Vr(w));
    if (pr(), w.rows !== s) {
      for (const [F, X] of Array.from(l)) Ee(F, X);
      Pe(), d.length = 0, s.length = 0;
      for (const F of w.rows) {
        s.push(F);
        for (const X of qo(F, a, E, g)) o.push(X);
      }
      v = w.packed, R = w.whole, he(O);
    }
    if (un = null, !D) {
      de = P;
      return;
    }
    window.scrollY !== P && window.scrollTo(0, P), $e = de = window.scrollY, Xe = performance.now(), Ne = 0, Tn = { anchor: T, y: window.scrollY }, Oe(), r.laid?.(), it() && Lt();
  }
  function mr() {
    ze && (ze.a = Gr(M), Ka());
  }
  async function To() {
    const w = ++N;
    L = !0, W({ loading: !0 });
    const T = () => {
      if (!r.readAhead) return a.length;
      const j = _n(s, te(), te() + window.innerHeight * (1 + Vo));
      return j ? s[j[1]].to : 0;
    }, P = [], F = /* @__PURE__ */ new Map(), X = () => {
      if (!xe || window.scrollY <= 0) return P.length >= T();
      const j = Nr(), le = j.filter((Me) => F.has(Me.id)).map((Me) => F.get(Me.id));
      return le.length * 2 > j.length && P.length >= Math.max(...le) + 2 * ar().length;
    };
    let ue = null, _ = !1;
    try {
      do {
        const le = await r.fetchPage(ue);
        if (w !== N) return;
        for (const Me of le.photos) {
          if (xe) for (const Ge of Me.m ?? [Me]) F.set(Ge.id, P.length);
          P.push(Me);
        }
        ue = le.next, Dt(le);
      } while (ue !== null && !X());
      const j = xe ? Nr() : null;
      xe = !1, L = !1, z = ue, O = ue === null, gr(() => {
        a.length = 0;
        for (const le of P) a.push(le);
      }, j);
    } catch (j) {
      _ = !0, w === N && W({ error: String(j) });
    } finally {
      w === N && (_ && (L = !1), W({ loading: !1, count: a.length, exhausted: O, total: C, tiles: B, stacked: U }), _ || ut());
    }
  }
  function Rs() {
    if (!D) return;
    const w = t.clientWidth;
    w === E || w <= 0 || (E = w, gr());
  }
  let Ps = !1, Bt = null, br = 0, Cn = null, ga = !1;
  function pa(w, T) {
    const P = t.getBoundingClientRect();
    return { x: w - P.left, y: T - P.top };
  }
  function Ao(w) {
    Cn || (Cn = document.createElement("div"), Cn.className = "marquee", t.appendChild(Cn)), Cn.hidden = !1, Cn.style.width = w.right - w.left + "px", Cn.style.height = w.bottom - w.top + "px", Cn.style.transform = "translate(" + w.left + "px," + w.top + "px)";
  }
  function Zr() {
    if (!Bt) return;
    const { x: w, y: T } = pa(Bt.cx, Bt.cy);
    if (!Bt.live) {
      if (Math.abs(w - Bt.ax) < Vi && Math.abs(T - Bt.ay) < Vi) return;
      Bt.live = !0, r.sweepStart(Bt.index === null ? null : a[Bt.index], Bt.index);
    }
    const P = {
      left: Math.min(Bt.ax, w),
      right: Math.max(Bt.ax, w),
      top: Math.min(Bt.ay, T),
      bottom: Math.max(Bt.ay, T)
    };
    Ao(P), r.sweepMove(Ho(s, a, E, P, g).map((F) => a[F]));
  }
  function Wa(w) {
    if (mr(), ga = !1, !Ps || w.button !== 0 || w.shiftKey) return;
    const { x: T, y: P } = pa(w.clientX, w.clientY), X = Ho(s, a, E, { left: T, top: P, right: T, bottom: P }, g);
    Bt = {
      ax: T,
      ay: P,
      cx: w.clientX,
      cy: w.clientY,
      index: X.length ? X[0] : null,
      live: !1
    }, window.addEventListener("pointermove", ma), window.addEventListener("pointerup", Ir), window.addEventListener("pointercancel", Ir);
  }
  function ma(w) {
    Bt && (Bt.cx = w.clientX, Bt.cy = w.clientY, !br && (br = requestAnimationFrame(() => {
      br = 0, Zr();
    })));
  }
  function Ir(w) {
    if (!Bt) return;
    window.removeEventListener("pointermove", ma), window.removeEventListener("pointerup", Ir), window.removeEventListener("pointercancel", Ir), cancelAnimationFrame(br), br = 0, Bt.cx = w.clientX, Bt.cy = w.clientY, Zr();
    const T = Bt.live;
    Bt = null, Cn && (Cn.hidden = !0), T && (ga = !0, r.sweepEnd());
  }
  t.addEventListener("pointerdown", Wa);
  function zs(w) {
    const T = w.target.closest(".tile");
    if (T || !u) return T;
    const { x: P, y: F } = pa(w.clientX, w.clientY), [X] = Ho(s, a, E, { left: P, top: F, right: P, bottom: F }, g);
    return X === void 0 ? null : (Oe(!0), l.get(X) ?? null);
  }
  function Ga(w) {
    if (ga) {
      ga = !1;
      return;
    }
    const T = w.target.closest(".day");
    if (T) {
      r.head(o[Number(T.dataset.head)], w);
      return;
    }
    const P = zs(w);
    if (!P || !t.contains(P)) return;
    const F = Number(P.dataset.index), X = a[F];
    X && r.activate && r.activate(X, w, P, F);
  }
  t.addEventListener("click", Ga);
  let Va = null;
  const Cs = matchMedia("(prefers-reduced-motion: reduce)");
  function ba(w) {
    const T = Vt.get(w.target.closest(".tile"));
    for (const F of T?.cards ?? []) F.classList.remove("prompt");
    const P = w.type === "pointerover" && w.pointerType === "mouse" && !Cs.matches ? T?.deck : null;
    P !== Va && (Va?.open(!1), P?.open(!0), Va = P);
  }
  t.addEventListener("pointerover", ba), t.addEventListener("pointerleave", ba);
  const Xa = new MutationObserver(h.redraw);
  Xa.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  function Os(w) {
    const T = r.menu && zs(w);
    if (!T) return;
    const P = Number(T.dataset.index);
    a[P] && r.menu(a[P], w, T, P);
  }
  t.addEventListener("contextmenu", Os), window.addEventListener("scroll", cn, { passive: !0 });
  let Za = 0;
  const Ls = new ResizeObserver(() => {
    clearTimeout(Za), Za = setTimeout(Rs, 100);
  });
  Ls.observe(t);
  const Ja = new IntersectionObserver(
    (w) => {
      D && w.some((T) => T.isIntersecting) && Lt();
    },
    { rootMargin: "0px 0px " + Ui + "px 0px" }
  );
  Ja.observe(e);
  let Ro = 3, Qa = 0;
  function Ns() {
    !r.readAhead || r.sparing || Ro-- <= 0 || (at = null, u = bm(t, {
      next: (w) => D ? vr(w) : [],
      colour: oe,
      arrived: () => {
        u.freshen() && Oe();
      },
      idle: pt,
      lost: () => {
        u = null, pr(), gr(), ut(), Qa = setTimeout(() => {
          Ns(), ut();
        }, Hm);
      }
    }));
  }
  return E = t.clientWidth, Lt(), Ns(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(w = null, T = !1) {
      N++, xe = !1;
      for (const P of G?.pictures ?? []) P.complete || P.removeAttribute("src");
      if (r.readAhead && a.length) {
        G = { order: w, beside: T, pictures: [] }, L = !0, Ot = be();
        return;
      }
      L = !1, Ke(w, T), Oe(), Lt();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(w) {
      const T = typeof w == "number" ? w : null;
      T !== C && (C = T, ie(), W({ total: C }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [w, T] of tt) r.fillHead(T, o[w], se(o[w].at));
      if (r.fill)
        for (const [w, T] of l)
          r.fill(T, a[w]), J(T);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(w, T = S, P = m, F = b) {
      G && (Object.assign(G, { order: P, beside: F }), [P, F] = [m, b]);
      const X = w === g && P === m && F === b;
      if (!(X && T === S)) {
        if (X && (ze || Vn())) {
          Mo(T);
          return;
        }
        g = w, S = T, M = Pa(T), m = P, b = F, E = t.clientWidth, gr(), ut();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(w) {
      w !== D && (D = w, mr(), clearTimeout(Je), w && (window.scrollTo(0, de), Rs(), Oe(!0), ne ? this.refresh() : it() ? Lt() : ut()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return ne = !D, ne ? Promise.resolve() : (G ? this.reset(G.order, G.beside) : Ot = To(), Ot);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return xe = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(w) {
      return { item: a[w], tile: l.get(w) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(w) {
      const T = (F) => F.id === w || F.m?.some((X) => X.id === w);
      let P = 0;
      for (; ; ) {
        for (; P < a.length; P++) if (T(a[P])) return P;
        if (O) return -1;
        const F = a.length;
        if (await Lt(), a.length === F) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(w) {
      ze && (mr(), Oe(!0));
      const T = l.get(w);
      T && (T.classList.add("found"), setTimeout(() => T.classList.remove("found"), Wm));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(w) {
      for (mr(); w >= v && !O; ) {
        const X = v;
        if (await Lt(), v === X) break;
      }
      const T = s.find((X) => X.to > w);
      if (!T) return null;
      const P = Math.max(0, (window.innerHeight - T.height) / 2);
      window.scrollTo(0, Math.max(0, t.offsetTop + T.top - P)), Oe(!0);
      const F = l.get(w);
      return F ? { item: a[w], tile: F } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: mr,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(w) {
      l.get(w)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(w) {
      Ps = w;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(w) {
      const T = N, P = Tr(a, w, m);
      let F = w;
      for (; F > 0 && Tr(a, F - 1, m) === P; ) F--;
      for (; ; ) {
        const X = se(F), ue = a.length;
        if (O || F + X.length < ue - ql) return { from: F, day: P, items: X };
        if (await Lt(), T !== N || a.length === ue) return { from: w, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(w, T) {
      return a.slice(Math.min(w, T), Math.max(w, T) + 1);
    },
    destroy() {
      N++, D = !1, t.removeEventListener("click", Ga), t.removeEventListener("pointerover", ba), t.removeEventListener("pointerleave", ba), Xa.disconnect(), h.destroy(), t.removeEventListener("contextmenu", Os), clearTimeout(Je), t.removeEventListener("pointerdown", Wa), window.removeEventListener("pointermove", ma), window.removeEventListener("pointerup", Ir), window.removeEventListener("pointercancel", Ir), window.removeEventListener("scroll", cn), Ls.disconnect(), Ja.disconnect(), clearTimeout(Za), clearTimeout(Ye), clearTimeout(Qa), cancelAnimationFrame(pe), cancelAnimationFrame(I), pr(), u?.destroy(), cancelAnimationFrame(br), Cn?.remove();
    }
  };
}
var r0 = /* @__PURE__ */ A('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function $i(t, e) {
  kt(e, !0);
  let r = ae(e, "key", 3, ""), a = ae(e, "grouped", 3, ""), s = ae(e, "total", 3, null), o = ae(e, "triage", 3, !1), l = ae(e, "look", 3, "plain"), i = ae(e, "tall", 3, Ha), c = ae(e, "active", 3, !0), d = ae(e, "dated", 3, null), u = ae(e, "dates", 3, "above"), h = ae(e, "excludedDirs", 19, () => []), v = ae(e, "selecting", 3, !1), g = ae(e, "selectedKeys", 19, () => []), y = ae(e, "onActivate", 3, () => {
  }), m = ae(e, "onMenu", 3, null), b = ae(e, "onDay", 3, () => {
  }), S = ae(e, "onOverride", 3, async () => null), M = ae(e, "onExcludeFolder", 3, () => {
  }), R = ae(e, "onState", 3, () => {
  }), z = ae(e, "onSweepStart", 3, () => {
  }), C = ae(e, "onSweepMove", 3, () => {
  }), B = ae(e, "onSweepEnd", 3, () => {
  }), U = /* @__PURE__ */ re(null), O = /* @__PURE__ */ re(null), L = /* @__PURE__ */ re(null), E = null, N = "", I = "";
  const W = /* @__PURE__ */ Y(() => new Set(g())), D = { null: "exclude", exclude: "include", include: "clear" };
  function de(K) {
    const _e = K.toLowerCase().startsWith(Da.toLowerCase()) ? K.slice(Da.length + 1) : K;
    return _e.length > 64 ? "…" + _e.slice(-64) : _e;
  }
  function ee(K) {
    const _e = document.createElement("div");
    _e.className = "tile-path", K.appendChild(_e);
    const Pe = document.createElement("button");
    Pe.className = "chip", Pe.type = "button", K.appendChild(Pe);
    const se = document.createElement("button");
    se.className = "dirchip", se.type = "button", se.textContent = "Exclude folder", K.appendChild(se);
  }
  function ne(K, _e) {
    const Pe = K.querySelector(".tile-path");
    Pe && (Pe.textContent = _e.p ? de(_e.p) : "");
    const se = K.querySelector(".dirchip");
    if (se) {
      const ye = cu(_e.p ?? ""), V = ye !== "" && jl(h(), ye);
      se.hidden = ye === "", se.disabled = V, se.dataset.state = V ? "exclude" : "none", se.title = V ? `Already excluded: ${ye}` : `Exclude everything in ${ye}, subfolders too`;
    }
    const me = K.querySelector(".chip");
    me && (me.dataset.state = _e.o || "none", me.textContent = _e.o === "exclude" ? "Excluded" : _e.o === "include" ? "Kept" : "Exclude this file", me.title = _e.o === "exclude" ? "You excluded this file. Click to keep it" : _e.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const G = /* @__PURE__ */ Y(() => u() === "off" ? null : d()), xe = /* @__PURE__ */ Y(() => u() === "beside"), he = U1();
  let ge = !0, ie = !1;
  function te() {
    if (ge && n(U).clientWidth > 0) {
      const K = Pa(i());
      he.update(E.itemsBetween(0, 1 / 0), n(U).clientWidth, l(), ie, n(G), n(xe), K), ge = !1;
    }
    return he;
  }
  const Se = (K) => c() ? te().dayAt(K) : void 0;
  let Ee = /* @__PURE__ */ re(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function we() {
    ge = !0, n(G) && requestIdleCallback(() => {
      n(U) && n(G) && x(Ee, te() && ie ? he.months() : []);
    });
  }
  let ke = null;
  function Ce(K) {
    const _e = K.target.closest(".tile");
    if (!_e || K.ctrlKey || K.altKey || K.metaKey) return;
    const Pe = Number(_e.dataset.index);
    if (K.key === "Tab" && K.shiftKey) {
      n(L).tabIndex = -1, setTimeout(() => n(L).tabIndex = 0);
      return;
    }
    if (K.key === "Enter" || K.key === " " && v()) {
      K.preventDefault(), K.repeat || y()(E.at(Pe).item, _e, Pe, K.shiftKey);
      return;
    }
    const se = te().step(Pe, K.key, window.innerHeight - n(U).offsetTop, ke);
    se && (K.preventDefault(), ke = se.goal, se.at !== Pe && Fe(se.at));
  }
  async function Fe(K) {
    ve(K), E.at(K).tile || await E.walkTo(K), E.focus(K);
  }
  function ve(K) {
    const { top: _e, height: Pe, lead: se } = he.rowOf(K), me = _e - se, ye = Pe + se, V = v() ? 78 : 14, pe = me + ye + n(U).offsetTop + V - window.innerHeight;
    window.scrollY > me ? window.scrollTo(0, me) : window.scrollY < pe && window.scrollTo(0, pe);
  }
  function Te() {
    E.finishZoom();
    const K = te().firstBelow(window.scrollY);
    K >= 0 && Fe(K);
  }
  function Z(K) {
    const _e = K.target.closest(".tile"), Pe = _e && E.at(Number(_e.dataset.index)).item;
    if (!Pe) return;
    const se = Pe.d ? Rr(Pe.d) : "No date";
    _e.setAttribute("role", "button"), _e.setAttribute("aria-label", Pe.n > 1 ? `${se}, stack of ${Pe.n}` : se);
  }
  function ce() {
    n(L).tabIndex = 0, n(L).addEventListener("focus", Te), n(U).addEventListener("keydown", Ce), n(U).addEventListener("pointerdown", () => ke = null), n(U).addEventListener("focusin", Z);
  }
  function Be(K) {
    const _e = document.createElement("span");
    _e.className = "tick", K.appendChild(_e);
  }
  function ot(K, _e) {
    K.dataset.selected = n(W).has(ho(_e)) ? "on" : "off";
  }
  function rt() {
    const K = document.createElement("div");
    K.className = "day", K.setAttribute("role", "heading"), K.setAttribute("aria-level", "2");
    const _e = document.createElement("button");
    _e.type = "button", _e.className = "day-name", _e.tabIndex = -1;
    const Pe = document.createElement("button");
    return Pe.type = "button", Pe.className = "day-all", Pe.tabIndex = -1, K.append(_e, Pe), K;
  }
  function We(K, _e, Pe, se) {
    const me = Of(_e, Pe);
    K.replaceChildren(...["date", "weekday", "month", "year"].map((ye) => {
      const V = document.createElement("span");
      return V.className = ye, V.textContent = me[ye], V;
    })), K.classList.toggle("first", Pe), K.classList.toggle("leads", se);
  }
  function st(K, { day: _e, month: Pe, w: se, beside: me, leads: ye }, V) {
    K.classList.toggle("beside", me === !0);
    const [pe, Ye] = K.children;
    me ? We(pe, _e, Pe, ye) : pe.replaceChildren(...Lf(_e, Pe, se).flatMap(([Ie, Ue], qe) => {
      const it = document.createElement("strong");
      return it.textContent = Ie, [qe ? " · " : "", it, Ue && " " + Ue];
    }));
    const Ze = _e ? Rr(_e) : "No date";
    pe.title = v() || !_e ? "" : `See only ${Ze}`;
    const et = v() ? V.filter((Ie) => n(W).has(ho(Ie))).length : 0, Oe = et ? et === V.length ? "all" : "some" : "none";
    Ye.dataset.state = Oe, Ye.title = Oe === "all" ? "Deselect the whole day" : "Select the whole day", Ye.setAttribute("aria-label", `Select the whole day, ${Ze}`), Ye.setAttribute("aria-pressed", Oe === "some" ? "mixed" : String(Oe === "all"));
  }
  gn(() => (E = n0(n(U), n(O), {
    fetchPage: (K) => e.fetchPage(K),
    thumbHash: ou,
    average: Sh,
    readAhead: !o(),
    sparing: mn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? ee : Be,
    fill: o() ? ne : ot,
    look: en(() => l()),
    tall: en(() => i()),
    order: en(() => n(G)),
    beside: en(() => n(xe)),
    makeHead: rt,
    fillHead: st,
    head: ({ day: K, at: _e }, Pe) => {
      Pe.target.closest(".day-all, .day-name") && b()(K, _e);
    },
    laid: we,
    menu: m() ? (K, _e, Pe, se) => {
      _e.preventDefault(), m()(K, Pe, se, _e.clientX, _e.clientY);
    } : null,
    onState: (K) => {
      ie = K.exhausted ?? ie, we(), R()(K);
    },
    sweepStart: (K, _e) => z()(K, _e),
    sweepMove: (K) => C()(K),
    sweepEnd: () => B()(),
    activate: async (K, _e, Pe, se) => {
      if (_e.target.closest(".dirchip")) {
        M()(K);
        return;
      }
      if (!_e.target.closest(".chip")) {
        y()(K, Pe, se, _e.shiftKey);
        return;
      }
      const me = D[K.o ?? "null"];
      K.o = await S()(K, me), ne(Pe, K);
    }
  }), N = r(), I = a(), E.setSweeping(v()), E.setActive(c()), o() || ce(), () => E?.destroy())), Rt(() => {
    E?.setSweeping(v());
  }), Rt(() => {
    const K = r(), _e = a(), Pe = s(), se = c(), me = l(), ye = i(), V = n(G), pe = n(xe);
    E && (E.setActive(se), se && (ge = !0, K !== N ? (N = K, x(Ee, []), E.setLook(me, ye), E.reset(V, pe)) : (E.setLook(me, ye, V, pe), _e !== I && E.regroup()), I = _e, Pe !== null && E.setTotal(Pe)));
  });
  function lt() {
    E?.finishZoom();
  }
  function at(K) {
    return E?.walkTo(K);
  }
  function ft() {
    return E?.refresh();
  }
  function bt(K) {
    return E?.at(K);
  }
  function Le(K) {
    E?.focus(K);
  }
  async function Je(K) {
    return await E?.indexOf(K) ?? -1;
  }
  function nt(K) {
    E?.flash(K);
  }
  function $e(K, _e) {
    return E?.itemsBetween(K, _e) ?? [];
  }
  async function Xe(K) {
    return await E?.dayAround(K) ?? { from: K, day: null, items: [] };
  }
  let Ne = "";
  Rt(() => {
    const K = h().join(`
`);
    !E || K === Ne || (Ne = K, E.refill());
  });
  let ht = null, Ct = !1;
  Rt(() => {
    const K = g(), _e = v();
    !E || K === ht && _e === Ct || (ht = K, Ct = _e, E.refill());
  });
  var qt = {
    finishZoom: lt,
    walkTo: at,
    refresh: ft,
    tileAt: bt,
    focusTile: Le,
    indexOf: Je,
    flash: nt,
    itemsBetween: $e,
    dayAround: Xe
  }, J = r0();
  Tt("resize", Qt, () => ge = !0);
  var oe = Ve(J);
  {
    var Re = (K) => {
      {
        let _e = /* @__PURE__ */ Y(() => !c());
        Z1(K, {
          dayAt: Se,
          get months() {
            return n(Ee);
          },
          get hidden() {
            return n(_e);
          }
        });
      }
    };
    $(oe, (K) => {
      n(G) && K(Re);
    });
  }
  var Ae = p(oe, 2);
  wn(Ae, (K) => x(L, K), () => n(L));
  var tt = p(Ae, 2);
  let ct;
  var Qe = f(tt);
  return wn(Qe, (K) => x(O, K), () => n(O)), wn(tt, (K) => x(U, K), () => n(U)), H(() => {
    fe(Ae, "hidden", !c()), ct = je(tt, 1, "canvas", null, ct, { selecting: v() }), fe(tt, "hidden", !c());
  }), k(t, J), St(qt);
}
const Tu = "photos.stack", ec = { on: !0, level: null };
function a0(t) {
  let e = null;
  try {
    e = JSON.parse(t ?? "");
  } catch {
    return { ...ec };
  }
  return e === null || typeof e != "object" ? { ...ec } : {
    on: e.on !== !1,
    level: typeof e.level == "string" && e.level ? e.level : null
  };
}
function s0() {
  return a0(localStorage.getItem(Tu));
}
function tc({ on: t, level: e }) {
  const r = { on: t, level: e };
  return localStorage.setItem(Tu, JSON.stringify(r)), r;
}
function o0(t, e) {
  return t.level === null || e.some((r) => r.value === t.level) ? t : { ...t, level: null };
}
function nc(t) {
  return t.on ? { stack: "on", ...t.level === null ? {} : { level: t.level } } : {};
}
var l0 = /* @__PURE__ */ A('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), i0 = /* @__PURE__ */ A('<th class="num svelte-1v3p82v"> </th>'), c0 = /* @__PURE__ */ zn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), u0 = /* @__PURE__ */ A('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), d0 = /* @__PURE__ */ zn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), f0 = /* @__PURE__ */ A('<button type="button" class="pick svelte-1v3p82v"> </button>'), h0 = /* @__PURE__ */ A('<td class="num svelte-1v3p82v"> </td>'), v0 = /* @__PURE__ */ A('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), g0 = /* @__PURE__ */ A('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function p0(t, e) {
  kt(e, !0);
  let r = ae(e, "rows", 19, () => []), a = ae(e, "rules", 19, () => []), s = ae(e, "root", 3, null), o = ae(e, "picked", 3, null), l = ae(e, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ Y(() => e.screen.rule !== !1);
  function c(y) {
    const m = e.screen.id === 0 && a().find((b) => b.predicate === y.key)?.term;
    return m ? io(m) : e.screen.label ? e.screen.label(y) : y.key;
  }
  const d = /* @__PURE__ */ Y(() => new Map(r().map((y) => [
    y.key,
    e.screen.rule === !1 ? null : uu(a(), e.screen.toRule(y, s()))
  ]))), u = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var h = Ln(), v = Ve(h);
  {
    var g = (y) => {
      var m = g0(), b = f(m), S = f(b), M = f(S);
      {
        var R = (L) => {
          var E = l0();
          k(L, E);
        };
        $(M, (L) => {
          n(i) && L(R);
        });
      }
      var z = p(M), C = f(z), B = p(z, 3);
      {
        var U = (L) => {
          var E = i0(), N = f(E);
          H(() => q(N, e.screen.heading[1])), k(L, E);
        };
        $(B, (L) => {
          e.screen.heading[1] && L(U);
        });
      }
      var O = p(b);
      gt(O, 21, r, Jn, (L, E, N) => {
        const I = /* @__PURE__ */ Y(() => n(d).get(n(E).key));
        var W = v0();
        let D;
        var de = f(W);
        {
          var ee = (ve) => {
            const Te = /* @__PURE__ */ Y(() => l().has(n(E).key));
            var Z = u0(), ce = f(Z);
            let Be;
            var ot = f(ce);
            {
              var rt = (We) => {
                var st = c0();
                k(We, st);
              };
              $(ot, (We) => {
                n(Te) && We(rt);
              });
            }
            H(
              (We) => {
                Be = je(ce, 1, "check svelte-1v3p82v", null, Be, { on: n(Te) }), fe(ce, "aria-checked", n(Te)), fe(ce, "aria-label", `Tick ${We ?? ""}`);
              },
              [() => c(n(E))]
            ), Q("click", ce, (We) => {
              We.stopPropagation(), e.oncheck(n(E), N, We.shiftKey);
            }), k(ve, Z);
          };
          $(de, (ve) => {
            n(i) && ve(ee);
          });
        }
        var ne = p(de), G = f(ne), xe = f(G);
        {
          var he = (ve) => {
            var Te = d0(), Z = f(Te);
            H(() => {
              fe(Te, "aria-label", u[n(I)]), fe(Z, "d", n(I) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), k(ve, Te);
          };
          $(xe, (ve) => {
            n(I) && ve(he);
          });
        }
        var ge = p(G, 2);
        {
          var ie = (ve) => {
            var Te = f0(), Z = f(Te);
            H(
              (ce) => {
                fe(Te, "aria-pressed", o() === n(E).key), q(Z, ce);
              },
              [() => c(n(E))]
            ), k(ve, Te);
          }, te = (ve) => {
            var Te = Jt();
            H((Z) => q(Te, Z), [() => c(n(E))]), k(ve, Te);
          };
          $(ge, (ve) => {
            e.screen.sheet !== !1 ? ve(ie) : ve(te, -1);
          });
        }
        var Se = p(ne), Ee = f(Se), we = p(Se), ke = f(we), Ce = p(we);
        {
          var Fe = (ve) => {
            var Te = h0(), Z = f(Te);
            H(() => q(Z, n(E).detail ?? "")), k(ve, Te);
          };
          $(Ce, (ve) => {
            e.screen.heading[1] && ve(Fe);
          });
        }
        H(
          (ve, Te) => {
            D = je(W, 1, "svelte-1v3p82v", null, D, {
              picked: o() === n(E).key,
              clickable: e.screen.sheet !== !1
            }), je(G, 1, `mark ${n(I) ?? "" ?? ""}`, "svelte-1v3p82v"), fe(G, "title", u[n(I)] ?? ""), q(Ee, ve), q(ke, Te);
          },
          [() => vt(n(E).paths), () => In(n(E).bytes)]
        ), Q("click", W, () => e.onpick(n(E))), k(L, W);
      }), H(() => q(C, e.screen.heading[0] ?? "")), k(y, m);
    };
    $(v, (y) => {
      r().length && y(g);
    });
  }
  k(t, h), St();
}
zt(["click"]);
var m0 = /* @__PURE__ */ zn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), b0 = /* @__PURE__ */ A('<button class="menu svelte-1q6vvua"> </button>'), _0 = /* @__PURE__ */ A('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), w0 = /* @__PURE__ */ A('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function rc(t, e) {
  kt(e, !0);
  let r = ae(e, "error", 3, !1), a = ae(e, "action", 3, null), s = ae(e, "onclose", 3, () => {
  });
  const o = () => a() ? 8e3 : 3600;
  let l = 0;
  function i() {
    clearTimeout(l);
  }
  function c() {
    clearTimeout(l), r() || (l = setTimeout(s(), o()));
  }
  gn(() => (c(), i));
  var d = w0();
  let u;
  var h = f(d);
  {
    var v = (R) => {
      var z = m0();
      k(R, z);
    };
    $(h, (R) => {
      r() && R(v);
    });
  }
  var g = p(h, 2), y = f(g), m = p(g, 2);
  {
    var b = (R) => {
      var z = b0(), C = f(z);
      H(() => q(C, a().label)), Q("click", z, () => {
        a().run(), s()();
      }), k(R, z);
    };
    $(m, (R) => {
      a() && R(b);
    });
  }
  var S = p(m, 2);
  {
    var M = (R) => {
      var z = _0();
      Q("click", z, () => s()()), k(R, z);
    };
    $(S, (R) => {
      r() && R(M);
    });
  }
  nn(d, (R) => rn?.(R)), H(() => {
    u = je(d, 1, "glass foot toast svelte-1q6vvua", null, u, { error: r() }), q(y, e.text);
  }), Tt("pointerenter", d, i), Tt("pointerleave", d, c), Q("focusin", d, i), Q("focusout", d, c), nr(1, d, () => lo, () => ({ duration: 180 })), nr(2, d, () => lo, () => ({ duration: 120 })), k(t, d), St();
}
zt(["focusin", "focusout", "click"]);
var y0 = /* @__PURE__ */ zn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), x0 = /* @__PURE__ */ A('<button class="twisty svelte-pucy57"><!></button>'), k0 = /* @__PURE__ */ A('<span class="twisty svelte-pucy57"></span>'), S0 = /* @__PURE__ */ A('<span class="name root svelte-pucy57"> </span>'), M0 = /* @__PURE__ */ A('<button class="name svelte-pucy57"> </button>'), E0 = /* @__PURE__ */ A('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), T0 = /* @__PURE__ */ A('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), A0 = /* @__PURE__ */ A('<div class="note svelte-pucy57"> </div>'), R0 = /* @__PURE__ */ A('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), P0 = /* @__PURE__ */ A('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), z0 = /* @__PURE__ */ A('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function C0(t, e) {
  kt(e, !0);
  let r = ae(e, "version", 3, 0), a = ae(e, "excludedDirs", 19, () => []), s = ae(e, "picked", 3, null), o = ae(e, "busy", 3, !1), l = /* @__PURE__ */ re(Et(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ re(Et(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ re(Et(/* @__PURE__ */ new Set())), d = /* @__PURE__ */ re(Et(/* @__PURE__ */ new Set()));
  async function u(S) {
    x(c, new Set(n(c)).add(S), !0);
    const M = await e.onload(S), R = new Map(n(l)), z = new Set(n(d));
    M ? (R.set(S, M), z.delete(S)) : z.add(S), x(l, R, !0), x(d, z, !0), x(c, new Set([...n(c)].filter((C) => C !== S)), !0);
  }
  function h(S) {
    if (n(i).has(S)) {
      x(i, new Set([...n(i)].filter((M) => M !== S)), !0);
      return;
    }
    x(i, new Set(n(i)).add(S), !0), n(l).has(S) || u(S);
  }
  let v = -1;
  Rt(() => {
    const S = r();
    if (S !== v) {
      v = S, n(i).has(e.root) || x(i, new Set(n(i)).add(e.root), !0);
      for (const M of n(i)) u(M);
    }
  });
  const g = /* @__PURE__ */ Y(() => {
    const S = [], M = (B, U, O, L, E, N) => {
      const I = n(l).get(B), W = n(i).has(B);
      if (S.push({
        key: B,
        name: U,
        depth: O,
        paths: L,
        bytes: E,
        deeper: N,
        expanded: W,
        here: I?.here ?? null,
        truncated: !!I?.truncated,
        loading: n(c).has(B),
        failed: n(d).has(B),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: jl(a(), B)
      }), !(!W || !I))
        for (const D of I.children)
          M(D.path, D.name, O + 1, D.paths, D.bytes, D.deeper);
    }, R = n(l).get(e.root), z = R ? R.children.reduce((B, U) => B + U.paths, 0) + R.here.paths : 0, C = R ? R.children.reduce((B, U) => B + U.bytes, 0) + R.here.bytes : 0;
    return M(e.root, e.root, 0, z, C, !0), S;
  }), y = 8;
  var m = z0(), b = p(f(m), 2);
  gt(b, 17, () => n(g), (S) => S.key, (S, M) => {
    var R = P0(), z = Ve(R);
    let C;
    var B = f(z);
    let U;
    var O = p(B, 2);
    {
      var L = (we) => {
        var ke = x0(), Ce = f(ke);
        {
          var Fe = (Te) => {
            var Z = Jt("…");
            k(Te, Z);
          }, ve = (Te) => {
            var Z = y0(), ce = f(Z);
            H(() => fe(ce, "d", n(M).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), k(Te, Z);
          };
          $(Ce, (Te) => {
            n(M).loading ? Te(Fe) : Te(ve, -1);
          });
        }
        H(() => {
          fe(ke, "aria-expanded", n(M).expanded), fe(ke, "aria-label", `${n(M).expanded ? "Close" : "Open"} ${n(M).name ?? ""}`), fe(ke, "title", n(M).expanded ? "Close" : "Open");
        }), Q("click", ke, () => h(n(M).key)), k(we, ke);
      }, E = (we) => {
        var ke = k0();
        k(we, ke);
      };
      $(O, (we) => {
        n(M).deeper ? we(L) : we(E, -1);
      });
    }
    var N = p(O, 2);
    {
      var I = (we) => {
        var ke = S0(), Ce = f(ke);
        H(() => q(Ce, n(M).key)), k(we, ke);
      }, W = (we) => {
        var ke = M0(), Ce = f(ke);
        H(() => {
          fe(ke, "title", `Show the kept files in ${n(M).key ?? ""}`), q(Ce, n(M).name);
        }), Q("click", ke, () => e.onpick(n(M))), k(we, ke);
      };
      $(N, (we) => {
        n(M).depth === 0 ? we(I) : we(W, -1);
      });
    }
    var D = p(N, 2), de = f(D), ee = p(D, 2), ne = f(ee), G = p(ee, 2), xe = f(G);
    {
      var he = (we) => {
        var ke = E0();
        H(() => {
          ke.disabled = o() || n(M).excluded, fe(ke, "aria-label", `Exclude ${n(M).name ?? ""}`), fe(ke, "title", n(M).excluded ? "Already excluded" : `Exclude everything in ${n(M).key}, subfolders included. Saved at once.`);
        }), Q("click", ke, () => e.onexclude(n(M))), k(we, ke);
      };
      $(xe, (we) => {
        n(M).depth > 0 && we(he);
      });
    }
    var ge = p(z, 2);
    {
      var ie = (we) => {
        var ke = T0();
        let Ce;
        H((Fe) => Ce = It(ke, "", Ce, Fe), [
          () => ({
            "padding-left": `${Math.min(n(M).depth, y) * 11 + 24}px`
          })
        ]), k(we, ke);
      }, te = (we) => {
        var ke = A0();
        let Ce;
        var Fe = f(ke);
        H(
          (ve, Te, Z) => {
            Ce = It(ke, "", Ce, ve), q(Fe, `${Te ?? ""} files directly inside · ${Z ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(M).depth, y) * 11 + 24}px`
            }),
            () => vt(n(M).here.paths),
            () => In(n(M).here.bytes)
          ]
        ), k(we, ke);
      };
      $(ge, (we) => {
        n(M).expanded && n(M).failed ? we(ie) : n(M).expanded && n(M).here && n(M).here.paths > 0 && we(te, 1);
      });
    }
    var Se = p(ge, 2);
    {
      var Ee = (we) => {
        var ke = R0();
        let Ce;
        H((Fe) => Ce = It(ke, "", Ce, Fe), [
          () => ({
            "padding-left": `${Math.min(n(M).depth, y) * 11 + 24}px`
          })
        ]), k(we, ke);
      };
      $(Se, (we) => {
        n(M).truncated && we(Ee);
      });
    }
    H(
      (we, ke, Ce) => {
        C = je(z, 1, "row svelte-pucy57", null, C, {
          picked: s() === n(M).key,
          gone: n(M).excluded
        }), U = It(B, "", U, we), q(de, ke), q(ne, Ce);
      },
      [
        () => ({ width: `${Math.min(n(M).depth, y) * 11}px` }),
        () => vt(n(M).paths),
        () => In(n(M).bytes)
      ]
    ), k(S, R);
  }), k(t, m), St();
}
zt(["click"]);
var O0 = /* @__PURE__ */ A('<button title="Back to its default">↺</button>'), L0 = /* @__PURE__ */ A('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), N0 = /* @__PURE__ */ A('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), I0 = /* @__PURE__ */ A('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), D0 = /* @__PURE__ */ A('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), F0 = /* @__PURE__ */ A('<li><code class="svelte-1hh0fwb"> </code> </li>'), j0 = /* @__PURE__ */ A(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
        setting back. The default is the studio's own for everything upstream has a control for,
        and this build's for the nine it has not — the saturation, the count pane's height, the
        three placement numbers, and then the control fill, the control text and that pane's own
        ground and ink. The two buttons at the bottom move the whole material at once.</p> <!> <p class="note svelte-1hh0fwb"> </p> <button class="ghost flip svelte-1hh0fwb"> </button> <!> <section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb">Blur edge</h2> <p class="note svelte-1hh0fwb">Upstream chooses per pixel between a sharp and a pre-blurred copy of the backdrop.
          One backdrop filter cannot vary across a pane, so what this switches is the same
          question about the same two images: on, the rim lenses the blurred backdrop; off, it
          lenses the sharp one and the blur that follows softens the result.</p> <div><label class="check svelte-1hh0fwb"><input type="checkbox"/> <span class="name svelte-1hh0fwb">Blur at the edge</span></label> <!></div></section> <section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb">Not here</h2> <p class="note svelte-1hh0fwb">Controls its editor has that a header has nowhere to put.</p> <ul class="absent svelte-1hh0fwb"></ul></section> <section class="export svelte-1hh0fwb"><h2 class="svelte-1hh0fwb">Export</h2> <p class="note svelte-1hh0fwb">Paste this back into the conversation to have it become the shipped material. Studio
          defaults puts the nine settings upstream has no control for — the saturation, the count
          pane's height, the three placement numbers, the control fill, the control text and the
          count's own two colours — back to what ships, there being nothing else for them to go
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), B0 = /* @__PURE__ */ A('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function q0(t, e) {
  kt(e, !0);
  const r = "photos.glass", a = [
    {
      title: "Refraction",
      note: "The displacement map: how wide the bevel is, how hard it bends, and how far red goes past blue. Thickness is capped at a bar-height's worth of band — about 22px on a 56px bar — because a rim as deep as the pane is not a rim, it is a lens, and it smears the text. Past that the slider moves and the pane does not.",
      rows: [
        ["refThickness", "Thickness", 1, 80, 0.01],
        ["refFactor", "IOR", 1, 4, 0.01],
        ["refDispersion", "Dispersion", 0, 50, 0.01]
      ]
    },
    {
      title: "Fresnel",
      note: "The flat rim. Range is the band's width, hardness is how much of it is a soft edge, factor is how bright.",
      rows: [
        ["refFresnelRange", "Range", 0, 100, 0.01],
        ["refFresnelHardness", "Hardness", 0, 100, 0.01],
        ["refFresnelFactor", "Factor", 0, 100, 0.01]
      ]
    },
    {
      title: "Glare",
      note: "The angular rim, read off the surface normal: two opposite lobes, the far one dimmed by Opposite, and a dark notch at each of the two corners between them. Angle turns the pair; at the shipped -45 the notches sit top-right and bottom-left. Convergence is the exponent the lobe is taken to, so low is a rim lit the whole way round and high is two hot corners.",
      rows: [
        ["glareRange", "Range", 0, 100, 0.01],
        ["glareHardness", "Hardness", 0, 100, 0.01],
        ["glareFactor", "Factor", 0, 120, 0.01],
        ["glareConvergence", "Convergence", 0, 100, 0.01],
        ["glareOppositeFactor", "Opposite", 0, 100, 0.01],
        ["glareAngle", "Angle", -180, 180, 0.01]
      ]
    },
    {
      title: "Blur",
      note: "Studio opens on 1, which is a clear pane. Everything under this header is a photograph, so what ships is 18.",
      rows: [["blurRadius", "Radius", 1, 200, 1]]
    },
    {
      title: "Saturation",
      note: "Not upstream's — its shader has no saturation term at all, and this was a literal 200% in the stylesheet with a second 170% on the panels until it was asked what it was for. It multiplies the chroma of whatever photograph is behind the pane, so past a point the header stops being glass over a photograph and becomes a more colourful copy of one. 100 leaves the backdrop its own colour. The panels take this same number — saturation is not a depth. No studio value, so the default is what ships.",
      rows: [["saturation", "Amount", 0, 300, 1]]
    },
    {
      title: "Shadow",
      note: "Y is upstream's sign — negative puts the shadow below the pane. Scroll before judging any of these: the bar and the count carry none of their shadow until a photograph is under them, all of it once one has passed under the whole pane, and the four numbers here only say what the whole of it is.",
      rows: [
        ["shadowExpand", "Expand", 2, 100, 0.01],
        ["shadowFactor", "Factor", 0, 100, 0.01],
        ["shadowX", "Offset X", -20, 20, 0.01],
        ["shadowY", "Offset Y", -20, 20, 0.01]
      ]
    },
    {
      title: "Shape",
      note: "Radius in pixels, clamped by the browser to half the shorter side — on a 56px bar anything past 28 is the same capsule. Roundness is the superellipse exponent: 2 is the ordinary circular corner, 4 is a squircle, 7 is nearly square. CSS takes the logarithm of it rather than the exponent, so the painted corner and the one the map refracts are the same corner.",
      rows: [
        ["shapeRadius", "Radius", 1, 100, 0.1],
        ["shapeRoundness", "Roundness", 2, 7, 0.01]
      ]
    },
    {
      title: "Count height",
      note: "The only size in this material, and it belongs to the count pane alone: the bar is as tall as the pills in it and grows when the chips wrap, but the count holds one number and nothing that has to fit beside it. It ships at the bar's own 56, so the two start level; below that it centres against the bar, above it the whole header grows. The floor is 30 — the height of the sort, Filters and Triage pills themselves, which is as short as a pane holding a line of text can honestly be. No studio value — its shapeHeight sizes a demo blob, so the default is what ships.",
      rows: [["tallyHeight", "Height", 30, 160, 1]]
    },
    {
      title: "Placement",
      note: "Where the bar sits and where the photographs start under it. Top and Sides are the bar's own margins and nothing else's, kept as separate numbers because only the top has a photograph scrolling under it. Sides is one number for both edges because the bar is centred, and at the shipped 650 the margin it opens on the left is where the count pane lives — hung off the bar rather than in the row with it, so what is centred in the window is the bar and not the pair. The grid keeps its own 14px from the left, right and bottom of the window whatever Sides says: pulling the floating bar in from the edge is a judgement about the bar, and dragging every photograph sideways with it is not what that judgement was about. Page top is the gap between the bar's bottom edge and the first row of tiles, and it ships at 14 — the same as the grid's own inset, so the space it keeps under the header is the space it keeps from every other edge. So two of these move the photographs and both move them down: Top, because the tiles follow the bar rather than sliding under it, and Page top, because that is what it is for. Sides moves the bar and the count alone. Its slider ends at half this window's width and re-scales when you drag the window, but the bar stops shrinking at 560px and the margin gives way instead, so the last of that range does nothing here. No studio value — its editor's shape controls size a demo blob, so the default is what ships.",
      rows: [
        ["headerTop", "Top", 0, 300, 1],
        ["headerSide", "Sides", 0, (I) => Math.floor(I / 2), 1],
        ["pageTop", "Page top", 0, 300, 1]
      ]
    }
  ], s = {
    tint: {
      title: "Tint",
      note: "Studio's own control, and it opens at alpha 0 — a clear pane, with nothing under the text. This one is per theme, because which way the ground has to move is what the palette decides about this material. It is the bar alone; the panels that drop out of it and the count each have their own, below."
    },
    sheet: {
      title: "Panel tint",
      note: "The ground under the Sort, Filters and Stacks panels and behind the stack overlay. Frosted rather than clear: a panel of small text needs the photograph gone from under it, so this is dark in the dark theme where the bar's tint is clear. No studio value — the default is what ships."
    },
    control: {
      title: "Control fill",
      note: "The pill behind each button in the bar. This is the way out of a transparent pane: put the ground under the words rather than under the whole bar, and the photograph stays visible between them. Hover and open are washes laid over this, so a fill you make solid stays solid. No studio value — the default is what ships."
    },
    ink: {
      title: "Control text",
      note: "Everything written on the bar and its panels: the label colours are fractions of it, so this one number moves them all. The count is written in its own, below. No studio value — the default is what ships."
    },
    tally: {
      title: "Count tint",
      note: "The ground behind the number, which the bar's tint no longer decides. It is the one pane up there that is an answer rather than a control, and the tint that reads under five pills is not necessarily the one a five-digit number wants behind it. Ships equal to the bar's, so the header does not change until you move this."
    },
    tallyInk: {
      title: "Count text",
      note: "The number, the word beside it and the spinner's label, all of them fractions of this one. Separate from the control text because a ground you can move on its own is a ground whose ink has to move with it. No studio value — the default is what ships."
    }
  }, o = [
    ["r", "Red", 255],
    ["g", "Green", 255],
    ["b", "Blue", 255],
    ["a", "Alpha", 1]
  ], l = [
    [
      "renderer, language, Show Step",
      "editor plumbing — this has one renderer and no step view"
    ],
    [
      "bgType",
      "its demo owns its backdrop; here the backdrop is the grid"
    ],
    [
      "shapeWidth, shapeHeight",
      "the bar is sized by its contents and the window; the count pane's own height, and where the row sits in that window, are above"
    ],
    [
      "mergeRate, showShape1, springSizeFactor",
      "the two-blob demo, which is one pane here"
    ]
  ];
  let i = /* @__PURE__ */ re(Et(qf())), c = /* @__PURE__ */ re(!0), d = /* @__PURE__ */ re(!1), u = /* @__PURE__ */ re(Et(Il())), h = /* @__PURE__ */ re(Et(window.innerWidth));
  const v = (I) => n(u) === "light" ? I.light : I.dark, g = (I) => I in ea ? ea : Er, y = (I) => `rgba(${I.r}, ${I.g}, ${I.b}, ${I.a})`, m = /* @__PURE__ */ Y(() => JSON.stringify(n(i), null, 2));
  gn(() => {
    const I = localStorage.getItem(r);
    if (I)
      try {
        x(i, Io(JSON.parse(I)), !0);
        return;
      } catch {
      }
    Ol();
  });
  function b(I) {
    x(i, Io({ ...n(i), ...I }), !0), localStorage.setItem(r, JSON.stringify(n(i))), x(d, !1);
  }
  function S(I) {
    x(i, Io(I), !0), localStorage.setItem(r, JSON.stringify(n(i))), x(d, !1);
  }
  function M(I) {
    b({ [I]: g(I)[I] });
  }
  function R() {
    x(u, Dl(n(u) === "dark" ? "light" : "dark"), !0);
  }
  async function z() {
    await navigator.clipboard.writeText(n(m)), x(d, !0);
  }
  var C = B0();
  let B;
  var U = f(C), O = p(f(U), 4), L = f(O), E = p(U, 2);
  {
    var N = (I) => {
      var W = j0();
      {
        const Be = (rt, We = Pt, st = Pt, lt = Pt) => {
          var at = O0();
          let ft;
          H(() => {
            ft = je(at, 1, "undo svelte-1hh0fwb", null, ft, { idle: !st() }), fe(at, "aria-label", `Reset ${We() ?? ""}`);
          }), Q("click", at, function(...bt) {
            lt()?.apply(this, bt);
          }), k(rt, at);
        };
        var D = p(f(W), 2);
        gt(D, 17, () => a, Jn, (rt, We) => {
          var st = N0(), lt = f(st), at = f(lt), ft = p(lt, 2), bt = f(ft), Le = p(ft, 2);
          gt(Le, 17, () => n(We).rows, Jn, (Je, nt) => {
            var $e = /* @__PURE__ */ Y(() => sa(n(nt), 5));
            let Xe = () => n($e)[0], Ne = () => n($e)[1], ht = () => n($e)[2], Ct = () => n($e)[3], qt = () => n($e)[4];
            const J = /* @__PURE__ */ Y(() => n(i)[Xe()] !== g(Xe())[Xe()]), oe = /* @__PURE__ */ Y(() => typeof Ct() == "function" ? Ct()(n(h)) : Ct());
            var Re = L0();
            let Ae;
            var tt = f(Re), ct = f(tt), Qe = p(tt, 2), K = p(Qe, 2), _e = p(K, 2);
            Be(_e, Ne, () => n(J), () => () => M(Xe())), H(() => {
              Ae = je(Re, 1, "row svelte-1hh0fwb", null, Ae, { moved: n(J) }), q(ct, Ne()), fe(Qe, "min", ht()), fe(Qe, "max", n(oe)), fe(Qe, "step", qt()), fe(Qe, "aria-label", Ne()), Mr(Qe, n(i)[Xe()]), fe(K, "min", ht()), fe(K, "max", n(oe)), fe(K, "step", qt()), fe(K, "aria-label", `${Ne() ?? ""} value`), Mr(K, n(i)[Xe()]);
            }), Q("input", Qe, (Pe) => b({ [Xe()]: Number(Pe.currentTarget.value) })), Q("input", K, (Pe) => b({ [Xe()]: Number(Pe.currentTarget.value) })), k(Je, Re);
          }), H(() => {
            q(at, n(We).title), q(bt, n(We).note);
          }), k(rt, st);
        });
        var de = p(D, 2), ee = f(de), ne = p(de, 2), G = f(ne), xe = p(ne, 2);
        gt(xe, 17, () => Bf, Jn, (rt, We) => {
          const st = /* @__PURE__ */ Y(() => v(n(We))), lt = /* @__PURE__ */ Y(() => n(i)[n(st)]), at = /* @__PURE__ */ Y(() => n(We).base[n(st)]);
          var ft = D0(), bt = f(ft), Le = f(bt), Je = p(Le), nt = f(Je), $e = p(bt, 2), Xe = f($e), Ne = p($e, 2);
          gt(Ne, 17, () => o, Jn, (J, oe) => {
            var Re = /* @__PURE__ */ Y(() => sa(n(oe), 3));
            let Ae = () => n(Re)[0], tt = () => n(Re)[1], ct = () => n(Re)[2];
            const Qe = /* @__PURE__ */ Y(() => n(lt)[Ae()] !== n(at)[Ae()]);
            var K = I0();
            let _e;
            var Pe = f(K), se = f(Pe), me = p(Pe, 2), ye = p(me, 2), V = p(ye, 2);
            Be(V, tt, () => n(Qe), () => () => b({
              [n(st)]: { ...n(lt), [Ae()]: n(at)[Ae()] }
            })), H(() => {
              _e = je(K, 1, "row svelte-1hh0fwb", null, _e, { moved: n(Qe) }), q(se, tt()), fe(me, "max", ct()), fe(me, "step", ct() === 1 ? 0.01 : 1), fe(me, "aria-label", `${n(u) ?? ""} ${s[n(We).dark].title ?? ""} ${tt() ?? ""}`), Mr(me, n(lt)[Ae()]), fe(ye, "max", ct()), fe(ye, "step", ct() === 1 ? 0.01 : 1), fe(ye, "aria-label", `${n(u) ?? ""} ${s[n(We).dark].title ?? ""} ${tt() ?? ""} value`), Mr(ye, n(lt)[Ae()]);
            }), Q("input", me, (pe) => b({
              [n(st)]: {
                ...n(lt),
                [Ae()]: Number(pe.currentTarget.value)
              }
            })), Q("input", ye, (pe) => b({
              [n(st)]: {
                ...n(lt),
                [Ae()]: Number(pe.currentTarget.value)
              }
            })), k(J, K);
          });
          var ht = p(Ne, 2);
          let Ct;
          var qt = f(ht);
          H(
            (J, oe) => {
              q(Le, `${s[n(We).dark].title ?? ""} `), q(nt, n(u)), q(Xe, s[n(We).dark].note), Ct = It(ht, "", Ct, J), q(qt, oe);
            },
            [
              () => ({ background: y(n(lt)) }),
              () => y(n(lt))
            ]
          ), k(rt, ft);
        });
        var he = p(xe, 2), ge = p(f(he), 4);
        let ot;
        var ie = f(ge), te = f(ie), Se = p(ie, 2);
        Be(Se, () => "Blur at the edge", () => n(i).blurEdge !== ea.blurEdge, () => () => M("blurEdge"));
        var Ee = p(he, 2), we = p(f(Ee), 4);
        gt(we, 21, () => l, Jn, (rt, We) => {
          var st = /* @__PURE__ */ Y(() => sa(n(We), 2));
          let lt = () => n(st)[0], at = () => n(st)[1];
          var ft = F0(), bt = f(ft), Le = f(bt), Je = p(bt);
          H(() => {
            q(Le, lt()), q(Je, ` — ${at() ?? ""}`);
          }), k(rt, ft);
        });
        var ke = p(Ee, 2), Ce = p(f(ke), 4), Fe = f(Ce), ve = p(Fe, 2), Te = p(ve, 2), Z = f(Te), ce = p(Ce, 2);
        H(() => {
          q(ee, `The five colours below are per theme, and you are editing the ${n(u) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), q(G, `Edit the ${n(u) === "dark" ? "light" : "dark"} colours`), ot = je(ge, 1, "row toggle svelte-1hh0fwb", null, ot, { moved: n(i).blurEdge !== ea.blurEdge }), wf(te, n(i).blurEdge), q(Z, n(d) ? "Copied" : "Copy"), Mr(ce, n(m));
        }), Q("click", ne, R), Q("change", te, (rt) => b({ blurEdge: rt.currentTarget.checked })), Q("click", Fe, () => S(Er)), Q("click", ve, () => S(ea)), Q("click", Te, z);
      }
      k(I, W);
    };
    $(E, (I) => {
      n(c) && I(N);
    });
  }
  H(() => {
    B = je(C, 1, "tuner svelte-1hh0fwb", null, B, { folded: !n(c) }), fe(O, "title", n(c) ? "Fold away" : "Open"), q(L, n(c) ? "–" : "+");
  }), Zc("innerWidth", (I) => x(h, I, !0)), Q("click", O, () => x(c, !n(c))), k(t, C), St();
}
zt(["click", "input", "change"]);
function Xo(t, e, r, a) {
  const s = t + e;
  return s < 0 || s >= r && a ? null : s;
}
var H0 = /* @__PURE__ */ A('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), Y0 = /* @__PURE__ */ A('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), U0 = /* @__PURE__ */ A('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q">Sign out</button></main>'), K0 = /* @__PURE__ */ A('<button><span class="n svelte-1n46o8q"> </span> </button>'), W0 = /* @__PURE__ */ A("<h2> </h2>"), G0 = /* @__PURE__ */ A('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), V0 = /* @__PURE__ */ A('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), X0 = /* @__PURE__ */ A('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), Z0 = /* @__PURE__ */ A('<div class="tablehead svelte-1n46o8q"><!></div>'), J0 = /* @__PURE__ */ A('<div class="muted pad svelte-1n46o8q">Loading…</div>'), Q0 = /* @__PURE__ */ A("<!> <!> <!>", 1), $0 = /* @__PURE__ */ A('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), eb = /* @__PURE__ */ A('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), tb = /* @__PURE__ */ A(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), nb = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), rb = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), ab = /* @__PURE__ */ A('<div class="empty svelte-1n46o8q"><!></div>'), sb = /* @__PURE__ */ A('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), ob = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), lb = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), ib = /* @__PURE__ */ A('<button class="svelte-1n46o8q">Add photos</button>'), cb = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), ub = /* @__PURE__ */ A('<div class="nothing svelte-1n46o8q"><!></div>'), db = /* @__PURE__ */ A('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function fb(t, e) {
  kt(e, !0);
  const r = location.pathname === "/tune", a = new zv("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ Y(() => a.current ? jp : op);
  let o = /* @__PURE__ */ re("grid"), l = /* @__PURE__ */ re(0), i = /* @__PURE__ */ re(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ re(Et([])), d = /* @__PURE__ */ re(null), u = /* @__PURE__ */ re(null), h = /* @__PURE__ */ re(Et(/* @__PURE__ */ new Set())), v = /* @__PURE__ */ re(null), g = /* @__PURE__ */ re(null), y = /* @__PURE__ */ re(null), m = /* @__PURE__ */ re(null), b = /* @__PURE__ */ re(null), S = /* @__PURE__ */ re(!1), M = /* @__PURE__ */ re(!1), R = /* @__PURE__ */ re(!1), z = /* @__PURE__ */ re(!1), C = /* @__PURE__ */ re(Et({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), B = /* @__PURE__ */ re(null), U = /* @__PURE__ */ re(null), O = /* @__PURE__ */ re(null), L = /* @__PURE__ */ re(0);
  function E() {
    const _ = new URLSearchParams(location.search).get("person");
    return !_ || !/^[1-9][0-9]*$/.test(_) ? {} : (history.replaceState(null, "", location.pathname), { person: [_] });
  }
  let N = /* @__PURE__ */ re(null), I = /* @__PURE__ */ re(Et(E())), W = /* @__PURE__ */ re("newest");
  const D = /* @__PURE__ */ Y(() => n(W) === "newest" || n(W) === "oldest");
  let de = /* @__PURE__ */ re(Et(
    tg()
    // how much each style counts in Best photos, remembered too
  ));
  const ee = /* @__PURE__ */ Y(() => n(N)?.mix?.sorts.includes(n(W)) ? n(N).mix.groups : null);
  let ne = /* @__PURE__ */ re(Et(
    Nf()
    // "above" their days, "beside" them, or "off"
  )), G = /* @__PURE__ */ re(Et(s0())), xe = /* @__PURE__ */ re(Et(
    Lg()
    // how large the photographs are drawn, remembered too
  )), he = /* @__PURE__ */ re(null), ge = /* @__PURE__ */ re(null), ie = /* @__PURE__ */ re(null), te = /* @__PURE__ */ re(null), Se = /* @__PURE__ */ re(Et({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const Ee = /* @__PURE__ */ Y(() => n(ie) ? n(te) : n(ge)), we = /* @__PURE__ */ Y(() => n(ie) ? n(Se) : n(C)), ke = /* @__PURE__ */ Y(() => n(o) === "grid" && !n(ie) && n(C).total === null ? n(U) : null);
  let Ce = /* @__PURE__ */ re(null), Fe = /* @__PURE__ */ re(!1), ve = /* @__PURE__ */ re(Et([])), Te = /* @__PURE__ */ re(null), Z = null;
  const ce = /* @__PURE__ */ Y(() => pi[n(l)]), Be = /* @__PURE__ */ Y(() => n(ce).table !== !1), ot = /* @__PURE__ */ Y(() => n(Be) || n(ce).tree === !0), rt = /* @__PURE__ */ Y(() => n(ce).sheet !== !1 && (n(u) !== null || !n(ot))), We = /* @__PURE__ */ Y(() => ({
    sort: n(W),
    ...n(ee) && { mix: $v(Qv(n(de), n(ee))) },
    ...Object.fromEntries(Object.entries(n(I)).filter(([, _]) => _.length > 0))
  })), st = /* @__PURE__ */ Y(() => ({ ...n(We), ...nc(n(G)) })), lt = /* @__PURE__ */ Y(() => n(I).kind?.length ? { kind: n(I).kind } : {}), at = /* @__PURE__ */ Y(() => ({ sort: "oldest", day: n(ie)?.day, ...n(lt) })), ft = /* @__PURE__ */ Y(() => ({ ...n(at), ...nc(n(G)) })), bt = /* @__PURE__ */ Y(() => n(G).on ? "deck" : "plain"), Le = /* @__PURE__ */ Y(() => n(ve).map((_) => _.key)), Je = /* @__PURE__ */ Y(() => q1(n(ve))), nt = /* @__PURE__ */ Y(() => Su(n(G)));
  Rt(() => {
    n(nt), en(() => {
      x(ve, [], !0), n(
        O
        // it would bring back stacks that are gone
      )?.undo && x(O, null);
    });
  }), Rt(() => {
    n(st), en(() => {
      x(Te, null);
    });
  });
  const $e = (_) => n(o) === "grid" ? `grid:${JSON.stringify(_)}` : `triage:${n(l)}:${JSON.stringify(n(u))}`, Xe = /* @__PURE__ */ Y(() => $e(n(We))), Ne = /* @__PURE__ */ Y(() => $e(n(st))), ht = /* @__PURE__ */ Y(() => n(ce).rule === !1 || n(h).size === 0 ? [] : n(c).filter((_) => n(h).has(_.key)).map((_) => n(ce).toRule(_, n(i))).filter((_) => _ && uu(n(g)?.rules ?? [], _) !== "exclude")), Ct = /* @__PURE__ */ Y(() => (n(g)?.rules ?? []).filter((_) => _.decision === "exclude" && _.term?.column === "dir_under").map((_) => String(_.term.value).replace(/[\\/]+$/, "").toLowerCase())), qt = Tf();
  function J(_, j = null) {
    const { text: le, again: Me, soon: Ge } = Hp(_, mn);
    if (mn && j && Me && n(o) === "grid" && !n(ie) && n(C).total === null) {
      const Mt = String(_).includes("/api/") ? "Your photos did not load" : le;
      x(
        U,
        {
          text: Mt,
          soon: Ge,
          retries: new Set(n(U)?.retries).add(j)
        },
        !0
      );
      return;
    }
    const dt = new Set(n(B)?.retries);
    j && Me && dt.add(j), x(B, { text: le, retries: dt }, !0);
  }
  function oe() {
    const { retries: _ } = n(B);
    x(B, null);
    for (const j of _) j();
  }
  function Re() {
    for (const _ of n(U).retries) _();
  }
  Rt(() => {
    if (!n(ke)?.soon) return;
    const _ = setInterval(() => document.hidden || Re(), 2e4);
    return () => clearInterval(_);
  });
  async function Ae(_, j = null) {
    try {
      return n(B)?.retries.size || x(B, null), await _();
    } catch (le) {
      return J(le, j), null;
    }
  }
  function tt(_, { undo: j = null } = {}) {
    x(O, { text: _, undo: j }, !0);
  }
  const ct = () => n(Ee)?.refresh();
  async function Qe(_) {
    const j = await _;
    return n(B)?.retries.has(ct) && x(B, null), j;
  }
  function K({ error: _, ...j }) {
    return _ && J(_, ct), j;
  }
  const _e = Jc(
    () => {
      x(M, !0), Ae(async () => {
        const _ = n(u), j = _?.at === "end" || _?.at === void 0 ? void 0 : 0, { stale: le, value: Me } = await qt(() => jt.counts(_, j));
        le || (x(g, Me, !0), x(y, _, !0));
      }).finally(() => {
        x(M, !1);
      });
    },
    220
  );
  async function Pe() {
    x(m, "loading");
    const _ = await Ae(() => jt.files());
    x(m, _, !0), x(S, !1), x(b, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function se(_ = !1) {
    if (n(o) !== "triage" || !n(Be)) {
      x(c, [], !0);
      return;
    }
    x(z, !0);
    const j = n(ce).name === "source_folder" && n(i) ? { root: n(i) } : {};
    _ && (j.live = "1");
    const le = await Ae(() => jt.screen(n(ce).name, j));
    x(c, le?.rows ?? [], !0), x(z, !1);
  }
  let me = !1;
  Rt(() => {
    n(l), n(o), en(() => {
      x(d, null), x(u, null), x(i, null), Ze(), n(o) === "triage" && (se(), _e.now(), me || (me = !0, Pe()));
    });
  }), Rt(() => {
    n(i), en(() => {
      n(o) === "triage" && (Ze(), se());
    });
  });
  async function ye() {
    await Ae(
      async () => {
        x(N, await jt.facets(), !0);
      },
      ye
    );
  }
  gn(ye), Rt(() => {
    if (!n(N)) return;
    const _ = n(N).stacking?.levels ?? [];
    en(() => {
      const j = o0(n(G), _);
      j !== n(G) && x(G, tc(j), !0);
    });
  });
  function V(_, j) {
    x(I, { ...n(I), [_]: j }, !0);
  }
  function pe(_) {
    if (n(ce).sheet !== !1) {
      if (n(ce).drill && !n(i)) {
        x(d, _.key, !0), x(
          u,
          {
            ...n(ce).toRule(_, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), x(i, _.key, !0), _e();
        return;
      }
      x(d, _.key, !0), x(
        u,
        {
          ...n(ce).toRule(_, n(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), _e();
    }
  }
  function Ye(_, j, le) {
    const Me = new Set(n(h)), Ge = !Me.has(_.key), dt = le && n(v) !== null ? n(c).findIndex((He) => He.key === n(v)) : -1, [Mt, wt] = dt < 0 ? [j, j] : dt < j ? [dt, j] : [j, dt];
    for (let He = Mt; He <= wt; He++)
      Ge ? Me.add(n(c)[He].key) : Me.delete(n(c)[He].key);
    x(h, Me, !0), x(v, _.key, !0);
  }
  function Ze() {
    x(h, /* @__PURE__ */ new Set(), !0), x(v, null);
  }
  function et(_) {
    x(u, _, !0), x(
      d,
      null
      // it no longer corresponds to a row
    ), _e();
  }
  function Oe(_ = !1) {
    x(u, null), x(d, null), _ && x(i, null), _e.now();
  }
  async function Ie() {
    x(
      S,
      !0
      // the distinct-content number now says so on its face
    ), Tc(L), await se(), _e.now();
  }
  async function Ue() {
    if (!n(u)) return;
    x(R, !0);
    const _ = n(u).at === "end" ? void 0 : 0, j = await Ae(() => jt.addRule(
      {
        column: n(u).column,
        op: n(u).op,
        value: n(u).value,
        decision: n(u).decision ?? "exclude",
        note: `screen ${n(ce).id} ${n(ce).title}`
      },
      _
    ));
    x(R, !1), j && (x(u, null), x(d, null), await Ie());
  }
  async function qe() {
    const _ = n(ht);
    if (!_.length) {
      Ze();
      return;
    }
    x(R, !0);
    for (const j of _)
      if (!await Ae(() => jt.addRule({
        column: j.column,
        op: j.op,
        value: j.value,
        decision: "exclude",
        note: `screen ${n(ce).id} ${n(ce).title}`
      }))) break;
    x(R, !1), Ze(), x(u, null), x(d, null), await Ie();
  }
  async function it(_) {
    if (!_ || jl(n(Ct), _)) return;
    x(R, !0);
    const j = await Ae(() => jt.addRule({
      column: "dir_under",
      op: "=",
      value: _,
      decision: "exclude",
      note: `screen ${n(ce).id} ${n(ce).title}`
    }));
    x(R, !1), j && await Ie();
  }
  const mt = (_) => it(cu(_.p ?? "")), ut = (_) => it(_.key);
  async function pt(_) {
    x(R, !0), await Ae(() => jt.deleteRule(_.id)), x(R, !1), await Ie();
  }
  async function Ot(_, j) {
    x(R, !0), await Ae(() => jt.moveRule(_.id, j)), x(R, !1), await Ie();
  }
  async function Lt() {
    await Ae(async () => {
      x(N, await jt.facets(), !0);
    });
  }
  async function Dt(_, j) {
    const le = await Ae(() => jt.override(_.s, j));
    return le ? (x(S, !0), _e(), le.decision) : _.o ?? null;
  }
  async function Kt(_) {
    if (n(o) !== "grid") return jt.page(n(u), _);
    const j = n(Ne), le = _ ? 1e3 : 200, Me = await Qe(jt.photos({ limit: le, ...n(st), ..._ || {} }));
    return n(ve).length && j === n(Ne) && x(ve, j1(n(ve), Me.photos.map(xa)), !0), Me;
  }
  const be = (_) => _.m ?? [{ id: _.id, s: _.s, w: _.w, h: _.h }];
  function De(_, j, le, Me = !1) {
    if (n(o) === "grid") {
      if (n(Fe) && !n(ie)) {
        if (Me && n(Te) !== null) {
          const Ge = n(ge)?.itemsBetween(n(Te), le) ?? [];
          x(ve, Uo(n(ve), Ge.map(xa), !_t(_)), !0);
        } else
          x(ve, zi(n(ve), xa(_)), !0);
        x(Te, le, !0);
        return;
      }
      Ke(_, j, le);
      return;
    }
    Ae(() => jt.revealOrigin(_.id));
  }
  function Ke(_, j, le) {
    x(
      he,
      {
        name: _.k ?? null,
        frames: be(_),
        cover: _.id,
        origin: j && e0(j),
        prints: j ? t0(j) : /* @__PURE__ */ new Map(),
        at: le,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const _t = (_) => n(ve).some((j) => j.key === ho(_));
  function Ht(_, j) {
    Z = {
      from: n(ve),
      adding: _ === null || !_t(_)
    }, j !== null && x(Te, j, !0);
  }
  function Wt(_) {
    x(ve, Uo(Z.from, _.map(xa), Z.adding), !0);
  }
  function Ft() {
    Z = null;
  }
  function Yt() {
    x(ve, [], !0), x(Te, null);
  }
  function yn() {
    const _ = n(ve);
    Yt(), !(_.length < 2) && tt("Selection cleared", {
      undo: () => {
        x(Fe, !0), x(ve, _, !0);
      }
    });
  }
  function vr(_, j) {
    x(Fe, !0), x(ve, zi(n(ve), xa(_)), !0), x(Te, j, !0);
  }
  async function rr(_, j = !1) {
    const le = n(Ne), { from: Me, items: Ge } = await n(ge)?.dayAround(_) ?? { from: _, items: [] };
    !Ge.length || le !== n(Ne) || (x(Fe, !0), x(ve, Uo(n(ve), Ge.map(xa), j || !Ge.every(_t)), !0), x(Te, Me, !0));
  }
  function ln(_, j) {
    n(Fe) ? rr(j) : _ && Xr({ day: _ }, j);
  }
  const cn = /* @__PURE__ */ Y(() => n(he) !== null && Xo(n(he).at, -1, n(we).count, n(we).exhausted) !== null), un = /* @__PURE__ */ Y(() => n(he) !== null && Xo(n(he).at, 1, n(we).count, n(we).exhausted) !== null), ar = 120;
  let Nr = !1, gr = 0;
  async function ze(_, j = !1) {
    const le = performance.now();
    if (!n(he) || Nr || j && le - gr < ar) return;
    const Me = Xo(n(he).at, _, n(we).count, n(we).exhausted);
    if (Me !== null) {
      gr = le, Nr = !0;
      try {
        const Ge = await n(Ee)?.walkTo(Me);
        if (!Ge || !n(he)) return;
        Ke(Ge.item, Ge.tile, Me), n(he).still = !0;
      } finally {
        Nr = !1;
      }
    }
  }
  Rt(() => {
    const _ = n(he)?.at;
    if (_ === void 0 || mn && !n(he).still) return;
    const j = setTimeout(
      () => {
        for (const le of [_ + 1, _ - 1]) {
          const Me = le >= 0 && le < n(we).count ? n(Ee)?.tileAt(le)?.item : null;
          Me && !(mn && Me.m) && (new Image().src = co(Me.s));
        }
      },
      200
    );
    return () => clearTimeout(j);
  });
  async function Tn() {
    const _ = n(he)?.at ?? null;
    x(he, null), await Kr(), _ !== null && n(Ee)?.focusTile(_);
  }
  function Vn(_) {
    Ae(() => jt.revealPhoto(_.id));
  }
  let Dn = /* @__PURE__ */ re(!1);
  async function ha(_) {
    if (n(Dn)) return !1;
    x(Dn, !0);
    try {
      return await Ae(async () => (await jt.fixStack(_), !0)) ? (n(
        ie
        // hidden, so it waits until it is shown
      ) && n(ge)?.refresh(), await n(Ee)?.refresh(), !0) : !1;
    } finally {
      x(Dn, !1);
    }
  }
  async function Gr(_, j) {
    const { frames: le, cover: Me, taken: Ge } = n(he), dt = _ === "cover" ? Gp(le, j) : _ === "remove" ? Vp(j) : Xp(le, Ge);
    if (!await ha(dt) || (tt(_ === "reset" && le.length === 1 ? "Put back in its stack" : Ms[_]), !n(he))) return;
    const Mt = _ === "remove" ? le.filter((pn) => pn.id !== j.id) : le, wt = _ === "cover" ? j : Mt.find((pn) => pn.id === Me) ?? Mt[0], He = await n(Ee)?.indexOf(wt.id) ?? -1;
    if (!n(he)) return;
    if (He < 0) {
      x(he, null);
      return;
    }
    const { item: Nt, tile: xn } = n(Ee).tileAt(He);
    Ke(Nt, xn, He), n(he).still = !0, n(he).taken = _ === "remove" ? [...Ge, j.s] : _ === "reset" ? [] : Ge;
  }
  const Ms = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function Mo() {
    const [_] = n(ve)[0].ids, { photos: j } = n(Je);
    if (!await ha(Wp(n(ve)))) return;
    Yt(), tt(`Stacked ${vt(j)} photos`);
    const le = await n(ge)?.indexOf(_) ?? -1;
    le >= 0 && n(ge).flash(le);
  }
  function Vr(_, j, le, Me, Ge) {
    x(Ce, { item: _, tile: j, at: le, x: Me, y: Ge }, !0);
  }
  function Eo() {
    const _ = n(Ce)?.at ?? null;
    x(Ce, null), _ !== null && n(Ee)?.focusTile(_);
  }
  function Es({ item: _, tile: j, at: le }) {
    return [
      {
        label: _.m?.length > 1 ? "Open stack" : "Open",
        run: () => Ke(_, j, le)
      },
      ...n(ie) ? [] : [
        {
          label: "Same day",
          run: () => Xr({ photo: _.id }, le)
        }
      ],
      ...mn ? [] : [{ label: "Show in folder", run: () => Vn(_) }],
      ...n(ie) ? [] : [
        {
          label: _t(_) ? "Deselect" : "Select",
          run: () => vr(_, le)
        }
      ],
      ...n(Fe) && !n(ie) && n(D) && n(ne) !== "off" ? [{ label: "Select whole day", run: () => rr(le, !0) }] : []
    ];
  }
  const Ts = (_) => jt.day({ photo: _, ...n(lt) }).catch(() => null), Ya = (_) => location.pathname + (_ ? `?day=${_}` : "");
  async function Ua(_, j) {
    const le = await Ae(() => jt.day({ ..._, ...n(lt) }), j);
    return le && !le.day && tt("That photo has no date, so it is not in any day"), le?.day ? le : null;
  }
  let va = null;
  async function Xr(_, j) {
    const le = await Ua(_, () => Xr(_, j));
    if (!le || n(ie)) return;
    const Me = _.photo ?? null;
    x(he, null), va = j, n(
      ge
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: Me, entered: !0 }, "", Ya(le.day)), x(ie, { ...le, photo: Me }, !0);
  }
  async function As(_) {
    const j = await Ua({ day: _ }, () => As(_));
    !j || !n(ie) || (history.replaceState({ ...history.state, photo: null }, "", Ya(j.day)), x(ie, { ...j, photo: null }, !0));
  }
  function pr() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", Ya(null)), Ka();
  }
  async function Ka() {
    x(he, null), x(Ce, null), n(ie) && (x(ie, null), await Kr(), va !== null && n(ge)?.flash(va), va = null);
  }
  async function mr() {
    const _ = new URLSearchParams(location.search).get("day"), j = _ ? await Ua({ day: _ }, mr) : null;
    if (!j) {
      Ka();
      return;
    }
    x(he, null), x(Ce, null), x(ie, { ...j, photo: history.state?.photo ?? null }, !0);
  }
  gn(mr), Rt(() => {
    const _ = n(ie)?.photo, j = n(te);
    !_ || !j || en(async () => {
      const le = await j.indexOf(_);
      le < 0 || n(ie)?.photo !== _ || (await j.walkTo(le), j.flash(le));
    });
  });
  const To = (_) => Qe(jt.photos({ limit: 500, ...n(ft), ..._ || {} }));
  async function Rs() {
    const { photos: _ } = n(Je);
    try {
      await navigator.clipboard.writeText(Y1(
        {
          stacking: n(G),
          sort: n(W),
          filters: n(I)
        },
        n(ve)
      )), tt(`Copied the ${_ === 1 ? "id" : "ids"} of ${vt(_)} ${_ === 1 ? "photo" : "photos"}`);
    } catch {
      x(
        B,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function Ps(_) {
    _.key !== "Escape" || n(o) !== "grid" || n(he) || n(Ce) || document.querySelector(".popover") || (n(ie) ? pr() : n(ve).length ? yn() : x(Fe, !1));
  }
  Rt(() => {
    document.title = n(ie) ? `${Rr(n(ie).day)} · Photos` : n(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var Bt = db();
  Tt("popstate", Qt, mr), Tt("keydown", Qt, Ps, !0);
  var br = Ve(Bt);
  {
    var Cn = (_) => {
      var j = U0(), le = f(j);
      {
        var Me = (Mt) => {
          var wt = H0();
          k(Mt, wt);
        }, Ge = (Mt) => {
          var wt = Y0(), He = Ve(wt), Nt = f(He), xn = p(He, 2);
          H(() => q(Nt, n(ke).text)), Q("click", xn, Re), k(Mt, wt);
        };
        $(le, (Mt) => {
          n(ke).soon ? Mt(Me) : Mt(Ge, -1);
        });
      }
      var dt = p(le, 2);
      Q("click", dt, () => Ae(jt.signOut)), k(_, j);
    }, ga = (_) => {
      var j = Ln(), le = Ve(j);
      {
        let Me = /* @__PURE__ */ Y(() => n(D) ? n(ne) : null), Ge = /* @__PURE__ */ Y(() => !mn && n(G).on && n(ve).length > 1 ? Mo : null), dt = /* @__PURE__ */ Y(() => mn ? () => Ae(jt.signOut) : null);
        lf(le, () => n(s), (Mt, wt) => {
          wt(Mt, {
            get facets() {
              return n(N);
            },
            get filters() {
              return n(I);
            },
            get sort() {
              return n(W);
            },
            get dates() {
              return n(Me);
            },
            get stacking() {
              return n(G);
            },
            get total() {
              return n(we).total;
            },
            get tiles() {
              return n(we).tiles;
            },
            get stacked() {
              return n(we).stacked;
            },
            get loading() {
              return n(we).loading;
            },
            get day() {
              return n(ie);
            },
            onday: As,
            onleaveday: pr,
            get selecting() {
              return n(Fe);
            },
            get selectedTally() {
              return n(Je);
            },
            onfilter: V,
            onsort: (He) => x(W, He, !0),
            get mixes() {
              return n(ee);
            },
            get mix() {
              return n(de);
            },
            onmix: (He) => x(de, ng(He), !0),
            ondates: (He) => x(ne, If(He), !0),
            onstack: (He) => x(G, tc(He), !0),
            get size() {
              return n(xe);
            },
            onzoom: (He) => x(xe, Ng(He), !0),
            onclear: () => x(I, {}, !0),
            onselecting: (He) => {
              x(Fe, He, !0), He || yn();
            },
            oncopy: Rs,
            get onstackthese() {
              return n(Ge);
            },
            get fixing() {
              return n(Dn);
            },
            ondeselect: yn,
            ontriage: () => x(o, "triage"),
            get onsignout() {
              return n(dt);
            }
          });
        });
      }
      k(_, j);
    };
    $(br, (_) => {
      n(ke) ? _(Cn) : n(o) === "grid" && _(ga, 1);
    });
  }
  var pa = p(br, 2);
  {
    var Ao = (_) => {
      q0(_, {});
    };
    $(pa, (_) => {
      r && _(Ao);
    });
  }
  var Zr = p(pa, 2);
  let Wa;
  var ma = f(Zr);
  {
    var Ir = (_) => {
      var j = $0(), le = f(j), Me = p(le, 4);
      gt(Me, 21, () => pi, Jn, (Gt, dn, sr) => {
        var Ut = K0();
        let An;
        var Xn = f(Ut), _r = f(Xn), fn = p(Xn, 1, !0);
        H(() => {
          An = je(Ut, 1, "nav svelte-1n46o8q", null, An, { on: sr === n(l) }), fe(Ut, "aria-current", sr === n(l) ? "page" : void 0), q(_r, n(dn).id), q(fn, n(dn).title);
        }), Q("click", Ut, () => x(l, sr, !0)), k(Gt, Ut);
      });
      var Ge = p(Me, 2);
      {
        var dt = (Gt) => {
          var dn = W0(), sr = f(dn);
          H(() => q(sr, n(ce).picker)), k(Gt, dn);
        };
        $(Ge, (Gt) => {
          n(ce).picker && Gt(dt);
        });
      }
      var Mt = p(Ge, 2);
      {
        var wt = (Gt) => {
          var dn = Q0(), sr = Ve(dn);
          {
            var Ut = (fn) => {
              var kn = Z0(), Sn = f(kn);
              {
                var Zn = (lr) => {
                  var ir = G0(), Mn = Ve(ir), cr = /* @__PURE__ */ Y(() => Oe.bind(null, !0)), $a = p(Mn, 2), es = f($a);
                  H(() => q(es, `in ${n(i) ?? ""}`)), Q("click", Mn, function(...ts) {
                    n(cr)?.apply(this, ts);
                  }), k(lr, ir);
                }, or = (lr) => {
                  var ir = X0(), Mn = Ve(ir), cr = f(Mn), $a = p(Mn, 2);
                  {
                    var es = (ts) => {
                      var Pu = V0();
                      k(ts, Pu);
                    };
                    $($a, (ts) => {
                      n(c)[0]?.scope === "whole inventory" && ts(es);
                    });
                  }
                  H(() => q(cr, n(ce).relive)), Q("click", Mn, () => se(!0)), k(lr, ir);
                };
                $(Sn, (lr) => {
                  n(ce).drill && n(i) ? lr(Zn) : lr(or, -1);
                });
              }
              k(fn, kn);
            };
            $(sr, (fn) => {
              (n(ce).drill && n(i) || n(ce).relive) && fn(Ut);
            });
          }
          var An = p(sr, 2);
          {
            var Xn = (fn) => {
              var kn = J0();
              k(fn, kn);
            };
            $(An, (fn) => {
              n(z) && fn(Xn);
            });
          }
          var _r = p(An, 2);
          {
            let fn = /* @__PURE__ */ Y(() => n(g)?.rules ?? []);
            p0(_r, {
              get rows() {
                return n(c);
              },
              get screen() {
                return n(ce);
              },
              get root() {
                return n(i);
              },
              get checked() {
                return n(h);
              },
              get rules() {
                return n(fn);
              },
              get picked() {
                return n(d);
              },
              onpick: pe,
              oncheck: Ye
            });
          }
          k(Gt, dn);
        };
        $(Mt, (Gt) => {
          n(Be) && Gt(wt);
        });
      }
      var He = p(Mt, 2);
      {
        var Nt = (Gt) => {
          C0(Gt, {
            get root() {
              return Da;
            },
            get version() {
              return n(L);
            },
            get excludedDirs() {
              return n(Ct);
            },
            get picked() {
              return n(d);
            },
            get busy() {
              return n(R);
            },
            onload: (dn) => Ae(() => jt.tree(dn)),
            onpick: pe,
            onexclude: ut
          });
        };
        $(He, (Gt) => {
          n(ce).tree && Gt(Nt);
        });
      }
      var xn = p(He, 2);
      {
        let Gt = /* @__PURE__ */ Y(() => n(g)?.rules ?? []), dn = /* @__PURE__ */ Y(() => n(g)?.unmatched ?? null);
        F1(xn, {
          get rules() {
            return n(Gt);
          },
          get unmatched() {
            return n(dn);
          },
          get busy() {
            return n(R);
          },
          ondelete: pt,
          onmove: Ot
        });
      }
      var pn = p(xn, 2);
      R1(pn, { oncomplete: Lt }), Q("click", le, () => x(o, "grid")), k(_, j);
    };
    $(ma, (_) => {
      n(o) === "triage" && _(Ir);
    });
  }
  var zs = p(ma, 2), Ga = f(zs);
  {
    var Va = (_) => {
      var j = sb(), le = Ve(j), Me = f(le), Ge = p(le, 2), dt = f(Ge), Mt = p(Ge, 2);
      Iv(Mt, {
        get counts() {
          return n(g);
        },
        get files() {
          return n(m);
        },
        get filesAt() {
          return n(b);
        },
        get stale() {
          return n(S);
        },
        get busy() {
          return n(M);
        },
        onfiles: Pe
      });
      var wt = p(Mt, 2);
      {
        var He = (Ut) => {
          b1(Ut, {});
        };
        $(wt, (Ut) => {
          n(ce).name === "dimensions" && Ut(He);
        });
      }
      var Nt = p(wt, 2);
      {
        var xn = (Ut) => {
          var An = eb(), Xn = f(An), _r = f(Xn), fn = p(Xn, 2), kn = f(fn);
          {
            var Sn = (Mn) => {
              var cr = Jt("Already excluded.");
              k(Mn, cr);
            }, Zn = (Mn) => {
              var cr = Jt();
              H(
                ($a, es) => q(cr, `Saves ${$a ?? ""} exclude ${n(ht).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${es ?? ""}`),
                [
                  () => vt(n(ht).length),
                  () => n(ht).length < n(h).size ? ` ${vt(n(h).size - n(ht).length)} already excluded.` : ""
                ]
              ), k(Mn, cr);
            };
            $(kn, (Mn) => {
              n(ht).length ? Mn(Zn, -1) : Mn(Sn);
            });
          }
          var or = p(fn, 2), lr = f(or), ir = p(or, 2);
          H(
            (Mn, cr) => {
              q(_r, `${Mn ?? ""} ticked`), or.disabled = n(R) || !n(ht).length, q(lr, cr), ir.disabled = n(R);
            },
            [
              () => vt(n(h).size),
              () => n(R) ? "Saving…" : `Exclude ${vt(n(ht).length)}`
            ]
          ), Q("click", or, qe), Q("click", ir, Ze), k(Ut, An);
        };
        $(Nt, (Ut) => {
          n(h).size && Ut(xn);
        });
      }
      var pn = p(Nt, 2);
      {
        let Ut = /* @__PURE__ */ Y(() => n(y) === n(u) ? n(g) : null);
        O1(pn, {
          get candidate() {
            return n(u);
          },
          get screen() {
            return n(ce);
          },
          get saving() {
            return n(R);
          },
          get counts() {
            return n(Ut);
          },
          get busy() {
            return n(M);
          },
          onedit: et,
          onconfirm: Ue,
          onclear: Oe
        });
      }
      var Gt = p(pn, 2);
      {
        var dn = (Ut) => {
          var An = tb(), Xn = f(An), _r = f(Xn);
          {
            var fn = (Sn) => {
              var Zn = Jt("No kept files match.");
              k(Sn, Zn);
            }, kn = (Sn) => {
              var Zn = Jt();
              H((or) => q(Zn, `${or ?? ""} files${n(C).loading ? " · loading…" : ""}`), [() => vt(n(C).total ?? n(C).count)]), k(Sn, Zn);
            };
            $(_r, (Sn) => {
              n(C).exhausted && !n(C).count ? Sn(fn) : Sn(kn, -1);
            });
          }
          k(Ut, An);
        }, sr = (Ut) => {
          var An = ab(), Xn = f(An);
          {
            var _r = (kn) => {
              var Sn = nb();
              k(kn, Sn);
            }, fn = (kn) => {
              var Sn = rb(), Zn = Ve(Sn), or = f(Zn), lr = p(Zn, 2), ir = f(lr);
              H(() => {
                q(or, `${n(ce).prompt ?? ""} on the left`), q(ir, `Its files appear here${n(ce).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), k(kn, Sn);
            };
            $(Xn, (kn) => {
              n(ce).sheet === !1 ? kn(_r) : kn(fn, -1);
            });
          }
          k(Ut, An);
        };
        $(Gt, (Ut) => {
          n(rt) ? Ut(dn) : Ut(sr, -1);
        });
      }
      H(() => {
        q(Me, n(ce).title), q(dt, n(ce).blurb);
      }), k(_, j);
    };
    $(Ga, (_) => {
      n(o) === "triage" && _(Va);
    });
  }
  var Cs = p(Ga, 2);
  {
    var ba = (_) => {
      var j = Ln(), le = Ve(j);
      ro(le, () => n(o), (Me) => {
        {
          let Ge = /* @__PURE__ */ Y(() => n(o) === "grid" ? n(nt) : ""), dt = /* @__PURE__ */ Y(() => n(o) === "grid" ? null : n(g)?.page_paths ?? null), Mt = /* @__PURE__ */ Y(() => n(o) === "triage"), wt = /* @__PURE__ */ Y(() => n(o) === "grid" && n(Fe)), He = /* @__PURE__ */ Y(() => n(o) === "grid" ? n(bt) : "plain"), Nt = /* @__PURE__ */ Y(() => n(o) === "grid" ? n(xe) : void 0), xn = /* @__PURE__ */ Y(() => !n(ie)), pn = /* @__PURE__ */ Y(() => n(o) === "grid" && n(D) ? n(W) : null), Gt = /* @__PURE__ */ Y(() => n(o) === "grid" ? Vr : null);
          wn(
            $i(Me, {
              get key() {
                return n(Xe);
              },
              get grouped() {
                return n(Ge);
              },
              fetchPage: Kt,
              get total() {
                return n(dt);
              },
              get triage() {
                return n(Mt);
              },
              get excludedDirs() {
                return n(Ct);
              },
              get selecting() {
                return n(wt);
              },
              get selectedKeys() {
                return n(Le);
              },
              get look() {
                return n(He);
              },
              get tall() {
                return n(Nt);
              },
              get active() {
                return n(xn);
              },
              get dated() {
                return n(pn);
              },
              get dates() {
                return n(ne);
              },
              onDay: ln,
              get onMenu() {
                return n(Gt);
              },
              onActivate: De,
              onOverride: Dt,
              onExcludeFolder: mt,
              onSweepStart: Ht,
              onSweepMove: Wt,
              onSweepEnd: Ft,
              onState: (dn) => x(C, { ...n(C), ...K(dn) }, !0)
            }),
            (dn) => x(ge, dn, !0),
            () => n(ge)
          );
        }
      }), k(_, j);
    };
    $(Cs, (_) => {
      (n(rt) || n(o) === "grid") && _(ba);
    });
  }
  var Xa = p(Cs, 2);
  {
    var Os = (_) => {
      var j = ub(), le = f(j);
      {
        var Me = (wt) => {
          var He = ob(), Nt = p(Ve(He), 2);
          Q("click", Nt, pr), k(wt, He);
        }, Ge = (wt) => {
          var He = lb(), Nt = p(Ve(He), 2);
          Q("click", Nt, () => x(I, {}, !0)), k(wt, He);
        }, dt = /* @__PURE__ */ Y(() => Object.values(n(I)).some((wt) => wt.length)), Mt = (wt) => {
          var He = cb(), Nt = p(Ve(He), 2);
          {
            var xn = (pn) => {
              var Gt = ib();
              Q("click", Gt, () => location.assign("/add")), k(pn, Gt);
            };
            $(Nt, (pn) => {
              mn || pn(xn);
            });
          }
          k(wt, He);
        };
        $(le, (wt) => {
          n(ie) ? wt(Me) : n(dt) ? wt(Ge, 1) : wt(Mt, -1);
        });
      }
      k(_, j);
    };
    $(Xa, (_) => {
      n(o) === "grid" && n(we).total === 0 && !n(we).loading && _(Os);
    });
  }
  var Za = p(Xa, 2);
  {
    var Ls = (_) => {
      {
        let j = /* @__PURE__ */ Y(() => JSON.stringify(n(at)));
        wn(
          $i(_, {
            get key() {
              return n(j);
            },
            get grouped() {
              return n(nt);
            },
            fetchPage: To,
            get look() {
              return n(bt);
            },
            get tall() {
              return n(xe);
            },
            onMenu: Vr,
            onActivate: De,
            onState: (le) => x(Se, { ...n(Se), ...K(le) }, !0)
          }),
          (le) => x(te, le, !0),
          () => n(te)
        );
      }
    };
    $(Za, (_) => {
      n(ie) && _(Ls);
    });
  }
  var Ja = p(Zr, 2);
  {
    var Ro = (_) => {
      {
        let j = /* @__PURE__ */ Y(() => mn ? null : n(he).name), le = /* @__PURE__ */ Y(() => n(ie) ? null : (Ge) => Xr({ photo: Ge }, n(he).at)), Me = /* @__PURE__ */ Y(() => mn ? null : Vn);
        h1(_, {
          get frames() {
            return n(he).frames;
          },
          get cover() {
            return n(he).cover;
          },
          get origin() {
            return n(he).origin;
          },
          get prints() {
            return n(he).prints;
          },
          get name() {
            return n(j);
          },
          get still() {
            return n(he).still;
          },
          get fixing() {
            return n(Dn);
          },
          onfix: Gr,
          caption: Ts,
          get onsameday() {
            return n(le);
          },
          get back() {
            return n(cn);
          },
          get forward() {
            return n(un);
          },
          onstep: ze,
          get onreveal() {
            return n(Me);
          },
          onclose: Tn
        });
      }
    };
    $(Ja, (_) => {
      n(he) && _(Ro);
    });
  }
  var Qa = p(Ja, 2);
  {
    var Ns = (_) => {
      {
        let j = /* @__PURE__ */ Y(() => Es(n(Ce)));
        tu(_, {
          get x() {
            return n(Ce).x;
          },
          get y() {
            return n(Ce).y;
          },
          get items() {
            return n(j);
          },
          onclose: Eo
        });
      }
    };
    $(Qa, (_) => {
      n(Ce) && _(Ns);
    });
  }
  var w = p(Qa, 2);
  let T;
  var P = f(w);
  {
    var F = (_) => {
      {
        let j = /* @__PURE__ */ Y(() => n(B)?.text), le = /* @__PURE__ */ Y(() => n(B)?.retries.size ? { label: "Try again", run: oe } : null);
        rc(_, {
          error: !0,
          get text() {
            return n(j);
          },
          get action() {
            return n(le);
          },
          onclose: () => x(B, null)
        });
      }
    };
    $(P, (_) => {
      n(B) && _(F);
    });
  }
  var X = p(P, 2);
  {
    var ue = (_) => {
      var j = Ln(), le = Ve(j);
      ro(le, () => n(O), (Me) => {
        {
          let Ge = /* @__PURE__ */ Y(() => n(O)?.text), dt = /* @__PURE__ */ Y(() => n(O)?.undo ? { label: "Undo", run: n(O).undo } : null);
          rc(Me, {
            get text() {
              return n(Ge);
            },
            get action() {
              return n(dt);
            },
            onclose: () => x(O, null)
          });
        }
      }), k(_, j);
    };
    $(X, (_) => {
      n(O) && _(ue);
    });
  }
  H(() => {
    Wa = je(Zr, 1, "shell", null, Wa, { bare: n(o) === "grid" }), T = je(w, 1, "status", null, T, {
      beside: n(o) === "triage",
      above: n(o) === "grid" && (n(he) || n(Fe) && !n(ie))
    });
  }), k(t, Bt), St();
}
zt(["click"]);
var hb = /* @__PURE__ */ A('<button><img alt="" loading="lazy" draggable="false" class="svelte-1v0n1ex"/></button>'), vb = /* @__PURE__ */ A('<img class="whole svelte-1v0n1ex" alt=""/>'), gb = /* @__PURE__ */ A('<div class="faces svelte-1v0n1ex"></div> <!>', 1);
function Au(t, e) {
  kt(e, !0);
  let r = ae(e, "marked", 19, () => /* @__PURE__ */ new Set()), a = ae(e, "onpress", 3, () => {
  }), s = ae(e, "word", 3, "marked");
  const o = 350;
  let l = /* @__PURE__ */ re(
    null
    // `{s, x, y}`
  ), i = 0;
  function c(y, m) {
    if (y.pointerType !== "mouse") return;
    const b = y.currentTarget.getBoundingClientRect();
    clearTimeout(i), i = setTimeout(
      () => {
        const S = b.right + 340 < document.documentElement.clientWidth;
        x(
          l,
          {
            s: m.s,
            x: S ? b.right + 10 : b.left - 330,
            y: Math.max(10, Math.min(b.top - 60, window.innerHeight - 340))
          },
          !0
        );
      },
      o
    );
  }
  function d() {
    clearTimeout(i), x(l, null);
  }
  Rt(() => () => clearTimeout(i));
  var u = gb();
  Tt("scroll", Qt, d);
  var h = Ve(u);
  gt(h, 23, () => e.faces, (y) => y.id, (y, m, b) => {
    var S = hb();
    let M;
    var R = f(S);
    H(
      (z, C, B) => {
        fe(S, "aria-pressed", z), fe(S, "aria-label", `Face ${n(b) + 1}${C ?? ""}`), M = je(S, 1, "svelte-1v0n1ex", null, M, B), fe(R, "src", `/f/${n(m).id ?? ""}`);
      },
      [
        () => r().has(n(m).id),
        () => r().has(n(m).id) ? `, ${s()}` : "",
        () => ({ marked: r().has(n(m).id) })
      ]
    ), Q("click", S, () => a()(n(m))), Tt("pointerenter", S, (z) => c(z, n(m))), Tt("pointerleave", S, d), k(y, S);
  });
  var v = p(h, 2);
  {
    var g = (y) => {
      var m = vb();
      let b;
      H(
        (S) => {
          fe(m, "src", S), b = It(m, "", b, {
            left: `${n(l).x ?? ""}px`,
            top: `${n(l).y ?? ""}px`
          });
        },
        [() => Ea(n(l).s)]
      ), k(y, m);
    };
    $(v, (y) => {
      n(l) && y(g);
    });
  }
  k(t, u), St();
}
zt(["click"]);
const ac = 40;
function pb(t) {
  return {
    likely: t.filter((e) => e.friend),
    others: t.filter((e) => !e.friend)
  };
}
const Hr = (t) => t.trim().split(/\s+/).join(" ");
function mb(t, e, r, a) {
  return a.size ? { action: "name", name: Hr(t), faces: r.filter((s) => !a.has(s.id)).map((s) => s.id) } : { action: "name", name: Hr(t), grp: e.grp };
}
const bb = [
  { level: "unsure", title: "Unsure", about: "Looks a little like them. Expect strangers here." },
  { level: "clothes", title: "By clothes and build", about: "The face does not show. They look like this person did within the hour." },
  { level: "likely", title: "Likely", about: "A good match, now and then somebody who looks like them." },
  { level: "certain", title: "Nearly certain", about: "Rarely wrong." },
  { level: "said", title: "Confirmed", about: "You named these." }
];
function _b(t) {
  return bb.map((e) => ({ ...e, faces: t.filter((r) => r.level === e.level) })).filter((e) => e.faces.length);
}
function Ru(t, e) {
  const r = new Set(t);
  return r.delete(e) || r.add(e), r;
}
var wb = /* @__PURE__ */ A('<img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/>'), yb = /* @__PURE__ */ A('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), xb = /* @__PURE__ */ A('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg" aria-hidden="true"></div> <form class="svelte-1ud09kg"><input placeholder="Who is this?" list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg">Not someone I know</button></div> <!></article>');
function kb(t, e) {
  kt(e, !0);
  let r = ae(e, "busy", 3, !1), a = /* @__PURE__ */ re(""), s = /* @__PURE__ */ re(
    null
    // every face of it, once asked for
  ), o = /* @__PURE__ */ re(Et(
    /* @__PURE__ */ new Set()
    // the ones that are somebody else
  ));
  async function l() {
    if (n(s)) {
      x(s, null), x(o, /* @__PURE__ */ new Set(), !0);
      return;
    }
    try {
      x(s, (await jt.faces({ grp: e.group.grp })).faces, !0);
    } catch (C) {
      e.onfail(C);
    }
  }
  function i(C) {
    C.preventDefault(), Hr(n(a)) && n(o).size < (n(s)?.length ?? 1 / 0) && e.onanswer(mb(n(a), e.group, n(s) ?? [], n(o)));
  }
  var c = xb(), d = f(c);
  gt(d, 20, () => e.group.faces.slice(0, 8), (C) => C, (C, B) => {
    var U = wb();
    H(() => fe(U, "src", `/f/${B ?? ""}`)), k(C, U);
  });
  var u = p(d, 2), h = f(u), v = p(h, 2), g = p(u, 2), y = f(g), m = f(y), b = p(y, 2), S = f(b), M = p(b, 2), R = p(g, 2);
  {
    var z = (C) => {
      var B = yb(), U = f(B), O = f(U), L = p(U, 2);
      Au(L, {
        get faces() {
          return n(s);
        },
        get marked() {
          return n(o);
        },
        word: "left out",
        onpress: (E) => x(o, Ru(n(o), E.id), !0)
      }), H((E) => q(O, E), [
        () => n(o).size ? `${vt(n(o).size)} left out. The rest get the name.` : "Press any that are somebody else, then name the rest."
      ]), k(C, B);
    };
    $(R, (C) => {
      n(s) && C(z);
    });
  }
  H(
    (C, B) => {
      fe(h, "aria-label", `Name of this person, in ${e.group.photos ?? ""} photos`), v.disabled = C, q(m, `${B ?? ""} ${e.group.photos === 1 ? "photo" : "photos"}`), fe(b, "aria-expanded", n(s) !== null), q(S, n(s) ? "Hide faces" : "See all faces"), M.disabled = r();
    },
    [
      () => r() || !Hr(n(a)),
      () => vt(e.group.photos)
    ]
  ), Tt("submit", u, i), ps(h, () => n(a), (C) => x(a, C)), Q("click", b, l), Q("click", M, () => e.onanswer({ action: "nobody", grp: e.group.grp })), k(t, c), St();
}
zt(["click"]);
var Sb = /* @__PURE__ */ A('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), Mb = /* @__PURE__ */ A('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), Eb = /* @__PURE__ */ A('<p class="svelte-16n09hc">Loading…</p>'), Tb = /* @__PURE__ */ A('<p class="svelte-16n09hc"> </p>'), Ab = /* @__PURE__ */ A('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), Rb = /* @__PURE__ */ A('<nav aria-label="How sure" class="svelte-16n09hc"></nav> <p class="svelte-16n09hc"> </p>', 1), Pb = /* @__PURE__ */ A("<button> </button>"), zb = /* @__PURE__ */ A('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), Cb = /* @__PURE__ */ A('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), Ob = /* @__PURE__ */ A('<header class="svelte-16n09hc"><!></header> <!> <!> <!>', 1);
function Lb(t, e) {
  kt(e, !0);
  let r = ae(e, "busy", 3, !1), a = /* @__PURE__ */ re(null), s = /* @__PURE__ */ re(Et(/* @__PURE__ */ new Set())), o = /* @__PURE__ */ re(""), l = /* @__PURE__ */ re(""), i = /* @__PURE__ */ re(!1);
  Rt(() => {
    e.version;
    const E = e.person.id;
    let N = !0;
    return jt.faces({ person: E }).then(
      (I) => {
        if (!N) return;
        x(a, I.faces);
        const W = new Set(n(a).map((D) => D.id));
        x(s, new Set([...n(s)].filter((D) => W.has(D))), !0);
      },
      (I) => N && e.onfail(I)
    ), () => N = !1;
  });
  const c = /* @__PURE__ */ Y(() => _b(n(a) ?? [])), d = (E) => x(s, Ru(n(s), E.id), !0);
  async function u(E) {
    await e.onanswer(E) && (x(s, /* @__PURE__ */ new Set(), !0), x(o, ""));
  }
  async function h(E) {
    E.preventDefault();
    const N = Hr(n(l));
    if (!N || N === e.person.name) return x(i, !1);
    const I = e.people.find((W) => W.id !== e.person.id && W.name.toLowerCase() === N.toLowerCase());
    I && !confirm(`${I.name} is already here. Make ${e.person.name} and ${I.name} one person?`) || await e.onanswer({ action: "rename", person: e.person.id, name: N }) && x(i, !1);
  }
  function v() {
    confirm(`Remove the name ${e.person.name}? Their photos stay. The faces go back to being unnamed.`) && e.onanswer({ action: "forget", person: e.person.id });
  }
  const g = (E) => e.onanswer({ action: "yes", person: e.person.id, faces: E });
  var y = Ob(), m = Ve(y), b = f(m);
  {
    var S = (E) => {
      var N = Sb(), I = f(N);
      xl(I);
      var W = p(I, 2), D = p(W, 2);
      H(() => W.disabled = r()), Tt("submit", N, h), ps(I, () => n(l), (de) => x(l, de)), Q("click", D, () => x(i, !1)), k(E, N);
    }, M = (E) => {
      var N = Mb(), I = Ve(N), W = f(I), D = p(I, 2), de = f(D), ee = p(D, 2), ne = p(ee, 2);
      H(
        (G) => {
          q(W, e.person.name), q(de, `See ${G ?? ""} ${e.person.photos === 1 ? "photo" : "photos"}`), ne.disabled = r();
        },
        [() => vt(e.person.photos)]
      ), Q("click", D, () => location.assign(`/?person=${e.person.id}`)), Q("click", ee, () => (x(l, e.person.name, !0), x(i, !0))), Q("click", ne, v), k(E, N);
    };
    $(b, (E) => {
      n(i) ? E(S) : E(M, -1);
    });
  }
  var R = p(m, 2);
  {
    var z = (E) => {
      var N = Eb();
      k(E, N);
    }, C = (E) => {
      var N = Tb(), I = f(N);
      H(() => q(I, `No faces are ${e.person.name ?? ""}’s any more.`)), k(E, N);
    }, B = (E) => {
      var N = Rb(), I = Ve(N);
      gt(I, 21, () => n(c), (de) => de.level, (de, ee) => {
        var ne = Ab(), G = f(ne), xe = p(G), he = f(xe);
        H(
          (ge) => {
            q(G, `${n(ee).title ?? ""} `), q(he, ge);
          },
          [() => vt(n(ee).faces.length)]
        ), Q("click", ne, () => document.getElementById(n(ee).level)?.scrollIntoView({ behavior: "smooth" })), k(de, ne);
      });
      var W = p(I, 2), D = f(W);
      H(() => q(D, `Press the ones that are not ${e.person.name ?? ""}.`)), k(E, N);
    };
    $(R, (E) => {
      n(a) === null ? E(z) : n(c).length ? E(B, -1) : E(C, 1);
    });
  }
  var U = p(R, 2);
  gt(U, 17, () => n(c), (E) => E.level, (E, N) => {
    const I = /* @__PURE__ */ Y(() => n(N).faces.filter((ie) => !n(s).has(ie.id)).map((ie) => ie.id));
    var W = zb(), D = f(W), de = f(D), ee = f(de), ne = p(de, 2);
    {
      var G = (ie) => {
        var te = Pb(), Se = f(te);
        H(() => {
          te.disabled = r() || !n(I).length, q(Se, n(I).length < n(N).faces.length ? "The unmarked ones are right" : "These are all right");
        }), Q("click", te, () => g(n(I))), k(ie, te);
      };
      $(ne, (ie) => {
        n(N).level !== "said" && ie(G);
      });
    }
    var xe = p(D, 2), he = f(xe), ge = p(xe, 2);
    Au(ge, {
      get faces() {
        return n(N).faces;
      },
      get marked() {
        return n(s);
      },
      word: "not them",
      onpress: d
    }), H(() => {
      fe(W, "id", n(N).level), q(ee, n(N).title), q(he, n(N).about);
    }), k(E, W);
  });
  var O = p(U, 2);
  {
    var L = (E) => {
      var N = Cb(), I = f(N), W = f(I), D = p(I, 2), de = f(D), ee = p(D, 2), ne = p(ee, 2), G = p(ne, 2);
      H(
        (xe, he) => {
          q(W, xe), D.disabled = r(), q(de, `Not ${e.person.name ?? ""}`), ne.disabled = he;
        },
        [
          () => vt(n(s).size),
          () => r() || !Hr(n(o))
        ]
      ), Tt("submit", N, (xe) => {
        xe.preventDefault(), Hr(n(o)) && u({
          action: "name",
          name: Hr(n(o)),
          faces: [...n(s)]
        });
      }), Q("click", D, () => u({
        action: "not",
        person: e.person.id,
        faces: [...n(s)]
      })), ps(ee, () => n(o), (xe) => x(o, xe)), Q("click", G, () => x(s, /* @__PURE__ */ new Set(), !0)), k(E, N);
    };
    $(O, (E) => {
      n(s).size && E(L);
    });
  }
  k(t, y), St();
}
zt(["click"]);
var Nb = /* @__PURE__ */ A("<option></option>"), Ib = /* @__PURE__ */ A('<p class="failed svelte-1rro77u" role="alert"> </p>'), Db = /* @__PURE__ */ A('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), Fb = /* @__PURE__ */ A('<p class="svelte-1rro77u">Loading…</p>'), jb = /* @__PURE__ */ A('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), Bb = /* @__PURE__ */ A('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), qb = /* @__PURE__ */ A('<img alt="" draggable="false" class="svelte-1rro77u"/>'), Hb = /* @__PURE__ */ A('<span class="blank svelte-1rro77u"></span>'), Yb = /* @__PURE__ */ A('<span class="unsure svelte-1rro77u"> </span>'), Ub = /* @__PURE__ */ A('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), Kb = /* @__PURE__ */ A('<section class="named svelte-1rro77u" aria-label="Named"></section>'), Wb = /* @__PURE__ */ A("<button>Show more</button>"), Gb = /* @__PURE__ */ A("<button> </button>"), Vb = /* @__PURE__ */ A('<!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), Xb = /* @__PURE__ */ A('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function Zb(t, e) {
  kt(e, !0);
  let r = /* @__PURE__ */ re(null), a = /* @__PURE__ */ re(""), s = /* @__PURE__ */ re(!1), o = /* @__PURE__ */ re(0), l = /* @__PURE__ */ re(Et(Number(new URLSearchParams(location.search).get("who")) || null)), i = /* @__PURE__ */ re(Et(ac)), c = /* @__PURE__ */ re(!1);
  const d = /* @__PURE__ */ Y(() => n(r)?.people.find((D) => D.id === n(l)) ?? null), u = /* @__PURE__ */ Y(() => pb(n(r)?.groups ?? [])), h = /* @__PURE__ */ Y(() => n(c) ? [...n(u).likely, ...n(u).others] : n(u).likely), v = (D) => x(a, D.message, !0);
  let g = 0;
  async function y() {
    clearTimeout(g);
    try {
      x(r, await jt.people()), Tc(o);
    } catch (D) {
      v(D);
    }
    n(r)?.matching && (g = setTimeout(y, 1200));
  }
  async function m(D) {
    if (n(s)) return !1;
    x(s, !0), x(a, "");
    try {
      const { person: de } = await jt.name(D);
      return await y(), D.action === "rename" && b(de, !0), !0;
    } catch (de) {
      return v(de), !1;
    } finally {
      x(s, !1);
    }
  }
  function b(D, de = !1) {
    const ee = D ? `/people?who=${D}` : "/people";
    de ? history.replaceState(null, "", ee) : history.pushState(null, "", ee), x(l, D, !0), scrollTo(0, 0);
  }
  gn(() => (y(), () => clearTimeout(g))), Rt(() => {
    document.title = n(d) ? `${n(d).name} · People` : "People";
  });
  var S = Xb();
  Tt("popstate", Qt, () => x(l, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var M = Ve(S);
  Fl(M, { title: "People" });
  var R = p(M, 2);
  gt(R, 21, () => n(r)?.people ?? [], (D) => D.id, (D, de) => {
    var ee = Nb(), ne = {};
    H(() => {
      ne !== (ne = n(de).name) && (ee.value = (ee.__value = n(de).name) ?? "");
    }), k(D, ee);
  });
  var z = p(R, 2), C = f(z);
  {
    var B = (D) => {
      var de = Ib(), ee = f(de);
      H(() => q(ee, `That did not work: ${n(a) ?? ""}`)), k(D, de);
    };
    $(C, (D) => {
      n(a) && D(B);
    });
  }
  var U = p(C, 2);
  {
    var O = (D) => {
      var de = Db();
      k(D, de);
    };
    $(U, (D) => {
      n(r)?.failed && D(O);
    });
  }
  var L = p(U, 2);
  {
    var E = (D) => {
      var de = Ln(), ee = Ve(de);
      {
        var ne = (G) => {
          var xe = Fb();
          k(G, xe);
        };
        $(ee, (G) => {
          n(a) || G(ne);
        });
      }
      k(D, de);
    }, N = (D) => {
      var de = jb();
      k(D, de);
    }, I = (D) => {
      var de = Bb(), ee = Ve(de), ne = p(ee, 2);
      ro(ne, () => n(d).id, (G) => {
        Lb(G, {
          get person() {
            return n(d);
          },
          get people() {
            return n(r).people;
          },
          get version() {
            return n(o);
          },
          get busy() {
            return n(s);
          },
          onanswer: m,
          onfail: v
        });
      }), Q("click", ee, () => b(null)), k(D, de);
    }, W = (D) => {
      var de = Vb(), ee = Ve(de);
      {
        var ne = (Z) => {
          var ce = Kb();
          gt(ce, 21, () => n(r).people, (Be) => Be.id, (Be, ot) => {
            var rt = Ub(), We = f(rt);
            {
              var st = ($e) => {
                var Xe = qb();
                H(() => fe(Xe, "src", `/f/${n(ot).face ?? ""}`)), k($e, Xe);
              }, lt = ($e) => {
                var Xe = Hb();
                k($e, Xe);
              };
              $(We, ($e) => {
                n(ot).face ? $e(st) : $e(lt, -1);
              });
            }
            var at = p(We, 2), ft = f(at), bt = p(at, 2), Le = f(bt), Je = p(bt, 2);
            {
              var nt = ($e) => {
                var Xe = Yb(), Ne = f(Xe);
                H((ht) => q(Ne, `${ht ?? ""} to check`), [() => vt(n(ot).unsure)]), k($e, Xe);
              };
              $(Je, ($e) => {
                n(ot).unsure && $e(nt);
              });
            }
            H(
              ($e) => {
                q(ft, n(ot).name), q(Le, `${$e ?? ""} ${n(ot).photos === 1 ? "photo" : "photos"}`);
              },
              [() => vt(n(ot).photos)]
            ), Q("click", rt, () => b(n(ot).id)), k(Be, rt);
          }), k(Z, ce);
        };
        $(ee, (Z) => {
          n(r).people.length && Z(ne);
        });
      }
      var G = p(ee, 2), xe = f(G), he = f(xe), ge = p(xe, 2), ie = f(ge);
      {
        var te = (Z) => {
          var ce = Jt("Finding more photos of the people you named…");
          k(Z, ce);
        }, Se = (Z) => {
          var ce = Jt();
          H((Be) => q(ce, `${Be ?? ""} ${n(u).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => vt(n(u).likely.length)]), k(Z, ce);
        }, Ee = (Z) => {
          var ce = Jt("Everybody you seem to know has a name.");
          k(Z, ce);
        };
        $(ie, (Z) => {
          n(r).matching ? Z(te) : n(u).likely.length ? Z(Se, 1) : Z(Ee, -1);
        });
      }
      var we = p(ge, 2);
      gt(we, 17, () => n(h).slice(0, n(i)), (Z) => Z.grp, (Z, ce) => {
        kb(Z, {
          get group() {
            return n(ce);
          },
          get busy() {
            return n(s);
          },
          onanswer: m,
          onfail: v
        });
      });
      var ke = p(we, 2), Ce = f(ke);
      {
        var Fe = (Z) => {
          var ce = Wb();
          Q("click", ce, () => x(i, n(i) + ac)), k(Z, ce);
        };
        $(Ce, (Z) => {
          n(h).length > n(i) && Z(Fe);
        });
      }
      var ve = p(Ce, 2);
      {
        var Te = (Z) => {
          var ce = Gb(), Be = f(ce);
          H((ot) => q(Be, `Include ${ot ?? ""} who look like strangers`), [() => vt(n(u).others.length)]), Q("click", ce, () => x(c, !0)), k(Z, ce);
        };
        $(ve, (Z) => {
          n(u).others.length && !n(c) && Z(Te);
        });
      }
      H(() => q(he, n(r).people.length ? "Who else is here" : "Who is here")), k(D, de);
    };
    $(L, (D) => {
      n(r) === null ? D(E) : n(r).ready ? n(d) ? D(I, 2) : D(W, -1) : D(N, 1);
    });
  }
  k(t, S), St();
}
zt(["click"]);
Rh();
Ol();
const Jb = { "/add": Tv, "/people": Zb };
ef(Jb[location.pathname] ?? fb, { target: document.getElementById("app") });
