var po = Array.isArray, Cu = Array.prototype.indexOf, Js = Array.prototype.includes, mo = Array.from, Ou = Object.defineProperty, Ta = Object.getOwnPropertyDescriptor, Lu = Object.getOwnPropertyDescriptors, oc = Object.prototype, Nu = Array.prototype, _l = Object.getPrototypeOf, Kl = Object.isExtensible;
function Iu(t) {
  return typeof t == "function";
}
const zt = () => {
};
function Du(t) {
  for (var e = 0; e < t.length; e++)
    t[e]();
}
function lc() {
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
const vn = 2, Ca = 4, bo = 8, ic = 1 << 24, Un = 16, Kn = 32, zr = 64, Zo = 128, Wn = 512, sn = 1024, on = 2048, tr = 4096, En = 8192, Nn = 16384, fa = 32768, Jo = 1 << 25, Cr = 65536, Qs = 1 << 17, Fu = 1 << 18, ja = 1 << 19, ju = 1 << 20, ur = 1 << 25, ua = 65536, $s = 1 << 21, Aa = 1 << 22, Yr = 1 << 23, oa = Symbol("$state"), Bu = Symbol("legacy props"), qu = Symbol(""), cc = Symbol("attributes"), Qo = Symbol("class"), $o = Symbol("style"), el = Symbol("text"), Ys = Symbol("form reset"), _s = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Hu = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function uc(t) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Yu() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Uu(t, e, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Wu(t) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Ku() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Gu(t) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Vu() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Xu(t) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Zu() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Ju() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Qu() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function $u() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const ed = 1, td = 2, dc = 4, nd = 8, rd = 16, ad = 1, sd = 4, od = 8, ld = 16, id = 1, cd = 2, ud = 4, fc = 1, dd = 2, an = Symbol("uninitialized"), fd = "http://www.w3.org/1999/xhtml";
function hd() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function vd() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function gd() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function hc(t) {
  return t === this.v;
}
function pd(t, e) {
  return t != t ? e == e : t !== e || t !== null && typeof t == "object" || typeof t == "function";
}
function vc(t) {
  return !pd(t, this.v);
}
const md = [];
function Gl(t, e = !1, r = !1) {
  return Us(t, /* @__PURE__ */ new Map(), "", md, null, r);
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
    if (_l(t) === oc) {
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
function St(t, e = !1, r) {
  bn = {
    p: bn,
    i: !1,
    c: null,
    e: null,
    s: t,
    x: null,
    r: (
      /** @type {Effect} */
      kt
    ),
    l: null
  };
}
function Mt(t) {
  var e = (
    /** @type {ComponentContext} */
    bn
  ), r = e.e;
  if (r !== null) {
    e.e = null;
    for (var a of r)
      Lc(a);
  }
  return t !== void 0 && (e.x = t), e.i = !0, bn = e.p, t ?? /** @type {T} */
  {};
}
function gc() {
  return !0;
}
let ra = [];
function pc() {
  var t = ra;
  ra = [], Du(t);
}
function Qn(t) {
  if (ra.length === 0 && !ds) {
    var e = ra;
    queueMicrotask(() => {
      e === ra && pc();
    });
  }
  ra.push(t);
}
function bd() {
  for (; ra.length > 0; )
    pc();
}
function mc(t) {
  var e = kt;
  if (e === null)
    return Rt.f |= Yr, t;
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
const _d = -7169;
function Zt(t, e) {
  t.f = t.f & _d | e;
}
function yl(t) {
  (t.f & Wn) !== 0 || t.deps === null ? Zt(t, sn) : Zt(t, tr);
}
function bc(t) {
  if (t !== null)
    for (const e of t)
      (e.f & vn) === 0 || (e.f & ua) === 0 || (e.f ^= ua, bc(
        /** @type {Derived} */
        e.deps
      ));
}
function _c(t, e, r) {
  (t.f & on) !== 0 ? e.add(t) : (t.f & tr) !== 0 && r.add(t), bc(t.deps), Zt(t, sn);
}
let Is = !1;
function wd(t) {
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
function yd() {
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
function xd(t, e, r, a = !0) {
  a && r();
  for (var s of e)
    t.addEventListener(s, r);
  xs(() => {
    for (var o of e)
      t.removeEventListener(o, r);
  });
}
function hr(t) {
  var e = Rt, r = kt;
  Gn(null), fr(null);
  try {
    return t();
  } finally {
    Gn(e), fr(r);
  }
}
function kd(t, e, r, a = r) {
  t.addEventListener(e, () => hr(r));
  const s = (
    /** @type {any} */
    t[Ys]
  );
  s ? t[Ys] = () => {
    s(), a(!0);
  } : t[Ys] = () => a(!0), yd();
}
function wc(t) {
  let e = 0, r = da(0), a;
  return () => {
    El() && (n(r), _o(() => (e === 0 && (a = en(() => t(() => fs(r)))), e += 1, () => {
      Qn(() => {
        e -= 1, e === 0 && (a?.(), a = void 0, fs(r));
      });
    })));
  };
}
var Sd = Cr | ja;
function Md(t, e, r, a) {
  new Ed(t, e, r, a);
}
class Ed {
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
  #b = wc(() => (this.#d = da(this.#g), () => {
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
        kt
      );
      l.b = this, l.f |= Zo, a(o);
    }, this.parent = /** @type {Effect} */
    kt.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#a = qa(() => {
      this.#h();
    }, Sd);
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
        gd();
        return;
      }
      r = !0, a && $u(), this.#i !== null && ia(this.#i, () => {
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
        xt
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
          xt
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
    _c(e, this.#f, this.#p);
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
    var r = kt, a = Rt, s = bn;
    fr(this.#a), Gn(this.#a), Oa(this.#a.ctx);
    try {
      return Ur.ensure(), e();
    } catch (o) {
      return mc(o), null;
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
    xt?.is_fork ? (this.#o && xt.skip_effect(this.#o), this.#r && xt.skip_effect(this.#r), this.#i && xt.skip_effect(this.#i), xt.oncommit(() => {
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
              kt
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
function Td(t, e, r, a) {
  const s = vs;
  var o = t.filter((g) => !g.settled), l = e.map(s);
  if (r.length === 0 && o.length === 0) {
    a(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    kt
  ), c = Ad(), d = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((g) => g.promise)) : null;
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
  var h = yc();
  if (r.length === 0) {
    d.then(() => u([])).finally(h);
    return;
  }
  function v() {
    Promise.all(r.map((g) => /* @__PURE__ */ Rd(g))).then(u).catch((g) => qr(g, i)).finally(h);
  }
  d ? d.then(() => {
    c(), v(), eo();
  }) : v();
}
function Ad() {
  var t = (
    /** @type {Effect} */
    kt
  ), e = Rt, r = bn, a = (
    /** @type {Batch} */
    xt
  );
  return function(o = !0) {
    fr(t), Gn(e), Oa(r), o && (t.f & Nn) === 0 && (a?.activate(), a?.apply());
  };
}
function eo(t = !0) {
  fr(null), Gn(null), Oa(null), t && xt?.deactivate();
}
function yc() {
  var t = (
    /** @type {Effect} */
    kt
  ), e = t.b, r = (
    /** @type {Batch} */
    xt
  ), a = !!e?.is_rendered();
  return e?.update_pending_count(1, r), r.increment(a, t), () => {
    e?.update_pending_count(-1, r), r.decrement(a, t);
  };
}
// @__NO_SIDE_EFFECTS__
function vs(t) {
  var e = vn | on;
  return kt !== null && (kt.f |= ja), {
    ctx: bn,
    deps: null,
    effects: null,
    equals: hc,
    f: e,
    fn: t,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      an
    ),
    wv: 0,
    parent: kt,
    ac: null
  };
}
const os = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Rd(t, e, r) {
  let a = (
    /** @type {Effect | null} */
    kt
  );
  a === null && Yu();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = da(
    /** @type {V} */
    an
  ), l = !Rt, i = /* @__PURE__ */ new Set();
  return Ud(() => {
    var c = (
      /** @type {Effect} */
      kt
    ), d = lc();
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
      xt
    );
    if (l) {
      if ((c.f & fa) !== 0)
        var h = yc();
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
function H(t) {
  const e = /* @__PURE__ */ vs(t);
  return jc(e), e;
}
// @__NO_SIDE_EFFECTS__
function ws(t) {
  const e = /* @__PURE__ */ vs(t);
  return e.equals = vc, e;
}
function Pd(t) {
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
  var e, r = kt, a = t.parent;
  if (!Or && a !== null && t.v !== an && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (Nn | En)) !== 0)
    return hd(), t.v;
  fr(a);
  try {
    t.f &= ~ua, Pd(t), e = Yc(t);
  } finally {
    fr(r);
  }
  return e;
}
function xc(t) {
  var e = kl(t);
  if (!t.equals(e) && (t.wv = qc(), (!xt?.is_fork || t.deps === null) && (xt !== null ? (xt.capture(t, e, !0), tl?.capture(t, e, !0)) : t.v = e, t.deps === null))) {
    Zt(t, sn);
    return;
  }
  Or || ($n !== null ? (El() || xt?.is_fork) && $n.set(t, e) : yl(t));
}
function zd(t) {
  if (t.effects !== null)
    for (const e of t.effects)
      (e.teardown || e.ac) && (e.teardown?.(), e.ac !== null && hr(() => {
        e.ac.abort(_s), e.ac = null;
      }), e.fn !== null && (e.teardown = zt), gs(e, 0), Tl(e));
}
function kc(t) {
  if (t.effects !== null)
    for (const e of t.effects)
      e.teardown && e.fn !== null && Na(e);
}
let Po = null, _a = null, xt = null, tl = null, $n = null, nl = null, ds = !1, zo = !1, Sa = null, Ws = null;
var Xl = 0;
let Cd = 1;
class Ur {
  id = Cd++;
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
    this.#e = !0, Xl++ > 1e3 && (this.#v(), Ld());
    for (const c of this.#c)
      this.#u.delete(c), Zt(c, on), this.schedule(c);
    for (const c of this.#u)
      Zt(c, tr), this.schedule(c);
    const e = this.#s;
    this.#s = [], this.apply();
    var r = Sa = [], a = [], s = Ws = [];
    for (const c of e)
      try {
        this.#y(c, r, a);
      } catch (d) {
        throw Ec(c), this.#b() || this.discard(), d;
      }
    if (xt = null, s.length > 0) {
      var o = Ur.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (Sa = null, Ws = null, this.#b()) {
      this.#h(a), this.#h(r);
      for (const [c, d] of this.#f)
        Mc(c, d);
      s.length > 0 && /** @type {unknown} */
      xt.#m();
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
      xt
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
      var o = s.f, l = (o & (Kn | zr)) !== 0, i = l && (o & sn) !== 0, c = i || (o & En) !== 0 || this.#f.has(s);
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
    this.oncommit(() => e.discard()), e.#v(), xt = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #h(e) {
    for (var r = 0; r < e.length; r += 1)
      _c(e[r], this.#c, this.#u);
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
    xt = this;
  }
  deactivate() {
    xt = null, $n = null;
  }
  flush() {
    try {
      zo = !0, xt = this, this.#m();
    } finally {
      Xl = 0, nl = null, Sa = null, Ws = null, zo = !1, xt = null, $n = null, la.clear();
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
            Sc(c, o, l, i);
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
    return (this.#i ??= lc()).promise;
  }
  static ensure() {
    if (xt === null) {
      const e = xt = new Ur();
      !zo && !ds && Qn(() => {
        e.#e || e.flush();
      });
    }
    return xt;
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
    if (nl = e, e.b?.is_pending && (e.f & (Ca | bo | ic)) !== 0 && (e.f & fa) === 0) {
      e.b.defer_effect(e);
      return;
    }
    for (var r = e; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (Sa !== null && r === kt && (Rt === null || (Rt.f & vn) === 0))
        return;
      if ((a & (zr | Kn)) !== 0) {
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
function Od(t) {
  var e = ds;
  ds = !0;
  try {
    for (var r; ; ) {
      if (bd(), xt === null)
        return (
          /** @type {T} */
          r
        );
      xt.flush();
    }
  } finally {
    ds = e;
  }
}
function Ld() {
  try {
    Vu();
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
      if ((a.f & (Nn | En)) === 0 && ks(a) && (xr = /* @__PURE__ */ new Set(), Na(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && Ic(a), xr?.size > 0)) {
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
function Sc(t, e, r, a) {
  if (!r.has(t) && (r.add(t), t.reactions !== null))
    for (const s of t.reactions) {
      const o = s.f;
      (o & vn) !== 0 ? Sc(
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
  xt.schedule(t);
}
function Mc(t, e) {
  if (!((t.f & Kn) !== 0 && (t.f & sn) !== 0)) {
    (t.f & on) !== 0 ? e.d.push(t) : (t.f & tr) !== 0 && e.m.push(t), Zt(t, sn);
    for (var r = t.first; r !== null; )
      Mc(r, e), r = r.next;
  }
}
function Ec(t) {
  Zt(t, sn);
  for (var e = t.first; e !== null; )
    Ec(e), e = e.next;
}
let to = /* @__PURE__ */ new Set();
const la = /* @__PURE__ */ new Map();
let Tc = !1;
function da(t, e) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: t,
    reactions: null,
    equals: hc,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function ne(t, e) {
  const r = da(t);
  return jc(r), r;
}
// @__NO_SIDE_EFFECTS__
function Nd(t, e = !1, r = !0) {
  const a = da(t);
  return e || (a.equals = vc), a;
}
function x(t, e, r = !1) {
  Rt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!er || (Rt.f & Qs) !== 0) && gc() && (Rt.f & (vn | Un | Aa | Qs)) !== 0 && (dr === null || !dr.has(t)) && Qu();
  let a = r ? Tt(e) : e;
  return La(t, a, Ws);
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
    t.wv = qc(), Rc(t, on, r), kt !== null && (kt.f & sn) !== 0 && (kt.f & (Kn | zr)) === 0 && (Bn === null ? Gd([t]) : Bn.push(t)), !a.is_fork && to.size > 0 && !Tc && Id();
  }
  return e;
}
function Id() {
  Tc = !1;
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
function Ac(t, e = 1) {
  var r = n(t), a = e === 1 ? r++ : r--;
  return x(t, r), a;
}
function fs(t) {
  x(t, t.v + 1);
}
function Rc(t, e, r) {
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
        $n?.delete(d), (i & ua) === 0 && (i & Wn && (kt === null || (kt.f & $s) === 0) && (l.f |= ua), Rc(d, tr, r));
      } else if (c) {
        var u = (
          /** @type {Effect} */
          l
        );
        (i & Un) !== 0 && xr !== null && xr.add(u), r !== null ? r.push(u) : Ml(u);
      }
    }
}
function Tt(t) {
  if (typeof t != "object" || t === null || oa in t)
    return t;
  const e = _l(t);
  if (e !== oc && e !== Nu)
    return t;
  var r = /* @__PURE__ */ new Map(), a = po(t), s = /* @__PURE__ */ ne(0), o = ca, l = (i) => {
    if (ca === o)
      return i();
    var c = Rt, d = ca;
    Gn(null), $l(o);
    var u = i();
    return Gn(c), $l(d), u;
  };
  return a && r.set("length", /* @__PURE__ */ ne(
    /** @type {any[]} */
    t.length
  )), new Proxy(
    /** @type {any} */
    t,
    {
      defineProperty(i, c, d) {
        (!("value" in d) || d.configurable === !1 || d.enumerable === !1 || d.writable === !1) && Zu();
        var u = r.get(c);
        return u === void 0 ? l(() => {
          var h = /* @__PURE__ */ ne(d.value);
          return r.set(c, h), h;
        }) : x(u, d.value, !0), !0;
      },
      deleteProperty(i, c) {
        var d = r.get(c);
        if (d === void 0) {
          if (c in i) {
            const u = l(() => /* @__PURE__ */ ne(an));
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
          var g = Tt(h ? i[c] : an), y = /* @__PURE__ */ ne(g);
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
        if (d !== void 0 || kt !== null && (!u || Ta(i, c)?.writable)) {
          d === void 0 && (d = l(() => {
            var v = u ? Tt(i[c]) : an, g = /* @__PURE__ */ ne(v);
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
            y !== void 0 ? x(y, an) : g in i && (y = l(() => /* @__PURE__ */ ne(an)), r.set(g + "", y));
          }
        if (h === void 0)
          (!v || Ta(i, c)?.writable) && (h = l(() => /* @__PURE__ */ ne(void 0)), x(h, Tt(d)), r.set(c, h));
        else {
          v = h.v !== an;
          var m = l(() => Tt(d));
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
        Ju();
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
function Dd(t, e) {
  return Object.is(Jl(t), Jl(e));
}
var Qt, Pc, zc, Cc;
function Fd() {
  if (Qt === void 0) {
    Qt = window, Pc = /Firefox/.test(navigator.userAgent);
    var t = Element.prototype, e = Node.prototype, r = Text.prototype;
    zc = Ta(e, "firstChild").get, Cc = Ta(e, "nextSibling").get, Kl(t) && (t[Qo] = void 0, t[cc] = null, t[$o] = void 0, t.__e = void 0), Kl(r) && (r[el] = void 0);
  }
}
function Ar(t = "") {
  return document.createTextNode(t);
}
// @__NO_SIDE_EFFECTS__
function kr(t) {
  return (
    /** @type {TemplateNode | null} */
    zc.call(t)
  );
}
// @__NO_SIDE_EFFECTS__
function ys(t) {
  return (
    /** @type {TemplateNode | null} */
    Cc.call(t)
  );
}
function f(t, e) {
  return /* @__PURE__ */ kr(t);
}
function Xe(t, e = !1) {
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
function jd(t) {
  t.textContent = "";
}
function Oc() {
  return !1;
}
function Bd(t, e, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(t, { is: r }) : document.createElement(t)
  );
}
function qd(t) {
  kt === null && (Rt === null && Gu(), Ku()), Or && Wu();
}
function Hd(t, e) {
  var r = e.last;
  r === null ? e.last = e.first = t : (r.next = t, t.prev = r, e.last = t);
}
function Lr(t, e) {
  var r = kt;
  r !== null && (r.f & En) !== 0 && (t |= En);
  var a = {
    ctx: bn,
    deps: null,
    nodes: null,
    f: t | on | Wn,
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
  xt?.register_created_effect(a);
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
  if (s !== null && (s.parent = r, r !== null && Hd(s, r), Rt !== null && (Rt.f & vn) !== 0 && (t & zr) === 0)) {
    var o = (
      /** @type {Derived} */
      Rt
    );
    (o.effects ??= []).push(s);
  }
  return a;
}
function El() {
  return Rt !== null && !er;
}
function xs(t) {
  const e = Lr(bo, null);
  return Zt(e, sn), e.teardown = t, e;
}
function Pt(t) {
  qd();
  var e = (
    /** @type {Effect} */
    kt.f
  ), r = !Rt && (e & Kn) !== 0 && bn !== null && !bn.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      bn
    );
    (a.e ??= []).push(t);
  } else
    return Lc(t);
}
function Lc(t) {
  return Lr(Ca | ju, t);
}
function Yd(t) {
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
function Ud(t) {
  return Lr(Aa | ja, t);
}
function _o(t, e = 0) {
  return Lr(bo | e, t);
}
function q(t, e = [], r = [], a = []) {
  Td(a, e, r, (s) => {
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
  return Lr(Kn | ja, t);
}
function Nc(t) {
  var e = t.teardown;
  if (e !== null) {
    const r = Or, a = Rt;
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
function Wd(t) {
  for (var e = t.first; e !== null; ) {
    var r = e.next;
    (e.f & Kn) === 0 && Pn(e), e = r;
  }
}
function Pn(t, e = !0) {
  var r = !1;
  (e || (t.f & Fu) !== 0) && t.nodes !== null && t.nodes.end !== null && (Kd(
    t.nodes.start,
    /** @type {TemplateNode} */
    t.nodes.end
  ), r = !0), t.f |= Jo, Tl(t, e && !r), gs(t, 0);
  var a = t.nodes && t.nodes.t;
  if (a !== null)
    for (const o of a)
      o.stop();
  Nc(t), t.f ^= Jo, t.f |= Nn;
  var s = t.parent;
  s !== null && s.first !== null && Ic(t), t.next = t.prev = t.teardown = t.ctx = t.deps = t.fn = t.nodes = t.ac = t.b = null;
}
function Kd(t, e) {
  for (; t !== null; ) {
    var r = t === e ? null : /* @__PURE__ */ ys(t);
    t.remove(), t = r;
  }
}
function Ic(t) {
  var e = t.parent, r = t.prev, a = t.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), e !== null && (e.first === t && (e.first = a), e.last === t && (e.last = r));
}
function ia(t, e, r = !0) {
  var a = [];
  Dc(t, a, !0);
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
function Dc(t, e, r) {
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
        (s.f & Kn) !== 0 && (t.f & Un) !== 0;
        Dc(s, e, l ? r : !1);
      }
      s = o;
    }
  }
}
function no(t) {
  Fc(t, !0);
}
function Fc(t, e) {
  if ((t.f & En) !== 0) {
    t.f ^= En, (t.f & sn) === 0 && (Zt(t, on), Ur.ensure().schedule(t));
    for (var r = t.first; r !== null; ) {
      var a = r.next, s = (r.f & Cr) !== 0 || (r.f & Kn) !== 0;
      Fc(r, s ? e : !1), r = a;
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
let Ks = !1, Or = !1;
function Ql(t) {
  Or = t;
}
let Rt = null, er = !1;
function Gn(t) {
  Rt = t;
}
let kt = null;
function fr(t) {
  kt = t;
}
let dr = null;
function jc(t) {
  Rt !== null && (dr ??= /* @__PURE__ */ new Set()).add(t);
}
let Rn = null, On = 0, Bn = null;
function Gd(t) {
  Bn = t;
}
let Bc = 1, aa = 0, ca = aa;
function $l(t) {
  ca = t;
}
function qc() {
  return ++Bc;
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
      ) && xc(
        /** @type {Derived} */
        o
      ), o.wv > t.wv)
        return !0;
    }
    (e & Wn) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    $n === null && Zt(t, sn);
  }
  return !1;
}
function Hc(t, e, r = !0) {
  var a = t.reactions;
  if (a !== null && !(dr !== null && dr.has(t)))
    for (var s = 0; s < a.length; s++) {
      var o = a[s];
      (o.f & vn) !== 0 ? Hc(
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
function Yc(t) {
  var e = Rn, r = On, a = Bn, s = Rt, o = dr, l = bn, i = er, c = ca, d = t.f;
  Rn = /** @type {null | Value[]} */
  null, On = 0, Bn = null, Rt = (d & (Kn | zr)) === 0 ? t : null, dr = null, Oa(t.ctx), er = !1, ca = ++aa, t.ac !== null && (hr(() => {
    t.ac.abort(_s);
  }), t.ac = null);
  try {
    t.f |= $s;
    var u = (
      /** @type {Function} */
      t.fn
    ), h = u();
    t.f |= fa;
    var v = t.deps, g = xt?.is_fork;
    if (Rn !== null) {
      var y;
      if (g || gs(t, On), v !== null && On > 0)
        for (v.length = On + Rn.length, y = 0; y < Rn.length; y++)
          v[On + y] = Rn[y];
      else
        t.deps = v = Rn;
      if (El() && (t.f & Wn) !== 0)
        for (y = On; y < v.length; y++)
          (v[y].reactions ??= []).push(t);
    } else !g && v !== null && On < v.length && (gs(t, On), v.length = On);
    if (gc() && Bn !== null && !er && v !== null && (t.f & (vn | tr | on)) === 0)
      for (y = 0; y < /** @type {Source[]} */
      Bn.length; y++)
        Hc(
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
    return mc(m);
  } finally {
    t.f ^= $s, Rn = e, On = r, Bn = a, Rt = s, dr = o, Oa(l), er = i, ca = c;
  }
}
function Vd(t, e) {
  let r = e.reactions;
  if (r !== null) {
    var a = Cu.call(r, t);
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
    (o.f & Wn) !== 0 && (o.f ^= Wn, o.f &= ~ua), o.v !== an && yl(o), o.ac !== null && hr(() => {
      o.ac.abort(_s), o.ac = null, Zt(o, on);
    }), zd(o), gs(o, 0);
  }
}
function gs(t, e) {
  var r = t.deps;
  if (r !== null)
    for (var a = e; a < r.length; a++)
      Vd(t, r[a]);
}
function Na(t) {
  var e = t.f;
  if ((e & Nn) === 0) {
    Zt(t, sn);
    var r = kt, a = Ks;
    kt = t, Ks = (e & (Kn | zr)) === 0;
    try {
      (e & (Un | ic)) !== 0 ? Wd(t) : Tl(t), Nc(t);
      var s = Yc(t);
      t.teardown = typeof s == "function" ? s : null, t.wv = Bc;
      var o;
    } finally {
      Ks = a, kt = r;
    }
  }
}
async function Wr() {
  await Promise.resolve(), Od();
}
function n(t) {
  var e = t.f, r = (e & vn) !== 0;
  if (Rt !== null && !er) {
    var a = kt !== null && (kt.f & Nn) !== 0;
    if (!a && (dr === null || !dr.has(t))) {
      var s = Rt.deps;
      if ((Rt.f & $s) !== 0)
        t.rv < aa && (t.rv = aa, Rn === null && s !== null && s[On] === t ? On++ : Rn === null ? Rn = [t] : Rn.push(t));
      else {
        Rt.deps ??= [], Js.call(Rt.deps, t) || Rt.deps.push(t);
        var o = t.reactions;
        o === null ? t.reactions = [Rt] : Js.call(o, Rt) || o.push(Rt);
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
      return ((l.f & sn) === 0 && l.reactions !== null || Wc(l)) && (i = kl(l)), la.set(l, i), i;
    }
    var c = (l.f & Wn) === 0 && !er && Rt !== null && (Ks || (Rt.f & Wn) !== 0), d = (l.f & fa) === 0;
    ks(l) && (c && (l.f |= Wn), xc(l)), c && !d && (kc(l), Uc(l));
  }
  if ($n?.has(t))
    return $n.get(t);
  if ((t.f & Yr) !== 0)
    throw t.v;
  return t.v;
}
function Uc(t) {
  if (t.f |= Wn, t.deps !== null)
    for (const e of t.deps)
      (e.reactions ??= []).push(t), (e.f & vn) !== 0 && (e.f & Wn) === 0 && (kc(
        /** @type {Derived} */
        e
      ), Uc(
        /** @type {Derived} */
        e
      ));
}
function Wc(t) {
  if (t.v === an) return !0;
  if (t.deps === null) return !1;
  for (const e of t.deps)
    if (la.has(e) || (e.f & vn) !== 0 && Wc(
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
const Xd = ["touchstart", "touchmove"];
function Zd(t) {
  return Xd.includes(t);
}
const ls = Symbol("events"), Kc = /* @__PURE__ */ new Set(), rl = /* @__PURE__ */ new Set();
function Gc(t, e, r, a = {}) {
  function s(o) {
    if (a.capture || al.call(e, o), !o.cancelBubble)
      return hr(() => r?.call(this, o));
  }
  return t.startsWith("pointer") || t.startsWith("touch") || t === "wheel" ? Qn(() => {
    e.addEventListener(t, s, a);
  }) : e.addEventListener(t, s, a), s;
}
function Jd(t, e, r, a = {}) {
  var s = Gc(e, t, r, a);
  return () => {
    t.removeEventListener(e, s, a);
  };
}
function At(t, e, r, a, s) {
  var o = { capture: a, passive: s }, l = Gc(t, e, r, o);
  (e === document.body || // @ts-ignore
  e === window || // @ts-ignore
  e === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  e instanceof HTMLMediaElement) && xs(() => {
    e.removeEventListener(t, l, o);
  });
}
function $(t, e, r) {
  (e[ls] ??= {})[t] = r;
}
function Ct(t) {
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
    Ou(t, "currentTarget", {
      configurable: !0,
      get() {
        return o || r;
      }
    });
    var u = Rt, h = kt;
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
const Qd = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (t) => t
  })
);
function $d(t) {
  return (
    /** @type {string} */
    Qd?.createHTML(t) ?? t
  );
}
function Vc(t) {
  var e = Bd("template");
  return e.innerHTML = $d(t.replaceAll("<!>", "<!---->")), e.content;
}
function Ia(t, e) {
  var r = (
    /** @type {Effect} */
    kt
  );
  r.nodes === null && (r.nodes = { start: t, end: e, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function A(t, e) {
  var r = (e & fc) !== 0, a = (e & dd) !== 0, s, o = !t.startsWith("<!>");
  return () => {
    s === void 0 && (s = Vc(o ? t : "<!>" + t), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ kr(s)));
    var l = (
      /** @type {TemplateNode} */
      a || Pc ? document.importNode(s, !0) : s.cloneNode(!0)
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
function ef(t, e, r = "svg") {
  var a = !t.startsWith("<!>"), s = (e & fc) !== 0, o = `<${r}>${a ? t : "<!>" + t}</${r}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        Vc(o)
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
  return /* @__PURE__ */ ef(t, e, "svg");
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
function B(t, e) {
  var r = e == null ? "" : typeof e == "object" ? `${e}` : e;
  r !== /** @type {any} */
  (t[el] ??= t.nodeValue) && (t[el] = r, t.nodeValue = `${r}`);
}
function tf(t, e) {
  return nf(t, e);
}
const Ds = /* @__PURE__ */ new Map();
function nf(t, { target: e, anchor: r, props: a = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  Fd();
  var c = void 0, d = Yd(() => {
    var u = r ?? e.appendChild(Ar());
    Md(
      /** @type {TemplateNode} */
      u,
      {
        pending: () => {
        }
      },
      (g) => {
        St({});
        var y = (
          /** @type {ComponentContext} */
          bn
        );
        o && (y.c = o), s && (a.$$events = s), sl = l, c = t(g, a) || {}, sl = !0, Mt();
      },
      i
    );
    var h = /* @__PURE__ */ new Set(), v = (g) => {
      for (var y = 0; y < g.length; y++) {
        var m = g[y];
        if (!h.has(m)) {
          h.add(m);
          var b = Zd(m);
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
  return rf.set(c, d), c;
}
let rf = /* @__PURE__ */ new WeakMap();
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
      xt
    ), s = Oc();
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
function ee(t, e, r = !1) {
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
const af = Symbol("NaN");
function ro(t, e, r) {
  var a = new wo(t);
  qa(() => {
    var s = e();
    s !== s && (s = /** @type {any} */
    af), a.ensure(s, r);
  });
}
function Jn(t, e) {
  return e;
}
function sf(t, e, r) {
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
      jd(u), u.append(d), t.items.clear();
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
  var l = t, i = /* @__PURE__ */ new Map(), c = (e & dc) !== 0;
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
    (M.effect.f & Nn) === 0 && (M.pending.delete(R), M.fallback = u, of(M, v, l, e, a), u !== null && (v.length === 0 ? (u.f & ur) === 0 ? no(u) : (u.f ^= ur, is(u, null, l)) : ia(u, () => {
      u = null;
    })));
  }
  function b(R) {
    M.pending.delete(R);
  }
  var S = qa(() => {
    v = /** @type {V[]} */
    n(h);
    for (var R = v.length, z = /* @__PURE__ */ new Set(), D = (
      /** @type {Batch} */
      xt
    ), N = Oc(), Y = 0; Y < R; Y += 1) {
      var C = v[Y], L = a(C, Y), E = y ? null : i.get(L);
      E ? (E.v && La(E.v, C), E.i && La(E.i, Y), N && D.unskip_effect(E.e)) : (E = lf(
        i,
        y ? l : ti ??= Ar(),
        C,
        L,
        Y,
        s,
        e,
        r
      ), y || (E.e.f |= ur), i.set(L, E)), z.add(L);
    }
    if (R === 0 && o && !u && (y ? u = Hn(() => o(l)) : (u = Hn(() => o(ti ??= Ar())), u.f |= ur)), R > z.size && Uu(), !y)
      if (g.set(D, z), N) {
        for (const [O, I] of i)
          z.has(O) || D.skip_effect(I.e);
        D.oncommit(m), D.ondiscard(b);
      } else
        m(D);
    n(h);
  }), M = { effect: S, items: i, pending: g, outrogroups: null, fallback: u };
  y = !1;
}
function ns(t) {
  for (; t !== null && (t.f & Kn) === 0; )
    t = t.next;
  return t;
}
function of(t, e, r, a, s) {
  var o = (a & nd) !== 0, l = e.length, i = t.items, c = ns(t.effect.first), d, u = null, h, v = [], g = [], y, m, b, S;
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
          var D = v[0], N = v[v.length - 1];
          for (z = 0; z < v.length; z += 1)
            is(v[z], R, r);
          for (z = 0; z < g.length; z += 1)
            d.delete(g[z]);
          Dr(t, D.prev, N.next), Dr(t, u, D), Dr(t, N, R), c = R, u = N, S -= 1, v = [], g = [];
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
    var Y = [];
    if (d !== void 0)
      for (b of d)
        (b.f & En) === 0 && Y.push(b);
    for (; c !== null; )
      (c.f & En) === 0 && c !== t.fallback && Y.push(c), c = ns(c.next);
    var C = Y.length;
    if (C > 0) {
      var L = (a & dc) !== 0 && l === 0 ? r : null;
      if (o) {
        for (S = 0; S < C; S += 1)
          Y[S].nodes?.a?.measure();
        for (S = 0; S < C; S += 1)
          Y[S].nodes?.a?.fix();
      }
      sf(t, Y, L);
    }
  }
  o && Qn(() => {
    if (h !== void 0)
      for (b of h)
        b.nodes?.a?.apply();
  });
}
function lf(t, e, r, a, s, o, l, i) {
  var c = (l & ed) !== 0 ? (l & rd) === 0 ? /* @__PURE__ */ Nd(r, !1, !1) : da(r) : null, d = (l & td) !== 0 ? da(s) : null;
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
function cf(t, e, r) {
  var a = new wo(t);
  qa(() => {
    var s = e() ?? null;
    a.ensure(s, s && ((o) => r(o, s)));
  }, Cr);
}
const uf = () => performance.now(), Sr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (t) => requestAnimationFrame(t)
  ),
  now: () => uf(),
  tasks: /* @__PURE__ */ new Set()
};
function Xc() {
  const t = Sr.now();
  Sr.tasks.forEach((e) => {
    e.c(t) || (Sr.tasks.delete(e), e.f());
  }), Sr.tasks.size !== 0 && Sr.tick(Xc);
}
function df(t) {
  let e;
  return Sr.tasks.size === 0 && Sr.tick(Xc), {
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
function ff(t) {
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
    const l = ff(s.trim());
    e[l] = o.trim();
  }
  return e;
}
const hf = (t) => t;
function vf(t, e, r) {
  var a = (
    /** @type {Effect} */
    kt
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
  var s = (t & id) !== 0, o = (t & cd) !== 0, l = s && o, i = (t & ud) !== 0, c = l ? "both" : s ? "in" : "out", d, u = e.inert, h = e.style.overflow, v, g;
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
    kt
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
  if (Iu(e)) {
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
      abort: zt,
      deactivate: zt,
      reset: zt,
      t: () => a
    };
  const { delay: d = 0, css: u, tick: h, easing: v = hf } = e;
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
      var D = !1;
      if (u)
        for (var N = Math.ceil(R / 16.666666666666668), Y = 0; Y <= N; Y += 1) {
          var C = S + M * v(Y / N), L = ni(u(C, 1 - C));
          z.push(L), D ||= L.overflow === "hidden";
        }
      D && (t.style.overflow = "hidden"), m = () => {
        var E = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          b.currentTime
        );
        return S + M * v(E / R);
      }, h && df(() => {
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
      b && (b.cancel(), b.effect = null, b.onfinish = zt);
    },
    deactivate: () => {
      o = zt;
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
function Zc(t) {
  var e, r, a = "";
  if (typeof t == "string" || typeof t == "number") a += t;
  else if (typeof t == "object") if (Array.isArray(t)) {
    var s = t.length;
    for (e = 0; e < s; e++) t[e] && (r = Zc(t[e])) && (a && (a += " "), a += r);
  } else for (r in t) t[r] && (a && (a += " "), a += r);
  return a;
}
function gf() {
  for (var t, e, r = 0, a = "", s = arguments.length; r < s; r++) (t = arguments[r]) && (e = Zc(t)) && (a && (a += " "), a += e);
  return a;
}
function yo(t) {
  return typeof t == "object" ? gf(t) : t ?? "";
}
const ri = [...` 	
\r\f \v\uFEFF`];
function pf(t, e, r) {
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
function mf(t, e) {
  if (e) {
    var r = "", a, s;
    return Array.isArray(e) ? (a = e[0], s = e[1]) : a = e, a && (r += ai(a)), s && (r += ai(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(t);
}
function qe(t, e, r, a, s, o) {
  var l = (
    /** @type {any} */
    t[Qo]
  );
  if (l !== r || l === void 0) {
    var i = pf(r, a, o);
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
function Dt(t, e, r, a) {
  var s = (
    /** @type {any} */
    t[$o]
  );
  if (s !== e) {
    var o = mf(e, a);
    o == null ? t.removeAttribute("style") : t.style.cssText = o, t[$o] = e;
  } else a && (Array.isArray(a) ? (Co(t, r?.[0], a[0]), Co(t, r?.[1], a[1], "important")) : Co(t, r, a));
  return a;
}
function cs(t, e, r = !1) {
  if (t.multiple) {
    if (e == null)
      return;
    if (!po(e))
      return vd();
    for (var a of t.options)
      a.selected = e.includes(si(a));
    return;
  }
  for (a of t.options) {
    var s = si(a);
    if (Dd(s, e)) {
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
const bf = Symbol("is custom element"), _f = Symbol("is html"), wf = Hu ? "progress" : "PROGRESS";
function Mr(t, e) {
  var r = Rl(t);
  r.value === (r.value = // treat null and undefined the same for the initial value
  e ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  t.value === e && (e !== 0 || t.nodeName !== wf) || (t.value = e ?? "");
}
function yf(t, e) {
  var r = Rl(t);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  e ?? void 0) && (t.checked = e);
}
function de(t, e, r, a) {
  var s = Rl(t);
  s[e] !== (s[e] = r) && (e === "loading" && (t[qu] = r), r == null ? t.removeAttribute(e) : typeof r != "string" && xf(t).includes(e) ? t[e] = r : t.setAttribute(e, r));
}
function Rl(t) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    t[cc] ??= {
      [bf]: t.nodeName.includes("-"),
      [_f]: t.namespaceURI === fd
    }
  );
}
var oi = /* @__PURE__ */ new Map();
function xf(t) {
  var e = t.getAttribute("is") || t.nodeName, r = oi.get(e);
  if (r) return r;
  oi.set(e, r = []);
  for (var a, s = t, o = Element.prototype; o !== s; ) {
    a = Lu(s);
    for (var l in a)
      a[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && r.push(l);
    s = _l(s);
  }
  return r;
}
function ps(t, e, r = e) {
  var a = /* @__PURE__ */ new WeakSet();
  kd(t, "input", async (s) => {
    var o = s ? t.defaultValue : t.value;
    if (o = Oo(t) ? Lo(o) : o, r(o), xt !== null && a.add(xt), await Wr(), o !== (o = e())) {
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
  en(e) == null && t.value && (r(Oo(t) ? Lo(t.value) : t.value), xt !== null && a.add(xt)), _o(() => {
    var s = e();
    if (t === document.activeElement) {
      var o = (
        /** @type {Batch} */
        xt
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
var kf = /* @__PURE__ */ new Pl({
  box: "border-box"
});
function Kr(t, e, r) {
  var a = kf.observe(t, () => r(t[e]));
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
    kt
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
function Sf(t, e, r = e) {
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
function Jc(t, e) {
  xd(window, ["resize"], () => hr(() => e(window[t])));
}
function re(t, e, r, a) {
  var s = !0, o = (r & od) !== 0, l = (r & ld) !== 0, i = (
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
    var v = oa in t || Bu in t;
    h = Ta(t, e)?.set ?? (v && e in t ? (z) => t[e] = z : void 0);
  }
  var g, y = !1;
  o ? [g, y] = wd(() => (
    /** @type {V} */
    t[e]
  )) : g = /** @type {V} */
  t[e], g === void 0 && a !== void 0 && (g = u(), h && (Xu(), h(g)));
  var m;
  if (m = () => {
    var z = (
      /** @type {V} */
      t[e]
    );
    return z === void 0 ? u() : (c = !0, z);
  }, (r & sd) === 0)
    return m;
  if (h) {
    var b = t.$$legacy;
    return (
      /** @type {() => V} */
      (function(z, D) {
        return arguments.length > 0 ? ((!D || b || y) && h(D ? m() : z), z) : m();
      })
    );
  }
  var S = !1, M = ((r & ad) !== 0 ? vs : ws)(() => (S = !1, m()));
  o && n(M);
  var R = (
    /** @type {Effect} */
    kt
  );
  return (
    /** @type {() => V} */
    (function(z, D) {
      if (arguments.length > 0) {
        const N = D ? n(M) : o ? Tt(z) : z;
        return x(M, N), S = !0, i !== void 0 && (i = N), z;
      }
      return Or && S || (R.f & Nn) !== 0 ? M.v : n(M);
    })
  );
}
function gn(t) {
  bn === null && uc(), Pt(() => {
    const e = en(t);
    if (typeof e == "function") return (
      /** @type {() => void} */
      e
    );
  });
}
function Mf(t) {
  bn === null && uc(), gn(() => () => en(t));
}
const Ef = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Ef);
function Tf(t) {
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
  const r = await fetch(t + Tf(e));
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
const Bt = {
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
function Af() {
  let t = 0, e = 0;
  return async function(a) {
    const s = ++t, o = await a();
    return s <= e ? { stale: !0, value: void 0 } : (e = s, { stale: !1, value: o });
  };
}
function Qc(t, e) {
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
const [Rf, Pf] = (
  /** @type {const} */
  ["long", "short"].map(
    (t) => new Intl.DateTimeFormat(void 0, { weekday: t, day: "numeric", month: t, year: "numeric" })
  )
);
function Rr(t, e = "long") {
  return (e === "long" ? Rf : Pf).format(xo(t));
}
const zf = new Intl.DateTimeFormat(void 0, { month: "long" }), zl = new Intl.DateTimeFormat(void 0, { month: "short" }), Cf = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), $c = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function xo(t) {
  const [e, r, a] = t.split("-").map(Number);
  return new Date(e, r - 1, a);
}
function Of(t) {
  return t ? { name: zl.format(xo(t)), year: t.slice(0, 4) } : { name: "No date", year: "" };
}
function Lf(t, e) {
  if (!t) return { month: "No date", year: "", date: "", weekday: "" };
  const r = xo(t);
  return {
    month: zl.format(r),
    year: e ? t.slice(0, 4) : "",
    date: String(r.getDate()),
    weekday: $c.format(r)
  };
}
function Nf(t, e, r) {
  if (!t) return [["No date", ""]];
  const a = xo(t), s = t.slice(0, 4), o = Cf.format(a), l = $c.format(a);
  return e && r >= 164 ? [[(r >= 202 ? zf : zl).format(a), s], [String(a.getDate()), l]] : r < 112 ? [[o, ""]] : [[o, e ? s : l]];
}
const Cl = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], eu = "photos.days";
function If() {
  const t = localStorage.getItem(eu);
  return Cl.some(({ value: e }) => e === t) ? t : "above";
}
function Df(t) {
  return localStorage.setItem(eu, t), t;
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
}, ll = (t) => `/api/import/t/${t.s}.webp`, Ff = (t) => `/api/import/p/${t.s}.webp`, jf = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, so = (t) => jf[t.hint], tu = (t) => t.t && t.sure ? t.t.slice(0, 10) : "", il = (t) => t ? Rr(t) : "No reliable date";
function Bf(t) {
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
}, qf = [
  { dark: "tint", light: "tintLight", base: ea },
  { dark: "sheet", light: "sheetLight", base: Er },
  { dark: "control", light: "controlLight", base: Er },
  { dark: "ink", light: "inkLight", base: Er },
  { dark: "tally", light: "tallyLight", base: Er },
  { dark: "tallyInk", light: "tallyInkLight", base: Er }
], fl = /* @__PURE__ */ new Set();
let Yn = { ...Er };
function Hf() {
  return Yn;
}
function Io(t) {
  Yn = Wf(t), Ol();
  for (const e of fl) e(Yn);
  return Yn;
}
function Yf(t) {
  return fl.add(t), () => fl.delete(t);
}
function us(t, e) {
  const r = typeof t == "number" ? t : Number.parseFloat(t);
  return Number.isFinite(r) ? r : e;
}
function Uf(t, e) {
  return !t || typeof t != "object" ? { ...e } : {
    r: hn(us(t.r, e.r), 0, 255),
    g: hn(us(t.g, e.g), 0, 255),
    b: hn(us(t.b, e.b), 0, 255),
    a: hn(us(t.a, e.a), 0, 1)
  };
}
function Wf(t) {
  const e = t && typeof t == "object" ? t : {}, r = {};
  for (const [a, s] of Object.entries(Er))
    typeof s == "boolean" ? r[a] = e[a] === void 0 ? s : !!e[a] : typeof s == "object" ? r[a] = Uf(e[a], s) : r[a] = us(e[a], s);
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
function Gf(t, e, r) {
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
function Vf(t, e, r, a, s, o) {
  const l = Math.abs(t) - r + s, i = Math.abs(e) - a + s, c = Math.max(l, 0), d = Math.max(i, 0), u = o === 2 ? Math.hypot(c, d) : (c ** o + d ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + u - s;
}
const Xf = 0.75;
function Zf(t, e, r) {
  const a = t / 2, s = e / 2, o = hn(r.shapeRoundness, 2, 7), l = Math.min(r.shapeRadius, Math.min(t, e) / 2), i = Math.max(1, Math.min(r.refThickness, Math.min(t, e) / 2.5)), c = Math.max(1.0001, r.refFactor), d = (v, g) => Vf(v - a, g - s, a, s, l, o), u = 256, h = new Float32Array(u + 1);
  for (let v = 0; v <= u; v++) {
    const g = 1 - v / u, y = Math.asin(hn(g * g, 0, 1)), m = Math.asin(hn(Math.sin(y) / c, 0, 1));
    h[v] = Math.tan(y - m) * i;
  }
  return (v, g) => {
    const y = Math.max(-d(v, g), Xf);
    if (y >= i) return null;
    const m = h[Math.round(y / i * u)];
    if (m === 0) return null;
    const b = 0.75, S = d(v + b, g) - d(v - b, g), M = d(v, g + b) - d(v, g - b), R = Math.hypot(S, M);
    if (R === 0) return null;
    const z = -m / R;
    return { dx: S * z, dy: M * z };
  };
}
function Jf(t, e, r, a) {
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
const Qf = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let wa = null, $f = 0;
function eh() {
  if (wa) return wa;
  const t = document.createElementNS(dl, "svg");
  return t.setAttribute("aria-hidden", "true"), t.setAttribute("width", "0"), t.setAttribute("height", "0"), t.classList.add("glass-defs"), wa = document.createElementNS(dl, "defs"), t.appendChild(wa), document.body.appendChild(t), wa.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${Qf}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, wa;
}
function rn(t) {
  const e = `glass-refract-${++$f}`, r = document.createElementNS(dl, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), eh().appendChild(r);
  let a = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let d = null, u = "";
  const h = matchMedia("(pointer: coarse)").matches;
  function v() {
    t.style.setProperty("--glass-pre", Yn.blurEdge ? "" : u), t.style.setProperty("--glass-post", Yn.blurEdge ? u : "");
  }
  function g() {
    const D = getComputedStyle(t), N = D.borderTopLeftRadius, Y = Number.parseFloat(D.getPropertyValue("--glass-roundness"));
    return {
      ...Yn,
      shapeRadius: N.endsWith("px") ? Number.parseFloat(N) : Yn.shapeRadius,
      shapeRoundness: Y ? 2 ** Y : Yn.shapeRoundness
    };
  }
  function y() {
    a < 2 || s < 2 || t.style.setProperty("--glass-glare", Gf(a, s, g()));
  }
  function m() {
    if (a < 2 || s < 2) return;
    const D = g(), N = Jf(a, s, o, Zf(a, s, D)), Y = D.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${N.url}" result="map"/>` + Fo(N.scale * (1 + Y), Do[0], "r") + Fo(N.scale, Do[1], "g") + Fo(N.scale * (1 - Y), Do[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${e}-${++l}`, u = `url(#${r.id})`, v();
    const C = getComputedStyle(t).backdropFilter.includes("url(");
    C || (u = "", v()), t.classList.toggle("bends", C), d = c.map((L) => Yn[L]).join(" ");
  }
  function b() {
    h || i || (i = requestAnimationFrame(() => {
      i = 0, m();
    }));
  }
  const S = new ResizeObserver(([D]) => {
    const N = D.borderBoxSize?.[0], Y = N ? { w: Math.round(N.inlineSize), h: Math.round(N.blockSize) } : { w: Math.round(D.contentRect.width), h: Math.round(D.contentRect.height) };
    Y.w === a && Y.h === s || (a = Y.w, s = Y.h, y(), b());
  });
  S.observe(t);
  let M = null;
  function R() {
    M?.removeEventListener("change", R), o = devicePixelRatio, M = matchMedia(`(resolution: ${o}dppx)`), M.addEventListener("change", R), b();
  }
  R();
  const z = Yf(() => {
    y(), c.map((D) => Yn[D]).join(" ") !== d ? b() : v();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), z(), S.disconnect(), M.removeEventListener("change", R), r.remove(), t.classList.remove("bends"), t.style.removeProperty("--glass-pre"), t.style.removeProperty("--glass-post"), t.style.removeProperty("--glass-glare");
    }
  };
}
var th = /* @__PURE__ */ A('<h2 class="svelte-6fjrsh"> </h2>'), nh = /* @__PURE__ */ A("<section><!> <!></section>");
function Ll(t, e) {
  let r = re(e, "title", 3, ""), a = re(e, "middle", 3, !1);
  var s = nh();
  let o;
  var l = f(s);
  {
    var i = (d) => {
      var u = th(), h = f(u);
      q(() => B(h, r())), k(d, u);
    };
    ee(l, (d) => {
      r() && d(i);
    });
  }
  var c = p(l, 2);
  Ss(c, () => e.children), nn(s, (d) => rn?.(d)), q(() => o = qe(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: a() })), k(t, s);
}
var rh = /* @__PURE__ */ A('<span class="where svelte-7wjaef"> </span>'), ah = /* @__PURE__ */ zn('<path d="m15 25 6.5 6.5L34 18"></path>'), sh = /* @__PURE__ */ zn('<path d="M24 14v13M24 33.5v.1"></path>'), oh = /* @__PURE__ */ A(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), lh = /* @__PURE__ */ A(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), ih = /* @__PURE__ */ A('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), ch = /* @__PURE__ */ A('<li class="dim svelte-7wjaef"> </li>'), uh = /* @__PURE__ */ A('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), dh = /* @__PURE__ */ A('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), fh = /* @__PURE__ */ A('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function hh(t, e) {
  St(e, !0);
  const r = (i) => {
    var c = rh(), d = f(c);
    q(
      (u) => {
        de(c, "title", e.batch.source), B(d, u);
      },
      [() => ko(e.batch.source)]
    ), k(i, c);
  }, a = /* @__PURE__ */ H(() => e.batch.summary), s = /* @__PURE__ */ H(() => Object.values(n(a).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ H(() => Object.keys(n(a).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ H(() => [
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
      var d = fh(), u = Xe(d);
      let h;
      var v = p(f(u));
      {
        var g = (C) => {
          var L = ah();
          k(C, L);
        }, y = (C) => {
          var L = sh();
          k(C, L);
        };
        ee(v, (C) => {
          n(a).complete ? C(g) : C(y, -1);
        });
      }
      var m = p(u, 2);
      {
        var b = (C) => {
          var L = oh(), E = p(Xe(L), 2), O = p(f(E));
          r(O), k(C, L);
        }, S = (C) => {
          var L = lh(), E = p(Xe(L), 2), O = f(E);
          r(O), k(C, L);
        }, M = (C) => {
          var L = uh(), E = p(Xe(L), 2), O = f(E), I = p(O);
          r(I);
          var W = p(I), V = p(E, 2), xe = f(V);
          gt(xe, 17, () => n(a).problems, (K) => K.name + K.why, (K, _e) => {
            var ce = ih(), he = f(ce), ie = f(he), te = p(he, 2), Se = f(te);
            q(() => {
              B(ie, n(_e).name), B(Se, n(_e).why);
            }), k(K, ce);
          });
          var G = p(xe, 2);
          {
            var X = (K) => {
              var _e = ch(), ce = f(_e);
              q((he) => B(ce, `and ${he ?? ""} more`), [
                () => vt(n(a).problem_count - n(a).problems.length)
              ]), k(K, _e);
            };
            ee(G, (K) => {
              n(a).problem_count > n(a).problems.length && K(X);
            });
          }
          q(
            (K) => {
              B(O, `${K ?? ""} in `), B(W, ` ${n(a).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => cl(n(a).problem_count, "file")]
          ), k(C, L);
        };
        ee(m, (C) => {
          n(a).complete ? C(b) : n(a).checked ? C(M, -1) : C(S, 1);
        });
      }
      var R = p(m, 2);
      gt(R, 21, () => n(l), ([C, L]) => C, (C, L) => {
        var E = /* @__PURE__ */ H(() => sa(n(L), 2));
        let O = () => n(E)[0], I = () => n(E)[1];
        var W = dh(), V = f(W), xe = f(V), G = p(V), X = f(G);
        q(() => {
          B(xe, O()), B(X, I());
        }), k(C, W);
      });
      var z = p(R, 2), D = f(z), N = p(D, 2), Y = f(N);
      q(() => {
        h = qe(u, 0, "mark svelte-7wjaef", null, h, { bad: !n(a).complete }), B(Y, n(a).photos || n(a).videos ? "See them in the library" : "Go to the library");
      }), $("click", D, function(...C) {
        e.onread?.apply(this, C);
      }), $("click", N, () => {
        e.onread(), location.assign("/");
      }), k(i, d);
    },
    $$slots: { default: !0 }
  }), Mt();
}
Ct(["click"]);
const vh = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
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
    const [c, d] = vh[t.key] ?? [];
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
var gh = /* @__PURE__ */ A('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), ph = /* @__PURE__ */ A('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function nu(t, e) {
  St(e, !0);
  let r = re(e, "items", 19, () => []), a = re(e, "onclose", 3, () => {
  }), s = /* @__PURE__ */ ne(null), o = /* @__PURE__ */ ne(0), l = /* @__PURE__ */ ne(0);
  Pt(() => {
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
  var c = ph();
  At("pointerdown", Qt, (u) => n(s) && !n(s).contains(u.target) && a()()), At("scroll", Qt, () => a()()), At("blur", Qt, () => a()()), At("keydown", Qt, (u) => (u.key === "Escape" || u.key === "Tab") && a()());
  let d;
  gt(c, 21, r, (u) => u.label, (u, h) => {
    var v = gh(), g = f(v), y = f(g);
    q(() => B(y, n(h).label)), $("click", v, () => i(n(h))), k(u, v);
  }), wn(c, (u) => x(s, u), () => n(s)), nn(c, (u) => rn?.(u)), q(() => d = Dt(c, "", d, { left: `${n(o) ?? ""}px`, top: `${n(l) ?? ""}px` })), $("keydown", c, function(...u) {
    Nl?.apply(this, u);
  }), $("contextmenu", c, (u) => u.preventDefault()), nr(1, c, () => oo, () => ({ duration: 140 })), nr(2, c, () => oo, () => ({ duration: 90 })), k(t, c), Mt();
}
Ct(["keydown", "contextmenu", "click"]);
var mh = /* @__PURE__ */ A('<button class="menu svelte-boz1c"> </button>'), bh = /* @__PURE__ */ A('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function jo(t, e) {
  St(e, !0);
  let r = re(e, "no", 3, "Keep reviewing"), a = re(e, "lasting", 3, !1), s = /* @__PURE__ */ ne(void 0);
  Pt(() => {
    n(s).showModal(), n(s).querySelector(a() ? "footer button" : "footer button:last-child").focus();
  });
  var o = bh(), l = f(o), i = f(l), c = f(i), d = p(i, 2);
  Ss(d, () => e.children);
  var u = p(d, 2), h = f(u);
  {
    var v = (b) => {
      var S = mh(), M = f(S);
      q(() => B(M, r())), $("click", S, function(...R) {
        e.onno?.apply(this, R);
      }), k(b, S);
    };
    ee(h, (b) => {
      r() && b(v);
    });
  }
  var g = p(h, 2);
  let y;
  var m = f(g);
  nn(o, (b) => rn?.(b)), wn(o, (b) => x(s, b), () => n(s)), q(() => {
    de(o, "aria-label", e.title), B(c, e.title), y = qe(g, 1, "menu svelte-boz1c", null, y, { go: !a(), lasting: a() }), B(m, e.yes);
  }), At("cancel", o, (b) => {
    b.preventDefault(), e.onno();
  }), $("click", o, (b) => b.target === n(s) && e.onno()), $("keydown", o, (b) => b.stopPropagation()), $("click", g, function(...b) {
    e.onyes?.apply(this, b);
  }), k(t, o), Mt();
}
Ct(["click", "keydown"]);
const Jr = 236, _h = 300, Ma = 6, Gs = 8, hl = 12, wh = 42, fi = 58, ru = (t) => t.w && t.h ? Math.min(Math.max(t.w / t.h, 0.5), 2.4) : 1;
function au(t) {
  const e = /* @__PURE__ */ new Map();
  return t.forEach((r, a) => {
    e.has(r.g) || e.set(r.g, { g: r.g, day: tu(r), items: [], twins: [] });
    const s = e.get(r.g);
    s.items.push({ index: a, w: r.w, h: r.h }), r.twin && !s.twins.some((o) => o.s === r.twin.s) && s.twins.push(r.twin);
  }), [...e.values()].map(({ twins: r, ...a }) => ({
    ...a,
    size: a.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...a.items, ...r.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function yh(t, e) {
  const r = [];
  let a = 0, s = [];
  const o = () => {
    s.length && (a = hi(r, s, a, e)), s = [];
  }, l = au(t);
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
function su(t, e) {
  return Ra(t) || Ra(e) ? hl : Ma;
}
function Qr(t, e) {
  let r = e, a = 0;
  return t.forEach((s, o) => {
    r -= Ma * (s.items.length - 1) + (Ra(s) ? Gs * 2 : 0), o && (r -= su(t[o - 1], s));
    for (const l of s.items) a += ru(l);
  }), a ? r / a : 1 / 0;
}
function hi(t, e, r, a, s = 0) {
  const o = Qr(e, a), l = s ? Math.min(o, s) : o <= _h ? o : Jr, i = Math.round(l), c = e.some(Ra), { first: d, last: u } = e[0], h = c && d ? wh : 0, v = u ? Gs : Ma;
  c && t.at(-1)?.panels?.length === 0 && (r += hl - Ma);
  const g = [], y = [];
  let m = 0;
  e.forEach((S, M) => {
    M && (m += su(e[M - 1], S));
    const R = Math.round(m);
    if (Ra(S) && (m += Gs), S.items.forEach((z, D) => {
      D && (m += Ma);
      const N = Math.round(m);
      m += ru(z) * l, g.push({ index: z.index, twin: z.twin, x: N, y: h, w: Math.round(m) - N, h: i });
    }), Ra(S)) {
      m += Gs;
      const { g: z, size: D } = S.unit, N = s ? a : Math.round(m) - R;
      y.push({ g: z, size: D, x: R, w: N, h: h + i + v, label: d, last: u });
    }
  });
  const b = h + i + (c ? v : 0);
  return t.push({ top: r, height: b, tiles: g, panels: y }), r + b + (c ? u ? hl : 0 : Ma);
}
function xh(t, e, r) {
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
function kh(t, e, r) {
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
function ou(t) {
  const e = /* @__PURE__ */ new Map();
  for (const r of t)
    e.has(r.g) ? e.get(r.g).push(r) : e.set(r.g, [r]);
  return e;
}
const Sh = (t) => t.map((e) => e.old ? { ...e, g: `old ${e.g}` } : e);
function vi(t, e, r, a = ou(e)) {
  const s = e.filter((l) => Vs[t].has(l, a, r)), o = au(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function Mh(t) {
  try {
    const e = atob(t), r = e.charCodeAt(0) | e.charCodeAt(1) << 8 | e.charCodeAt(2) << 16;
    if (e.length < 3) return null;
    const a = (r & 63) / 63, s = (r >> 6 & 63) / 31.5 - 1, o = (r >> 12 & 63) / 31.5 - 1, l = a - 2 / 3 * s, i = (3 * a - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function lu(t) {
  try {
    const e = Uint8Array.from(atob(t), (I) => I.charCodeAt(0)), r = e[0] | e[1] << 8 | e[2] << 16, a = e[3] | e[4] << 8, s = (r & 63) / 63, o = (r >> 6 & 63) / 31.5 - 1, l = (r >> 12 & 63) / 31.5 - 1, i = (r >> 18 & 31) / 31, c = r >> 23, d = (a >> 3 & 63) / 63, u = (a >> 9 & 63) / 63, h = a >> 15, v = Math.max(3, h ? c ? 5 : 7 : a & 7), g = Math.max(3, h ? a & 7 : c ? 5 : 7);
    let y = c ? 6 : 5, m = 0;
    const b = (I, W, V) => {
      const xe = [];
      for (let G = 0; G < W; G++)
        for (let X = G ? 0 : 1; X * W < I * (W - G); X++) {
          const K = e[y + (m >> 1)] >> ((m++ & 1) << 2) & 15;
          xe.push((K / 7.5 - 1) * V);
        }
      return xe;
    }, S = b(v, g, i), M = b(3, 3, d * 1.25), R = b(3, 3, u * 1.25), z = v / g, D = Math.max(1, Math.round(z > 1 ? 32 : 32 * z)), N = Math.max(1, Math.round(z > 1 ? 32 / z : 32)), Y = document.createElement("canvas");
    Y.width = D, Y.height = N;
    const C = Y.getContext("2d", { willReadFrequently: !0 }), L = C.createImageData(D, N), E = [], O = [];
    for (let I = 0, W = 0; I < N; I++)
      for (let V = 0; V < D; V++, W += 4) {
        let xe = s, G = o, X = l;
        for (let he = 0; he < v; he++) E[he] = Math.cos(Math.PI / D * (V + 0.5) * he);
        for (let he = 0; he < g; he++) O[he] = Math.cos(Math.PI / N * (I + 0.5) * he);
        for (let he = 0, ie = 0; he < g; he++)
          for (let te = he ? 0 : 1; te * g < v * (g - he); te++, ie++)
            xe += S[ie] * E[te] * O[he] * 2;
        for (let he = 0, ie = 0; he < 3; he++)
          for (let te = he ? 0 : 1; te < 3 - he; te++, ie++) {
            const Se = E[te] * O[he] * 2;
            G += M[ie] * Se, X += R[ie] * Se;
          }
        const K = xe - 2 / 3 * G, _e = (3 * xe - K + X) / 2, ce = _e - X;
        L.data[W] = Math.max(0, Math.min(255, Math.round(255 * _e))), L.data[W + 1] = Math.max(0, Math.min(255, Math.round(255 * ce))), L.data[W + 2] = Math.max(0, Math.min(255, Math.round(255 * K))), L.data[W + 3] = 255;
      }
    return C.putImageData(L, 0, 0), Y.toDataURL();
  } catch {
    return null;
  }
}
var Eh = /* @__PURE__ */ A("<span> </span>"), Th = /* @__PURE__ */ A('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), Ah = /* @__PURE__ */ A('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function Rh(t, e) {
  St(e, !0);
  const r = /* @__PURE__ */ H(() => [
    e.best && "Best",
    so(e.shot),
    e.shot.k === "video" && "Video",
    e.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = Ah();
  let s, o;
  var l = f(a), i = f(l), c = p(l, 2);
  gt(c, 20, () => n(r), (g) => g, (g, y) => {
    var m = Eh();
    let b;
    var S = f(m);
    q(
      (M) => {
        b = qe(m, 1, "svelte-1q5l86f", null, b, M), B(S, y);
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
      var y = Th(), m = Xe(y), b = f(m);
      q(() => B(b, e.shot.old ? "Turned down before" : "Discarded")), k(g, y);
    };
    ee(u, (g) => {
      e.kept ? g(h) : g(v, -1);
    });
  }
  q(
    (g, y) => {
      s = qe(a, 1, "shot svelte-1q5l86f", null, s, { out: !e.kept, focused: e.focused }), de(a, "data-shot", e.shot.s), de(a, "data-at", e.box.index), o = Dt(a, "", o, g), de(l, "aria-label", e.shot.files[0]), de(i, "src", y), de(d, "title", e.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${e.box.x ?? ""}px`,
        top: `${e.box.y ?? ""}px`,
        width: `${e.box.w ?? ""}px`,
        height: `${e.box.h ?? ""}px`,
        "background-image": e.shot.th ? `url(${lu(e.shot.th)})` : null
      }),
      () => ll(e.shot)
    ]
  ), $("contextmenu", a, function(...g) {
    e.onmenu?.apply(this, g);
  }), $("click", l, function(...g) {
    e.onopen?.apply(this, g);
  }), $("click", d, function(...g) {
    e.onflip?.apply(this, g);
  }), k(t, a), Mt();
}
Ct(["contextmenu", "click"]);
const iu = "photos.theme", cu = "dark";
function Il() {
  return document.documentElement.dataset.theme === "light" ? "light" : cu;
}
function Ph() {
  const t = localStorage.getItem(iu), e = t === "dark" || t === "light" ? t : cu;
  return document.documentElement.dataset.theme = e, e;
}
function Dl(t) {
  return document.documentElement.dataset.theme = t, localStorage.setItem(iu, t), t;
}
var zh = /* @__PURE__ */ zn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Ch = /* @__PURE__ */ zn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Oh = /* @__PURE__ */ A('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function vl(t, e) {
  St(e, !0);
  let r = /* @__PURE__ */ ne(Tt(Il()));
  const a = /* @__PURE__ */ H(() => n(r) === "dark" ? "White background" : "Black background");
  var s = Oh(), o = f(s), l = f(o);
  {
    var i = (d) => {
      var u = zh();
      k(d, u);
    }, c = (d) => {
      var u = Ch();
      k(d, u);
    };
    ee(l, (d) => {
      n(r) === "dark" ? d(i) : d(c, -1);
    });
  }
  q(() => {
    de(s, "title", n(a)), de(s, "aria-label", n(a));
  }), $("click", s, () => x(r, Dl(n(r) === "dark" ? "light" : "dark"), !0)), k(t, s), Mt();
}
Ct(["click"]);
var Lh = /* @__PURE__ */ A('<h1 class="svelte-1i8pk67"> </h1>'), Nh = /* @__PURE__ */ A('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Fl(t, e) {
  St(e, !0);
  let r = re(e, "title", 3, "Add photos"), a = re(e, "children", 3, void 0), s = re(e, "wide", 3, !1), o = re(e, "height", 15, 0);
  var l = Nh();
  let i;
  var c = f(l), d = f(c), u = f(d), h = p(d, 2), v = f(h);
  {
    var g = (S) => {
      var M = Ln(), R = Xe(M);
      Ss(R, a), k(S, M);
    }, y = (S) => {
      var M = Lh(), R = f(M);
      q(() => B(R, r())), k(S, M);
    };
    ee(v, (S) => {
      a() ? S(g) : S(y, -1);
    });
  }
  var m = p(h, 2), b = f(m);
  vl(b, {}), nn(c, (S) => rn?.(S)), Ba(() => Kr(c, "clientHeight", o)), q(() => i = qe(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), $("click", u, () => location.assign("/")), k(t, l), Mt();
}
Ct(["click"]);
var Ih = /* @__PURE__ */ A('<span class="hint svelte-nogjv9"> </span>'), Dh = /* @__PURE__ */ A('<img alt="" decoding="sync" draggable="false"/>'), Fh = /* @__PURE__ */ A('<figcaption class="svelte-nogjv9">New</figcaption>'), jh = /* @__PURE__ */ A('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), Bh = /* @__PURE__ */ A('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), qh = /* @__PURE__ */ A('<span class="best svelte-nogjv9">Best</span> ', 1), Hh = /* @__PURE__ */ A('<span class="which svelte-nogjv9"><!> alike</span>'), Yh = /* @__PURE__ */ A('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), Uh = /* @__PURE__ */ A('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function Wh(t, e) {
  St(e, !0);
  const r = 15, a = /* @__PURE__ */ H(() => e.members[e.index]), s = /* @__PURE__ */ H(() => n(a).twin ?? e.group.find((le) => le.twin)?.twin), o = /* @__PURE__ */ H(() => {
    const le = e.members.findIndex((ze) => ze.g === n(a).g), pe = e.members.filter((ze) => ze.g === n(a).g).length, Qe = pe > r ? e.index : le + Math.floor((pe - 1) / 2), ft = Math.max(0, Math.min(Qe - Math.floor(r / 2), e.members.length - r));
    return e.members.slice(ft, ft + r).map((ze, Re) => ({ item: ze, at: ft + Re }));
  }), l = /* @__PURE__ */ H(() => e.members.map((le, pe) => ({ item: le, at: pe })).filter(({ item: le, at: pe }) => Math.abs(pe - e.index) < 2 || le.g === n(a).g && Math.abs(pe - e.index) < 12));
  let i = /* @__PURE__ */ ne(0), c = /* @__PURE__ */ ne(0);
  function d(le) {
    if (!le.w || !le.h) return { w: n(i), h: n(c) };
    const pe = Math.min(n(i) / le.w, n(c) / le.h);
    return { w: Math.round(le.w * pe), h: Math.round(le.h * pe) };
  }
  let u = /* @__PURE__ */ ne(null);
  Pt(() => {
    n(u).showModal(), n(u).focus();
  });
  let h = /* @__PURE__ */ ne(null);
  Pt(() => {
    e.index, n(h)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var v = Uh(), g = f(v), y = f(g), m = f(y), b = p(y, 2), S = f(b), M = p(b, 2);
  {
    var R = (le) => {
      var pe = Ih(), Qe = f(pe);
      q((ft) => B(Qe, ft), [() => so(n(a))]), k(le, pe);
    }, z = /* @__PURE__ */ H(() => so(n(a)));
    ee(M, (le) => {
      n(z) && le(R);
    });
  }
  var D = p(M, 4), N = f(D), Y = p(D, 2);
  nn(Y, (le) => rn?.(le));
  var C = p(g, 2), L = f(C);
  nn(L, (le) => rn?.(le));
  var E = p(L, 2);
  let O;
  var I = f(E);
  gt(I, 21, () => n(l), ({ item: le, at: pe }) => le.s, (le, pe) => {
    let Qe = () => n(pe).item, ft = () => n(pe).at;
    const ze = /* @__PURE__ */ H(() => d(Qe()));
    var Re = Dh();
    let Ze, $e;
    q(
      (rt, ot) => {
        de(Re, "src", rt), Ze = qe(Re, 1, "svelte-nogjv9", null, Ze, { now: ft() === e.index }), $e = Dt(Re, "", $e, ot);
      },
      [
        () => Ff(Qe()),
        () => ({
          width: `${n(ze).w ?? ""}px`,
          height: `${n(ze).h ?? ""}px`,
          "background-image": `url(${ll(Qe()) ?? ""})`
        })
      ]
    ), k(le, Re);
  });
  var W = p(I, 2);
  {
    var V = (le) => {
      var pe = Fh();
      k(le, pe);
    };
    ee(W, (le) => {
      n(s) && le(V);
    });
  }
  var xe = p(E, 2);
  {
    var G = (le) => {
      const pe = /* @__PURE__ */ H(() => d(n(s)));
      var Qe = jh(), ft = f(Qe), ze = f(ft);
      let Re;
      var Ze = p(ft, 2), $e = f(Ze);
      q(
        (rt) => {
          de(ze, "src", `/d/${n(s).s ?? ""}.webp`), Re = Dt(ze, "", Re, {
            width: `${n(pe).w ?? ""}px`,
            height: `${n(pe).h ?? ""}px`
          }), B($e, `Already in your library${rt ?? ""}`);
        },
        [
          () => n(s).t ? `, ${il(n(s).t.slice(0, 10))}` : ""
        ]
      ), k(le, Qe);
    };
    ee(xe, (le) => {
      n(s) && le(G);
    });
  }
  var X = p(xe, 2);
  nn(X, (le) => rn?.(le));
  var K = p(C, 2), _e = f(K);
  gt(_e, 21, () => n(o), ({ item: le, at: pe }) => le.s, (le, pe) => {
    let Qe = () => n(pe).item, ft = () => n(pe).at;
    var ze = Bh();
    let Re;
    var Ze = f(ze);
    q(
      ($e) => {
        Re = qe(ze, 1, "small svelte-nogjv9", null, Re, {
          now: ft() === e.index,
          out: !e.kept[Qe().s],
          linked: ft() > 0 && e.members[ft() - 1].g === Qe().g
        }), de(ze, "aria-label", Qe().files[0]), de(Ze, "src", $e);
      },
      [() => ll(Qe())]
    ), $("click", ze, () => e.ongo(ft() - e.index)), k(le, ze);
  }), wn(_e, (le) => x(h, le), () => n(h));
  var ce = p(_e, 2), he = f(ce);
  {
    var ie = (le) => {
      var pe = Hh(), Qe = f(pe);
      {
        var ft = (Re) => {
          var Ze = qh(), $e = p(Xe(Ze));
          q(() => B($e, ` of ${e.group.length ?? ""}`)), k(Re, Ze);
        }, ze = (Re) => {
          var Ze = Jt();
          q(($e) => B(Ze, `${$e ?? ""} of ${e.group.length ?? ""}`), [() => e.group.indexOf(n(a)) + 1]), k(Re, Ze);
        };
        ee(Qe, (Re) => {
          e.best ? Re(ft) : Re(ze, -1);
        });
      }
      k(le, pe);
    };
    ee(he, (le) => {
      e.group.length > 1 && le(ie);
    });
  }
  var te = p(he, 2);
  let Se;
  var Ee = f(te), ye = p(te, 2), ke = f(ye), Ie = p(ke), Be = f(Ie), fe = p(ye, 2);
  {
    var Te = (le) => {
      var pe = Yh();
      $("click", pe, function(...Qe) {
        e.onbest?.apply(this, Qe);
      }), k(le, pe);
    };
    ee(fe, (le) => {
      e.group.length > 1 && le(Te);
    });
  }
  nn(ce, (le) => rn?.(le)), wn(v, (le) => x(u, le), () => n(u)), q(
    (le, pe, Qe, ft) => {
      de(v, "aria-label", n(a).files[0]), B(m, le), B(S, `${pe ?? ""}${Qe ?? ""} · ${ft ?? ""}`), B(N, `${e.index + 1} of ${e.members.length ?? ""}`), L.disabled = e.index === 0, O = qe(E, 1, "svelte-nogjv9", null, O, { out: !e.kept[n(a).s] }), X.disabled = e.index === e.members.length - 1, Se = qe(te, 1, "state svelte-nogjv9", null, Se, { gone: !e.kept[n(a).s] }), B(Ee, e.kept[n(a).s] ? "Keeping" : "Discarded"), B(ke, `${e.kept[n(a).s] ? "Discard" : "Keep"} `), B(Be, e.kept[n(a).s] ? "X" : "K");
    },
    [
      () => il(tu(n(a))),
      () => n(a).sure ? n(a).t.slice(11, 16) + " · " : "",
      () => n(a).files.join(" + "),
      () => In(n(a).bytes)
    ]
  ), At("cancel", v, (le) => {
    le.preventDefault(), e.onclose();
  }), At("wheel", v, (le) => le.preventDefault()), $("click", Y, function(...le) {
    e.onclose?.apply(this, le);
  }), $("click", L, () => e.ongo(-1)), Kr(I, "clientWidth", (le) => x(i, le)), Kr(I, "clientHeight", (le) => x(c, le)), $("click", X, () => e.ongo(1)), $("click", ye, function(...le) {
    e.onflip?.apply(this, le);
  }), k(t, v), Mt();
}
Ct(["click"]);
var Kh = /* @__PURE__ */ A('<button> <span class="size svelte-1bn1j5r"> </span></button>'), Gh = /* @__PURE__ */ A('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), Vh = /* @__PURE__ */ A('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), Xh = /* @__PURE__ */ A("<div><!></div>"), Zh = /* @__PURE__ */ A('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Jh = /* @__PURE__ */ A('<div class="row svelte-1bn1j5r"><!> <!></div>'), Qh = /* @__PURE__ */ A('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), $h = /* @__PURE__ */ A('<p class="empty svelte-1bn1j5r"> </p>'), ev = /* @__PURE__ */ A('<p class="error svelte-1bn1j5r" role="alert"> </p>'), tv = /* @__PURE__ */ A('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), gi = /* @__PURE__ */ A("<li> </li>"), nv = /* @__PURE__ */ A('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), rv = /* @__PURE__ */ A("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), av = /* @__PURE__ */ A('<kbd class="svelte-1bn1j5r"> </kbd>'), sv = /* @__PURE__ */ A('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), ov = /* @__PURE__ */ A('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), lv = /* @__PURE__ */ A('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function iv(t, e) {
  St(e, !0);
  let r = re(e, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ ne([]), o = /* @__PURE__ */ ne(Tt({})), l = /* @__PURE__ */ ne(!1), i = /* @__PURE__ */ ne(""), c = /* @__PURE__ */ ne("all"), d = /* @__PURE__ */ ne([]), u = /* @__PURE__ */ ne(
    0
    // what a key acts on
  ), h = /* @__PURE__ */ ne(
    !1
    // drawn round it once a key has been used
  ), v = !1, g = /* @__PURE__ */ ne(!1), y = /* @__PURE__ */ ne(
    ""
    // "add", "cancel" or "keys"
  ), m = /* @__PURE__ */ ne([]), b = /* @__PURE__ */ ne(
    null
    // `{x, y, shot}` under a right click
  ), S = /* @__PURE__ */ ne(0), M = /* @__PURE__ */ ne(0), R = /* @__PURE__ */ ne(800), z = /* @__PURE__ */ ne(56);
  const D = /* @__PURE__ */ H(() => ou(n(s))), N = /* @__PURE__ */ H(() => new Set([...n(D).values()].filter((Q) => Q.length > 1).map((Q) => Bo(Q).s))), Y = /* @__PURE__ */ H(() => yh(n(d), n(S))), C = /* @__PURE__ */ H(() => n(Y).rows.filter((Q) => Q.top + Q.height > n(M) - a && Q.top < n(M) + n(R) + a)), L = /* @__PURE__ */ H(() => {
    const Q = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const se of n(s))
      n(o)[se.s] ? (Q.keeping += 1, Q.bytes += se.bytes, se.k === "video" && (Q.videos += 1)) : se.old || (Q.discarding += 1);
    return Q;
  }), E = /* @__PURE__ */ H(() => ul(n(L).keeping - n(L).videos, n(L).videos)), O = /* @__PURE__ */ H(() => Object.keys(Vs).map((Q) => [
    Q,
    n(s).reduce((se, Pe) => se + (Vs[Q].has(Pe, n(D), n(o)) ? 1 : 0), 0)
  ]));
  async function I() {
    try {
      x(s, Sh((await qn.shots()).shots)), x(o, Object.fromEntries(n(s).map((Q) => [Q.s, Q.keep])), !0), n(l) ? x(d, vi(n(c), n(s), n(o))) : await G(V.view ?? n(c)), x(l, !0);
    } catch (Q) {
      x(i, Q.message, !0);
    }
  }
  const W = "photos.import.places";
  let V = {};
  const xe = () => {
    n(l) && (V = {
      ...V,
      of: e.batch.created_at,
      view: n(c),
      [n(c)]: scrollY
    }, sessionStorage.setItem(W, JSON.stringify(V)));
  };
  gn(() => {
    const Q = JSON.parse(sessionStorage.getItem(W) ?? "{}");
    Q.of === e.batch.created_at && (V = Q), I();
  });
  async function G(Q) {
    xe();
    const se = Q === n(c) && n(l) ? 0 : V[Q] ?? 0;
    x(c, Q, !0), x(d, vi(Q, n(s), n(o), n(D))), x(u, 0), x(h, v = !1, !0), await Wr(), scrollTo(0, se);
  }
  let X = Promise.resolve();
  function K(Q) {
    for (const [se, Pe] of Q) n(o)[se] = Pe;
    X = X.then(async () => {
      try {
        for (const se of [!0, !1]) {
          const Pe = Q.filter((Ae) => Ae[1] === se).map((Ae) => Ae[0]);
          Pe.length && await qn.choose(se ? "keep" : "discard", Pe);
        }
        x(i, "");
      } catch (se) {
        await I(), x(i, `That was not saved. ${se.message}`);
      }
    });
  }
  function _e(Q) {
    const se = Q.filter(([Pe, Ae]) => n(o)[Pe.s] !== Ae).map(([Pe, Ae]) => [Pe.s, Ae]);
    return se.length ? (x(m, [
      ...n(m),
      se.map(([Pe, Ae]) => [Pe, !Ae])
    ]), K(se), !0) : !1;
  }
  function ce() {
    const Q = n(m).at(-1);
    if (!Q) return;
    x(m, n(m).slice(0, -1)), K(Q);
    const se = n(d).findIndex((Pe) => Pe.s === Q[0][0]);
    se >= 0 && Ee(se);
  }
  const he = (Q, se) => _e(n(D).get(Q).map((Pe) => [Pe, se]));
  function ie(Q) {
    const se = Bo(n(D).get(Q));
    _e(n(D).get(Q).map((Pe) => [Pe, Pe === se])), n(g) && n(d).includes(se) && Ee(n(d).indexOf(se));
  }
  function te(Q) {
    x(u, Q, !0), v = x(g, !0);
  }
  function Se(Q) {
    const se = [
      { label: "Open", run: () => te(n(d).indexOf(Q)) },
      {
        label: n(o)[Q.s] ? "Discard" : "Keep",
        run: () => _e([[Q, !n(o)[Q.s]]])
      }
    ];
    return n(D).get(Q.g).length < 2 ? se : [
      ...se,
      {
        label: "Keep only the best alike",
        run: () => ie(Q.g)
      },
      { label: "Keep all alike", run: () => he(Q.g, !0) },
      { label: "Discard all alike", run: () => he(Q.g, !1) }
    ];
  }
  async function Ee(Q) {
    x(u, Math.min(Math.max(Q, 0), n(d).length - 1), !0), x(h, v = !0, !0), n(
      g
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Wr();
    const se = ye(n(u));
    if (!se) return;
    const Pe = n(z) + 30;
    se.top < scrollY ? scrollTo({ top: se.top - 12 }) : se.top + se.height + Pe > scrollY + innerHeight - 90 && scrollTo({ top: se.top + se.height + Pe - innerHeight + 90 });
  }
  const ye = (Q) => n(Y).rows.find((se) => se.tiles?.some((Pe) => Pe.index === Q));
  function ke() {
    const Q = ye(n(u)), se = Q && Q.top + n(z) + 30 - scrollY;
    return v && Q && se + Q.height > n(z) && se < innerHeight;
  }
  function Ie(Q) {
    if (!Q.movementX && !Q.movementY) return;
    const se = Q.target.closest("[data-shot]");
    se && (x(u, Number(se.dataset.at), !0), v = !0, x(h, !1));
  }
  function Be(Q) {
    if (n(y) || n(b) || !n(d).length || Q.altKey || Q.metaKey) return;
    const se = Q.key.length === 1 ? Q.key.toLowerCase() : Q.key, Pe = n(d)[n(u)];
    if (Q.ctrlKey) {
      if (se !== "z") return;
      ce();
    } else if (se === "Escape") x(g, !1);
    else if (se === "?") x(y, "keys");
    else if (se === "u") ce();
    else {
      if ((se === "Enter" || se === " ") && Q.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (fe.has(se)) {
        if (!n(g) && !ke()) Ee(le());
        else if (n(g) && (se === "ArrowUp" || se === "ArrowDown"))
          Ee(kh(n(d), n(u), se === "ArrowDown" ? 1 : -1));
        else if (se.startsWith("Arrow")) Ee(xh(n(Y).rows, n(u), se));
        else if (se === "Enter" || se === " ")
          x(g, !n(g)), x(h, !0);
        else if (se === "a") he(Pe.g, !0);
        else if (se === "b") ie(Pe.g);
        else if (se === "k") _e([[Pe, !0]]);
        else if ((se === "x" || se === "Delete") && Q.shiftKey) he(Pe.g, !1);
        else if (se === "x" || se === "Delete") {
          const Ae = n(o)[Pe.s];
          _e([[Pe, !Ae]]), Ae && n(g) && Ee(n(u) + 1);
        }
      } else return;
    }
    !n(g) && !Q.ctrlKey && se.length === 1 && x(h, v, !0), Q.preventDefault();
  }
  const fe = /* @__PURE__ */ new Set([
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
  function Te(Q) {
    const se = Q.filter((Pe) => n(d)[Pe].k === "video").length;
    return ul(Q.length - se, se);
  }
  function le() {
    return n(Y).rows.find((se) => se.tiles?.some((Pe) => Pe.index !== void 0) && se.top >= scrollY)?.tiles.find((se) => se.index !== void 0).index ?? 0;
  }
  function pe(Q) {
    const se = n(D).get(Q.g), Pe = se.filter((st) => n(o)[st.s]), Ae = Q.size < se.length ? `${Q.size} of ${se.length} alike` : `${se.length} alike`;
    return {
      several: se.length > 1,
      says: se.length > 1 ? Ae : "Like one you have",
      twin: se.length > 1 && se.some((st) => st.twin) ? "and like one you have" : "",
      keeping: Pe.length < se.length ? `keeping ${Pe.length ? vt(Pe.length) : "none"}` : "",
      best: Pe.length === 1 && Pe[0] === Bo(se),
      all: Pe.length === se.length,
      none: !Pe.length
    };
  }
  var Qe = lv();
  At("keydown", Qt, Be), At("pagehide", Qt, xe);
  var ft = Xe(Qe);
  Fl(ft, {
    wide: !0,
    get height() {
      return n(z);
    },
    set height(Q) {
      x(z, Q, !0);
    },
    children: (Q, se) => {
      var Pe = Ln(), Ae = Xe(Pe);
      gt(Ae, 17, () => n(O), ([st, it]) => st, (st, it) => {
        var et = /* @__PURE__ */ H(() => sa(n(it), 2));
        let U = () => n(et)[0], be = () => n(et)[1];
        var Ce = Ln(), ae = Xe(Ce);
        {
          var ge = (we) => {
            var Z = Kh();
            let ve;
            var Ue = f(Z), Je = p(Ue), nt = f(Je);
            q(
              (Ne) => {
                ve = qe(Z, 1, "menu", null, ve, { on: n(c) === U() }), de(Z, "aria-pressed", n(c) === U()), B(Ue, `${Vs[U()].label ?? ""} `), B(nt, Ne);
              },
              [() => vt(be())]
            ), $("click", Z, () => G(U())), k(we, Z);
          };
          ee(ae, (we) => {
            (be() || U() === "all" || U() === n(c)) && we(ge);
          });
        }
        k(st, Ce);
      }), k(Q, Pe);
    },
    $$slots: { default: !0 }
  });
  var ze = p(ft, 2);
  let Re;
  var Ze = f(ze);
  let $e;
  gt(Ze, 21, () => n(C), (Q) => Q.top, (Q, se) => {
    var Pe = Ln(), Ae = Xe(Pe);
    {
      var st = (et) => {
        var U = Jh();
        let be;
        var Ce = f(U);
        gt(Ce, 17, () => n(se).panels, (ge) => ge.x, (ge, we) => {
          var Z = Xh();
          let ve, Ue;
          var Je = f(Z);
          {
            var nt = (Ne) => {
              const Fe = /* @__PURE__ */ H(() => pe(n(we)));
              var We = Vh(), He = Xe(We), lt = f(He), bt = f(lt), ct = p(lt, 2);
              {
                var mt = (Ft) => {
                  var Wt = Jt();
                  q((me) => B(Wt, me), [
                    () => [n(Fe).twin, n(Fe).keeping].filter(Boolean).join(", ")
                  ]), k(Ft, Wt);
                };
                ee(ct, (Ft) => {
                  n(we).w > 480 && Ft(mt);
                });
              }
              var Lt = p(He, 2);
              {
                var Nt = (Ft) => {
                  var Wt = Gh(), me = Xe(Wt), je = p(me, 2), Ke = p(je, 2);
                  q(() => {
                    me.disabled = n(Fe).best, je.disabled = n(Fe).all, Ke.disabled = n(Fe).none;
                  }), $("click", me, () => ie(n(we).g)), $("click", je, () => he(n(we).g, !0)), $("click", Ke, () => he(n(we).g, !1)), k(Ft, Wt);
                };
                ee(Lt, (Ft) => {
                  n(Fe).several && Ft(Nt);
                });
              }
              q(() => B(bt, n(Fe).says)), k(Ne, We);
            };
            ee(Je, (Ne) => {
              n(we).label && Ne(nt);
            });
          }
          q(() => {
            ve = qe(Z, 1, "panel svelte-1bn1j5r", null, ve, { first: n(we).label, last: n(we).last }), Ue = Dt(Z, "", Ue, {
              left: `${n(we).x ?? ""}px`,
              width: `${n(we).w ?? ""}px`,
              height: `${n(we).h ?? ""}px`
            });
          }), k(ge, Z);
        });
        var ae = p(Ce, 2);
        gt(ae, 17, () => n(se).tiles, (ge) => ge.twin ? `twin ${ge.x}` : n(d)[ge.index].s, (ge, we) => {
          var Z = Ln(), ve = Xe(Z);
          {
            var Ue = (nt) => {
              var Ne = Zh();
              let Fe;
              var We = f(Ne);
              q(() => {
                Fe = Dt(Ne, "", Fe, {
                  left: `${n(we).x ?? ""}px`,
                  top: `${n(we).y ?? ""}px`,
                  width: `${n(we).w ?? ""}px`,
                  height: `${n(we).h ?? ""}px`
                }), de(We, "src", `/t/${n(we).twin.s ?? ""}.webp`);
              }), k(nt, Ne);
            }, Je = (nt) => {
              const Ne = /* @__PURE__ */ H(() => n(d)[n(we).index]);
              {
                let Fe = /* @__PURE__ */ H(() => n(N).has(n(Ne).s)), We = /* @__PURE__ */ H(() => n(h) && n(u) === n(we).index);
                Rh(nt, {
                  get shot() {
                    return n(Ne);
                  },
                  get box() {
                    return n(we);
                  },
                  get kept() {
                    return n(o)[n(Ne).s];
                  },
                  get best() {
                    return n(Fe);
                  },
                  get focused() {
                    return n(We);
                  },
                  onopen: () => te(n(we).index),
                  onflip: () => _e([[n(Ne), !n(o)[n(Ne).s]]]),
                  onmenu: (He) => {
                    He.preventDefault(), x(u, n(we).index, !0), x(b, { x: He.clientX, y: He.clientY, shot: n(Ne) });
                  }
                });
              }
            };
            ee(ve, (nt) => {
              n(we).twin ? nt(Ue) : nt(Je, -1);
            });
          }
          k(ge, Z);
        }), q(() => be = Dt(U, "", be, {
          top: `${n(se).top ?? ""}px`,
          height: `${n(se).height ?? ""}px`
        })), k(et, U);
      }, it = (et) => {
        var U = Qh();
        let be;
        var Ce = f(U), ae = p(Ce), ge = f(ae);
        q(
          (we, Z) => {
            be = Dt(U, "", be, { top: `${n(se).top ?? ""}px` }), B(Ce, `${we ?? ""} `), B(ge, Z);
          },
          [
            () => il(n(se).day),
            () => Te(n(se).indices)
          ]
        ), k(et, U);
      };
      ee(Ae, (et) => {
        n(se).tiles ? et(st) : et(it, -1);
      });
    }
    k(Q, Pe);
  });
  var rt = p(Ze, 2);
  {
    var ot = (Q) => {
      var se = $h(), Pe = f(se);
      q(() => B(Pe, n(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), k(Q, se);
    };
    ee(rt, (Q) => {
      n(l) && !n(d).length && Q(ot);
    });
  }
  var _t = p(ze, 2);
  {
    var Le = (Q) => {
      var se = tv(), Pe = f(se);
      {
        var Ae = (nt) => {
          var Ne = ev(), Fe = f(Ne);
          q(() => B(Fe, n(i) || r())), k(nt, Ne);
        };
        ee(Pe, (nt) => {
          (n(i) || r()) && nt(Ae);
        });
      }
      var st = p(Pe, 2), it = f(st);
      let et;
      var U = p(f(it)), be = f(U), Ce = p(U, 4);
      let ae;
      var ge = f(Ce), we = p(it, 2), Z = p(we, 2), ve = p(Z, 2), Ue = p(ve, 2), Je = f(Ue);
      nn(st, (nt) => rn?.(nt)), q(
        (nt, Ne, Fe) => {
          et = Dt(it, "", et, nt), B(be, Ne), ae = qe(Ce, 1, "svelte-1bn1j5r", null, ae, { some: n(L).discarding }), B(ge, Fe), ve.disabled = !n(m).length, Ue.disabled = !n(l), B(Je, n(E) ? `Add ${n(E)}` : "Finish");
        },
        [
          () => ({ "--digits": `${vt(n(s).length).length ?? ""}ch` }),
          () => vt(n(L).keeping),
          () => vt(n(L).discarding)
        ]
      ), $("click", we, () => x(y, "cancel")), $("click", Z, () => x(y, "keys")), $("click", ve, ce), $("click", Ue, () => x(y, "add")), k(Q, se);
    };
    ee(_t, (Q) => {
      (n(l) || n(i)) && Q(Le);
    });
  }
  var Ge = p(_t, 2);
  {
    var tt = (Q) => {
      {
        let se = /* @__PURE__ */ H(() => Se(n(b).shot));
        nu(Q, {
          get x() {
            return n(b).x;
          },
          get y() {
            return n(b).y;
          },
          get items() {
            return n(se);
          },
          onclose: () => x(b, null)
        });
      }
    };
    ee(Ge, (Q) => {
      n(b) && Q(tt);
    });
  }
  var ut = p(Ge, 2);
  {
    var at = (Q) => {
      const se = /* @__PURE__ */ H(() => n(D).get(n(d)[n(u)].g));
      {
        let Pe = /* @__PURE__ */ H(() => n(N).has(n(d)[n(u)].s));
        Wh(Q, {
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
            return n(Pe);
          },
          get group() {
            return n(se);
          },
          ongo: (Ae) => Ee(n(u) + Ae),
          onflip: () => _e([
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
    ee(ut, (Q) => {
      n(g) && n(d)[n(u)] && Q(at);
    });
  }
  var De = p(ut, 2);
  {
    var ht = (Q) => {
      {
        let se = /* @__PURE__ */ H(() => n(E) ? `Add ${n(E)}?` : "Finish without adding any?"), Pe = /* @__PURE__ */ H(() => n(E) ? `Add ${n(E)}` : "Finish");
        jo(Q, {
          get title() {
            return n(se);
          },
          get yes() {
            return n(Pe);
          },
          onno: () => x(y, ""),
          onyes: async () => {
            x(y, ""), await X, e.onadd();
          },
          children: (Ae, st) => {
            var it = nv(), et = f(it);
            {
              var U = (Z) => {
                var ve = gi(), Ue = f(ve);
                q((Je) => B(Ue, `${Je ?? ""} will be copied into the library.`), [() => In(n(L).bytes)]), k(Z, ve);
              };
              ee(et, (Z) => {
                n(E) && Z(U);
              });
            }
            var be = p(et, 2);
            {
              var Ce = (Z) => {
                var ve = gi(), Ue = f(ve);
                q((Je) => B(Ue, `The ${Je ?? ""} discarded will be remembered as turned down.`), [() => vt(n(L).discarding)]), k(Z, ve);
              };
              ee(be, (Z) => {
                n(L).discarding && Z(Ce);
              });
            }
            var ae = p(be, 2), ge = p(f(ae)), we = f(ge);
            q(
              (Z) => {
                de(ge, "title", e.batch.source), B(we, Z);
              },
              [() => ko(e.batch.source)]
            ), k(Ae, it);
          },
          $$slots: { default: !0 }
        });
      }
    }, pt = (Q) => {
      jo(Q, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => x(y, ""),
        get onyes() {
          return e.oncancel;
        },
        children: (se, Pe) => {
          var Ae = rv();
          k(se, Ae);
        },
        $$slots: { default: !0 }
      });
    }, Ot = (Q) => {
      jo(Q, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => x(y, ""),
        onyes: () => x(y, ""),
        children: (se, Pe) => {
          var Ae = ov(), st = Xe(Ae);
          gt(
            st,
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
            ([it, et]) => it,
            (it, et) => {
              var U = /* @__PURE__ */ H(() => sa(et, 2));
              let be = () => n(U)[0], Ce = () => n(U)[1];
              var ae = sv(), ge = Xe(ae);
              gt(ge, 20, () => be().split(" "), (ve) => ve, (ve, Ue) => {
                var Je = av(), nt = f(Je);
                q(() => B(nt, Ue)), k(ve, Je);
              });
              var we = p(ge, 2), Z = f(we);
              q(() => B(Z, Ce())), k(it, ae);
            }
          ), k(se, Ae);
        },
        $$slots: { default: !0 }
      });
    };
    ee(De, (Q) => {
      n(y) === "add" ? Q(ht) : n(y) === "cancel" ? Q(pt, 1) : n(y) === "keys" && Q(Ot, 2);
    });
  }
  q(() => {
    Re = Dt(ze, "", Re, { "padding-top": `${n(z) + 30}px` }), $e = Dt(Ze, "", $e, { height: `${n(Y).height ?? ""}px` });
  }), Sf("y", () => n(M), (Q) => x(M, Q, !0)), Jc("innerHeight", (Q) => x(R, Q, !0)), $("pointermove", Ze, Ie), Kr(Ze, "clientWidth", (Q) => x(S, Q)), k(t, Qe), Mt();
}
Ct(["click", "pointermove"]);
var cv = /* @__PURE__ */ A('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), uv = /* @__PURE__ */ A('<div class="drive none svelte-n43wxv"> </div>'), dv = /* @__PURE__ */ A('<p class="error svelte-n43wxv" role="alert"> </p>'), fv = /* @__PURE__ */ A(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function hv(t, e) {
  St(e, !0);
  let r = re(e, "error", 3, ""), a = /* @__PURE__ */ ne(""), s = /* @__PURE__ */ ne(
    null
    // until the first answer
  ), o = /* @__PURE__ */ ne(!1), l = /* @__PURE__ */ ne(""), i = /* @__PURE__ */ ne(""), c = /* @__PURE__ */ ne(void 0);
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
      v && (x(a, v, !0), await Wr(), n(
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
      var y = fv(), m = p(Xe(y), 2);
      gt(
        m,
        17,
        () => n(s) ?? [],
        (E) => E.path,
        (E, O) => {
          var I = cv(), W = p(f(I), 2), V = f(W), xe = f(V), G = p(V, 2), X = f(G), K = p(W, 2), _e = f(K);
          q(
            (ce, he) => {
              I.disabled = !!n(l), de(I, "title", n(O).path), B(xe, n(O).label || "Card"), B(X, `${ce ?? ""} · ${he ?? ""} on it`), B(_e, n(l) === n(O).path ? "Starting…" : "Find new photos");
            },
            [
              () => ko(n(O).path, 40),
              () => In(n(O).used)
            ]
          ), $("click", I, () => h(n(O).path)), k(E, I);
        },
        (E) => {
          var O = uv(), I = f(O);
          q(() => B(I, n(s) ? "Put a card in and it will show up here." : "")), k(E, O);
        }
      );
      var b = p(m, 2), S = p(f(b), 2), M = f(S);
      xl(M);
      var R = p(M, 2), z = f(R), D = p(R, 2);
      let N;
      var Y = f(D);
      wn(D, (E) => x(c, E), () => n(c));
      var C = p(b, 2);
      {
        var L = (E) => {
          var O = dv(), I = f(O);
          q(() => B(I, n(i) || r())), k(E, O);
        };
        ee(C, (E) => {
          (n(i) || r()) && E(L);
        });
      }
      q(
        (E, O) => {
          de(M, "title", n(a)), R.disabled = n(o), B(z, n(o) ? "Choosing…" : "Choose…"), N = qe(D, 1, "menu", null, N, E), D.disabled = O, B(Y, n(l) && n(l) === n(a) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: n(a).trim() }),
          () => !n(a).trim() || !!n(l)
        ]
      ), At("submit", b, (E) => {
        E.preventDefault(), h(n(a));
      }), ps(M, () => n(a), (E) => x(a, E)), $("click", R, u), k(v, y);
    },
    $$slots: { default: !0 }
  }), Mt();
}
Ct(["click"]);
var vv = /* @__PURE__ */ A('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), gv = /* @__PURE__ */ zn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), pv = /* @__PURE__ */ A('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), mv = /* @__PURE__ */ A('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), bv = /* @__PURE__ */ A('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), _v = /* @__PURE__ */ A('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), wv = /* @__PURE__ */ A('<button class="menu">Cancel import</button>'), yv = /* @__PURE__ */ A('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), xv = /* @__PURE__ */ A('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), kv = /* @__PURE__ */ A('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function Sv(t, e) {
  St(e, !0);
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
  ], s = /* @__PURE__ */ H(() => e.running === "add" || e.batch?.phase === "adding"), o = /* @__PURE__ */ H(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ H(() => n(o).includes(e.batch?.progress?.step) ? e.batch.progress : null), i = /* @__PURE__ */ H(() => n(l) ? n(o).indexOf(n(l).step) : 0), c = /* @__PURE__ */ H(() => n(l)?.step === "reading" || n(l)?.step === "copying"), d = (y) => n(c) ? In(y) : vt(y), u = /* @__PURE__ */ H(() => n(l)?.total ? Math.min(n(l).done / n(l).total, 1) : null), h = /* @__PURE__ */ H(() => n(u) > 0.05 ? Bf(n(l).left) : ""), v = /* @__PURE__ */ H(() => a.filter(([y]) => y === "new" || e.batch?.counts[y])), g = /* @__PURE__ */ H(() => e.error || "This was interrupted. Everything done so far is kept.");
  {
    let y = /* @__PURE__ */ H(() => e.running === "drop" ? "Cancelling the import…" : n(s) ? "Adding your photos" : "Looking for new photos");
    Ll(t, {
      get title() {
        return n(y);
      },
      children: (m, b) => {
        var S = kv(), M = Xe(S), R = f(M), z = p(M, 2);
        {
          var D = (N) => {
            var Y = xv(), C = Xe(Y);
            ro(C, () => n(i), (ce) => {
              var he = vv();
              let ie;
              var te = f(he);
              let Se;
              q(
                (Ee) => {
                  ie = qe(he, 1, "track svelte-1p70u5a", null, ie, { unknown: e.running && !n(u) }), de(he, "aria-label", r[n(o)[n(i)]]), de(he, "aria-valuenow", Ee), Se = Dt(te, "", Se, {
                    width: `${(n(u) || (e.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => n(u) === null ? void 0 : Math.round(n(u) * 100)
                ]
              ), k(ce, he);
            });
            var L = p(C, 2), E = f(L), O = f(E), I = p(E, 2), W = f(I), V = p(L, 2);
            gt(V, 22, () => n(o), (ce) => ce, (ce, he, ie) => {
              var te = pv();
              let Se;
              var Ee = f(te), ye = f(Ee);
              {
                var ke = (Be) => {
                  var fe = gv();
                  k(Be, fe);
                };
                ee(ye, (Be) => {
                  n(ie) < n(i) && Be(ke);
                });
              }
              var Ie = p(Ee);
              q(() => {
                de(te, "aria-current", n(ie) === n(i) ? "step" : void 0), Se = qe(te, 1, "svelte-1p70u5a", null, Se, {
                  done: n(ie) < n(i),
                  now: n(ie) === n(i),
                  still: !e.running
                }), B(Ie, ` ${r[he] ?? ""}`);
              }), k(ce, te);
            });
            var xe = p(V, 2);
            {
              var G = (ce) => {
                var he = bv(), ie = f(he), te = f(ie), Se = f(te), Ee = p(te), ye = f(Ee), ke = p(ie, 2);
                gt(ke, 17, () => n(v), ([Ie, Be]) => Ie, (Ie, Be) => {
                  var fe = /* @__PURE__ */ H(() => sa(n(Be), 2));
                  let Te = () => n(fe)[0], le = () => n(fe)[1];
                  var pe = mv(), Qe = f(pe), ft = f(Qe), ze = p(Qe), Re = f(ze);
                  q(
                    (Ze) => {
                      qe(pe, 1, yo(Te()), "svelte-1p70u5a"), B(ft, Ze), B(Re, le());
                    },
                    [
                      () => e.batch?.files ? vt(e.batch.counts[Te()] ?? 0) : "–"
                    ]
                  ), k(Ie, pe);
                }), q(
                  (Ie, Be) => {
                    B(Se, Ie), B(ye, `found${Be ?? ""}`);
                  },
                  [
                    () => e.batch?.files ? vt(e.batch.files) : "–",
                    () => e.batch?.files ? `, ${In(e.batch.bytes)}` : ""
                  ]
                ), k(ce, he);
              };
              ee(xe, (ce) => {
                n(s) || ce(G);
              });
            }
            var X = p(xe, 2);
            {
              var K = (ce) => {
                var he = _v(), ie = p(f(he), 2);
                $("click", ie, function(...te) {
                  e.onstop?.apply(this, te);
                }), k(ce, he);
              }, _e = (ce) => {
                var he = yv(), ie = f(he);
                let te;
                var Se = f(ie), Ee = p(ie, 2);
                {
                  var ye = (Ie) => {
                    var Be = wv();
                    $("click", Be, function(...fe) {
                      e.oncancel?.apply(this, fe);
                    }), k(Ie, Be);
                  };
                  ee(Ee, (Ie) => {
                    n(s) || Ie(ye);
                  });
                }
                var ke = p(Ee, 2);
                q(
                  (Ie) => {
                    te = qe(ie, 1, "svelte-1p70u5a", null, te, Ie), B(Se, n(g));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(n(g)) })
                  ]
                ), $("click", ke, function(...Ie) {
                  e.oncontinue?.apply(this, Ie);
                }), k(ce, he);
              };
              ee(X, (ce) => {
                e.running ? ce(K) : ce(_e, -1);
              });
            }
            q(
              (ce) => {
                B(O, `${ce ?? ""} `), B(W, e.running ? n(h) : "");
              },
              [
                () => n(l)?.total ? `${d(n(l).done)} of ${d(n(l).total)}` : ""
              ]
            ), k(N, Y);
          };
          ee(z, (N) => {
            e.running !== "drop" && N(D);
          });
        }
        q(
          (N) => {
            de(M, "title", e.batch?.source), B(R, `${N ?? ""} `);
          },
          [
            () => e.batch ? ko(e.batch.source, 72) : ""
          ]
        ), k(m, S);
      },
      $$slots: { default: !0 }
    });
  }
  Mt();
}
Ct(["click"]);
var Mv = /* @__PURE__ */ A('<p class="quiet svelte-1aecffl"> </p>'), Ev = /* @__PURE__ */ A("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), Tv = /* @__PURE__ */ A('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Av(t, e) {
  St(e, !0);
  let r = /* @__PURE__ */ ne(null), a = /* @__PURE__ */ ne("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ ne(Tt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ H(() => n(r)?.batch ?? null), i = /* @__PURE__ */ H(() => !n(l) || n(l).phase === "done" && n(o) === n(l).created_at ? "start" : n(l).phase);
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
  Pt(() => {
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
  var h = Ln(), v = Xe(h);
  {
    var g = (m) => {
      {
        let b = /* @__PURE__ */ H(() => n(r).error || n(a));
        iv(m, {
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
      var b = Tv(), S = Xe(b);
      Fl(S, {});
      var M = p(S, 2), R = f(M);
      {
        var z = (L) => {
          var E = Mv(), O = f(E);
          q(() => B(O, n(a) || "Loading…")), k(L, E);
        }, D = (L) => {
          var E = Ev();
          k(L, E);
        }, N = (L) => {
          {
            let E = /* @__PURE__ */ H(() => n(a) || n(r).error);
            hv(L, {
              onscan: (O) => d(() => qn.scan(O)),
              get error() {
                return n(E);
              }
            });
          }
        }, Y = (L) => {
          hh(L, {
            get batch() {
              return n(l);
            },
            onread: u
          });
        }, C = (L) => {
          {
            let E = /* @__PURE__ */ H(() => n(i) === "start" ? null : n(l)), O = /* @__PURE__ */ H(() => n(a) || n(r).error);
            Sv(L, {
              get batch() {
                return n(E);
              },
              get running() {
                return n(r).running;
              },
              get error() {
                return n(O);
              },
              onstop: () => d(qn.stop),
              oncontinue: () => d(() => n(i) === "adding" ? qn.add() : qn.scan()),
              oncancel: () => d(qn.drop)
            });
          }
        };
        ee(R, (L) => {
          n(r) === null ? L(z) : n(r).ready ? n(i) === "start" && n(r).running !== "scan" ? L(N, 2) : n(i) === "done" && !n(r).running ? L(Y, 3) : L(C, -1) : L(D, 1);
        });
      }
      k(m, b);
    };
    ee(v, (m) => {
      n(i) === "review" && !n(r).running ? m(g) : m(y, -1);
    });
  }
  k(t, h), Mt();
}
class Rv {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(e, r) {
    this.#e = e, this.#n = wc(r);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const Pv = /\(.+\)/, zv = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class Cv extends Rv {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(e, r) {
    let a = Pv.test(e) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    e.split(/[\s,]+/).some((o) => zv.has(o.trim())) ? e : `(${e})`;
    const s = window.matchMedia(a);
    super(
      () => s.matches,
      (o) => Jd(s, "change", o)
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
function uu(t) {
  const e = Math.max(t.lastIndexOf("\\"), t.lastIndexOf("/"));
  if (e <= 0) return "";
  const r = t.slice(0, e), a = Da.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function jl(t, e) {
  const r = e.toLowerCase();
  return t.some((a) => r === a || r.startsWith(a + "\\"));
}
function Ov(t) {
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
function Lv(t, e) {
  return typeof t == "string" && typeof e == "string" ? t.toLowerCase() === e.toLowerCase() : t === e;
}
function du(t, e) {
  if (!e) return null;
  const r = t.find(
    (a) => a.term && a.term.column === e.column && a.term.op === e.op && Lv(a.term.value, e.value)
  );
  return r ? r.decision : null;
}
const Bs = (t, e = zt, r = zt, a = zt, s = zt) => {
  var o = Nv(), l = f(o), i = f(l), c = p(l, 2), d = f(c), u = f(d), h = p(d, 2), v = f(h);
  q(
    (g, y) => {
      qe(l, 1, yo(e()), "svelte-1vgp6n7"), B(i, r()), B(u, g), B(v, y);
    },
    [
      () => a() === void 0 ? "…" : vt(a()),
      () => a() === void 0 ? "" : In(s())
    ]
  ), k(t, o);
};
var Nv = /* @__PURE__ */ A('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), Iv = /* @__PURE__ */ A('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function Dv(t, e) {
  St(e, !0);
  let r = re(e, "counts", 3, null), a = re(e, "files", 3, null), s = re(e, "filesAt", 3, null), o = re(e, "stale", 3, !1), l = re(e, "busy", 3, !1);
  const i = /* @__PURE__ */ H(() => a() === "loading");
  var c = Iv(), d = f(c);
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
  var z = p(b, 2), D = f(z), N = p(m, 2);
  let Y;
  var C = f(N);
  {
    var L = (W) => {
      var V = Jt("This can take half a minute.");
      k(W, V);
    }, E = (W) => {
      var V = Jt("Rules changed since this count. Recounting can take half a minute.");
      k(W, V);
    }, O = (W) => {
      var V = Jt();
      q(() => B(V, `Saved rules only, counted at ${s() ?? ""}.`)), k(W, V);
    }, I = (W) => {
      var V = Jt("Not counted yet.");
      k(W, V);
    };
    ee(C, (W) => {
      n(i) ? W(L) : o() ? W(E, 1) : a() ? W(O, 2) : W(I, -1);
    });
  }
  q(() => {
    u = qe(d, 1, "svelte-1vgp6n7", null, u, { busy: l() }), S = qe(b, 1, "svelte-1vgp6n7", null, S, { outdated: o() || n(i) }), z.disabled = n(i), B(D, n(i) ? "Counting…" : "Recount"), Y = qe(N, 1, "svelte-1vgp6n7", null, Y, { stale: o() });
  }), $("click", z, function(...W) {
    e.onfiles?.apply(this, W);
  }), k(t, c), Mt();
}
Ct(["click"]);
function fu(t, e) {
  const r = ({ options: a }) => a.length > 1 || a.length === 1 && a[0].count < t.total;
  return (t?.dimensions ?? []).filter(
    (a) => r(a) || e[a.name]?.length
  );
}
function Fv(t, e, r) {
  const a = e[t.name] ?? [];
  return t.one && !a.length ? r === t.options[0]?.value : a.includes(r);
}
function jv(t, e, r) {
  if (t.one) return r === t.options[0].value ? [] : [r];
  const a = e[t.name] ?? [];
  return a.includes(r) ? a.filter((s) => s !== r) : [...a, r];
}
function hu(t, e) {
  return t.flatMap(
    (r) => (e[r.name] ?? []).map((a) => ({
      dimension: r.name,
      value: a,
      title: r.title,
      label: r.options.find((s) => s.value === a)?.label ?? String(a)
    }))
  );
}
const Xs = [768, 1536], Bv = 0.9, mn = globalThis.document?.documentElement.dataset.hosted !== void 0, Ea = (t, e = mn) => e ? `/p/384/${t}` : `/t/${t}.webp`, bi = (t, e = mn) => e ? `/p/160/${t}` : `/t/${t}.webp`, ta = (t) => Xs.find((e) => t * Bv <= e) ?? Xs[Xs.length - 1], co = (t, e = 1 / 0, r = mn) => r ? `/p/${ta(e)}/${t}` : `/${ta(e) === Xs[0] ? "m" : "d"}/${t}.webp`;
let _i = "";
var qv = /* @__PURE__ */ A('<span class="badge"> </span>'), Hv = /* @__PURE__ */ A('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), Yv = /* @__PURE__ */ A('<button class="link">Name people</button>'), Uv = /* @__PURE__ */ A('<button class="link">Clear</button>'), Wv = /* @__PURE__ */ A('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), Kv = /* @__PURE__ */ A('<span class="n"> </span>'), Gv = /* @__PURE__ */ A('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), Vv = /* @__PURE__ */ A('<p class="quiet svelte-19tg5h7"> </p>'), Xv = /* @__PURE__ */ A('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), Zv = /* @__PURE__ */ A('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function vu(t, e) {
  St(e, !0);
  let r = re(e, "dimensions", 19, () => []), a = re(e, "filters", 19, () => ({})), s = re(e, "onfilter", 3, () => {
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
    const [D, N] = [
      l[r()[z - 1]?.name],
      l[r()[z].name]
    ];
    return D !== void 0 && N !== void 0 && D !== N;
  };
  let c = /* @__PURE__ */ ne(Tt(_i)), d = /* @__PURE__ */ ne("");
  const u = (z) => a()[z] ?? [], h = /* @__PURE__ */ H(() => r().find((z) => z.name === n(c)) ?? r().find((z) => u(z.name).length > 0) ?? r().find(({ one: z, options: D }) => !z && D.length > 3) ?? // a list worth a look
  r()[0]), v = /* @__PURE__ */ H(() => n(d).trim().toLowerCase().split(/\s+/)), g = /* @__PURE__ */ H(() => (n(h)?.options ?? []).filter((z) => n(v).every((D) => z.label.toLowerCase().includes(D))));
  function y(z) {
    x(c, _i = z, !0), x(d, "");
  }
  function m(z) {
    z.key !== "Escape" || !n(d) || (z.preventDefault(), z.stopPropagation(), x(d, ""));
  }
  var b = Zv(), S = f(b);
  gt(S, 23, r, (z) => z.name, (z, D, N, Y) => {
    const C = /* @__PURE__ */ H(() => u(n(D).name).length);
    var L = Hv();
    let E;
    var O = f(L), I = f(O), W = p(O, 2);
    {
      var V = (xe) => {
        var G = qv(), X = f(G);
        q(() => B(X, n(C))), k(xe, G);
      };
      ee(W, (xe) => {
        n(C) && xe(V);
      });
    }
    q(
      (xe) => {
        E = qe(L, 1, "item kind svelte-19tg5h7", null, E, xe), de(L, "aria-selected", n(D) === n(h)), de(L, "data-current", n(D) === n(h)), B(I, n(D).title);
      },
      [
        () => ({
          here: n(D) === n(h),
          starts: i(n(N))
        })
      ]
    ), $("click", L, () => y(n(D).name)), k(z, L);
  });
  var M = p(S, 2);
  {
    var R = (z) => {
      var D = Xv(), N = f(D), Y = f(N), C = f(Y), L = p(Y, 2);
      {
        var E = (X) => {
          var K = Yv();
          $("click", K, () => location.assign("/people")), k(X, K);
        };
        ee(L, (X) => {
          n(h).name === "person" && !mn && X(E);
        });
      }
      var O = p(L, 2);
      {
        var I = (X) => {
          var K = Uv();
          $("click", K, () => s()(n(h).name, [])), k(X, K);
        }, W = /* @__PURE__ */ H(() => u(n(h).name).length);
        ee(O, (X) => {
          n(W) && X(I);
        });
      }
      var V = p(N, 2);
      {
        var xe = (X) => {
          var K = Wv();
          q(() => de(K, "aria-label", `Search ${n(h).title ?? ""}`)), $("keydown", K, m), ps(K, () => n(d), (_e) => x(d, _e)), k(X, K);
        };
        ee(V, (X) => {
          n(h).options.length > o && X(xe);
        });
      }
      var G = p(V, 2);
      gt(
        G,
        21,
        () => n(g),
        (X) => X.value,
        (X, K) => {
          const _e = /* @__PURE__ */ H(() => Fv(n(h), a(), n(K).value));
          var ce = Gv();
          let he;
          var ie = f(ce), te = p(ie, 2), Se = f(te), Ee = p(te, 2);
          {
            var ye = (ke) => {
              var Ie = Kv(), Be = f(Ie);
              q((fe) => B(Be, fe), [() => vt(n(K).count)]), k(ke, Ie);
            };
            ee(Ee, (ke) => {
              n(K).count !== null && ke(ye);
            });
          }
          q(() => {
            he = qe(ce, 1, "item", null, he, { on: n(_e) }), de(ce, "role", n(h).one ? "radio" : "checkbox"), de(ce, "aria-checked", n(_e)), de(ce, "title", n(K).label), qe(ie, 1, yo(n(h).one ? "tickmark" : "box")), B(Se, n(K).label);
          }), $("click", ce, () => s()(n(h).name, jv(n(h), a(), n(K).value))), k(X, ce);
        },
        (X) => {
          var K = Vv(), _e = f(K);
          q((ce) => B(_e, ce), [
            () => n(d) ? `Nothing matches “${n(d).trim()}”` : "Nothing here"
          ]), k(X, K);
        }
      ), q(() => {
        de(D, "aria-label", n(h).title), B(C, n(h).title), de(G, "role", n(h).one ? "radiogroup" : null), de(G, "aria-label", n(h).one ? n(h).title : null);
      }), k(z, D);
    };
    ee(M, (z) => {
      n(h) && z(R);
    });
  }
  k(t, b), Mt();
}
Ct(["click", "keydown"]);
const gu = "photolib.mix";
function Jv(t, e) {
  return t[e.name] ?? e.start;
}
function Qv(t, e, r) {
  const { [e.name]: a, ...s } = t;
  return r === e.start ? s : { ...s, [e.name]: r };
}
function pu(t) {
  return Object.keys(t).length > 0;
}
function $v(t, e) {
  const r = new Set(e.flatMap((a) => a.sliders.map((s) => s.name)));
  return Object.fromEntries(Object.entries(t).filter(([a]) => r.has(a)));
}
function eg(t) {
  const e = Object.keys(t).sort().map((r) => `${r}:${t[r]}`);
  return e.length ? e.join(",") : void 0;
}
function tg(t, e = Math.random) {
  const r = t.filter((s) => s.style), a = {};
  for (const s of t)
    s.name === "insta" && (a.insta = 0), s.name === "quality" && (a.quality = 100);
  for (let s = e() < 0.5 ? 2 : 3; s > 0 && r.length; s--) {
    const [o] = r.splice(Math.floor(e() * r.length), 1);
    a[o.name] = 40 + 5 * Math.floor(e() * 13);
  }
  return a;
}
function ng() {
  try {
    const t = JSON.parse(localStorage.getItem(gu) ?? "{}"), e = Object.entries(t ?? {}).filter(([, r]) => Number.isInteger(r));
    return Object.fromEntries(e);
  } catch {
    return {};
  }
}
function rg(t) {
  try {
    localStorage.setItem(gu, JSON.stringify(t));
  } catch {
  }
  return t;
}
var ag = /* @__PURE__ */ A('<button class="link">Reset</button>'), sg = /* @__PURE__ */ A('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), og = /* @__PURE__ */ A('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), lg = /* @__PURE__ */ A('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function mu(t, e) {
  St(e, !0);
  let r = re(e, "groups", 19, () => []), a = re(e, "mix", 19, () => ({})), s = re(e, "onmix", 3, () => {
  }), o = /* @__PURE__ */ ne(Tt({ ...a() }));
  const l = Qc((S) => s()(S), 220);
  Mf(() => l.now(Gl(n(o))));
  const i = /* @__PURE__ */ H(() => r().flatMap((S) => S.sliders));
  function c(S, M) {
    x(o, Qv(n(o), S, M), !0), l(Gl(n(o)));
  }
  function d(S) {
    x(o, S, !0), l.now(S);
  }
  var u = lg(), h = f(u), v = p(f(h), 2), g = p(v, 2);
  {
    var y = (S) => {
      var M = ag();
      $("click", M, () => d({})), k(S, M);
    }, m = /* @__PURE__ */ H(() => pu(n(o)));
    ee(g, (S) => {
      n(m) && S(y);
    });
  }
  var b = p(h, 2);
  gt(b, 21, r, (S) => S.title, (S, M) => {
    var R = og(), z = f(R), D = f(z), N = p(z, 2);
    gt(N, 17, () => n(M).sliders, (Y) => Y.name, (Y, C) => {
      const L = /* @__PURE__ */ H(() => Jv(n(o), n(C)));
      var E = sg();
      let O;
      var I = f(E), W = f(I), V = p(I, 2);
      let xe;
      var G = f(V);
      q(
        (X) => {
          de(E, "title", n(C).about), O = qe(E, 1, "svelte-1t49skv", null, O, { moved: n(C).name in n(o) }), B(W, n(C).label), xe = Dt(V, "", xe, { "--at": (n(L) + 100) / 200 }), Mr(G, n(L)), de(G, "aria-label", n(C).label), de(G, "aria-valuetext", X);
        },
        [
          () => n(L) === 0 ? "Not counted" : `${Math.abs(n(L))}% ${n(L) < 0 ? "less" : "more"}`
        ]
      ), $("input", G, (X) => c(n(C), X.currentTarget.valueAsNumber)), $("dblclick", G, () => c(n(C), n(C).start)), k(Y, E);
    }), q(() => B(D, n(M).title)), k(S, R);
  }), $("click", v, () => d(tg(n(i)))), k(t, u), Mt();
}
Ct(["click", "input", "dblclick"]);
var ig = /* @__PURE__ */ A('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function as(t, e) {
  St(e, !0);
  let r = re(e, "left", 3, 0), a = /* @__PURE__ */ ne(null);
  gn(() => {
    const i = n(a).querySelector('[data-item][data-current="true"]') ?? n(a).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = ig();
  let o;
  var l = f(s);
  Ss(l, () => e.children), wn(s, (i) => x(a, i), () => n(a)), nn(s, (i) => rn?.(i)), q(() => {
    de(s, "aria-label", e.label), o = Dt(s, "", o, { left: `${r() ?? ""}px`, width: `${e.width ?? ""}px` });
  }), $("keydown", s, function(...i) {
    Nl?.apply(this, i);
  }), nr(1, s, () => oo, () => ({ duration: 180 })), nr(2, s, () => oo, () => ({ duration: 110 })), k(t, s), Mt();
}
Ct(["keydown"]);
var cg = /* @__PURE__ */ A('<button role="radio" data-item=""> </button>'), ug = /* @__PURE__ */ A('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), dg = /* @__PURE__ */ A('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), fg = /* @__PURE__ */ A("<!> <!>", 1), hg = /* @__PURE__ */ A('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), vg = /* @__PURE__ */ A('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function bu(t, e) {
  St(e, !0);
  let r = re(e, "offered", 3, null), a = re(e, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = re(e, "none", 3, !1), o = re(e, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ H(() => r()?.levels ?? []), i = /* @__PURE__ */ H(() => e.stacking.level ?? r()?.default);
  let c = /* @__PURE__ */ ne(null);
  function d(R) {
    const z = { ...e.stacking, ...R };
    a().photos > 0 ? x(c, z, !0) : o()(z);
  }
  function u(R) {
    R !== n(i) && d({ level: R === r().default ? null : R });
  }
  var h = vg(), v = f(h), g = p(f(v), 2);
  let y;
  var m = p(v, 2);
  {
    var b = (R) => {
      var z = fg(), D = Xe(z);
      {
        var N = (L) => {
          var E = ug(), O = p(f(E), 2);
          gt(O, 21, () => n(l), (V) => V.value, (V, xe) => {
            var G = cg();
            let X;
            var K = f(G);
            q(() => {
              X = qe(G, 1, "segment", null, X, { on: n(xe).value === n(i) }), de(G, "aria-checked", n(xe).value === n(i)), B(K, n(xe).label);
            }), $("click", G, () => u(n(xe).value)), k(V, G);
          });
          var I = p(O, 2), W = f(I);
          q((V) => B(W, V), [
            () => n(l).find((V) => V.value === n(i))?.hint ?? ""
          ]), k(L, E);
        };
        ee(D, (L) => {
          n(l).length && L(N);
        });
      }
      var Y = p(D, 2);
      {
        var C = (L) => {
          var E = dg();
          k(L, E);
        };
        ee(Y, (L) => {
          s() && L(C);
        });
      }
      k(R, z);
    };
    ee(m, (R) => {
      e.stacking.on && R(b);
    });
  }
  var S = p(m, 2);
  {
    var M = (R) => {
      var z = hg(), D = f(z), N = f(D), Y = p(D, 2), C = f(Y), L = p(C, 2);
      q(
        (E) => B(N, `This clears your selection of ${E ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => vt(a().photos)]
      ), $("click", C, () => x(c, null)), $("click", L, () => {
        const E = n(c);
        x(c, null), o()(E);
      }), k(R, z);
    };
    ee(S, (R) => {
      n(c) && R(M);
    });
  }
  q(() => {
    de(v, "aria-checked", e.stacking.on), y = qe(g, 1, "switch", null, y, { on: e.stacking.on });
  }), $("click", v, () => d({ on: !e.stacking.on })), k(t, h), Mt();
}
Ct(["click"]);
const tn = 4, Ha = 220, _u = 380, uo = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, wi = 384, gg = 0.9;
function pg(t, e, r, a) {
  return t.w && t.h && Math.max(t.w, t.h) <= wi ? !1 : Math.max(e, r) * a >= wi * gg;
}
const mg = 3;
function wu(t, e) {
  const r = (e.m?.length ?? 1) - 1;
  return (uo[t]?.steps.slice(0, Math.max(0, r)) ?? []).reduce((s, o) => s + o, 0);
}
function So(t) {
  return !t.w || !t.h || t.w <= 0 || t.h <= 0 ? 1 : Math.min(Math.max(t.w / t.h, 0.2), 5);
}
const Bl = 28, gl = 34, bg = 24, fo = 28, yu = 14, yi = 6, _g = 2, wg = 0.375, yg = 0.95, xg = 2e-3, kg = 0.01, Sg = 0.12, Mg = 960, Eg = 0.02, Tg = 800, Ag = 640, Rg = 1.5, Pg = 3, ql = 8;
function Tr(t, e, r) {
  let a = t[e].d ?? "";
  for (let s = e + 1; r && s <= e + ql && s < t.length; s++) {
    const o = t[s].d ?? "";
    (r === "newest" ? o > a : o < a) && (a = o);
  }
  return a || null;
}
const xi = 2 ** 20;
function zg(t, e, r, a, s, o) {
  const l = new Float64Array(t.length - e + 1), i = new Float64Array(l.length), c = new Int32Array(l.length);
  let d = s && e > 0 ? Tr(t, e - 1, s) : void 0;
  for (let h = e; h < t.length; h++) {
    const v = Math.round(So(t[h]) * xi) / xi, g = s ? Tr(t, h, s) : d;
    l[h - e + 1] = l[h - e] + v, i[h - e + 1] = i[h - e] + v * wu(a, t[h]), c[h - e + 1] = c[h - e] + (g === d ? 0 : 1), d = g;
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
      const g = u(h + 1, v), y = o ? (fo + tn) * u(h, v) + yu * g : (Bl - tn) * g;
      return (r - tn * (v - h - 1) - y + i[v - e] - i[h - e]) / (l[v - e] - l[h - e]);
    }
  };
}
function Cg(t, e, r, a, s, { fill: o, starts: l, started: i }) {
  const c = e - t, d = new Uint8Array(c);
  for (let m = t, b; m < e; m = b) {
    for (b = m + 1; b < e && !l(b); ) b++;
    (s || !l(m) || o(m, b) < r * yg) && d.fill(1, m - t, b - t);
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
      let D = 0;
      if (R > r) {
        const Y = xg + (b ? kg : Sg) * (1 - r / R);
        m === e && !a ? z = 0 : !s && Y < z && ([z, D] = [Y, 1]);
      }
      s && !l(M) && i(M + 1, m) && (z += Eg);
      const N = h[M - t] + z;
      N < h[m - t] && (h[m - t] = N, v[m - t] = M, g[m - t] = D);
    }
  }
  const y = [];
  for (let m = e; m > t; m = y[0].from) {
    const b = v[m - t];
    y.unshift({ from: b, to: m, height: o(b, m), short: g[m - t] === 1 });
  }
  return y;
}
function Og(t, e, r, a, s, o, l, i, c) {
  const d = a || !l ? t.length : t.length - ql, u = zg(t, e, r, o, l, i), h = r <= Ag && c >= _u, v = h ? r * Rg : c / (1 + wg * c / r), g = h ? r * Pg : Tg, y = r <= Mg;
  let m = e, b = e;
  for (; m < d; ) {
    for (; b < d && u.wide(m, b) * v < r * yi; ) b++;
    const S = u.wide(m, b) * v < r * yi;
    if (S && !a) break;
    const M = Cg(m, b, v, S, y, u);
    S || (M.length = Math.max(1, M.length - _g));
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
  return Og(e, r, a, s, (v, g, y, m = !1) => {
    const b = [];
    for (let M = v; l && M < g; M++) {
      const R = Tr(e, M, l), z = M > 0 ? Tr(e, M - 1, l) : void 0;
      R !== z && b.push({ at: M, day: R, month: z === void 0 || R?.slice(0, 7) !== z?.slice(0, 7) });
    }
    const S = b.length && !i ? gl + (v > 0 ? bg : 0) : 0;
    t.push({ top: u + S, height: y, from: v, to: g, lead: S, loose: m, days: b, beside: i }), u += S + y + tn;
  }, o, l, i, c);
}
function Pr(t, e, r, a) {
  const s = [];
  let o = 0;
  for (let l = t.from; l < t.to; l++) {
    t.days?.some((u) => u.at === l) && (t.beside ? o += fo + tn + (l > t.from ? yu : 0) : l > t.from && (o += Bl - tn));
    const i = wu(a, e[l]), c = Math.round(So(e[l]) * (t.height - i)), d = l === t.to - 1 && !t.loose && o + c > r * 0.8 ? r - o : c;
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
function Lg(t, e) {
  const r = (t.m ?? []).filter((a) => a.id !== t.id);
  return r.length <= e ? r : Array.from({ length: e }, (a, s) => r[Math.floor((s + 0.5) * r.length / e)]);
}
function pl(t, e) {
  return uo[t] ? Lg(e, uo[t].steps.length) : [];
}
function Hl(t, e, r, a) {
  const { steps: s, lean: o } = uo[t], l = Math.min(o, r * 0.1 / s.reduce((c, d) => c + d, 0));
  let i = 0;
  return s.slice(0, e).map((c, d) => {
    i += c;
    const u = 1 - 2 * i * l / r, h = (v) => ({ y: -v - a * (1 - u) / 2, s: u });
    return { rest: h(i), open: h(i + mg * (d + 1) / e) };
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
const Fa = [95, 125, 165, Ha, 290, _u], Yl = Fa.flatMap((t, e) => e ? [Math.round(Math.sqrt(Fa[e - 1] * t)), t] : [t]);
function Pa(t) {
  const e = (r) => Math.abs(Math.log(r / t));
  return Yl.reduce((r, a) => e(a) < e(r) ? a : r);
}
const ms = Fa[0], Ul = Fa[Fa.length - 1], xu = "photos.zoom";
function hs(t, e, r = Fa) {
  const a = Pa(t);
  return (e > 0 ? r.find((s) => s > a) : r.filter((s) => s < a).at(-1)) ?? null;
}
function ku(t) {
  return 100 * Math.log(t / ms) / Math.log(Ul / ms);
}
function Su(t) {
  return Math.round(ms * (Ul / ms) ** (t / 100));
}
function Ng() {
  const t = Number(localStorage.getItem(xu));
  return t >= ms && t <= Ul ? t : Ha;
}
function Ig(t) {
  return localStorage.setItem(xu, String(t)), t;
}
var Dg = /* @__PURE__ */ A('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), Fg = /* @__PURE__ */ A('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function ki(t, e) {
  St(e, !0);
  const r = (h, v = zt, g = zt, y = zt, m = zt, b = zt, S = zt, M = zt, R = zt) => {
    const z = /* @__PURE__ */ H(() => hs(e.size, v()));
    var D = Dg(), N = f(D), Y = f(N);
    q(() => {
      de(D, "title", y()), de(D, "aria-label", g()), de(D, "aria-disabled", n(z) === null), de(Y, "x", m()), de(Y, "y", b()), de(Y, "width", S()), de(Y, "height", M()), de(Y, "rx", R());
    }), $("click", D, () => n(z) !== null && e.onzoom(n(z))), k(h, D);
  }, a = /* @__PURE__ */ H(() => ku(e.size));
  function s(h) {
    const v = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[h.key];
    if (!v) return;
    h.preventDefault();
    const g = hs(e.size, v, Yl);
    g !== null && e.onzoom(g);
  }
  var o = Fg(), l = f(o);
  r(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = p(l, 2);
  let c;
  var d = p(f(i), 6), u = p(i, 2);
  r(u, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), q(
    (h) => {
      c = Dt(i, "", c, { "--at": n(a) / 100 }), de(d, "aria-valuetext", `${h ?? ""} pixels tall`), Mr(d, n(a));
    },
    [() => Pa(e.size)]
  ), $("keydown", d, s), $("input", d, (h) => e.onzoom(Su(h.currentTarget.valueAsNumber))), k(t, o), Mt();
}
Ct(["click", "keydown", "input"]);
var jg = /* @__PURE__ */ A('<span class="badge"> </span>'), Bg = /* @__PURE__ */ A("Filters<!>", 1), qg = /* @__PURE__ */ A('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), Hg = /* @__PURE__ */ A('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Yg = /* @__PURE__ */ A('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), Ug = /* @__PURE__ */ A('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Wg = /* @__PURE__ */ A('<button class="link svelte-zne36e">Clear all</button>'), Kg = /* @__PURE__ */ A("<div><!> <!></div>"), Gg = /* @__PURE__ */ A('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), Vg = /* @__PURE__ */ A('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Xg = /* @__PURE__ */ A('<button role="radio" data-item=""> </button>'), Zg = /* @__PURE__ */ A('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), Jg = /* @__PURE__ */ A('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), Qg = /* @__PURE__ */ A('<button class="item" data-item=""><span class="name">Sign out</span></button>'), $g = /* @__PURE__ */ A('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button>', 1), ep = /* @__PURE__ */ A('<div class="sorts svelte-zne36e" data-col=""><!></div>'), tp = /* @__PURE__ */ A('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), np = /* @__PURE__ */ A('<button class="menu go">Stack these</button>'), rp = /* @__PURE__ */ A('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), ap = /* @__PURE__ */ A('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), sp = /* @__PURE__ */ A('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), op = /* @__PURE__ */ A('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function lp(t, e) {
  St(e, !0);
  const r = (Z, ve = zt, Ue) => {
    let Je = /* @__PURE__ */ ws(() => wl(Ue?.(), !1));
    var nt = qg();
    let Ne;
    var Fe = f(nt);
    {
      var We = (ct) => {
        var mt = Jt();
        q(() => B(mt, n(Ee))), k(ct, mt);
      }, He = (ct) => {
        var mt = Jt("Style");
        k(ct, mt);
      }, lt = (ct) => {
        var mt = Bg(), Lt = p(Xe(mt));
        {
          var Nt = (Ft) => {
            var Wt = jg(), me = f(Wt);
            q(() => B(me, n(ye))), k(Ft, Wt);
          };
          ee(Lt, (Ft) => {
            n(ye) && Ft(Nt);
          });
        }
        k(ct, mt);
      }, bt = (ct) => {
        var mt = Jt();
        q(() => B(mt, i().on ? "Stacks" : "Stacks off")), k(ct, mt);
      };
      ee(Fe, (ct) => {
        ve() === "sort" ? ct(We) : ve() === "mix" ? ct(He, 1) : ve() === "filters" ? ct(lt, 2) : ct(bt, -1);
      });
    }
    q(() => {
      Ne = qe(nt, 1, "menu svelte-zne36e", null, Ne, { open: n(X) === ve(), on: n(Je) }), de(nt, "aria-expanded", n(X) === ve());
    }), $("click", nt, (ct) => Qe(ve(), ct)), k(Z, nt);
  };
  let a = re(e, "facets", 3, null), s = re(e, "filters", 19, () => ({})), o = re(e, "sort", 3, "newest"), l = re(e, "dates", 3, null), i = re(e, "stacking", 19, () => ({ on: !1, level: null })), c = re(e, "total", 3, null), d = re(e, "tiles", 3, null), u = re(e, "stacked", 3, null), h = re(e, "loading", 3, !1), v = re(e, "day", 3, null), g = re(e, "selecting", 3, !1), y = re(e, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), m = re(e, "onfilter", 3, () => {
  }), b = re(e, "onsort", 3, () => {
  }), S = re(e, "mixes", 3, null), M = re(e, "mix", 19, () => ({})), R = re(e, "onmix", 3, () => {
  }), z = re(e, "ondates", 3, () => {
  }), D = re(e, "onstack", 3, () => {
  }), N = re(e, "onzoom", 3, () => {
  }), Y = re(e, "onclear", 3, () => {
  }), C = re(e, "onday", 3, () => {
  }), L = re(e, "onleaveday", 3, () => {
  }), E = re(e, "onselecting", 3, () => {
  }), O = re(e, "oncopy", 3, () => {
  }), I = re(e, "ondeselect", 3, () => {
  }), W = re(e, "onstackthese", 3, null), V = re(e, "fixing", 3, !1), xe = re(e, "ontriage", 3, () => {
  }), G = re(e, "onsignout", 3, null), X = /* @__PURE__ */ ne(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more"
  ), K = /* @__PURE__ */ ne(null), _e = /* @__PURE__ */ ne(0), ce = /* @__PURE__ */ ne(null);
  const he = /* @__PURE__ */ H(() => d() ?? c()), ie = /* @__PURE__ */ H(() => i().on ? u() ?? 0 : 0), te = /* @__PURE__ */ H(() => fu(a(), s())), Se = /* @__PURE__ */ H(() => a()?.sorts ?? []), Ee = /* @__PURE__ */ H(() => n(Se).find((Z) => Z.value === o())?.label ?? o()), ye = /* @__PURE__ */ H(() => Object.values(s()).reduce((Z, ve) => Z + ve.length, 0)), ke = /* @__PURE__ */ H(() => hu(n(te), s()));
  function Ie(Z) {
    m()(Z.dimension, s()[Z.dimension].filter((ve) => ve !== Z.value));
  }
  let Be = /* @__PURE__ */ ne(!1);
  const fe = /* @__PURE__ */ H(() => n(X) === "filters" ? n(Be) : n(ke).length > 0), Te = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, le = /* @__PURE__ */ H(() => Math.min(Te[n(X)] ?? 0, n(_e))), pe = /* @__PURE__ */ H(() => Math.max(0, Math.min((n(ce)?.offsetLeft ?? 0) - 13, n(_e) - n(le))));
  function Qe(Z, ve) {
    x(ce, ve.currentTarget, !0), x(Be, n(ke).length > 0), x(X, n(X) === Z ? "" : Z, !0);
  }
  function ft() {
    x(X, ""), n(ce)?.focus({ preventScroll: !0 });
  }
  function ze(Z) {
    Z.key === "Escape" && n(X) && ft();
  }
  function Re(Z) {
    n(X) && !Z.target.closest(".popover, [aria-haspopup]") && x(X, "");
  }
  function Ze(Z) {
    n(X) && !Z.target.closest(".popover, [aria-haspopup]") && x(X, "");
  }
  Pt(() => {
    v()?.day, x(X, "");
  }), gn(() => {
    const Z = new ResizeObserver(([ve]) => {
      const Ue = Math.round(ve.borderBoxSize?.[0]?.blockSize ?? ve.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Ue + "px");
    });
    return Z.observe(n(K)), () => {
      Z.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var $e = op();
  At("keydown", Qt, ze), At("pointerdown", Qt, Re), At("focusin", Qt, Ze);
  var rt = Xe($e), ot = f(rt), _t = f(ot);
  let Le;
  var Ge = f(_t), tt = f(Ge), ut = f(tt), at = p(tt, 2), De = f(at), ht = p(at, 2);
  {
    var pt = (Z) => {
      var ve = Hg(), Ue = p(Xe(ve), 2), Je = f(Ue), nt = p(Ue, 2), Ne = f(nt);
      q(
        (Fe) => {
          B(Je, Fe), B(Ne, n(ie) === 1 ? "stack" : "stacks");
        },
        [() => vt(n(ie))]
      ), k(Z, ve);
    };
    ee(ht, (Z) => {
      n(ie) && Z(pt);
    });
  }
  nn(_t, (Z) => rn?.(Z));
  var Ot = p(ot, 2), Q = f(Ot);
  let se;
  var Pe = f(Q);
  {
    var Ae = (Z) => {
      var ve = Yg(), Ue = Xe(ve), Je = f(Ue), nt = p(Ue, 2), Ne = f(nt), Fe = p(Ne, 2), We = f(Fe), He = p(Fe, 2), lt = p(nt, 2), bt = f(lt);
      r(bt, () => "stacks", () => !i().on);
      var ct = p(bt, 2);
      ki(ct, {
        get size() {
          return e.size;
        },
        get onzoom() {
          return N();
        }
      });
      var mt = p(ct, 2);
      vl(mt, {}), q(
        (Lt, Nt, Ft) => {
          de(Ne, "title", Lt), Ne.disabled = !v().previous, B(We, Nt), de(He, "title", Ft), He.disabled = !v().next;
        },
        [
          () => v().previous ? Rr(v().previous) : "No earlier photos",
          () => Rr(v().day),
          () => v().next ? Rr(v().next) : "No later photos"
        ]
      ), $("click", Je, () => L()()), $("click", Ne, () => C()(v().previous)), $("click", He, () => C()(v().next)), k(Z, ve);
    }, st = (Z) => {
      var ve = Gg(), Ue = Xe(ve), Je = f(Ue);
      r(Je, () => "sort");
      var nt = p(Je, 2);
      {
        var Ne = (me) => {
          {
            let je = /* @__PURE__ */ H(() => pu(M()));
            r(me, () => "mix", () => n(je));
          }
        };
        ee(nt, (me) => {
          S() && me(Ne);
        });
      }
      var Fe = p(nt, 2);
      r(Fe, () => "filters", () => n(ye) > 0);
      var We = p(Fe, 2);
      r(We, () => "stacks", () => !i().on);
      var He = p(We, 2);
      let lt;
      var bt = p(He, 2);
      {
        var ct = (me) => {
          var je = Kg();
          let Ke;
          var wt = f(je);
          gt(wt, 17, () => n(ke), (jt) => jt.dimension + " " + jt.value, (jt, Yt) => {
            var yn = Ug(), vr = f(yn), rr = f(vr);
            q(() => {
              de(yn, "title", `${n(Yt).title ?? ""}: ${n(Yt).label ?? ""}`), de(yn, "aria-label", `Remove ${n(Yt).title ?? ""}: ${n(Yt).label ?? ""}`), B(rr, n(Yt).label);
            }), $("click", yn, () => Ie(n(Yt))), k(jt, yn);
          });
          var Ht = p(wt, 2);
          {
            var Kt = (jt) => {
              var Yt = Wg();
              $("click", Yt, () => Y()()), k(jt, Yt);
            };
            ee(Ht, (jt) => {
              n(ke).length > 1 && jt(Kt);
            });
          }
          q(() => Ke = qe(je, 1, "chips svelte-zne36e", null, Ke, { waiting: !n(fe) })), k(me, je);
        };
        ee(bt, (me) => {
          (n(ke).length || n(fe)) && me(ct);
        });
      }
      var mt = p(Ue, 2), Lt = f(mt);
      ki(Lt, {
        get size() {
          return e.size;
        },
        get onzoom() {
          return N();
        }
      });
      var Nt = p(Lt, 2);
      vl(Nt, {});
      var Ft = p(Nt, 2);
      let Wt;
      q(() => {
        lt = qe(He, 1, "menu svelte-zne36e", null, lt, { on: g() }), de(He, "aria-checked", g()), Wt = qe(Ft, 1, "menu round svelte-zne36e", null, Wt, { open: n(X) === "more" }), de(Ft, "aria-expanded", n(X) === "more");
      }), $("click", He, () => E()(!g())), $("click", Ft, (me) => Qe("more", me)), k(Z, ve);
    };
    ee(Pe, (Z) => {
      v() ? Z(Ae) : Z(st, -1);
    });
  }
  nn(Q, (Z) => rn?.(Z));
  var it = p(Q, 2);
  {
    var et = (Z) => {
      as(Z, {
        label: "Sort",
        get left() {
          return n(pe);
        },
        get width() {
          return n(le);
        },
        children: (ve, Ue) => {
          var Je = Jg(), nt = Xe(Je);
          gt(nt, 23, () => n(Se), (We) => We.value, (We, He, lt) => {
            var bt = Vg();
            let ct;
            var mt = f(bt), Lt = f(mt);
            q(() => {
              ct = qe(bt, 1, "item svelte-zne36e", null, ct, {
                pair: n(lt) > 0 && n(lt) % 2 === 0,
                on: n(He).value === o()
              }), de(bt, "aria-checked", n(He).value === o()), de(bt, "data-current", n(He).value === o()), B(Lt, n(He).label);
            }), $("click", bt, () => {
              b()(n(He).value), ft();
            }), k(We, bt);
          });
          var Ne = p(nt, 2);
          {
            var Fe = (We) => {
              var He = Zg(), lt = p(f(He), 2);
              gt(lt, 21, () => Cl, (bt) => bt.value, (bt, ct) => {
                var mt = Xg();
                let Lt;
                var Nt = f(mt);
                q(() => {
                  Lt = qe(mt, 1, "segment", null, Lt, { on: n(ct).value === l() }), de(mt, "aria-checked", n(ct).value === l()), B(Nt, n(ct).label);
                }), $("click", mt, () => z()(n(ct).value)), k(bt, mt);
              }), k(We, He);
            };
            ee(Ne, (We) => {
              l() !== null && We(Fe);
            });
          }
          k(ve, Je);
        },
        $$slots: { default: !0 }
      });
    }, U = (Z) => {
      as(Z, {
        label: "Style",
        get left() {
          return n(pe);
        },
        get width() {
          return n(le);
        },
        children: (ve, Ue) => {
          mu(ve, {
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
    }, be = (Z) => {
      as(Z, {
        label: "Filters",
        get left() {
          return n(pe);
        },
        get width() {
          return n(le);
        },
        children: (ve, Ue) => {
          vu(ve, {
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
    }, Ce = (Z) => {
      as(Z, {
        label: "Stacks",
        get left() {
          return n(pe);
        },
        get width() {
          return n(le);
        },
        children: (ve, Ue) => {
          {
            let Je = /* @__PURE__ */ H(() => a()?.stacking), nt = /* @__PURE__ */ H(() => !h() && c() !== null && c() === d());
            bu(ve, {
              get stacking() {
                return i();
              },
              get offered() {
                return n(Je);
              },
              get selected() {
                return y();
              },
              get none() {
                return n(nt);
              },
              get onstack() {
                return D();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, ae = (Z) => {
      as(Z, {
        label: "More",
        get left() {
          return n(pe);
        },
        get width() {
          return n(le);
        },
        children: (ve, Ue) => {
          var Je = ep(), nt = f(Je);
          {
            var Ne = (We) => {
              var He = Qg();
              $("click", He, () => G()()), k(We, He);
            }, Fe = (We) => {
              var He = $g(), lt = Xe(He), bt = p(lt, 2), ct = p(bt, 2);
              $("click", lt, () => location.assign("/add")), $("click", bt, () => location.assign("/people")), $("click", ct, () => xe()()), k(We, He);
            };
            ee(nt, (We) => {
              G() ? We(Ne) : We(Fe, -1);
            });
          }
          k(ve, Je);
        },
        $$slots: { default: !0 }
      });
    };
    ee(it, (Z) => {
      n(X) === "sort" ? Z(et) : n(X) === "mix" && S() ? Z(U, 1) : n(X) === "filters" ? Z(be, 2) : n(X) === "stacks" ? Z(Ce, 3) : n(X) === "more" && Z(ae, 4);
    });
  }
  wn(rt, (Z) => x(K, Z), () => n(K));
  var ge = p(rt, 2);
  {
    var we = (Z) => {
      var ve = sp(), Ue = f(ve);
      {
        var Je = (Ne) => {
          var Fe = rp(), We = Xe(Fe), He = f(We), lt = f(He), bt = p(He, 2), ct = f(bt), mt = p(bt, 2);
          {
            var Lt = (je) => {
              var Ke = tp(), wt = p(Xe(Ke), 2), Ht = f(wt), Kt = p(wt, 2), jt = f(Kt);
              q(
                (Yt) => {
                  B(Ht, Yt), B(jt, y().stacks === 1 ? "stack" : "stacks");
                },
                [() => vt(y().stacks)]
              ), k(je, Ke);
            };
            ee(mt, (je) => {
              y().stacks && je(Lt);
            });
          }
          var Nt = p(We, 2);
          {
            var Ft = (je) => {
              var Ke = np();
              q(() => Ke.disabled = V()), $("click", Ke, () => W()()), k(je, Ke);
            };
            ee(Nt, (je) => {
              W() && je(Ft);
            });
          }
          var Wt = p(Nt, 2), me = p(Wt, 2);
          q(
            (je) => {
              B(lt, je), B(ct, y().photos === 1 ? "photo" : "photos");
            },
            [() => vt(y().photos)]
          ), $("click", Wt, () => O()()), $("click", me, () => I()()), k(Ne, Fe);
        }, nt = (Ne) => {
          var Fe = ap(), We = p(Xe(Fe), 2);
          $("click", We, () => E()(!1)), k(Ne, Fe);
        };
        ee(Ue, (Ne) => {
          y().photos ? Ne(Je) : Ne(nt, -1);
        });
      }
      nn(ve, (Ne) => rn?.(Ne)), nr(1, ve, () => lo, () => ({ duration: 180 })), nr(2, ve, () => lo, () => ({ duration: 120 })), k(Z, ve);
    };
    ee(ge, (Z) => {
      g() && !v() && Z(we);
    });
  }
  q(
    (Z) => {
      Le = qe(_t, 1, "glass lifts tally svelte-zne36e", null, Le, { paired: i().on, loading: h() }), de(_t, "aria-busy", h()), B(ut, Z), B(De, n(he) === 1 ? "photo" : "photos"), se = qe(Q, 1, "glass lifts bar svelte-zne36e", null, se, { chipped: n(fe) });
    },
    [() => n(he) === null ? "…" : vt(n(he))]
  ), Kr(Ot, "clientWidth", (Z) => x(_e, Z)), k(t, $e), Mt();
}
Ct(["click"]);
function ip(t) {
  const e = t - 1;
  return e * e * e + 1;
}
function cp(t, { delay: e = 0, duration: r = 400, easing: a = ip, axis: s = "y" } = {}) {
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
var up = /* @__PURE__ */ zn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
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
  var a = up(), s = f(a);
  q(() => de(s, "d", r[e.name])), k(t, a);
}
var dp = /* @__PURE__ */ A('<div role="dialog" tabindex="-1"><!></div>');
function ss(t, e) {
  St(e, !0);
  let r = re(e, "slim", 3, !1), a = /* @__PURE__ */ ne(null);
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
  var o = dp();
  let l;
  var i = f(o);
  Ss(i, () => e.children), wn(o, (c) => x(a, c), () => n(a)), nn(o, (c) => rn?.(c)), q(() => {
    l = qe(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: r() }), de(o, "aria-label", e.label);
  }), $("keydown", o, function(...c) {
    Nl?.apply(this, c);
  }), nr(1, o, () => s, () => ({ duration: 240 })), nr(2, o, () => s, () => ({ duration: 120 })), k(t, o), Mt();
}
Ct(["keydown"]);
var fp = /* @__PURE__ */ A('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function hp(t, e) {
  St(e, !0);
  let r = /* @__PURE__ */ ne(!1);
  const a = /* @__PURE__ */ H(() => ku(e.size) / 100);
  function s(m) {
    const b = hs(e.size, m);
    b !== null && e.onzoom(b);
  }
  function o(m) {
    const b = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[m.key];
    b && (m.preventDefault(), m.stopPropagation(), s(b));
  }
  var l = fp();
  let i, c;
  var d = f(l), u = f(d);
  bs(u, { name: "smaller" });
  var h = p(d, 2), v = p(f(h), 4), g = p(h, 2), y = f(g);
  bs(y, { name: "larger" }), q(
    (m, b) => {
      i = qe(l, 1, "zoom svelte-ta6yz", null, i, { held: n(r) }), c = Dt(l, "", c, { "--at": n(a) }), d.disabled = m, de(v, "aria-valuetext", `${e.size ?? ""} pixels tall`), Mr(v, n(a) * 100), g.disabled = b;
    },
    [
      () => hs(e.size, -1) === null,
      () => hs(e.size, 1) === null
    ]
  ), $("click", d, () => s(-1)), $("input", v, (m) => e.onzoom(Su(m.currentTarget.valueAsNumber))), $("keydown", v, o), $("pointerdown", v, () => x(r, !0)), $("pointerup", v, () => x(r, !1)), At("pointercancel", v, () => x(r, !1)), $("change", v, () => x(r, !1)), $("click", g, () => s(1)), k(t, l), Mt();
}
Ct([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const ya = (t, e = zt, r = zt, a = zt, s) => {
  let o = /* @__PURE__ */ ws(() => wl(s?.(), !1));
  var l = pp(), i = f(l);
  bs(i, {
    get name() {
      return e();
    }
  }), q(() => {
    de(l, "aria-label", r()), l.disabled = n(o);
  }), $("click", l, function(...c) {
    a()?.apply(this, c);
  }), k(t, l);
}, Si = (t, e = zt, r = zt, a = zt, s = zt) => {
  var o = _p();
  gt(o, 21, r, (l) => l.value, (l, i) => {
    var c = bp();
    let d;
    var u = f(c);
    q(() => {
      d = qe(c, 1, "segment svelte-cmxzsd", null, d, { on: n(i).value === a() }), de(c, "aria-checked", n(i).value === a()), B(u, n(i).label);
    }), $("click", c, () => s()(n(i).value)), k(l, c);
  }), q(() => de(o, "aria-label", e())), k(t, o);
};
var vp = /* @__PURE__ */ A('<span class="badge svelte-cmxzsd"> </span>'), gp = /* @__PURE__ */ A('<button aria-haspopup="dialog"><!> <!></button>'), pp = /* @__PURE__ */ A('<button class="tool svelte-cmxzsd"><!></button>'), mp = /* @__PURE__ */ A("<!> <!> <!>", 1), bp = /* @__PURE__ */ A('<button role="radio" data-item=""> </button>'), _p = /* @__PURE__ */ A('<div class="segments" role="radiogroup" data-row=""></div>'), wp = /* @__PURE__ */ A('<button aria-label="Sign out"><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd">Sign out</span></span></button>'), yp = /* @__PURE__ */ A('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), xp = /* @__PURE__ */ A('<div class="chips svelte-cmxzsd"></div>'), kp = /* @__PURE__ */ A('<small class="svelte-cmxzsd"> </small>'), Sp = /* @__PURE__ */ A('<strong class="svelte-cmxzsd"> </strong> <!>', 1), Mp = /* @__PURE__ */ A('<strong class="svelte-cmxzsd">Tap photos</strong>'), Ep = /* @__PURE__ */ A('<button class="word go svelte-cmxzsd">Stack</button>'), Tp = /* @__PURE__ */ A('<button class="word svelte-cmxzsd">Copy ids</button> <!>', 1), Ap = /* @__PURE__ */ A('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), Rp = /* @__PURE__ */ A("<!> <!> <!> <!>", 1), Pp = /* @__PURE__ */ A("<!> <!> <!> <!> <!>", 1), zp = /* @__PURE__ */ A('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), Cp = /* @__PURE__ */ A('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), Op = /* @__PURE__ */ A('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Lp = /* @__PURE__ */ A('<section class="svelte-cmxzsd"><!></section>'), Np = /* @__PURE__ */ A('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), Ip = /* @__PURE__ */ A('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), Dp = /* @__PURE__ */ A('<div class="styles svelte-cmxzsd"><!></div>'), Fp = /* @__PURE__ */ A('<div class="stacks svelte-cmxzsd"><!></div>'), jp = /* @__PURE__ */ A('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function Bp(t, e) {
  St(e, !0);
  const r = (ae, ge = zt, we = zt, Z = zt, ve) => {
    let Ue = /* @__PURE__ */ ws(() => wl(ve?.(), 0));
    var Je = gp();
    let nt;
    var Ne = f(Je);
    bs(Ne, {
      get name() {
        return we();
      }
    });
    var Fe = p(Ne, 2);
    {
      var We = (He) => {
        var lt = vp(), bt = f(lt);
        q(() => B(bt, n(Ue))), k(He, lt);
      };
      ee(Fe, (He) => {
        n(Ue) && He(We);
      });
    }
    q(() => {
      nt = qe(Je, 1, "tool svelte-cmxzsd", null, nt, { on: n(G) === ge() }), de(Je, "aria-label", Z()), de(Je, "aria-expanded", n(G) === ge());
    }), $("click", Je, (He) => Qe(ge(), He)), k(ae, Je);
  }, a = (ae) => {
    var ge = mp(), we = Xe(ge);
    r(we, () => "stacks", () => "stacks", () => "Stacks");
    var Z = p(we, 2);
    r(Z, () => "zoom", () => "zoom", () => "Zoom");
    var ve = p(Z, 2);
    ya(ve, () => n(ce) === "dark" ? "sun" : "moon", () => n(ce) === "dark" ? "White background" : "Black background", () => () => x(ce, Dl(n(ce) === "dark" ? "light" : "dark"), !0)), k(ae, ge);
  };
  let s = re(e, "facets", 3, null), o = re(e, "filters", 19, () => ({})), l = re(e, "sort", 3, "newest"), i = re(e, "dates", 3, null), c = re(e, "stacking", 19, () => ({ on: !1, level: null })), d = re(e, "total", 3, null), u = re(e, "tiles", 3, null), h = re(e, "stacked", 3, null), v = re(e, "loading", 3, !1), g = re(e, "day", 3, null), y = re(e, "selecting", 3, !1), m = re(e, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), b = re(e, "onfilter", 3, () => {
  }), S = re(e, "onsort", 3, () => {
  }), M = re(e, "mixes", 3, null), R = re(e, "mix", 19, () => ({})), z = re(e, "onmix", 3, () => {
  }), D = re(e, "ondates", 3, () => {
  }), N = re(e, "onstack", 3, () => {
  }), Y = re(e, "onzoom", 3, () => {
  }), C = re(e, "onclear", 3, () => {
  }), L = re(e, "onday", 3, () => {
  }), E = re(e, "onleaveday", 3, () => {
  }), O = re(e, "onselecting", 3, () => {
  }), I = re(e, "oncopy", 3, () => {
  }), W = re(e, "onstackthese", 3, null), V = re(e, "fixing", 3, !1), xe = re(
    e,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), G = /* @__PURE__ */ ne(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom"
  ), X = /* @__PURE__ */ ne(0), K = null, _e = /* @__PURE__ */ ne(null), ce = /* @__PURE__ */ ne(Tt(Il())), he = /* @__PURE__ */ ne(
    !1
    // the corner's icon has opened into its words
  );
  const ie = /* @__PURE__ */ H(() => u() ?? d()), te = /* @__PURE__ */ H(() => c().on ? h() ?? 0 : 0), Se = /* @__PURE__ */ H(() => fu(s(), o())), Ee = /* @__PURE__ */ H(() => hu(n(Se), o())), ye = /* @__PURE__ */ H(() => y() && !g()), ke = (ae, ge) => `${vt(ae)} ${ae === 1 ? ge : ge + "s"}`, Ie = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Be = /* @__PURE__ */ H(() => s()?.sorts ?? []), fe = /* @__PURE__ */ H(() => n(Be).flatMap((ae, ge) => ge % 2 ? [] : [
    {
      name: Ie[ae.value] ?? ae.label,
      ways: n(Be).slice(ge, ge + 2)
    }
  ])), Te = /* @__PURE__ */ H(() => n(fe).find(({ ways: ae }) => ae.some((ge) => ge.value === l()))), le = /* @__PURE__ */ H(() => n(Be).find((ae) => ae.value === l())?.label ?? "");
  function pe(ae) {
    b()(ae.dimension, o()[ae.dimension].filter((ge) => ge !== ae.value));
  }
  function Qe(ae, ge) {
    K = ge.currentTarget;
    const { left: we, width: Z } = K.getBoundingClientRect();
    x(X, we + Z / 2), x(G, n(G) === ae ? "" : ae, !0);
  }
  function ft(ae) {
    ae.key !== "Escape" || !n(G) || (x(G, ""), K?.focus({ preventScroll: !0 }));
  }
  function ze() {
    n(he) && xe()(), x(he, !n(he));
  }
  Pt(() => {
    if (!n(he)) return;
    const ae = setTimeout(() => x(he, !1), 5e3);
    return () => clearTimeout(ae);
  });
  function Re(ae) {
    ae.target.closest(".out") || x(he, !1), !(!n(G) || ae.target.closest(".popover, .pill")) && (ae.preventDefault(), ae.stopPropagation(), x(G, ""));
  }
  Pt(() => {
    g()?.day, n(ye), x(G, "");
  }), Pt(() => document.documentElement.style.setProperty("--rail", n(G) ? "hidden" : "visible"));
  const Ze = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  gn(() => {
    const ae = document.documentElement.style, ge = new ResizeObserver(() => ae.setProperty("--header-h", `calc(${n(_e).offsetHeight}px - var(--header-top))`));
    ge.observe(n(_e));
    for (const [we, Z] of Object.entries(Ze)) ae.setProperty(we, Z);
    return () => {
      ge.disconnect();
      for (const we in Ze) ae.removeProperty(we);
    };
  });
  var $e = jp();
  At("keydown", Qt, ft), At("click", Qt, Re, !0);
  var rt = Xe($e), ot = f(rt);
  let _t;
  var Le = f(ot), Ge = p(ot, 2), tt = f(Ge), ut = p(Ge, 2);
  {
    var at = (ae) => {
      var ge = wp();
      let we;
      var Z = f(ge);
      bs(Z, { name: "out" }), q(() => {
        we = qe(ge, 1, "out svelte-cmxzsd", null, we, { open: n(he) }), de(ge, "aria-expanded", n(he));
      }), $("click", ge, ze), k(ae, ge);
    };
    ee(ut, (ae) => {
      xe() && !g() && ae(at);
    });
  }
  var De = p(ut, 2);
  {
    var ht = (ae) => {
      var ge = xp();
      gt(ge, 21, () => n(Ee), (we) => we.dimension + " " + we.value, (we, Z) => {
        var ve = yp(), Ue = f(ve), Je = f(Ue);
        q(() => {
          de(ve, "aria-label", `Remove ${n(Z).title ?? ""}: ${n(Z).label ?? ""}`), B(Je, n(Z).label);
        }), $("click", ve, () => pe(n(Z))), k(we, ve);
      }), k(ae, ge);
    };
    ee(De, (ae) => {
      n(Ee).length && !g() && ae(ht);
    });
  }
  wn(rt, (ae) => x(_e, ae), () => n(_e));
  var pt = p(rt, 2);
  let Ot;
  var Q = f(pt);
  {
    var se = (ae) => {
      var ge = Ap(), we = Xe(ge);
      ya(we, () => "close", () => "Stop selecting", () => () => O()(!1));
      var Z = p(we, 2), ve = f(Z);
      {
        var Ue = (Fe) => {
          var We = Sp(), He = Xe(We), lt = f(He), bt = p(He, 2);
          {
            var ct = (mt) => {
              var Lt = kp(), Nt = f(Lt);
              q((Ft) => B(Nt, Ft), [() => ke(m().stacks, "stack")]), k(mt, Lt);
            };
            ee(bt, (mt) => {
              m().stacks && mt(ct);
            });
          }
          q((mt) => B(lt, mt), [() => ke(m().photos, "photo")]), k(Fe, We);
        }, Je = (Fe) => {
          var We = Mp();
          k(Fe, We);
        };
        ee(ve, (Fe) => {
          m().photos ? Fe(Ue) : Fe(Je, -1);
        });
      }
      var nt = p(Z, 2);
      {
        var Ne = (Fe) => {
          var We = Tp(), He = Xe(We), lt = p(He, 2);
          {
            var bt = (ct) => {
              var mt = Ep();
              q(() => mt.disabled = V()), $("click", mt, () => W()()), k(ct, mt);
            };
            ee(lt, (ct) => {
              W() && ct(bt);
            });
          }
          $("click", He, () => I()()), k(Fe, We);
        };
        ee(nt, (Fe) => {
          m().photos && Fe(Ne);
        });
      }
      k(ae, ge);
    }, Pe = (ae) => {
      var ge = Rp(), we = Xe(ge);
      ya(we, () => "close", () => "Back to all photos", () => () => E()());
      var Z = p(we, 2);
      ya(Z, () => "back", () => "Previous day", () => () => L()(g().previous), () => !g().previous);
      var ve = p(Z, 2);
      ya(ve, () => "next", () => "Next day", () => () => L()(g().next), () => !g().next);
      var Ue = p(ve, 2);
      a(Ue), k(ae, ge);
    }, Ae = (ae) => {
      var ge = Pp(), we = Xe(ge);
      r(we, () => "filters", () => "filter", () => "Filters", () => n(Ee).length);
      var Z = p(we, 2);
      r(Z, () => "sort", () => "sort", () => "Sort");
      var ve = p(Z, 2);
      {
        var Ue = (Ne) => {
          r(Ne, () => "mix", () => "mix", () => "Style");
        };
        ee(ve, (Ne) => {
          M() && Ne(Ue);
        });
      }
      var Je = p(ve, 2);
      a(Je);
      var nt = p(Je, 2);
      ya(nt, () => "select", () => "Select", () => () => O()(!0)), k(ae, ge);
    };
    ee(Q, (ae) => {
      n(ye) ? ae(se) : g() ? ae(Pe, 1) : ae(Ae, -1);
    });
  }
  nn(pt, (ae) => rn?.(ae));
  var st = p(pt, 2);
  {
    var it = (ae) => {
      ss(ae, {
        label: "Filters",
        get from() {
          return n(X);
        },
        children: (ge, we) => {
          var Z = Cp(), ve = Xe(Z), Ue = p(f(ve), 2);
          {
            var Je = (Fe) => {
              var We = zp(), He = Xe(We), lt = f(He), bt = p(He, 2);
              q((ct) => B(lt, ct), [
                () => n(ie) === null ? "" : ke(n(ie), "photo")
              ]), $("click", bt, () => C()()), k(Fe, We);
            };
            ee(Ue, (Fe) => {
              n(Ee).length && Fe(Je);
            });
          }
          var nt = p(ve, 2), Ne = f(nt);
          vu(Ne, {
            get dimensions() {
              return n(Se);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return b();
            }
          }), k(ge, Z);
        },
        $$slots: { default: !0 }
      });
    }, et = (ae) => {
      ss(ae, {
        label: "Sort",
        get from() {
          return n(X);
        },
        children: (ge, we) => {
          var Z = Ip(), ve = p(Xe(Z), 2), Ue = f(ve);
          gt(Ue, 21, () => n(fe), (We) => We.name, (We, He) => {
            var lt = Op();
            let bt;
            var ct = f(lt), mt = f(ct);
            q(() => {
              bt = qe(lt, 1, "item svelte-cmxzsd", null, bt, { on: n(He) === n(Te) }), de(lt, "aria-checked", n(He) === n(Te)), B(mt, n(He).name);
            }), $("click", lt, () => n(He) !== n(Te) && S()(n(He).ways[0].value)), k(We, lt);
          });
          var Je = p(Ue, 2);
          {
            var nt = (We) => {
              var He = Lp(), lt = f(He);
              Si(lt, () => "Order", () => n(Te).ways, l, S), k(We, He);
            };
            ee(Je, (We) => {
              n(Te) && We(nt);
            });
          }
          var Ne = p(Je, 2);
          {
            var Fe = (We) => {
              var He = Np(), lt = p(f(He), 2);
              Si(lt, () => "Dates", () => Cl, i, D), nr(3, He, () => cp, () => ({ duration: 200 })), k(We, He);
            };
            ee(Ne, (We) => {
              i() !== null && We(Fe);
            });
          }
          k(ge, Z);
        },
        $$slots: { default: !0 }
      });
    }, U = (ae) => {
      ss(ae, {
        label: "Style",
        get from() {
          return n(X);
        },
        children: (ge, we) => {
          var Z = Dp(), ve = f(Z);
          mu(ve, {
            get groups() {
              return M();
            },
            get mix() {
              return R();
            },
            get onmix() {
              return z();
            }
          }), k(ge, Z);
        },
        $$slots: { default: !0 }
      });
    }, be = (ae) => {
      ss(ae, {
        label: "Stacks",
        get from() {
          return n(X);
        },
        children: (ge, we) => {
          var Z = Fp(), ve = f(Z);
          {
            let Ue = /* @__PURE__ */ H(() => s()?.stacking), Je = /* @__PURE__ */ H(() => !v() && d() !== null && d() === u());
            bu(ve, {
              get stacking() {
                return c();
              },
              get offered() {
                return n(Ue);
              },
              get selected() {
                return m();
              },
              get none() {
                return n(Je);
              },
              get onstack() {
                return N();
              }
            });
          }
          k(ge, Z);
        },
        $$slots: { default: !0 }
      });
    }, Ce = (ae) => {
      ss(ae, {
        label: "Zoom",
        get from() {
          return n(X);
        },
        slim: !0,
        children: (ge, we) => {
          hp(ge, {
            get size() {
              return e.size;
            },
            get onzoom() {
              return Y();
            }
          });
        },
        $$slots: { default: !0 }
      });
    };
    ee(st, (ae) => {
      n(G) === "filters" ? ae(it) : n(G) === "sort" ? ae(et, 1) : n(G) === "mix" && M() ? ae(U, 2) : n(G) === "stacks" ? ae(be, 3) : n(G) === "zoom" && ae(Ce, 4);
    });
  }
  q(
    (ae, ge) => {
      de(ot, "aria-busy", v()), _t = qe(ot, 1, "svelte-cmxzsd", null, _t, { loading: v() }), B(Le, ae), B(tt, ge), Ot = qe(pt, 1, "glass pill svelte-cmxzsd", null, Ot, { picking: n(ye) });
    },
    [
      () => g() ? Rr(g().day, "short") : n(ie) === null ? "Photos" : ke(n(ie), "photo"),
      () => [
        g() ? n(ie) !== null && ke(n(ie), "photo") : n(le),
        n(te) > 0 && ke(n(te), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), k(t, $e), Mt();
}
Ct(["click"]);
const qp = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/logout", "You are still signed in."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], Mi = "That photo is no longer in the library.", Ei = "The file for that photo is not where it should be.", Hp = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Mi,
  "/api/reveal 404": Mi,
  "/api/reveal 403": Ei,
  "/api/reveal 409": Ei
};
function Yp(t, e = !1) {
  const r = String(t), [, a, s] = r.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (a) {
    const o = qp.find(([i]) => a.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: Hp[`${a} ${s}`] ?? o, again: !1 };
    const l = e && r.includes("503 (library)");
    return { text: e ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(r) ? { text: e ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function Up(t) {
  const e = t - 1;
  return e * e * e + 1;
}
function Wp(t, { from: e, to: r }, a = {}) {
  var { delay: s = 0, duration: o = (N) => Math.sqrt(N) * 120, easing: l = Up } = a, i = getComputedStyle(t), c = i.transform === "none" ? "" : i.transform, [d, u] = i.transformOrigin.split(" ").map(parseFloat);
  d /= t.clientWidth, u /= t.clientHeight;
  var h = Kp(t), v = t.clientWidth / r.width / h, g = t.clientHeight / r.height / h, y = e.left + e.width * d, m = e.top + e.height * u, b = r.left + r.width * d, S = r.top + r.height * u, M = (y - b) * v, R = (m - S) * g, z = e.width / r.width, D = e.height / r.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(M * M + R * R)) : o,
    easing: l,
    css: (N, Y) => {
      var C = Y * M, L = Y * R, E = N + Y * z, O = N + Y * D;
      return `transform: ${c} translate(${C}px, ${L}px) scale(${E}, ${O});`;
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
function Gp(t) {
  const e = t.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: t.flatMap((r) => r.shas), stack: e.key };
}
function Vp(t, e) {
  const r = t.filter((a) => a.id !== e.id).map((a) => a.s);
  return { action: "cover", photos: [e.s], over: r };
}
function Xp(t) {
  return { action: "remove", photos: [t.s] };
}
function Zp(t, e = []) {
  return { action: "reset", photos: [...t.map((r) => r.s), ...e] };
}
function Jp(t) {
  return t?.endsWith("-alone") ?? !1;
}
const Qp = 25;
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
  for (let u = 0; u < Qp && a < s; u++) {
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
function $p(t, e) {
  if (!e || t.length < 2) return -1;
  const r = t.findIndex((a) => a.id === e.id);
  return r >= 0 ? r : Math.min(e.at, t.length - 1);
}
const Yo = (t) => {
  var e = e1();
  k(t, e);
};
var e1 = /* @__PURE__ */ zn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), t1 = /* @__PURE__ */ A('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), n1 = /* @__PURE__ */ A('<button class="picture svelte-5g1i2z" type="button"><!></button>'), r1 = /* @__PURE__ */ A('<div class="picture svelte-5g1i2z"><!></div>'), a1 = /* @__PURE__ */ A('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), s1 = /* @__PURE__ */ A('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), o1 = /* @__PURE__ */ A('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), l1 = /* @__PURE__ */ A("<div><!> <!></div>"), i1 = /* @__PURE__ */ A('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), c1 = /* @__PURE__ */ A('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), u1 = /* @__PURE__ */ A('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), d1 = /* @__PURE__ */ A('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), f1 = /* @__PURE__ */ A('<button class="reset svelte-5g1i2z" type="button"> </button>'), h1 = /* @__PURE__ */ A('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function v1(t, e) {
  St(e, !0);
  const r = (me, je = zt, Ke = zt, wt = zt) => {
    var Ht = t1(), Kt = Xe(Ht), jt = p(Kt, 2);
    let Yt;
    q(
      (yn, vr, rr) => {
        de(Kt, "src", yn), de(Kt, "decoding", mn && !wt() ? "async" : "sync"), de(jt, "src", vr), de(jt, "decoding", n(K) >= 0 ? "sync" : "async"), Yt = qe(jt, 1, "svelte-5g1i2z", null, Yt, rr);
      },
      [
        () => Ea(je().s),
        () => co(je().s, Math.max(Ke().w, Ke().h) * devicePixelRatio),
        () => ({ loaded: n(W).has(je().id) })
      ]
    ), At("load", jt, () => x(W, new Set(n(W)).add(je().id), !0)), k(me, Ht);
  };
  let a = re(e, "frames", 19, () => []), s = re(e, "cover", 3, null), o = re(e, "origin", 3, null), l = re(e, "prints", 19, () => /* @__PURE__ */ new Map()), i = re(e, "caption", 3, async () => null), c = re(e, "onsameday", 3, null), d = re(e, "name", 3, null), u = re(e, "onfix", 3, () => {
  }), h = re(e, "fixing", 3, !1), v = re(e, "still", 3, !1), g = re(e, "back", 3, !1), y = re(e, "forward", 3, !1), m = re(e, "onstep", 3, () => {
  }), b = re(e, "onreveal", 3, null), S = re(e, "onclose", 3, () => {
  }), M = /* @__PURE__ */ ne(Tt(document.documentElement.clientWidth)), R = /* @__PURE__ */ ne(Tt(document.documentElement.clientHeight));
  const z = 84, D = 44, N = /* @__PURE__ */ H(() => n(M) < 640), Y = /* @__PURE__ */ H(() => n(N) ? 64 : 28), C = /* @__PURE__ */ H(() => n(N) ? 12 : 72), L = /* @__PURE__ */ H(() => a().length > 1), E = /* @__PURE__ */ H(() => n(L) ? `${a().length} photos in this stack` : "One photo"), O = /* @__PURE__ */ H(() => a().findIndex((me) => me.id === s()));
  let I = /* @__PURE__ */ ne(null), W = /* @__PURE__ */ ne(Tt(/* @__PURE__ */ new Set()));
  const V = /* @__PURE__ */ H(() => Math.max(0, n(M) - n(C) * 2)), xe = /* @__PURE__ */ H(() => Math.max(0, n(R) - n(Y) - z)), G = /* @__PURE__ */ H(() => Ai(a(), n(V), n(xe)));
  let X = /* @__PURE__ */ ne(null);
  const K = /* @__PURE__ */ H(() => $p(a(), n(X))), _e = /* @__PURE__ */ H(() => n(G).map((me, je) => je === n(K) ? Ai([a()[je]], n(V), n(xe))[0] : me)), ce = /* @__PURE__ */ H(() => n(K) >= 0 ? `${n(K) + 1} of ${a().length}` : `${a().length} photos`), he = /* @__PURE__ */ H(() => a()[n(K) >= 0 ? n(K) : Math.max(0, n(O))]);
  function ie(me, je, Ke) {
    const wt = me.id === s() || Ke === n(K) ? o() : l().get(me.id);
    return wt ? Ri(
      {
        x: wt.left - n(C),
        y: wt.top - n(Se) - n(Y),
        w: wt.width,
        h: wt.height
      },
      je
    ) : null;
  }
  let te = window.scrollY, Se = /* @__PURE__ */ ne(0);
  Pt(() => {
    o(), te = window.scrollY;
  });
  let Ee = /* @__PURE__ */ ne(null);
  const ye = /* @__PURE__ */ H(() => n(he)?.id);
  Pt(() => {
    const me = n(ye);
    let je = !0;
    const Ke = setTimeout(
      async () => {
        const wt = await i()(me);
        je && x(Ee, wt, !0);
      },
      90
    );
    return () => {
      je = !1, clearTimeout(Ke);
    };
  });
  const ke = 220, Ie = 110, Be = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let fe = /* @__PURE__ */ ne(null), Te = null, le = 0;
  const pe = (me) => n(I)?.querySelectorAll(".frame")[me];
  function Qe() {
    Te?.cancel(), Te = null, x(fe, null);
  }
  async function ft(me, je) {
    const Ke = n(I).querySelector(".frames").getBoundingClientRect(), wt = pe(me).getBoundingClientRect();
    if (Qe(), x(X, je, !0), Be() || (x(fe, a()[me].id, !0), await Wr(), !n(
      I
      // closed meanwhile
    ))) return;
    const Ht = {
      x: wt.left - Ke.left,
      y: wt.top - Ke.top,
      w: wt.width,
      h: wt.height
    }, Kt = pe(me)?.animate({ transform: [Ri(Ht, n(_e)[me]) ?? "none", "none"] }, {
      duration: ke,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Kt) return Qe();
    Te = Kt, Kt.onfinish = () => Te === Kt && Qe();
  }
  let ze = !1;
  function Re(me, je) {
    n(tt) || (ze = je, ft(me, { id: a()[me].id, at: me }), n(I).focus({ preventScroll: !0 }));
  }
  async function Ze() {
    const me = n(K);
    await ft(me, null), ze && n(I) && pe(me)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function $e(me) {
    const je = n(K) + me;
    je < 0 || je >= a().length || (Qe(), x(X, { id: a()[je].id, at: je }, !0));
  }
  Pt(() => {
    n(K), a().length < 2 && x(X, null), Wr().then(() => {
      document.activeElement === document.body && n(I)?.focus({ preventScroll: !0 });
    });
  });
  const rt = 1600;
  let ot = /* @__PURE__ */ ne(!1), _t = 0;
  function Le() {
    x(ot, !1), clearTimeout(_t), _t = setTimeout(() => x(ot, !0), rt);
  }
  const Ge = 220;
  let tt = /* @__PURE__ */ ne(!1), ut = 0;
  function at() {
    n(tt) || (Qe(), x(Se, window.scrollY - te), x(tt, !0), ut = setTimeout(S(), Ge));
  }
  function De(me, je = !1) {
    if (n(tt)) return;
    if (n(K) < 0) {
      m()(me, je);
      return;
    }
    const Ke = performance.now();
    je && Ke - le < Ie || (le = Ke, $e(me));
  }
  function ht(me) {
    const je = [...n(I).querySelectorAll("button:not(:disabled)")].filter((Ht) => Ht.checkVisibility({ visibilityProperty: !0 })), Ke = je.indexOf(document.activeElement), wt = Ke >= 0 || document.activeElement === n(I);
    (me.shiftKey ? Ke > 0 : wt && Ke < je.length - 1) || (me.preventDefault(), je.at(me.shiftKey ? -1 : 0)?.focus());
  }
  function pt(me) {
    if (!(me.altKey || me.ctrlKey || me.metaKey)) {
      if (me.key === "Tab") {
        ht(me);
        return;
      }
      if (me.key === "Escape") {
        n(K) >= 0 && !n(tt) ? Ze() : at();
        return;
      }
      if ((me.key === "Enter" || me.key === " ") && me.target === n(I)) {
        if (me.preventDefault(), me.repeat || !n(L)) return;
        n(K) >= 0 ? Ze() : Re(Math.max(0, n(O)), !1);
        return;
      }
      me.key !== "ArrowLeft" && me.key !== "ArrowRight" || (me.preventDefault(), De(me.key === "ArrowLeft" ? -1 : 1, me.repeat));
    }
  }
  function Ot(me) {
    me.button !== 0 || !n(I).contains(me.target) || me.target.closest(".frame, .lane, .actions") || at();
  }
  gn(() => (n(I)?.focus(), Le(), () => {
    Te?.cancel(), clearTimeout(_t), clearTimeout(ut);
  }));
  var Q = h1();
  At("keydown", Qt, pt), At("pointerdown", Qt, Ot), At("pointermove", Qt, Le);
  let se;
  Dt(Q, "", {}, { "--leave": "220ms" });
  var Pe = f(Q);
  let Ae, st;
  gt(Pe, 31, a, (me) => me.id, (me, je, Ke) => {
    var wt = l1();
    let Ht, Kt;
    var jt = f(wt);
    {
      var Yt = (ln) => {
        var cn = n1(), un = f(cn);
        r(un, () => n(je), () => n(_e)[n(Ke)], () => n(Ke) === n(O)), q(() => de(cn, "aria-label", n(Ke) === n(K) ? "Back to the whole stack" : `Enlarge photo ${n(Ke) + 1} of ${a().length}${n(Ke) === n(O) ? ", the cover" : ""}`)), $("click", cn, (ar) => n(Ke) === n(K) ? Ze() : Re(n(Ke), ar.detail === 0)), k(ln, cn);
      }, yn = (ln) => {
        var cn = r1(), un = f(cn);
        r(un, () => n(je), () => n(_e)[n(Ke)], () => !0), k(ln, cn);
      };
      ee(jt, (ln) => {
        n(L) ? ln(Yt) : ln(yn, -1);
      });
    }
    var vr = p(jt, 2);
    {
      var rr = (ln) => {
        var cn = o1();
        let un;
        var ar = f(cn);
        {
          var Nr = (Tn) => {
            var Vn = a1(), Dn = f(Vn);
            Yo(Dn), k(Tn, Vn);
          }, gr = (Tn) => {
            var Vn = s1(), Dn = f(Vn);
            Yo(Dn), $("click", Vn, () => u()("cover", n(je))), k(Tn, Vn);
          };
          ee(ar, (Tn) => {
            n(Ke) === n(O) ? Tn(Nr) : Tn(gr, -1);
          });
        }
        var Oe = p(ar, 2);
        q(() => un = qe(cn, 1, "tools svelte-5g1i2z", null, un, {
          small: n(_e)[n(Ke)].w < 264,
          tiny: n(_e)[n(Ke)].w < 130
        })), $("click", Oe, () => u()("remove", n(je))), k(ln, cn);
      };
      ee(vr, (ln) => {
        n(L) && d() && ln(rr);
      });
    }
    q(
      (ln, cn) => {
        Ht = qe(wt, 1, "frame svelte-5g1i2z", null, Ht, ln), Kt = Dt(wt, "", Kt, cn);
      },
      [
        () => ({
          cover: n(Ke) === n(O),
          large: n(Ke) === n(K),
          top: n(je).id === n(fe),
          flies: n(Ke) === n(O) || l().has(n(je).id) || n(tt) && n(Ke) === n(K)
        }),
        () => ({
          left: `${n(_e)[n(Ke)].x ?? ""}px`,
          top: `${n(_e)[n(Ke)].y ?? ""}px`,
          width: `${n(_e)[n(Ke)].w ?? ""}px`,
          height: `${n(_e)[n(Ke)].h ?? ""}px`,
          "--flight": ie(n(je), n(_e)[n(Ke)], n(Ke))
        })
      ]
    ), vf(wt, () => Wp, () => ({ duration: n(K) >= 0 || Be() ? 0 : 220 })), k(me, wt);
  });
  var it = p(Pe, 2);
  let et;
  var U = f(it);
  {
    var be = (me) => {
      var je = i1(), Ke = f(je);
      q(() => B(Ke, n(ce))), k(me, je);
    };
    ee(U, (me) => {
      n(L) && me(be);
    });
  }
  var Ce = p(U, 2), ae = f(Ce), ge = p(Ce, 2);
  {
    var we = (me) => {
      var je = c1(), Ke = Xe(je);
      let wt;
      var Ht = f(Ke);
      Yo(Ht);
      var Kt = p(Ht, 1, !0), jt = p(Ke, 2), Yt = f(jt);
      q(() => {
        wt = qe(Ke, 1, "crown svelte-5g1i2z", null, wt, { on: n(K) === n(O) }), de(Ke, "aria-disabled", n(K) === n(O)), B(Kt, n(K) === n(O) ? "Cover" : "Make cover"), B(Yt, n(N) ? "Take out" : "Take out of stack");
      }), $("click", Ke, () => n(K) !== n(O) && u()("cover", n(he))), $("click", jt, () => u()("remove", n(he))), k(me, je);
    }, Z = (me) => {
      var je = u1(), Ke = p(f(je)), wt = f(Ke);
      q(
        (Ht) => {
          je.disabled = !n(Ee)?.day, B(wt, Ht);
        },
        [() => n(Ee)?.day ? vt(n(Ee).count) : ""]
      ), $("click", je, () => c()(s())), k(me, je);
    };
    ee(ge, (me) => {
      n(K) >= 0 && d() ? me(we) : c() && me(Z, 1);
    });
  }
  var ve = p(ge, 2);
  {
    var Ue = (me) => {
      var je = d1();
      q(() => de(je, "title", n(L) && n(K) < 0 ? "Show the cover in its folder" : null)), $("click", je, () => b()(n(he))), k(me, je);
    };
    ee(ve, (me) => {
      b() && !(n(N) && n(K) >= 0) && me(Ue);
    });
  }
  var Je = p(ve, 2);
  {
    var nt = (me) => {
      var je = f1(), Ke = f(je);
      q(() => B(Ke, n(L) ? "Reset stack" : "Put back in stack")), $("click", je, () => u()("reset")), k(me, je);
    }, Ne = /* @__PURE__ */ H(() => n(K) < 0 && d() && (n(L) || Jp(d())));
    ee(Je, (me) => {
      n(Ne) && me(nt);
    });
  }
  nn(it, (me) => rn?.(me));
  var Fe = p(it, 2);
  let We, He;
  var lt = f(Fe);
  nn(lt, (me) => rn?.(me));
  var bt = p(Fe, 2);
  let ct, mt;
  var Lt = f(bt);
  nn(Lt, (me) => rn?.(me));
  var Nt = p(bt, 2);
  let Ft;
  var Wt = f(Nt);
  nn(Wt, (me) => rn?.(me)), wn(Q, (me) => x(I, me), () => n(I)), q(
    (me) => {
      se = qe(Q, 1, "glass pane svelte-5g1i2z", null, se, {
        resting: n(ot),
        leaving: n(tt),
        still: v(),
        fixing: h()
      }), de(Q, "aria-label", n(E)), Ae = qe(Pe, 1, "frames svelte-5g1i2z", null, Ae, { one: n(K) >= 0, moving: n(fe) !== null }), st = Dt(Pe, "", st, { inset: `${n(Y) ?? ""}px ${n(C) ?? ""}px 84px` }), et = qe(it, 1, "glass actions svelte-5g1i2z", null, et, { narrow: n(N) }), B(ae, me), We = qe(Fe, 1, "lane svelte-5g1i2z", null, We, { narrow: n(N) }), He = Dt(Fe, "", He, {
        width: "44px",
        left: `${(n(N) ? n(C) : (n(C) - D) / 2) ?? ""}px`
      }), de(lt, "title", `${n(K) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), de(lt, "aria-label", n(K) >= 0 ? "Previous in this stack" : "Previous"), lt.disabled = n(K) >= 0 ? n(K) === 0 : !g(), ct = qe(bt, 1, "lane svelte-5g1i2z", null, ct, { narrow: n(N) }), mt = Dt(bt, "", mt, {
        width: "44px",
        right: `${(n(N) ? n(C) : (n(C) - D) / 2) ?? ""}px`
      }), de(Lt, "title", `${n(K) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), de(Lt, "aria-label", n(K) >= 0 ? "Next in this stack" : "Next"), Lt.disabled = n(K) >= 0 ? n(K) === a().length - 1 : !y(), Ft = Dt(Nt, "", Ft, {
        width: "44px",
        right: `${(n(N) ? n(C) : (n(C) - D) / 2) ?? ""}px`
      }), de(Wt, "title", n(K) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => n(Ee)?.day ? Rr(n(Ee).day, n(N) ? "short" : "long") : ""
    ]
  ), $("click", lt, () => De(-1)), $("click", Lt, () => De(1)), $("click", Wt, at), Kr(Q, "clientWidth", (me) => x(M, me)), Kr(Q, "clientHeight", (me) => x(R, me)), k(t, Q), Mt();
}
Ct(["click"]);
var g1 = /* @__PURE__ */ A('<span class="err svelte-uzy12d"> </span>'), p1 = /* @__PURE__ */ A('<span class="muted svelte-uzy12d"> </span>'), m1 = /* @__PURE__ */ A(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), b1 = /* @__PURE__ */ A('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function _1(t, e) {
  St(e, !0);
  let r = /* @__PURE__ */ ne(null), a = /* @__PURE__ */ ne(!1), s = /* @__PURE__ */ ne(null);
  async function o() {
    x(a, !0), x(s, null);
    try {
      x(r, await Bt.probe(), !0);
    } catch (v) {
      x(s, String(v), !0);
    } finally {
      x(a, !1);
    }
  }
  var l = b1(), i = f(l), c = f(i), d = p(i, 2);
  {
    var u = (v) => {
      var g = g1(), y = f(g);
      q(() => B(y, n(s))), k(v, g);
    }, h = (v) => {
      var g = Ln(), y = Xe(g);
      {
        var m = (S) => {
          var M = p1(), R = f(M);
          q(
            (z) => B(R, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${z ?? ""}.`),
            [() => n(r).formats.join(" ")]
          ), k(S, M);
        }, b = (S) => {
          var M = m1(), R = f(M), z = f(R), D = p(R, 2), N = f(D);
          q(
            (Y) => {
              B(z, Y), B(N, n(r).command);
            },
            [() => vt(n(r).worklist)]
          ), k(S, M);
        };
        ee(y, (S) => {
          n(r).worklist === 0 ? S(m) : S(b, -1);
        });
      }
      k(v, g);
    };
    ee(d, (v) => {
      n(s) ? v(u) : n(r) && v(h, 1);
    });
  }
  q(() => {
    i.disabled = n(a), B(c, n(a) ? "Checking…" : "Check for unmeasured files");
  }), $("click", i, o), k(t, l), Mt();
}
Ct(["click"]);
var w1 = /* @__PURE__ */ A("<button> </button>"), y1 = /* @__PURE__ */ A('<p class="bad svelte-1xjbga"> </p>'), x1 = /* @__PURE__ */ A('<p class="muted svelte-1xjbga"> </p>'), k1 = /* @__PURE__ */ zn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), S1 = /* @__PURE__ */ zn('<path d="m4 4 8 8M12 4l-8 8"></path>'), M1 = /* @__PURE__ */ zn('<circle cx="8" cy="8"></circle>'), E1 = /* @__PURE__ */ A('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), T1 = /* @__PURE__ */ A('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), A1 = /* @__PURE__ */ A(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), R1 = /* @__PURE__ */ A('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function P1(t, e) {
  St(e, !0);
  const r = {
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let a = /* @__PURE__ */ ne(null), s = /* @__PURE__ */ ne(!1), o = /* @__PURE__ */ ne(null), l = /* @__PURE__ */ ne(null), i = /* @__PURE__ */ ne(null);
  const c = /* @__PURE__ */ H(() => n(a)?.state === "running"), d = /* @__PURE__ */ H(() => n(a)?.snapshot ? n(a).snapshot.split(/[\\/]/).pop() : null), u = /* @__PURE__ */ H(() => n(a)?.steps.find((te) => te.state === "failed"));
  Pt(() => {
    n(l) && (n(s) && !n(l).open ? n(l).showModal() : !n(s) && n(l).open && n(l).close());
  });
  async function h() {
    try {
      const te = await Bt.rebuildStatus();
      x(a, te, !0), x(o, null), te.state === "done" && te.started_at !== n(i) && (x(i, te.started_at, !0), e.oncomplete?.());
    } catch (te) {
      x(o, String(te), !0);
    }
  }
  gn(() => {
    h();
  }), Pt(() => {
    if (!n(c)) return;
    const te = setInterval(h, 700);
    return () => clearInterval(te);
  });
  async function v() {
    x(s, !0), x(o, null);
    try {
      x(a, await Bt.rebuild(), !0);
    } catch (te) {
      x(o, String(te), !0);
    }
  }
  var g = R1(), y = Xe(g), m = f(y), b = f(m), S = p(m, 2);
  {
    var M = (te) => {
      var Se = w1();
      let Ee;
      var ye = f(Se);
      q(() => {
        Ee = qe(Se, 1, "link svelte-1xjbga", null, Ee, { bad: n(a).state === "failed" }), B(ye, n(c) ? "Show progress" : n(a).state === "failed" ? "It failed. Details" : "Last run");
      }), $("click", Se, () => x(s, !0)), k(te, Se);
    };
    ee(S, (te) => {
      n(a) && n(a).state !== "idle" && te(M);
    });
  }
  var R = p(y, 2), z = f(R), D = f(z), N = f(D), Y = p(D, 2);
  {
    var C = (te) => {
      var Se = y1(), Ee = f(Se);
      q(() => B(Ee, n(o))), k(te, Se);
    };
    ee(Y, (te) => {
      n(o) && te(C);
    });
  }
  var L = p(Y, 2), E = f(L);
  {
    var O = (te) => {
      var Se = Jt();
      q(() => B(Se, `${n(u) ? `Stopped at “${r[n(u).name] ?? n(u).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), k(te, Se);
    }, I = (te) => {
      var Se = Jt("The grid now matches your rules.");
      k(te, Se);
    }, W = (te) => {
      var Se = Jt("This can take a few minutes. You can close this and it carries on.");
      k(te, Se);
    };
    ee(E, (te) => {
      n(a)?.state === "failed" ? te(O) : n(a)?.state === "done" ? te(I, 1) : n(c) && te(W, 2);
    });
  }
  var V = p(L, 2);
  {
    var xe = (te) => {
      var Se = x1(), Ee = f(Se);
      q(() => B(Ee, n(a).error)), k(te, Se);
    };
    ee(V, (te) => {
      n(a)?.state === "failed" && te(xe);
    });
  }
  var G = p(V, 2);
  gt(G, 21, () => n(a)?.steps ?? [], Jn, (te, Se) => {
    var Ee = T1(), ye = f(Ee), ke = f(ye), Ie = f(ke);
    {
      var Be = (rt) => {
        var ot = k1();
        k(rt, ot);
      }, fe = (rt) => {
        var ot = S1();
        k(rt, ot);
      }, Te = (rt) => {
        var ot = M1();
        q(() => de(ot, "r", n(Se).state === "running" ? 4 : 2)), k(rt, ot);
      };
      ee(Ie, (rt) => {
        n(Se).state === "done" ? rt(Be) : n(Se).state === "failed" ? rt(fe, 1) : rt(Te, -1);
      });
    }
    var le = p(ye, 2), pe = f(le), Qe = p(pe), ft = f(Qe), ze = p(le, 2), Re = f(ze), Ze = p(ze, 2);
    {
      var $e = (rt) => {
        var ot = E1(), _t = p(f(ot), 2), Le = f(_t);
        q(
          (Ge) => {
            ot.open = n(Se).state === "failed", B(Le, Ge);
          },
          [() => n(Se).log.join(`
`)]
        ), k(rt, ot);
      };
      ee(Ze, (rt) => {
        n(Se).log.length && rt($e);
      });
    }
    q(() => {
      qe(Ee, 1, yo(n(Se).state), "svelte-1xjbga"), B(pe, r[n(Se).name] ?? n(Se).name), B(ft, `, ${n(Se).state ?? ""}`), B(Re, n(Se).seconds === null ? "" : n(Se).seconds + " s");
    }), k(te, Ee);
  });
  var X = p(G, 2);
  {
    var K = (te) => {
      var Se = A1(), Ee = p(f(Se), 6), ye = f(Ee);
      q(() => B(ye, `python -m photolib.restore_state ${n(d) ?? ""}`)), k(te, Se);
    };
    ee(X, (te) => {
      n(d) && te(K);
    });
  }
  var _e = p(X, 2), ce = f(_e), he = f(ce), ie = p(ce, 2);
  xl(ie), wn(R, (te) => x(l, te), () => n(l)), q(() => {
    m.disabled = n(c), B(b, n(c) ? "Applying…" : "Apply to grid"), B(N, n(a)?.state === "done" ? "Applied" : n(a)?.state === "failed" ? "Could not apply" : "Applying to the grid"), B(he, `${n(a)?.seconds ?? 0 ?? ""} s`);
  }), $("click", m, v), At("close", R, () => x(s, !1)), $("click", R, (te) => te.target === n(l) && x(s, !1)), $("click", ie, () => x(s, !1)), k(t, g), Mt();
}
Ct(["click"]);
var z1 = /* @__PURE__ */ A('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), Pi = /* @__PURE__ */ A("<option> </option>"), C1 = /* @__PURE__ */ A('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), O1 = /* @__PURE__ */ A('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function L1(t, e) {
  St(e, !0);
  let r = re(e, "candidate", 3, null), a = re(e, "saving", 3, !1), s = re(e, "counts", 3, null), o = re(e, "busy", 3, !1);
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
  }, u = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), h = /* @__PURE__ */ H(() => r() ? i[r().column] ?? ["="] : ["="]), v = /* @__PURE__ */ H(() => !!r() && r().op !== "is null"), g = /* @__PURE__ */ H(() => (r()?.decision ?? "exclude") === "exclude"), y = /* @__PURE__ */ H(() => {
    if (!s())
      return o() ? "Counting…" : n(g) ? "Excludes these files." : "Keeps these files.";
    const z = s().candidate_excluded_paths - s().excluded_paths, D = In(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!z) return "Changes nothing with your current rules.";
    const N = `${vt(Math.abs(z))} ${Math.abs(z) === 1 ? "file" : "files"} (${D})`;
    return z > 0 ? `Excludes ${N} more.` : `Brings back ${N}.`;
  });
  function m(z, D) {
    const N = { ...r(), [z]: D };
    if (z === "column") {
      const Y = i[D] ?? ["="];
      Y.includes(N.op) || (N.op = Y[0]), N.value = u.has(D) ? 0 : "";
    }
    z === "op" && D === "is null" && (N.value = null), z === "value" && u.has(N.column) && (N.value = Number(D) || 0), e.onedit(N);
  }
  var b = Ln(), S = Xe(b);
  {
    var M = (z) => {
      var D = z1(), N = f(D), Y = f(N), C = p(N, 2);
      q((L) => B(Y, `Showing ${L ?? ""}.`), [() => io(r()).toLowerCase()]), $("click", C, function(...L) {
        e.onclear?.apply(this, L);
      }), k(z, D);
    }, R = (z) => {
      var D = O1(), N = f(D), Y = f(N), C = f(Y);
      C.value = C.__value = "exclude";
      var L = p(C);
      L.value = L.__value = "include";
      var E;
      js(Y);
      var O = p(Y, 2);
      gt(O, 21, () => l, Jn, (fe, Te) => {
        var le = Pi(), pe = f(le), Qe = {};
        q(() => {
          B(pe, c[n(Te)]), Qe !== (Qe = n(Te)) && (le.value = (le.__value = n(Te)) ?? "");
        }), k(fe, le);
      });
      var I;
      js(O);
      var W = p(O, 2);
      gt(W, 21, () => n(h), Jn, (fe, Te) => {
        var le = Pi(), pe = f(le), Qe = {};
        q(() => {
          B(pe, d[n(Te)]), Qe !== (Qe = n(Te)) && (le.value = (le.__value = n(Te)) ?? "");
        }), k(fe, le);
      });
      var V;
      js(W);
      var xe = p(W, 2);
      {
        var G = (fe) => {
          var Te = C1();
          q(() => Mr(Te, r().value ?? "")), $("input", Te, (le) => m("value", le.currentTarget.value)), k(fe, Te);
        };
        ee(xe, (fe) => {
          n(v) && fe(G);
        });
      }
      var X = p(xe, 2), K = f(X);
      K.value = K.__value = "end";
      var _e = p(K);
      _e.value = _e.__value = "0";
      var ce;
      js(X);
      var he = p(N, 2), ie = f(he), te = f(ie), Se = f(te), Ee = p(te, 2), ye = f(Ee), ke = p(ie, 2), Ie = f(ke), Be = p(ke, 2);
      q(
        (fe, Te, le) => {
          E !== (E = r().decision ?? "exclude") && (Y.value = (Y.__value = r().decision ?? "exclude") ?? "", cs(Y, r().decision ?? "exclude")), I !== (I = r().column) && (O.value = (O.__value = r().column) ?? "", cs(O, r().column)), V !== (V = r().op) && (W.value = (W.__value = r().op) ?? "", cs(W, r().op)), ce !== (ce = fe) && (X.value = (X.__value = fe) ?? "", cs(X, fe)), B(Se, n(y)), de(Ee, "title", Te), B(ye, le), ke.disabled = a(), B(Ie, a() ? "Saving…" : n(g) ? "Exclude" : "Keep");
        },
        [
          () => String(r().at ?? "end"),
          () => Ov(r()),
          () => io(r())
        ]
      ), $("change", Y, (fe) => m("decision", fe.currentTarget.value)), $("change", O, (fe) => m("column", fe.currentTarget.value)), $("change", W, (fe) => m("op", fe.currentTarget.value)), $("change", X, (fe) => m("at", fe.currentTarget.value)), $("click", ke, function(...fe) {
        e.onconfirm?.apply(this, fe);
      }), $("click", Be, function(...fe) {
        e.onclear?.apply(this, fe);
      }), k(z, D);
    };
    ee(S, (z) => {
      r() && e.screen.rule === !1 ? z(M) : r() && z(R, 1);
    });
  }
  k(t, b), Mt();
}
Ct(["click", "change", "input"]);
var N1 = /* @__PURE__ */ A('<span class="svelte-aof9c2"> </span>'), I1 = /* @__PURE__ */ A('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), D1 = /* @__PURE__ */ A('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), F1 = /* @__PURE__ */ A('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function j1(t, e) {
  St(e, !0);
  let r = re(e, "rules", 19, () => []), a = re(e, "unmatched", 3, null), s = re(e, "busy", 3, !1);
  var o = F1(), l = f(o), i = p(f(l));
  {
    var c = (m) => {
      var b = N1(), S = f(b);
      q(() => B(S, r().length)), k(m, b);
    };
    ee(i, (m) => {
      r().length && m(c);
    });
  }
  var d = p(l, 2), u = f(d), h = p(d, 2), v = f(h);
  gt(v, 19, r, (m) => m.id, (m, b, S) => {
    var M = I1(), R = f(M), z = f(R), D = p(R, 2), N = f(D), Y = p(D, 2);
    let C;
    var L = f(Y), E = p(Y, 2), O = f(E), I = p(E, 2), W = f(I), V = p(W, 2), xe = p(V, 2);
    q(
      (G, X, K) => {
        B(z, n(S) + 1), de(D, "title", n(b).predicate), B(N, G), C = qe(Y, 1, "dec svelte-aof9c2", null, C, { exclude: n(b).decision === "exclude" }), B(L, n(b).decision === "exclude" ? "Exclude" : "Keep"), B(O, `${X ?? ""} files · ${K ?? ""}`), W.disabled = s() || n(S) === 0, de(W, "aria-label", `Move rule ${n(S) + 1} up`), V.disabled = s() || n(S) === r().length - 1, de(V, "aria-label", `Move rule ${n(S) + 1} down`), xe.disabled = s(), de(xe, "aria-label", `Delete rule ${n(S) + 1}`);
      },
      [
        () => io(n(b).term),
        () => vt(n(b).paths),
        () => In(n(b).bytes)
      ]
    ), $("click", W, () => e.onmove(n(b), n(S) - 1)), $("click", V, () => e.onmove(n(b), n(S) + 1)), $("click", xe, () => e.ondelete(n(b))), k(m, M);
  });
  var g = p(v, 2);
  {
    var y = (m) => {
      var b = D1(), S = p(f(b), 6), M = f(S);
      q((R, z) => B(M, `${R ?? ""} files · ${z ?? ""}`), [
        () => vt(a().paths),
        () => In(a().bytes)
      ]), k(m, b);
    };
    ee(g, (m) => {
      a() && m(y);
    });
  }
  q(() => B(u, r().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), k(t, o), Mt();
}
Ct(["click"]);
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
function B1(t, e) {
  const r = new Map(e.map((o) => [o.key, o]));
  let a = !1;
  const s = t.map((o) => {
    const l = r.get(o.key);
    return l === void 0 || q1(o.ids, l.ids) ? o : (a = !0, l);
  });
  return a ? s : t;
}
function q1(t, e) {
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
function H1(t) {
  return {
    stacks: t.filter((e) => e.ids.length > 1).length,
    photos: t.reduce((e, r) => e + r.ids.length, 0)
  };
}
function Y1(t) {
  const e = Object.entries(t.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${Mu(t.stacking)} sort=${t.sort} filters=${e.length ? e.join(",") : "none"}`;
}
function Mu(t) {
  return t.on ? t.level === null ? "on" : `on level=${t.level}` : "off";
}
function U1(t, e) {
  const r = e.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return Y1(t) + `
` + r;
}
function W1() {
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
    rowOf: (c) => e[Eu(e, c)],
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
function Eu(t, e) {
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
  const u = Eu(t, s);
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
function G1(t, e, r, a = null) {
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
function Wo({ rungs: t }, e) {
  const a = (t.filter((l) => l.y <= e).at(-1) ?? t[0]).slots.filter(Boolean), s = a.filter((l) => l.y <= e).at(-1);
  if (!s) return { day: a[0].day, top: a[0].top };
  const o = s.tall ? Math.min(1, (e - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var V1 = /* @__PURE__ */ A("<b> </b>"), X1 = /* @__PURE__ */ A("<div><span> </span> <!></div>"), Z1 = /* @__PURE__ */ A('<div role="presentation" aria-hidden="true"></div>');
function J1(t, e) {
  St(e, !0);
  let r = re(e, "months", 19, () => []), a = re(e, "hidden", 3, !1);
  const s = 140;
  let o = /* @__PURE__ */ ne(
    null
    // the day it was when the month last changed; null is undated
  ), l = /* @__PURE__ */ ne(
    0
    // the edge, in px
  ), i = /* @__PURE__ */ ne(
    null
    // the pointer, down the edge
  ), c = /* @__PURE__ */ ne(!1), d = /* @__PURE__ */ ne(
    !1
    // the pointer is at the edge
  ), u = /* @__PURE__ */ ne(
    null
    // the year that is open
  );
  const h = /* @__PURE__ */ H(() => r().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), v = /* @__PURE__ */ H(() => G1(r(), n(h), n(l), n(u))), g = /* @__PURE__ */ H(() => n(v).rungs), y = /* @__PURE__ */ H(() => n(i) === null || !n(g).length ? null : Wo(n(v), n(i))), m = /* @__PURE__ */ H(() => {
    const O = Array.from({ length: 12 }, (I, W) => Of(`2001-${String(W + 1).padStart(2, "0")}-01`).name[0]);
    return n(v).newest ? O.reverse() : O;
  });
  Pt(() => {
    const O = n(o)?.slice(0, 4);
    if (n(c) || !O) return;
    const I = setTimeout(() => x(u, O, !0), s);
    return () => clearTimeout(I);
  });
  let b = null;
  Pt(() => {
    a() || !r().length || (b = null, en(M));
  });
  function S({ day: O, top: I }) {
    window.scrollTo(0, I), b = { day: O, y: window.scrollY }, M();
  }
  function M() {
    b?.y !== window.scrollY && (b = null);
    const O = b ? b.day : e.dayAt(window.scrollY);
    O !== void 0 && O?.slice(0, 7) !== n(o)?.slice(0, 7) && x(o, O, !0), n(o) && x(u, n(u) ?? n(o).slice(0, 4), !0);
  }
  Pt(() => (document.documentElement.classList.toggle("years", !a()), () => document.documentElement.classList.remove("years"))), gn(() => (window.addEventListener("scroll", M, { passive: !0 }), () => window.removeEventListener("scroll", M)));
  const R = (O) => Math.max(0, Math.min(n(l), O.clientY - O.currentTarget.getBoundingClientRect().top));
  function z(O) {
    O.button !== 0 || !n(g).length || (O.preventDefault(), O.currentTarget.setPointerCapture(O.pointerId), x(c, !0), x(i, R(O), !0), S(Wo(n(v), n(i))));
  }
  function D(O) {
    const I = n(i);
    x(i, R(O), !0), n(c) && n(i) !== I && S(Wo(n(v), n(i)));
  }
  function N(O) {
    x(c, !1), x(i, null), O.pointerType !== "mouse" && x(d, !1);
  }
  function Y() {
    n(c) || (x(d, !1), x(i, null));
  }
  var C = Z1();
  let L, E;
  gt(C, 21, () => r().length > 1 ? n(g) : [], (O) => O.year, (O, I) => {
    const W = /* @__PURE__ */ H(() => n(o)?.startsWith(n(I).year));
    var V = X1();
    let xe, G;
    var X = f(V);
    let K;
    var _e = f(X), ce = p(X, 2);
    gt(ce, 17, () => n(I).slots, Jn, (he, ie, te) => {
      var Se = V1();
      let Ee;
      Dt(Se, "", {}, { "--slot": te + 1 });
      var ye = f(Se);
      q(
        (ke) => {
          Ee = qe(Se, 1, "svelte-13u5rpl", null, Ee, ke), B(ye, n(ie) ? n(m)[te] : "");
        },
        [
          () => ({
            none: !n(ie),
            here: n(W) && n(ie)?.day.startsWith(n(o).slice(0, 7)),
            aim: n(ie) && n(ie).day === n(y)?.day
          })
        ]
      ), k(he, Se);
    }), q(
      (he, ie) => {
        xe = qe(V, 1, "rung svelte-13u5rpl", null, xe, { open: n(v).named && n(I).year === n(u) }), G = Dt(V, "", G, { "--y": `${n(I).y ?? ""}px` }), K = qe(X, 1, "svelte-13u5rpl", null, K, he), B(_e, ie);
      },
      [
        () => ({
          here: n(W),
          aim: n(y)?.day.startsWith(n(I).year)
        }),
        () => n(I).year.slice(2)
      ]
    ), k(O, V);
  }), q(() => {
    L = qe(C, 1, "edge svelte-13u5rpl", null, L, { using: n(d) }), de(C, "hidden", a()), E = Dt(C, "", E, { "--pitch": `${n(v).pitch ?? ""}px` });
  }), At("pointerenter", C, () => x(d, !0)), $("pointerdown", C, z), $("pointermove", C, D), $("pointerup", C, N), At("pointercancel", C, N), At("pointerleave", C, Y), Kr(C, "clientHeight", (O) => x(l, O)), k(t, C), Mt();
}
Ct(["pointerdown", "pointermove", "pointerup"]);
const na = 640, Q1 = na * na / 2, yr = 32, Ci = 24, Oi = 8, $1 = 3, em = 15e3, tm = 2, nm = 4, rm = 80;
function am(t, e, r) {
  const a = t.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), d = [], u = [];
  let h = [], v = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), y = /* @__PURE__ */ new Set(), m = 0, b = 0, S = 0, M = 0, R = !1, z = !1;
  function D(I) {
    if (!z) {
      h = I.slice(0, yr * (R ? s.length : Ci)), v = new Set(h);
      for (let W = h.length - 1; W >= 0; W--) {
        const V = o.get(h[W]);
        V !== void 0 && (o.delete(h[W]), o.set(h[W], V));
      }
      N();
    }
  }
  function N() {
    const I = performance.now();
    for (; !z && S < $1 && d.length < Oi * 2; ) {
      const W = [];
      for (const V of h)
        if (!(o.has(V) || i.has(V) || I - (c.get(V) ?? -1 / 0) < em) && W.push(V) === Oi)
          break;
      if (!W.length) return;
      for (const V of W) i.add(V);
      Y(W);
    }
  }
  async function Y(I) {
    S++;
    try {
      const W = await fetch("/g?l=" + I.join("."));
      if (!W.ok) throw new Error(String(W.status));
      const V = new Uint8Array(await W.arrayBuffer());
      let xe = I.length;
      I.forEach((G, X) => {
        if (V[X] !== 1) {
          c.set(G, performance.now()), i.delete(G);
          return;
        }
        d.push({ hash: G, data: V.subarray(xe, xe += Q1) });
      });
    } catch {
      for (const W of I)
        c.set(W, performance.now()), i.delete(W);
    }
    S--, !z && (d.length && !M && (M = requestAnimationFrame(E)), N());
  }
  function C() {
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
    for (let V = yr - 1; V >= 0; V--) l.push(W + V);
    R = s.length === Ci;
  }
  function E() {
    if (M = 0, z) return;
    for (; u.length && t.getSyncParameter(u[0], t.SYNC_STATUS) === t.SIGNALED; )
      t.deleteSync(u.shift());
    const I = performance.now() + 2;
    for (; d.length && u.length < nm && performance.now() < I; ) {
      for (let W = 0; W < tm && d.length; ) {
        const { hash: V, data: xe } = d.shift();
        if (i.delete(V), !v.has(V)) continue;
        const G = C();
        if (G === null) {
          c.set(V, performance.now());
          continue;
        }
        t.bindTexture(a, s[Math.floor(G / yr)]), t.compressedTexSubImage3D(a, 0, 0, 0, G % yr, na, na, 1, e, xe), o.set(V, G), y.add(V), W++;
      }
      u.push(t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE, 0)), t.flush();
    }
    d.length && (M = requestAnimationFrame(E)), y.size && !b && (b = setTimeout(O, Math.max(0, m + rm - performance.now()))), N();
  }
  function O() {
    b = 0, m = performance.now();
    const I = y;
    y = /* @__PURE__ */ new Set(), r(I);
  }
  return {
    SIDE: na,
    want: D,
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
const Br = 256, Li = Br * Br / 2, sm = 0.9, ka = 256, om = 128, lm = 64, Ni = 2, im = 2, cm = 5e3, um = 8, dm = 16, fm = 4, hm = 5, Ii = 1, Di = [4, 4, 4, 4, 3, 2], Ko = 21, Wl = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, vm = 12, gm = `#version 300 es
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
}`, pm = `#version 300 es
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
const bl = (t) => t > Br * sm;
function mm(t, e, r, a, s) {
  const o = s ? r - e * (1 + Ii) : e * Ii;
  return Math.round(Math.max(0, Math.min(t - o, a - r)));
}
function bm(t) {
  const e = t.createProgram();
  for (const [r, a] of [[t.VERTEX_SHADER, gm], [t.FRAGMENT_SHADER, pm]]) {
    const s = t.createShader(r);
    t.shaderSource(s, a), t.compileShader(s), t.attachShader(e, s);
  }
  return t.linkProgram(e), t.getProgramParameter(e, t.LINK_STATUS) ? e : null;
}
function _m(t, e) {
  const r = document.createElement("canvas");
  r.className = "painted", r.setAttribute("aria-hidden", "true");
  const a = r.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = a?.getExtension("WEBGL_compressed_texture_s3tc"), o = a && s ? bm(a) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = a.TEXTURE_2D_ARRAY, c = a.getParameter(a.MAX_TEXTURE_SIZE), d = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set(), v = [];
  let g = 0, y = !1, m = !1;
  a.useProgram(o);
  const b = (Le) => a.getUniformLocation(o, Le), S = b("size"), M = b("from"), R = b("to"), z = b("turn"), D = b("spread"), N = b("side"), Y = a.createBuffer();
  a.bindBuffer(a.ARRAY_BUFFER, Y);
  for (const Le of Di.keys())
    a.enableVertexAttribArray(Le), a.vertexAttribDivisor(Le, 1);
  a.enable(a.BLEND);
  const C = am(a, l, (Le) => {
    for (const Ge of Le) Ie.has(Ge) && (fe = !0);
    fe && e.arrived();
  }), L = [];
  let E = 0, O = !1, I = 0, W = 0;
  function V() {
    for (; !m && !y && !O && E < Ni && E + L.length < Ni + im; ) {
      const Le = e.next(lm);
      if (!Le.length) break;
      for (const Ge of Le) u.add(Ge);
      G(Le);
    }
    m || E || L.length || (h.size && !y && !W && I < um && (W = setTimeout(xe, cm * 2 ** Math.min(I++, 4))), e.idle());
  }
  function xe() {
    clearTimeout(W), W = 0, O = !1;
    for (const Le of h) u.delete(Le);
    h.clear(), V();
  }
  async function G(Le) {
    E++;
    try {
      const Ge = await fetch("/g?s=" + Le.join("."));
      if (!Ge.ok) throw new Error(String(Ge.status));
      const tt = new Uint8Array(await Ge.arrayBuffer()), ut = Le.filter((at, De) => tt[De] === 1);
      ut.length && (L.push({ hashes: ut, data: tt.subarray(Le.length) }), I = 0), Le.forEach((at, De) => tt[De] === 1 || h.add(at));
    } catch {
      for (const Ge of Le) h.add(Ge);
      O = !0;
    }
    E--, !m && (L.length && _e(), V());
  }
  const X = [];
  let K = 0;
  function _e() {
    !K && !m && (K = requestAnimationFrame(ce));
  }
  function ce() {
    if (K = 0, m) return;
    for (; X.length && a.getSyncParameter(X[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(X.shift());
    const Le = performance.now() + 2;
    let Ge = !1;
    for (; L.length && !y && X.length < fm && performance.now() < Le; ) {
      const tt = L[0], ut = g % ka;
      if (ut === 0 && !he()) break;
      const at = Math.min(dm, tt.hashes.length, ka - ut);
      a.bindTexture(i, v[Math.floor(g / ka)]), a.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        ut,
        Br,
        Br,
        at,
        l,
        tt.data.subarray(0, at * Li)
      );
      for (const De of tt.hashes.splice(0, at))
        d.set(De, g++), ke.has(De) && (fe = !0);
      tt.data = tt.data.subarray(at * Li), tt.hashes.length || L.shift(), X.push(a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE, 0)), a.flush(), Ge = !0;
    }
    y && (L.length = 0), Ge && e.arrived(), L.length && _e(), V();
  }
  function he() {
    if (v.length >= om)
      return y = !0, !1;
    const Le = a.createTexture();
    return a.bindTexture(i, Le), a.texStorage3D(i, 1, l, Br, Br, ka), a.getError() !== a.NO_ERROR ? (a.deleteTexture(Le), y = !0, !1) : (a.texParameteri(i, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(i, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(i, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), v.push(Le), !0);
  }
  let ie = 0, te = 0, Se = 0, Ee = 0, ye = !0;
  const ke = /* @__PURE__ */ new Set(), Ie = /* @__PURE__ */ new Set();
  let Be = /* @__PURE__ */ new Set(), fe = !1, Te = "";
  function le() {
    const Le = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Le === Te && !ye) return !1;
    Te = Le;
    const { rim: Ge, ink: tt, drops: ut, shine: at, dim: De } = Wl[Te];
    return a.uniform1f(b("px"), Ee), a.uniform4fv(b("rim"), Ge), a.uniform3fv(b("shadow"), tt), a.uniform3fv(b("drops"), ut), a.uniform1f(b("shine"), at), a.uniform1f(b("dim"), De), !0;
  }
  function pe(Le, Ge, tt) {
    Ge === te && Le === Se && tt === Ee || (te = Ge, Se = Le, Ee = tt, r.width = Math.round(Le * tt), r.height = Math.round(Ge * tt), r.style.width = Le + "px", r.style.height = Ge + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(S, r.width, r.height), ye = !0);
  }
  function Qe({ rows: Le, items: Ge, width: tt, look: ut, top: at, upward: De, vh: ht, whole: pt, between: Ot }) {
    if (m || tt <= 0) return;
    const Q = window.devicePixelRatio || 1, se = Math.min(ht * hm, Math.ceil(pt), Math.floor(c / Q));
    if (r.hidden = se <= 0, r.hidden) return;
    pe(tt, se, Q), le() && (ye = !0);
    const Pe = mm(at, ht, te, pt, De), Ae = at - ie < ht * (De ? 2 : 0.25) && ie > 0 || ie + te - at - ht < ht * (De ? 0.25 : 2) && ie + te < pt;
    if (!ye && (!Ae || Pe === ie)) return;
    ye = !1, ie = Pe, r.style.transform = "translateY(" + ie + "px)";
    const st = [], it = Ot(ie, ie + te);
    for (let U = it ? it[0] : 0; it && U <= it[1]; U++) {
      const { top: be, height: Ce } = Le[U];
      for (const { index: ae, x: ge, w: we, dy: Z } of Pr(Le[U], Ge, tt, ut)) {
        const ve = { x: ge, y: be + Z, w: we, h: Ce - Z };
        st.push({ index: ae, a: ve, b: ve, fade: 0 });
      }
    }
    const et = ft(st, Ge, ut, ie, ie);
    a.clear(a.COLOR_BUFFER_BIT), a.bindBuffer(a.ARRAY_BUFFER, Y), a.bufferData(a.ARRAY_BUFFER, et.data, a.STREAM_DRAW), ze(et);
  }
  function ft(Le, Ge, tt, ut, at) {
    const De = Ee;
    ke.clear(), Ie.clear(), Be = /* @__PURE__ */ new Set(), fe = !1;
    const ht = [[], []];
    let pt = 0;
    const Ot = (Ae, st, it, et, U, be, Ce) => {
      let ae = d.get(Ae.s);
      ae === void 0 && (ke.add(Ae.s), ae = d.get(st.s), Ae = st);
      let ge = ae === void 0 ? null : v[Math.floor(ae / ka)], we = ae === void 0 ? -1 : ae % ka;
      const Z = bl(Math.max(et.w, et.h, U.w, U.h) * De);
      if (be <= 0 && (Z || ae === void 0)) {
        const We = C.find(Ae.s);
        We && ({ texture: ge, layer: we } = We), Z && (We ? Be : Ie).add(Ae.s);
      }
      const [ve, Ue] = ml(Ae, et.w, et.h), [Je, nt] = et === U ? [ve, Ue] : ml(Ae, U.w, U.h), Ne = ht[Ce ? 0 : 1][Math.max(0, be)] ??= /* @__PURE__ */ new Map();
      let Fe = Ne.get(ge);
      Fe || Ne.set(ge, Fe = []), Fe.push(
        et.x * De,
        (et.y - ut) * De,
        et.w * De,
        et.h * De,
        U.x * De,
        (U.y - at) * De,
        U.w * De,
        U.h * De,
        ve,
        Ue,
        Je,
        nt,
        we,
        (be < 0 ? 3 : 5) * De,
        be,
        Ce,
        it[0],
        it[1],
        it[2],
        Math.min(et.shown ?? et.h, et.h) * De,
        Math.min(U.shown ?? U.h, U.h) * De
      ), pt++;
    };
    for (const { index: Ae, a: st, b: it, fade: et } of Le) {
      const U = Ge[Ae], be = d.has(U.s) ? [0, 0, 0] : e.colour(U);
      if (!be) {
        ke.add(U.s);
        continue;
      }
      const Ce = pl(tt, U);
      if (Ot(U, U, be, st, it, Ce.length ? 0 : -1, et), !Ce.length) continue;
      const ae = Fi(tt, Ce.length, st), ge = st === it ? ae : Fi(tt, Ce.length, it);
      Ce.forEach((we, Z) => Ot(we, U, be, ae[Z], ge[Z], Z + 1, et));
    }
    for (const Ae of ht) Ae.reverse();
    const Q = new Float32Array(pt * Ko);
    let se = 0;
    for (const Ae of ht.flat())
      for (const st of Ae?.values() ?? [])
        Q.set(st, se), se += st.length;
    const Pe = ht.map(
      (Ae) => Ae.filter(Boolean).map(
        (st) => [...st].map(([it, et]) => ({ texture: it, floats: et.length }))
      )
    );
    return { data: Q, passes: Pe };
  }
  function ze({ passes: Le }) {
    let Ge = 0;
    for (const tt of Le)
      for (const ut of tt) {
        tt.length > 1 && (a.blendFunc(a.DST_ALPHA, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(D, vm * Ee), Re(Ge, ut.reduce((at, { floats: De }) => at + De, 0))), a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(D, 0);
        for (const { texture: at, floats: De } of ut)
          a.bindTexture(i, at), a.uniform1f(N, v.includes(at) ? Br : C.SIDE), Re(Ge, De), Ge += De;
      }
  }
  function Re(Le, Ge) {
    let tt = Le * 4;
    Di.forEach((ut, at) => {
      a.vertexAttribPointer(at, ut, a.FLOAT, !1, Ko * 4, tt), tt += ut * 4;
    }), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, Ge / Ko);
  }
  const Ze = a.createBuffer();
  let $e = null;
  function rt(Le, Ge, tt, { width: ut, top: at, vh: De }) {
    if (m) return;
    const ht = window.devicePixelRatio || 1;
    r.hidden = !1, pe(ut, Math.max(te, De), ht), (at < ie || at + De > ie + te) && (ie = at < ie ? at : at + De - te, r.style.transform = "translateY(" + ie + "px)"), le(), ye = !0, a.bindBuffer(a.ARRAY_BUFFER, Ze), ($e?.near !== Le.near || fe) && ($e = { near: Le.near, set: ft(Le.near, Le.items, Le.look, ...Le.down) }, a.bufferData(a.ARRAY_BUFFER, $e.set.data, a.STATIC_DRAW), C.pin(Be)), a.uniform1f(M, (Ge[0] + at - ie) * ht), a.uniform1f(R, (Ge[1] + at - ie) * ht), a.uniform1f(z, tt), a.clear(a.COLOR_BUFFER_BIT), a.enable(a.SCISSOR_TEST), a.scissor(0, Math.floor((ie + te - at - De) * ht), r.width, Math.ceil(De * ht) + 1), ze($e.set), a.disable(a.SCISSOR_TEST);
  }
  function ot() {
    $e = null, C.pin(/* @__PURE__ */ new Set()), a.uniform1f(M, 0), a.uniform1f(z, 0), ye = !0;
  }
  function _t() {
    m = !0, clearTimeout(W), cancelAnimationFrame(K), L.length = 0, d.clear(), C.stop(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    m || (_t(), e.lost());
  }), t.prepend(r), {
    paint: Qe,
    glide: rt,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: ot,
    /** Whether a photograph's picture is here to draw. */
    has: (Le) => d.has(Le),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: C.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (Le) => Be.has(Le),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Le) => u.has(Le),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      I = 0, O ? xe() : V();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      ye = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return fe && (ye = !0), fe;
    },
    destroy() {
      _t(), a.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const $t = 8, $r = 18, jr = 5, vo = 24, wm = 1, ym = 400, xm = 380, ji = 50, km = 16, Tu = (t, e, r) => t + (e - t) * r;
function Go(t, e, r, a, s = () => 0) {
  return Hl(t, e, r, a).map(({ rest: o, open: l }, i) => {
    const c = Tu(o.y, l.y, s(i));
    return { x: r * (1 - o.s) / 2, y: c + a * (1 - o.s) / 2, w: r * o.s, h: a * o.s };
  });
}
const za = ([t, e, r], a = 1) => `rgb(${t * 255} ${e * 255} ${r * 255} / ${a})`, Bi = /* @__PURE__ */ new Map();
function Sm(t, e) {
  const r = `${t} ${e}`;
  let a = Bi.get(r);
  if (a) return a;
  const { rim: s, ink: o, drops: l } = Wl[t];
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
function Mm(t) {
  const e = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  let l = 0;
  function i(u) {
    u && a.add(u), l ||= requestAnimationFrame((h) => {
      l = 0;
      for (const v of s) v.draw(h);
      for (const v of [...a].slice(0, wm))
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
      r.delete(u), g && (e.set(u, g), e.size > ym && e.delete(e.keys().next().value));
      for (const y of h) y.came(u);
    }
  }
  function d() {
    const u = document.createElement("canvas");
    u.className = "deck", u.setAttribute("aria-hidden", "true"), u.hidden = !0;
    const h = u.getContext("2d", { willReadFrequently: !0 }), v = /* @__PURE__ */ new Set();
    let g = null, y = !1, m = 0, b = 0, S = [], M = [];
    const R = { came: z, draw: D };
    function z(C) {
      v.delete(C), v.size || i(R);
    }
    function D(C, L = !1) {
      if (!g) return;
      const { frames: E, w: O, h: I, look: W, tint: V } = g;
      let xe = !1;
      M = E.map((Ee, ye) => {
        const ke = Math.min(1, Math.max(0, (C - b - ji - (ye + 1) * km) / xm));
        return xe ||= ke < 1 && S[ye] !== m, Tu(S[ye] ?? 0, m, 1 - (1 - ke) ** 3);
      }), xe ? s.add(R) : s.delete(R);
      const G = window.devicePixelRatio || 1, X = Go(W, E.length, O, I, () => 1), K = Math.ceil($t - X[X.length - 1].y), _e = Math.round((O + $t * 2) * G), ce = Math.round((K + $r) * G);
      (u.width !== _e || u.height !== ce) && (u.width = _e, u.height = ce, u.style.width = O + $t * 2 + "px", u.style.height = K + $r + "px", u.style.top = -K + "px", u.style.left = -$t + "px");
      const he = document.documentElement.dataset.theme === "light" ? "light" : "dark", ie = y ? getComputedStyle(u).getPropertyValue("--accent") : "";
      h.setTransform(1, 0, 0, 1, 0, 0), h.clearRect(0, 0, _e, ce), h.setTransform(G, 0, 0, G, $t * G, K * G);
      const te = Go(W, E.length, O, I, (Ee) => M[Ee]);
      for (let Ee = te.length - 1; Ee >= 0; Ee--)
        N(te[Ee], E[Ee], V, Ee + 1, he, G, ie, L);
      if (L) return;
      const Se = h.createLinearGradient(0, jr - 1, 0, $r);
      Se.addColorStop(0, "rgb(0 0 0 / 0)"), Se.addColorStop(1, "rgb(0 0 0 / 1)"), h.globalCompositeOperation = "destination-out", h.fillStyle = Se, h.fillRect(-$t, jr - 1, O + $t * 2, $r), h.globalCompositeOperation = "source-over";
    }
    function N({ x: C, y: L, w: E, h: O }, I, W, V, xe, G, X, K) {
      const { shine: _e, dim: ce, rim: he } = Wl[xe];
      if (K) {
        const Ie = (Be, fe) => {
          h.beginPath(), h.roundRect(C - Be, L - Be, E + Be * 2, $r - L + jr * 2, jr + Be), h.fillStyle = fe, h.fill();
        };
        Ie(1, za(he, he[3])), Ie(0, za(W.map((Be) => Be * (1 - ce * V))));
        return;
      }
      const ie = Sm(xe, G), te = Math.min(vo, E / 2 + $t) * G, Se = Math.min(O, $r - L), Ee = (Ie, Be, fe, Te, le) => h.drawImage(ie, Ie, 0, Be, le * G, fe, L - $t, Te, le);
      Ee(0, te, C - $t, te / G, $t + Se), Ee(vo * G, G, C - $t + te / G, E + $t * 2 - te * 2 / G, $t + 1), Ee(ie.width - te, te, C + E + $t - te / G, te / G, $t + Se);
      const ye = (Ie = 0) => h.roundRect(C, L + Ie, E, Se + jr, [jr, jr, 0, 0]);
      h.save(), h.beginPath(), ye(), h.fillStyle = za(W), h.fill(), h.clip();
      const ke = e.get(I.s);
      if (ke) {
        const [Ie, Be] = ml({ w: ke.width, h: ke.height }, E, O), [fe, Te] = [ke.width * Ie, ke.height * Be], [le, pe] = [(ke.width - fe) / 2, (ke.height - Te) / 2];
        h.drawImage(ke, le, pe, fe, Te * Se / O, C, L, E, Se);
      }
      h.globalAlpha = X ? 0.5 : ce * V, h.fillStyle = X || "#000", h.fillRect(C, L, E, Se), _e && (h.beginPath(), ye(), ye(1), h.globalAlpha = _e, h.fillStyle = "#fff", h.fill("evenodd")), h.restore();
    }
    function Y() {
      for (const C of v) {
        const L = r.get(C);
        L && (L.decks.delete(R), !L.decks.size && (L.halt.abort(), r.delete(C)));
      }
      v.clear();
    }
    return {
      el: u,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. */
      show(C, L, E, O, I) {
        Y(), g = { frames: C, w: L, h: E, look: O, tint: I ?? [0.12, 0.12, 0.14] }, u.hidden = !1, o.add(R), [m, b, S] = [0, 0, C.map(() => 0)];
        for (const { s: W } of C) {
          const V = e.get(W);
          if (V) {
            e.delete(W), e.set(W, V);
            continue;
          }
          v.add(W), r.has(W) ? r.get(W).decks.add(R) : c(W, /* @__PURE__ */ new Set([R]));
        }
        D(performance.now(), v.size > 0);
      },
      /** The cover is another size. */
      resize(C, L) {
        g && (Object.assign(g, { w: C, h: L }), D(performance.now()));
      },
      hide() {
        g && (Y(), g = null, y = !1, u.hidden = !0, o.delete(R), a.delete(R), s.delete(R));
      },
      /** Pointed at, or not any more. */
      open(C) {
        !g || m === Number(C) || ([S, m, b] = [M, Number(C), performance.now()], C || (b -= ji), s.add(R), i(R));
      },
      /** Selected, or not any more. */
      wash(C) {
        y !== C && (y = C, g && i(R));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!g) return /* @__PURE__ */ new Map();
        const C = Go(g.look, g.frames.length, g.w, g.h, (L) => M[L]);
        return new Map(g.frames.map(({ id: L }, E) => [L, C[E]]));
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
const Em = 1.35, Tm = 1.55, Am = 1.1, Rm = 25, Pm = 15;
function zm({ size: t, speed: e }, r, a, s = !1) {
  const o = s ? Rm : Pm, l = a / 1e3, i = Math.log(t / r), c = (e + o * i) * l, d = Math.exp(-o * l), u = (i + c) * d, h = (e - o * c) * d;
  return Math.abs(u) < 4e-4 && Math.abs(h) < 0.01 ? { size: r, speed: 0 } : { size: r * Math.exp(u), speed: h };
}
function qi(t, e, r = null) {
  const a = e > t, s = (i, c) => a ? i / c : c / i, o = Yl.filter((i) => s(i, t) > 1);
  a || o.reverse();
  const l = o.filter((i) => s(i, t) <= (r ? Tm : Em));
  return r ? l.find((i) => s(r(i), r(t)) >= Am) ?? l.at(-1) ?? null : l.filter((i) => s(e, i) >= 1).at(-1) ?? l[0] ?? null;
}
const Hi = (t, e, r) => Math.log(t / e) / Math.log(r / e);
function Cm(t, e) {
  if (!t) return 1;
  const r = Math.min(1, Math.max(0, (t < 0 ? 1 - e : e) * 1.3 - 0.3));
  return r * r * (3 - 2 * r);
}
function Om({ middle: t, y: e, whole: r, head: a, foot: s, vh: o }) {
  return Math.min(a, Math.max(o - s - r, e - t));
}
function Lm(t, e, r, a) {
  const s = (m, b) => {
    const S = m.rows[b];
    return Pr(S, m.items, m.width, m.look).map(({ index: M, x: R, w: z, dy: D }) => ({
      index: M,
      x: R,
      y: S.top + D,
      w: z,
      h: S.height - D,
      top: S.top
    }));
  }, o = _n(t.rows, ...r), l = _n(e.rows, ...a);
  if (!o || !l) return [];
  const i = Math.min(t.rows[o[0]].from, e.rows[l[0]].from), c = Math.max(t.rows[o[1]].to, e.rows[l[1]].to), { ofA: d, ofB: u } = Im(t.rows, e.rows, i, c, t.middle, r[1] - r[0]), h = [], v = ({ x: m, w: b }) => m + b <= 0 || m >= t.width, g = (m, [b, S]) => m.top + m.height >= b && m.top <= S;
  for (const [m, b] of d) {
    if (!g(t.rows[m], r) && !g(e.rows[b], a)) continue;
    const S = s(t, m), M = s(e, b), R = Math.max(S[0].index, M[0].index), z = Math.min(S[S.length - 1].index, M[M.length - 1].index), D = (N, Y) => N[Y - N[0].index];
    for (const N of S) {
      const { index: Y } = N, C = Y >= R && Y <= z, L = Y < R ? R : z, E = C ? D(M, Y) : Yi(N, D(S, L), D(M, L));
      h.push({ index: Y, a: N, b: E, only: C ? 0 : -1, fade: C || v(E) ? 0 : -1 });
    }
    for (const N of M) {
      const { index: Y } = N;
      if (Y >= R && Y <= z) continue;
      const C = Y < R ? R : z, L = Yi(N, D(M, C), D(S, C));
      h.push({ index: Y, a: L, b: N, only: 1, fade: v(L) ? 0 : 1 });
    }
  }
  const y = (m, b, S, M, R) => {
    const [z, D] = go(m.rows, i, c);
    for (let N = z; N <= D; N++) {
      if (M.has(N) || !g(m.rows[N], S)) continue;
      const Y = Dm(m, b, M, N);
      for (const C of s(m, N)) {
        const L = Y(C);
        h.push({ index: C.index, a: R < 0 ? C : L, b: R < 0 ? L : C, only: R, fade: R });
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
function Nm(t, e, r) {
  let [a] = go(t, e, r), s = 0;
  for (; t[a] && t[a].from < r; a++)
    s += (Math.min(r, t[a].to) - Math.max(e, t[a].from)) * Math.log(t[a].height);
  return Math.exp(s / (r - e));
}
function Im(t, e, r, a, s = 0, o = 1 / 0) {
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
function Dm(t, e, r, a) {
  const s = e.size / t.size, o = (v) => v.top + v.height / 2, l = (v) => {
    for (let g = a + v; t.rows[g] && Math.abs(g - a) < 12; g += v)
      if (r.has(g)) return { here: o(t.rows[g]), there: o(e.rows[r.get(g)]) };
    return null;
  }, i = o(t.rows[a]), c = l(-1), d = l(1), u = c ?? d ?? { here: t.middle, there: e.middle }, h = c && d ? c.there + (d.there - c.there) * (i - c.here) / (d.here - c.here) : u.there + (i - u.here) * s;
  return (v) => ({ ...v, y: v.y + h - i, top: v.top + h - i });
}
const Ui = 2500, Fm = 6e4, jm = 1500, Wi = 2, Bm = 200, Ki = 0.5, qm = 2, Hm = 2, Ym = 3e3, Um = 4, Gi = 1, Vo = 2, Vi = 4, Wm = 3e7, qs = 1.2, Hs = 110, Km = 40, Gm = 2200, Xi = 120, Vm = 450, Xm = 4, Zm = 80, Zi = 150, Jm = 900, Qm = 4, $m = 400, Ji = 4, Qi = 1, e0 = 200, Vt = /* @__PURE__ */ new WeakMap();
function t0(t) {
  return Vt.get(t).photo.getBoundingClientRect();
}
function n0(t) {
  const { cards: e, photo: r, deck: a } = Vt.get(t), s = /* @__PURE__ */ new Map(), o = r.getBoundingClientRect();
  for (const [l, { x: i, y: c, w: d, h: u }] of a?.boxes() ?? [])
    s.set(l, new DOMRect(o.left + i, o.top + c, d, u));
  for (const l of e)
    l.hidden || s.set(Number(l.dataset.id), l.getBoundingClientRect());
  return s;
}
function r0(t, e, r) {
  const a = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], d = [];
  let u = null;
  const h = Mm(bi);
  let v = 0, g = r.look ?? "plain", y = g, m = r.order ?? null, b = r.beside ?? !1, S = r.tall ?? Ha, M = Pa(S), R = 0, z = null, D = null, N = null, Y = null, C = !1, L = !1, E = 0, O = 0, I = 0, W = r.onState || (() => {
  }), V = !0, xe = 0, G = !1, X = !1, K = null, _e = !1;
  function ce(w) {
    if (E <= 0) return;
    const T = s.length, P = Oe ? Oe.began : M;
    if (v = Zs(s, a, v, E, w, g, m, b, P), s.length > T) {
      const F = s[s.length - 1];
      R = F.top + F.height + tn;
      for (const J of s.slice(T)) o.push(...qo(J, a, E, g));
    }
    ie();
  }
  function he() {
    if (D === null || C || E <= 0 || v >= D) return 0;
    const w = s.length ? v / s.length : Math.max(1, E / M), T = s.length ? R / s.length : M + tn, P = Math.round((D - v) / w * T);
    return Math.max(0, Math.min(P, Wm - R));
  }
  function ie() {
    t.style.height = R + he() + "px", e.style.top = Math.max(0, R - 1) + "px";
  }
  function te() {
    return window.scrollY - t.offsetTop;
  }
  function Se(w) {
    for (const J of [c, i])
      for (let ue = J.length - 1; ue >= 0; ue--)
        if (J[ue].classList.contains("stacked") === w) return J.splice(ue, 1)[0];
    const T = document.createElement("div");
    T.className = w ? "tile stacked" : "tile", T.tabIndex = -1;
    const P = document.createElement("div");
    P.className = "tile-photo";
    const F = document.createElement("img");
    return F.decoding = "async", F.draggable = !1, F.addEventListener("load", () => {
      Vt.get(T).thumbed = !0, $e(T);
    }), F.addEventListener("error", () => T.classList.add("missing")), P.appendChild(F), T.appendChild(P), Vt.set(T, { img: F, photo: P, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), r.extend && r.extend(T), T;
  }
  function Ee(w, T, P = !1) {
    const F = Vt.get(T);
    for (const J of [F.img, ...F.cards.map((ue) => ue.firstChild)])
      J.complete || J.removeAttribute("src");
    if (Ze(F), F.deck?.hide(), F.asked = F.thumbed = !1, T.classList.remove("loaded", "missing", "error", "found"), F.photo.style.backgroundImage = "", l.delete(w), we.delete(w), F.kept = P && !T.contains(document.activeElement), F.kept) {
      c.push(T);
      return;
    }
    T.remove(), i.push(T);
  }
  function ye(w) {
    const T = Vt.get(w);
    if (!T.asked) return;
    T.cards.slice(0, T.frames.length).every((F) => F.firstChild.complete) && w.classList.add("dealt");
  }
  function ke(w, T) {
    const P = Vt.get(w);
    for (!u && !P.deck && (P.deck = h.create(), w.insertBefore(P.deck.el, P.photo)); u && P.cards.length < T; ) {
      const F = document.createElement("div");
      F.className = "print", F.hidden = !0;
      const J = document.createElement("img");
      J.decoding = "async", J.draggable = !1, J.fetchPriority = "low", J.addEventListener("load", () => {
        F.classList.add("in"), ye(w);
      }), J.addEventListener("error", () => ye(w)), F.appendChild(J), w.insertBefore(F, w.firstChild), F.style.setProperty("--deep", String(P.cards.length + 1)), P.cards.push(F);
    }
    P.tally || (P.tally = document.createElement("span"), P.tally.className = "tally-chip", P.tally.textContent = "0", P.photo.appendChild(P.tally));
  }
  function Ie(w, T, P, F, J) {
    const ue = Vt.get(w);
    P.length && ke(w, P.length), w.classList.remove("dealt"), ue.frames = u ? P : [], ue.w = F, ue.h = J, !u && P.length && ue.deck.show(P, F, J, g, se(T));
    for (const _ of ue.cards)
      _.hidden || (_.hidden = !0, _.className = "print");
    ue.tally && (ue.tally.firstChild.data = String(T.n));
  }
  function Be(w, T) {
    const P = Hl(g, w.frames.length, w.w, w.h);
    w.frames.forEach((F, J) => {
      const ue = w.cards[J];
      ue.dataset.id = String(F.id), ue.className = T ? "print" : "print prompt", ue.style.setProperty("--rest", Le(P[J].rest)), ue.style.setProperty("--open", Le(P[J].open)), ue.hidden = !1, ue.firstChild.src = bi(F.s);
    });
  }
  const fe = /* @__PURE__ */ new Set(), Te = /* @__PURE__ */ new Map();
  let le = 0;
  const pe = (w, T) => r.sharp && !fe.has(w.s) && pg(w, T.w, T.h, devicePixelRatio);
  function Qe(w = te(), T = window.innerHeight) {
    if (!r.sharp || !V || Oe || u && De >= qs) return;
    const P = u ? 0 : Math.min(T, De * Zi) * (G ? -1 : 1), F = [];
    for (const [J, ue] of l) {
      const _ = Vt.get(ue), j = a[J];
      if (!_.edge && !pe(j, _)) continue;
      const oe = _.y + _.h / 2 - w - T / 2, Me = Math.abs(oe - P) - _.h / 2, Ve = Math.max(_.w, _.h) * devicePixelRatio;
      _.edge && Me > T * 2 ? (Ze(_), $e(ue)) : ta(Ve) > _.edge && Me < T && F.push({ el: ue, item: j, away: Me, long: Ve });
    }
    F.sort((J, ue) => J.away - ue.away);
    for (const { el: J, item: ue, long: _ } of F.slice(0, Xm - le)) ft(J, ue.s, _);
  }
  async function ft(w, T, P) {
    const F = Vt.get(w), J = new Image();
    Re(F), F.coming = J;
    const ue = new Promise((_, j) => F.halt = j);
    F.edge = ta(P), J.alt = "", J.draggable = !1, J.src = co(T, P), le++;
    try {
      const _ = J.decode().catch((j) => {
        if (F.coming !== J || mn || F.edge === ta(1 / 0)) throw j;
        return F.edge = ta(1 / 0), J.src = co(T), J.decode();
      });
      await Promise.race([_, ue]), F.coming === J && ze(F, T, J);
    } catch {
      F.coming === J && (F.coming = null, F.sharp || (F.edge = 0, fe.add(T)));
    }
    $e(w), le--, Qe(ht.top, ht.vh);
  }
  function ze(w, T, P) {
    w.sharp?.remove(), w.sharp = P, w.coming = null, w.img.after(P), Te.delete(T), Te.set(T, { img: P, edge: w.edge }), Te.size > Zm && Te.delete(Te.keys().next().value);
  }
  function Re(w) {
    w.coming?.removeAttribute("src"), w.coming = null, w.halt?.();
  }
  function Ze(w) {
    w.sharp?.remove(), Re(w), w.sharp = null, w.edge = 0;
  }
  function $e(w) {
    const T = Vt.get(w), P = a[Number(w.dataset.index)];
    if (!P || !T.thumbed) return;
    const F = !T.sharp && w.classList.contains("backed") && u?.clear(P.s) && pe(P, T);
    w.classList.toggle("loaded", !F);
  }
  let rt = null, ot = 0;
  function _t(w, T) {
    if (!u) return;
    const P = De === 0;
    if (clearTimeout(ot), P || (ot = setTimeout(() => {
      !V || Oe || (De = 0, _t(te(), window.innerHeight));
    }, Hs)), rt && rt.tall === M && rt.still === P && rt.count === s.length && Math.abs(rt.top - w) < T / 4) return;
    rt = { top: w, tall: M, still: P, count: s.length };
    const J = G ? -1 : 1, ue = w + T / 2 + De * Zi * J, [_, j] = G ? [Ji, Qi] : [Qi, Ji], oe = _n(s, ue - T * (0.5 + _), ue + T * (0.5 + j));
    if (!oe) return u.want([]);
    const Me = [];
    for (let dt = oe[0]; dt <= oe[1]; dt++) {
      const Et = s[dt], yt = (Et.top + Et.height / 2 - ue) * J;
      Me.push({ row: Et, away: yt < 0 ? -yt * 2 : yt });
    }
    Me.sort((dt, Et) => dt.away - Et.away);
    const Ve = [];
    for (const { row: dt } of Me)
      for (const { index: Et, w: yt } of Pr(dt, a, E, g))
        (bl(Math.max(yt, dt.height) * devicePixelRatio) || P && Ve.length < e0) && Ve.push(a[Et].s);
    u.want(Ve);
  }
  const Le = ({ y: w, s: T }) => `translateY(${w.toFixed(2)}px) scale(${T.toFixed(4)})`;
  let Ge = 0;
  function tt(w = te()) {
    if (clearTimeout(Ge), Ge = 0, g === "plain" || !V || !u) return;
    const T = window.innerHeight, P = w - T / 2, F = _n(s, P, P + T * 2);
    if (F)
      for (let J = s[F[0]].from; J < s[F[1]].to; J++) {
        const ue = Vt.get(l.get(J));
        if (!ue || ue.asked || (ue.asked = !0, !ue.frames.length)) continue;
        const _ = l.get(J).classList.contains("backed");
        Be(ue, De === 0 && !ue.kept && !_ && Z.has(J));
      }
  }
  let ut = 0, at = 0, De = 0, ht = { top: 0, vh: window.innerHeight };
  function pt({ top: w, vh: T }) {
    De < qs ? (tt(w), Qe(w, T)) : (u || Qe(w, T), clearTimeout(Ge), Ge = setTimeout(() => {
      De = 0, tt(), Qe();
    }, Hs));
  }
  function Ot(w, T, P, F, J, ue) {
    let _ = l.get(w);
    const j = a[w];
    if (we.delete(w)) {
      const oe = Vt.get(_);
      oe.w = F, oe.h = J, oe.deck?.resize(F, J), _.classList.contains("loaded") || d.push(w);
    }
    if (!_) {
      const oe = pl(g, j);
      _ = Se(oe.length > 0), _.dataset.index = String(w);
      const Me = Vt.get(_).img;
      Ie(_, j, oe, F, J), Me.fetchPriority = ue ? "high" : "low", _.classList.remove("loaded", "missing"), Me.src = Ea(j.s), Me.complete && Me.naturalWidth && (Vt.get(_).thumbed = !0, _.classList.add("loaded"));
      const Ve = u?.has(j.s) ?? !1;
      _.classList.toggle("backed", Ve);
      const dt = pe(j, Vt.get(_)) ? Te.get(j.s) : null;
      dt && !dt.img.isConnected && dt.edge >= ta(Math.max(F, J) * devicePixelRatio) && (Vt.get(_).edge = dt.edge, ze(Vt.get(_), j.s, dt.img)), Ve || d.push(w), r.fill && r.fill(_, j), Q(_), _.isConnected || t.appendChild(_), l.set(w, _);
    }
    Vt.get(_).y = P, _.style.width = F + "px", _.style.height = J + "px", _.style.transform = "translate(" + T + "px," + P + "px)";
  }
  function Q(w) {
    Vt.get(w).deck?.wash(w.dataset.selected === "on" && t.classList.contains("selecting"));
  }
  function se(w) {
    return w.tint === void 0 && (w.tint = w.th ? r.average(w.th) : null), w.tint;
  }
  function Pe(w, T) {
    T.th && (T.url === void 0 && (T.url = r.thumbHash(T.th)), T.url && (Vt.get(w).photo.style.backgroundImage = "url(" + T.url + ")"));
  }
  function Ae() {
    I = 0;
    const w = performance.now() + Um, T = [];
    for (const F of d) {
      const J = l.get(F);
      J && !J.classList.contains("loaded") && T.push(F);
    }
    T.sort((F, J) => Number(Z.has(J)) - Number(Z.has(F)));
    let P = 0;
    for (; P < T.length && performance.now() < w; ) {
      const F = T[P++];
      Pe(l.get(F), a[F]);
    }
    d.length = 0;
    for (const F of T.slice(P)) d.push(F);
    d.length && (I = requestAnimationFrame(Ae));
  }
  const st = /* @__PURE__ */ new Map(), it = [];
  let et = "";
  function U(w, T) {
    const P = o.length ? _n(o, w - T, w + T * 2) : null, F = P ? P.join() : "";
    if (F !== et) {
      et = F;
      for (const [J, ue] of st)
        P && J >= P[0] && J <= P[1] || (st.delete(J), ue.remove(), it.push(ue));
      for (let J = P?.[0] ?? 0; P && J <= P[1]; J++) {
        if (st.has(J)) continue;
        const ue = o[J], _ = it.pop() ?? r.makeHead();
        _.dataset.head = String(J), be(_, ue), t.appendChild(_), st.set(J, _);
      }
    }
  }
  function be(w, T) {
    w.style.width = T.w + "px", w.style.height = T.height + "px", w.style.transform = "translate(" + T.x + "px," + T.top + "px)", r.fillHead(w, T, ae(T.at));
  }
  function Ce() {
    for (const w of st.values())
      w.remove(), it.push(w);
    st.clear(), o.length = 0, et = "";
  }
  function ae(w) {
    const T = Tr(a, w, m);
    let P = w + 1;
    for (; P < a.length && Tr(a, P, m) === T; ) P++;
    return a.slice(w, P);
  }
  let ge = 0;
  const we = /* @__PURE__ */ new Set(), Z = /* @__PURE__ */ new Set();
  let ve = 0, Ue = 0;
  function Je(w, T, P) {
    cancelAnimationFrame(ve), ve = 0;
    const F = P ? 1 / 0 : performance.now() + Hm, J = s[w[0]].from, ue = s[w[1]].to, _ = [];
    for (const Ye of l.keys()) (Ye < J || Ye >= ue) && _.push(Ye);
    const j = [];
    for (let Ye = w[0]; Ye <= w[1]; Ye++) j.push(Ye);
    const oe = window.innerHeight, Me = (Ye) => Ye.top < T + oe && Ye.top + Ye.height > T, Ve = (Ye) => Me(Ye) ? 0 : Ye.top < T === G ? 1 : 2;
    j.sort((Ye, It) => Ve(s[Ye]) - Ve(s[It]) || (G ? It - Ye : Ye - It)), Z.clear();
    for (const Ye of j) {
      if (!Me(s[Ye])) break;
      for (let It = s[Ye].from; It < s[Ye].to; It++) Z.add(It);
    }
    let dt = !1, Et = 0;
    const yt = !He(T, oe);
    for (const Ye of j) {
      const It = s[Ye];
      if (!(!we.size && l.has(It.from) && l.has(It.to - 1))) {
        if (!(yt && Me(It)) && F < 1 / 0 && (dt = Et++ >= qm || performance.now() > F))
          break;
        for (let xn = It.from; xn < It.to && _.length; xn++) {
          const pn = _.pop();
          Ee(pn, l.get(pn), !0);
        }
        nt(It, Me(It));
      }
    }
    for (const Ye of c) Ye.remove();
    for (i.push(...c.splice(0)); _.length && !(dt ||= performance.now() > F); ) {
      const Ye = _.pop();
      Ee(Ye, l.get(Ye));
    }
    dt && (ve = requestAnimationFrame(() => Ne())), d.length && !I && (I = requestAnimationFrame(Ae));
  }
  function nt(w, T) {
    for (const P of Pr(w, a, E, g))
      Ot(P.index, P.x, w.top + P.dy, P.w, w.height - P.dy, T);
  }
  function Ne(w = !1) {
    if (!V || Oe) return;
    const T = window.innerHeight, P = window.scrollY, F = P - t.offsetTop, J = performance.now();
    if (ht = { top: F, vh: T }, P !== ut) {
      G = P > 0 && P < ut;
      const Me = Math.max(1, J - at);
      De += (Math.abs(P - ut) / Me - De) * (1 - Math.exp(-Me / Km)), ut = xe = P, at = J;
    } else J - at >= Hs && (De = 0);
    u?.paint({
      rows: s,
      items: a,
      width: E,
      look: g,
      top: F,
      upward: G,
      vh: T,
      whole: R,
      between: (Me, Ve) => _n(s, Me, Ve)
    }), _t(F, T), U(F, T);
    const ue = He(F, T), _ = ue ? Ki : G ? Vo : Gi, j = ue ? Ki : G ? Gi : Vo, oe = _n(s, F - T * _, F + T * (1 + j));
    if (oe) {
      if (P !== ge && (ge = P, jt = G ? Math.max(0, s[oe[0]].from - Bm) : s[oe[0]].from), clearTimeout(Ue), !w && De >= qs && ue) {
        clearTimeout(Ge), Ue = setTimeout(Ne, Hs);
        return;
      }
      Je(oe, F, w), We(oe, T), pt(ht);
    }
  }
  const Fe = /* @__PURE__ */ new Map();
  function We(w, T) {
    if (u || !r.readAhead || De < qs) return;
    const P = G ? -1 : 1, F = Math.min(De * Jm, T * Qm), J = s[G ? w[0] : w[1]];
    for (let ue = (G ? w[0] : w[1]) + P; s[ue] && !(Math.abs(s[ue].top - J.top) > F); ue += P)
      for (let _ = s[ue].from; _ < s[ue].to; _++) {
        const { s: j } = a[_];
        if (Fe.has(j)) continue;
        const oe = new Image();
        oe.fetchPriority = "low", oe.src = Ea(j), Fe.set(j, oe);
      }
    for (const [ue, _] of Fe) {
      if (Fe.size <= $m) break;
      _.complete || _.removeAttribute("src"), Fe.delete(ue);
    }
  }
  function He(w, T) {
    const P = u && _n(s, w, w + T);
    if (!P) return !1;
    const F = s[P[0]].from, J = s[P[1]].to;
    let ue = 0;
    for (let _ = F; _ < J; _++) u.has(a[_].s) || ue++;
    return ue <= (J - F) * 0.1;
  }
  function lt(w = te()) {
    return E <= 0 || !V ? !1 : R - (w + window.innerHeight) < Ui;
  }
  function bt() {
    return r.readAhead && V && E > 0 && !C && a.length < Fm;
  }
  function ct() {
    bt() ? Nt(!0) : u ? u.load() : mt();
  }
  function mt() {
    for (let w = 0; w < Wi; w++) rr();
  }
  let Lt = Promise.resolve();
  function Nt(w = !1) {
    return L || C || _e || (L = !0, Lt = wt(w)), Lt;
  }
  function Ft(w) {
    typeof w.stacks == "number" ? (D = w.stacks, N = typeof w.total == "number" ? w.total : null, Y = w.stacked ?? null) : typeof w.total == "number" && (D = w.total);
  }
  function Wt(w, T) {
    for (const P of w.photos) a.push(P);
    z = w.next, C = z === null, Ft(w), ce(C), u?.spoil(), Ne(), u?.load(), W({ loading: !T, count: a.length, exhausted: C, total: D, tiles: N, stacked: Y });
  }
  async function me() {
    const w = O, T = K;
    let P = !1;
    W({ loading: !0, exhausted: !1 });
    try {
      const F = await r.fetchPage(null);
      if (w !== O) return;
      const J = [];
      Zs(J, F.photos, 0, E, F.next === null, g, T.order, T.beside, M);
      const ue = J.findIndex((j) => j.top > window.innerHeight - t.offsetTop), _ = F.photos.slice(0, J[ue < 0 ? J.length - 1 : ue]?.to ?? 0);
      if (await je(_, T.pictures), w !== O) return;
      Ke(T.order, T.beside), Wt(F, !1);
    } catch (F) {
      if (P = !0, w !== O) return;
      Ke(T.order, T.beside), W({ error: String(F) });
    } finally {
      w === O && (L = !1, W({ loading: !1, count: a.length, exhausted: C, total: D, tiles: N, stacked: Y }), !P && !C && lt() ? Nt() : P || ct());
    }
  }
  function je(w, T) {
    const P = w.filter(({ s: F }) => !u?.has(F)).map(({ s: F }) => {
      const J = new Image();
      return T.push(J), J.fetchPriority = "high", J.src = Ea(F), J.decode().catch(() => {
      });
    });
    return Promise.race([Promise.all(P), new Promise((F) => setTimeout(F, jm))]);
  }
  function Ke(w, T) {
    K = null, pr(), m = w, b = T;
    for (const [P, F] of Array.from(l)) Ee(P, F);
    a.length = 0, s.length = 0, Ce(), d.length = 0, v = 0, R = 0, un = Tn = null, z = null, D = null, N = null, Y = null, C = !1, t.style.height = "0px", u?.spoil(), xe = 0, V && window.scrollTo(0, 0);
  }
  async function wt(w) {
    const T = O;
    let P = !1;
    W({ loading: !w, count: a.length, exhausted: C, total: D, tiles: N, stacked: Y });
    try {
      do {
        const F = await r.fetchPage(z);
        if (T !== O) return;
        Wt(F, w);
      } while (!C && lt());
    } catch (F) {
      P = !0, T === O && W({ error: String(F) });
    } finally {
      T === O && (L = !1, W({ loading: !1, count: a.length, exhausted: C, total: D, tiles: N, stacked: Y }), P || ct());
    }
  }
  const Ht = /* @__PURE__ */ new Set();
  let Kt = 0, jt = 0;
  function Yt(w) {
    for (let T = 0; T < a.length; T++) {
      jt >= a.length && (jt = 0);
      const P = w(a[jt]);
      if (P) return P;
      jt++;
    }
    return null;
  }
  const yn = () => Yt(({ s: w }) => Ht.has(w) || u?.has(w) ? null : w);
  function vr(w) {
    const T = /* @__PURE__ */ new Set(), P = ({ s: ue }) => !T.has(ue) && !u.asked(ue), F = (ue) => P(ue) ? ue.s : null, J = (ue) => pl(g, ue).find(P)?.s;
    for (const ue of [F, J])
      for (let _; T.size < w && (_ = Yt(ue)); ) T.add(_);
    return [...T];
  }
  async function rr() {
    if (!r.readAhead || r.sparing || Kt >= Wi) return;
    Kt++;
    let w = 0;
    for (let T; V && !L && w < 3 && (T = yn()) !== null; ) {
      Ht.add(T);
      try {
        await (await fetch(Ea(T), { priority: "low" })).arrayBuffer(), w = 0;
      } catch {
        w++, Ht.delete(T), await new Promise((P) => setTimeout(P, 1e3));
      }
    }
    Kt--;
  }
  let ln = 0;
  function cn() {
    V && (xe = window.scrollY, !ln && (ln = requestAnimationFrame(() => {
      ln = 0;
      const w = te();
      Ne(), qt && Zr(), lt(w) && Nt();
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
    pr(), Tn = rt = null;
    const P = T ?? ar(), F = !u && !w && g === y;
    y = g;
    for (const [j, oe] of Array.from(l))
      F && !oe.classList.contains("backed") ? we.add(j) : Ee(j, oe);
    s.length = 0, Ce(), d.length = 0, v = 0, R = 0, u?.spoil();
    const J = P.find((j) => j.offset >= t.offsetTop) ?? P[0];
    let ue = un && un.y === window.scrollY ? un.anchor : J;
    if (w) {
      w();
      const j = new Map(a.flatMap((Me, Ve) => (Me.m ?? [Me]).map((dt) => [dt.id, Ve]))), oe = P.filter((Me) => j.has(Me.id)).map((Me) => ({ ...Me, at: j.get(Me.id), by: Math.abs(j.get(Me.id) - Me.at) }));
      ue = oe.reduce((Me, Ve) => Ve.by < Me.by ? Ve : Me, oe[0]);
    }
    ce(C);
    const _ = ue && s.find((j) => j.to > ue.at);
    _ && window.scrollY > 0 ? (window.scrollTo(0, _.top + t.offsetTop - ue.offset), un = { anchor: ue, y: window.scrollY }) : un = null, Ne(!0);
    for (const j of we) Ee(j, l.get(j));
    r.laid?.(), lt() && Nt();
  }
  let Oe = null, Tn = null;
  const Vn = () => V && u !== null && He(te(), window.innerHeight);
  function Dn(w, T) {
    const P = w.rows.find((F) => F.to > T.at) ?? w.rows[w.rows.length - 1];
    return w.middle = T.at < 0 ? 0 : P.top + P.height / 2, w;
  }
  function ha(w) {
    const T = -Vr(w), P = _n(w.rows, T, T + window.innerHeight) ?? [0, 0], { from: F } = w.rows[P[0]], { to: J } = w.rows[P[1]];
    return (ue) => Nm(Gr(ue).rows, F, J);
  }
  function Gr(w) {
    let T = Oe.views.get(w);
    if (T) return T;
    T = w === Oe.began ? { rows: s, packed: v } : { rows: [] }, T.packed ??= Zs(T.rows, a, 0, E, C, g, m, b, w);
    const P = T.rows[T.rows.length - 1];
    return Object.assign(T, { size: w, items: a, width: E, look: g, whole: P.top + P.height + tn }), Oe.views.set(w, Dn(T, Oe.anchor)), T;
  }
  function Ms() {
    const w = window.scrollY;
    if (!Oe && Tn?.y === w) return Tn.anchor;
    if (w <= 0) return { at: -1, y: t.offsetTop };
    const T = (t.offsetTop + window.innerHeight) / 2, [P] = _n(s, te() + T, te() + T), F = (ue) => Math.abs(ue.x + ue.w / 2 - E / 2), { index: J } = Pr(s[P], a, E, g).reduce((ue, _) => F(_) < F(ue) ? _ : ue);
    return { at: J, y: s[P].top + s[P].height / 2 - te() };
  }
  function Mo(w) {
    const T = performance.now();
    if (!Oe) {
      const P = Ms(), F = t.offsetTop;
      Oe = {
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
      }, Oe.a = Gr(M), clearTimeout(Ue), clearTimeout(Ge), cancelAnimationFrame(ve);
    }
    Oe.dragged = T - Oe.since < Xi, Oe.since = T, S = w, M = Pa(w);
  }
  const Vr = (w) => Om({
    middle: w.middle,
    y: Oe.anchor.y,
    whole: w.whole,
    head: Oe.head,
    foot: C ? Oe.foot : 1 / 0,
    vh: window.innerHeight
  });
  function Eo(w) {
    const T = Oe.dragged && w - Oe.since < Xi;
    let P = T ? S : M;
    if (Oe.b && !T) {
      const { a: { size: F }, b: { size: J } } = Oe;
      if (P > Math.min(F, J) && P < Math.max(F, J)) {
        const ue = ha(Oe.a);
        P = Hi(ue(M), ue(F), ue(J)) < 0.5 ? F : J;
      }
    }
    for (Object.assign(Oe, zm(Oe, P, Math.min(40, w - Oe.then), T), { then: w }); ; ) {
      if (!Oe.b) {
        const { size: J, a: ue } = Oe;
        if (J === ue.size) return 0;
        const _ = J > ue.size ? Math.max(J, P) : Math.min(J, P), j = qi(ue.size, _, T ? ha(ue) : null);
        if (j === null) return 0;
        Oe.b = Gr(j);
      }
      const F = Hi(Oe.size, Oe.a.size, Oe.b.size);
      if (F > 0 && F < 1) return F;
      F >= 1 && (Oe.a = Oe.b), Oe.b = null;
    }
  }
  function Es() {
    const w = performance.now(), T = window.innerHeight, P = window.scrollY;
    if (Math.abs(P - Oe.y) > T) {
      Oe.anchor = Ms();
      for (const Ve of Oe.views.values()) Dn(Ve, Oe.anchor);
      Oe.near = Oe.ahead = null;
    } else P !== Oe.y && (Oe.anchor = { ...Oe.anchor, y: Oe.anchor.y - (P - Oe.y) });
    Oe.y = P;
    const F = Eo(w), { a: J } = Oe, ue = Oe.b ?? J, _ = [J, ue].map(Vr), j = (Ve) => Ve?.a === J && Ve.b === ue && Ve.spans.every(([dt, Et], yt) => -_[yt] >= dt && T - _[yt] <= Et);
    j(Oe.near) ? Oe.b && Ua(T) : (Oe.near = j(Oe.ahead) ? Oe.ahead : Ts(J, ue, T), Oe.ahead = null, Ya(Oe.near, T), va());
    const { near: oe } = Oe, Me = P - Oe.head;
    t.classList.add("zooming"), u.glide(oe, _.map((Ve, dt) => Ve + oe.down[dt]), F, { width: E, top: Me, vh: T }), As(_, F, Me), !Oe.b && Oe.size === M && w - Oe.since > Vm ? Wa() : Oe.frame = requestAnimationFrame(Es);
  }
  function Ts(w, T, P) {
    const F = P * 0.4, J = [w, T].map(Vr).map((j) => [-j - F, P - j + F]), ue = Lm(w, T, J[0], J[1]), _ = Xr(T, 1, ue);
    return w !== T && _.push(...Xr(w, 0, ue)), { a: w, b: T, near: ue, items: a, look: g, down: J.map(([j]) => j), spans: J, signs: _ };
  }
  function Ya(w, T) {
    const [{ down: P }, F] = [w, T / 2 + T * 0.4], J = [];
    for (const { index: ue, a: _, b: j } of w.near)
      bl(Math.max(_.w, _.h, j.w, j.h) * devicePixelRatio) && J.push({ s: a[ue].s, away: Math.abs(j.y + j.h / 2 - P[1] - F) });
    rt = null, u.want(J.sort((ue, _) => ue.away - _.away).map(({ s: ue }) => ue));
  }
  function Ua(w) {
    if (Oe.ahead) return;
    const { a: T, b: P } = Oe, F = P.size > T.size ? 1 / 0 : 0;
    let J = !1;
    const ue = ha(P), _ = qi(P.size, F, (j) => Oe.views.has(j) ? ue(j) : J ? F : (J = !0, ue(j)));
    _ !== null && !J && (Oe.ahead = Ts(P, Gr(_), w));
  }
  function va() {
    for (const { el: w } of Oe.signs) w.remove();
    Oe.signs = Oe.near.signs, t.append(...Oe.signs.map(({ el: w }) => w));
  }
  function Xr(w, T, P) {
    const F = /* @__PURE__ */ new Map();
    for (const oe of P)
      (T ? oe.only >= 0 : oe.only < 0) && F.set(oe.index, oe);
    const J = [];
    if (!F.size) return J;
    const ue = Math.max(...F.keys()), _ = Math.min(...F.keys()), j = w.rows.filter((oe) => oe.to > _ && oe.from <= ue);
    for (const oe of j.flatMap((Me) => qo(Me, a, E, g))) {
      const Me = F.get(oe.at);
      if (!Me) continue;
      const Ve = r.makeHead();
      Ve.classList.add("adrift"), be(Ve, oe);
      const dt = T ? Me.b : Me.a;
      J.push({ el: Ve, box: Me, right: oe.x - dt.x, down: oe.top - dt.top });
    }
    return J;
  }
  function As(w, T, P) {
    for (const { el: F, box: J, right: ue, down: _ } of Oe.signs) {
      const j = J.a.top + w[0], oe = J.a.x + (J.b.x - J.a.x) * T + ue, Me = j + (J.b.top + w[1] - j) * T + _ + P;
      F.style.transform = "translate(" + oe.toFixed(2) + "px," + Me.toFixed(2) + "px)", J.only && (F.style.opacity = Cm(J.only, T).toFixed(3));
    }
  }
  function pr() {
    if (Oe) {
      cancelAnimationFrame(Oe.frame);
      for (const { el: w } of Oe.signs) w.remove();
      Oe = null, t.classList.remove("zooming"), u?.rest();
    }
  }
  function Wa() {
    const { a: w, anchor: T } = Oe, P = Math.round(Oe.head - Vr(w));
    if (pr(), w.rows !== s) {
      for (const [F, J] of Array.from(l)) Ee(F, J);
      Ce(), d.length = 0, s.length = 0;
      for (const F of w.rows) {
        s.push(F);
        for (const J of qo(F, a, E, g)) o.push(J);
      }
      v = w.packed, R = w.whole, ce(C);
    }
    if (un = null, !V) {
      xe = P;
      return;
    }
    window.scrollY !== P && window.scrollTo(0, P), ut = xe = window.scrollY, at = performance.now(), De = 0, Tn = { anchor: T, y: window.scrollY }, Ne(), r.laid?.(), lt() && Nt();
  }
  function mr() {
    Oe && (Oe.a = Gr(M), Wa());
  }
  async function To() {
    const w = ++O;
    L = !0, W({ loading: !0 });
    const T = () => {
      if (!r.readAhead) return a.length;
      const j = _n(s, te(), te() + window.innerHeight * (1 + Vo));
      return j ? s[j[1]].to : 0;
    }, P = [], F = /* @__PURE__ */ new Map(), J = () => {
      if (!_e || window.scrollY <= 0) return P.length >= T();
      const j = Nr(), oe = j.filter((Me) => F.has(Me.id)).map((Me) => F.get(Me.id));
      return oe.length * 2 > j.length && P.length >= Math.max(...oe) + 2 * ar().length;
    };
    let ue = null, _ = !1;
    try {
      do {
        const oe = await r.fetchPage(ue);
        if (w !== O) return;
        for (const Me of oe.photos) {
          if (_e) for (const Ve of Me.m ?? [Me]) F.set(Ve.id, P.length);
          P.push(Me);
        }
        ue = oe.next, Ft(oe);
      } while (ue !== null && !J());
      const j = _e ? Nr() : null;
      _e = !1, L = !1, z = ue, C = ue === null, gr(() => {
        a.length = 0;
        for (const oe of P) a.push(oe);
      }, j);
    } catch (j) {
      _ = !0, w === O && W({ error: String(j) });
    } finally {
      w === O && (_ && (L = !1), W({ loading: !1, count: a.length, exhausted: C, total: D, tiles: N, stacked: Y }), _ || ct());
    }
  }
  function Rs() {
    if (!V) return;
    const w = t.clientWidth;
    w === E || w <= 0 || (E = w, gr());
  }
  let Ps = !1, qt = null, br = 0, Cn = null, ga = !1;
  function pa(w, T) {
    const P = t.getBoundingClientRect();
    return { x: w - P.left, y: T - P.top };
  }
  function Ao(w) {
    Cn || (Cn = document.createElement("div"), Cn.className = "marquee", t.appendChild(Cn)), Cn.hidden = !1, Cn.style.width = w.right - w.left + "px", Cn.style.height = w.bottom - w.top + "px", Cn.style.transform = "translate(" + w.left + "px," + w.top + "px)";
  }
  function Zr() {
    if (!qt) return;
    const { x: w, y: T } = pa(qt.cx, qt.cy);
    if (!qt.live) {
      if (Math.abs(w - qt.ax) < Vi && Math.abs(T - qt.ay) < Vi) return;
      qt.live = !0, r.sweepStart(qt.index === null ? null : a[qt.index], qt.index);
    }
    const P = {
      left: Math.min(qt.ax, w),
      right: Math.max(qt.ax, w),
      top: Math.min(qt.ay, T),
      bottom: Math.max(qt.ay, T)
    };
    Ao(P), r.sweepMove(Ho(s, a, E, P, g).map((F) => a[F]));
  }
  function Ka(w) {
    if (mr(), ga = !1, !Ps || w.button !== 0 || w.shiftKey) return;
    const { x: T, y: P } = pa(w.clientX, w.clientY), J = Ho(s, a, E, { left: T, top: P, right: T, bottom: P }, g);
    qt = {
      ax: T,
      ay: P,
      cx: w.clientX,
      cy: w.clientY,
      index: J.length ? J[0] : null,
      live: !1
    }, window.addEventListener("pointermove", ma), window.addEventListener("pointerup", Ir), window.addEventListener("pointercancel", Ir);
  }
  function ma(w) {
    qt && (qt.cx = w.clientX, qt.cy = w.clientY, !br && (br = requestAnimationFrame(() => {
      br = 0, Zr();
    })));
  }
  function Ir(w) {
    if (!qt) return;
    window.removeEventListener("pointermove", ma), window.removeEventListener("pointerup", Ir), window.removeEventListener("pointercancel", Ir), cancelAnimationFrame(br), br = 0, qt.cx = w.clientX, qt.cy = w.clientY, Zr();
    const T = qt.live;
    qt = null, Cn && (Cn.hidden = !0), T && (ga = !0, r.sweepEnd());
  }
  t.addEventListener("pointerdown", Ka);
  function zs(w) {
    const T = w.target.closest(".tile");
    if (T || !u) return T;
    const { x: P, y: F } = pa(w.clientX, w.clientY), [J] = Ho(s, a, E, { left: P, top: F, right: P, bottom: F }, g);
    return J === void 0 ? null : (Ne(!0), l.get(J) ?? null);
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
    const F = Number(P.dataset.index), J = a[F];
    J && r.activate && r.activate(J, w, P, F);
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
      V && w.some((T) => T.isIntersecting) && Nt();
    },
    { rootMargin: "0px 0px " + Ui + "px 0px" }
  );
  Ja.observe(e);
  let Ro = 3, Qa = 0;
  function Ns() {
    !r.readAhead || r.sparing || Ro-- <= 0 || (rt = null, u = _m(t, {
      next: (w) => V ? vr(w) : [],
      colour: se,
      arrived: () => {
        u.freshen() && Ne();
      },
      idle: mt,
      lost: () => {
        u = null, pr(), gr(), ct(), Qa = setTimeout(() => {
          Ns(), ct();
        }, Ym);
      }
    }));
  }
  return E = t.clientWidth, Nt(), Ns(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(w = null, T = !1) {
      O++, _e = !1;
      for (const P of K?.pictures ?? []) P.complete || P.removeAttribute("src");
      if (r.readAhead && a.length) {
        K = { order: w, beside: T, pictures: [] }, L = !0, Lt = me();
        return;
      }
      L = !1, Ke(w, T), Ne(), Nt();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(w) {
      const T = typeof w == "number" ? w : null;
      T !== D && (D = T, ie(), W({ total: D }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [w, T] of st) r.fillHead(T, o[w], ae(o[w].at));
      if (r.fill)
        for (const [w, T] of l)
          r.fill(T, a[w]), Q(T);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(w, T = S, P = m, F = b) {
      K && (Object.assign(K, { order: P, beside: F }), [P, F] = [m, b]);
      const J = w === g && P === m && F === b;
      if (!(J && T === S)) {
        if (J && (Oe || Vn())) {
          Mo(T);
          return;
        }
        g = w, S = T, M = Pa(T), m = P, b = F, E = t.clientWidth, gr(), ct();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(w) {
      w !== V && (V = w, mr(), clearTimeout(Ge), w && (window.scrollTo(0, xe), Rs(), Ne(!0), X ? this.refresh() : lt() ? Nt() : ct()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return X = !V, X ? Promise.resolve() : (K ? this.reset(K.order, K.beside) : Lt = To(), Lt);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return _e = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(w) {
      return { item: a[w], tile: l.get(w) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(w) {
      const T = (F) => F.id === w || F.m?.some((J) => J.id === w);
      let P = 0;
      for (; ; ) {
        for (; P < a.length; P++) if (T(a[P])) return P;
        if (C) return -1;
        const F = a.length;
        if (await Nt(), a.length === F) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(w) {
      Oe && (mr(), Ne(!0));
      const T = l.get(w);
      T && (T.classList.add("found"), setTimeout(() => T.classList.remove("found"), Gm));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(w) {
      for (mr(); w >= v && !C; ) {
        const J = v;
        if (await Nt(), v === J) break;
      }
      const T = s.find((J) => J.to > w);
      if (!T) return null;
      const P = Math.max(0, (window.innerHeight - T.height) / 2);
      window.scrollTo(0, Math.max(0, t.offsetTop + T.top - P)), Ne(!0);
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
      const T = O, P = Tr(a, w, m);
      let F = w;
      for (; F > 0 && Tr(a, F - 1, m) === P; ) F--;
      for (; ; ) {
        const J = ae(F), ue = a.length;
        if (C || F + J.length < ue - ql) return { from: F, day: P, items: J };
        if (await Nt(), T !== O || a.length === ue) return { from: w, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(w, T) {
      return a.slice(Math.min(w, T), Math.max(w, T) + 1);
    },
    destroy() {
      O++, V = !1, t.removeEventListener("click", Ga), t.removeEventListener("pointerover", ba), t.removeEventListener("pointerleave", ba), Xa.disconnect(), h.destroy(), t.removeEventListener("contextmenu", Os), clearTimeout(Ge), t.removeEventListener("pointerdown", Ka), window.removeEventListener("pointermove", ma), window.removeEventListener("pointerup", Ir), window.removeEventListener("pointercancel", Ir), window.removeEventListener("scroll", cn), Ls.disconnect(), Ja.disconnect(), clearTimeout(Za), clearTimeout(Ue), clearTimeout(Qa), cancelAnimationFrame(ve), cancelAnimationFrame(I), pr(), u?.destroy(), cancelAnimationFrame(br), Cn?.remove();
    }
  };
}
var a0 = /* @__PURE__ */ A('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function $i(t, e) {
  St(e, !0);
  let r = re(e, "key", 3, ""), a = re(e, "grouped", 3, ""), s = re(e, "total", 3, null), o = re(e, "triage", 3, !1), l = re(e, "look", 3, "plain"), i = re(e, "tall", 3, Ha), c = re(e, "active", 3, !0), d = re(e, "dated", 3, null), u = re(e, "dates", 3, "above"), h = re(e, "excludedDirs", 19, () => []), v = re(e, "selecting", 3, !1), g = re(e, "selectedKeys", 19, () => []), y = re(e, "onActivate", 3, () => {
  }), m = re(e, "onMenu", 3, null), b = re(e, "onDay", 3, () => {
  }), S = re(e, "onOverride", 3, async () => null), M = re(e, "onExcludeFolder", 3, () => {
  }), R = re(e, "onState", 3, () => {
  }), z = re(e, "onSweepStart", 3, () => {
  }), D = re(e, "onSweepMove", 3, () => {
  }), N = re(e, "onSweepEnd", 3, () => {
  }), Y = /* @__PURE__ */ ne(null), C = /* @__PURE__ */ ne(null), L = /* @__PURE__ */ ne(null), E = null, O = "", I = "";
  const W = /* @__PURE__ */ H(() => new Set(g())), V = { null: "exclude", exclude: "include", include: "clear" };
  function xe(U) {
    const be = U.toLowerCase().startsWith(Da.toLowerCase()) ? U.slice(Da.length + 1) : U;
    return be.length > 64 ? "…" + be.slice(-64) : be;
  }
  function G(U) {
    const be = document.createElement("div");
    be.className = "tile-path", U.appendChild(be);
    const Ce = document.createElement("button");
    Ce.className = "chip", Ce.type = "button", U.appendChild(Ce);
    const ae = document.createElement("button");
    ae.className = "dirchip", ae.type = "button", ae.textContent = "Exclude folder", U.appendChild(ae);
  }
  function X(U, be) {
    const Ce = U.querySelector(".tile-path");
    Ce && (Ce.textContent = be.p ? xe(be.p) : "");
    const ae = U.querySelector(".dirchip");
    if (ae) {
      const we = uu(be.p ?? ""), Z = we !== "" && jl(h(), we);
      ae.hidden = we === "", ae.disabled = Z, ae.dataset.state = Z ? "exclude" : "none", ae.title = Z ? `Already excluded: ${we}` : `Exclude everything in ${we}, subfolders too`;
    }
    const ge = U.querySelector(".chip");
    ge && (ge.dataset.state = be.o || "none", ge.textContent = be.o === "exclude" ? "Excluded" : be.o === "include" ? "Kept" : "Exclude this file", ge.title = be.o === "exclude" ? "You excluded this file. Click to keep it" : be.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const K = /* @__PURE__ */ H(() => u() === "off" ? null : d()), _e = /* @__PURE__ */ H(() => u() === "beside"), ce = W1();
  let he = !0, ie = !1;
  function te() {
    if (he && n(Y).clientWidth > 0) {
      const U = Pa(i());
      ce.update(E.itemsBetween(0, 1 / 0), n(Y).clientWidth, l(), ie, n(K), n(_e), U), he = !1;
    }
    return ce;
  }
  const Se = (U) => c() ? te().dayAt(U) : void 0;
  let Ee = /* @__PURE__ */ ne(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function ye() {
    he = !0, n(K) && requestIdleCallback(() => {
      n(Y) && n(K) && x(Ee, te() && ie ? ce.months() : []);
    });
  }
  let ke = null;
  function Ie(U) {
    const be = U.target.closest(".tile");
    if (!be || U.ctrlKey || U.altKey || U.metaKey) return;
    const Ce = Number(be.dataset.index);
    if (U.key === "Tab" && U.shiftKey) {
      n(L).tabIndex = -1, setTimeout(() => n(L).tabIndex = 0);
      return;
    }
    if (U.key === "Enter" || U.key === " " && v()) {
      U.preventDefault(), U.repeat || y()(E.at(Ce).item, be, Ce, U.shiftKey);
      return;
    }
    const ae = te().step(Ce, U.key, window.innerHeight - n(Y).offsetTop, ke);
    ae && (U.preventDefault(), ke = ae.goal, ae.at !== Ce && Be(ae.at));
  }
  async function Be(U) {
    fe(U), E.at(U).tile || await E.walkTo(U), E.focus(U);
  }
  function fe(U) {
    const { top: be, height: Ce, lead: ae } = ce.rowOf(U), ge = be - ae, we = Ce + ae, Z = v() ? 78 : 14, ve = ge + we + n(Y).offsetTop + Z - window.innerHeight;
    window.scrollY > ge ? window.scrollTo(0, ge) : window.scrollY < ve && window.scrollTo(0, ve);
  }
  function Te() {
    E.finishZoom();
    const U = te().firstBelow(window.scrollY);
    U >= 0 && Be(U);
  }
  function le(U) {
    const be = U.target.closest(".tile"), Ce = be && E.at(Number(be.dataset.index)).item;
    if (!Ce) return;
    const ae = Ce.d ? Rr(Ce.d) : "No date";
    be.setAttribute("role", "button"), be.setAttribute("aria-label", Ce.n > 1 ? `${ae}, stack of ${Ce.n}` : ae);
  }
  function pe() {
    n(L).tabIndex = 0, n(L).addEventListener("focus", Te), n(Y).addEventListener("keydown", Ie), n(Y).addEventListener("pointerdown", () => ke = null), n(Y).addEventListener("focusin", le);
  }
  function Qe(U) {
    const be = document.createElement("span");
    be.className = "tick", U.appendChild(be);
  }
  function ft(U, be) {
    U.dataset.selected = n(W).has(ho(be)) ? "on" : "off";
  }
  function ze() {
    const U = document.createElement("div");
    U.className = "day", U.setAttribute("role", "heading"), U.setAttribute("aria-level", "2");
    const be = document.createElement("button");
    be.type = "button", be.className = "day-name", be.tabIndex = -1;
    const Ce = document.createElement("button");
    return Ce.type = "button", Ce.className = "day-all", Ce.tabIndex = -1, U.append(be, Ce), U;
  }
  function Re(U, be, Ce, ae) {
    const ge = Lf(be, Ce);
    U.replaceChildren(...["date", "weekday", "month", "year"].map((we) => {
      const Z = document.createElement("span");
      return Z.className = we, Z.textContent = ge[we], Z;
    })), U.classList.toggle("first", Ce), U.classList.toggle("leads", ae);
  }
  function Ze(U, { day: be, month: Ce, w: ae, beside: ge, leads: we }, Z) {
    U.classList.toggle("beside", ge === !0);
    const [ve, Ue] = U.children;
    ge ? Re(ve, be, Ce, we) : ve.replaceChildren(...Nf(be, Ce, ae).flatMap(([Fe, We], He) => {
      const lt = document.createElement("strong");
      return lt.textContent = Fe, [He ? " · " : "", lt, We && " " + We];
    }));
    const Je = be ? Rr(be) : "No date";
    ve.title = v() || !be ? "" : `See only ${Je}`;
    const nt = v() ? Z.filter((Fe) => n(W).has(ho(Fe))).length : 0, Ne = nt ? nt === Z.length ? "all" : "some" : "none";
    Ue.dataset.state = Ne, Ue.title = Ne === "all" ? "Deselect the whole day" : "Select the whole day", Ue.setAttribute("aria-label", `Select the whole day, ${Je}`), Ue.setAttribute("aria-pressed", Ne === "some" ? "mixed" : String(Ne === "all"));
  }
  gn(() => (E = r0(n(Y), n(C), {
    fetchPage: (U) => e.fetchPage(U),
    thumbHash: lu,
    average: Mh,
    readAhead: !o(),
    sparing: mn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? G : Qe,
    fill: o() ? X : ft,
    look: en(() => l()),
    tall: en(() => i()),
    order: en(() => n(K)),
    beside: en(() => n(_e)),
    makeHead: ze,
    fillHead: Ze,
    head: ({ day: U, at: be }, Ce) => {
      Ce.target.closest(".day-all, .day-name") && b()(U, be);
    },
    laid: ye,
    menu: m() ? (U, be, Ce, ae) => {
      be.preventDefault(), m()(U, Ce, ae, be.clientX, be.clientY);
    } : null,
    onState: (U) => {
      ie = U.exhausted ?? ie, ye(), R()(U);
    },
    sweepStart: (U, be) => z()(U, be),
    sweepMove: (U) => D()(U),
    sweepEnd: () => N()(),
    activate: async (U, be, Ce, ae) => {
      if (be.target.closest(".dirchip")) {
        M()(U);
        return;
      }
      if (!be.target.closest(".chip")) {
        y()(U, Ce, ae, be.shiftKey);
        return;
      }
      const ge = V[U.o ?? "null"];
      U.o = await S()(U, ge), X(Ce, U);
    }
  }), O = r(), I = a(), E.setSweeping(v()), E.setActive(c()), o() || pe(), () => E?.destroy())), Pt(() => {
    E?.setSweeping(v());
  }), Pt(() => {
    const U = r(), be = a(), Ce = s(), ae = c(), ge = l(), we = i(), Z = n(K), ve = n(_e);
    E && (E.setActive(ae), ae && (he = !0, U !== O ? (O = U, x(Ee, []), E.setLook(ge, we), E.reset(Z, ve)) : (E.setLook(ge, we, Z, ve), be !== I && E.regroup()), I = be, Ce !== null && E.setTotal(Ce)));
  });
  function $e() {
    E?.finishZoom();
  }
  function rt(U) {
    return E?.walkTo(U);
  }
  function ot() {
    return E?.refresh();
  }
  function _t(U) {
    return E?.at(U);
  }
  function Le(U) {
    E?.focus(U);
  }
  async function Ge(U) {
    return await E?.indexOf(U) ?? -1;
  }
  function tt(U) {
    E?.flash(U);
  }
  function ut(U, be) {
    return E?.itemsBetween(U, be) ?? [];
  }
  async function at(U) {
    return await E?.dayAround(U) ?? { from: U, day: null, items: [] };
  }
  let De = "";
  Pt(() => {
    const U = h().join(`
`);
    !E || U === De || (De = U, E.refill());
  });
  let ht = null, pt = !1;
  Pt(() => {
    const U = g(), be = v();
    !E || U === ht && be === pt || (ht = U, pt = be, E.refill());
  });
  var Ot = {
    finishZoom: $e,
    walkTo: rt,
    refresh: ot,
    tileAt: _t,
    focusTile: Le,
    indexOf: Ge,
    flash: tt,
    itemsBetween: ut,
    dayAround: at
  }, Q = a0();
  At("resize", Qt, () => he = !0);
  var se = Xe(Q);
  {
    var Pe = (U) => {
      {
        let be = /* @__PURE__ */ H(() => !c());
        J1(U, {
          dayAt: Se,
          get months() {
            return n(Ee);
          },
          get hidden() {
            return n(be);
          }
        });
      }
    };
    ee(se, (U) => {
      n(K) && U(Pe);
    });
  }
  var Ae = p(se, 2);
  wn(Ae, (U) => x(L, U), () => n(L));
  var st = p(Ae, 2);
  let it;
  var et = f(st);
  return wn(et, (U) => x(C, U), () => n(C)), wn(st, (U) => x(Y, U), () => n(Y)), q(() => {
    de(Ae, "hidden", !c()), it = qe(st, 1, "canvas", null, it, { selecting: v() }), de(st, "hidden", !c());
  }), k(t, Q), Mt(Ot);
}
const Au = "photos.stack", ec = { on: !0, level: null };
function s0(t) {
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
function o0() {
  return s0(localStorage.getItem(Au));
}
function tc({ on: t, level: e }) {
  const r = { on: t, level: e };
  return localStorage.setItem(Au, JSON.stringify(r)), r;
}
function l0(t, e) {
  return t.level === null || e.some((r) => r.value === t.level) ? t : { ...t, level: null };
}
function nc(t) {
  return t.on ? { stack: "on", ...t.level === null ? {} : { level: t.level } } : {};
}
var i0 = /* @__PURE__ */ A('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), c0 = /* @__PURE__ */ A('<th class="num svelte-1v3p82v"> </th>'), u0 = /* @__PURE__ */ zn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), d0 = /* @__PURE__ */ A('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), f0 = /* @__PURE__ */ zn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), h0 = /* @__PURE__ */ A('<button type="button" class="pick svelte-1v3p82v"> </button>'), v0 = /* @__PURE__ */ A('<td class="num svelte-1v3p82v"> </td>'), g0 = /* @__PURE__ */ A('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), p0 = /* @__PURE__ */ A('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function m0(t, e) {
  St(e, !0);
  let r = re(e, "rows", 19, () => []), a = re(e, "rules", 19, () => []), s = re(e, "root", 3, null), o = re(e, "picked", 3, null), l = re(e, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ H(() => e.screen.rule !== !1);
  function c(y) {
    const m = e.screen.id === 0 && a().find((b) => b.predicate === y.key)?.term;
    return m ? io(m) : e.screen.label ? e.screen.label(y) : y.key;
  }
  const d = /* @__PURE__ */ H(() => new Map(r().map((y) => [
    y.key,
    e.screen.rule === !1 ? null : du(a(), e.screen.toRule(y, s()))
  ]))), u = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var h = Ln(), v = Xe(h);
  {
    var g = (y) => {
      var m = p0(), b = f(m), S = f(b), M = f(S);
      {
        var R = (L) => {
          var E = i0();
          k(L, E);
        };
        ee(M, (L) => {
          n(i) && L(R);
        });
      }
      var z = p(M), D = f(z), N = p(z, 3);
      {
        var Y = (L) => {
          var E = c0(), O = f(E);
          q(() => B(O, e.screen.heading[1])), k(L, E);
        };
        ee(N, (L) => {
          e.screen.heading[1] && L(Y);
        });
      }
      var C = p(b);
      gt(C, 21, r, Jn, (L, E, O) => {
        const I = /* @__PURE__ */ H(() => n(d).get(n(E).key));
        var W = g0();
        let V;
        var xe = f(W);
        {
          var G = (fe) => {
            const Te = /* @__PURE__ */ H(() => l().has(n(E).key));
            var le = d0(), pe = f(le);
            let Qe;
            var ft = f(pe);
            {
              var ze = (Re) => {
                var Ze = u0();
                k(Re, Ze);
              };
              ee(ft, (Re) => {
                n(Te) && Re(ze);
              });
            }
            q(
              (Re) => {
                Qe = qe(pe, 1, "check svelte-1v3p82v", null, Qe, { on: n(Te) }), de(pe, "aria-checked", n(Te)), de(pe, "aria-label", `Tick ${Re ?? ""}`);
              },
              [() => c(n(E))]
            ), $("click", pe, (Re) => {
              Re.stopPropagation(), e.oncheck(n(E), O, Re.shiftKey);
            }), k(fe, le);
          };
          ee(xe, (fe) => {
            n(i) && fe(G);
          });
        }
        var X = p(xe), K = f(X), _e = f(K);
        {
          var ce = (fe) => {
            var Te = f0(), le = f(Te);
            q(() => {
              de(Te, "aria-label", u[n(I)]), de(le, "d", n(I) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), k(fe, Te);
          };
          ee(_e, (fe) => {
            n(I) && fe(ce);
          });
        }
        var he = p(K, 2);
        {
          var ie = (fe) => {
            var Te = h0(), le = f(Te);
            q(
              (pe) => {
                de(Te, "aria-pressed", o() === n(E).key), B(le, pe);
              },
              [() => c(n(E))]
            ), k(fe, Te);
          }, te = (fe) => {
            var Te = Jt();
            q((le) => B(Te, le), [() => c(n(E))]), k(fe, Te);
          };
          ee(he, (fe) => {
            e.screen.sheet !== !1 ? fe(ie) : fe(te, -1);
          });
        }
        var Se = p(X), Ee = f(Se), ye = p(Se), ke = f(ye), Ie = p(ye);
        {
          var Be = (fe) => {
            var Te = v0(), le = f(Te);
            q(() => B(le, n(E).detail ?? "")), k(fe, Te);
          };
          ee(Ie, (fe) => {
            e.screen.heading[1] && fe(Be);
          });
        }
        q(
          (fe, Te) => {
            V = qe(W, 1, "svelte-1v3p82v", null, V, {
              picked: o() === n(E).key,
              clickable: e.screen.sheet !== !1
            }), qe(K, 1, `mark ${n(I) ?? "" ?? ""}`, "svelte-1v3p82v"), de(K, "title", u[n(I)] ?? ""), B(Ee, fe), B(ke, Te);
          },
          [() => vt(n(E).paths), () => In(n(E).bytes)]
        ), $("click", W, () => e.onpick(n(E))), k(L, W);
      }), q(() => B(D, e.screen.heading[0] ?? "")), k(y, m);
    };
    ee(v, (y) => {
      r().length && y(g);
    });
  }
  k(t, h), Mt();
}
Ct(["click"]);
var b0 = /* @__PURE__ */ zn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), _0 = /* @__PURE__ */ A('<button class="menu svelte-1q6vvua"> </button>'), w0 = /* @__PURE__ */ A('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), y0 = /* @__PURE__ */ A('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function rc(t, e) {
  St(e, !0);
  let r = re(e, "error", 3, !1), a = re(e, "action", 3, null), s = re(e, "onclose", 3, () => {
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
  var d = y0();
  let u;
  var h = f(d);
  {
    var v = (R) => {
      var z = b0();
      k(R, z);
    };
    ee(h, (R) => {
      r() && R(v);
    });
  }
  var g = p(h, 2), y = f(g), m = p(g, 2);
  {
    var b = (R) => {
      var z = _0(), D = f(z);
      q(() => B(D, a().label)), $("click", z, () => {
        a().run(), s()();
      }), k(R, z);
    };
    ee(m, (R) => {
      a() && R(b);
    });
  }
  var S = p(m, 2);
  {
    var M = (R) => {
      var z = w0();
      $("click", z, () => s()()), k(R, z);
    };
    ee(S, (R) => {
      r() && R(M);
    });
  }
  nn(d, (R) => rn?.(R)), q(() => {
    u = qe(d, 1, "glass foot toast svelte-1q6vvua", null, u, { error: r() }), B(y, e.text);
  }), At("pointerenter", d, i), At("pointerleave", d, c), $("focusin", d, i), $("focusout", d, c), nr(1, d, () => lo, () => ({ duration: 180 })), nr(2, d, () => lo, () => ({ duration: 120 })), k(t, d), Mt();
}
Ct(["focusin", "focusout", "click"]);
var x0 = /* @__PURE__ */ zn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), k0 = /* @__PURE__ */ A('<button class="twisty svelte-pucy57"><!></button>'), S0 = /* @__PURE__ */ A('<span class="twisty svelte-pucy57"></span>'), M0 = /* @__PURE__ */ A('<span class="name root svelte-pucy57"> </span>'), E0 = /* @__PURE__ */ A('<button class="name svelte-pucy57"> </button>'), T0 = /* @__PURE__ */ A('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), A0 = /* @__PURE__ */ A('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), R0 = /* @__PURE__ */ A('<div class="note svelte-pucy57"> </div>'), P0 = /* @__PURE__ */ A('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), z0 = /* @__PURE__ */ A('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), C0 = /* @__PURE__ */ A('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function O0(t, e) {
  St(e, !0);
  let r = re(e, "version", 3, 0), a = re(e, "excludedDirs", 19, () => []), s = re(e, "picked", 3, null), o = re(e, "busy", 3, !1), l = /* @__PURE__ */ ne(Tt(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ ne(Tt(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ ne(Tt(/* @__PURE__ */ new Set())), d = /* @__PURE__ */ ne(Tt(/* @__PURE__ */ new Set()));
  async function u(S) {
    x(c, new Set(n(c)).add(S), !0);
    const M = await e.onload(S), R = new Map(n(l)), z = new Set(n(d));
    M ? (R.set(S, M), z.delete(S)) : z.add(S), x(l, R, !0), x(d, z, !0), x(c, new Set([...n(c)].filter((D) => D !== S)), !0);
  }
  function h(S) {
    if (n(i).has(S)) {
      x(i, new Set([...n(i)].filter((M) => M !== S)), !0);
      return;
    }
    x(i, new Set(n(i)).add(S), !0), n(l).has(S) || u(S);
  }
  let v = -1;
  Pt(() => {
    const S = r();
    if (S !== v) {
      v = S, n(i).has(e.root) || x(i, new Set(n(i)).add(e.root), !0);
      for (const M of n(i)) u(M);
    }
  });
  const g = /* @__PURE__ */ H(() => {
    const S = [], M = (N, Y, C, L, E, O) => {
      const I = n(l).get(N), W = n(i).has(N);
      if (S.push({
        key: N,
        name: Y,
        depth: C,
        paths: L,
        bytes: E,
        deeper: O,
        expanded: W,
        here: I?.here ?? null,
        truncated: !!I?.truncated,
        loading: n(c).has(N),
        failed: n(d).has(N),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: jl(a(), N)
      }), !(!W || !I))
        for (const V of I.children)
          M(V.path, V.name, C + 1, V.paths, V.bytes, V.deeper);
    }, R = n(l).get(e.root), z = R ? R.children.reduce((N, Y) => N + Y.paths, 0) + R.here.paths : 0, D = R ? R.children.reduce((N, Y) => N + Y.bytes, 0) + R.here.bytes : 0;
    return M(e.root, e.root, 0, z, D, !0), S;
  }), y = 8;
  var m = C0(), b = p(f(m), 2);
  gt(b, 17, () => n(g), (S) => S.key, (S, M) => {
    var R = z0(), z = Xe(R);
    let D;
    var N = f(z);
    let Y;
    var C = p(N, 2);
    {
      var L = (ye) => {
        var ke = k0(), Ie = f(ke);
        {
          var Be = (Te) => {
            var le = Jt("…");
            k(Te, le);
          }, fe = (Te) => {
            var le = x0(), pe = f(le);
            q(() => de(pe, "d", n(M).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), k(Te, le);
          };
          ee(Ie, (Te) => {
            n(M).loading ? Te(Be) : Te(fe, -1);
          });
        }
        q(() => {
          de(ke, "aria-expanded", n(M).expanded), de(ke, "aria-label", `${n(M).expanded ? "Close" : "Open"} ${n(M).name ?? ""}`), de(ke, "title", n(M).expanded ? "Close" : "Open");
        }), $("click", ke, () => h(n(M).key)), k(ye, ke);
      }, E = (ye) => {
        var ke = S0();
        k(ye, ke);
      };
      ee(C, (ye) => {
        n(M).deeper ? ye(L) : ye(E, -1);
      });
    }
    var O = p(C, 2);
    {
      var I = (ye) => {
        var ke = M0(), Ie = f(ke);
        q(() => B(Ie, n(M).key)), k(ye, ke);
      }, W = (ye) => {
        var ke = E0(), Ie = f(ke);
        q(() => {
          de(ke, "title", `Show the kept files in ${n(M).key ?? ""}`), B(Ie, n(M).name);
        }), $("click", ke, () => e.onpick(n(M))), k(ye, ke);
      };
      ee(O, (ye) => {
        n(M).depth === 0 ? ye(I) : ye(W, -1);
      });
    }
    var V = p(O, 2), xe = f(V), G = p(V, 2), X = f(G), K = p(G, 2), _e = f(K);
    {
      var ce = (ye) => {
        var ke = T0();
        q(() => {
          ke.disabled = o() || n(M).excluded, de(ke, "aria-label", `Exclude ${n(M).name ?? ""}`), de(ke, "title", n(M).excluded ? "Already excluded" : `Exclude everything in ${n(M).key}, subfolders included. Saved at once.`);
        }), $("click", ke, () => e.onexclude(n(M))), k(ye, ke);
      };
      ee(_e, (ye) => {
        n(M).depth > 0 && ye(ce);
      });
    }
    var he = p(z, 2);
    {
      var ie = (ye) => {
        var ke = A0();
        let Ie;
        q((Be) => Ie = Dt(ke, "", Ie, Be), [
          () => ({
            "padding-left": `${Math.min(n(M).depth, y) * 11 + 24}px`
          })
        ]), k(ye, ke);
      }, te = (ye) => {
        var ke = R0();
        let Ie;
        var Be = f(ke);
        q(
          (fe, Te, le) => {
            Ie = Dt(ke, "", Ie, fe), B(Be, `${Te ?? ""} files directly inside · ${le ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(M).depth, y) * 11 + 24}px`
            }),
            () => vt(n(M).here.paths),
            () => In(n(M).here.bytes)
          ]
        ), k(ye, ke);
      };
      ee(he, (ye) => {
        n(M).expanded && n(M).failed ? ye(ie) : n(M).expanded && n(M).here && n(M).here.paths > 0 && ye(te, 1);
      });
    }
    var Se = p(he, 2);
    {
      var Ee = (ye) => {
        var ke = P0();
        let Ie;
        q((Be) => Ie = Dt(ke, "", Ie, Be), [
          () => ({
            "padding-left": `${Math.min(n(M).depth, y) * 11 + 24}px`
          })
        ]), k(ye, ke);
      };
      ee(Se, (ye) => {
        n(M).truncated && ye(Ee);
      });
    }
    q(
      (ye, ke, Ie) => {
        D = qe(z, 1, "row svelte-pucy57", null, D, {
          picked: s() === n(M).key,
          gone: n(M).excluded
        }), Y = Dt(N, "", Y, ye), B(xe, ke), B(X, Ie);
      },
      [
        () => ({ width: `${Math.min(n(M).depth, y) * 11}px` }),
        () => vt(n(M).paths),
        () => In(n(M).bytes)
      ]
    ), k(S, R);
  }), k(t, m), Mt();
}
Ct(["click"]);
var L0 = /* @__PURE__ */ A('<button title="Back to its default">↺</button>'), N0 = /* @__PURE__ */ A('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), I0 = /* @__PURE__ */ A('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), D0 = /* @__PURE__ */ A('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), F0 = /* @__PURE__ */ A('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), j0 = /* @__PURE__ */ A('<li><code class="svelte-1hh0fwb"> </code> </li>'), B0 = /* @__PURE__ */ A(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), q0 = /* @__PURE__ */ A('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function H0(t, e) {
  St(e, !0);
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
  let i = /* @__PURE__ */ ne(Tt(Hf())), c = /* @__PURE__ */ ne(!0), d = /* @__PURE__ */ ne(!1), u = /* @__PURE__ */ ne(Tt(Il())), h = /* @__PURE__ */ ne(Tt(window.innerWidth));
  const v = (I) => n(u) === "light" ? I.light : I.dark, g = (I) => I in ea ? ea : Er, y = (I) => `rgba(${I.r}, ${I.g}, ${I.b}, ${I.a})`, m = /* @__PURE__ */ H(() => JSON.stringify(n(i), null, 2));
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
  var D = q0();
  let N;
  var Y = f(D), C = p(f(Y), 4), L = f(C), E = p(Y, 2);
  {
    var O = (I) => {
      var W = B0();
      {
        const Qe = (ze, Re = zt, Ze = zt, $e = zt) => {
          var rt = L0();
          let ot;
          q(() => {
            ot = qe(rt, 1, "undo svelte-1hh0fwb", null, ot, { idle: !Ze() }), de(rt, "aria-label", `Reset ${Re() ?? ""}`);
          }), $("click", rt, function(..._t) {
            $e()?.apply(this, _t);
          }), k(ze, rt);
        };
        var V = p(f(W), 2);
        gt(V, 17, () => a, Jn, (ze, Re) => {
          var Ze = I0(), $e = f(Ze), rt = f($e), ot = p($e, 2), _t = f(ot), Le = p(ot, 2);
          gt(Le, 17, () => n(Re).rows, Jn, (Ge, tt) => {
            var ut = /* @__PURE__ */ H(() => sa(n(tt), 5));
            let at = () => n(ut)[0], De = () => n(ut)[1], ht = () => n(ut)[2], pt = () => n(ut)[3], Ot = () => n(ut)[4];
            const Q = /* @__PURE__ */ H(() => n(i)[at()] !== g(at())[at()]), se = /* @__PURE__ */ H(() => typeof pt() == "function" ? pt()(n(h)) : pt());
            var Pe = N0();
            let Ae;
            var st = f(Pe), it = f(st), et = p(st, 2), U = p(et, 2), be = p(U, 2);
            Qe(be, De, () => n(Q), () => () => M(at())), q(() => {
              Ae = qe(Pe, 1, "row svelte-1hh0fwb", null, Ae, { moved: n(Q) }), B(it, De()), de(et, "min", ht()), de(et, "max", n(se)), de(et, "step", Ot()), de(et, "aria-label", De()), Mr(et, n(i)[at()]), de(U, "min", ht()), de(U, "max", n(se)), de(U, "step", Ot()), de(U, "aria-label", `${De() ?? ""} value`), Mr(U, n(i)[at()]);
            }), $("input", et, (Ce) => b({ [at()]: Number(Ce.currentTarget.value) })), $("input", U, (Ce) => b({ [at()]: Number(Ce.currentTarget.value) })), k(Ge, Pe);
          }), q(() => {
            B(rt, n(Re).title), B(_t, n(Re).note);
          }), k(ze, Ze);
        });
        var xe = p(V, 2), G = f(xe), X = p(xe, 2), K = f(X), _e = p(X, 2);
        gt(_e, 17, () => qf, Jn, (ze, Re) => {
          const Ze = /* @__PURE__ */ H(() => v(n(Re))), $e = /* @__PURE__ */ H(() => n(i)[n(Ze)]), rt = /* @__PURE__ */ H(() => n(Re).base[n(Ze)]);
          var ot = F0(), _t = f(ot), Le = f(_t), Ge = p(Le), tt = f(Ge), ut = p(_t, 2), at = f(ut), De = p(ut, 2);
          gt(De, 17, () => o, Jn, (Q, se) => {
            var Pe = /* @__PURE__ */ H(() => sa(n(se), 3));
            let Ae = () => n(Pe)[0], st = () => n(Pe)[1], it = () => n(Pe)[2];
            const et = /* @__PURE__ */ H(() => n($e)[Ae()] !== n(rt)[Ae()]);
            var U = D0();
            let be;
            var Ce = f(U), ae = f(Ce), ge = p(Ce, 2), we = p(ge, 2), Z = p(we, 2);
            Qe(Z, st, () => n(et), () => () => b({
              [n(Ze)]: { ...n($e), [Ae()]: n(rt)[Ae()] }
            })), q(() => {
              be = qe(U, 1, "row svelte-1hh0fwb", null, be, { moved: n(et) }), B(ae, st()), de(ge, "max", it()), de(ge, "step", it() === 1 ? 0.01 : 1), de(ge, "aria-label", `${n(u) ?? ""} ${s[n(Re).dark].title ?? ""} ${st() ?? ""}`), Mr(ge, n($e)[Ae()]), de(we, "max", it()), de(we, "step", it() === 1 ? 0.01 : 1), de(we, "aria-label", `${n(u) ?? ""} ${s[n(Re).dark].title ?? ""} ${st() ?? ""} value`), Mr(we, n($e)[Ae()]);
            }), $("input", ge, (ve) => b({
              [n(Ze)]: {
                ...n($e),
                [Ae()]: Number(ve.currentTarget.value)
              }
            })), $("input", we, (ve) => b({
              [n(Ze)]: {
                ...n($e),
                [Ae()]: Number(ve.currentTarget.value)
              }
            })), k(Q, U);
          });
          var ht = p(De, 2);
          let pt;
          var Ot = f(ht);
          q(
            (Q, se) => {
              B(Le, `${s[n(Re).dark].title ?? ""} `), B(tt, n(u)), B(at, s[n(Re).dark].note), pt = Dt(ht, "", pt, Q), B(Ot, se);
            },
            [
              () => ({ background: y(n($e)) }),
              () => y(n($e))
            ]
          ), k(ze, ot);
        });
        var ce = p(_e, 2), he = p(f(ce), 4);
        let ft;
        var ie = f(he), te = f(ie), Se = p(ie, 2);
        Qe(Se, () => "Blur at the edge", () => n(i).blurEdge !== ea.blurEdge, () => () => M("blurEdge"));
        var Ee = p(ce, 2), ye = p(f(Ee), 4);
        gt(ye, 21, () => l, Jn, (ze, Re) => {
          var Ze = /* @__PURE__ */ H(() => sa(n(Re), 2));
          let $e = () => n(Ze)[0], rt = () => n(Ze)[1];
          var ot = j0(), _t = f(ot), Le = f(_t), Ge = p(_t);
          q(() => {
            B(Le, $e()), B(Ge, ` — ${rt() ?? ""}`);
          }), k(ze, ot);
        });
        var ke = p(Ee, 2), Ie = p(f(ke), 4), Be = f(Ie), fe = p(Be, 2), Te = p(fe, 2), le = f(Te), pe = p(Ie, 2);
        q(() => {
          B(G, `The five colours below are per theme, and you are editing the ${n(u) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), B(K, `Edit the ${n(u) === "dark" ? "light" : "dark"} colours`), ft = qe(he, 1, "row toggle svelte-1hh0fwb", null, ft, { moved: n(i).blurEdge !== ea.blurEdge }), yf(te, n(i).blurEdge), B(le, n(d) ? "Copied" : "Copy"), Mr(pe, n(m));
        }), $("click", X, R), $("change", te, (ze) => b({ blurEdge: ze.currentTarget.checked })), $("click", Be, () => S(Er)), $("click", fe, () => S(ea)), $("click", Te, z);
      }
      k(I, W);
    };
    ee(E, (I) => {
      n(c) && I(O);
    });
  }
  q(() => {
    N = qe(D, 1, "tuner svelte-1hh0fwb", null, N, { folded: !n(c) }), de(C, "title", n(c) ? "Fold away" : "Open"), B(L, n(c) ? "–" : "+");
  }), Jc("innerWidth", (I) => x(h, I, !0)), $("click", C, () => x(c, !n(c))), k(t, D), Mt();
}
Ct(["click", "input", "change"]);
function Xo(t, e, r, a) {
  const s = t + e;
  return s < 0 || s >= r && a ? null : s;
}
var Y0 = /* @__PURE__ */ A('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), U0 = /* @__PURE__ */ A('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), W0 = /* @__PURE__ */ A('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q">Sign out</button></main>'), K0 = /* @__PURE__ */ A('<button><span class="n svelte-1n46o8q"> </span> </button>'), G0 = /* @__PURE__ */ A("<h2> </h2>"), V0 = /* @__PURE__ */ A('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), X0 = /* @__PURE__ */ A('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), Z0 = /* @__PURE__ */ A('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), J0 = /* @__PURE__ */ A('<div class="tablehead svelte-1n46o8q"><!></div>'), Q0 = /* @__PURE__ */ A('<div class="muted pad svelte-1n46o8q">Loading…</div>'), $0 = /* @__PURE__ */ A("<!> <!> <!>", 1), eb = /* @__PURE__ */ A('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), tb = /* @__PURE__ */ A('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), nb = /* @__PURE__ */ A(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), rb = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), ab = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), sb = /* @__PURE__ */ A('<div class="empty svelte-1n46o8q"><!></div>'), ob = /* @__PURE__ */ A('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), lb = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), ib = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), cb = /* @__PURE__ */ A('<button class="svelte-1n46o8q">Add photos</button>'), ub = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), db = /* @__PURE__ */ A('<div class="nothing svelte-1n46o8q"><!></div>'), fb = /* @__PURE__ */ A('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function hb(t, e) {
  St(e, !0);
  const r = location.pathname === "/tune", a = new Cv("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ H(() => a.current ? Bp : lp);
  let o = /* @__PURE__ */ ne("grid"), l = /* @__PURE__ */ ne(0), i = /* @__PURE__ */ ne(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ ne(Tt([])), d = /* @__PURE__ */ ne(null), u = /* @__PURE__ */ ne(null), h = /* @__PURE__ */ ne(Tt(/* @__PURE__ */ new Set())), v = /* @__PURE__ */ ne(null), g = /* @__PURE__ */ ne(null), y = /* @__PURE__ */ ne(null), m = /* @__PURE__ */ ne(null), b = /* @__PURE__ */ ne(null), S = /* @__PURE__ */ ne(!1), M = /* @__PURE__ */ ne(!1), R = /* @__PURE__ */ ne(!1), z = /* @__PURE__ */ ne(!1), D = /* @__PURE__ */ ne(Tt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), N = /* @__PURE__ */ ne(null), Y = /* @__PURE__ */ ne(null), C = /* @__PURE__ */ ne(null), L = /* @__PURE__ */ ne(0);
  function E() {
    const _ = new URLSearchParams(location.search).get("person");
    return !_ || !/^[1-9][0-9]*$/.test(_) ? {} : (history.replaceState(null, "", location.pathname), { person: [_] });
  }
  let O = /* @__PURE__ */ ne(null), I = /* @__PURE__ */ ne(Tt(E())), W = /* @__PURE__ */ ne("newest");
  const V = /* @__PURE__ */ H(() => n(W) === "newest" || n(W) === "oldest");
  let xe = /* @__PURE__ */ ne(Tt(
    ng()
    // how much each style counts in Best photos, remembered too
  ));
  const G = /* @__PURE__ */ H(() => n(O)?.mix?.sorts.includes(n(W)) ? n(O).mix.groups : null);
  let X = /* @__PURE__ */ ne(Tt(
    If()
    // "above" their days, "beside" them, or "off"
  )), K = /* @__PURE__ */ ne(Tt(o0())), _e = /* @__PURE__ */ ne(Tt(
    Ng()
    // how large the photographs are drawn, remembered too
  )), ce = /* @__PURE__ */ ne(null), he = /* @__PURE__ */ ne(null), ie = /* @__PURE__ */ ne(null), te = /* @__PURE__ */ ne(null), Se = /* @__PURE__ */ ne(Tt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const Ee = /* @__PURE__ */ H(() => n(ie) ? n(te) : n(he)), ye = /* @__PURE__ */ H(() => n(ie) ? n(Se) : n(D)), ke = /* @__PURE__ */ H(() => n(o) === "grid" && !n(ie) && n(D).total === null ? n(Y) : null);
  let Ie = /* @__PURE__ */ ne(null), Be = /* @__PURE__ */ ne(!1), fe = /* @__PURE__ */ ne(Tt([])), Te = /* @__PURE__ */ ne(null), le = null;
  const pe = /* @__PURE__ */ H(() => pi[n(l)]), Qe = /* @__PURE__ */ H(() => n(pe).table !== !1), ft = /* @__PURE__ */ H(() => n(Qe) || n(pe).tree === !0), ze = /* @__PURE__ */ H(() => n(pe).sheet !== !1 && (n(u) !== null || !n(ft))), Re = /* @__PURE__ */ H(() => ({
    sort: n(W),
    ...n(G) && { mix: eg($v(n(xe), n(G))) },
    ...Object.fromEntries(Object.entries(n(I)).filter(([, _]) => _.length > 0))
  })), Ze = /* @__PURE__ */ H(() => ({ ...n(Re), ...nc(n(K)) })), $e = /* @__PURE__ */ H(() => n(I).kind?.length ? { kind: n(I).kind } : {}), rt = /* @__PURE__ */ H(() => ({ sort: "oldest", day: n(ie)?.day, ...n($e) })), ot = /* @__PURE__ */ H(() => ({ ...n(rt), ...nc(n(K)) })), _t = /* @__PURE__ */ H(() => n(K).on ? "deck" : "plain"), Le = /* @__PURE__ */ H(() => n(fe).map((_) => _.key)), Ge = /* @__PURE__ */ H(() => H1(n(fe))), tt = /* @__PURE__ */ H(() => Mu(n(K)));
  Pt(() => {
    n(tt), en(() => {
      x(fe, [], !0), n(
        C
        // it would bring back stacks that are gone
      )?.undo && x(C, null);
    });
  }), Pt(() => {
    n(Ze), en(() => {
      x(Te, null);
    });
  });
  const ut = (_) => n(o) === "grid" ? `grid:${JSON.stringify(_)}` : `triage:${n(l)}:${JSON.stringify(n(u))}`, at = /* @__PURE__ */ H(() => ut(n(Re))), De = /* @__PURE__ */ H(() => ut(n(Ze))), ht = /* @__PURE__ */ H(() => n(pe).rule === !1 || n(h).size === 0 ? [] : n(c).filter((_) => n(h).has(_.key)).map((_) => n(pe).toRule(_, n(i))).filter((_) => _ && du(n(g)?.rules ?? [], _) !== "exclude")), pt = /* @__PURE__ */ H(() => (n(g)?.rules ?? []).filter((_) => _.decision === "exclude" && _.term?.column === "dir_under").map((_) => String(_.term.value).replace(/[\\/]+$/, "").toLowerCase())), Ot = Af();
  function Q(_, j = null) {
    const { text: oe, again: Me, soon: Ve } = Yp(_, mn);
    if (mn && j && Me && n(o) === "grid" && !n(ie) && n(D).total === null) {
      const Et = String(_).includes("/api/") ? "Your photos did not load" : oe;
      x(
        Y,
        {
          text: Et,
          soon: Ve,
          retries: new Set(n(Y)?.retries).add(j)
        },
        !0
      );
      return;
    }
    const dt = new Set(n(N)?.retries);
    j && Me && dt.add(j), x(N, { text: oe, retries: dt }, !0);
  }
  function se() {
    const { retries: _ } = n(N);
    x(N, null);
    for (const j of _) j();
  }
  function Pe() {
    for (const _ of n(Y).retries) _();
  }
  Pt(() => {
    if (!n(ke)?.soon) return;
    const _ = setInterval(() => document.hidden || Pe(), 2e4);
    return () => clearInterval(_);
  });
  async function Ae(_, j = null) {
    try {
      return n(N)?.retries.size || x(N, null), await _();
    } catch (oe) {
      return Q(oe, j), null;
    }
  }
  function st(_, { undo: j = null } = {}) {
    x(C, { text: _, undo: j }, !0);
  }
  const it = () => n(Ee)?.refresh();
  async function et(_) {
    const j = await _;
    return n(N)?.retries.has(it) && x(N, null), j;
  }
  function U({ error: _, ...j }) {
    return _ && Q(_, it), j;
  }
  const be = Qc(
    () => {
      x(M, !0), Ae(async () => {
        const _ = n(u), j = _?.at === "end" || _?.at === void 0 ? void 0 : 0, { stale: oe, value: Me } = await Ot(() => Bt.counts(_, j));
        oe || (x(g, Me, !0), x(y, _, !0));
      }).finally(() => {
        x(M, !1);
      });
    },
    220
  );
  async function Ce() {
    x(m, "loading");
    const _ = await Ae(() => Bt.files());
    x(m, _, !0), x(S, !1), x(b, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function ae(_ = !1) {
    if (n(o) !== "triage" || !n(Qe)) {
      x(c, [], !0);
      return;
    }
    x(z, !0);
    const j = n(pe).name === "source_folder" && n(i) ? { root: n(i) } : {};
    _ && (j.live = "1");
    const oe = await Ae(() => Bt.screen(n(pe).name, j));
    x(c, oe?.rows ?? [], !0), x(z, !1);
  }
  let ge = !1;
  Pt(() => {
    n(l), n(o), en(() => {
      x(d, null), x(u, null), x(i, null), Je(), n(o) === "triage" && (ae(), be.now(), ge || (ge = !0, Ce()));
    });
  }), Pt(() => {
    n(i), en(() => {
      n(o) === "triage" && (Je(), ae());
    });
  });
  async function we() {
    await Ae(
      async () => {
        x(O, await Bt.facets(), !0);
      },
      we
    );
  }
  gn(we), Pt(() => {
    if (!n(O)) return;
    const _ = n(O).stacking?.levels ?? [];
    en(() => {
      const j = l0(n(K), _);
      j !== n(K) && x(K, tc(j), !0);
    });
  });
  function Z(_, j) {
    x(I, { ...n(I), [_]: j }, !0);
  }
  function ve(_) {
    if (n(pe).sheet !== !1) {
      if (n(pe).drill && !n(i)) {
        x(d, _.key, !0), x(
          u,
          {
            ...n(pe).toRule(_, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), x(i, _.key, !0), be();
        return;
      }
      x(d, _.key, !0), x(
        u,
        {
          ...n(pe).toRule(_, n(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), be();
    }
  }
  function Ue(_, j, oe) {
    const Me = new Set(n(h)), Ve = !Me.has(_.key), dt = oe && n(v) !== null ? n(c).findIndex((Ye) => Ye.key === n(v)) : -1, [Et, yt] = dt < 0 ? [j, j] : dt < j ? [dt, j] : [j, dt];
    for (let Ye = Et; Ye <= yt; Ye++)
      Ve ? Me.add(n(c)[Ye].key) : Me.delete(n(c)[Ye].key);
    x(h, Me, !0), x(v, _.key, !0);
  }
  function Je() {
    x(h, /* @__PURE__ */ new Set(), !0), x(v, null);
  }
  function nt(_) {
    x(u, _, !0), x(
      d,
      null
      // it no longer corresponds to a row
    ), be();
  }
  function Ne(_ = !1) {
    x(u, null), x(d, null), _ && x(i, null), be.now();
  }
  async function Fe() {
    x(
      S,
      !0
      // the distinct-content number now says so on its face
    ), Ac(L), await ae(), be.now();
  }
  async function We() {
    if (!n(u)) return;
    x(R, !0);
    const _ = n(u).at === "end" ? void 0 : 0, j = await Ae(() => Bt.addRule(
      {
        column: n(u).column,
        op: n(u).op,
        value: n(u).value,
        decision: n(u).decision ?? "exclude",
        note: `screen ${n(pe).id} ${n(pe).title}`
      },
      _
    ));
    x(R, !1), j && (x(u, null), x(d, null), await Fe());
  }
  async function He() {
    const _ = n(ht);
    if (!_.length) {
      Je();
      return;
    }
    x(R, !0);
    for (const j of _)
      if (!await Ae(() => Bt.addRule({
        column: j.column,
        op: j.op,
        value: j.value,
        decision: "exclude",
        note: `screen ${n(pe).id} ${n(pe).title}`
      }))) break;
    x(R, !1), Je(), x(u, null), x(d, null), await Fe();
  }
  async function lt(_) {
    if (!_ || jl(n(pt), _)) return;
    x(R, !0);
    const j = await Ae(() => Bt.addRule({
      column: "dir_under",
      op: "=",
      value: _,
      decision: "exclude",
      note: `screen ${n(pe).id} ${n(pe).title}`
    }));
    x(R, !1), j && await Fe();
  }
  const bt = (_) => lt(uu(_.p ?? "")), ct = (_) => lt(_.key);
  async function mt(_) {
    x(R, !0), await Ae(() => Bt.deleteRule(_.id)), x(R, !1), await Fe();
  }
  async function Lt(_, j) {
    x(R, !0), await Ae(() => Bt.moveRule(_.id, j)), x(R, !1), await Fe();
  }
  async function Nt() {
    await Ae(async () => {
      x(O, await Bt.facets(), !0);
    });
  }
  async function Ft(_, j) {
    const oe = await Ae(() => Bt.override(_.s, j));
    return oe ? (x(S, !0), be(), oe.decision) : _.o ?? null;
  }
  async function Wt(_) {
    if (n(o) !== "grid") return Bt.page(n(u), _);
    const j = n(De), oe = _ ? 1e3 : 200, Me = await et(Bt.photos({ limit: oe, ...n(Ze), ..._ || {} }));
    return n(fe).length && j === n(De) && x(fe, B1(n(fe), Me.photos.map(xa)), !0), Me;
  }
  const me = (_) => _.m ?? [{ id: _.id, s: _.s, w: _.w, h: _.h }];
  function je(_, j, oe, Me = !1) {
    if (n(o) === "grid") {
      if (n(Be) && !n(ie)) {
        if (Me && n(Te) !== null) {
          const Ve = n(he)?.itemsBetween(n(Te), oe) ?? [];
          x(fe, Uo(n(fe), Ve.map(xa), !wt(_)), !0);
        } else
          x(fe, zi(n(fe), xa(_)), !0);
        x(Te, oe, !0);
        return;
      }
      Ke(_, j, oe);
      return;
    }
    Ae(() => Bt.revealOrigin(_.id));
  }
  function Ke(_, j, oe) {
    x(
      ce,
      {
        name: _.k ?? null,
        frames: me(_),
        cover: _.id,
        origin: j && t0(j),
        prints: j ? n0(j) : /* @__PURE__ */ new Map(),
        at: oe,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const wt = (_) => n(fe).some((j) => j.key === ho(_));
  function Ht(_, j) {
    le = {
      from: n(fe),
      adding: _ === null || !wt(_)
    }, j !== null && x(Te, j, !0);
  }
  function Kt(_) {
    x(fe, Uo(le.from, _.map(xa), le.adding), !0);
  }
  function jt() {
    le = null;
  }
  function Yt() {
    x(fe, [], !0), x(Te, null);
  }
  function yn() {
    const _ = n(fe);
    Yt(), !(_.length < 2) && st("Selection cleared", {
      undo: () => {
        x(Be, !0), x(fe, _, !0);
      }
    });
  }
  function vr(_, j) {
    x(Be, !0), x(fe, zi(n(fe), xa(_)), !0), x(Te, j, !0);
  }
  async function rr(_, j = !1) {
    const oe = n(De), { from: Me, items: Ve } = await n(he)?.dayAround(_) ?? { from: _, items: [] };
    !Ve.length || oe !== n(De) || (x(Be, !0), x(fe, Uo(n(fe), Ve.map(xa), j || !Ve.every(wt)), !0), x(Te, Me, !0));
  }
  function ln(_, j) {
    n(Be) ? rr(j) : _ && Xr({ day: _ }, j);
  }
  const cn = /* @__PURE__ */ H(() => n(ce) !== null && Xo(n(ce).at, -1, n(ye).count, n(ye).exhausted) !== null), un = /* @__PURE__ */ H(() => n(ce) !== null && Xo(n(ce).at, 1, n(ye).count, n(ye).exhausted) !== null), ar = 120;
  let Nr = !1, gr = 0;
  async function Oe(_, j = !1) {
    const oe = performance.now();
    if (!n(ce) || Nr || j && oe - gr < ar) return;
    const Me = Xo(n(ce).at, _, n(ye).count, n(ye).exhausted);
    if (Me !== null) {
      gr = oe, Nr = !0;
      try {
        const Ve = await n(Ee)?.walkTo(Me);
        if (!Ve || !n(ce)) return;
        Ke(Ve.item, Ve.tile, Me), n(ce).still = !0;
      } finally {
        Nr = !1;
      }
    }
  }
  Pt(() => {
    const _ = n(ce)?.at;
    if (_ === void 0 || mn && !n(ce).still) return;
    const j = setTimeout(
      () => {
        for (const oe of [_ + 1, _ - 1]) {
          const Me = oe >= 0 && oe < n(ye).count ? n(Ee)?.tileAt(oe)?.item : null;
          Me && !(mn && Me.m) && (new Image().src = co(Me.s));
        }
      },
      200
    );
    return () => clearTimeout(j);
  });
  async function Tn() {
    const _ = n(ce)?.at ?? null;
    x(ce, null), await Wr(), _ !== null && n(Ee)?.focusTile(_);
  }
  function Vn(_) {
    Ae(() => Bt.revealPhoto(_.id));
  }
  let Dn = /* @__PURE__ */ ne(!1);
  async function ha(_) {
    if (n(Dn)) return !1;
    x(Dn, !0);
    try {
      return await Ae(async () => (await Bt.fixStack(_), !0)) ? (n(
        ie
        // hidden, so it waits until it is shown
      ) && n(he)?.refresh(), await n(Ee)?.refresh(), !0) : !1;
    } finally {
      x(Dn, !1);
    }
  }
  async function Gr(_, j) {
    const { frames: oe, cover: Me, taken: Ve } = n(ce), dt = _ === "cover" ? Vp(oe, j) : _ === "remove" ? Xp(j) : Zp(oe, Ve);
    if (!await ha(dt) || (st(_ === "reset" && oe.length === 1 ? "Put back in its stack" : Ms[_]), !n(ce))) return;
    const Et = _ === "remove" ? oe.filter((pn) => pn.id !== j.id) : oe, yt = _ === "cover" ? j : Et.find((pn) => pn.id === Me) ?? Et[0], Ye = await n(Ee)?.indexOf(yt.id) ?? -1;
    if (!n(ce)) return;
    if (Ye < 0) {
      x(ce, null);
      return;
    }
    const { item: It, tile: xn } = n(Ee).tileAt(Ye);
    Ke(It, xn, Ye), n(ce).still = !0, n(ce).taken = _ === "remove" ? [...Ve, j.s] : _ === "reset" ? [] : Ve;
  }
  const Ms = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function Mo() {
    const [_] = n(fe)[0].ids, { photos: j } = n(Ge);
    if (!await ha(Gp(n(fe)))) return;
    Yt(), st(`Stacked ${vt(j)} photos`);
    const oe = await n(he)?.indexOf(_) ?? -1;
    oe >= 0 && n(he).flash(oe);
  }
  function Vr(_, j, oe, Me, Ve) {
    x(Ie, { item: _, tile: j, at: oe, x: Me, y: Ve }, !0);
  }
  function Eo() {
    const _ = n(Ie)?.at ?? null;
    x(Ie, null), _ !== null && n(Ee)?.focusTile(_);
  }
  function Es({ item: _, tile: j, at: oe }) {
    return [
      {
        label: _.m?.length > 1 ? "Open stack" : "Open",
        run: () => Ke(_, j, oe)
      },
      ...n(ie) ? [] : [
        {
          label: "Same day",
          run: () => Xr({ photo: _.id }, oe)
        }
      ],
      ...mn ? [] : [{ label: "Show in folder", run: () => Vn(_) }],
      ...n(ie) ? [] : [
        {
          label: wt(_) ? "Deselect" : "Select",
          run: () => vr(_, oe)
        }
      ],
      ...n(Be) && !n(ie) && n(V) && n(X) !== "off" ? [{ label: "Select whole day", run: () => rr(oe, !0) }] : []
    ];
  }
  const Ts = (_) => Bt.day({ photo: _, ...n($e) }).catch(() => null), Ya = (_) => location.pathname + (_ ? `?day=${_}` : "");
  async function Ua(_, j) {
    const oe = await Ae(() => Bt.day({ ..._, ...n($e) }), j);
    return oe && !oe.day && st("That photo has no date, so it is not in any day"), oe?.day ? oe : null;
  }
  let va = null;
  async function Xr(_, j) {
    const oe = await Ua(_, () => Xr(_, j));
    if (!oe || n(ie)) return;
    const Me = _.photo ?? null;
    x(ce, null), va = j, n(
      he
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: Me, entered: !0 }, "", Ya(oe.day)), x(ie, { ...oe, photo: Me }, !0);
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
    history.replaceState(null, "", Ya(null)), Wa();
  }
  async function Wa() {
    x(ce, null), x(Ie, null), n(ie) && (x(ie, null), await Wr(), va !== null && n(he)?.flash(va), va = null);
  }
  async function mr() {
    const _ = new URLSearchParams(location.search).get("day"), j = _ ? await Ua({ day: _ }, mr) : null;
    if (!j) {
      Wa();
      return;
    }
    x(ce, null), x(Ie, null), x(ie, { ...j, photo: history.state?.photo ?? null }, !0);
  }
  gn(mr), Pt(() => {
    const _ = n(ie)?.photo, j = n(te);
    !_ || !j || en(async () => {
      const oe = await j.indexOf(_);
      oe < 0 || n(ie)?.photo !== _ || (await j.walkTo(oe), j.flash(oe));
    });
  });
  const To = (_) => et(Bt.photos({ limit: 500, ...n(ot), ..._ || {} }));
  async function Rs() {
    const { photos: _ } = n(Ge);
    try {
      await navigator.clipboard.writeText(U1(
        {
          stacking: n(K),
          sort: n(W),
          filters: n(I)
        },
        n(fe)
      )), st(`Copied the ${_ === 1 ? "id" : "ids"} of ${vt(_)} ${_ === 1 ? "photo" : "photos"}`);
    } catch {
      x(
        N,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function Ps(_) {
    _.key !== "Escape" || n(o) !== "grid" || n(ce) || n(Ie) || document.querySelector(".popover") || (n(ie) ? pr() : n(fe).length ? yn() : x(Be, !1));
  }
  Pt(() => {
    document.title = n(ie) ? `${Rr(n(ie).day)} · Photos` : n(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var qt = fb();
  At("popstate", Qt, mr), At("keydown", Qt, Ps, !0);
  var br = Xe(qt);
  {
    var Cn = (_) => {
      var j = W0(), oe = f(j);
      {
        var Me = (Et) => {
          var yt = Y0();
          k(Et, yt);
        }, Ve = (Et) => {
          var yt = U0(), Ye = Xe(yt), It = f(Ye), xn = p(Ye, 2);
          q(() => B(It, n(ke).text)), $("click", xn, Pe), k(Et, yt);
        };
        ee(oe, (Et) => {
          n(ke).soon ? Et(Me) : Et(Ve, -1);
        });
      }
      var dt = p(oe, 2);
      $("click", dt, () => Ae(Bt.signOut)), k(_, j);
    }, ga = (_) => {
      var j = Ln(), oe = Xe(j);
      {
        let Me = /* @__PURE__ */ H(() => n(V) ? n(X) : null), Ve = /* @__PURE__ */ H(() => !mn && n(K).on && n(fe).length > 1 ? Mo : null), dt = /* @__PURE__ */ H(() => mn ? () => Ae(Bt.signOut) : null);
        cf(oe, () => n(s), (Et, yt) => {
          yt(Et, {
            get facets() {
              return n(O);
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
              return n(K);
            },
            get total() {
              return n(ye).total;
            },
            get tiles() {
              return n(ye).tiles;
            },
            get stacked() {
              return n(ye).stacked;
            },
            get loading() {
              return n(ye).loading;
            },
            get day() {
              return n(ie);
            },
            onday: As,
            onleaveday: pr,
            get selecting() {
              return n(Be);
            },
            get selectedTally() {
              return n(Ge);
            },
            onfilter: Z,
            onsort: (Ye) => x(W, Ye, !0),
            get mixes() {
              return n(G);
            },
            get mix() {
              return n(xe);
            },
            onmix: (Ye) => x(xe, rg(Ye), !0),
            ondates: (Ye) => x(X, Df(Ye), !0),
            onstack: (Ye) => x(K, tc(Ye), !0),
            get size() {
              return n(_e);
            },
            onzoom: (Ye) => x(_e, Ig(Ye), !0),
            onclear: () => x(I, {}, !0),
            onselecting: (Ye) => {
              x(Be, Ye, !0), Ye || yn();
            },
            oncopy: Rs,
            get onstackthese() {
              return n(Ve);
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
    ee(br, (_) => {
      n(ke) ? _(Cn) : n(o) === "grid" && _(ga, 1);
    });
  }
  var pa = p(br, 2);
  {
    var Ao = (_) => {
      H0(_, {});
    };
    ee(pa, (_) => {
      r && _(Ao);
    });
  }
  var Zr = p(pa, 2);
  let Ka;
  var ma = f(Zr);
  {
    var Ir = (_) => {
      var j = eb(), oe = f(j), Me = p(oe, 4);
      gt(Me, 21, () => pi, Jn, (Gt, dn, sr) => {
        var Ut = K0();
        let An;
        var Xn = f(Ut), _r = f(Xn), fn = p(Xn, 1, !0);
        q(() => {
          An = qe(Ut, 1, "nav svelte-1n46o8q", null, An, { on: sr === n(l) }), de(Ut, "aria-current", sr === n(l) ? "page" : void 0), B(_r, n(dn).id), B(fn, n(dn).title);
        }), $("click", Ut, () => x(l, sr, !0)), k(Gt, Ut);
      });
      var Ve = p(Me, 2);
      {
        var dt = (Gt) => {
          var dn = G0(), sr = f(dn);
          q(() => B(sr, n(pe).picker)), k(Gt, dn);
        };
        ee(Ve, (Gt) => {
          n(pe).picker && Gt(dt);
        });
      }
      var Et = p(Ve, 2);
      {
        var yt = (Gt) => {
          var dn = $0(), sr = Xe(dn);
          {
            var Ut = (fn) => {
              var kn = J0(), Sn = f(kn);
              {
                var Zn = (lr) => {
                  var ir = V0(), Mn = Xe(ir), cr = /* @__PURE__ */ H(() => Ne.bind(null, !0)), $a = p(Mn, 2), es = f($a);
                  q(() => B(es, `in ${n(i) ?? ""}`)), $("click", Mn, function(...ts) {
                    n(cr)?.apply(this, ts);
                  }), k(lr, ir);
                }, or = (lr) => {
                  var ir = Z0(), Mn = Xe(ir), cr = f(Mn), $a = p(Mn, 2);
                  {
                    var es = (ts) => {
                      var zu = X0();
                      k(ts, zu);
                    };
                    ee($a, (ts) => {
                      n(c)[0]?.scope === "whole inventory" && ts(es);
                    });
                  }
                  q(() => B(cr, n(pe).relive)), $("click", Mn, () => ae(!0)), k(lr, ir);
                };
                ee(Sn, (lr) => {
                  n(pe).drill && n(i) ? lr(Zn) : lr(or, -1);
                });
              }
              k(fn, kn);
            };
            ee(sr, (fn) => {
              (n(pe).drill && n(i) || n(pe).relive) && fn(Ut);
            });
          }
          var An = p(sr, 2);
          {
            var Xn = (fn) => {
              var kn = Q0();
              k(fn, kn);
            };
            ee(An, (fn) => {
              n(z) && fn(Xn);
            });
          }
          var _r = p(An, 2);
          {
            let fn = /* @__PURE__ */ H(() => n(g)?.rules ?? []);
            m0(_r, {
              get rows() {
                return n(c);
              },
              get screen() {
                return n(pe);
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
              onpick: ve,
              oncheck: Ue
            });
          }
          k(Gt, dn);
        };
        ee(Et, (Gt) => {
          n(Qe) && Gt(yt);
        });
      }
      var Ye = p(Et, 2);
      {
        var It = (Gt) => {
          O0(Gt, {
            get root() {
              return Da;
            },
            get version() {
              return n(L);
            },
            get excludedDirs() {
              return n(pt);
            },
            get picked() {
              return n(d);
            },
            get busy() {
              return n(R);
            },
            onload: (dn) => Ae(() => Bt.tree(dn)),
            onpick: ve,
            onexclude: ct
          });
        };
        ee(Ye, (Gt) => {
          n(pe).tree && Gt(It);
        });
      }
      var xn = p(Ye, 2);
      {
        let Gt = /* @__PURE__ */ H(() => n(g)?.rules ?? []), dn = /* @__PURE__ */ H(() => n(g)?.unmatched ?? null);
        j1(xn, {
          get rules() {
            return n(Gt);
          },
          get unmatched() {
            return n(dn);
          },
          get busy() {
            return n(R);
          },
          ondelete: mt,
          onmove: Lt
        });
      }
      var pn = p(xn, 2);
      P1(pn, { oncomplete: Nt }), $("click", oe, () => x(o, "grid")), k(_, j);
    };
    ee(ma, (_) => {
      n(o) === "triage" && _(Ir);
    });
  }
  var zs = p(ma, 2), Ga = f(zs);
  {
    var Va = (_) => {
      var j = ob(), oe = Xe(j), Me = f(oe), Ve = p(oe, 2), dt = f(Ve), Et = p(Ve, 2);
      Dv(Et, {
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
        onfiles: Ce
      });
      var yt = p(Et, 2);
      {
        var Ye = (Ut) => {
          _1(Ut, {});
        };
        ee(yt, (Ut) => {
          n(pe).name === "dimensions" && Ut(Ye);
        });
      }
      var It = p(yt, 2);
      {
        var xn = (Ut) => {
          var An = tb(), Xn = f(An), _r = f(Xn), fn = p(Xn, 2), kn = f(fn);
          {
            var Sn = (Mn) => {
              var cr = Jt("Already excluded.");
              k(Mn, cr);
            }, Zn = (Mn) => {
              var cr = Jt();
              q(
                ($a, es) => B(cr, `Saves ${$a ?? ""} exclude ${n(ht).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${es ?? ""}`),
                [
                  () => vt(n(ht).length),
                  () => n(ht).length < n(h).size ? ` ${vt(n(h).size - n(ht).length)} already excluded.` : ""
                ]
              ), k(Mn, cr);
            };
            ee(kn, (Mn) => {
              n(ht).length ? Mn(Zn, -1) : Mn(Sn);
            });
          }
          var or = p(fn, 2), lr = f(or), ir = p(or, 2);
          q(
            (Mn, cr) => {
              B(_r, `${Mn ?? ""} ticked`), or.disabled = n(R) || !n(ht).length, B(lr, cr), ir.disabled = n(R);
            },
            [
              () => vt(n(h).size),
              () => n(R) ? "Saving…" : `Exclude ${vt(n(ht).length)}`
            ]
          ), $("click", or, He), $("click", ir, Je), k(Ut, An);
        };
        ee(It, (Ut) => {
          n(h).size && Ut(xn);
        });
      }
      var pn = p(It, 2);
      {
        let Ut = /* @__PURE__ */ H(() => n(y) === n(u) ? n(g) : null);
        L1(pn, {
          get candidate() {
            return n(u);
          },
          get screen() {
            return n(pe);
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
          onedit: nt,
          onconfirm: We,
          onclear: Ne
        });
      }
      var Gt = p(pn, 2);
      {
        var dn = (Ut) => {
          var An = nb(), Xn = f(An), _r = f(Xn);
          {
            var fn = (Sn) => {
              var Zn = Jt("No kept files match.");
              k(Sn, Zn);
            }, kn = (Sn) => {
              var Zn = Jt();
              q((or) => B(Zn, `${or ?? ""} files${n(D).loading ? " · loading…" : ""}`), [() => vt(n(D).total ?? n(D).count)]), k(Sn, Zn);
            };
            ee(_r, (Sn) => {
              n(D).exhausted && !n(D).count ? Sn(fn) : Sn(kn, -1);
            });
          }
          k(Ut, An);
        }, sr = (Ut) => {
          var An = sb(), Xn = f(An);
          {
            var _r = (kn) => {
              var Sn = rb();
              k(kn, Sn);
            }, fn = (kn) => {
              var Sn = ab(), Zn = Xe(Sn), or = f(Zn), lr = p(Zn, 2), ir = f(lr);
              q(() => {
                B(or, `${n(pe).prompt ?? ""} on the left`), B(ir, `Its files appear here${n(pe).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), k(kn, Sn);
            };
            ee(Xn, (kn) => {
              n(pe).sheet === !1 ? kn(_r) : kn(fn, -1);
            });
          }
          k(Ut, An);
        };
        ee(Gt, (Ut) => {
          n(ze) ? Ut(dn) : Ut(sr, -1);
        });
      }
      q(() => {
        B(Me, n(pe).title), B(dt, n(pe).blurb);
      }), k(_, j);
    };
    ee(Ga, (_) => {
      n(o) === "triage" && _(Va);
    });
  }
  var Cs = p(Ga, 2);
  {
    var ba = (_) => {
      var j = Ln(), oe = Xe(j);
      ro(oe, () => n(o), (Me) => {
        {
          let Ve = /* @__PURE__ */ H(() => n(o) === "grid" ? n(tt) : ""), dt = /* @__PURE__ */ H(() => n(o) === "grid" ? null : n(g)?.page_paths ?? null), Et = /* @__PURE__ */ H(() => n(o) === "triage"), yt = /* @__PURE__ */ H(() => n(o) === "grid" && n(Be)), Ye = /* @__PURE__ */ H(() => n(o) === "grid" ? n(_t) : "plain"), It = /* @__PURE__ */ H(() => n(o) === "grid" ? n(_e) : void 0), xn = /* @__PURE__ */ H(() => !n(ie)), pn = /* @__PURE__ */ H(() => n(o) === "grid" && n(V) ? n(W) : null), Gt = /* @__PURE__ */ H(() => n(o) === "grid" ? Vr : null);
          wn(
            $i(Me, {
              get key() {
                return n(at);
              },
              get grouped() {
                return n(Ve);
              },
              fetchPage: Wt,
              get total() {
                return n(dt);
              },
              get triage() {
                return n(Et);
              },
              get excludedDirs() {
                return n(pt);
              },
              get selecting() {
                return n(yt);
              },
              get selectedKeys() {
                return n(Le);
              },
              get look() {
                return n(Ye);
              },
              get tall() {
                return n(It);
              },
              get active() {
                return n(xn);
              },
              get dated() {
                return n(pn);
              },
              get dates() {
                return n(X);
              },
              onDay: ln,
              get onMenu() {
                return n(Gt);
              },
              onActivate: je,
              onOverride: Ft,
              onExcludeFolder: bt,
              onSweepStart: Ht,
              onSweepMove: Kt,
              onSweepEnd: jt,
              onState: (dn) => x(D, { ...n(D), ...U(dn) }, !0)
            }),
            (dn) => x(he, dn, !0),
            () => n(he)
          );
        }
      }), k(_, j);
    };
    ee(Cs, (_) => {
      (n(ze) || n(o) === "grid") && _(ba);
    });
  }
  var Xa = p(Cs, 2);
  {
    var Os = (_) => {
      var j = db(), oe = f(j);
      {
        var Me = (yt) => {
          var Ye = lb(), It = p(Xe(Ye), 2);
          $("click", It, pr), k(yt, Ye);
        }, Ve = (yt) => {
          var Ye = ib(), It = p(Xe(Ye), 2);
          $("click", It, () => x(I, {}, !0)), k(yt, Ye);
        }, dt = /* @__PURE__ */ H(() => Object.values(n(I)).some((yt) => yt.length)), Et = (yt) => {
          var Ye = ub(), It = p(Xe(Ye), 2);
          {
            var xn = (pn) => {
              var Gt = cb();
              $("click", Gt, () => location.assign("/add")), k(pn, Gt);
            };
            ee(It, (pn) => {
              mn || pn(xn);
            });
          }
          k(yt, Ye);
        };
        ee(oe, (yt) => {
          n(ie) ? yt(Me) : n(dt) ? yt(Ve, 1) : yt(Et, -1);
        });
      }
      k(_, j);
    };
    ee(Xa, (_) => {
      n(o) === "grid" && n(ye).total === 0 && !n(ye).loading && _(Os);
    });
  }
  var Za = p(Xa, 2);
  {
    var Ls = (_) => {
      {
        let j = /* @__PURE__ */ H(() => JSON.stringify(n(rt)));
        wn(
          $i(_, {
            get key() {
              return n(j);
            },
            get grouped() {
              return n(tt);
            },
            fetchPage: To,
            get look() {
              return n(_t);
            },
            get tall() {
              return n(_e);
            },
            onMenu: Vr,
            onActivate: je,
            onState: (oe) => x(Se, { ...n(Se), ...U(oe) }, !0)
          }),
          (oe) => x(te, oe, !0),
          () => n(te)
        );
      }
    };
    ee(Za, (_) => {
      n(ie) && _(Ls);
    });
  }
  var Ja = p(Zr, 2);
  {
    var Ro = (_) => {
      {
        let j = /* @__PURE__ */ H(() => mn ? null : n(ce).name), oe = /* @__PURE__ */ H(() => n(ie) ? null : (Ve) => Xr({ photo: Ve }, n(ce).at)), Me = /* @__PURE__ */ H(() => mn ? null : Vn);
        v1(_, {
          get frames() {
            return n(ce).frames;
          },
          get cover() {
            return n(ce).cover;
          },
          get origin() {
            return n(ce).origin;
          },
          get prints() {
            return n(ce).prints;
          },
          get name() {
            return n(j);
          },
          get still() {
            return n(ce).still;
          },
          get fixing() {
            return n(Dn);
          },
          onfix: Gr,
          caption: Ts,
          get onsameday() {
            return n(oe);
          },
          get back() {
            return n(cn);
          },
          get forward() {
            return n(un);
          },
          onstep: Oe,
          get onreveal() {
            return n(Me);
          },
          onclose: Tn
        });
      }
    };
    ee(Ja, (_) => {
      n(ce) && _(Ro);
    });
  }
  var Qa = p(Ja, 2);
  {
    var Ns = (_) => {
      {
        let j = /* @__PURE__ */ H(() => Es(n(Ie)));
        nu(_, {
          get x() {
            return n(Ie).x;
          },
          get y() {
            return n(Ie).y;
          },
          get items() {
            return n(j);
          },
          onclose: Eo
        });
      }
    };
    ee(Qa, (_) => {
      n(Ie) && _(Ns);
    });
  }
  var w = p(Qa, 2);
  let T;
  var P = f(w);
  {
    var F = (_) => {
      {
        let j = /* @__PURE__ */ H(() => n(N)?.text), oe = /* @__PURE__ */ H(() => n(N)?.retries.size ? { label: "Try again", run: se } : null);
        rc(_, {
          error: !0,
          get text() {
            return n(j);
          },
          get action() {
            return n(oe);
          },
          onclose: () => x(N, null)
        });
      }
    };
    ee(P, (_) => {
      n(N) && _(F);
    });
  }
  var J = p(P, 2);
  {
    var ue = (_) => {
      var j = Ln(), oe = Xe(j);
      ro(oe, () => n(C), (Me) => {
        {
          let Ve = /* @__PURE__ */ H(() => n(C)?.text), dt = /* @__PURE__ */ H(() => n(C)?.undo ? { label: "Undo", run: n(C).undo } : null);
          rc(Me, {
            get text() {
              return n(Ve);
            },
            get action() {
              return n(dt);
            },
            onclose: () => x(C, null)
          });
        }
      }), k(_, j);
    };
    ee(J, (_) => {
      n(C) && _(ue);
    });
  }
  q(() => {
    Ka = qe(Zr, 1, "shell", null, Ka, { bare: n(o) === "grid" }), T = qe(w, 1, "status", null, T, {
      beside: n(o) === "triage",
      above: n(o) === "grid" && (n(ce) || n(Be) && !n(ie))
    });
  }), k(t, qt), Mt();
}
Ct(["click"]);
var vb = /* @__PURE__ */ A('<button><img alt="" loading="lazy" draggable="false" class="svelte-1v0n1ex"/></button>'), gb = /* @__PURE__ */ A('<img class="whole svelte-1v0n1ex" alt=""/>'), pb = /* @__PURE__ */ A('<div class="faces svelte-1v0n1ex"></div> <!>', 1);
function Ru(t, e) {
  St(e, !0);
  let r = re(e, "marked", 19, () => /* @__PURE__ */ new Set()), a = re(e, "onpress", 3, () => {
  }), s = re(e, "word", 3, "marked");
  const o = 350;
  let l = /* @__PURE__ */ ne(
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
  Pt(() => () => clearTimeout(i));
  var u = pb();
  At("scroll", Qt, d);
  var h = Xe(u);
  gt(h, 23, () => e.faces, (y) => y.id, (y, m, b) => {
    var S = vb();
    let M;
    var R = f(S);
    q(
      (z, D, N) => {
        de(S, "aria-pressed", z), de(S, "aria-label", `Face ${n(b) + 1}${D ?? ""}`), M = qe(S, 1, "svelte-1v0n1ex", null, M, N), de(R, "src", `/f/${n(m).id ?? ""}`);
      },
      [
        () => r().has(n(m).id),
        () => r().has(n(m).id) ? `, ${s()}` : "",
        () => ({ marked: r().has(n(m).id) })
      ]
    ), $("click", S, () => a()(n(m))), At("pointerenter", S, (z) => c(z, n(m))), At("pointerleave", S, d), k(y, S);
  });
  var v = p(h, 2);
  {
    var g = (y) => {
      var m = gb();
      let b;
      q(
        (S) => {
          de(m, "src", S), b = Dt(m, "", b, {
            left: `${n(l).x ?? ""}px`,
            top: `${n(l).y ?? ""}px`
          });
        },
        [() => Ea(n(l).s)]
      ), k(y, m);
    };
    ee(v, (y) => {
      n(l) && y(g);
    });
  }
  k(t, u), Mt();
}
Ct(["click"]);
const ac = 40;
function mb(t) {
  return {
    likely: t.filter((e) => e.friend && !e.animal),
    pets: t.filter((e) => e.friend && e.animal),
    others: t.filter((e) => !e.friend)
  };
}
const Hr = (t) => t.trim().split(/\s+/).join(" ");
function bb(t, e, r, a) {
  return a.size ? { action: "name", name: Hr(t), faces: r.filter((s) => !a.has(s.id)).map((s) => s.id) } : { action: "name", name: Hr(t), grp: e.grp };
}
const _b = [
  { level: "unsure", title: "Unsure", about: "Looks a little like them. Expect strangers here." },
  { level: "clothes", title: "By clothes and build", about: "Too little of the face shows. They look like this within the hour." },
  { level: "likely", title: "Likely", about: "A good match, now and then somebody who looks like them." },
  { level: "certain", title: "Nearly certain", about: "Rarely wrong." },
  { level: "said", title: "Confirmed", about: "You named these." }
];
function wb(t) {
  return _b.map((e) => ({ ...e, faces: t.filter((r) => r.level === e.level) })).filter((e) => e.faces.length);
}
function Pu(t, e) {
  const r = new Set(t);
  return r.delete(e) || r.add(e), r;
}
var yb = /* @__PURE__ */ A('<img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/>'), xb = /* @__PURE__ */ A('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), kb = /* @__PURE__ */ A('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg" aria-hidden="true"></div> <form class="svelte-1ud09kg"><input list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg"> </button></div> <!></article>');
function sc(t, e) {
  St(e, !0);
  let r = re(e, "busy", 3, !1), a = /* @__PURE__ */ ne(""), s = /* @__PURE__ */ ne(
    null
    // every face of it, once asked for
  ), o = /* @__PURE__ */ ne(Tt(
    /* @__PURE__ */ new Set()
    // the ones that are somebody else
  ));
  async function l() {
    if (n(s)) {
      x(s, null), x(o, /* @__PURE__ */ new Set(), !0);
      return;
    }
    try {
      x(s, (await Bt.faces({ grp: e.group.grp })).faces, !0);
    } catch (N) {
      e.onfail(N);
    }
  }
  function i(N) {
    N.preventDefault(), Hr(n(a)) && n(o).size < (n(s)?.length ?? 1 / 0) && e.onanswer(bb(n(a), e.group, n(s) ?? [], n(o)));
  }
  var c = kb(), d = f(c);
  gt(d, 20, () => e.group.faces.slice(0, 8), (N) => N, (N, Y) => {
    var C = yb();
    q(() => de(C, "src", `/f/${Y ?? ""}`)), k(N, C);
  });
  var u = p(d, 2), h = f(u), v = p(h, 2), g = p(u, 2), y = f(g), m = f(y), b = p(y, 2), S = f(b), M = p(b, 2), R = f(M), z = p(g, 2);
  {
    var D = (N) => {
      var Y = xb(), C = f(Y), L = f(C), E = p(C, 2);
      Ru(E, {
        get faces() {
          return n(s);
        },
        get marked() {
          return n(o);
        },
        word: "left out",
        onpress: (O) => x(o, Pu(n(o), O.id), !0)
      }), q((O) => B(L, O), [
        () => n(o).size ? `${vt(n(o).size)} left out. The rest get the name.` : "Press any that are somebody else, then name the rest."
      ]), k(N, Y);
    };
    ee(z, (N) => {
      n(s) && N(D);
    });
  }
  q(
    (N, Y) => {
      de(h, "placeholder", e.group.animal ? `Which ${e.group.animal} is this?` : "Who is this?"), de(h, "aria-label", `Name of this ${e.group.animal ?? "person" ?? ""}, in ${e.group.photos ?? ""} photos`), v.disabled = N, B(m, `${Y ?? ""} ${e.group.photos === 1 ? "photo" : "photos"}`), de(b, "aria-expanded", n(s) !== null), B(S, n(s) ? "Hide them" : "See them all"), M.disabled = r(), B(R, e.group.animal ? "Not a pet I know" : "Not someone I know");
    },
    [
      () => r() || !Hr(n(a)),
      () => vt(e.group.photos)
    ]
  ), At("submit", u, i), ps(h, () => n(a), (N) => x(a, N)), $("click", b, l), $("click", M, () => e.onanswer({ action: "nobody", grp: e.group.grp })), k(t, c), Mt();
}
Ct(["click"]);
var Sb = /* @__PURE__ */ A('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), Mb = /* @__PURE__ */ A('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), Eb = /* @__PURE__ */ A('<p class="svelte-16n09hc">Loading…</p>'), Tb = /* @__PURE__ */ A('<p class="svelte-16n09hc"> </p>'), Ab = /* @__PURE__ */ A('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), Rb = /* @__PURE__ */ A('<nav aria-label="How sure" class="svelte-16n09hc"></nav> <p class="svelte-16n09hc"> </p>', 1), Pb = /* @__PURE__ */ A("<button> </button>"), zb = /* @__PURE__ */ A('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), Cb = /* @__PURE__ */ A('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), Ob = /* @__PURE__ */ A('<header class="svelte-16n09hc"><!></header> <!> <!> <!>', 1);
function Lb(t, e) {
  St(e, !0);
  let r = re(e, "busy", 3, !1), a = /* @__PURE__ */ ne(null), s = /* @__PURE__ */ ne(Tt(/* @__PURE__ */ new Set())), o = /* @__PURE__ */ ne(""), l = /* @__PURE__ */ ne(""), i = /* @__PURE__ */ ne(!1);
  Pt(() => {
    e.version;
    const E = e.person.id;
    let O = !0;
    return Bt.faces({ person: E }).then(
      (I) => {
        if (!O) return;
        x(a, I.faces);
        const W = new Set(n(a).map((V) => V.id));
        x(s, new Set([...n(s)].filter((V) => W.has(V))), !0);
      },
      (I) => O && e.onfail(I)
    ), () => O = !1;
  });
  const c = /* @__PURE__ */ H(() => wb(n(a) ?? [])), d = (E) => x(s, Pu(n(s), E.id), !0);
  async function u(E) {
    await e.onanswer(E) && (x(s, /* @__PURE__ */ new Set(), !0), x(o, ""));
  }
  async function h(E) {
    E.preventDefault();
    const O = Hr(n(l));
    if (!O || O === e.person.name) return x(i, !1);
    const I = e.people.find((W) => W.id !== e.person.id && W.name.toLowerCase() === O.toLowerCase());
    I && !confirm(`${I.name} is already here. Make ${e.person.name} and ${I.name} one person?`) || await e.onanswer({ action: "rename", person: e.person.id, name: O }) && x(i, !1);
  }
  function v() {
    confirm(`Remove the name ${e.person.name}? Their photos stay. The faces go back to being unnamed.`) && e.onanswer({ action: "forget", person: e.person.id });
  }
  const g = (E) => e.onanswer({ action: "yes", person: e.person.id, faces: E });
  var y = Ob(), m = Xe(y), b = f(m);
  {
    var S = (E) => {
      var O = Sb(), I = f(O);
      xl(I);
      var W = p(I, 2), V = p(W, 2);
      q(() => W.disabled = r()), At("submit", O, h), ps(I, () => n(l), (xe) => x(l, xe)), $("click", V, () => x(i, !1)), k(E, O);
    }, M = (E) => {
      var O = Mb(), I = Xe(O), W = f(I), V = p(I, 2), xe = f(V), G = p(V, 2), X = p(G, 2);
      q(
        (K) => {
          B(W, e.person.name), B(xe, `See ${K ?? ""} ${e.person.photos === 1 ? "photo" : "photos"}`), X.disabled = r();
        },
        [() => vt(e.person.photos)]
      ), $("click", V, () => location.assign(`/?person=${e.person.id}`)), $("click", G, () => (x(l, e.person.name, !0), x(i, !0))), $("click", X, v), k(E, O);
    };
    ee(b, (E) => {
      n(i) ? E(S) : E(M, -1);
    });
  }
  var R = p(m, 2);
  {
    var z = (E) => {
      var O = Eb();
      k(E, O);
    }, D = (E) => {
      var O = Tb(), I = f(O);
      q(() => B(I, `No faces are ${e.person.name ?? ""}’s any more.`)), k(E, O);
    }, N = (E) => {
      var O = Rb(), I = Xe(O);
      gt(I, 21, () => n(c), (xe) => xe.level, (xe, G) => {
        var X = Ab(), K = f(X), _e = p(K), ce = f(_e);
        q(
          (he) => {
            B(K, `${n(G).title ?? ""} `), B(ce, he);
          },
          [() => vt(n(G).faces.length)]
        ), $("click", X, () => document.getElementById(n(G).level)?.scrollIntoView({ behavior: "smooth" })), k(xe, X);
      });
      var W = p(I, 2), V = f(W);
      q(() => B(V, `Press the ones that are not ${e.person.name ?? ""}.`)), k(E, O);
    };
    ee(R, (E) => {
      n(a) === null ? E(z) : n(c).length ? E(N, -1) : E(D, 1);
    });
  }
  var Y = p(R, 2);
  gt(Y, 17, () => n(c), (E) => E.level, (E, O) => {
    const I = /* @__PURE__ */ H(() => n(O).faces.filter((ie) => !n(s).has(ie.id)).map((ie) => ie.id));
    var W = zb(), V = f(W), xe = f(V), G = f(xe), X = p(xe, 2);
    {
      var K = (ie) => {
        var te = Pb(), Se = f(te);
        q(() => {
          te.disabled = r() || !n(I).length, B(Se, n(I).length < n(O).faces.length ? "The unmarked ones are right" : "These are all right");
        }), $("click", te, () => g(n(I))), k(ie, te);
      };
      ee(X, (ie) => {
        n(O).level !== "said" && ie(K);
      });
    }
    var _e = p(V, 2), ce = f(_e), he = p(_e, 2);
    Ru(he, {
      get faces() {
        return n(O).faces;
      },
      get marked() {
        return n(s);
      },
      word: "not them",
      onpress: d
    }), q(() => {
      de(W, "id", n(O).level), B(G, n(O).title), B(ce, n(O).about);
    }), k(E, W);
  });
  var C = p(Y, 2);
  {
    var L = (E) => {
      var O = Cb(), I = f(O), W = f(I), V = p(I, 2), xe = f(V), G = p(V, 2), X = p(G, 2), K = p(X, 2);
      q(
        (_e, ce) => {
          B(W, _e), V.disabled = r(), B(xe, `Not ${e.person.name ?? ""}`), X.disabled = ce;
        },
        [
          () => vt(n(s).size),
          () => r() || !Hr(n(o))
        ]
      ), At("submit", O, (_e) => {
        _e.preventDefault(), Hr(n(o)) && u({
          action: "name",
          name: Hr(n(o)),
          faces: [...n(s)]
        });
      }), $("click", V, () => u({
        action: "not",
        person: e.person.id,
        faces: [...n(s)]
      })), ps(G, () => n(o), (_e) => x(o, _e)), $("click", K, () => x(s, /* @__PURE__ */ new Set(), !0)), k(E, O);
    };
    ee(C, (E) => {
      n(s).size && E(L);
    });
  }
  k(t, y), Mt();
}
Ct(["click"]);
var Nb = /* @__PURE__ */ A("<option></option>"), Ib = /* @__PURE__ */ A('<p class="failed svelte-1rro77u" role="alert"> </p>'), Db = /* @__PURE__ */ A('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), Fb = /* @__PURE__ */ A('<p class="svelte-1rro77u">Loading…</p>'), jb = /* @__PURE__ */ A('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), Bb = /* @__PURE__ */ A('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), qb = /* @__PURE__ */ A('<img alt="" draggable="false" class="svelte-1rro77u"/>'), Hb = /* @__PURE__ */ A('<span class="blank svelte-1rro77u"></span>'), Yb = /* @__PURE__ */ A('<span class="unsure svelte-1rro77u"> </span>'), Ub = /* @__PURE__ */ A('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), Wb = /* @__PURE__ */ A('<section class="named svelte-1rro77u" aria-label="Named"></section>'), Kb = /* @__PURE__ */ A('<div class="end svelte-1rro77u"><button> </button></div>'), Gb = /* @__PURE__ */ A('<section class="pets svelte-1rro77u"><h1 class="svelte-1rro77u">Pets</h1> <p class="svelte-1rro77u">Animals are harder to tell apart than people, so look these over before naming one.</p> <!> <!></section>'), Vb = /* @__PURE__ */ A("<button>Show more</button>"), Xb = /* @__PURE__ */ A("<button> </button>"), Zb = /* @__PURE__ */ A('<!> <!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), Jb = /* @__PURE__ */ A('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function Qb(t, e) {
  St(e, !0);
  const r = 4;
  let a = /* @__PURE__ */ ne(null), s = /* @__PURE__ */ ne(""), o = /* @__PURE__ */ ne(!1), l = /* @__PURE__ */ ne(0), i = /* @__PURE__ */ ne(Tt(Number(new URLSearchParams(location.search).get("who")) || null)), c = /* @__PURE__ */ ne(Tt(ac)), d = /* @__PURE__ */ ne(!1), u = /* @__PURE__ */ ne(!1);
  const h = /* @__PURE__ */ H(() => n(a)?.people.find((G) => G.id === n(i)) ?? null), v = /* @__PURE__ */ H(() => mb(n(a)?.groups ?? [])), g = /* @__PURE__ */ H(() => n(d) ? [...n(v).likely, ...n(v).others] : n(v).likely), y = (G) => x(s, G.message, !0);
  let m = 0;
  async function b() {
    clearTimeout(m);
    try {
      x(a, await Bt.people()), Ac(l);
    } catch (G) {
      y(G);
    }
    n(a)?.matching && (m = setTimeout(b, 1200));
  }
  async function S(G) {
    if (n(o)) return !1;
    x(o, !0), x(s, "");
    try {
      const { person: X } = await Bt.name(G);
      return await b(), G.action === "rename" && M(X, !0), !0;
    } catch (X) {
      return y(X), !1;
    } finally {
      x(o, !1);
    }
  }
  function M(G, X = !1) {
    const K = G ? `/people?who=${G}` : "/people";
    X ? history.replaceState(null, "", K) : history.pushState(null, "", K), x(i, G, !0), scrollTo(0, 0);
  }
  gn(() => (b(), () => clearTimeout(m))), Pt(() => {
    document.title = n(h) ? `${n(h).name} · People` : "People";
  });
  var R = Jb();
  At("popstate", Qt, () => x(i, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var z = Xe(R);
  Fl(z, { title: "People" });
  var D = p(z, 2);
  gt(D, 21, () => n(a)?.people ?? [], (G) => G.id, (G, X) => {
    var K = Nb(), _e = {};
    q(() => {
      _e !== (_e = n(X).name) && (K.value = (K.__value = n(X).name) ?? "");
    }), k(G, K);
  });
  var N = p(D, 2), Y = f(N);
  {
    var C = (G) => {
      var X = Ib(), K = f(X);
      q(() => B(K, `That did not work: ${n(s) ?? ""}`)), k(G, X);
    };
    ee(Y, (G) => {
      n(s) && G(C);
    });
  }
  var L = p(Y, 2);
  {
    var E = (G) => {
      var X = Db();
      k(G, X);
    };
    ee(L, (G) => {
      n(a)?.failed && G(E);
    });
  }
  var O = p(L, 2);
  {
    var I = (G) => {
      var X = Ln(), K = Xe(X);
      {
        var _e = (ce) => {
          var he = Fb();
          k(ce, he);
        };
        ee(K, (ce) => {
          n(s) || ce(_e);
        });
      }
      k(G, X);
    }, W = (G) => {
      var X = jb();
      k(G, X);
    }, V = (G) => {
      var X = Bb(), K = Xe(X), _e = p(K, 2);
      ro(_e, () => n(h).id, (ce) => {
        Lb(ce, {
          get person() {
            return n(h);
          },
          get people() {
            return n(a).people;
          },
          get version() {
            return n(l);
          },
          get busy() {
            return n(o);
          },
          onanswer: S,
          onfail: y
        });
      }), $("click", K, () => M(null)), k(G, X);
    }, xe = (G) => {
      var X = Zb(), K = Xe(X);
      {
        var _e = (ze) => {
          var Re = Wb();
          gt(Re, 21, () => n(a).people, (Ze) => Ze.id, (Ze, $e) => {
            var rt = Ub(), ot = f(rt);
            {
              var _t = (pt) => {
                var Ot = qb();
                q(() => de(Ot, "src", `/f/${n($e).face ?? ""}`)), k(pt, Ot);
              }, Le = (pt) => {
                var Ot = Hb();
                k(pt, Ot);
              };
              ee(ot, (pt) => {
                n($e).face ? pt(_t) : pt(Le, -1);
              });
            }
            var Ge = p(ot, 2), tt = f(Ge), ut = p(Ge, 2), at = f(ut), De = p(ut, 2);
            {
              var ht = (pt) => {
                var Ot = Yb(), Q = f(Ot);
                q((se) => B(Q, `${se ?? ""} to check`), [() => vt(n($e).unsure)]), k(pt, Ot);
              };
              ee(De, (pt) => {
                n($e).unsure && pt(ht);
              });
            }
            q(
              (pt) => {
                B(tt, n($e).name), B(at, `${pt ?? ""} ${n($e).photos === 1 ? "photo" : "photos"}`);
              },
              [() => vt(n($e).photos)]
            ), $("click", rt, () => M(n($e).id)), k(Ze, rt);
          }), k(ze, Re);
        };
        ee(K, (ze) => {
          n(a).people.length && ze(_e);
        });
      }
      var ce = p(K, 2);
      {
        var he = (ze) => {
          var Re = Gb(), Ze = p(f(Re), 4);
          gt(Ze, 17, () => n(v).pets.slice(0, n(u) ? void 0 : r), (ot) => ot.grp, (ot, _t) => {
            sc(ot, {
              get group() {
                return n(_t);
              },
              get busy() {
                return n(o);
              },
              onanswer: S,
              onfail: y
            });
          });
          var $e = p(Ze, 2);
          {
            var rt = (ot) => {
              var _t = Kb(), Le = f(_t), Ge = f(Le);
              q((tt) => B(Ge, `Show all ${tt ?? ""}`), [() => vt(n(v).pets.length)]), $("click", Le, () => x(u, !0)), k(ot, _t);
            };
            ee($e, (ot) => {
              n(v).pets.length > r && !n(u) && ot(rt);
            });
          }
          k(ze, Re);
        };
        ee(ce, (ze) => {
          n(v).pets.length && ze(he);
        });
      }
      var ie = p(ce, 2), te = f(ie), Se = f(te), Ee = p(te, 2), ye = f(Ee);
      {
        var ke = (ze) => {
          var Re = Jt("Finding more photos of the people you named…");
          k(ze, Re);
        }, Ie = (ze) => {
          var Re = Jt();
          q((Ze) => B(Re, `${Ze ?? ""} ${n(v).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => vt(n(v).likely.length)]), k(ze, Re);
        }, Be = (ze) => {
          var Re = Jt("Everybody you seem to know has a name.");
          k(ze, Re);
        };
        ee(ye, (ze) => {
          n(a).matching ? ze(ke) : n(v).likely.length ? ze(Ie, 1) : ze(Be, -1);
        });
      }
      var fe = p(Ee, 2);
      gt(fe, 17, () => n(g).slice(0, n(c)), (ze) => ze.grp, (ze, Re) => {
        sc(ze, {
          get group() {
            return n(Re);
          },
          get busy() {
            return n(o);
          },
          onanswer: S,
          onfail: y
        });
      });
      var Te = p(fe, 2), le = f(Te);
      {
        var pe = (ze) => {
          var Re = Vb();
          $("click", Re, () => x(c, n(c) + ac)), k(ze, Re);
        };
        ee(le, (ze) => {
          n(g).length > n(c) && ze(pe);
        });
      }
      var Qe = p(le, 2);
      {
        var ft = (ze) => {
          var Re = Xb(), Ze = f(Re);
          q(($e) => B(Ze, `Include ${$e ?? ""} who look like strangers`), [() => vt(n(v).others.length)]), $("click", Re, () => x(d, !0)), k(ze, Re);
        };
        ee(Qe, (ze) => {
          n(v).others.length && !n(d) && ze(ft);
        });
      }
      q(() => B(Se, n(a).people.length ? "Who else is here" : "Who is here")), k(G, X);
    };
    ee(O, (G) => {
      n(a) === null ? G(I) : n(a).ready ? n(h) ? G(V, 2) : G(xe, -1) : G(W, 1);
    });
  }
  k(t, R), Mt();
}
Ct(["click"]);
Ph();
Ol();
const $b = { "/add": Av, "/people": Qb };
tf($b[location.pathname] ?? hb, { target: document.getElementById("app") });
