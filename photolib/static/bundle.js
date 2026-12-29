var wo = Array.isArray, Fu = Array.prototype.indexOf, no = Array.prototype.includes, yo = Array.from, ju = Object.defineProperty, Er = Object.getOwnPropertyDescriptor, Bu = Object.getOwnPropertyDescriptors, fc = Object.prototype, Hu = Array.prototype, yl = Object.getPrototypeOf, Zl = Object.isExtensible;
function qu(t) {
  return typeof t == "function";
}
const Lt = () => {
};
function Yu(t) {
  for (var n = 0; n < t.length; n++)
    t[n]();
}
function vc() {
  var t, n, a = new Promise((r, s) => {
    t = r, n = s;
  });
  return { promise: a, resolve: t, reject: n };
}
function xl(t, n, a = !1) {
  return t === void 0 ? a ? (
    /** @type {() => V} */
    n()
  ) : (
    /** @type {V} */
    n
  ) : t;
}
function ar(t, n) {
  if (Array.isArray(t))
    return t;
  if (n === void 0 || !(Symbol.iterator in t))
    return Array.from(t);
  const a = [];
  for (const r of t)
    if (a.push(r), a.length === n) break;
  return a;
}
const hn = 2, zr = 4, xo = 8, hc = 1 << 24, qn = 16, Un = 32, Ta = 64, $o = 128, Yn = 512, on = 1024, ln = 2048, ea = 4096, En = 8192, Nn = 16384, ur = 32768, el = 1 << 25, Aa = 65536, ao = 1 << 17, Uu = 1 << 18, Fr = 1 << 19, Wu = 1 << 20, ia = 1 << 25, ir = 65536, ro = 1 << 21, Tr = 1 << 22, Ba = 1 << 23, rr = Symbol("$state"), Ku = Symbol("legacy props"), Gu = Symbol(""), gc = Symbol("attributes"), tl = Symbol("class"), nl = Symbol("style"), al = Symbol("text"), Vs = Symbol("form reset"), Ss = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Vu = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function pc(t) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Xu() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Zu(t, n, a) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Ju(t) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Qu() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function $u(t) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function ed() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function td(t) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function nd() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function ad() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function rd() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function sd() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const od = 1, ld = 2, mc = 4, id = 8, cd = 16, ud = 1, dd = 4, fd = 8, vd = 16, hd = 1, gd = 2, pd = 4, bc = 1, md = 2, sn = Symbol("uninitialized"), bd = "http://www.w3.org/1999/xhtml";
function _d() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function wd() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function yd() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function _c(t) {
  return t === this.v;
}
function xd(t, n) {
  return t != t ? n == n : t !== n || t !== null && typeof t == "object" || typeof t == "function";
}
function wc(t) {
  return !xd(t, this.v);
}
const kd = [];
function Jl(t, n = !1, a = !1) {
  return Xs(t, /* @__PURE__ */ new Map(), "", kd, null, a);
}
function Xs(t, n, a, r, s = null, o = !1) {
  if (typeof t == "object" && t !== null) {
    var l = n.get(t);
    if (l !== void 0) return l;
    if (t instanceof Map) return (
      /** @type {Snapshot<T>} */
      new Map(t)
    );
    if (t instanceof Set) return (
      /** @type {Snapshot<T>} */
      new Set(t)
    );
    if (wo(t)) {
      var i = (
        /** @type {Snapshot<any>} */
        Array(t.length)
      );
      n.set(t, i), s !== null && n.set(s, i);
      for (var c = 0; c < t.length; c += 1) {
        var u = t[c];
        c in t && (i[c] = Xs(u, n, a, r, null, o));
      }
      return i;
    }
    if (yl(t) === fc) {
      i = {}, n.set(t, i), s !== null && n.set(s, i);
      for (var d of Object.keys(t))
        i[d] = Xs(
          // @ts-expect-error
          t[d],
          n,
          a,
          r,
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
      return Xs(
        /** @type {T & { toJSON(): any } } */
        t.toJSON(),
        n,
        a,
        r,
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
let pn = null;
function Cr(t) {
  pn = t;
}
function Mt(t, n = !1, a) {
  pn = {
    p: pn,
    i: !1,
    c: null,
    e: null,
    s: t,
    x: null,
    r: (
      /** @type {Effect} */
      Rt
    ),
    l: null
  };
}
function Et(t) {
  var n = (
    /** @type {ComponentContext} */
    pn
  ), a = n.e;
  if (a !== null) {
    n.e = null;
    for (var r of a)
      Hc(r);
  }
  return t !== void 0 && (n.x = t), n.i = !0, pn = n.p, t ?? /** @type {T} */
  {};
}
function yc() {
  return !0;
}
let tr = [];
function xc() {
  var t = tr;
  tr = [], Yu(t);
}
function Jn(t) {
  if (tr.length === 0 && !gs) {
    var n = tr;
    queueMicrotask(() => {
      n === tr && xc();
    });
  }
  tr.push(t);
}
function Sd() {
  for (; tr.length > 0; )
    xc();
}
function kc(t) {
  var n = Rt;
  if (n === null)
    return Ot.f |= Ba, t;
  if ((n.f & ur) === 0 && (n.f & zr) === 0)
    throw t;
  Fa(t, n);
}
function Fa(t, n) {
  if (!(n !== null && (n.f & Nn) !== 0)) {
    for (; n !== null; ) {
      if ((n.f & $o) !== 0) {
        if ((n.f & ur) === 0)
          throw t;
        try {
          n.b.error(t);
          return;
        } catch (a) {
          t = a;
        }
      }
      n = n.parent;
    }
    throw t;
  }
}
const Md = -7169;
function Qt(t, n) {
  t.f = t.f & Md | n;
}
function kl(t) {
  (t.f & Yn) !== 0 || t.deps === null ? Qt(t, on) : Qt(t, ea);
}
function Sc(t) {
  if (t !== null)
    for (const n of t)
      (n.f & hn) === 0 || (n.f & ir) === 0 || (n.f ^= ir, Sc(
        /** @type {Derived} */
        n.deps
      ));
}
function Mc(t, n, a) {
  (t.f & ln) !== 0 ? n.add(t) : (t.f & ea) !== 0 && a.add(t), Sc(t.deps), Qt(t, on);
}
let Bs = !1;
function Ed(t) {
  var n = Bs;
  try {
    return Bs = !1, [t(), Bs];
  } finally {
    Bs = n;
  }
}
function Sl(t, n) {
  {
    const a = document.body;
    t.autofocus = !0, Jn(() => {
      document.activeElement === a && t.focus();
    });
  }
}
let Ql = !1;
function Td() {
  Ql || (Ql = !0, document.addEventListener(
    "reset",
    (t) => {
      Promise.resolve().then(() => {
        if (!t.defaultPrevented)
          for (
            const n of
            /**@type {HTMLFormElement} */
            t.target.elements
          )
            n[Vs]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function Ad(t, n, a, r = !0) {
  r && a();
  for (var s of n)
    t.addEventListener(s, a);
  Ts(() => {
    for (var o of n)
      t.removeEventListener(o, a);
  });
}
function da(t) {
  var n = Ot, a = Rt;
  Wn(null), ua(null);
  try {
    return t();
  } finally {
    Wn(n), ua(a);
  }
}
function Rd(t, n, a, r = a) {
  t.addEventListener(n, () => da(a));
  const s = (
    /** @type {any} */
    t[Vs]
  );
  s ? t[Vs] = () => {
    s(), r(!0);
  } : t[Vs] = () => r(!0), Td();
}
function Ec(t) {
  let n = 0, a = cr(0), r;
  return () => {
    Al() && (e(a), ko(() => (n === 0 && (r = en(() => t(() => ps(a)))), n += 1, () => {
      Jn(() => {
        n -= 1, n === 0 && (r?.(), r = void 0, ps(a));
      });
    })));
  };
}
var Pd = Aa | Fr;
function zd(t, n, a, r) {
  new Cd(t, n, a, r);
}
class Cd {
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
  #r;
  /** @type {Effect | null} */
  #o = null;
  /** @type {Effect | null} */
  #a = null;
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
  #b = Ec(() => (this.#d = cr(this.#g), () => {
    this.#d = null;
  }));
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   * @param {((error: unknown) => unknown) | undefined} [transform_error]
   */
  constructor(n, a, r, s) {
    this.#e = n, this.#t = a, this.#l = (o) => {
      var l = (
        /** @type {Effect} */
        Rt
      );
      l.b = this, l.f |= $o, r(o);
    }, this.parent = /** @type {Effect} */
    Rt.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#r = Br(() => {
      this.#v();
    }, Pd);
  }
  #m() {
    try {
      this.#o = Bn(() => this.#l(this.#e));
    } catch (n) {
      this.error(n);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(n) {
    const a = this.#t.failed, { reset: r, invoke_onerror: s } = this.#_(n);
    Jn(s), a && (this.#i = Bn(() => {
      a(
        this.#e,
        () => n,
        () => r
      );
    }));
  }
  /**
   * Creates the `reset` function for a failed boundary, along with a function
   * that invokes `onerror` with it (if provided)
   * @param {unknown} error
   * @returns {{ reset: () => void, invoke_onerror: () => void }}
   */
  #_(n) {
    var a = !1, r = !1;
    const s = () => {
      if (a) {
        yd();
        return;
      }
      a = !0, r && sd(), this.#i !== null && or(this.#i, () => {
        this.#i = null;
      }), this.#h(() => {
        this.#v();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        r = !0, this.#t.onerror?.(n, s), r = !1;
      } catch (l) {
        Fa(l, this.#r && this.#r.parent);
      }
    } };
  }
  #x() {
    const n = this.#t.pending;
    n && (this.is_pending = !0, this.#a = Bn(() => n(this.#e)), Jn(() => {
      var a = this.#s = document.createDocumentFragment(), r = Sa();
      a.append(r), this.#o = this.#h(() => Bn(() => this.#l(r))), this.#c === 0 && (this.#e.before(a), this.#s = null, or(
        /** @type {Effect} */
        this.#a,
        () => {
          this.#a = null;
        }
      ), this.#w(
        /** @type {Batch} */
        At
      ));
    }));
  }
  #v() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#g = 0, this.#o = Bn(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var n = this.#s = document.createDocumentFragment();
        Pl(this.#o, n);
        const a = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#a = Bn(() => a(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          At
        );
    } catch (a) {
      this.error(a);
    }
  }
  /**
   * @param {Batch} batch
   */
  #w(n) {
    this.is_pending = !1, n.transfer_effects(this.#f, this.#p);
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(n) {
    Mc(n, this.#f, this.#p);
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
  #h(n) {
    var a = Rt, r = Ot, s = pn;
    ua(this.#r), Wn(this.#r), Cr(this.#r.ctx);
    try {
      return Ha.ensure(), n();
    } catch (o) {
      return kc(o), null;
    } finally {
      ua(a), Wn(r), Cr(s);
    }
  }
  /**
   * Updates the pending count associated with the currently visible pending snippet,
   * if any, such that we can replace the snippet with content once work is done
   * @param {1 | -1} d
   * @param {Batch} batch
   */
  #k(n, a) {
    if (!this.has_pending_snippet()) {
      this.parent && this.parent.#k(n, a);
      return;
    }
    this.#c += n, this.#c === 0 && (this.#w(a), this.#a && or(this.#a, () => {
      this.#a = null;
    }), this.#s && (this.#e.before(this.#s), this.#s = null));
  }
  /**
   * Update the source that powers `$effect.pending()` inside this boundary,
   * and controls when the current `pending` snippet (if any) is removed.
   * Do not call from inside the class
   * @param {1 | -1} d
   * @param {Batch} batch
   */
  update_pending_count(n, a) {
    this.#k(n, a), this.#g += n, !(!this.#d || this.#u) && (this.#u = !0, Jn(() => {
      this.#u = !1, this.#d && Or(this.#d, this.#g);
    }));
  }
  get_effect_pending() {
    return this.#b(), e(
      /** @type {Source<number>} */
      this.#d
    );
  }
  /** @param {unknown} error */
  error(n) {
    if (!this.#t.onerror && !this.#t.failed)
      throw n;
    At?.is_fork ? (this.#o && At.skip_effect(this.#o), this.#a && At.skip_effect(this.#a), this.#i && At.skip_effect(this.#i), At.oncommit(() => {
      this.#S(n);
    })) : this.#S(n);
  }
  /**
   * @param {unknown} error
   */
  #S(n) {
    this.#o && (Pn(this.#o), this.#o = null), this.#a && (Pn(this.#a), this.#a = null), this.#i && (Pn(this.#i), this.#i = null);
    let a = this.#t.failed;
    const r = (s) => {
      const { reset: o, invoke_onerror: l } = this.#_(s);
      l(), a && (this.#i = this.#h(() => {
        try {
          return Bn(() => {
            var i = (
              /** @type {Effect} */
              Rt
            );
            i.b = this, i.f |= $o, a(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (i) {
          return Fa(
            i,
            /** @type {Effect} */
            this.#r.parent
          ), null;
        }
      }));
    };
    Jn(() => {
      var s;
      try {
        s = this.transform_error(n);
      } catch (o) {
        Fa(o, this.#r && this.#r.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        r,
        /** @param {unknown} e */
        (o) => Fa(o, this.#r && this.#r.parent)
      ) : r(s);
    });
  }
}
function Od(t, n, a, r) {
  const s = bs;
  var o = t.filter((p) => !p.settled), l = n.map(s);
  if (a.length === 0 && o.length === 0) {
    r(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    Rt
  ), c = Ld(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((p) => p.promise)) : null;
  function d(p) {
    if ((i.f & Nn) === 0) {
      c();
      try {
        r([...l, ...p]);
      } catch (S) {
        Fa(S, i);
      }
      so();
    }
  }
  var h = Tc();
  if (a.length === 0) {
    u.then(() => d([])).finally(h);
    return;
  }
  function v() {
    Promise.all(a.map((p) => /* @__PURE__ */ Nd(p))).then(d).catch((p) => Fa(p, i)).finally(h);
  }
  u ? u.then(() => {
    c(), v(), so();
  }) : v();
}
function Ld() {
  var t = (
    /** @type {Effect} */
    Rt
  ), n = Ot, a = pn, r = (
    /** @type {Batch} */
    At
  );
  return function(o = !0) {
    ua(t), Wn(n), Cr(a), o && (t.f & Nn) === 0 && (r?.activate(), r?.apply());
  };
}
function so(t = !0) {
  ua(null), Wn(null), Cr(null), t && At?.deactivate();
}
function Tc() {
  var t = (
    /** @type {Effect} */
    Rt
  ), n = t.b, a = (
    /** @type {Batch} */
    At
  ), r = !!n?.is_rendered();
  return n?.update_pending_count(1, a), a.increment(r, t), () => {
    n?.update_pending_count(-1, a), a.decrement(r, t);
  };
}
// @__NO_SIDE_EFFECTS__
function bs(t) {
  var n = hn | ln;
  return Rt !== null && (Rt.f |= Fr), {
    ctx: pn,
    deps: null,
    effects: null,
    equals: _c,
    f: n,
    fn: t,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      sn
    ),
    wv: 0,
    parent: Rt,
    ac: null
  };
}
const cs = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Nd(t, n, a) {
  let r = (
    /** @type {Effect | null} */
    Rt
  );
  r === null && Xu();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = cr(
    /** @type {V} */
    sn
  ), l = !Ot, i = /* @__PURE__ */ new Set();
  return Zd(() => {
    var c = (
      /** @type {Effect} */
      Rt
    ), u = vc();
    s = u.promise;
    try {
      Promise.resolve(t()).then(u.resolve, (p) => {
        p !== Ss && u.reject(p);
      }).finally(so);
    } catch (p) {
      u.reject(p), so();
    }
    var d = (
      /** @type {Batch} */
      At
    );
    if (l) {
      if ((c.f & ur) !== 0)
        var h = Tc();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        r.b?.is_rendered()
      )
        d.async_deriveds.get(c)?.reject(cs);
      else
        for (const p of i.values())
          p.reject(cs);
      i.add(u), d.async_deriveds.set(c, u);
    }
    const v = (p, S = void 0) => {
      h?.(), i.delete(u), S !== cs && (d.activate(), S ? (o.f |= Ba, Or(o, S)) : ((o.f & Ba) !== 0 && (o.f ^= Ba), Or(o, p)), d.deactivate());
    };
    u.promise.then(v, (p) => v(null, p || "unknown"));
  }), Ts(() => {
    for (const c of i)
      c.reject(cs);
  }), new Promise((c) => {
    function u(d) {
      function h() {
        d === s ? c(o) : u(s);
      }
      d.then(h, h);
    }
    u(s);
  });
}
// @__NO_SIDE_EFFECTS__
function W(t) {
  const n = /* @__PURE__ */ bs(t);
  return Kc(n), n;
}
// @__NO_SIDE_EFFECTS__
function Ms(t) {
  const n = /* @__PURE__ */ bs(t);
  return n.equals = wc, n;
}
function Id(t) {
  var n = t.effects;
  if (n !== null) {
    t.effects = null;
    for (var a = 0; a < n.length; a += 1)
      Pn(
        /** @type {Effect} */
        n[a]
      );
  }
}
function Ml(t) {
  var n, a = Rt, r = t.parent;
  if (!Ra && r !== null && t.v !== sn && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (Nn | En)) !== 0)
    return _d(), t.v;
  ua(r);
  try {
    t.f &= ~ir, Id(t), n = Zc(t);
  } finally {
    ua(a);
  }
  return n;
}
function Ac(t) {
  var n = Ml(t);
  if (!t.equals(n) && (t.wv = Vc(), (!At?.is_fork || t.deps === null) && (At !== null ? (At.capture(t, n, !0), rl?.capture(t, n, !0)) : t.v = n, t.deps === null))) {
    Qt(t, on);
    return;
  }
  Ra || (Qn !== null ? (Al() || At?.is_fork) && Qn.set(t, n) : kl(t));
}
function Dd(t) {
  if (t.effects !== null)
    for (const n of t.effects)
      (n.teardown || n.ac) && (n.teardown?.(), n.ac !== null && da(() => {
        n.ac.abort(Ss), n.ac = null;
      }), n.fn !== null && (n.teardown = Lt), _s(n, 0), Rl(n));
}
function Rc(t) {
  if (t.effects !== null)
    for (const n of t.effects)
      n.teardown && n.fn !== null && Lr(n);
}
let Oo = null, br = null, At = null, rl = null, Qn = null, sl = null, gs = !1, Lo = !1, kr = null, Zs = null;
var $l = 0;
let Fd = 1;
class Ha {
  id = Fd++;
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
  #r = /* @__PURE__ */ new Set();
  /**
   * The number of async effects that are currently in flight
   */
  #o = 0;
  /**
   * Async effects that are currently in flight, _not_ inside a pending boundary
   * @type {Map<Effect, number>}
   */
  #a = /* @__PURE__ */ new Map();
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
    br === null ? Oo = br = this : (br.#t = this, this.#n = br), br = this;
  }
  #b() {
    if (this.is_fork) return !0;
    for (const r of this.#a.keys()) {
      for (var n = r, a = !1; n.parent !== null; ) {
        if (this.#f.has(n)) {
          a = !0;
          break;
        }
        n = n.parent;
      }
      if (!a)
        return !0;
    }
    return !1;
  }
  /**
   * Add an effect to the #skipped_branches map and reset its children
   * @param {Effect} effect
   */
  skip_effect(n) {
    this.#f.has(n) || this.#f.set(n, { d: [], m: [] }), this.#p.delete(n);
  }
  /**
   * Remove an effect from the #skipped_branches map and reschedule
   * any tracked dirty/maybe_dirty child effects
   * @param {Effect} effect
   * @param {(e: Effect) => void} callback
   */
  unskip_effect(n, a = (r) => this.schedule(r)) {
    var r = this.#f.get(n);
    if (r) {
      this.#f.delete(n);
      for (var s of r.d)
        Qt(s, ln), a(s);
      for (s of r.m)
        Qt(s, ea), a(s);
    }
    this.#p.add(n);
  }
  #m() {
    this.#e = !0, $l++ > 1e3 && (this.#h(), Bd());
    for (const c of this.#c)
      this.#u.delete(c), Qt(c, ln), this.schedule(c);
    for (const c of this.#u)
      Qt(c, ea), this.schedule(c);
    const n = this.#s;
    this.#s = [], this.apply();
    var a = kr = [], r = [], s = Zs = [];
    for (const c of n)
      try {
        this.#y(c, a, r);
      } catch (u) {
        throw Cc(c), this.#b() || this.discard(), u;
      }
    if (At = null, s.length > 0) {
      var o = Ha.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (kr = null, Zs = null, this.#b()) {
      this.#v(r), this.#v(a);
      for (const [c, u] of this.#f)
        zc(c, u);
      s.length > 0 && /** @type {unknown} */
      At.#m();
      return;
    }
    const l = this.#_();
    if (l) {
      this.#v(r), this.#v(a), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const c of this.#l) c(this);
    this.#l.clear(), rl = this, ei(r), ei(a), rl = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      At
    );
    if (this.#o === 0 && (this.#s.length === 0 || i !== null) && this.#h(), this.#s.length > 0)
      if (i !== null) {
        const c = i;
        c.#s.push(...this.#s.filter((u) => !c.#s.includes(u)));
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
  #y(n, a, r) {
    n.f ^= on;
    for (var s = n.first; s !== null; ) {
      var o = s.f, l = (o & (Un | Ta)) !== 0, i = l && (o & on) !== 0, c = i || (o & En) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= on : (o & zr) !== 0 ? a.push(s) : As(s) && ((o & qn) !== 0 && this.#u.add(s), Lr(s));
        var u = s.first;
        if (u !== null) {
          s = u;
          continue;
        }
      }
      for (; s !== null; ) {
        var d = s.next;
        if (d !== null) {
          s = d;
          break;
        }
        s = s.parent;
      }
    }
  }
  #_() {
    for (var n = this.#n; n !== null; ) {
      if (!n.is_fork) {
        for (const [a, [, r]] of this.current)
          if (n.current.has(a) && !r)
            return n;
      }
      n = n.#n;
    }
    return null;
  }
  /**
   * @param {Batch} batch
   */
  #x(n) {
    for (const [r, s] of n.current)
      !this.previous.has(r) && n.previous.has(r) && this.previous.set(r, n.previous.get(r)), this.current.set(r, s);
    for (const [r, s] of n.async_deriveds) {
      const o = this.async_deriveds.get(r);
      o && s.promise.then(o.resolve).catch(o.reject);
    }
    n.async_deriveds.clear(), this.transfer_effects(n.#c, n.#u);
    const a = (r) => {
      var s = r.reactions;
      if (s !== null && !((r.f & hn) !== 0 && (r.f & (ln | ea)) === 0))
        for (const i of s) {
          var o = i.f;
          if ((o & hn) !== 0)
            a(
              /** @type {Derived} */
              i
            );
          else {
            var l = (
              /** @type {Effect} */
              i
            );
            o & (Tr | qn) && !this.async_deriveds.has(l) && (this.#u.delete(l), Qt(l, ln), this.schedule(l));
          }
        }
    };
    for (const r of this.current.keys())
      a(r);
    this.oncommit(() => n.discard()), n.#h(), At = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #v(n) {
    for (var a = 0; a < n.length; a += 1)
      Mc(n[a], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(n, a, r = !1) {
    n.v !== sn && !this.previous.has(n) && this.previous.set(n, n.v), (n.f & Ba) === 0 && (this.current.set(n, [a, r]), Qn?.set(n, a)), this.is_fork || (n.v = a);
  }
  activate() {
    At = this;
  }
  deactivate() {
    At = null, Qn = null;
  }
  flush() {
    try {
      Lo = !0, At = this, this.#m();
    } finally {
      $l = 0, sl = null, kr = null, Zs = null, Lo = !1, At = null, Qn = null, sr.clear();
    }
  }
  discard() {
    for (const n of this.#r) n(this);
    this.#r.clear();
    for (const n of this.async_deriveds.values())
      n.reject(cs);
    this.#h(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(n) {
    this.#g.push(n);
  }
  #w() {
    for (let h = Oo; h !== null; h = h.#t) {
      var n = h.id < this.id, a = [];
      for (const [v, [p, S]] of this.current) {
        if (h.current.has(v)) {
          var r = (
            /** @type {[any, boolean]} */
            h.current.get(v)[0]
          );
          if (n && p !== r)
            h.current.set(v, [p, S]);
          else
            continue;
        }
        a.push(v);
      }
      if (n)
        for (const [v, p] of this.async_deriveds) {
          const S = h.async_deriveds.get(v);
          S && p.promise.then(S.resolve).catch(S.reject);
        }
      var s = [...h.current.keys()].filter(
        (v) => !/** @type {[any, boolean]} */
        h.current.get(v)[1]
      );
      if (!(!h.#e || s.length === 0)) {
        var o = s.filter((v) => !this.current.has(v));
        if (o.length === 0)
          n && h.discard();
        else if (a.length > 0) {
          if (n)
            for (const v of this.#p)
              h.unskip_effect(v, (p) => {
                (p.f & (qn | Tr)) !== 0 ? h.schedule(p) : h.#v([p]);
              });
          h.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of a)
            Pc(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...h.current].filter(([v, p]) => {
            const S = this.current.get(v);
            return S ? S[0] !== p[0] || S[1] !== p[1] : !0;
          }).map(([v]) => v);
          if (u.length > 0)
            for (const v of this.#g)
              (v.f & (Nn | En | ao)) === 0 && El(v, u, i) && ((v.f & (Tr | qn)) !== 0 ? (Qt(v, ln), h.schedule(v)) : h.#c.add(v));
          if (h.#s.length > 0 && !h.#d) {
            h.apply();
            for (var d of h.#s)
              h.#y(d, [], []);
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
  increment(n, a) {
    if (this.#o += 1, n) {
      let r = this.#a.get(a) ?? 0;
      this.#a.set(a, r + 1);
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  decrement(n, a) {
    if (this.#o -= 1, n) {
      let r = this.#a.get(a) ?? 0;
      r === 1 ? this.#a.delete(a) : this.#a.set(a, r - 1);
    }
    this.#d || (this.#d = !0, Jn(() => {
      this.#d = !1, this.linked && this.flush();
    }));
  }
  /**
   * @param {Set<Effect>} dirty_effects
   * @param {Set<Effect>} maybe_dirty_effects
   */
  transfer_effects(n, a) {
    for (const r of n)
      this.#c.add(r);
    for (const r of a)
      this.#u.add(r);
    n.clear(), a.clear();
  }
  /** @param {(batch: Batch) => void} fn */
  oncommit(n) {
    this.#l.add(n);
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(n) {
    this.#r.add(n);
  }
  settled() {
    return (this.#i ??= vc()).promise;
  }
  static ensure() {
    if (At === null) {
      const n = At = new Ha();
      !Lo && !gs && Jn(() => {
        n.#e || n.flush();
      });
    }
    return At;
  }
  apply() {
    {
      Qn = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(n) {
    if (sl = n, n.b?.is_pending && (n.f & (zr | xo | hc)) !== 0 && (n.f & ur) === 0) {
      n.b.defer_effect(n);
      return;
    }
    for (var a = n; a.parent !== null; ) {
      a = a.parent;
      var r = a.f;
      if (kr !== null && a === Rt && (Ot === null || (Ot.f & hn) === 0))
        return;
      if ((r & (Ta | Un)) !== 0) {
        if ((r & on) === 0)
          return;
        a.f ^= on;
      }
    }
    this.#s.push(a);
  }
  #h() {
    if (this.linked) {
      var n = this.#n, a = this.#t;
      n === null ? Oo = a : n.#t = a, a === null ? br = n : a.#n = n, this.linked = !1;
    }
  }
}
function jd(t) {
  var n = gs;
  gs = !0;
  try {
    for (var a; ; ) {
      if (Sd(), At === null)
        return (
          /** @type {T} */
          a
        );
      At.flush();
    }
  } finally {
    gs = n;
  }
}
function Bd() {
  try {
    ed();
  } catch (t) {
    Fa(t, sl);
  }
}
let ba = null;
function ei(t) {
  var n = t.length;
  if (n !== 0) {
    for (var a = 0; a < n; ) {
      var r = t[a++];
      if ((r.f & (Nn | En)) === 0 && As(r) && (ba = /* @__PURE__ */ new Set(), Lr(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && Yc(r), ba?.size > 0)) {
        sr.clear();
        for (const s of ba) {
          if ((s.f & (Nn | En)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            ba.has(l) && (ba.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (Nn | En)) === 0 && Lr(c);
          }
        }
        ba.clear();
      }
    }
    ba = null;
  }
}
function Pc(t, n, a, r) {
  if (!a.has(t) && (a.add(t), t.reactions !== null))
    for (const s of t.reactions) {
      const o = s.f;
      (o & hn) !== 0 ? Pc(
        /** @type {Derived} */
        s,
        n,
        a,
        r
      ) : (o & (Tr | qn)) !== 0 && (o & ln) === 0 && El(s, n, r) && (Qt(s, ln), Tl(
        /** @type {Effect} */
        s
      ));
    }
}
function El(t, n, a) {
  const r = a.get(t);
  if (r !== void 0) return r;
  if (t.deps !== null)
    for (const s of t.deps) {
      if (no.call(n, s))
        return !0;
      if ((s.f & hn) !== 0 && El(
        /** @type {Derived} */
        s,
        n,
        a
      ))
        return a.set(
          /** @type {Derived} */
          s,
          !0
        ), !0;
    }
  return a.set(t, !1), !1;
}
function Tl(t) {
  At.schedule(t);
}
function zc(t, n) {
  if (!((t.f & Un) !== 0 && (t.f & on) !== 0)) {
    (t.f & ln) !== 0 ? n.d.push(t) : (t.f & ea) !== 0 && n.m.push(t), Qt(t, on);
    for (var a = t.first; a !== null; )
      zc(a, n), a = a.next;
  }
}
function Cc(t) {
  Qt(t, on);
  for (var n = t.first; n !== null; )
    Cc(n), n = n.next;
}
let oo = /* @__PURE__ */ new Set();
const sr = /* @__PURE__ */ new Map();
let Oc = !1;
function cr(t, n) {
  var a = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: t,
    reactions: null,
    equals: _c,
    rv: 0,
    wv: 0
  };
  return a;
}
// @__NO_SIDE_EFFECTS__
function ae(t, n) {
  const a = cr(t);
  return Kc(a), a;
}
// @__NO_SIDE_EFFECTS__
function Hd(t, n = !1, a = !0) {
  const r = cr(t);
  return n || (r.equals = wc), r;
}
function x(t, n, a = !1) {
  Ot !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!$n || (Ot.f & ao) !== 0) && yc() && (Ot.f & (hn | qn | Tr | ao)) !== 0 && (ca === null || !ca.has(t)) && rd();
  let r = a ? Pt(n) : n;
  return Or(t, r, Zs);
}
function Or(t, n, a = null) {
  if (!t.equals(n)) {
    sr.set(t, Ra ? n : t.v);
    var r = Ha.ensure();
    if (r.capture(t, n), (t.f & hn) !== 0) {
      const s = (
        /** @type {Derived} */
        t
      );
      (t.f & ln) !== 0 && Ml(s), Qn === null && kl(s);
    }
    t.wv = Vc(), Nc(t, ln, a), Rt !== null && (Rt.f & on) !== 0 && (Rt.f & (Un | Ta)) === 0 && (Fn === null ? $d([t]) : Fn.push(t)), !r.is_fork && oo.size > 0 && !Oc && qd();
  }
  return n;
}
function qd() {
  Oc = !1;
  for (const t of oo) {
    (t.f & on) !== 0 && Qt(t, ea);
    let n;
    try {
      n = As(t);
    } catch {
      n = !0;
    }
    n && Lr(t);
  }
  oo.clear();
}
function Lc(t, n = 1) {
  var a = e(t), r = n === 1 ? a++ : a--;
  return x(t, a), r;
}
function ps(t) {
  x(t, t.v + 1);
}
function Nc(t, n, a) {
  var r = t.reactions;
  if (r !== null)
    for (var s = r.length, o = 0; o < s; o++) {
      var l = r[o], i = l.f, c = (i & ln) === 0;
      if (c && Qt(l, n), (i & ao) !== 0)
        oo.add(
          /** @type {Effect} */
          l
        );
      else if ((i & hn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        Qn?.delete(u), (i & ir) === 0 && (i & Yn && (Rt === null || (Rt.f & ro) === 0) && (l.f |= ir), Nc(u, ea, a));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & qn) !== 0 && ba !== null && ba.add(d), a !== null ? a.push(d) : Tl(d);
      }
    }
}
function Pt(t) {
  if (typeof t != "object" || t === null || rr in t)
    return t;
  const n = yl(t);
  if (n !== fc && n !== Hu)
    return t;
  var a = /* @__PURE__ */ new Map(), r = wo(t), s = /* @__PURE__ */ ae(0), o = lr, l = (i) => {
    if (lr === o)
      return i();
    var c = Ot, u = lr;
    Wn(null), ai(o);
    var d = i();
    return Wn(c), ai(u), d;
  };
  return r && a.set("length", /* @__PURE__ */ ae(
    /** @type {any[]} */
    t.length
  )), new Proxy(
    /** @type {any} */
    t,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && nd();
        var d = a.get(c);
        return d === void 0 ? l(() => {
          var h = /* @__PURE__ */ ae(u.value);
          return a.set(c, h), h;
        }) : x(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = a.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ ae(sn));
            a.set(c, d), ps(s);
          }
        } else
          x(u, sn), ps(s);
        return !0;
      },
      get(i, c, u) {
        if (c === rr)
          return t;
        var d = a.get(c), h = c in i;
        if (d === void 0 && (!h || Er(i, c)?.writable) && (d = l(() => {
          var p = Pt(h ? i[c] : sn), S = /* @__PURE__ */ ae(p);
          return S;
        }), a.set(c, d)), d !== void 0) {
          var v = e(d);
          return v === sn ? void 0 : v;
        }
        return Reflect.get(i, c, u);
      },
      getOwnPropertyDescriptor(i, c) {
        var u = Reflect.getOwnPropertyDescriptor(i, c);
        if (u && "value" in u) {
          var d = a.get(c);
          d && (u.value = e(d));
        } else if (u === void 0) {
          var h = a.get(c), v = h?.v;
          if (h !== void 0 && v !== sn)
            return {
              enumerable: !0,
              configurable: !0,
              value: v,
              writable: !0
            };
        }
        return u;
      },
      has(i, c) {
        if (c === rr)
          return !0;
        var u = a.get(c), d = u !== void 0 && u.v !== sn || Reflect.has(i, c);
        if (u !== void 0 || Rt !== null && (!d || Er(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var v = d ? Pt(i[c]) : sn, p = /* @__PURE__ */ ae(v);
            return p;
          }), a.set(c, u));
          var h = e(u);
          if (h === sn)
            return !1;
        }
        return d;
      },
      set(i, c, u, d) {
        var h = a.get(c), v = c in i;
        if (r && c === "length")
          for (var p = u; p < /** @type {Source<number>} */
          h.v; p += 1) {
            var S = a.get(p + "");
            S !== void 0 ? x(S, sn) : p in i && (S = l(() => /* @__PURE__ */ ae(sn)), a.set(p + "", S));
          }
        if (h === void 0)
          (!v || Er(i, c)?.writable) && (h = l(() => /* @__PURE__ */ ae(void 0)), x(h, Pt(u)), a.set(c, h));
        else {
          v = h.v !== sn;
          var m = l(() => Pt(u));
          x(h, m);
        }
        var _ = Reflect.getOwnPropertyDescriptor(i, c);
        if (_?.set && _.set.call(d, u), !v) {
          if (r && typeof c == "string") {
            var M = (
              /** @type {Source<number>} */
              a.get("length")
            ), y = Number(c);
            Number.isInteger(y) && y >= M.v && x(M, y + 1);
          }
          ps(s);
        }
        return !0;
      },
      ownKeys(i) {
        e(s);
        var c = Reflect.ownKeys(i).filter((h) => {
          var v = a.get(h);
          return v === void 0 || v.v !== sn;
        });
        for (var [u, d] of a)
          d.v !== sn && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        ad();
      }
    }
  );
}
function ti(t) {
  try {
    if (t !== null && typeof t == "object" && rr in t)
      return t[rr];
  } catch {
  }
  return t;
}
function Yd(t, n) {
  return Object.is(ti(t), ti(n));
}
var Vt, Ic, Dc, Fc, jc;
function Ud() {
  if (Vt === void 0) {
    Vt = window, Ic = document, Dc = /Firefox/.test(navigator.userAgent);
    var t = Element.prototype, n = Node.prototype, a = Text.prototype;
    Fc = Er(n, "firstChild").get, jc = Er(n, "nextSibling").get, Zl(t) && (t[tl] = void 0, t[gc] = null, t[nl] = void 0, t.__e = void 0), Zl(a) && (a[al] = void 0);
  }
}
function Sa(t = "") {
  return document.createTextNode(t);
}
// @__NO_SIDE_EFFECTS__
function _a(t) {
  return (
    /** @type {TemplateNode | null} */
    Fc.call(t)
  );
}
// @__NO_SIDE_EFFECTS__
function Es(t) {
  return (
    /** @type {TemplateNode | null} */
    jc.call(t)
  );
}
function f(t, n) {
  return /* @__PURE__ */ _a(t);
}
function Ke(t, n = !1) {
  {
    var a = /* @__PURE__ */ _a(t);
    return a instanceof Comment && a.data === "" ? /* @__PURE__ */ Es(a) : a;
  }
}
function g(t, n = 1, a = !1) {
  let r = t;
  for (; n--; )
    r = /** @type {TemplateNode} */
    /* @__PURE__ */ Es(r);
  return r;
}
function Wd(t) {
  t.textContent = "";
}
function Bc() {
  return !1;
}
function Kd(t, n, a) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    a ? document.createElement(t, { is: a }) : document.createElement(t)
  );
}
function Gd(t) {
  Rt === null && (Ot === null && $u(), Qu()), Ra && Ju();
}
function Vd(t, n) {
  var a = n.last;
  a === null ? n.last = n.first = t : (a.next = t, t.prev = a, n.last = t);
}
function Pa(t, n) {
  var a = Rt;
  a !== null && (a.f & En) !== 0 && (t |= En);
  var r = {
    ctx: pn,
    deps: null,
    nodes: null,
    f: t | ln | Yn,
    first: null,
    fn: n,
    last: null,
    next: null,
    parent: a,
    b: a && a.b,
    prev: null,
    teardown: null,
    wv: 0,
    ac: null
  };
  At?.register_created_effect(r);
  var s = r;
  if ((t & zr) !== 0)
    kr !== null ? kr.push(r) : Ha.ensure().schedule(r);
  else if (n !== null) {
    try {
      Lr(r);
    } catch (l) {
      throw Pn(r), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Fr) === 0 && (s = s.first, (t & qn) !== 0 && (t & Aa) !== 0 && s !== null && (s.f |= Aa));
  }
  if (s !== null && (s.parent = a, a !== null && Vd(s, a), Ot !== null && (Ot.f & hn) !== 0 && (t & Ta) === 0)) {
    var o = (
      /** @type {Derived} */
      Ot
    );
    (o.effects ??= []).push(s);
  }
  return r;
}
function Al() {
  return Ot !== null && !$n;
}
function Ts(t) {
  const n = Pa(xo, null);
  return Qt(n, on), n.teardown = t, n;
}
function zt(t) {
  Gd();
  var n = (
    /** @type {Effect} */
    Rt.f
  ), a = !Ot && (n & Un) !== 0 && pn !== null && !pn.i;
  if (a) {
    var r = (
      /** @type {ComponentContext} */
      pn
    );
    (r.e ??= []).push(t);
  } else
    return Hc(t);
}
function Hc(t) {
  return Pa(zr | Wu, t);
}
function Xd(t) {
  Ha.ensure();
  const n = Pa(Ta | Fr, t);
  return (a = {}) => new Promise((r) => {
    a.outro ? or(n, () => {
      Pn(n), r(void 0);
    }) : (Pn(n), r(void 0));
  });
}
function jr(t) {
  return Pa(zr, t);
}
function Zd(t) {
  return Pa(Tr | Fr, t);
}
function ko(t, n = 0) {
  return Pa(xo | n, t);
}
function D(t, n = [], a = [], r = []) {
  Od(r, n, a, (s) => {
    Pa(xo, () => {
      t(...s.map(e));
    });
  });
}
function Br(t, n = 0) {
  var a = Pa(qn | n, t);
  return a;
}
function Bn(t) {
  return Pa(Un | Fr, t);
}
function qc(t) {
  var n = t.teardown;
  if (n !== null) {
    const a = Ra, r = Ot;
    ni(!0), Wn(null);
    try {
      n.call(null);
    } finally {
      ni(a), Wn(r);
    }
  }
}
function Rl(t, n = !1) {
  var a = t.first;
  for (t.first = t.last = null; a !== null; ) {
    const s = a.ac;
    s !== null && da(() => {
      s.abort(Ss);
    });
    var r = a.next;
    (a.f & Ta) !== 0 ? a.parent = null : Pn(a, n), a = r;
  }
}
function Jd(t) {
  for (var n = t.first; n !== null; ) {
    var a = n.next;
    (n.f & Un) === 0 && Pn(n), n = a;
  }
}
function Pn(t, n = !0) {
  var a = !1;
  (n || (t.f & Uu) !== 0) && t.nodes !== null && t.nodes.end !== null && (Qd(
    t.nodes.start,
    /** @type {TemplateNode} */
    t.nodes.end
  ), a = !0), t.f |= el, Rl(t, n && !a), _s(t, 0);
  var r = t.nodes && t.nodes.t;
  if (r !== null)
    for (const o of r)
      o.stop();
  qc(t), t.f ^= el, t.f |= Nn;
  var s = t.parent;
  s !== null && s.first !== null && Yc(t), t.next = t.prev = t.teardown = t.ctx = t.deps = t.fn = t.nodes = t.ac = t.b = null;
}
function Qd(t, n) {
  for (; t !== null; ) {
    var a = t === n ? null : /* @__PURE__ */ Es(t);
    t.remove(), t = a;
  }
}
function Yc(t) {
  var n = t.parent, a = t.prev, r = t.next;
  a !== null && (a.next = r), r !== null && (r.prev = a), n !== null && (n.first === t && (n.first = r), n.last === t && (n.last = a));
}
function or(t, n, a = !0) {
  var r = [];
  Uc(t, r, !0);
  var s = () => {
    a && Pn(t), n && n();
  }, o = r.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of r)
      i.out(l);
  } else
    s();
}
function Uc(t, n, a) {
  if ((t.f & En) === 0) {
    t.f ^= En;
    var r = t.nodes && t.nodes.t;
    if (r !== null)
      for (const i of r)
        (i.is_global || a) && n.push(i);
    for (var s = t.first; s !== null; ) {
      var o = s.next;
      if ((s.f & Ta) === 0) {
        var l = (s.f & Aa) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Un) !== 0 && (t.f & qn) !== 0;
        Uc(s, n, l ? a : !1);
      }
      s = o;
    }
  }
}
function lo(t) {
  Wc(t, !0);
}
function Wc(t, n) {
  if ((t.f & En) !== 0) {
    t.f ^= En, (t.f & on) === 0 && (Qt(t, ln), Ha.ensure().schedule(t));
    for (var a = t.first; a !== null; ) {
      var r = a.next, s = (a.f & Aa) !== 0 || (a.f & Un) !== 0;
      Wc(a, s ? n : !1), a = r;
    }
    var o = t.nodes && t.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || n) && l.in();
  }
}
function Pl(t, n) {
  if (t.nodes)
    for (var a = t.nodes.start, r = t.nodes.end; a !== null; ) {
      var s = a === r ? null : /* @__PURE__ */ Es(a);
      n.append(a), a = s;
    }
}
let Js = !1, Ra = !1;
function ni(t) {
  Ra = t;
}
let Ot = null, $n = !1;
function Wn(t) {
  Ot = t;
}
let Rt = null;
function ua(t) {
  Rt = t;
}
let ca = null;
function Kc(t) {
  Ot !== null && (ca ??= /* @__PURE__ */ new Set()).add(t);
}
let An = null, Ln = 0, Fn = null;
function $d(t) {
  Fn = t;
}
let Gc = 1, nr = 0, lr = nr;
function ai(t) {
  lr = t;
}
function Vc() {
  return ++Gc;
}
function As(t) {
  var n = t.f;
  if ((n & ln) !== 0)
    return !0;
  if (n & hn && (t.f &= ~ir), (n & ea) !== 0) {
    for (var a = (
      /** @type {Value[]} */
      t.deps
    ), r = a.length, s = 0; s < r; s++) {
      var o = a[s];
      if (As(
        /** @type {Derived} */
        o
      ) && Ac(
        /** @type {Derived} */
        o
      ), o.wv > t.wv)
        return !0;
    }
    (n & Yn) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    Qn === null && Qt(t, on);
  }
  return !1;
}
function Xc(t, n, a = !0) {
  var r = t.reactions;
  if (r !== null && !(ca !== null && ca.has(t)))
    for (var s = 0; s < r.length; s++) {
      var o = r[s];
      (o.f & hn) !== 0 ? Xc(
        /** @type {Derived} */
        o,
        n,
        !1
      ) : n === o && (a ? Qt(o, ln) : (o.f & on) !== 0 && Qt(o, ea), Tl(
        /** @type {Effect} */
        o
      ));
    }
}
function Zc(t) {
  var n = An, a = Ln, r = Fn, s = Ot, o = ca, l = pn, i = $n, c = lr, u = t.f;
  An = /** @type {null | Value[]} */
  null, Ln = 0, Fn = null, Ot = (u & (Un | Ta)) === 0 ? t : null, ca = null, Cr(t.ctx), $n = !1, lr = ++nr, t.ac !== null && (da(() => {
    t.ac.abort(Ss);
  }), t.ac = null);
  try {
    t.f |= ro;
    var d = (
      /** @type {Function} */
      t.fn
    ), h = d();
    t.f |= ur;
    var v = t.deps, p = At?.is_fork;
    if (An !== null) {
      var S;
      if (p || _s(t, Ln), v !== null && Ln > 0)
        for (v.length = Ln + An.length, S = 0; S < An.length; S++)
          v[Ln + S] = An[S];
      else
        t.deps = v = An;
      if (Al() && (t.f & Yn) !== 0)
        for (S = Ln; S < v.length; S++)
          (v[S].reactions ??= []).push(t);
    } else !p && v !== null && Ln < v.length && (_s(t, Ln), v.length = Ln);
    if (yc() && Fn !== null && !$n && v !== null && (t.f & (hn | ea | ln)) === 0)
      for (S = 0; S < /** @type {Source[]} */
      Fn.length; S++)
        Xc(
          Fn[S],
          /** @type {Effect} */
          t
        );
    if (s !== null && s !== t) {
      if (nr++, s.deps !== null)
        for (let m = 0; m < a; m += 1)
          s.deps[m].rv = nr;
      if (n !== null)
        for (const m of n)
          m.rv = nr;
      Fn !== null && (r === null ? r = Fn : r.push(.../** @type {Source[]} */
      Fn));
    }
    return (t.f & Ba) !== 0 && (t.f ^= Ba), h;
  } catch (m) {
    return kc(m);
  } finally {
    t.f ^= ro, An = n, Ln = a, Fn = r, Ot = s, ca = o, Cr(l), $n = i, lr = c;
  }
}
function ef(t, n) {
  let a = n.reactions;
  if (a !== null) {
    var r = Fu.call(a, t);
    if (r !== -1) {
      var s = a.length - 1;
      s === 0 ? a = n.reactions = null : (a[r] = a[s], a.pop());
    }
  }
  if (a === null && (n.f & hn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (An === null || !no.call(An, n))) {
    var o = (
      /** @type {Derived} */
      n
    );
    (o.f & Yn) !== 0 && (o.f ^= Yn, o.f &= ~ir), o.v !== sn && kl(o), o.ac !== null && da(() => {
      o.ac.abort(Ss), o.ac = null, Qt(o, ln);
    }), Dd(o), _s(o, 0);
  }
}
function _s(t, n) {
  var a = t.deps;
  if (a !== null)
    for (var r = n; r < a.length; r++)
      ef(t, a[r]);
}
function Lr(t) {
  var n = t.f;
  if ((n & Nn) === 0) {
    Qt(t, on);
    var a = Rt, r = Js;
    Rt = t, Js = (n & (Un | Ta)) === 0;
    try {
      (n & (qn | hc)) !== 0 ? Jd(t) : Rl(t), qc(t);
      var s = Zc(t);
      t.teardown = typeof s == "function" ? s : null, t.wv = Gc;
      var o;
    } finally {
      Js = r, Rt = a;
    }
  }
}
async function qa() {
  await Promise.resolve(), jd();
}
function e(t) {
  var n = t.f, a = (n & hn) !== 0;
  if (Ot !== null && !$n) {
    var r = Rt !== null && (Rt.f & Nn) !== 0;
    if (!r && (ca === null || !ca.has(t))) {
      var s = Ot.deps;
      if ((Ot.f & ro) !== 0)
        t.rv < nr && (t.rv = nr, An === null && s !== null && s[Ln] === t ? Ln++ : An === null ? An = [t] : An.push(t));
      else {
        Ot.deps ??= [], no.call(Ot.deps, t) || Ot.deps.push(t);
        var o = t.reactions;
        o === null ? t.reactions = [Ot] : no.call(o, Ot) || o.push(Ot);
      }
    }
  }
  if (Ra && sr.has(t))
    return sr.get(t);
  if (a) {
    var l = (
      /** @type {Derived} */
      t
    );
    if (Ra) {
      var i = l.v;
      return ((l.f & on) === 0 && l.reactions !== null || Qc(l)) && (i = Ml(l)), sr.set(l, i), i;
    }
    var c = (l.f & Yn) === 0 && !$n && Ot !== null && (Js || (Ot.f & Yn) !== 0), u = (l.f & ur) === 0;
    As(l) && (c && (l.f |= Yn), Ac(l)), c && !u && (Rc(l), Jc(l));
  }
  if (Qn?.has(t))
    return Qn.get(t);
  if ((t.f & Ba) !== 0)
    throw t.v;
  return t.v;
}
function Jc(t) {
  if (t.f |= Yn, t.deps !== null)
    for (const n of t.deps)
      (n.reactions ??= []).push(t), (n.f & hn) !== 0 && (n.f & Yn) === 0 && (Rc(
        /** @type {Derived} */
        n
      ), Jc(
        /** @type {Derived} */
        n
      ));
}
function Qc(t) {
  if (t.v === sn) return !0;
  if (t.deps === null) return !1;
  for (const n of t.deps)
    if (sr.has(n) || (n.f & hn) !== 0 && Qc(
      /** @type {Derived} */
      n
    ))
      return !0;
  return !1;
}
function en(t) {
  var n = $n;
  try {
    return $n = !0, t();
  } finally {
    $n = n;
  }
}
const tf = ["touchstart", "touchmove"];
function nf(t) {
  return tf.includes(t);
}
const us = Symbol("events"), $c = /* @__PURE__ */ new Set(), ol = /* @__PURE__ */ new Set();
function eu(t, n, a, r = {}) {
  function s(o) {
    if (r.capture || ll.call(n, o), !o.cancelBubble)
      return da(() => a?.call(this, o));
  }
  return t.startsWith("pointer") || t.startsWith("touch") || t === "wheel" ? Jn(() => {
    n.addEventListener(t, s, r);
  }) : n.addEventListener(t, s, r), s;
}
function af(t, n, a, r = {}) {
  var s = eu(n, t, a, r);
  return () => {
    t.removeEventListener(n, s, r);
  };
}
function kt(t, n, a, r, s) {
  var o = { capture: r, passive: s }, l = eu(t, n, a, o);
  (n === document.body || // @ts-ignore
  n === window || // @ts-ignore
  n === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  n instanceof HTMLMediaElement) && Ts(() => {
    n.removeEventListener(t, l, o);
  });
}
function te(t, n, a) {
  (n[us] ??= {})[t] = a;
}
function Ct(t) {
  for (var n = 0; n < t.length; n++)
    $c.add(t[n]);
  for (var a of ol)
    a(t);
}
let ri = null;
function ll(t) {
  var n = this, a = (
    /** @type {Node} */
    n.ownerDocument
  ), r = t.type, s = t.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || t.target
  );
  ri = t;
  var l = 0, i = ri === t && t[us];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (n === document || n === /** @type {any} */
    window)) {
      t[us] = n;
      return;
    }
    var u = s.indexOf(n);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || t.target, o !== n) {
    ju(t, "currentTarget", {
      configurable: !0,
      get() {
        return o || a;
      }
    });
    var d = Ot, h = Rt;
    Wn(null), ua(null);
    try {
      for (var v, p = []; o !== null && o !== n; ) {
        try {
          var S = o[us]?.[r];
          S != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          t.target === o) && S.call(o, t);
        } catch (m) {
          v ? p.push(m) : v = m;
        }
        if (t.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (v) {
        for (let m of p)
          queueMicrotask(() => {
            throw m;
          });
        throw v;
      }
    } finally {
      t[us] = n, delete t.currentTarget, Wn(d), ua(h);
    }
  }
}
const rf = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (t) => t
  })
);
function sf(t) {
  return (
    /** @type {string} */
    rf?.createHTML(t) ?? t
  );
}
function tu(t) {
  var n = Kd("template");
  return n.innerHTML = sf(t.replaceAll("<!>", "<!---->")), n.content;
}
function Nr(t, n) {
  var a = (
    /** @type {Effect} */
    Rt
  );
  a.nodes === null && (a.nodes = { start: t, end: n, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function T(t, n) {
  var a = (n & bc) !== 0, r = (n & md) !== 0, s, o = !t.startsWith("<!>");
  return () => {
    s === void 0 && (s = tu(o ? t : "<!>" + t), a || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ _a(s)));
    var l = (
      /** @type {TemplateNode} */
      r || Dc ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (a) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ _a(l)
      ), c = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      Nr(i, c);
    } else
      Nr(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function of(t, n, a = "svg") {
  var r = !t.startsWith("<!>"), s = (n & bc) !== 0, o = `<${a}>${r ? t : "<!>" + t}</${a}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        tu(o)
      ), c = (
        /** @type {Element} */
        /* @__PURE__ */ _a(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ _a(c); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ _a(c)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ _a(c);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ _a(u)
      ), h = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      Nr(d, h);
    } else
      Nr(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function zn(t, n) {
  return /* @__PURE__ */ of(t, n, "svg");
}
function Wt(t = "") {
  {
    var n = Sa(t + "");
    return Nr(n, n), n;
  }
}
function Rn() {
  var t = document.createDocumentFragment(), n = document.createComment(""), a = Sa();
  return t.append(n, a), Nr(n, a), t;
}
function k(t, n) {
  t !== null && t.before(
    /** @type {Node} */
    n
  );
}
let il = !0;
function F(t, n) {
  var a = n == null ? "" : typeof n == "object" ? `${n}` : n;
  a !== /** @type {any} */
  (t[al] ??= t.nodeValue) && (t[al] = a, t.nodeValue = `${a}`);
}
function lf(t, n) {
  return cf(t, n);
}
const Hs = /* @__PURE__ */ new Map();
function cf(t, { target: n, anchor: a, props: r = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  Ud();
  var c = void 0, u = Xd(() => {
    var d = a ?? n.appendChild(Sa());
    zd(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (p) => {
        Mt({});
        var S = (
          /** @type {ComponentContext} */
          pn
        );
        o && (S.c = o), s && (r.$$events = s), il = l, c = t(p, r) || {}, il = !0, Et();
      },
      i
    );
    var h = /* @__PURE__ */ new Set(), v = (p) => {
      for (var S = 0; S < p.length; S++) {
        var m = p[S];
        if (!h.has(m)) {
          h.add(m);
          var _ = nf(m);
          for (const E of [n, document]) {
            var M = Hs.get(E);
            M === void 0 && (M = /* @__PURE__ */ new Map(), Hs.set(E, M));
            var y = M.get(m);
            y === void 0 ? (E.addEventListener(m, ll, { passive: _ }), M.set(m, 1)) : M.set(m, y + 1);
          }
        }
      }
    };
    return v(yo($c)), ol.add(v), () => {
      for (var p of h)
        for (const _ of [n, document]) {
          var S = (
            /** @type {Map<string, number>} */
            Hs.get(_)
          ), m = (
            /** @type {number} */
            S.get(p)
          );
          --m == 0 ? (_.removeEventListener(p, ll), S.delete(p), S.size === 0 && Hs.delete(_)) : S.set(p, m);
        }
      ol.delete(v), d !== a && d.parentNode?.removeChild(d);
    };
  });
  return uf.set(c, u), c;
}
let uf = /* @__PURE__ */ new WeakMap();
class So {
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
  #r = !0;
  /**
   * @param {TemplateNode} anchor
   * @param {boolean} transition
   */
  constructor(n, a = !0) {
    this.anchor = n, this.#r = a;
  }
  /**
   * @param {Batch} batch
   */
  #o = (n) => {
    if (this.#e.has(n)) {
      var a = (
        /** @type {Key} */
        this.#e.get(n)
      ), r = this.#n.get(a);
      if (r)
        lo(r), this.#l.delete(a);
      else {
        var s = this.#t.get(a);
        s && (lo(s.effect), this.#n.set(a, s.effect), this.#t.delete(a), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), r = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === n)
          break;
        const i = this.#t.get(l);
        i && (Pn(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#n) {
        if (o === a || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            Pl(l, u), u.append(Sa()), this.#t.set(o, { effect: l, fragment: u });
          } else
            Pn(l);
          this.#l.delete(o), this.#n.delete(o);
        };
        this.#r || !r ? (this.#l.add(o), or(l, i, !1)) : i();
      }
    }
  };
  /**
   * @param {Batch} batch
   */
  #a = (n) => {
    this.#e.delete(n);
    const a = Array.from(this.#e.values());
    for (const [r, s] of this.#t)
      a.includes(r) || (Pn(s.effect), this.#t.delete(r));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(n, a) {
    var r = (
      /** @type {Batch} */
      At
    ), s = Bc();
    if (a && !this.#n.has(n) && !this.#t.has(n))
      if (s) {
        var o = document.createDocumentFragment(), l = Sa();
        o.append(l), this.#t.set(n, {
          effect: Bn(() => a(l)),
          fragment: o
        });
      } else
        this.#n.set(
          n,
          Bn(() => a(this.anchor))
        );
    if (this.#e.set(r, n), s) {
      for (const [i, c] of this.#n)
        i === n ? r.unskip_effect(c) : r.skip_effect(c);
      for (const [i, c] of this.#t)
        i === n ? r.unskip_effect(c.effect) : r.skip_effect(c.effect);
      r.oncommit(this.#o), r.ondiscard(this.#a);
    } else
      this.#o(r);
  }
}
function $(t, n, a = !1) {
  var r = new So(t), s = a ? Aa : 0;
  function o(l, i) {
    r.ensure(l, i);
  }
  Br(() => {
    var l = !1;
    n((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const df = Symbol("NaN");
function ws(t, n, a) {
  var r = new So(t);
  Br(() => {
    var s = n();
    s !== s && (s = /** @type {any} */
    df), r.ensure(s, a);
  });
}
function Zn(t, n) {
  return n;
}
function ff(t, n, a) {
  for (var r = [], s = n.length, o, l = n.length, i = 0; i < s; i++) {
    let h = n[i];
    or(
      h,
      () => {
        if (o) {
          if (o.pending.delete(h), o.done.add(h), o.pending.size === 0) {
            var v = (
              /** @type {Set<EachOutroGroup>} */
              t.outrogroups
            );
            cl(t, yo(o.done)), v.delete(o), v.size === 0 && (t.outrogroups = null);
          }
        } else
          l -= 1;
      },
      !1
    );
  }
  if (l === 0) {
    var c = r.length === 0 && a !== null;
    if (c) {
      var u = (
        /** @type {Element} */
        a
      ), d = (
        /** @type {Element} */
        u.parentNode
      );
      Wd(d), d.append(u), t.items.clear();
    }
    cl(t, n, !c);
  } else
    o = {
      pending: new Set(n),
      done: /* @__PURE__ */ new Set()
    }, (t.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function cl(t, n, a = !0) {
  var r;
  if (t.pending.size > 0) {
    r = /* @__PURE__ */ new Set();
    for (const l of t.pending.values())
      for (const i of l)
        r.add(
          /** @type {EachItem} */
          t.items.get(i).e
        );
  }
  for (var s = 0; s < n.length; s++) {
    var o = n[s];
    if (r?.has(o)) {
      o.f |= ia;
      const l = document.createDocumentFragment();
      Pl(o, l);
    } else
      Pn(n[s], a);
  }
}
var si;
function bt(t, n, a, r, s, o = null) {
  var l = t, i = /* @__PURE__ */ new Map(), c = (n & mc) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      t
    );
    l = u.appendChild(Sa());
  }
  var d = null, h = /* @__PURE__ */ Ms(() => {
    var E = a();
    return (
      /** @type {V[]} */
      wo(E) ? E : E == null ? [] : yo(E)
    );
  }), v, p = /* @__PURE__ */ new Map(), S = !0;
  function m(E) {
    (y.effect.f & Nn) === 0 && (y.pending.delete(E), y.fallback = d, vf(y, v, l, n, r), d !== null && (v.length === 0 ? (d.f & ia) === 0 ? lo(d) : (d.f ^= ia, ds(d, null, l)) : or(d, () => {
      d = null;
    })));
  }
  function _(E) {
    y.pending.delete(E);
  }
  var M = Br(() => {
    v = /** @type {V[]} */
    e(h);
    for (var E = v.length, P = /* @__PURE__ */ new Set(), z = (
      /** @type {Batch} */
      At
    ), L = Bc(), B = 0; B < E; B += 1) {
      var q = v[B], Y = r(q, B), R = S ? null : i.get(Y);
      R ? (R.v && Or(R.v, q), R.i && Or(R.i, B), L && z.unskip_effect(R.e)) : (R = hf(
        i,
        S ? l : si ??= Sa(),
        q,
        Y,
        B,
        s,
        n,
        a
      ), S || (R.e.f |= ia), i.set(Y, R)), P.add(Y);
    }
    if (E === 0 && o && !d && (S ? d = Bn(() => o(l)) : (d = Bn(() => o(si ??= Sa())), d.f |= ia)), E > P.size && Zu(), !S)
      if (p.set(z, P), L) {
        for (const [N, I] of i)
          P.has(N) || z.skip_effect(I.e);
        z.oncommit(m), z.ondiscard(_);
      } else
        m(z);
    e(h);
  }), y = { effect: M, items: i, pending: p, outrogroups: null, fallback: d };
  S = !1;
}
function ss(t) {
  for (; t !== null && (t.f & Un) === 0; )
    t = t.next;
  return t;
}
function vf(t, n, a, r, s) {
  var o = (r & id) !== 0, l = n.length, i = t.items, c = ss(t.effect.first), u, d = null, h, v = [], p = [], S, m, _, M;
  if (o)
    for (M = 0; M < l; M += 1)
      S = n[M], m = s(S, M), _ = /** @type {EachItem} */
      i.get(m).e, (_.f & ia) === 0 && (_.nodes?.a?.measure(), (h ??= /* @__PURE__ */ new Set()).add(_));
  for (M = 0; M < l; M += 1) {
    if (S = n[M], m = s(S, M), _ = /** @type {EachItem} */
    i.get(m).e, t.outrogroups !== null)
      for (const R of t.outrogroups)
        R.pending.delete(_), R.done.delete(_);
    if ((_.f & En) !== 0 && (lo(_), o && (_.nodes?.a?.unfix(), (h ??= /* @__PURE__ */ new Set()).delete(_))), (_.f & ia) !== 0)
      if (_.f ^= ia, _ === c)
        ds(_, null, a);
      else {
        var y = d ? d.next : c;
        _ === t.effect.last && (t.effect.last = _.prev), _.prev && (_.prev.next = _.next), _.next && (_.next.prev = _.prev), Na(t, d, _), Na(t, _, y), ds(_, y, a), d = _, v = [], p = [], c = ss(d.next);
        continue;
      }
    if (_ !== c) {
      if (u !== void 0 && u.has(_)) {
        if (v.length < p.length) {
          var E = p[0], P;
          d = E.prev;
          var z = v[0], L = v[v.length - 1];
          for (P = 0; P < v.length; P += 1)
            ds(v[P], E, a);
          for (P = 0; P < p.length; P += 1)
            u.delete(p[P]);
          Na(t, z.prev, L.next), Na(t, d, z), Na(t, L, E), c = E, d = L, M -= 1, v = [], p = [];
        } else
          u.delete(_), ds(_, c, a), Na(t, _.prev, _.next), Na(t, _, d === null ? t.effect.first : d.next), Na(t, d, _), d = _;
        continue;
      }
      for (v = [], p = []; c !== null && c !== _; )
        (u ??= /* @__PURE__ */ new Set()).add(c), p.push(c), c = ss(c.next);
      if (c === null)
        continue;
    }
    (_.f & ia) === 0 && v.push(_), d = _, c = ss(_.next);
  }
  if (t.outrogroups !== null) {
    for (const R of t.outrogroups)
      R.pending.size === 0 && (cl(t, yo(R.done)), t.outrogroups?.delete(R));
    t.outrogroups.size === 0 && (t.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var B = [];
    if (u !== void 0)
      for (_ of u)
        (_.f & En) === 0 && B.push(_);
    for (; c !== null; )
      (c.f & En) === 0 && c !== t.fallback && B.push(c), c = ss(c.next);
    var q = B.length;
    if (q > 0) {
      var Y = (r & mc) !== 0 && l === 0 ? a : null;
      if (o) {
        for (M = 0; M < q; M += 1)
          B[M].nodes?.a?.measure();
        for (M = 0; M < q; M += 1)
          B[M].nodes?.a?.fix();
      }
      ff(t, B, Y);
    }
  }
  o && Jn(() => {
    if (h !== void 0)
      for (_ of h)
        _.nodes?.a?.apply();
  });
}
function hf(t, n, a, r, s, o, l, i) {
  var c = (l & od) !== 0 ? (l & cd) === 0 ? /* @__PURE__ */ Hd(a, !1, !1) : cr(a) : null, u = (l & ld) !== 0 ? cr(s) : null;
  return {
    v: c,
    i: u,
    e: Bn(() => (o(n, c ?? a, u ?? s, i), () => {
      t.delete(r);
    }))
  };
}
function ds(t, n, a) {
  if (t.nodes)
    for (var r = t.nodes.start, s = t.nodes.end, o = n && (n.f & ia) === 0 ? (
      /** @type {EffectNodes} */
      n.nodes.start
    ) : a; r !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Es(r)
      );
      if (o.before(r), r === s)
        return;
      r = l;
    }
}
function Na(t, n, a) {
  n === null ? t.effect.first = a : n.next = a, a === null ? t.effect.last = n : a.prev = n;
}
function Rs(t, n, ...a) {
  var r = new So(t);
  Br(() => {
    const s = n() ?? null;
    r.ensure(s, s && ((o) => s(o, ...a)));
  }, Aa);
}
function gf(t, n, a) {
  var r = new So(t);
  Br(() => {
    var s = n() ?? null;
    r.ensure(s, s && ((o) => a(o, s)));
  }, Aa);
}
const pf = () => performance.now(), wa = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (t) => requestAnimationFrame(t)
  ),
  now: () => pf(),
  tasks: /* @__PURE__ */ new Set()
};
function nu() {
  const t = wa.now();
  wa.tasks.forEach((n) => {
    n.c(t) || (wa.tasks.delete(n), n.f());
  }), wa.tasks.size !== 0 && wa.tick(nu);
}
function mf(t) {
  let n;
  return wa.tasks.size === 0 && wa.tick(nu), {
    promise: new Promise((a) => {
      wa.tasks.add(n = { c: t, f: a });
    }),
    abort() {
      wa.tasks.delete(n);
    }
  };
}
function qs(t, n) {
  da(() => {
    t.dispatchEvent(new CustomEvent(n));
  });
}
function bf(t) {
  if (t === "float") return "cssFloat";
  if (t === "offset") return "cssOffset";
  if (t.startsWith("--")) return t;
  const n = t.split("-");
  return n.length === 1 ? n[0] : n[0] + n.slice(1).map(
    /** @param {any} word */
    (a) => a[0].toUpperCase() + a.slice(1)
  ).join("");
}
function oi(t) {
  const n = {}, a = t.split(";");
  for (const r of a) {
    const [s, o] = r.split(":");
    if (!s || o === void 0) break;
    const l = bf(s.trim());
    n[l] = o.trim();
  }
  return n;
}
const _f = (t) => t;
function wf(t, n, a) {
  var r = (
    /** @type {Effect} */
    Rt
  ), s = (
    /** @type {EffectNodes} */
    r.nodes
  ), o, l, i, c = null;
  s.a ??= {
    element: t,
    measure() {
      o = this.element.getBoundingClientRect();
    },
    apply() {
      if (i?.abort(), l = this.element.getBoundingClientRect(), o.left !== l.left || o.right !== l.right || o.top !== l.top || o.bottom !== l.bottom) {
        const u = n()(this.element, { from: o, to: l }, a?.());
        i = io(
          this.element,
          u,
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
        var { position: u, width: d, height: h } = getComputedStyle(t);
        if (u !== "absolute" && u !== "fixed") {
          var v = (
            /** @type {HTMLElement | SVGElement} */
            t.style
          );
          c = {
            position: v.position,
            width: v.width,
            height: v.height,
            transform: v.transform
          }, v.position = "absolute", v.width = d, v.height = h;
          var p = t.getBoundingClientRect();
          if (o.left !== p.left || o.top !== p.top) {
            var S = `translate(${o.left - p.left}px, ${o.top - p.top}px)`;
            v.transform = v.transform ? `${v.transform} ${S}` : S;
          }
        }
      }
    },
    unfix() {
      if (c) {
        var u = (
          /** @type {HTMLElement | SVGElement} */
          t.style
        );
        u.position = c.position, u.width = c.width, u.height = c.height, u.transform = c.transform;
      }
    }
  }, s.a.element = t;
}
function ta(t, n, a, r) {
  var s = (t & hd) !== 0, o = (t & gd) !== 0, l = s && o, i = (t & pd) !== 0, c = l ? "both" : s ? "in" : "out", u, d = n.inert, h = n.style.overflow, v, p;
  function S() {
    return da(() => u ??= a()(n, r?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var m = {
    is_global: i,
    in() {
      if (n.inert = d, !s) {
        p?.abort(), p?.reset?.();
        return;
      }
      o || v?.abort(), v = io(
        n,
        S(),
        p,
        1,
        () => {
          qs(n, "introstart");
        },
        () => {
          qs(n, "introend"), v?.abort(), v = u = void 0, n.style.overflow = h;
        }
      );
    },
    out(E) {
      if (!o) {
        E?.(), u = void 0;
        return;
      }
      n.inert = !0, p = io(
        n,
        S(),
        v,
        0,
        () => {
          qs(n, "outrostart");
        },
        () => {
          qs(n, "outroend"), E?.();
        }
      );
    },
    stop: () => {
      v?.abort(), p?.abort();
    }
  }, _ = (
    /** @type {Effect & { nodes: EffectNodes }} */
    Rt
  );
  if ((_.nodes.t ??= []).push(m), s && il) {
    var M = i;
    if (!M) {
      for (var y = (
        /** @type {Effect | null} */
        _.parent
      ); y && (y.f & Aa) !== 0; )
        for (; (y = y.parent) && (y.f & qn) === 0; )
          ;
      M = !y || (y.f & ur) !== 0;
    }
    M && jr(() => {
      en(() => m.in());
    });
  }
}
function io(t, n, a, r, s, o) {
  var l = r === 1;
  if (qu(n)) {
    var i, c = !1;
    return Jn(() => {
      if (!c) {
        var M = n({ direction: l ? "in" : "out" });
        i = io(t, M, a, r, s, o);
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
  if (a?.deactivate(), !n?.duration && !n?.delay)
    return s(), o(), {
      abort: Lt,
      deactivate: Lt,
      reset: Lt,
      t: () => r
    };
  const { delay: u = 0, css: d, tick: h, easing: v = _f } = n;
  var p = [];
  if (l && a === void 0 && (h && h(0, 1), d)) {
    var S = oi(d(0, 1));
    p.push(S, S);
  }
  var m = () => 1 - r, _ = t.animate(p, { duration: u, fill: "forwards" });
  return _.onfinish = () => {
    _.cancel(), s();
    var M = a?.t() ?? 1 - r;
    a?.abort();
    var y = r - M, E = (
      /** @type {number} */
      n.duration * Math.abs(y)
    ), P = [];
    if (E > 0) {
      var z = !1;
      if (d)
        for (var L = Math.ceil(E / 16.666666666666668), B = 0; B <= L; B += 1) {
          var q = M + y * v(B / L), Y = oi(d(q, 1 - q));
          P.push(Y), z ||= Y.overflow === "hidden";
        }
      z && (t.style.overflow = "hidden"), m = () => {
        var R = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          _.currentTime
        );
        return M + y * v(R / E);
      }, h && mf(() => {
        if (_.playState !== "running") return !1;
        var R = m();
        return h(R, 1 - R), !0;
      });
    }
    _ = t.animate(P, { duration: E, fill: "forwards" }), _.onfinish = () => {
      m = () => r, h?.(r, 1 - r), o();
    };
  }, {
    abort: () => {
      _ && (_.cancel(), _.effect = null, _.onfinish = Lt);
    },
    deactivate: () => {
      o = Lt;
    },
    reset: () => {
      r === 0 && h?.(1, 0);
    },
    t: () => m()
  };
}
function nn(t, n, a) {
  jr(() => {
    var r = en(() => n(t, a?.()) || {});
    if (r?.destroy)
      return () => (
        /** @type {Function} */
        r.destroy()
      );
  });
}
function au(t) {
  var n, a, r = "";
  if (typeof t == "string" || typeof t == "number") r += t;
  else if (typeof t == "object") if (Array.isArray(t)) {
    var s = t.length;
    for (n = 0; n < s; n++) t[n] && (a = au(t[n])) && (r && (r += " "), r += a);
  } else for (a in t) t[a] && (r && (r += " "), r += a);
  return r;
}
function yf() {
  for (var t, n, a = 0, r = "", s = arguments.length; a < s; a++) (t = arguments[a]) && (n = au(t)) && (r && (r += " "), r += n);
  return r;
}
function Mo(t) {
  return typeof t == "object" ? yf(t) : t ?? "";
}
const li = [...` 	
\r\f \v\uFEFF`];
function xf(t, n, a) {
  var r = t == null ? "" : "" + t;
  if (n && (r = r ? r + " " + n : n), a) {
    for (var s of Object.keys(a))
      if (a[s])
        r = r ? r + " " + s : s;
      else if (r.length)
        for (var o = s.length, l = 0; (l = r.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || li.includes(r[l - 1])) && (i === r.length || li.includes(r[i])) ? r = (l === 0 ? "" : r.substring(0, l)) + r.substring(i + 1) : l = i;
        }
  }
  return r === "" ? null : r;
}
function ii(t, n = !1) {
  var a = n ? " !important;" : ";", r = "";
  for (var s of Object.keys(t)) {
    var o = t[s];
    o != null && o !== "" && (r += " " + s + ": " + o + a);
  }
  return r;
}
function kf(t, n) {
  if (n) {
    var a = "", r, s;
    return Array.isArray(n) ? (r = n[0], s = n[1]) : r = n, r && (a += ii(r)), s && (a += ii(s, !0)), a = a.trim(), a === "" ? null : a;
  }
  return String(t);
}
function Ue(t, n, a, r, s, o) {
  var l = (
    /** @type {any} */
    t[tl]
  );
  if (l !== a || l === void 0) {
    var i = xf(a, r, o);
    i == null ? t.removeAttribute("class") : n ? t.className = i : t.setAttribute("class", i), t[tl] = a;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && t.classList.toggle(c, u);
    }
  return o;
}
function No(t, n = {}, a, r) {
  for (var s in a) {
    var o = a[s];
    n[s] !== o && (a[s] == null ? t.style.removeProperty(s) : t.style.setProperty(s, o, r));
  }
}
function Nt(t, n, a, r) {
  var s = (
    /** @type {any} */
    t[nl]
  );
  if (s !== n) {
    var o = kf(n, r);
    o == null ? t.removeAttribute("style") : t.style.cssText = o, t[nl] = n;
  } else r && (Array.isArray(r) ? (No(t, a?.[0], r[0]), No(t, a?.[1], r[1], "important")) : No(t, a, r));
  return r;
}
function fs(t, n, a = !1) {
  if (t.multiple) {
    if (n == null)
      return;
    if (!wo(n))
      return wd();
    for (var r of t.options)
      r.selected = n.includes(ci(r));
    return;
  }
  for (r of t.options) {
    var s = ci(r);
    if (Yd(s, n)) {
      r.selected = !0;
      return;
    }
  }
  (!a || n !== void 0) && (t.selectedIndex = -1);
}
function Ys(t) {
  var n = new MutationObserver(() => {
    "__value" in t && fs(t, t.__value);
  });
  n.observe(t, {
    // Listen to option element changes
    childList: !0,
    subtree: !0,
    // because of <optgroup>
    // Listen to option element value attribute changes
    // (doesn't get notified of select value changes,
    // because that property is not reflected as an attribute)
    attributes: !0,
    attributeFilter: ["value"]
  }), Ts(() => {
    n.disconnect();
  });
}
function ci(t) {
  return "__value" in t ? t.__value : t.value;
}
const Sf = Symbol("is custom element"), Mf = Symbol("is html"), Ef = Vu ? "progress" : "PROGRESS";
function ya(t, n) {
  var a = zl(t);
  a.value === (a.value = // treat null and undefined the same for the initial value
  n ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  t.value === n && (n !== 0 || t.nodeName !== Ef) || (t.value = n ?? "");
}
function Tf(t, n) {
  var a = zl(t);
  a.checked !== (a.checked = // treat null and undefined the same for the initial value
  n ?? void 0) && (t.checked = n);
}
function fe(t, n, a, r) {
  var s = zl(t);
  s[n] !== (s[n] = a) && (n === "loading" && (t[Gu] = a), a == null ? t.removeAttribute(n) : typeof a != "string" && Af(t).includes(n) ? t[n] = a : t.setAttribute(n, a));
}
function zl(t) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    t[gc] ??= {
      [Sf]: t.nodeName.includes("-"),
      [Mf]: t.namespaceURI === bd
    }
  );
}
var ui = /* @__PURE__ */ new Map();
function Af(t) {
  var n = t.getAttribute("is") || t.nodeName, a = ui.get(n);
  if (a) return a;
  ui.set(n, a = []);
  for (var r, s = t, o = Element.prototype; o !== s; ) {
    r = Bu(s);
    for (var l in r)
      r[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && a.push(l);
    s = yl(s);
  }
  return a;
}
function ys(t, n, a = n) {
  var r = /* @__PURE__ */ new WeakSet();
  Rd(t, "input", async (s) => {
    var o = s ? t.defaultValue : t.value;
    if (o = Io(t) ? Do(o) : o, a(o), At !== null && r.add(At), await qa(), o !== (o = n())) {
      var l = t.selectionStart, i = t.selectionEnd, c = t.value.length;
      if (t.value = o ?? "", i !== null) {
        var u = t.value.length;
        l === i && i === c && u > c ? (t.selectionStart = u, t.selectionEnd = u) : (t.selectionStart = l, t.selectionEnd = Math.min(i, u));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  en(n) == null && t.value && (a(Io(t) ? Do(t.value) : t.value), At !== null && r.add(At)), ko(() => {
    var s = n();
    if (t === document.activeElement) {
      var o = (
        /** @type {Batch} */
        At
      );
      if (r.has(o))
        return;
    }
    Io(t) && s === Do(t.value) || t.type === "date" && !s && !t.value || s !== t.value && (t.value = s ?? "");
  });
}
function Io(t) {
  var n = t.type;
  return n === "number" || n === "range";
}
function Do(t) {
  return t === "" ? null : +t;
}
class Cl {
  /** */
  #e = /* @__PURE__ */ new WeakMap();
  /** @type {ResizeObserver | undefined} */
  #n;
  /** @type {ResizeObserverOptions} */
  #t;
  /** @static */
  static entries = /* @__PURE__ */ new WeakMap();
  /** @param {ResizeObserverOptions} options */
  constructor(n) {
    this.#t = n;
  }
  /**
   * @param {Element} element
   * @param {(entry: ResizeObserverEntry) => any} listener
   */
  observe(n, a) {
    var r = this.#e.get(n) || /* @__PURE__ */ new Set();
    return r.add(a), this.#e.set(n, r), this.#l().observe(n, this.#t), () => {
      var s = this.#e.get(n);
      s.delete(a), s.size === 0 && (this.#e.delete(n), this.#n.unobserve(n));
    };
  }
  #l() {
    return this.#n ?? (this.#n = new ResizeObserver(
      /** @param {any} entries */
      (n) => {
        for (var a of n) {
          Cl.entries.set(a.target, a);
          for (var r of this.#e.get(a.target) || [])
            r(a);
        }
      }
    ));
  }
}
var Rf = /* @__PURE__ */ new Cl({
  box: "border-box"
});
function Ya(t, n, a) {
  var r = Rf.observe(t, () => a(t[n]));
  jr(() => (en(() => a(t[n])), r));
}
function Fo(t, n) {
  return t === n || t?.[rr] === n;
}
function mn(t = {}, n, a, r) {
  var s = (
    /** @type {ComponentContext} */
    pn.r
  ), o = (
    /** @type {Effect} */
    Rt
  );
  return jr(() => {
    var l, i;
    return ko(() => {
      l = i, i = [], en(() => {
        Fo(a(...i), t) || (n(t, ...i), l && Fo(a(...l), t) && n(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & el; )
        c = c.parent;
      const u = () => {
        i && Fo(a(...i), t) && n(null, ...i);
      }, d = c.teardown;
      c.teardown = () => {
        u(), d?.();
      };
    };
  }), t;
}
function Pf(t, n, a = n) {
  var r = t === "x", s = () => da(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), a(window[r ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  ko(() => {
    var u = n();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), jr(s), Ts(() => {
    removeEventListener("scroll", s);
  });
}
function ru(t, n) {
  Ad(window, ["resize"], () => da(() => n(window[t])));
}
function le(t, n, a, r) {
  var s = !0, o = (a & fd) !== 0, l = (a & vd) !== 0, i = (
    /** @type {V} */
    r
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ bs(
    /** @type {() => V} */
    r
  ), e(u)) : (c && (c = !1, i = l ? en(
    /** @type {() => V} */
    r
  ) : (
    /** @type {V} */
    r
  )), i);
  let h;
  if (o) {
    var v = rr in t || Ku in t;
    h = Er(t, n)?.set ?? (v && n in t ? (P) => t[n] = P : void 0);
  }
  var p, S = !1;
  o ? [p, S] = Ed(() => (
    /** @type {V} */
    t[n]
  )) : p = /** @type {V} */
  t[n], p === void 0 && r !== void 0 && (p = d(), h && (td(), h(p)));
  var m;
  if (m = () => {
    var P = (
      /** @type {V} */
      t[n]
    );
    return P === void 0 ? d() : (c = !0, P);
  }, (a & dd) === 0)
    return m;
  if (h) {
    var _ = t.$$legacy;
    return (
      /** @type {() => V} */
      (function(P, z) {
        return arguments.length > 0 ? ((!z || _ || S) && h(z ? m() : P), P) : m();
      })
    );
  }
  var M = !1, y = ((a & ud) !== 0 ? bs : Ms)(() => (M = !1, m()));
  o && e(y);
  var E = (
    /** @type {Effect} */
    Rt
  );
  return (
    /** @type {() => V} */
    (function(P, z) {
      if (arguments.length > 0) {
        const L = z ? e(y) : o ? Pt(P) : P;
        return x(y, L), M = !0, i !== void 0 && (i = L), P;
      }
      return Ra && M || (E.f & Nn) !== 0 ? y.v : e(y);
    })
  );
}
function cn(t) {
  pn === null && pc(), zt(() => {
    const n = en(t);
    if (typeof n == "function") return (
      /** @type {() => void} */
      n
    );
  });
}
function zf(t) {
  pn === null && pc(), cn(() => () => en(t));
}
const Cf = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Cf);
const Qs = [768, 1536], Of = 0.9, fn = globalThis.document?.documentElement.dataset.hosted !== void 0, su = /* @__PURE__ */ new Set();
function Lf(t = []) {
  for (const n of t) su.add(n);
}
const Ol = (t, n) => `/${t}/${n}.webp${su.has(n) ? "?hidden" : ""}`, Sr = (t, n = fn) => n ? `/p/384/${t}` : Ol("t", t), di = (t, n = fn) => n ? `/p/160/${t}` : Ol("t", t), Qa = (t) => Qs.find((n) => t * Of <= n) ?? Qs[Qs.length - 1], co = (t, n = 1 / 0, a = fn) => a ? `/p/${Qa(n)}/${t}` : Ol(Qa(n) === Qs[0] ? "m" : "d", t);
function Nf(t) {
  const n = new URLSearchParams();
  for (const [r, s] of Object.entries(t))
    if (s != null)
      if (Array.isArray(s))
        for (const o of s) n.append(r, String(o));
      else
        n.set(r, String(s));
  const a = n.toString();
  return a ? "?" + a : "";
}
async function On(t, n = {}) {
  const a = await fetch(t + Nf(n));
  if (a.status === 401 && location.replace("/login"), !a.ok) {
    const s = await a.json().catch(() => ({}));
    throw new Error(`${t} ${a.status}${s.error ? " (" + s.error + ")" : ""}`);
  }
  const r = await a.json();
  return Array.isArray(r.hidden) && Lf(r.hidden), r;
}
async function ga(t, n) {
  const a = await fetch(t, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(n)
  });
  if (a.status === 204) return null;
  const r = await a.json().catch(() => ({}));
  if (!a.ok)
    throw new Error(`${t} ${a.status}${r.error ? " (" + r.error + ")" : ""}`);
  return r;
}
function fi(t) {
  return t ? {
    column: t.column,
    op: t.op,
    value: Array.isArray(t.value) ? t.value.join(",") : t.value,
    decision: t.decision
  } : {};
}
const It = {
  // --- reads
  photos: (t) => On("/api/photos", t),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => On("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (t) => On("/api/day", t),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (t, n) => On("/api/triage/counts", { ...fi(t), at: n }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => On("/api/triage/files"),
  screen: (t, n = {}) => On("/api/triage/screen", { name: t, ...n }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (t) => On("/api/triage/tree", { path: t }),
  page: (t, n, a = 500) => On("/api/triage/page", { ...fi(t), limit: a, ...n || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => On("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (t, n) => ga("/api/triage/rules/add", { ...t, at: n }),
  deleteRule: (t) => ga("/api/triage/rules/delete", { id: t }),
  moveRule: (t, n) => ga("/api/triage/rules/move", { id: t, at: n }),
  override: (t, n) => ga("/api/triage/override", { sha256: t, decision: n }),
  // Everybody named and the groups nobody has, one of them's faces, and the owner's answer.
  people: () => On("/api/people"),
  faces: (t) => On("/api/people/faces", t),
  name: (t) => ga("/api/people", t),
  // What was triaged out, a page at a time, and which of it Claude may never look at.
  out: (t) => On("/api/out", t),
  hide: (t, n) => ga("/api/out", { photos: t, hidden: n }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (t) => ga("/api/stack", t),
  // The hosted site's. Its answer has the browser drop every picture it kept.
  signOut: async () => {
    const t = document.documentElement;
    t.classList.add("leaving");
    try {
      const n = await fetch("/logout", { method: "POST" });
      if (!n.ok) throw new Error(`/logout ${n.status}`);
      location.replace("/login");
    } catch (n) {
      throw t.classList.remove("leaving"), n;
    }
  },
  // --- the two surfaces that leave the process
  revealPhoto: (t) => ga("/api/reveal", { id: t }),
  revealOrigin: (t) => ga("/api/reveal", { origin: t }),
  // Enqueue the snapshot-and-rebuild job. 202 is "started" and 409 is "already
  // running" or "this server may not"; all three carry the same status
  // document, so this returns the body rather than throwing and the popup reads
  // `state` and `error` off it. Anything else is a real failure and throws.
  rebuild: async () => {
    const t = await fetch("/api/triage/rebuild", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{}"
    }), n = await t.json().catch(() => ({}));
    if (t.status !== 202 && t.status !== 409)
      throw new Error(`/api/triage/rebuild ${t.status}`);
    return n;
  },
  rebuildStatus: () => On("/api/triage/rebuild")
};
function If() {
  let t = 0, n = 0;
  return async function(r) {
    const s = ++t, o = await r();
    return s <= n ? { stale: !0, value: void 0 } : (n = s, { stale: !1, value: o });
  };
}
function ou(t, n) {
  let a = 0;
  const r = (...s) => {
    clearTimeout(a), a = setTimeout(() => t(...s), n);
  };
  return r.cancel = () => clearTimeout(a), r.now = (...s) => {
    clearTimeout(a), t(...s);
  }, r;
}
const vi = ["B", "KB", "MB", "GB", "TB"];
function In(t) {
  let n = Number(t) || 0, a = 0;
  for (; n >= 1e3 && a < vi.length - 1; )
    n /= 1e3, a++;
  return `${n < 10 && a > 0 ? n.toFixed(2) : Math.round(n).toLocaleString()} ${vi[a]}`;
}
function gt(t) {
  return (Number(t) || 0).toLocaleString();
}
const [Df, Ff] = (
  /** @type {const} */
  ["long", "short"].map(
    (t) => new Intl.DateTimeFormat(void 0, { weekday: t, day: "numeric", month: t, year: "numeric" })
  )
);
function Ma(t, n = "long") {
  return (n === "long" ? Df : Ff).format(Eo(t));
}
const jf = new Intl.DateTimeFormat(void 0, { month: "long" }), Ll = new Intl.DateTimeFormat(void 0, { month: "short" }), Bf = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), lu = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function Eo(t) {
  const [n, a, r] = t.split("-").map(Number);
  return new Date(n, a - 1, r);
}
function Hf(t) {
  return t ? { name: Ll.format(Eo(t)), year: t.slice(0, 4) } : { name: "No date", year: "" };
}
function qf(t, n) {
  if (!t) return { month: "No date", year: "", date: "", weekday: "" };
  const a = Eo(t);
  return {
    month: Ll.format(a),
    year: n ? t.slice(0, 4) : "",
    date: String(a.getDate()),
    weekday: lu.format(a)
  };
}
function Yf(t, n, a) {
  if (!t) return [["No date", ""]];
  const r = Eo(t), s = t.slice(0, 4), o = Bf.format(r), l = lu.format(r);
  return n && a >= 164 ? [[(a >= 202 ? jf : Ll).format(r), s], [String(r.getDate()), l]] : a < 112 ? [[o, ""]] : [[o, n ? s : l]];
}
const Nl = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], iu = "photos.days";
function Uf() {
  const t = localStorage.getItem(iu);
  return Nl.some(({ value: n }) => n === t) ? t : "above";
}
function Wf(t) {
  return localStorage.setItem(iu, t), t;
}
async function pa(t, n) {
  let a;
  try {
    a = await fetch(`/api/import${t}`, n === void 0 ? {} : {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(n)
    });
  } catch {
    throw new Error("The photo library is not answering. Is it still running?");
  }
  const r = await a.json().catch(() => ({}));
  if (!a.ok) throw new Error(r.error ?? `Something went wrong (${a.status}).`);
  return r;
}
const hi = 2e3, jn = {
  status: () => pa(""),
  drives: () => pa("/drives"),
  shots: () => pa("/shots"),
  pick: () => pa("/pick", {}),
  scan: (t) => pa("/scan", t === void 0 ? {} : { source: t }),
  add: () => pa("/add", {}),
  stop: () => pa("/stop", {}),
  drop: () => pa("/drop", {}),
  choose: async (t, n) => {
    for (let a = 0; a < n.length; a += hi)
      await pa("/choose", { [t]: n.slice(a, a + hi) });
  }
}, ul = (t) => `/api/import/t/${t.s}.webp`, Kf = (t) => `/api/import/p/${t.s}.webp`, Gf = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, uo = (t) => Gf[t.hint], cu = (t) => t.t && t.sure ? t.t.slice(0, 10) : "", dl = (t) => t ? Ma(t) : "No reliable date";
function Vf(t) {
  if (t == null) return "";
  if (t < 60) return "less than a minute left";
  const n = Math.round(t / 60);
  return n < 60 ? `about ${n} min left` : `about ${Math.floor(n / 60)} h ${n % 60} min left`;
}
function To(t, n = 46) {
  if (t.length <= n) return t;
  const a = t.split("\\");
  let r = a.pop();
  for (; a.length > 1 && `${a[0]}\\…\\${a.at(-1)}\\${r}`.length <= n; )
    r = `${a.pop()}\\${r}`;
  return `${a[0]}\\…\\${r}`;
}
const fl = (t, n, a = n + "s") => `${gt(t)} ${t === 1 ? n : a}`, vl = (t, n) => [t && fl(t, "photo"), n && fl(n, "video")].filter(Boolean).join(" and "), hl = "http://www.w3.org/2000/svg", $a = {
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
}, xa = {
  ...$a,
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
}, Xf = [
  { dark: "tint", light: "tintLight", base: $a },
  { dark: "sheet", light: "sheetLight", base: xa },
  { dark: "control", light: "controlLight", base: xa },
  { dark: "ink", light: "inkLight", base: xa },
  { dark: "tally", light: "tallyLight", base: xa },
  { dark: "tallyInk", light: "tallyInkLight", base: xa }
], gl = /* @__PURE__ */ new Set();
let Hn = { ...xa };
function Zf() {
  return Hn;
}
function jo(t) {
  Hn = $f(t), Il();
  for (const n of gl) n(Hn);
  return Hn;
}
function Jf(t) {
  return gl.add(t), () => gl.delete(t);
}
function vs(t, n) {
  const a = typeof t == "number" ? t : Number.parseFloat(t);
  return Number.isFinite(a) ? a : n;
}
function Qf(t, n) {
  return !t || typeof t != "object" ? { ...n } : {
    r: vn(vs(t.r, n.r), 0, 255),
    g: vn(vs(t.g, n.g), 0, 255),
    b: vn(vs(t.b, n.b), 0, 255),
    a: vn(vs(t.a, n.a), 0, 1)
  };
}
function $f(t) {
  const n = t && typeof t == "object" ? t : {}, a = {};
  for (const [r, s] of Object.entries(xa))
    typeof s == "boolean" ? a[r] = n[r] === void 0 ? s : !!n[r] : typeof s == "object" ? a[r] = Qf(n[r], s) : a[r] = vs(n[r], s);
  return a;
}
function Dn({ r: t, g: n, b: a, a: r }) {
  return `rgba(${Math.round(t)}, ${Math.round(n)}, ${Math.round(a)}, ${Jt(r, 3)})`;
}
function Jt(t, n = 2) {
  const a = 10 ** n;
  return Math.round(t * a) / a;
}
function gi(t, n) {
  const a = 0.4 + vn(t, 0, 100) / 100 * 5;
  return { width: a, blur: a * (1 - vn(n, 0, 100) / 100) };
}
function pi(t, n) {
  const a = (t - Math.PI / 4 + n.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (a > Math.PI * 1.5 && a < Math.PI * 3.5 || a < Math.PI * -0.5 ? vn(n.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(a) * 0.5) * s * Math.max(n.glareFactor, 0) / 100;
  return vn(o ** (0.1 + vn(n.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const ev = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function tv(t, n, a) {
  const r = vn(a.shapeRoundness, 2, 7), s = t / 2, o = n / 2, l = Math.min(a.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let p = 0; p <= u; p++) {
    const S = p / u * (Math.PI / 2);
    d.push([l * Math.cos(S) ** (2 / r), l * Math.sin(S) ** (2 / r)]);
  }
  const h = [], v = (p, S, m, _) => {
    let M = Math.atan2(p, -S);
    M < 0 && (M += Math.PI * 2);
    let y = Math.atan2(_, m);
    y < 0 && (y += Math.PI * 2);
    const E = Jt(pi(y, a), 3);
    h.push(`rgba(255, 255, 255, ${E}) ${Jt(M / (Math.PI * 2) * 100, 2)}%`);
  };
  v(0, -o, 0, 1);
  for (const [p, S, m] of ev)
    for (let _ = 0; _ <= u; _++) {
      const [M, y] = d[m ? u - _ : _];
      v(p * (i + M), S * (c + y), p * M ** (r - 1), -S * y ** (r - 1));
    }
  return h.push(`rgba(255, 255, 255, ${Jt(pi(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${h.join(", ")})`;
}
function Il() {
  const t = Hn, n = document.documentElement.style, a = gi(t.refFresnelRange, t.refFresnelHardness), r = gi(t.glareRange, t.glareHardness);
  n.setProperty("--glass-blur", `${Jt(t.blurRadius)}px`), n.setProperty("--glass-saturate", `${Jt(Math.max(t.saturation, 0))}%`), n.setProperty("--glass-tint-dark", Dn(t.tint)), n.setProperty("--glass-tint-light", Dn(t.tintLight)), n.setProperty("--glass-tint-sheet-dark", Dn(t.sheet)), n.setProperty("--glass-tint-sheet-light", Dn(t.sheetLight)), n.setProperty("--glass-ctl-dark", Dn(t.control)), n.setProperty("--glass-ctl-light", Dn(t.controlLight)), n.setProperty("--glass-text-dark", Dn(t.ink)), n.setProperty("--glass-text-light", Dn(t.inkLight)), n.setProperty("--glass-tint-tally-dark", Dn(t.tally)), n.setProperty("--glass-tint-tally-light", Dn(t.tallyLight)), n.setProperty("--glass-text-tally-dark", Dn(t.tallyInk)), n.setProperty("--glass-text-tally-light", Dn(t.tallyInkLight)), n.setProperty("--glass-tally-h", `${Jt(Math.max(t.tallyHeight, 0))}px`), n.setProperty("--header-top", `${Jt(Math.max(t.headerTop, 0))}px`), n.setProperty("--header-side", `${Jt(Math.max(t.headerSide, 0))}px`), n.setProperty("--page-top", `${Jt(Math.max(t.pageTop, 0))}px`), n.setProperty(
    "--glass-shadow-geometry",
    `${Jt(t.shadowX)}px ${Jt(-t.shadowY)}px ${Jt(t.shadowExpand)}px`
  ), n.setProperty(
    "--glass-shadow-alpha",
    String(Jt(vn(t.shadowFactor, 0, 100) / 100, 3))
  ), n.setProperty("--glass-radius", `${Jt(t.shapeRadius, 1)}px`), n.setProperty("--glass-roundness", String(Jt(Math.log2(vn(t.shapeRoundness, 2, 7)), 3))), n.setProperty("--glass-fresnel-w", `${Jt(a.width)}px`), n.setProperty("--glass-fresnel-blur", `${Jt(a.blur)}px`), n.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Jt(vn(t.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), n.setProperty("--glass-glare-w", `${Jt(r.width)}px`), n.setProperty("--glass-glare-blur", `${Jt(r.blur)}px`);
}
function vn(t, n, a) {
  return t < n ? n : t > a ? a : t;
}
function nv(t, n, a, r, s, o) {
  const l = Math.abs(t) - a + s, i = Math.abs(n) - r + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const av = 0.75;
function rv(t, n, a) {
  const r = t / 2, s = n / 2, o = vn(a.shapeRoundness, 2, 7), l = Math.min(a.shapeRadius, Math.min(t, n) / 2), i = Math.max(1, Math.min(a.refThickness, Math.min(t, n) / 2.5)), c = Math.max(1.0001, a.refFactor), u = (v, p) => nv(v - r, p - s, r, s, l, o), d = 256, h = new Float32Array(d + 1);
  for (let v = 0; v <= d; v++) {
    const p = 1 - v / d, S = Math.asin(vn(p * p, 0, 1)), m = Math.asin(vn(Math.sin(S) / c, 0, 1));
    h[v] = Math.tan(S - m) * i;
  }
  return (v, p) => {
    const S = Math.max(-u(v, p), av);
    if (S >= i) return null;
    const m = h[Math.round(S / i * d)];
    if (m === 0) return null;
    const _ = 0.75, M = u(v + _, p) - u(v - _, p), y = u(v, p + _) - u(v, p - _), E = Math.hypot(M, y);
    if (E === 0) return null;
    const P = -m / E;
    return { dx: M * P, dy: y * P };
  };
}
function sv(t, n, a, r) {
  const s = Math.round(t * a), o = Math.round(n * a), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, h = new Float32Array(d), v = new Float32Array(d);
  let p = 0;
  for (let m = 0; m < o; m++)
    for (let _ = 0; _ < s; _++) {
      const M = r((_ + 0.5) / a, (m + 0.5) / a);
      if (!M) continue;
      const y = m * s + _;
      h[y] = M.dx, v[y] = M.dy;
      const E = Math.hypot(M.dx, M.dy);
      E > p && (p = E);
    }
  const S = p > 0 ? 127 / p : 0;
  for (let m = 0; m < d; m++) {
    const _ = m * 4;
    u[_] = 128 + vn(Math.round(h[m] * S), -127, 127), u[_ + 1] = 128 + vn(Math.round(v[m] * S), -127, 127), u[_ + 2] = 128, u[_ + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: p * 2 };
}
const Bo = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function Ho(t, n, a) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Jt(t, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${n}" result="${a}"/>`;
}
const ov = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let _r = null, lv = 0;
function iv() {
  if (_r) return _r;
  const t = document.createElementNS(hl, "svg");
  return t.setAttribute("aria-hidden", "true"), t.setAttribute("width", "0"), t.setAttribute("height", "0"), t.classList.add("glass-defs"), _r = document.createElementNS(hl, "defs"), t.appendChild(_r), document.body.appendChild(t), _r.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${ov}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, _r;
}
function an(t) {
  const n = `glass-refract-${++lv}`, a = document.createElementNS(hl, "filter");
  a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("filterUnits", "userSpaceOnUse"), iv().appendChild(a);
  let r = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  const h = matchMedia("(pointer: coarse)").matches;
  function v() {
    t.style.setProperty("--glass-pre", Hn.blurEdge ? "" : d), t.style.setProperty("--glass-post", Hn.blurEdge ? d : "");
  }
  function p() {
    const z = getComputedStyle(t), L = z.borderTopLeftRadius, B = Number.parseFloat(z.getPropertyValue("--glass-roundness"));
    return {
      ...Hn,
      shapeRadius: L.endsWith("px") ? Number.parseFloat(L) : Hn.shapeRadius,
      shapeRoundness: B ? 2 ** B : Hn.shapeRoundness
    };
  }
  function S() {
    r < 2 || s < 2 || t.style.setProperty("--glass-glare", tv(r, s, p()));
  }
  function m() {
    if (r < 2 || s < 2) return;
    const z = p(), L = sv(r, s, o, rv(r, s, z)), B = z.refDispersion * 2 / 100;
    a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(r)), a.setAttribute("height", String(s)), a.innerHTML = `<feImage x="0" y="0" width="${r}" height="${s}" preserveAspectRatio="none" href="${L.url}" result="map"/>` + Ho(L.scale * (1 + B), Bo[0], "r") + Ho(L.scale, Bo[1], "g") + Ho(L.scale * (1 - B), Bo[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', a.id = `${n}-${++l}`, d = `url(#${a.id})`, v();
    const q = getComputedStyle(t).backdropFilter.includes("url(");
    q || (d = "", v()), t.classList.toggle("bends", q), u = c.map((Y) => Hn[Y]).join(" ");
  }
  function _() {
    h || i || (i = requestAnimationFrame(() => {
      i = 0, m();
    }));
  }
  const M = new ResizeObserver(([z]) => {
    const L = z.borderBoxSize?.[0], B = L ? { w: Math.round(L.inlineSize), h: Math.round(L.blockSize) } : { w: Math.round(z.contentRect.width), h: Math.round(z.contentRect.height) };
    B.w === r && B.h === s || (r = B.w, s = B.h, S(), _());
  });
  M.observe(t);
  let y = null;
  function E() {
    y?.removeEventListener("change", E), o = devicePixelRatio, y = matchMedia(`(resolution: ${o}dppx)`), y.addEventListener("change", E), _();
  }
  E();
  const P = Jf(() => {
    S(), c.map((z) => Hn[z]).join(" ") !== u ? _() : v();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), P(), M.disconnect(), y.removeEventListener("change", E), a.remove(), t.classList.remove("bends"), t.style.removeProperty("--glass-pre"), t.style.removeProperty("--glass-post"), t.style.removeProperty("--glass-glare");
    }
  };
}
var cv = /* @__PURE__ */ T('<h2 class="svelte-6fjrsh"> </h2>'), uv = /* @__PURE__ */ T("<section><!> <!></section>");
function Dl(t, n) {
  let a = le(n, "title", 3, ""), r = le(n, "middle", 3, !1);
  var s = uv();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = cv(), h = f(d);
      D(() => F(h, a())), k(u, d);
    };
    $(l, (u) => {
      a() && u(i);
    });
  }
  var c = g(l, 2);
  Rs(c, () => n.children), nn(s, (u) => an?.(u)), D(() => o = Ue(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: r() })), k(t, s);
}
var dv = /* @__PURE__ */ T('<span class="where svelte-7wjaef"> </span>'), fv = /* @__PURE__ */ zn('<path d="m15 25 6.5 6.5L34 18"></path>'), vv = /* @__PURE__ */ zn('<path d="M24 14v13M24 33.5v.1"></path>'), hv = /* @__PURE__ */ T(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), gv = /* @__PURE__ */ T(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), pv = /* @__PURE__ */ T('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), mv = /* @__PURE__ */ T('<li class="dim svelte-7wjaef"> </li>'), bv = /* @__PURE__ */ T('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), _v = /* @__PURE__ */ T('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), wv = /* @__PURE__ */ T('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function yv(t, n) {
  Mt(n, !0);
  const a = (i) => {
    var c = dv(), u = f(c);
    D(
      (d) => {
        fe(c, "title", n.batch.source), F(u, d);
      },
      [() => To(n.batch.source)]
    ), k(i, c);
  }, r = /* @__PURE__ */ W(() => n.batch.summary), s = /* @__PURE__ */ W(() => Object.values(e(r).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ W(() => Object.keys(e(r).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ W(() => [
    [
      "Added",
      vl(e(r).photos, e(r).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      e(r).bytes && In(e(r).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      e(r).discarded && gt(e(r).discarded)
    ],
    [
      "Already in the library",
      e(r).library && gt(e(r).library)
    ],
    [
      "Turned down before",
      e(r).turned_down && gt(e(r).turned_down)
    ],
    [
      "Repeats of another here",
      e(r).repeats && gt(e(r).repeats)
    ],
    [
      `Not photos or videos (${e(o)})`,
      e(s) && gt(e(s))
    ]
  ].filter((i) => i[1]));
  Dl(t, {
    middle: !0,
    children: (i, c) => {
      var u = wv(), d = Ke(u);
      let h;
      var v = g(f(d));
      {
        var p = (q) => {
          var Y = fv();
          k(q, Y);
        }, S = (q) => {
          var Y = vv();
          k(q, Y);
        };
        $(v, (q) => {
          e(r).complete ? q(p) : q(S, -1);
        });
      }
      var m = g(d, 2);
      {
        var _ = (q) => {
          var Y = hv(), R = g(Ke(Y), 2), N = g(f(R));
          a(N), k(q, Y);
        }, M = (q) => {
          var Y = gv(), R = g(Ke(Y), 2), N = f(R);
          a(N), k(q, Y);
        }, y = (q) => {
          var Y = bv(), R = g(Ke(Y), 2), N = f(R), I = g(N);
          a(I);
          var V = g(I), H = g(R, 2), he = f(H);
          bt(he, 17, () => e(r).problems, (K) => K.name + K.why, (K, ye) => {
            var ge = pv(), ve = f(ge), ce = f(ve), se = g(ve, 2), xe = f(se);
            D(() => {
              F(ce, e(ye).name), F(xe, e(ye).why);
            }), k(K, ge);
          });
          var Q = g(he, 2);
          {
            var X = (K) => {
              var ye = mv(), ge = f(ye);
              D((ve) => F(ge, `and ${ve ?? ""} more`), [
                () => gt(e(r).problem_count - e(r).problems.length)
              ]), k(K, ye);
            };
            $(Q, (K) => {
              e(r).problem_count > e(r).problems.length && K(X);
            });
          }
          D(
            (K) => {
              F(N, `${K ?? ""} in `), F(V, ` ${e(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => fl(e(r).problem_count, "file")]
          ), k(q, Y);
        };
        $(m, (q) => {
          e(r).complete ? q(_) : e(r).checked ? q(y, -1) : q(M, 1);
        });
      }
      var E = g(m, 2);
      bt(E, 21, () => e(l), ([q, Y]) => q, (q, Y) => {
        var R = /* @__PURE__ */ W(() => ar(e(Y), 2));
        let N = () => e(R)[0], I = () => e(R)[1];
        var V = _v(), H = f(V), he = f(H), Q = g(H), X = f(Q);
        D(() => {
          F(he, N()), F(X, I());
        }), k(q, V);
      });
      var P = g(E, 2), z = f(P), L = g(z, 2), B = f(L);
      D(() => {
        h = Ue(d, 0, "mark svelte-7wjaef", null, h, { bad: !e(r).complete }), F(B, e(r).photos || e(r).videos ? "See them in the library" : "Go to the library");
      }), te("click", z, function(...q) {
        n.onread?.apply(this, q);
      }), te("click", L, () => {
        n.onread(), location.assign("/");
      }), k(i, u);
    },
    $$slots: { default: !0 }
  }), Et();
}
Ct(["click"]);
const xv = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function Fl(t) {
  const n = (
    /** @type {HTMLElement} */
    t.target
  ), a = (
    /** @type {HTMLElement} */
    t.currentTarget
  );
  if (n instanceof HTMLInputElement && t.key !== "ArrowDown") return;
  const s = n.closest("[data-col]") ?? a.querySelector("[data-col]");
  if (!s) return;
  const o = os(s), l = o.indexOf(n);
  let i;
  if (t.key === "Home") i = o[0];
  else if (t.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = xv[t.key] ?? [];
    if (!c) return;
    const d = n.closest("[data-row]");
    if (d && c === "x") i = os(d)[os(d).indexOf(n) + u];
    else if (d) {
      const h = os(d);
      i = o[o.indexOf(u > 0 ? h[h.length - 1] : h[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const h = [...a.querySelectorAll("[data-col]")], v = h[h.indexOf(s) + u], p = v ? os(v) : [];
      i = p.find((S) => S.dataset.current === "true") ?? p[0];
    }
  }
  t.preventDefault(), i?.focus();
}
function os(t) {
  return [...t.querySelectorAll("[data-item]:not(:disabled)")];
}
function fo(t, { duration: n = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : n,
    css: (r) => {
      const s = (1 - r) ** 3;
      return `opacity: ${r}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function vo(t, { duration: n = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : n,
    css: (r) => `opacity: ${r}; transform: translateY(${8 * (1 - r) ** 3}px)`
  };
}
var kv = /* @__PURE__ */ T('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), Sv = /* @__PURE__ */ T('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function jl(t, n) {
  Mt(n, !0);
  let a = le(n, "items", 19, () => []), r = le(n, "onclose", 3, () => {
  }), s = /* @__PURE__ */ ae(null), o = /* @__PURE__ */ ae(0), l = /* @__PURE__ */ ae(0);
  zt(() => {
    x(o, Math.max(8, Math.min(n.x, document.documentElement.clientWidth - e(s).offsetWidth - 8)), !0), x(l, Math.max(8, Math.min(n.y, window.innerHeight - e(s).offsetHeight - 8)), !0);
  }), cn(() => {
    const d = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return e(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      e(s)?.contains(document.activeElement) && d?.focus({ preventScroll: !0 });
    };
  });
  function i(d) {
    r()(), d.run();
  }
  var c = Sv();
  kt("pointerdown", Vt, (d) => e(s) && !e(s).contains(d.target) && r()()), kt("scroll", Vt, () => r()()), kt("blur", Vt, () => r()()), kt("keydown", Vt, (d) => (d.key === "Escape" || d.key === "Tab") && r()());
  let u;
  bt(c, 21, a, (d) => d.label, (d, h) => {
    var v = kv(), p = f(v), S = f(p);
    D(() => F(S, e(h).label)), te("click", v, () => i(e(h))), k(d, v);
  }), mn(c, (d) => x(s, d), () => e(s)), nn(c, (d) => an?.(d)), D(() => u = Nt(c, "", u, { left: `${e(o) ?? ""}px`, top: `${e(l) ?? ""}px` })), te("keydown", c, function(...d) {
    Fl?.apply(this, d);
  }), te("contextmenu", c, (d) => d.preventDefault()), ta(1, c, () => fo, () => ({ duration: 140 })), ta(2, c, () => fo, () => ({ duration: 90 })), k(t, c), Et();
}
Ct(["keydown", "contextmenu", "click"]);
var Mv = /* @__PURE__ */ T('<button class="menu svelte-boz1c"> </button>'), Ev = /* @__PURE__ */ T('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function qo(t, n) {
  Mt(n, !0);
  let a = le(n, "no", 3, "Keep reviewing"), r = le(n, "lasting", 3, !1), s = /* @__PURE__ */ ae(void 0);
  zt(() => {
    e(s).showModal(), e(s).querySelector(r() ? "footer button" : "footer button:last-child").focus();
  });
  var o = Ev(), l = f(o), i = f(l), c = f(i), u = g(i, 2);
  Rs(u, () => n.children);
  var d = g(u, 2), h = f(d);
  {
    var v = (_) => {
      var M = Mv(), y = f(M);
      D(() => F(y, a())), te("click", M, function(...E) {
        n.onno?.apply(this, E);
      }), k(_, M);
    };
    $(h, (_) => {
      a() && _(v);
    });
  }
  var p = g(h, 2);
  let S;
  var m = f(p);
  nn(o, (_) => an?.(_)), mn(o, (_) => x(s, _), () => e(s)), D(() => {
    fe(o, "aria-label", n.title), F(c, n.title), S = Ue(p, 1, "menu svelte-boz1c", null, S, { go: !r(), lasting: r() }), F(m, n.yes);
  }), kt("cancel", o, (_) => {
    _.preventDefault(), n.onno();
  }), te("click", o, (_) => _.target === e(s) && n.onno()), te("keydown", o, (_) => _.stopPropagation()), te("click", p, function(..._) {
    n.onyes?.apply(this, _);
  }), k(t, o), Et();
}
Ct(["click", "keydown"]);
const Xa = 236, Tv = 300, Mr = 6, $s = 8, pl = 12, Av = 42, mi = 58, uu = (t) => t.w && t.h ? Math.min(Math.max(t.w / t.h, 0.5), 2.4) : 1;
function du(t) {
  const n = /* @__PURE__ */ new Map();
  return t.forEach((a, r) => {
    n.has(a.g) || n.set(a.g, { g: a.g, day: cu(a), items: [], twins: [] });
    const s = n.get(a.g);
    s.items.push({ index: r, w: a.w, h: a.h }), a.twin && !s.twins.some((o) => o.s === a.twin.s) && s.twins.push(a.twin);
  }), [...n.values()].map(({ twins: a, ...r }) => ({
    ...r,
    size: r.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...r.items, ...a.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function Rv(t, n) {
  const a = [];
  let r = 0, s = [];
  const o = () => {
    s.length && (r = bi(a, s, r, n)), s = [];
  }, l = du(t);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((h) => h.index ?? []));
    a.push({ day: i, top: r, height: mi, indices: u }), r += mi;
    for (const d of c) {
      const h = { unit: d, items: d.items, first: !0, last: !0 };
      if (Za([h], n) < Xa * 0.8) {
        o();
        const S = [[]];
        for (const _ of d.items)
          Za([{ unit: d, items: S.at(-1) }], n) <= Xa && S.push([]), S.at(-1).push(_);
        const m = Za([{ unit: d, items: S[0] }], n);
        S.forEach((_, M) => {
          const y = M === S.length - 1;
          r = bi(a, [{ unit: d, items: _, first: !M, last: y }], r, n, m);
        });
        continue;
      }
      const v = Za(s, n), p = Za([...s, h], n);
      s.length && p < Xa && Xa / p > v / Xa && o(), s.push(h), Za(s, n) <= Xa && o();
    }
    o();
  }
  return { rows: a, height: r };
}
const Ar = (t) => t.unit.items.length > 1;
function fu(t, n) {
  return Ar(t) || Ar(n) ? pl : Mr;
}
function Za(t, n) {
  let a = n, r = 0;
  return t.forEach((s, o) => {
    a -= Mr * (s.items.length - 1) + (Ar(s) ? $s * 2 : 0), o && (a -= fu(t[o - 1], s));
    for (const l of s.items) r += uu(l);
  }), r ? a / r : 1 / 0;
}
function bi(t, n, a, r, s = 0) {
  const o = Za(n, r), l = s ? Math.min(o, s) : o <= Tv ? o : Xa, i = Math.round(l), c = n.some(Ar), { first: u, last: d } = n[0], h = c && u ? Av : 0, v = d ? $s : Mr;
  c && t.at(-1)?.panels?.length === 0 && (a += pl - Mr);
  const p = [], S = [];
  let m = 0;
  n.forEach((M, y) => {
    y && (m += fu(n[y - 1], M));
    const E = Math.round(m);
    if (Ar(M) && (m += $s), M.items.forEach((P, z) => {
      z && (m += Mr);
      const L = Math.round(m);
      m += uu(P) * l, p.push({ index: P.index, twin: P.twin, x: L, y: h, w: Math.round(m) - L, h: i });
    }), Ar(M)) {
      m += $s;
      const { g: P, size: z } = M.unit, L = s ? r : Math.round(m) - E;
      S.push({ g: P, size: z, x: E, w: L, h: h + i + v, label: u, last: d });
    }
  });
  const _ = h + i + (c ? v : 0);
  return t.push({ top: a, height: _, tiles: p, panels: S }), a + _ + (c ? d ? pl : 0 : Mr);
}
function Pv(t, n, a) {
  const r = t.filter((c) => c.tiles).map((c) => c.tiles.filter((u) => u.index !== void 0)).filter((c) => c.length), s = r.findIndex((c) => c.some((u) => u.index === n));
  if (s < 0) return r[0]?.[0].index ?? null;
  if (a === "ArrowLeft" || a === "ArrowRight") {
    const c = r.flat(), u = c.findIndex((d) => d.index === n) + (a === "ArrowRight" ? 1 : -1);
    return c[u]?.index ?? n;
  }
  const o = r[s + (a === "ArrowDown" ? 1 : -1)];
  if (!o) return n;
  const l = r[s].find((c) => c.index === n), i = (c) => c.x + c.w / 2;
  return o.reduce(
    (c, u) => Math.abs(i(u) - i(l)) < Math.abs(i(c) - i(l)) ? u : c
  ).index;
}
function zv(t, n, a) {
  let r = n;
  for (; t[r]?.g === t[n].g; ) r += a;
  if (!t[r]) return n;
  for (; a < 0 && t[r - 1]?.g === t[r].g; ) r -= 1;
  return r;
}
function Yo(t) {
  return t.reduce((n, a) => (a.score ?? -1e9) > (n.score ?? -1e9) ? a : n);
}
const eo = {
  all: { label: "All", has: (t) => !t.old },
  alike: { label: "Look-alikes", has: (t, n) => !t.old && (n.get(t.g).length > 1 || t.twin) },
  check: { label: "Worth a check", has: (t) => !t.old && t.hint },
  discarded: { label: "Discarded", has: (t, n, a) => !t.old && !a[t.s] },
  old: { label: "Turned down before", has: (t) => t.old }
};
function vu(t) {
  const n = /* @__PURE__ */ new Map();
  for (const a of t)
    n.has(a.g) ? n.get(a.g).push(a) : n.set(a.g, [a]);
  return n;
}
const Cv = (t) => t.map((n) => n.old ? { ...n, g: `old ${n.g}` } : n);
function _i(t, n, a, r = vu(n)) {
  const s = n.filter((l) => eo[t].has(l, r, a)), o = du(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function Ov(t) {
  try {
    const n = atob(t), a = n.charCodeAt(0) | n.charCodeAt(1) << 8 | n.charCodeAt(2) << 16;
    if (n.length < 3) return null;
    const r = (a & 63) / 63, s = (a >> 6 & 63) / 31.5 - 1, o = (a >> 12 & 63) / 31.5 - 1, l = r - 2 / 3 * s, i = (3 * r - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function Bl(t) {
  try {
    const n = Uint8Array.from(atob(t), (I) => I.charCodeAt(0)), a = n[0] | n[1] << 8 | n[2] << 16, r = n[3] | n[4] << 8, s = (a & 63) / 63, o = (a >> 6 & 63) / 31.5 - 1, l = (a >> 12 & 63) / 31.5 - 1, i = (a >> 18 & 31) / 31, c = a >> 23, u = (r >> 3 & 63) / 63, d = (r >> 9 & 63) / 63, h = r >> 15, v = Math.max(3, h ? c ? 5 : 7 : r & 7), p = Math.max(3, h ? r & 7 : c ? 5 : 7);
    let S = c ? 6 : 5, m = 0;
    const _ = (I, V, H) => {
      const he = [];
      for (let Q = 0; Q < V; Q++)
        for (let X = Q ? 0 : 1; X * V < I * (V - Q); X++) {
          const K = n[S + (m >> 1)] >> ((m++ & 1) << 2) & 15;
          he.push((K / 7.5 - 1) * H);
        }
      return he;
    }, M = _(v, p, i), y = _(3, 3, u * 1.25), E = _(3, 3, d * 1.25), P = v / p, z = Math.max(1, Math.round(P > 1 ? 32 : 32 * P)), L = Math.max(1, Math.round(P > 1 ? 32 / P : 32)), B = document.createElement("canvas");
    B.width = z, B.height = L;
    const q = B.getContext("2d", { willReadFrequently: !0 }), Y = q.createImageData(z, L), R = [], N = [];
    for (let I = 0, V = 0; I < L; I++)
      for (let H = 0; H < z; H++, V += 4) {
        let he = s, Q = o, X = l;
        for (let ve = 0; ve < v; ve++) R[ve] = Math.cos(Math.PI / z * (H + 0.5) * ve);
        for (let ve = 0; ve < p; ve++) N[ve] = Math.cos(Math.PI / L * (I + 0.5) * ve);
        for (let ve = 0, ce = 0; ve < p; ve++)
          for (let se = ve ? 0 : 1; se * p < v * (p - ve); se++, ce++)
            he += M[ce] * R[se] * N[ve] * 2;
        for (let ve = 0, ce = 0; ve < 3; ve++)
          for (let se = ve ? 0 : 1; se < 3 - ve; se++, ce++) {
            const xe = R[se] * N[ve] * 2;
            Q += y[ce] * xe, X += E[ce] * xe;
          }
        const K = he - 2 / 3 * Q, ye = (3 * he - K + X) / 2, ge = ye - X;
        Y.data[V] = Math.max(0, Math.min(255, Math.round(255 * ye))), Y.data[V + 1] = Math.max(0, Math.min(255, Math.round(255 * ge))), Y.data[V + 2] = Math.max(0, Math.min(255, Math.round(255 * K))), Y.data[V + 3] = 255;
      }
    return q.putImageData(Y, 0, 0), B.toDataURL();
  } catch {
    return null;
  }
}
var Lv = /* @__PURE__ */ T("<span> </span>"), Nv = /* @__PURE__ */ T('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), Iv = /* @__PURE__ */ T('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function Dv(t, n) {
  Mt(n, !0);
  const a = /* @__PURE__ */ W(() => [
    n.best && "Best",
    uo(n.shot),
    n.shot.k === "video" && "Video",
    n.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var r = Iv();
  let s, o;
  var l = f(r), i = f(l), c = g(l, 2);
  bt(c, 20, () => e(a), (p) => p, (p, S) => {
    var m = Lv();
    let _;
    var M = f(m);
    D(
      (y) => {
        _ = Ue(m, 1, "svelte-1q5l86f", null, _, y), F(M, S);
      },
      [
        () => ({ best: S === "Best", hint: S === uo(n.shot) })
      ]
    ), k(p, m);
  });
  var u = g(c, 2), d = f(u);
  {
    var h = (p) => {
      var S = Wt("Discard");
      k(p, S);
    }, v = (p) => {
      var S = Nv(), m = Ke(S), _ = f(m);
      D(() => F(_, n.shot.old ? "Turned down before" : "Discarded")), k(p, S);
    };
    $(d, (p) => {
      n.kept ? p(h) : p(v, -1);
    });
  }
  D(
    (p, S) => {
      s = Ue(r, 1, "shot svelte-1q5l86f", null, s, { out: !n.kept, focused: n.focused }), fe(r, "data-shot", n.shot.s), fe(r, "data-at", n.box.index), o = Nt(r, "", o, p), fe(l, "aria-label", n.shot.files[0]), fe(i, "src", S), fe(u, "title", n.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${n.box.x ?? ""}px`,
        top: `${n.box.y ?? ""}px`,
        width: `${n.box.w ?? ""}px`,
        height: `${n.box.h ?? ""}px`,
        "background-image": n.shot.th ? `url(${Bl(n.shot.th)})` : null
      }),
      () => ul(n.shot)
    ]
  ), te("contextmenu", r, function(...p) {
    n.onmenu?.apply(this, p);
  }), te("click", l, function(...p) {
    n.onopen?.apply(this, p);
  }), te("click", u, function(...p) {
    n.onflip?.apply(this, p);
  }), k(t, r), Et();
}
Ct(["contextmenu", "click"]);
const hu = "photos.theme", gu = "dark";
function Hl() {
  return document.documentElement.dataset.theme === "light" ? "light" : gu;
}
function Fv() {
  const t = localStorage.getItem(hu), n = t === "dark" || t === "light" ? t : gu;
  return document.documentElement.dataset.theme = n, n;
}
function ql(t) {
  return document.documentElement.dataset.theme = t, localStorage.setItem(hu, t), t;
}
var jv = /* @__PURE__ */ zn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Bv = /* @__PURE__ */ zn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Hv = /* @__PURE__ */ T('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function ml(t, n) {
  Mt(n, !0);
  let a = /* @__PURE__ */ ae(Pt(Hl()));
  const r = /* @__PURE__ */ W(() => e(a) === "dark" ? "White background" : "Black background");
  var s = Hv(), o = f(s), l = f(o);
  {
    var i = (u) => {
      var d = jv();
      k(u, d);
    }, c = (u) => {
      var d = Bv();
      k(u, d);
    };
    $(l, (u) => {
      e(a) === "dark" ? u(i) : u(c, -1);
    });
  }
  D(() => {
    fe(s, "title", e(r)), fe(s, "aria-label", e(r));
  }), te("click", s, () => x(a, ql(e(a) === "dark" ? "light" : "dark"), !0)), k(t, s), Et();
}
Ct(["click"]);
var qv = /* @__PURE__ */ T('<h1 class="svelte-1i8pk67"> </h1>'), Yv = /* @__PURE__ */ T('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Ao(t, n) {
  Mt(n, !0);
  let a = le(n, "title", 3, "Add photos"), r = le(n, "children", 3, void 0), s = le(n, "wide", 3, !1), o = le(n, "height", 15, 0);
  var l = Yv();
  let i;
  var c = f(l), u = f(c), d = f(u), h = g(u, 2), v = f(h);
  {
    var p = (M) => {
      var y = Rn(), E = Ke(y);
      Rs(E, r), k(M, y);
    }, S = (M) => {
      var y = qv(), E = f(y);
      D(() => F(E, a())), k(M, y);
    };
    $(v, (M) => {
      r() ? M(p) : M(S, -1);
    });
  }
  var m = g(h, 2), _ = f(m);
  ml(_, {}), nn(c, (M) => an?.(M)), jr(() => Ya(c, "clientHeight", o)), D(() => i = Ue(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), te("click", d, () => location.assign("/")), k(t, l), Et();
}
Ct(["click"]);
var Uv = /* @__PURE__ */ T('<span class="hint svelte-nogjv9"> </span>'), Wv = /* @__PURE__ */ T('<img alt="" decoding="sync" draggable="false"/>'), Kv = /* @__PURE__ */ T('<figcaption class="svelte-nogjv9">New</figcaption>'), Gv = /* @__PURE__ */ T('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), Vv = /* @__PURE__ */ T('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), Xv = /* @__PURE__ */ T('<span class="best svelte-nogjv9">Best</span> ', 1), Zv = /* @__PURE__ */ T('<span class="which svelte-nogjv9"><!> alike</span>'), Jv = /* @__PURE__ */ T('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), Qv = /* @__PURE__ */ T('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function $v(t, n) {
  Mt(n, !0);
  const a = 15, r = /* @__PURE__ */ W(() => n.members[n.index]), s = /* @__PURE__ */ W(() => e(r).twin ?? n.group.find((Z) => Z.twin)?.twin), o = /* @__PURE__ */ W(() => {
    const Z = n.members.findIndex((Xe) => Xe.g === e(r).g), ie = n.members.filter((Xe) => Xe.g === e(r).g).length, Fe = ie > a ? n.index : Z + Math.floor((ie - 1) / 2), Ge = Math.max(0, Math.min(Fe - Math.floor(a / 2), n.members.length - a));
    return n.members.slice(Ge, Ge + a).map((Xe, Be) => ({ item: Xe, at: Ge + Be }));
  }), l = /* @__PURE__ */ W(() => n.members.map((Z, ie) => ({ item: Z, at: ie })).filter(({ item: Z, at: ie }) => Math.abs(ie - n.index) < 2 || Z.g === e(r).g && Math.abs(ie - n.index) < 12));
  let i = /* @__PURE__ */ ae(0), c = /* @__PURE__ */ ae(0);
  function u(Z) {
    if (!Z.w || !Z.h) return { w: e(i), h: e(c) };
    const ie = Math.min(e(i) / Z.w, e(c) / Z.h);
    return { w: Math.round(Z.w * ie), h: Math.round(Z.h * ie) };
  }
  let d = /* @__PURE__ */ ae(null);
  zt(() => {
    e(d).showModal(), e(d).focus();
  });
  let h = /* @__PURE__ */ ae(null);
  zt(() => {
    n.index, e(h)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var v = Qv(), p = f(v), S = f(p), m = f(S), _ = g(S, 2), M = f(_), y = g(_, 2);
  {
    var E = (Z) => {
      var ie = Uv(), Fe = f(ie);
      D((Ge) => F(Fe, Ge), [() => uo(e(r))]), k(Z, ie);
    }, P = /* @__PURE__ */ W(() => uo(e(r)));
    $(y, (Z) => {
      e(P) && Z(E);
    });
  }
  var z = g(y, 4), L = f(z), B = g(z, 2);
  nn(B, (Z) => an?.(Z));
  var q = g(p, 2), Y = f(q);
  nn(Y, (Z) => an?.(Z));
  var R = g(Y, 2);
  let N;
  var I = f(R);
  bt(I, 21, () => e(l), ({ item: Z, at: ie }) => Z.s, (Z, ie) => {
    let Fe = () => e(ie).item, Ge = () => e(ie).at;
    const Xe = /* @__PURE__ */ W(() => u(Fe()));
    var Be = Wv();
    let et, rt;
    D(
      (nt, ct) => {
        fe(Be, "src", nt), et = Ue(Be, 1, "svelte-nogjv9", null, et, { now: Ge() === n.index }), rt = Nt(Be, "", rt, ct);
      },
      [
        () => Kf(Fe()),
        () => ({
          width: `${e(Xe).w ?? ""}px`,
          height: `${e(Xe).h ?? ""}px`,
          "background-image": `url(${ul(Fe()) ?? ""})`
        })
      ]
    ), k(Z, Be);
  });
  var V = g(I, 2);
  {
    var H = (Z) => {
      var ie = Kv();
      k(Z, ie);
    };
    $(V, (Z) => {
      e(s) && Z(H);
    });
  }
  var he = g(R, 2);
  {
    var Q = (Z) => {
      const ie = /* @__PURE__ */ W(() => u(e(s)));
      var Fe = Gv(), Ge = f(Fe), Xe = f(Ge);
      let Be;
      var et = g(Ge, 2), rt = f(et);
      D(
        (nt) => {
          fe(Xe, "src", `/d/${e(s).s ?? ""}.webp?now`), Be = Nt(Xe, "", Be, {
            width: `${e(ie).w ?? ""}px`,
            height: `${e(ie).h ?? ""}px`
          }), F(rt, `Already in your library${nt ?? ""}`);
        },
        [
          () => e(s).t ? `, ${dl(e(s).t.slice(0, 10))}` : ""
        ]
      ), k(Z, Fe);
    };
    $(he, (Z) => {
      e(s) && Z(Q);
    });
  }
  var X = g(he, 2);
  nn(X, (Z) => an?.(Z));
  var K = g(q, 2), ye = f(K);
  bt(ye, 21, () => e(o), ({ item: Z, at: ie }) => Z.s, (Z, ie) => {
    let Fe = () => e(ie).item, Ge = () => e(ie).at;
    var Xe = Vv();
    let Be;
    var et = f(Xe);
    D(
      (rt) => {
        Be = Ue(Xe, 1, "small svelte-nogjv9", null, Be, {
          now: Ge() === n.index,
          out: !n.kept[Fe().s],
          linked: Ge() > 0 && n.members[Ge() - 1].g === Fe().g
        }), fe(Xe, "aria-label", Fe().files[0]), fe(et, "src", rt);
      },
      [() => ul(Fe())]
    ), te("click", Xe, () => n.ongo(Ge() - n.index)), k(Z, Xe);
  }), mn(ye, (Z) => x(h, Z), () => e(h));
  var ge = g(ye, 2), ve = f(ge);
  {
    var ce = (Z) => {
      var ie = Zv(), Fe = f(ie);
      {
        var Ge = (Be) => {
          var et = Xv(), rt = g(Ke(et));
          D(() => F(rt, ` of ${n.group.length ?? ""}`)), k(Be, et);
        }, Xe = (Be) => {
          var et = Wt();
          D((rt) => F(et, `${rt ?? ""} of ${n.group.length ?? ""}`), [() => n.group.indexOf(e(r)) + 1]), k(Be, et);
        };
        $(Fe, (Be) => {
          n.best ? Be(Ge) : Be(Xe, -1);
        });
      }
      k(Z, ie);
    };
    $(ve, (Z) => {
      n.group.length > 1 && Z(ce);
    });
  }
  var se = g(ve, 2);
  let xe;
  var ze = f(se), Me = g(se, 2), Ae = f(Me), De = g(Ae), We = f(De), pe = g(Me, 2);
  {
    var Te = (Z) => {
      var ie = Jv();
      te("click", ie, function(...Fe) {
        n.onbest?.apply(this, Fe);
      }), k(Z, ie);
    };
    $(pe, (Z) => {
      n.group.length > 1 && Z(Te);
    });
  }
  nn(ge, (Z) => an?.(Z)), mn(v, (Z) => x(d, Z), () => e(d)), D(
    (Z, ie, Fe, Ge) => {
      fe(v, "aria-label", e(r).files[0]), F(m, Z), F(M, `${ie ?? ""}${Fe ?? ""} · ${Ge ?? ""}`), F(L, `${n.index + 1} of ${n.members.length ?? ""}`), Y.disabled = n.index === 0, N = Ue(R, 1, "svelte-nogjv9", null, N, { out: !n.kept[e(r).s] }), X.disabled = n.index === n.members.length - 1, xe = Ue(se, 1, "state svelte-nogjv9", null, xe, { gone: !n.kept[e(r).s] }), F(ze, n.kept[e(r).s] ? "Keeping" : "Discarded"), F(Ae, `${n.kept[e(r).s] ? "Discard" : "Keep"} `), F(We, n.kept[e(r).s] ? "X" : "K");
    },
    [
      () => dl(cu(e(r))),
      () => e(r).sure ? e(r).t.slice(11, 16) + " · " : "",
      () => e(r).files.join(" + "),
      () => In(e(r).bytes)
    ]
  ), kt("cancel", v, (Z) => {
    Z.preventDefault(), n.onclose();
  }), kt("wheel", v, (Z) => Z.preventDefault()), te("click", B, function(...Z) {
    n.onclose?.apply(this, Z);
  }), te("click", Y, () => n.ongo(-1)), Ya(I, "clientWidth", (Z) => x(i, Z)), Ya(I, "clientHeight", (Z) => x(c, Z)), te("click", X, () => n.ongo(1)), te("click", Me, function(...Z) {
    n.onflip?.apply(this, Z);
  }), k(t, v), Et();
}
Ct(["click"]);
var eh = /* @__PURE__ */ T('<button> <span class="size svelte-1bn1j5r"> </span></button>'), th = /* @__PURE__ */ T('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), nh = /* @__PURE__ */ T('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), ah = /* @__PURE__ */ T("<div><!></div>"), rh = /* @__PURE__ */ T('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), sh = /* @__PURE__ */ T('<div class="row svelte-1bn1j5r"><!> <!></div>'), oh = /* @__PURE__ */ T('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), lh = /* @__PURE__ */ T('<p class="empty svelte-1bn1j5r"> </p>'), ih = /* @__PURE__ */ T('<p class="error svelte-1bn1j5r" role="alert"> </p>'), ch = /* @__PURE__ */ T('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), wi = /* @__PURE__ */ T("<li> </li>"), uh = /* @__PURE__ */ T('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), dh = /* @__PURE__ */ T("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), fh = /* @__PURE__ */ T('<kbd class="svelte-1bn1j5r"> </kbd>'), vh = /* @__PURE__ */ T('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), hh = /* @__PURE__ */ T('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), gh = /* @__PURE__ */ T('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function ph(t, n) {
  Mt(n, !0);
  let a = le(n, "error", 3, "");
  const r = 900;
  let s = /* @__PURE__ */ ae([]), o = /* @__PURE__ */ ae(Pt({})), l = /* @__PURE__ */ ae(!1), i = /* @__PURE__ */ ae(""), c = /* @__PURE__ */ ae("all"), u = /* @__PURE__ */ ae([]), d = /* @__PURE__ */ ae(
    0
    // what a key acts on
  ), h = /* @__PURE__ */ ae(
    !1
    // drawn round it once a key has been used
  ), v = !1, p = /* @__PURE__ */ ae(!1), S = /* @__PURE__ */ ae(
    ""
    // "add", "cancel" or "keys"
  ), m = /* @__PURE__ */ ae([]), _ = /* @__PURE__ */ ae(
    null
    // `{x, y, shot}` under a right click
  ), M = /* @__PURE__ */ ae(0), y = /* @__PURE__ */ ae(0), E = /* @__PURE__ */ ae(800), P = /* @__PURE__ */ ae(56);
  const z = /* @__PURE__ */ W(() => vu(e(s))), L = /* @__PURE__ */ W(() => new Set([...e(z).values()].filter((J) => J.length > 1).map((J) => Yo(J).s))), B = /* @__PURE__ */ W(() => Rv(e(u), e(M))), q = /* @__PURE__ */ W(() => e(B).rows.filter((J) => J.top + J.height > e(y) - r && J.top < e(y) + e(E) + r)), Y = /* @__PURE__ */ W(() => {
    const J = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const oe of e(s))
      e(o)[oe.s] ? (J.keeping += 1, J.bytes += oe.bytes, oe.k === "video" && (J.videos += 1)) : oe.old || (J.discarding += 1);
    return J;
  }), R = /* @__PURE__ */ W(() => vl(e(Y).keeping - e(Y).videos, e(Y).videos)), N = /* @__PURE__ */ W(() => Object.keys(eo).map((J) => [
    J,
    e(s).reduce((oe, Ce) => oe + (eo[J].has(Ce, e(z), e(o)) ? 1 : 0), 0)
  ]));
  async function I() {
    try {
      x(s, Cv((await jn.shots()).shots)), x(o, Object.fromEntries(e(s).map((J) => [J.s, J.keep])), !0), e(l) ? x(u, _i(e(c), e(s), e(o))) : await Q(H.view ?? e(c)), x(l, !0);
    } catch (J) {
      x(i, J.message, !0);
    }
  }
  const V = "photos.import.places";
  let H = {};
  const he = () => {
    e(l) && (H = {
      ...H,
      of: n.batch.created_at,
      view: e(c),
      [e(c)]: scrollY
    }, sessionStorage.setItem(V, JSON.stringify(H)));
  };
  cn(() => {
    const J = JSON.parse(sessionStorage.getItem(V) ?? "{}");
    J.of === n.batch.created_at && (H = J), I();
  });
  async function Q(J) {
    he();
    const oe = J === e(c) && e(l) ? 0 : H[J] ?? 0;
    x(c, J, !0), x(u, _i(J, e(s), e(o), e(z))), x(d, 0), x(h, v = !1, !0), await qa(), scrollTo(0, oe);
  }
  let X = Promise.resolve();
  function K(J) {
    for (const [oe, Ce] of J) e(o)[oe] = Ce;
    X = X.then(async () => {
      try {
        for (const oe of [!0, !1]) {
          const Ce = J.filter((Oe) => Oe[1] === oe).map((Oe) => Oe[0]);
          Ce.length && await jn.choose(oe ? "keep" : "discard", Ce);
        }
        x(i, "");
      } catch (oe) {
        await I(), x(i, `That was not saved. ${oe.message}`);
      }
    });
  }
  function ye(J) {
    const oe = J.filter(([Ce, Oe]) => e(o)[Ce.s] !== Oe).map(([Ce, Oe]) => [Ce.s, Oe]);
    return oe.length ? (x(m, [
      ...e(m),
      oe.map(([Ce, Oe]) => [Ce, !Oe])
    ]), K(oe), !0) : !1;
  }
  function ge() {
    const J = e(m).at(-1);
    if (!J) return;
    x(m, e(m).slice(0, -1)), K(J);
    const oe = e(u).findIndex((Ce) => Ce.s === J[0][0]);
    oe >= 0 && ze(oe);
  }
  const ve = (J, oe) => ye(e(z).get(J).map((Ce) => [Ce, oe]));
  function ce(J) {
    const oe = Yo(e(z).get(J));
    ye(e(z).get(J).map((Ce) => [Ce, Ce === oe])), e(p) && e(u).includes(oe) && ze(e(u).indexOf(oe));
  }
  function se(J) {
    x(d, J, !0), v = x(p, !0);
  }
  function xe(J) {
    const oe = [
      { label: "Open", run: () => se(e(u).indexOf(J)) },
      {
        label: e(o)[J.s] ? "Discard" : "Keep",
        run: () => ye([[J, !e(o)[J.s]]])
      }
    ];
    return e(z).get(J.g).length < 2 ? oe : [
      ...oe,
      {
        label: "Keep only the best alike",
        run: () => ce(J.g)
      },
      { label: "Keep all alike", run: () => ve(J.g, !0) },
      { label: "Discard all alike", run: () => ve(J.g, !1) }
    ];
  }
  async function ze(J) {
    x(d, Math.min(Math.max(J, 0), e(u).length - 1), !0), x(h, v = !0, !0), e(
      p
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await qa();
    const oe = Me(e(d));
    if (!oe) return;
    const Ce = e(P) + 30;
    oe.top < scrollY ? scrollTo({ top: oe.top - 12 }) : oe.top + oe.height + Ce > scrollY + innerHeight - 90 && scrollTo({ top: oe.top + oe.height + Ce - innerHeight + 90 });
  }
  const Me = (J) => e(B).rows.find((oe) => oe.tiles?.some((Ce) => Ce.index === J));
  function Ae() {
    const J = Me(e(d)), oe = J && J.top + e(P) + 30 - scrollY;
    return v && J && oe + J.height > e(P) && oe < innerHeight;
  }
  function De(J) {
    if (!J.movementX && !J.movementY) return;
    const oe = J.target.closest("[data-shot]");
    oe && (x(d, Number(oe.dataset.at), !0), v = !0, x(h, !1));
  }
  function We(J) {
    if (e(S) || e(_) || !e(u).length || J.altKey || J.metaKey) return;
    const oe = J.key.length === 1 ? J.key.toLowerCase() : J.key, Ce = e(u)[e(d)];
    if (J.ctrlKey) {
      if (oe !== "z") return;
      ge();
    } else if (oe === "Escape") x(p, !1);
    else if (oe === "?") x(S, "keys");
    else if (oe === "u") ge();
    else {
      if ((oe === "Enter" || oe === " ") && J.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (pe.has(oe)) {
        if (!e(p) && !Ae()) ze(Z());
        else if (e(p) && (oe === "ArrowUp" || oe === "ArrowDown"))
          ze(zv(e(u), e(d), oe === "ArrowDown" ? 1 : -1));
        else if (oe.startsWith("Arrow")) ze(Pv(e(B).rows, e(d), oe));
        else if (oe === "Enter" || oe === " ")
          x(p, !e(p)), x(h, !0);
        else if (oe === "a") ve(Ce.g, !0);
        else if (oe === "b") ce(Ce.g);
        else if (oe === "k") ye([[Ce, !0]]);
        else if ((oe === "x" || oe === "Delete") && J.shiftKey) ve(Ce.g, !1);
        else if (oe === "x" || oe === "Delete") {
          const Oe = e(o)[Ce.s];
          ye([[Ce, !Oe]]), Oe && e(p) && ze(e(d) + 1);
        }
      } else return;
    }
    !e(p) && !J.ctrlKey && oe.length === 1 && x(h, v, !0), J.preventDefault();
  }
  const pe = /* @__PURE__ */ new Set([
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
    const oe = J.filter((Ce) => e(u)[Ce].k === "video").length;
    return vl(J.length - oe, oe);
  }
  function Z() {
    return e(B).rows.find((oe) => oe.tiles?.some((Ce) => Ce.index !== void 0) && oe.top >= scrollY)?.tiles.find((oe) => oe.index !== void 0).index ?? 0;
  }
  function ie(J) {
    const oe = e(z).get(J.g), Ce = oe.filter((at) => e(o)[at.s]), Oe = J.size < oe.length ? `${J.size} of ${oe.length} alike` : `${oe.length} alike`;
    return {
      several: oe.length > 1,
      says: oe.length > 1 ? Oe : "Like one you have",
      twin: oe.length > 1 && oe.some((at) => at.twin) ? "and like one you have" : "",
      keeping: Ce.length < oe.length ? `keeping ${Ce.length ? gt(Ce.length) : "none"}` : "",
      best: Ce.length === 1 && Ce[0] === Yo(oe),
      all: Ce.length === oe.length,
      none: !Ce.length
    };
  }
  var Fe = gh();
  kt("keydown", Vt, We), kt("pagehide", Vt, he);
  var Ge = Ke(Fe);
  Ao(Ge, {
    wide: !0,
    get height() {
      return e(P);
    },
    set height(J) {
      x(P, J, !0);
    },
    children: (J, oe) => {
      var Ce = Rn(), Oe = Ke(Ce);
      bt(Oe, 17, () => e(N), ([at, it]) => at, (at, it) => {
        var Ie = /* @__PURE__ */ W(() => ar(e(it), 2));
        let U = () => e(Ie)[0], be = () => e(Ie)[1];
        var Le = Rn(), re = Ke(Le);
        {
          var me = (Se) => {
            var ne = eh();
            let _e;
            var Ze = f(ne), tt = g(Ze), st = f(tt);
            D(
              (je) => {
                _e = Ue(ne, 1, "menu", null, _e, { on: e(c) === U() }), fe(ne, "aria-pressed", e(c) === U()), F(Ze, `${eo[U()].label ?? ""} `), F(st, je);
              },
              [() => gt(be())]
            ), te("click", ne, () => Q(U())), k(Se, ne);
          };
          $(re, (Se) => {
            (be() || U() === "all" || U() === e(c)) && Se(me);
          });
        }
        k(at, Le);
      }), k(J, Ce);
    },
    $$slots: { default: !0 }
  });
  var Xe = g(Ge, 2);
  let Be;
  var et = f(Xe);
  let rt;
  bt(et, 21, () => e(q), (J) => J.top, (J, oe) => {
    var Ce = Rn(), Oe = Ke(Ce);
    {
      var at = (Ie) => {
        var U = sh();
        let be;
        var Le = f(U);
        bt(Le, 17, () => e(oe).panels, (me) => me.x, (me, Se) => {
          var ne = ah();
          let _e, Ze;
          var tt = f(ne);
          {
            var st = (je) => {
              const qe = /* @__PURE__ */ W(() => ie(e(Se)));
              var Ve = nh(), Je = Ke(Ve), ut = f(Je), mt = f(ut), pt = g(ut, 2);
              {
                var ft = (St) => {
                  var Kt = Wt();
                  D((we) => F(Kt, we), [
                    () => [e(qe).twin, e(qe).keeping].filter(Boolean).join(", ")
                  ]), k(St, Kt);
                };
                $(pt, (St) => {
                  e(Se).w > 480 && St(ft);
                });
              }
              var Dt = g(Je, 2);
              {
                var jt = (St) => {
                  var Kt = th(), we = Ke(Kt), Ye = g(we, 2), $e = g(Ye, 2);
                  D(() => {
                    we.disabled = e(qe).best, Ye.disabled = e(qe).all, $e.disabled = e(qe).none;
                  }), te("click", we, () => ce(e(Se).g)), te("click", Ye, () => ve(e(Se).g, !0)), te("click", $e, () => ve(e(Se).g, !1)), k(St, Kt);
                };
                $(Dt, (St) => {
                  e(qe).several && St(jt);
                });
              }
              D(() => F(mt, e(qe).says)), k(je, Ve);
            };
            $(tt, (je) => {
              e(Se).label && je(st);
            });
          }
          D(() => {
            _e = Ue(ne, 1, "panel svelte-1bn1j5r", null, _e, { first: e(Se).label, last: e(Se).last }), Ze = Nt(ne, "", Ze, {
              left: `${e(Se).x ?? ""}px`,
              width: `${e(Se).w ?? ""}px`,
              height: `${e(Se).h ?? ""}px`
            });
          }), k(me, ne);
        });
        var re = g(Le, 2);
        bt(re, 17, () => e(oe).tiles, (me) => me.twin ? `twin ${me.x}` : e(u)[me.index].s, (me, Se) => {
          var ne = Rn(), _e = Ke(ne);
          {
            var Ze = (st) => {
              var je = rh();
              let qe;
              var Ve = f(je);
              D(() => {
                qe = Nt(je, "", qe, {
                  left: `${e(Se).x ?? ""}px`,
                  top: `${e(Se).y ?? ""}px`,
                  width: `${e(Se).w ?? ""}px`,
                  height: `${e(Se).h ?? ""}px`
                }), fe(Ve, "src", `/t/${e(Se).twin.s ?? ""}.webp?now`);
              }), k(st, je);
            }, tt = (st) => {
              const je = /* @__PURE__ */ W(() => e(u)[e(Se).index]);
              {
                let qe = /* @__PURE__ */ W(() => e(L).has(e(je).s)), Ve = /* @__PURE__ */ W(() => e(h) && e(d) === e(Se).index);
                Dv(st, {
                  get shot() {
                    return e(je);
                  },
                  get box() {
                    return e(Se);
                  },
                  get kept() {
                    return e(o)[e(je).s];
                  },
                  get best() {
                    return e(qe);
                  },
                  get focused() {
                    return e(Ve);
                  },
                  onopen: () => se(e(Se).index),
                  onflip: () => ye([[e(je), !e(o)[e(je).s]]]),
                  onmenu: (Je) => {
                    Je.preventDefault(), x(d, e(Se).index, !0), x(_, { x: Je.clientX, y: Je.clientY, shot: e(je) });
                  }
                });
              }
            };
            $(_e, (st) => {
              e(Se).twin ? st(Ze) : st(tt, -1);
            });
          }
          k(me, ne);
        }), D(() => be = Nt(U, "", be, {
          top: `${e(oe).top ?? ""}px`,
          height: `${e(oe).height ?? ""}px`
        })), k(Ie, U);
      }, it = (Ie) => {
        var U = oh();
        let be;
        var Le = f(U), re = g(Le), me = f(re);
        D(
          (Se, ne) => {
            be = Nt(U, "", be, { top: `${e(oe).top ?? ""}px` }), F(Le, `${Se ?? ""} `), F(me, ne);
          },
          [
            () => dl(e(oe).day),
            () => Te(e(oe).indices)
          ]
        ), k(Ie, U);
      };
      $(Oe, (Ie) => {
        e(oe).tiles ? Ie(at) : Ie(it, -1);
      });
    }
    k(J, Ce);
  });
  var nt = g(et, 2);
  {
    var ct = (J) => {
      var oe = lh(), Ce = f(oe);
      D(() => F(Ce, e(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), k(J, oe);
    };
    $(nt, (J) => {
      e(l) && !e(u).length && J(ct);
    });
  }
  var wt = g(Xe, 2);
  {
    var He = (J) => {
      var oe = ch(), Ce = f(oe);
      {
        var Oe = (st) => {
          var je = ih(), qe = f(je);
          D(() => F(qe, e(i) || a())), k(st, je);
        };
        $(Ce, (st) => {
          (e(i) || a()) && st(Oe);
        });
      }
      var at = g(Ce, 2), it = f(at);
      let Ie;
      var U = g(f(it)), be = f(U), Le = g(U, 4);
      let re;
      var me = f(Le), Se = g(it, 2), ne = g(Se, 2), _e = g(ne, 2), Ze = g(_e, 2), tt = f(Ze);
      nn(at, (st) => an?.(st)), D(
        (st, je, qe) => {
          Ie = Nt(it, "", Ie, st), F(be, je), re = Ue(Le, 1, "svelte-1bn1j5r", null, re, { some: e(Y).discarding }), F(me, qe), _e.disabled = !e(m).length, Ze.disabled = !e(l), F(tt, e(R) ? `Add ${e(R)}` : "Finish");
        },
        [
          () => ({ "--digits": `${gt(e(s).length).length ?? ""}ch` }),
          () => gt(e(Y).keeping),
          () => gt(e(Y).discarding)
        ]
      ), te("click", Se, () => x(S, "cancel")), te("click", ne, () => x(S, "keys")), te("click", _e, ge), te("click", Ze, () => x(S, "add")), k(J, oe);
    };
    $(wt, (J) => {
      (e(l) || e(i)) && J(He);
    });
  }
  var Qe = g(wt, 2);
  {
    var de = (J) => {
      {
        let oe = /* @__PURE__ */ W(() => xe(e(_).shot));
        jl(J, {
          get x() {
            return e(_).x;
          },
          get y() {
            return e(_).y;
          },
          get items() {
            return e(oe);
          },
          onclose: () => x(_, null)
        });
      }
    };
    $(Qe, (J) => {
      e(_) && J(de);
    });
  }
  var ue = g(Qe, 2);
  {
    var Ee = (J) => {
      const oe = /* @__PURE__ */ W(() => e(z).get(e(u)[e(d)].g));
      {
        let Ce = /* @__PURE__ */ W(() => e(L).has(e(u)[e(d)].s));
        $v(J, {
          get members() {
            return e(u);
          },
          get index() {
            return e(d);
          },
          get kept() {
            return e(o);
          },
          get best() {
            return e(Ce);
          },
          get group() {
            return e(oe);
          },
          ongo: (Oe) => ze(e(d) + Oe),
          onflip: () => ye([
            [
              e(u)[e(d)],
              !e(o)[e(u)[e(d)].s]
            ]
          ]),
          onbest: () => ce(e(u)[e(d)].g),
          onclose: () => x(p, !1)
        });
      }
    };
    $(ue, (J) => {
      e(p) && e(u)[e(d)] && J(Ee);
    });
  }
  var Re = g(ue, 2);
  {
    var lt = (J) => {
      {
        let oe = /* @__PURE__ */ W(() => e(R) ? `Add ${e(R)}?` : "Finish without adding any?"), Ce = /* @__PURE__ */ W(() => e(R) ? `Add ${e(R)}` : "Finish");
        qo(J, {
          get title() {
            return e(oe);
          },
          get yes() {
            return e(Ce);
          },
          onno: () => x(S, ""),
          onyes: async () => {
            x(S, ""), await X, n.onadd();
          },
          children: (Oe, at) => {
            var it = uh(), Ie = f(it);
            {
              var U = (ne) => {
                var _e = wi(), Ze = f(_e);
                D((tt) => F(Ze, `${tt ?? ""} will be copied into the library.`), [() => In(e(Y).bytes)]), k(ne, _e);
              };
              $(Ie, (ne) => {
                e(R) && ne(U);
              });
            }
            var be = g(Ie, 2);
            {
              var Le = (ne) => {
                var _e = wi(), Ze = f(_e);
                D((tt) => F(Ze, `The ${tt ?? ""} discarded will be remembered as turned down.`), [() => gt(e(Y).discarding)]), k(ne, _e);
              };
              $(be, (ne) => {
                e(Y).discarding && ne(Le);
              });
            }
            var re = g(be, 2), me = g(f(re)), Se = f(me);
            D(
              (ne) => {
                fe(me, "title", n.batch.source), F(Se, ne);
              },
              [() => To(n.batch.source)]
            ), k(Oe, it);
          },
          $$slots: { default: !0 }
        });
      }
    }, dt = (J) => {
      qo(J, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => x(S, ""),
        get onyes() {
          return n.oncancel;
        },
        children: (oe, Ce) => {
          var Oe = dh();
          k(oe, Oe);
        },
        $$slots: { default: !0 }
      });
    }, Tt = (J) => {
      qo(J, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => x(S, ""),
        onyes: () => x(S, ""),
        children: (oe, Ce) => {
          var Oe = hh(), at = Ke(Oe);
          bt(
            at,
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
            ([it, Ie]) => it,
            (it, Ie) => {
              var U = /* @__PURE__ */ W(() => ar(Ie, 2));
              let be = () => e(U)[0], Le = () => e(U)[1];
              var re = vh(), me = Ke(re);
              bt(me, 20, () => be().split(" "), (_e) => _e, (_e, Ze) => {
                var tt = fh(), st = f(tt);
                D(() => F(st, Ze)), k(_e, tt);
              });
              var Se = g(me, 2), ne = f(Se);
              D(() => F(ne, Le())), k(it, re);
            }
          ), k(oe, Oe);
        },
        $$slots: { default: !0 }
      });
    };
    $(Re, (J) => {
      e(S) === "add" ? J(lt) : e(S) === "cancel" ? J(dt, 1) : e(S) === "keys" && J(Tt, 2);
    });
  }
  D(() => {
    Be = Nt(Xe, "", Be, { "padding-top": `${e(P) + 30}px` }), rt = Nt(et, "", rt, { height: `${e(B).height ?? ""}px` });
  }), Pf("y", () => e(y), (J) => x(y, J, !0)), ru("innerHeight", (J) => x(E, J, !0)), te("pointermove", et, De), Ya(et, "clientWidth", (J) => x(M, J)), k(t, Fe), Et();
}
Ct(["click", "pointermove"]);
var mh = /* @__PURE__ */ T('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), bh = /* @__PURE__ */ T('<div class="drive none svelte-n43wxv"> </div>'), _h = /* @__PURE__ */ T('<p class="error svelte-n43wxv" role="alert"> </p>'), wh = /* @__PURE__ */ T(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function yh(t, n) {
  Mt(n, !0);
  let a = le(n, "error", 3, ""), r = /* @__PURE__ */ ae(""), s = /* @__PURE__ */ ae(
    null
    // until the first answer
  ), o = /* @__PURE__ */ ae(!1), l = /* @__PURE__ */ ae(""), i = /* @__PURE__ */ ae(""), c = /* @__PURE__ */ ae(void 0);
  async function u() {
    x(s, (await jn.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  cn(() => {
    u();
    const v = setInterval(u, 4e3);
    return () => clearInterval(v);
  });
  async function d() {
    x(o, !0), x(i, "");
    try {
      const v = (await jn.pick()).path;
      v && (x(r, v, !0), await qa(), e(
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
    x(l, v, !0), x(i, ""), await n.onscan(v), x(l, "");
  }
  Dl(t, {
    title: "Where are the new photos?",
    children: (v, p) => {
      var S = wh(), m = g(Ke(S), 2);
      bt(
        m,
        17,
        () => e(s) ?? [],
        (R) => R.path,
        (R, N) => {
          var I = mh(), V = g(f(I), 2), H = f(V), he = f(H), Q = g(H, 2), X = f(Q), K = g(V, 2), ye = f(K);
          D(
            (ge, ve) => {
              I.disabled = !!e(l), fe(I, "title", e(N).path), F(he, e(N).label || "Card"), F(X, `${ge ?? ""} · ${ve ?? ""} on it`), F(ye, e(l) === e(N).path ? "Starting…" : "Find new photos");
            },
            [
              () => To(e(N).path, 40),
              () => In(e(N).used)
            ]
          ), te("click", I, () => h(e(N).path)), k(R, I);
        },
        (R) => {
          var N = bh(), I = f(N);
          D(() => F(I, e(s) ? "Put a card in and it will show up here." : "")), k(R, N);
        }
      );
      var _ = g(m, 2), M = g(f(_), 2), y = f(M);
      Sl(y);
      var E = g(y, 2), P = f(E), z = g(E, 2);
      let L;
      var B = f(z);
      mn(z, (R) => x(c, R), () => e(c));
      var q = g(_, 2);
      {
        var Y = (R) => {
          var N = _h(), I = f(N);
          D(() => F(I, e(i) || a())), k(R, N);
        };
        $(q, (R) => {
          (e(i) || a()) && R(Y);
        });
      }
      D(
        (R, N) => {
          fe(y, "title", e(r)), E.disabled = e(o), F(P, e(o) ? "Choosing…" : "Choose…"), L = Ue(z, 1, "menu", null, L, R), z.disabled = N, F(B, e(l) && e(l) === e(r) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: e(r).trim() }),
          () => !e(r).trim() || !!e(l)
        ]
      ), kt("submit", _, (R) => {
        R.preventDefault(), h(e(r));
      }), ys(y, () => e(r), (R) => x(r, R)), te("click", E, d), k(v, S);
    },
    $$slots: { default: !0 }
  }), Et();
}
Ct(["click"]);
var xh = /* @__PURE__ */ T('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), kh = /* @__PURE__ */ zn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), Sh = /* @__PURE__ */ T('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), Mh = /* @__PURE__ */ T('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Eh = /* @__PURE__ */ T('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Th = /* @__PURE__ */ T('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), Ah = /* @__PURE__ */ T('<button class="menu">Cancel import</button>'), Rh = /* @__PURE__ */ T('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), Ph = /* @__PURE__ */ T('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), zh = /* @__PURE__ */ T('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function Ch(t, n) {
  Mt(n, !0);
  const a = {
    finding: "Finding the photos",
    reading: "Checking them against your library",
    dates: "Reading when they were taken",
    previews: "Making previews",
    comparing: "Finding look-alikes",
    copying: "Copying into the library",
    arranging: "Arranging them in the grid",
    checking: "Checking everything arrived"
  }, r = [
    ["new", "new"],
    ["library", "already in the library"],
    ["turned_down", "turned down before"],
    ["repeat", "repeats of another"],
    ["unreadable", "could not be opened"]
  ], s = /* @__PURE__ */ W(() => n.running === "add" || n.batch?.phase === "adding"), o = /* @__PURE__ */ W(() => e(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ W(() => e(o).includes(n.batch?.progress?.step) ? n.batch.progress : null), i = /* @__PURE__ */ W(() => e(l) ? e(o).indexOf(e(l).step) : 0), c = /* @__PURE__ */ W(() => e(l)?.step === "reading" || e(l)?.step === "copying"), u = (S) => e(c) ? In(S) : gt(S), d = /* @__PURE__ */ W(() => e(l)?.total ? Math.min(e(l).done / e(l).total, 1) : null), h = /* @__PURE__ */ W(() => e(d) > 0.05 ? Vf(e(l).left) : ""), v = /* @__PURE__ */ W(() => r.filter(([S]) => S === "new" || n.batch?.counts[S])), p = /* @__PURE__ */ W(() => n.error || "This was interrupted. Everything done so far is kept.");
  {
    let S = /* @__PURE__ */ W(() => n.running === "drop" ? "Cancelling the import…" : e(s) ? "Adding your photos" : "Looking for new photos");
    Dl(t, {
      get title() {
        return e(S);
      },
      children: (m, _) => {
        var M = zh(), y = Ke(M), E = f(y), P = g(y, 2);
        {
          var z = (L) => {
            var B = Ph(), q = Ke(B);
            ws(q, () => e(i), (ge) => {
              var ve = xh();
              let ce;
              var se = f(ve);
              let xe;
              D(
                (ze) => {
                  ce = Ue(ve, 1, "track svelte-1p70u5a", null, ce, { unknown: n.running && !e(d) }), fe(ve, "aria-label", a[e(o)[e(i)]]), fe(ve, "aria-valuenow", ze), xe = Nt(se, "", xe, {
                    width: `${(e(d) || (n.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => e(d) === null ? void 0 : Math.round(e(d) * 100)
                ]
              ), k(ge, ve);
            });
            var Y = g(q, 2), R = f(Y), N = f(R), I = g(R, 2), V = f(I), H = g(Y, 2);
            bt(H, 22, () => e(o), (ge) => ge, (ge, ve, ce) => {
              var se = Sh();
              let xe;
              var ze = f(se), Me = f(ze);
              {
                var Ae = (We) => {
                  var pe = kh();
                  k(We, pe);
                };
                $(Me, (We) => {
                  e(ce) < e(i) && We(Ae);
                });
              }
              var De = g(ze);
              D(() => {
                fe(se, "aria-current", e(ce) === e(i) ? "step" : void 0), xe = Ue(se, 1, "svelte-1p70u5a", null, xe, {
                  done: e(ce) < e(i),
                  now: e(ce) === e(i),
                  still: !n.running
                }), F(De, ` ${a[ve] ?? ""}`);
              }), k(ge, se);
            });
            var he = g(H, 2);
            {
              var Q = (ge) => {
                var ve = Eh(), ce = f(ve), se = f(ce), xe = f(se), ze = g(se), Me = f(ze), Ae = g(ce, 2);
                bt(Ae, 17, () => e(v), ([De, We]) => De, (De, We) => {
                  var pe = /* @__PURE__ */ W(() => ar(e(We), 2));
                  let Te = () => e(pe)[0], Z = () => e(pe)[1];
                  var ie = Mh(), Fe = f(ie), Ge = f(Fe), Xe = g(Fe), Be = f(Xe);
                  D(
                    (et) => {
                      Ue(ie, 1, Mo(Te()), "svelte-1p70u5a"), F(Ge, et), F(Be, Z());
                    },
                    [
                      () => n.batch?.files ? gt(n.batch.counts[Te()] ?? 0) : "–"
                    ]
                  ), k(De, ie);
                }), D(
                  (De, We) => {
                    F(xe, De), F(Me, `found${We ?? ""}`);
                  },
                  [
                    () => n.batch?.files ? gt(n.batch.files) : "–",
                    () => n.batch?.files ? `, ${In(n.batch.bytes)}` : ""
                  ]
                ), k(ge, ve);
              };
              $(he, (ge) => {
                e(s) || ge(Q);
              });
            }
            var X = g(he, 2);
            {
              var K = (ge) => {
                var ve = Th(), ce = g(f(ve), 2);
                te("click", ce, function(...se) {
                  n.onstop?.apply(this, se);
                }), k(ge, ve);
              }, ye = (ge) => {
                var ve = Rh(), ce = f(ve);
                let se;
                var xe = f(ce), ze = g(ce, 2);
                {
                  var Me = (De) => {
                    var We = Ah();
                    te("click", We, function(...pe) {
                      n.oncancel?.apply(this, pe);
                    }), k(De, We);
                  };
                  $(ze, (De) => {
                    e(s) || De(Me);
                  });
                }
                var Ae = g(ze, 2);
                D(
                  (De) => {
                    se = Ue(ce, 1, "svelte-1p70u5a", null, se, De), F(xe, e(p));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(e(p)) })
                  ]
                ), te("click", Ae, function(...De) {
                  n.oncontinue?.apply(this, De);
                }), k(ge, ve);
              };
              $(X, (ge) => {
                n.running ? ge(K) : ge(ye, -1);
              });
            }
            D(
              (ge) => {
                F(N, `${ge ?? ""} `), F(V, n.running ? e(h) : "");
              },
              [
                () => e(l)?.total ? `${u(e(l).done)} of ${u(e(l).total)}` : ""
              ]
            ), k(L, B);
          };
          $(P, (L) => {
            n.running !== "drop" && L(z);
          });
        }
        D(
          (L) => {
            fe(y, "title", n.batch?.source), F(E, `${L ?? ""} `);
          },
          [
            () => n.batch ? To(n.batch.source, 72) : ""
          ]
        ), k(m, M);
      },
      $$slots: { default: !0 }
    });
  }
  Et();
}
Ct(["click"]);
var Oh = /* @__PURE__ */ T('<p class="quiet svelte-1aecffl"> </p>'), Lh = /* @__PURE__ */ T("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), Nh = /* @__PURE__ */ T('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Ih(t, n) {
  Mt(n, !0);
  let a = /* @__PURE__ */ ae(null), r = /* @__PURE__ */ ae("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ ae(Pt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ W(() => e(a)?.batch ?? null), i = /* @__PURE__ */ W(() => !e(l) || e(l).phase === "done" && e(o) === e(l).created_at ? "start" : e(l).phase);
  async function c() {
    try {
      x(a, await jn.status(), !0), x(r, "");
    } catch (m) {
      x(r, m.message, !0);
    }
  }
  async function u(m) {
    try {
      await m(), await c();
    } catch (_) {
      await c(), x(r, _.message, !0);
    }
  }
  zt(() => {
    const m = { scan: "Looking for photos", add: "Adding photos" }[e(a)?.running], _ = { review: "Ready to review", done: "Photos added" }[e(i)];
    document.title = m ? `${m}…` : _ ?? "Add photos";
  }), cn(() => {
    let m = 0;
    const _ = async () => {
      (e(a) === null || e(a).running || !e(r)) && await c(), m = setTimeout(_, e(a)?.running ? 600 : 5e3);
    };
    return _(), () => clearTimeout(m);
  });
  function d() {
    x(o, e(l).created_at, !0), localStorage.setItem(s, e(o));
  }
  var h = Rn(), v = Ke(h);
  {
    var p = (m) => {
      {
        let _ = /* @__PURE__ */ W(() => e(a).error || e(r));
        ph(m, {
          get batch() {
            return e(l);
          },
          onadd: () => u(jn.add),
          oncancel: () => u(jn.drop),
          get error() {
            return e(_);
          }
        });
      }
    }, S = (m) => {
      var _ = Nh(), M = Ke(_);
      Ao(M, {});
      var y = g(M, 2), E = f(y);
      {
        var P = (Y) => {
          var R = Oh(), N = f(R);
          D(() => F(N, e(r) || "Loading…")), k(Y, R);
        }, z = (Y) => {
          var R = Lh();
          k(Y, R);
        }, L = (Y) => {
          {
            let R = /* @__PURE__ */ W(() => e(r) || e(a).error);
            yh(Y, {
              onscan: (N) => u(() => jn.scan(N)),
              get error() {
                return e(R);
              }
            });
          }
        }, B = (Y) => {
          yv(Y, {
            get batch() {
              return e(l);
            },
            onread: d
          });
        }, q = (Y) => {
          {
            let R = /* @__PURE__ */ W(() => e(i) === "start" ? null : e(l)), N = /* @__PURE__ */ W(() => e(r) || e(a).error);
            Ch(Y, {
              get batch() {
                return e(R);
              },
              get running() {
                return e(a).running;
              },
              get error() {
                return e(N);
              },
              onstop: () => u(jn.stop),
              oncontinue: () => u(() => e(i) === "adding" ? jn.add() : jn.scan()),
              oncancel: () => u(jn.drop)
            });
          }
        };
        $(E, (Y) => {
          e(a) === null ? Y(P) : e(a).ready ? e(i) === "start" && e(a).running !== "scan" ? Y(L, 2) : e(i) === "done" && !e(a).running ? Y(B, 3) : Y(q, -1) : Y(z, 1);
        });
      }
      k(m, _);
    };
    $(v, (m) => {
      e(i) === "review" && !e(a).running ? m(p) : m(S, -1);
    });
  }
  k(t, h), Et();
}
class Dh {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(n, a) {
    this.#e = n, this.#n = Ec(a);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const Fh = /\(.+\)/, jh = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class Bh extends Dh {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(n, a) {
    let r = Fh.test(n) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    n.split(/[\s,]+/).some((o) => jh.has(o.trim())) ? n : `(${n})`;
    const s = window.matchMedia(r);
    super(
      () => s.matches,
      (o) => af(s, "change", o)
    );
  }
}
const Ir = "G:\\photos", yi = [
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
    toRule: (t, n) => ({
      column: "dir_under",
      op: "=",
      value: n ? `${Ir}\\${n}\\${t.key}` : `${Ir}\\${t.key}`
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
function pu(t) {
  const n = Math.max(t.lastIndexOf("\\"), t.lastIndexOf("/"));
  if (n <= 0) return "";
  const a = t.slice(0, n), r = Ir.toLowerCase();
  return a.toLowerCase().startsWith(r + "\\") ? a : "";
}
function Yl(t, n) {
  const a = n.toLowerCase();
  return t.some((r) => a === r || a.startsWith(r + "\\"));
}
function Hh(t) {
  return t ? t.op === "is null" ? `${t.column} is null` : `${t.column} ${t.op} ${JSON.stringify(t.value)}` : "everything still kept";
}
const xi = { width: "wide", height: "tall", long_edge: "on the long side" };
function ho(t) {
  const { column: n, op: a, value: r } = t;
  if (n in xi)
    return a === "is null" ? "Files with no known size" : `Images ${a === "<=" ? `${r} px or less` : a === ">" ? `over ${r} px` : `${r} px`} ${xi[n]}`;
  if (a === "is null") return "Files of unknown kind";
  const s = Array.isArray(r) ? r.join(", ") : r;
  return n === "dir_segment" ? `Every folder named “${r}”` : n === "dir_under" ? `Everything in ${r}` : n === "ext" ? r === "" ? "Files with no extension" : `All ${s} files` : n === "root" ? `Everything in the top folder ${s}` : n === "kind" ? `Files of kind ${s}` : n === "dims" ? `Images exactly ${r}` : Number(r) ? "Files with camera info" : "Files without camera info";
}
function qh(t, n) {
  return typeof t == "string" && typeof n == "string" ? t.toLowerCase() === n.toLowerCase() : t === n;
}
function mu(t, n) {
  if (!n) return null;
  const a = t.find(
    (r) => r.term && r.term.column === n.column && r.term.op === n.op && qh(r.term.value, n.value)
  );
  return a ? a.decision : null;
}
const Us = (t, n = Lt, a = Lt, r = Lt, s = Lt) => {
  var o = Yh(), l = f(o), i = f(l), c = g(l, 2), u = f(c), d = f(u), h = g(u, 2), v = f(h);
  D(
    (p, S) => {
      Ue(l, 1, Mo(n()), "svelte-1vgp6n7"), F(i, a()), F(d, p), F(v, S);
    },
    [
      () => r() === void 0 ? "…" : gt(r()),
      () => r() === void 0 ? "" : In(s())
    ]
  ), k(t, o);
};
var Yh = /* @__PURE__ */ T('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), Uh = /* @__PURE__ */ T('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function Wh(t, n) {
  Mt(n, !0);
  let a = le(n, "counts", 3, null), r = le(n, "files", 3, null), s = le(n, "filesAt", 3, null), o = le(n, "stale", 3, !1), l = le(n, "busy", 3, !1);
  const i = /* @__PURE__ */ W(() => r() === "loading");
  var c = Uh(), u = f(c);
  let d;
  var h = g(f(u), 2), v = f(h);
  Us(v, () => "keep", () => "Kept", () => a()?.kept_paths, () => a()?.kept_bytes);
  var p = g(v, 2);
  Us(p, () => "drop", () => "Excluded", () => a()?.excluded_paths, () => a()?.excluded_bytes);
  var S = g(u, 2), m = g(f(S), 2), _ = f(m);
  let M;
  var y = f(_);
  Us(y, () => "keep", () => "Kept", () => r()?.kept_files, () => r()?.kept_bytes);
  var E = g(y, 2);
  Us(E, () => "drop", () => "Excluded", () => r()?.excluded_files, () => r()?.excluded_bytes);
  var P = g(_, 2), z = f(P), L = g(m, 2);
  let B;
  var q = f(L);
  {
    var Y = (V) => {
      var H = Wt("This can take half a minute.");
      k(V, H);
    }, R = (V) => {
      var H = Wt("Rules changed since this count. Recounting can take half a minute.");
      k(V, H);
    }, N = (V) => {
      var H = Wt();
      D(() => F(H, `Saved rules only, counted at ${s() ?? ""}.`)), k(V, H);
    }, I = (V) => {
      var H = Wt("Not counted yet.");
      k(V, H);
    };
    $(q, (V) => {
      e(i) ? V(Y) : o() ? V(R, 1) : r() ? V(N, 2) : V(I, -1);
    });
  }
  D(() => {
    d = Ue(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), M = Ue(_, 1, "svelte-1vgp6n7", null, M, { outdated: o() || e(i) }), P.disabled = e(i), F(z, e(i) ? "Counting…" : "Recount"), B = Ue(L, 1, "svelte-1vgp6n7", null, B, { stale: o() });
  }), te("click", P, function(...V) {
    n.onfiles?.apply(this, V);
  }), k(t, c), Et();
}
Ct(["click"]);
function bu(t, n) {
  const a = ({ options: r }) => r.length > 1 || r.length === 1 && r[0].count < t.total;
  return (t?.dimensions ?? []).filter(
    (r) => a(r) || n[r.name]?.length
  );
}
function Kh(t, n, a) {
  const r = n[t.name] ?? [];
  return t.one && !r.length ? a === t.options[0]?.value : r.includes(a);
}
function Gh(t, n, a) {
  if (t.one) return a === t.options[0].value ? [] : [a];
  const r = n[t.name] ?? [];
  return r.includes(a) ? r.filter((s) => s !== a) : [...r, a];
}
function _u(t, n) {
  return t.flatMap(
    (a) => (n[a.name] ?? []).map((r) => ({
      dimension: a.name,
      value: r,
      title: a.title,
      label: a.options.find((s) => s.value === r)?.label ?? String(r)
    }))
  );
}
let ki = "";
var Vh = /* @__PURE__ */ T('<span class="badge"> </span>'), Xh = /* @__PURE__ */ T('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), Zh = /* @__PURE__ */ T('<button class="link">Name people</button>'), Jh = /* @__PURE__ */ T('<button class="link">Clear</button>'), Qh = /* @__PURE__ */ T('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), $h = /* @__PURE__ */ T('<span class="n"> </span>'), eg = /* @__PURE__ */ T('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), tg = /* @__PURE__ */ T('<p class="quiet svelte-19tg5h7"> </p>'), ng = /* @__PURE__ */ T('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), ag = /* @__PURE__ */ T('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function wu(t, n) {
  Mt(n, !0);
  let a = le(n, "dimensions", 19, () => []), r = le(n, "filters", 19, () => ({})), s = le(n, "onfilter", 3, () => {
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
  }, i = (P) => {
    const [z, L] = [
      l[a()[P - 1]?.name],
      l[a()[P].name]
    ];
    return z !== void 0 && L !== void 0 && z !== L;
  };
  let c = /* @__PURE__ */ ae(Pt(ki)), u = /* @__PURE__ */ ae("");
  const d = (P) => r()[P] ?? [], h = /* @__PURE__ */ W(() => a().find((P) => P.name === e(c)) ?? a().find((P) => d(P.name).length > 0) ?? a().find(({ one: P, options: z }) => !P && z.length > 3) ?? // a list worth a look
  a()[0]), v = /* @__PURE__ */ W(() => e(u).trim().toLowerCase().split(/\s+/)), p = /* @__PURE__ */ W(() => (e(h)?.options ?? []).filter((P) => e(v).every((z) => P.label.toLowerCase().includes(z))));
  function S(P) {
    x(c, ki = P, !0), x(u, "");
  }
  function m(P) {
    P.key !== "Escape" || !e(u) || (P.preventDefault(), P.stopPropagation(), x(u, ""));
  }
  var _ = ag(), M = f(_);
  bt(M, 23, a, (P) => P.name, (P, z, L, B) => {
    const q = /* @__PURE__ */ W(() => d(e(z).name).length);
    var Y = Xh();
    let R;
    var N = f(Y), I = f(N), V = g(N, 2);
    {
      var H = (he) => {
        var Q = Vh(), X = f(Q);
        D(() => F(X, e(q))), k(he, Q);
      };
      $(V, (he) => {
        e(q) && he(H);
      });
    }
    D(
      (he) => {
        R = Ue(Y, 1, "item kind svelte-19tg5h7", null, R, he), fe(Y, "aria-selected", e(z) === e(h)), fe(Y, "data-current", e(z) === e(h)), F(I, e(z).title);
      },
      [
        () => ({
          here: e(z) === e(h),
          starts: i(e(L))
        })
      ]
    ), te("click", Y, () => S(e(z).name)), k(P, Y);
  });
  var y = g(M, 2);
  {
    var E = (P) => {
      var z = ng(), L = f(z), B = f(L), q = f(B), Y = g(B, 2);
      {
        var R = (X) => {
          var K = Zh();
          te("click", K, () => location.assign("/people")), k(X, K);
        };
        $(Y, (X) => {
          e(h).name === "person" && !fn && X(R);
        });
      }
      var N = g(Y, 2);
      {
        var I = (X) => {
          var K = Jh();
          te("click", K, () => s()(e(h).name, [])), k(X, K);
        }, V = /* @__PURE__ */ W(() => d(e(h).name).length);
        $(N, (X) => {
          e(V) && X(I);
        });
      }
      var H = g(L, 2);
      {
        var he = (X) => {
          var K = Qh();
          D(() => fe(K, "aria-label", `Search ${e(h).title ?? ""}`)), te("keydown", K, m), ys(K, () => e(u), (ye) => x(u, ye)), k(X, K);
        };
        $(H, (X) => {
          e(h).options.length > o && X(he);
        });
      }
      var Q = g(H, 2);
      bt(
        Q,
        21,
        () => e(p),
        (X) => X.value,
        (X, K) => {
          const ye = /* @__PURE__ */ W(() => Kh(e(h), r(), e(K).value));
          var ge = eg();
          let ve;
          var ce = f(ge), se = g(ce, 2), xe = f(se), ze = g(se, 2);
          {
            var Me = (Ae) => {
              var De = $h(), We = f(De);
              D((pe) => F(We, pe), [() => gt(e(K).count)]), k(Ae, De);
            };
            $(ze, (Ae) => {
              e(K).count !== null && Ae(Me);
            });
          }
          D(() => {
            ve = Ue(ge, 1, "item", null, ve, { on: e(ye) }), fe(ge, "role", e(h).one ? "radio" : "checkbox"), fe(ge, "aria-checked", e(ye)), fe(ge, "title", e(K).label), Ue(ce, 1, Mo(e(h).one ? "tickmark" : "box")), F(xe, e(K).label);
          }), te("click", ge, () => s()(e(h).name, Gh(e(h), r(), e(K).value))), k(X, ge);
        },
        (X) => {
          var K = tg(), ye = f(K);
          D((ge) => F(ye, ge), [
            () => e(u) ? `Nothing matches “${e(u).trim()}”` : "Nothing here"
          ]), k(X, K);
        }
      ), D(() => {
        fe(z, "aria-label", e(h).title), F(q, e(h).title), fe(Q, "role", e(h).one ? "radiogroup" : null), fe(Q, "aria-label", e(h).one ? e(h).title : null);
      }), k(P, z);
    };
    $(y, (P) => {
      e(h) && P(E);
    });
  }
  k(t, _), Et();
}
Ct(["click", "keydown"]);
const yu = "photolib.mix";
function rg(t, n) {
  return t[n.name] ?? n.start;
}
function sg(t, n, a) {
  const { [n.name]: r, ...s } = t;
  return a === n.start ? s : { ...s, [n.name]: a };
}
function xu(t) {
  return Object.keys(t).length > 0;
}
function og(t, n) {
  const a = new Set(n.flatMap((r) => r.sliders.map((s) => s.name)));
  return Object.fromEntries(Object.entries(t).filter(([r]) => a.has(r)));
}
function lg(t) {
  const n = Object.keys(t).sort().map((a) => `${a}:${t[a]}`);
  return n.length ? n.join(",") : void 0;
}
function ig(t, n = Math.random) {
  const a = t.filter((s) => s.style), r = {};
  for (const s of t)
    s.name === "insta" && (r.insta = 0), s.name === "quality" && (r.quality = 100);
  for (let s = n() < 0.5 ? 2 : 3; s > 0 && a.length; s--) {
    const [o] = a.splice(Math.floor(n() * a.length), 1);
    r[o.name] = 40 + 5 * Math.floor(n() * 13);
  }
  return r;
}
function cg() {
  try {
    const t = JSON.parse(localStorage.getItem(yu) ?? "{}"), n = Object.entries(t ?? {}).filter(([, a]) => Number.isInteger(a));
    return Object.fromEntries(n);
  } catch {
    return {};
  }
}
function ug(t) {
  try {
    localStorage.setItem(yu, JSON.stringify(t));
  } catch {
  }
  return t;
}
var dg = /* @__PURE__ */ T('<button class="link">Reset</button>'), fg = /* @__PURE__ */ T('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), vg = /* @__PURE__ */ T('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), hg = /* @__PURE__ */ T('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function ku(t, n) {
  Mt(n, !0);
  let a = le(n, "groups", 19, () => []), r = le(n, "mix", 19, () => ({})), s = le(n, "onmix", 3, () => {
  }), o = /* @__PURE__ */ ae(Pt({ ...r() }));
  const l = ou((M) => s()(M), 220);
  zf(() => l.now(Jl(e(o))));
  const i = /* @__PURE__ */ W(() => a().flatMap((M) => M.sliders));
  function c(M, y) {
    x(o, sg(e(o), M, y), !0), l(Jl(e(o)));
  }
  function u(M) {
    x(o, M, !0), l.now(M);
  }
  var d = hg(), h = f(d), v = g(f(h), 2), p = g(v, 2);
  {
    var S = (M) => {
      var y = dg();
      te("click", y, () => u({})), k(M, y);
    }, m = /* @__PURE__ */ W(() => xu(e(o)));
    $(p, (M) => {
      e(m) && M(S);
    });
  }
  var _ = g(h, 2);
  bt(_, 21, a, (M) => M.title, (M, y) => {
    var E = vg(), P = f(E), z = f(P), L = g(P, 2);
    bt(L, 17, () => e(y).sliders, (B) => B.name, (B, q) => {
      const Y = /* @__PURE__ */ W(() => rg(e(o), e(q)));
      var R = fg();
      let N;
      var I = f(R), V = f(I), H = g(I, 2);
      let he;
      var Q = f(H);
      D(
        (X) => {
          fe(R, "title", e(q).about), N = Ue(R, 1, "svelte-1t49skv", null, N, { moved: e(q).name in e(o) }), F(V, e(q).label), he = Nt(H, "", he, { "--at": (e(Y) + 100) / 200 }), ya(Q, e(Y)), fe(Q, "aria-label", e(q).label), fe(Q, "aria-valuetext", X);
        },
        [
          () => e(Y) === 0 ? "Not counted" : `${Math.abs(e(Y))}% ${e(Y) < 0 ? "less" : "more"}`
        ]
      ), te("input", Q, (X) => c(e(q), X.currentTarget.valueAsNumber)), te("dblclick", Q, () => c(e(q), e(q).start)), k(B, R);
    }), D(() => F(z, e(y).title)), k(M, E);
  }), te("click", v, () => u(ig(e(i)))), k(t, d), Et();
}
Ct(["click", "input", "dblclick"]);
var gg = /* @__PURE__ */ T('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function ls(t, n) {
  Mt(n, !0);
  let a = le(n, "left", 3, 0), r = /* @__PURE__ */ ae(null);
  cn(() => {
    const i = e(r).querySelector('[data-item][data-current="true"]') ?? e(r).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = gg();
  let o;
  var l = f(s);
  Rs(l, () => n.children), mn(s, (i) => x(r, i), () => e(r)), nn(s, (i) => an?.(i)), D(() => {
    fe(s, "aria-label", n.label), o = Nt(s, "", o, { left: `${a() ?? ""}px`, width: `${n.width ?? ""}px` });
  }), te("keydown", s, function(...i) {
    Fl?.apply(this, i);
  }), ta(1, s, () => fo, () => ({ duration: 180 })), ta(2, s, () => fo, () => ({ duration: 110 })), k(t, s), Et();
}
Ct(["keydown"]);
var pg = /* @__PURE__ */ T('<button role="radio" data-item=""> </button>'), mg = /* @__PURE__ */ T('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), bg = /* @__PURE__ */ T('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), _g = /* @__PURE__ */ T("<!> <!>", 1), wg = /* @__PURE__ */ T('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), yg = /* @__PURE__ */ T('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Su(t, n) {
  Mt(n, !0);
  let a = le(n, "offered", 3, null), r = le(n, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = le(n, "none", 3, !1), o = le(n, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ W(() => a()?.levels ?? []), i = /* @__PURE__ */ W(() => n.stacking.level ?? a()?.default);
  let c = /* @__PURE__ */ ae(null);
  function u(E) {
    const P = { ...n.stacking, ...E };
    r().photos > 0 ? x(c, P, !0) : o()(P);
  }
  function d(E) {
    E !== e(i) && u({ level: E === a().default ? null : E });
  }
  var h = yg(), v = f(h), p = g(f(v), 2);
  let S;
  var m = g(v, 2);
  {
    var _ = (E) => {
      var P = _g(), z = Ke(P);
      {
        var L = (Y) => {
          var R = mg(), N = g(f(R), 2);
          bt(N, 21, () => e(l), (H) => H.value, (H, he) => {
            var Q = pg();
            let X;
            var K = f(Q);
            D(() => {
              X = Ue(Q, 1, "segment", null, X, { on: e(he).value === e(i) }), fe(Q, "aria-checked", e(he).value === e(i)), F(K, e(he).label);
            }), te("click", Q, () => d(e(he).value)), k(H, Q);
          });
          var I = g(N, 2), V = f(I);
          D((H) => F(V, H), [
            () => e(l).find((H) => H.value === e(i))?.hint ?? ""
          ]), k(Y, R);
        };
        $(z, (Y) => {
          e(l).length && Y(L);
        });
      }
      var B = g(z, 2);
      {
        var q = (Y) => {
          var R = bg();
          k(Y, R);
        };
        $(B, (Y) => {
          s() && Y(q);
        });
      }
      k(E, P);
    };
    $(m, (E) => {
      n.stacking.on && E(_);
    });
  }
  var M = g(m, 2);
  {
    var y = (E) => {
      var P = wg(), z = f(P), L = f(z), B = g(z, 2), q = f(B), Y = g(q, 2);
      D(
        (R) => F(L, `This clears your selection of ${R ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => gt(r().photos)]
      ), te("click", q, () => x(c, null)), te("click", Y, () => {
        const R = e(c);
        x(c, null), o()(R);
      }), k(E, P);
    };
    $(M, (E) => {
      e(c) && E(y);
    });
  }
  D(() => {
    fe(v, "aria-checked", n.stacking.on), S = Ue(p, 1, "switch", null, S, { on: n.stacking.on });
  }), te("click", v, () => u({ on: !n.stacking.on })), k(t, h), Et();
}
Ct(["click"]);
const tn = 4, Hr = 220, Mu = 380, go = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, Si = 384, xg = 0.9;
function kg(t, n, a, r) {
  return t.w && t.h && Math.max(t.w, t.h) <= Si ? !1 : Math.max(n, a) * r >= Si * xg;
}
const Sg = 3;
function Eu(t, n) {
  const a = (n.m?.length ?? 1) - 1;
  return (go[t]?.steps.slice(0, Math.max(0, a)) ?? []).reduce((s, o) => s + o, 0);
}
function Ro(t) {
  return !t.w || !t.h || t.w <= 0 || t.h <= 0 ? 1 : Math.min(Math.max(t.w / t.h, 0.2), 5);
}
const Ul = 28, bl = 34, Mg = 24, po = 28, Tu = 14, Mi = 6, Eg = 2, Tg = 0.375, Ag = 0.95, Rg = 2e-3, Pg = 0.01, zg = 0.12, Cg = 960, Og = 0.02, Lg = 800, Ng = 640, Ig = 1.5, Dg = 3, Wl = 8;
function ka(t, n, a) {
  let r = t[n].d ?? "";
  for (let s = n + 1; a && s <= n + Wl && s < t.length; s++) {
    const o = t[s].d ?? "";
    (a === "newest" ? o > r : o < r) && (r = o);
  }
  return r || null;
}
const Ei = 2 ** 20;
function Fg(t, n, a, r, s, o) {
  const l = new Float64Array(t.length - n + 1), i = new Float64Array(l.length), c = new Int32Array(l.length);
  let u = s && n > 0 ? ka(t, n - 1, s) : void 0;
  for (let h = n; h < t.length; h++) {
    const v = Math.round(Ro(t[h]) * Ei) / Ei, p = s ? ka(t, h, s) : u;
    l[h - n + 1] = l[h - n] + v, i[h - n + 1] = i[h - n] + v * Eu(r, t[h]), c[h - n + 1] = c[h - n] + (p === u ? 0 : 1), u = p;
  }
  const d = (h, v) => c[v - n] - c[h - n];
  return {
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (h, v) => l[v - n] - l[h - n],
    /** How many days start from `a` up to `b`. */
    started: d,
    /** Whether a day starts at `at`. Without an `order` the sheet is all one. */
    starts: (h) => d(h, h + 1) > 0,
    /** `a` up to `b` on one row: the height that fills it. */
    fill(h, v) {
      const p = d(h + 1, v), S = o ? (po + tn) * d(h, v) + Tu * p : (Ul - tn) * p;
      return (a - tn * (v - h - 1) - S + i[v - n] - i[h - n]) / (l[v - n] - l[h - n]);
    }
  };
}
function jg(t, n, a, r, s, { fill: o, starts: l, started: i }) {
  const c = n - t, u = new Uint8Array(c);
  for (let m = t, _; m < n; m = _) {
    for (_ = m + 1; _ < n && !l(_); ) _++;
    (s || !l(m) || o(m, _) < a * Ag) && u.fill(1, m - t, _ - t);
  }
  const d = (m) => m === t || m === n || l(m) || u[m - t] === 1, h = new Float64Array(c + 1).fill(1 / 0), v = new Int32Array(c + 1), p = new Uint8Array(c + 1);
  h[0] = 0;
  for (let m = t + 1; m <= n; m++) {
    if (!d(m)) continue;
    const _ = m === n ? r : l(m), M = u[m - 1 - t];
    for (let y = m - 1; y >= t && !(u[y - t] !== M || M && !s && i(y + 1, m)); y--) {
      if (!d(y)) continue;
      const E = o(y, m);
      let P = Math.log(E / a) ** 2;
      if (E < a && P >= h[m - t]) break;
      let z = 0;
      if (E > a) {
        const B = Rg + (_ ? Pg : zg) * (1 - a / E);
        m === n && !r ? P = 0 : !s && B < P && ([P, z] = [B, 1]);
      }
      s && !l(y) && i(y + 1, m) && (P += Og);
      const L = h[y - t] + P;
      L < h[m - t] && (h[m - t] = L, v[m - t] = y, p[m - t] = z);
    }
  }
  const S = [];
  for (let m = n; m > t; m = S[0].from) {
    const _ = v[m - t];
    S.unshift({ from: _, to: m, height: o(_, m), short: p[m - t] === 1 });
  }
  return S;
}
function Bg(t, n, a, r, s, o, l, i, c) {
  const u = r || !l ? t.length : t.length - Wl, d = Fg(t, n, a, o, l, i), h = a <= Ng && c >= Mu, v = h ? a * Ig : c / (1 + Tg * c / a), p = h ? a * Dg : Lg, S = a <= Cg;
  let m = n, _ = n;
  for (; m < u; ) {
    for (; _ < u && d.wide(m, _) * v < a * Mi; ) _++;
    const M = d.wide(m, _) * v < a * Mi;
    if (M && !r) break;
    const y = jg(m, _, v, M, S, d);
    M || (y.length = Math.max(1, y.length - Eg));
    for (const E of y) {
      const P = E.short || E.height > p;
      s(E.from, E.to, Math.round(P ? v : E.height), P), m = E.to;
    }
  }
  return m;
}
function to(t, n, a, r, s, o, l = null, i = !1, c = Hr) {
  const u = t[t.length - 1];
  let d = u ? u.top + u.height + tn : 0;
  return Bg(n, a, r, s, (v, p, S, m = !1) => {
    const _ = [];
    for (let y = v; l && y < p; y++) {
      const E = ka(n, y, l), P = y > 0 ? ka(n, y - 1, l) : void 0;
      E !== P && _.push({ at: y, day: E, month: P === void 0 || E?.slice(0, 7) !== P?.slice(0, 7) });
    }
    const M = _.length && !i ? bl + (v > 0 ? Mg : 0) : 0;
    t.push({ top: d + M, height: S, from: v, to: p, lead: M, loose: m, days: _, beside: i }), d += M + S + tn;
  }, o, l, i, c);
}
function Ea(t, n, a, r) {
  const s = [];
  let o = 0;
  for (let l = t.from; l < t.to; l++) {
    t.days?.some((d) => d.at === l) && (t.beside ? o += po + tn + (l > t.from ? Tu : 0) : l > t.from && (o += Ul - tn));
    const i = Eu(r, n[l]), c = Math.round(Ro(n[l]) * (t.height - i)), u = l === t.to - 1 && !t.loose && o + c > a * 0.8 ? a - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + tn;
  }
  return s;
}
function Uo(t, n, a, r) {
  if (!t.days.length) return [];
  const s = Ea(t, n, a, r);
  return t.beside ? t.days.map((o, l) => {
    const i = s[o.at - t.from].x - tn - po;
    return { ...o, beside: !0, leads: l === 0, x: i, w: po, top: t.top, height: t.height };
  }) : t.days.map((o, l) => {
    const i = s[o.at - t.from], c = t.days[l + 1], u = c ? s[c.at - t.from].x - Ul / 2 : a;
    return { ...o, x: i.x, w: u - i.x, top: t.top - bl, height: bl };
  });
}
function Hg(t, n) {
  const a = (t.m ?? []).filter((r) => r.id !== t.id);
  return a.length <= n ? a : Array.from({ length: n }, (r, s) => a[Math.floor((s + 0.5) * a.length / n)]);
}
function hs(t, n) {
  return go[t] ? Hg(n, go[t].steps.length) : [];
}
function Kl(t, n, a, r) {
  const { steps: s, lean: o } = go[t], l = Math.min(o, a * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, n).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / a, h = (v) => ({ y: -v - r * (1 - d) / 2, s: d });
    return { rest: h(i), open: h(i + Sg * (u + 1) / n) };
  });
}
function Wo(t, n, a, r, s) {
  const o = yn(t, r.top, r.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = t[i];
    if (!(c.top > r.bottom || c.top + c.height < r.top))
      for (const u of Ea(c, n, a, s))
        c.top + u.dy > r.bottom || u.x <= r.right && u.x + u.w >= r.left && l.push(u.index);
  }
  return l;
}
function yn(t, n, a) {
  if (!t.length) return null;
  let r = 0, s = t.length - 1;
  for (; r < s; ) {
    const l = r + s >> 1;
    t[l].top + t[l].height < n ? r = l + 1 : s = l;
  }
  const o = r;
  for (s = t.length - 1; r < s; ) {
    const l = r + s + 1 >> 1;
    t[l].top <= a ? r = l : s = l - 1;
  }
  return [o, Math.max(o, r)];
}
const Dr = [95, 125, 165, Hr, 290, Mu], Gl = Dr.flatMap((t, n) => n ? [Math.round(Math.sqrt(Dr[n - 1] * t)), t] : [t]);
function Rr(t) {
  const n = (a) => Math.abs(Math.log(a / t));
  return Gl.reduce((a, r) => n(r) < n(a) ? r : a);
}
const xs = Dr[0], Vl = Dr[Dr.length - 1], Au = "photos.zoom";
function ms(t, n, a = Dr) {
  const r = Rr(t);
  return (n > 0 ? a.find((s) => s > r) : a.filter((s) => s < r).at(-1)) ?? null;
}
function Ru(t) {
  return 100 * Math.log(t / xs) / Math.log(Vl / xs);
}
function Pu(t) {
  return Math.round(xs * (Vl / xs) ** (t / 100));
}
function qg() {
  const t = Number(localStorage.getItem(Au));
  return t >= xs && t <= Vl ? t : Hr;
}
function Yg(t) {
  return localStorage.setItem(Au, String(t)), t;
}
var Ug = /* @__PURE__ */ T('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), Wg = /* @__PURE__ */ T('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function Ti(t, n) {
  Mt(n, !0);
  const a = (h, v = Lt, p = Lt, S = Lt, m = Lt, _ = Lt, M = Lt, y = Lt, E = Lt) => {
    const P = /* @__PURE__ */ W(() => ms(n.size, v()));
    var z = Ug(), L = f(z), B = f(L);
    D(() => {
      fe(z, "title", S()), fe(z, "aria-label", p()), fe(z, "aria-disabled", e(P) === null), fe(B, "x", m()), fe(B, "y", _()), fe(B, "width", M()), fe(B, "height", y()), fe(B, "rx", E());
    }), te("click", z, () => e(P) !== null && n.onzoom(e(P))), k(h, z);
  }, r = /* @__PURE__ */ W(() => Ru(n.size));
  function s(h) {
    const v = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[h.key];
    if (!v) return;
    h.preventDefault();
    const p = ms(n.size, v, Gl);
    p !== null && n.onzoom(p);
  }
  var o = Wg(), l = f(o);
  a(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = g(l, 2);
  let c;
  var u = g(f(i), 6), d = g(i, 2);
  a(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), D(
    (h) => {
      c = Nt(i, "", c, { "--at": e(r) / 100 }), fe(u, "aria-valuetext", `${h ?? ""} pixels tall`), ya(u, e(r));
    },
    [() => Rr(n.size)]
  ), te("keydown", u, s), te("input", u, (h) => n.onzoom(Pu(h.currentTarget.valueAsNumber))), k(t, o), Et();
}
Ct(["click", "keydown", "input"]);
var Kg = /* @__PURE__ */ T('<span class="badge"> </span>'), Gg = /* @__PURE__ */ T("Filters<!>", 1), Vg = /* @__PURE__ */ T('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), Xg = /* @__PURE__ */ T('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Zg = /* @__PURE__ */ T('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), Jg = /* @__PURE__ */ T('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Qg = /* @__PURE__ */ T('<button class="link svelte-zne36e">Clear all</button>'), $g = /* @__PURE__ */ T("<div><!> <!></div>"), ep = /* @__PURE__ */ T('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), tp = /* @__PURE__ */ T('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), np = /* @__PURE__ */ T('<button role="radio" data-item=""> </button>'), ap = /* @__PURE__ */ T('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), rp = /* @__PURE__ */ T('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), sp = /* @__PURE__ */ T('<button class="item" data-item=""><span class="name">Sign out</span></button>'), op = /* @__PURE__ */ T('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button> <button class="item" data-item=""><span class="name">Triaged out</span></button>', 1), lp = /* @__PURE__ */ T('<div class="sorts svelte-zne36e" data-col=""><!></div>'), ip = /* @__PURE__ */ T('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), cp = /* @__PURE__ */ T('<button class="menu go">Stack these</button>'), up = /* @__PURE__ */ T('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), dp = /* @__PURE__ */ T('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), fp = /* @__PURE__ */ T('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), vp = /* @__PURE__ */ T('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function hp(t, n) {
  Mt(n, !0);
  const a = (ne, _e = Lt, Ze) => {
    let tt = /* @__PURE__ */ Ms(() => xl(Ze?.(), !1));
    var st = Vg();
    let je;
    var qe = f(st);
    {
      var Ve = (pt) => {
        var ft = Wt();
        D(() => F(ft, e(ze))), k(pt, ft);
      }, Je = (pt) => {
        var ft = Wt("Style");
        k(pt, ft);
      }, ut = (pt) => {
        var ft = Gg(), Dt = g(Ke(ft));
        {
          var jt = (St) => {
            var Kt = Kg(), we = f(Kt);
            D(() => F(we, e(Me))), k(St, Kt);
          };
          $(Dt, (St) => {
            e(Me) && St(jt);
          });
        }
        k(pt, ft);
      }, mt = (pt) => {
        var ft = Wt();
        D(() => F(ft, i().on ? "Stacks" : "Stacks off")), k(pt, ft);
      };
      $(qe, (pt) => {
        _e() === "sort" ? pt(Ve) : _e() === "mix" ? pt(Je, 1) : _e() === "filters" ? pt(ut, 2) : pt(mt, -1);
      });
    }
    D(() => {
      je = Ue(st, 1, "menu svelte-zne36e", null, je, { open: e(X) === _e(), on: e(tt) }), fe(st, "aria-expanded", e(X) === _e());
    }), te("click", st, (pt) => Fe(_e(), pt)), k(ne, st);
  };
  let r = le(n, "facets", 3, null), s = le(n, "filters", 19, () => ({})), o = le(n, "sort", 3, "newest"), l = le(n, "dates", 3, null), i = le(n, "stacking", 19, () => ({ on: !1, level: null })), c = le(n, "total", 3, null), u = le(n, "tiles", 3, null), d = le(n, "stacked", 3, null), h = le(n, "loading", 3, !1), v = le(n, "day", 3, null), p = le(n, "selecting", 3, !1), S = le(n, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), m = le(n, "onfilter", 3, () => {
  }), _ = le(n, "onsort", 3, () => {
  }), M = le(n, "mixes", 3, null), y = le(n, "mix", 19, () => ({})), E = le(n, "onmix", 3, () => {
  }), P = le(n, "ondates", 3, () => {
  }), z = le(n, "onstack", 3, () => {
  }), L = le(n, "onzoom", 3, () => {
  }), B = le(n, "onclear", 3, () => {
  }), q = le(n, "onday", 3, () => {
  }), Y = le(n, "onleaveday", 3, () => {
  }), R = le(n, "onselecting", 3, () => {
  }), N = le(n, "oncopy", 3, () => {
  }), I = le(n, "ondeselect", 3, () => {
  }), V = le(n, "onstackthese", 3, null), H = le(n, "fixing", 3, !1), he = le(n, "ontriage", 3, () => {
  }), Q = le(n, "onsignout", 3, null), X = /* @__PURE__ */ ae(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more"
  ), K = /* @__PURE__ */ ae(null), ye = /* @__PURE__ */ ae(0), ge = /* @__PURE__ */ ae(null);
  const ve = /* @__PURE__ */ W(() => u() ?? c()), ce = /* @__PURE__ */ W(() => i().on ? d() ?? 0 : 0), se = /* @__PURE__ */ W(() => bu(r(), s())), xe = /* @__PURE__ */ W(() => r()?.sorts ?? []), ze = /* @__PURE__ */ W(() => e(xe).find((ne) => ne.value === o())?.label ?? o()), Me = /* @__PURE__ */ W(() => Object.values(s()).reduce((ne, _e) => ne + _e.length, 0)), Ae = /* @__PURE__ */ W(() => _u(e(se), s()));
  function De(ne) {
    m()(ne.dimension, s()[ne.dimension].filter((_e) => _e !== ne.value));
  }
  let We = /* @__PURE__ */ ae(!1);
  const pe = /* @__PURE__ */ W(() => e(X) === "filters" ? e(We) : e(Ae).length > 0), Te = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, Z = /* @__PURE__ */ W(() => Math.min(Te[e(X)] ?? 0, e(ye))), ie = /* @__PURE__ */ W(() => Math.max(0, Math.min((e(ge)?.offsetLeft ?? 0) - 13, e(ye) - e(Z))));
  function Fe(ne, _e) {
    x(ge, _e.currentTarget, !0), x(We, e(Ae).length > 0), x(X, e(X) === ne ? "" : ne, !0);
  }
  function Ge() {
    x(X, ""), e(ge)?.focus({ preventScroll: !0 });
  }
  function Xe(ne) {
    ne.key === "Escape" && e(X) && Ge();
  }
  function Be(ne) {
    e(X) && !ne.target.closest(".popover, [aria-haspopup]") && x(X, "");
  }
  function et(ne) {
    e(X) && !ne.target.closest(".popover, [aria-haspopup]") && x(X, "");
  }
  zt(() => {
    v()?.day, x(X, "");
  }), cn(() => {
    const ne = new ResizeObserver(([_e]) => {
      const Ze = Math.round(_e.borderBoxSize?.[0]?.blockSize ?? _e.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Ze + "px");
    });
    return ne.observe(e(K)), () => {
      ne.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var rt = vp();
  kt("keydown", Vt, Xe), kt("pointerdown", Vt, Be), kt("focusin", Vt, et);
  var nt = Ke(rt), ct = f(nt), wt = f(ct);
  let He;
  var Qe = f(wt), de = f(Qe), ue = f(de), Ee = g(de, 2), Re = f(Ee), lt = g(Ee, 2);
  {
    var dt = (ne) => {
      var _e = Xg(), Ze = g(Ke(_e), 2), tt = f(Ze), st = g(Ze, 2), je = f(st);
      D(
        (qe) => {
          F(tt, qe), F(je, e(ce) === 1 ? "stack" : "stacks");
        },
        [() => gt(e(ce))]
      ), k(ne, _e);
    };
    $(lt, (ne) => {
      e(ce) && ne(dt);
    });
  }
  nn(wt, (ne) => an?.(ne));
  var Tt = g(ct, 2), J = f(Tt);
  let oe;
  var Ce = f(J);
  {
    var Oe = (ne) => {
      var _e = Zg(), Ze = Ke(_e), tt = f(Ze), st = g(Ze, 2), je = f(st), qe = g(je, 2), Ve = f(qe), Je = g(qe, 2), ut = g(st, 2), mt = f(ut);
      a(mt, () => "stacks", () => !i().on);
      var pt = g(mt, 2);
      Ti(pt, {
        get size() {
          return n.size;
        },
        get onzoom() {
          return L();
        }
      });
      var ft = g(pt, 2);
      ml(ft, {}), D(
        (Dt, jt, St) => {
          fe(je, "title", Dt), je.disabled = !v().previous, F(Ve, jt), fe(Je, "title", St), Je.disabled = !v().next;
        },
        [
          () => v().previous ? Ma(v().previous) : "No earlier photos",
          () => Ma(v().day),
          () => v().next ? Ma(v().next) : "No later photos"
        ]
      ), te("click", tt, () => Y()()), te("click", je, () => q()(v().previous)), te("click", Je, () => q()(v().next)), k(ne, _e);
    }, at = (ne) => {
      var _e = ep(), Ze = Ke(_e), tt = f(Ze);
      a(tt, () => "sort");
      var st = g(tt, 2);
      {
        var je = (we) => {
          {
            let Ye = /* @__PURE__ */ W(() => xu(y()));
            a(we, () => "mix", () => e(Ye));
          }
        };
        $(st, (we) => {
          M() && we(je);
        });
      }
      var qe = g(st, 2);
      a(qe, () => "filters", () => e(Me) > 0);
      var Ve = g(qe, 2);
      a(Ve, () => "stacks", () => !i().on);
      var Je = g(Ve, 2);
      let ut;
      var mt = g(Je, 2);
      {
        var pt = (we) => {
          var Ye = $g();
          let $e;
          var yt = f(Ye);
          bt(yt, 17, () => e(Ae), (Bt) => Bt.dimension + " " + Bt.value, (Bt, Ht) => {
            var bn = Jg(), fa = f(bn), na = f(fa);
            D(() => {
              fe(bn, "title", `${e(Ht).title ?? ""}: ${e(Ht).label ?? ""}`), fe(bn, "aria-label", `Remove ${e(Ht).title ?? ""}: ${e(Ht).label ?? ""}`), F(na, e(Ht).label);
            }), te("click", bn, () => De(e(Ht))), k(Bt, bn);
          });
          var Xt = g(yt, 2);
          {
            var Gt = (Bt) => {
              var Ht = Qg();
              te("click", Ht, () => B()()), k(Bt, Ht);
            };
            $(Xt, (Bt) => {
              e(Ae).length > 1 && Bt(Gt);
            });
          }
          D(() => $e = Ue(Ye, 1, "chips svelte-zne36e", null, $e, { waiting: !e(pe) })), k(we, Ye);
        };
        $(mt, (we) => {
          (e(Ae).length || e(pe)) && we(pt);
        });
      }
      var ft = g(Ze, 2), Dt = f(ft);
      Ti(Dt, {
        get size() {
          return n.size;
        },
        get onzoom() {
          return L();
        }
      });
      var jt = g(Dt, 2);
      ml(jt, {});
      var St = g(jt, 2);
      let Kt;
      D(() => {
        ut = Ue(Je, 1, "menu svelte-zne36e", null, ut, { on: p() }), fe(Je, "aria-checked", p()), Kt = Ue(St, 1, "menu round svelte-zne36e", null, Kt, { open: e(X) === "more" }), fe(St, "aria-expanded", e(X) === "more");
      }), te("click", Je, () => R()(!p())), te("click", St, (we) => Fe("more", we)), k(ne, _e);
    };
    $(Ce, (ne) => {
      v() ? ne(Oe) : ne(at, -1);
    });
  }
  nn(J, (ne) => an?.(ne));
  var it = g(J, 2);
  {
    var Ie = (ne) => {
      ls(ne, {
        label: "Sort",
        get left() {
          return e(ie);
        },
        get width() {
          return e(Z);
        },
        children: (_e, Ze) => {
          var tt = rp(), st = Ke(tt);
          bt(st, 23, () => e(xe), (Ve) => Ve.value, (Ve, Je, ut) => {
            var mt = tp();
            let pt;
            var ft = f(mt), Dt = f(ft);
            D(() => {
              pt = Ue(mt, 1, "item svelte-zne36e", null, pt, {
                pair: e(ut) > 0 && e(ut) % 2 === 0,
                on: e(Je).value === o()
              }), fe(mt, "aria-checked", e(Je).value === o()), fe(mt, "data-current", e(Je).value === o()), F(Dt, e(Je).label);
            }), te("click", mt, () => {
              _()(e(Je).value), Ge();
            }), k(Ve, mt);
          });
          var je = g(st, 2);
          {
            var qe = (Ve) => {
              var Je = ap(), ut = g(f(Je), 2);
              bt(ut, 21, () => Nl, (mt) => mt.value, (mt, pt) => {
                var ft = np();
                let Dt;
                var jt = f(ft);
                D(() => {
                  Dt = Ue(ft, 1, "segment", null, Dt, { on: e(pt).value === l() }), fe(ft, "aria-checked", e(pt).value === l()), F(jt, e(pt).label);
                }), te("click", ft, () => P()(e(pt).value)), k(mt, ft);
              }), k(Ve, Je);
            };
            $(je, (Ve) => {
              l() !== null && Ve(qe);
            });
          }
          k(_e, tt);
        },
        $$slots: { default: !0 }
      });
    }, U = (ne) => {
      ls(ne, {
        label: "Style",
        get left() {
          return e(ie);
        },
        get width() {
          return e(Z);
        },
        children: (_e, Ze) => {
          ku(_e, {
            get groups() {
              return M();
            },
            get mix() {
              return y();
            },
            get onmix() {
              return E();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, be = (ne) => {
      ls(ne, {
        label: "Filters",
        get left() {
          return e(ie);
        },
        get width() {
          return e(Z);
        },
        children: (_e, Ze) => {
          wu(_e, {
            get dimensions() {
              return e(se);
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
    }, Le = (ne) => {
      ls(ne, {
        label: "Stacks",
        get left() {
          return e(ie);
        },
        get width() {
          return e(Z);
        },
        children: (_e, Ze) => {
          {
            let tt = /* @__PURE__ */ W(() => r()?.stacking), st = /* @__PURE__ */ W(() => !h() && c() !== null && c() === u());
            Su(_e, {
              get stacking() {
                return i();
              },
              get offered() {
                return e(tt);
              },
              get selected() {
                return S();
              },
              get none() {
                return e(st);
              },
              get onstack() {
                return z();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, re = (ne) => {
      ls(ne, {
        label: "More",
        get left() {
          return e(ie);
        },
        get width() {
          return e(Z);
        },
        children: (_e, Ze) => {
          var tt = lp(), st = f(tt);
          {
            var je = (Ve) => {
              var Je = sp();
              te("click", Je, () => Q()()), k(Ve, Je);
            }, qe = (Ve) => {
              var Je = op(), ut = Ke(Je), mt = g(ut, 2), pt = g(mt, 2), ft = g(pt, 2);
              te("click", ut, () => location.assign("/add")), te("click", mt, () => location.assign("/people")), te("click", pt, () => he()()), te("click", ft, () => location.assign("/out")), k(Ve, Je);
            };
            $(st, (Ve) => {
              Q() ? Ve(je) : Ve(qe, -1);
            });
          }
          k(_e, tt);
        },
        $$slots: { default: !0 }
      });
    };
    $(it, (ne) => {
      e(X) === "sort" ? ne(Ie) : e(X) === "mix" && M() ? ne(U, 1) : e(X) === "filters" ? ne(be, 2) : e(X) === "stacks" ? ne(Le, 3) : e(X) === "more" && ne(re, 4);
    });
  }
  mn(nt, (ne) => x(K, ne), () => e(K));
  var me = g(nt, 2);
  {
    var Se = (ne) => {
      var _e = fp(), Ze = f(_e);
      {
        var tt = (je) => {
          var qe = up(), Ve = Ke(qe), Je = f(Ve), ut = f(Je), mt = g(Je, 2), pt = f(mt), ft = g(mt, 2);
          {
            var Dt = (Ye) => {
              var $e = ip(), yt = g(Ke($e), 2), Xt = f(yt), Gt = g(yt, 2), Bt = f(Gt);
              D(
                (Ht) => {
                  F(Xt, Ht), F(Bt, S().stacks === 1 ? "stack" : "stacks");
                },
                [() => gt(S().stacks)]
              ), k(Ye, $e);
            };
            $(ft, (Ye) => {
              S().stacks && Ye(Dt);
            });
          }
          var jt = g(Ve, 2);
          {
            var St = (Ye) => {
              var $e = cp();
              D(() => $e.disabled = H()), te("click", $e, () => V()()), k(Ye, $e);
            };
            $(jt, (Ye) => {
              V() && Ye(St);
            });
          }
          var Kt = g(jt, 2), we = g(Kt, 2);
          D(
            (Ye) => {
              F(ut, Ye), F(pt, S().photos === 1 ? "photo" : "photos");
            },
            [() => gt(S().photos)]
          ), te("click", Kt, () => N()()), te("click", we, () => I()()), k(je, qe);
        }, st = (je) => {
          var qe = dp(), Ve = g(Ke(qe), 2);
          te("click", Ve, () => R()(!1)), k(je, qe);
        };
        $(Ze, (je) => {
          S().photos ? je(tt) : je(st, -1);
        });
      }
      nn(_e, (je) => an?.(je)), ta(1, _e, () => vo, () => ({ duration: 180 })), ta(2, _e, () => vo, () => ({ duration: 120 })), k(ne, _e);
    };
    $(me, (ne) => {
      p() && !v() && ne(Se);
    });
  }
  D(
    (ne) => {
      He = Ue(wt, 1, "glass lifts tally svelte-zne36e", null, He, { paired: i().on, loading: h() }), fe(wt, "aria-busy", h()), F(ue, ne), F(Re, e(ve) === 1 ? "photo" : "photos"), oe = Ue(J, 1, "glass lifts bar svelte-zne36e", null, oe, { chipped: e(pe) });
    },
    [() => e(ve) === null ? "…" : gt(e(ve))]
  ), Ya(Tt, "clientWidth", (ne) => x(ye, ne)), k(t, rt), Et();
}
Ct(["click"]);
function gp(t) {
  const n = t - 1;
  return n * n * n + 1;
}
function pp(t, { delay: n = 0, duration: a = 400, easing: r = gp, axis: s = "y" } = {}) {
  const o = getComputedStyle(t), l = +o.opacity, i = s === "y" ? "height" : "width", c = parseFloat(o[i]), u = s === "y" ? ["top", "bottom"] : ["left", "right"], d = u.map(
    (M) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${M[0].toUpperCase()}${M.slice(1)}`
    )
  ), h = parseFloat(o[`padding${d[0]}`]), v = parseFloat(o[`padding${d[1]}`]), p = parseFloat(o[`margin${d[0]}`]), S = parseFloat(o[`margin${d[1]}`]), m = parseFloat(
    o[`border${d[0]}Width`]
  ), _ = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: n,
    duration: a,
    easing: r,
    css: (M) => `overflow: hidden;opacity: ${Math.min(M * 20, 1) * l};${i}: ${M * c}px;padding-${u[0]}: ${M * h}px;padding-${u[1]}: ${M * v}px;margin-${u[0]}: ${M * p}px;margin-${u[1]}: ${M * S}px;border-${u[0]}-width: ${M * m}px;border-${u[1]}-width: ${M * _}px;min-${i}: 0`
  };
}
var mp = /* @__PURE__ */ zn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function ks(t, n) {
  const a = {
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
  var r = mp(), s = f(r);
  D(() => fe(s, "d", a[n.name])), k(t, r);
}
var bp = /* @__PURE__ */ T('<div role="dialog" tabindex="-1"><!></div>');
function is(t, n) {
  Mt(n, !0);
  let a = le(n, "slim", 3, !1), r = /* @__PURE__ */ ae(null);
  cn(() => e(r).focus({ preventScroll: !0 }));
  function s(c, { duration: u }) {
    const d = matchMedia("(prefers-reduced-motion: reduce)").matches;
    return c.style.transformOrigin = `${n.from - c.offsetLeft}px calc(100% + 30px)`, {
      duration: d ? 0 : u,
      css: (h) => {
        const v = (1 - h) ** 3;
        return `opacity: ${Math.min(1, h * 1.6)}; transform: translateY(${10 * v}px) scale(${1 - 0.1 * v})`;
      }
    };
  }
  var o = bp();
  let l;
  var i = f(o);
  Rs(i, () => n.children), mn(o, (c) => x(r, c), () => e(r)), nn(o, (c) => an?.(c)), D(() => {
    l = Ue(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: a() }), fe(o, "aria-label", n.label);
  }), te("keydown", o, function(...c) {
    Fl?.apply(this, c);
  }), ta(1, o, () => s, () => ({ duration: 240 })), ta(2, o, () => s, () => ({ duration: 120 })), k(t, o), Et();
}
Ct(["keydown"]);
var _p = /* @__PURE__ */ T('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function wp(t, n) {
  Mt(n, !0);
  let a = /* @__PURE__ */ ae(!1);
  const r = /* @__PURE__ */ W(() => Ru(n.size) / 100);
  function s(m) {
    const _ = ms(n.size, m);
    _ !== null && n.onzoom(_);
  }
  function o(m) {
    const _ = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[m.key];
    _ && (m.preventDefault(), m.stopPropagation(), s(_));
  }
  var l = _p();
  let i, c;
  var u = f(l), d = f(u);
  ks(d, { name: "smaller" });
  var h = g(u, 2), v = g(f(h), 4), p = g(h, 2), S = f(p);
  ks(S, { name: "larger" }), D(
    (m, _) => {
      i = Ue(l, 1, "zoom svelte-ta6yz", null, i, { held: e(a) }), c = Nt(l, "", c, { "--at": e(r) }), u.disabled = m, fe(v, "aria-valuetext", `${n.size ?? ""} pixels tall`), ya(v, e(r) * 100), p.disabled = _;
    },
    [
      () => ms(n.size, -1) === null,
      () => ms(n.size, 1) === null
    ]
  ), te("click", u, () => s(-1)), te("input", v, (m) => n.onzoom(Pu(m.currentTarget.valueAsNumber))), te("keydown", v, o), te("pointerdown", v, () => x(a, !0)), te("pointerup", v, () => x(a, !1)), kt("pointercancel", v, () => x(a, !1)), te("change", v, () => x(a, !1)), te("click", p, () => s(1)), k(t, l), Et();
}
Ct([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const wr = (t, n = Lt, a = Lt, r = Lt, s) => {
  let o = /* @__PURE__ */ Ms(() => xl(s?.(), !1));
  var l = kp(), i = f(l);
  ks(i, {
    get name() {
      return n();
    }
  }), D(() => {
    fe(l, "aria-label", a()), l.disabled = e(o);
  }), te("click", l, function(...c) {
    r()?.apply(this, c);
  }), k(t, l);
}, Ai = (t, n = Lt, a = Lt, r = Lt, s = Lt) => {
  var o = Ep();
  bt(o, 21, a, (l) => l.value, (l, i) => {
    var c = Mp();
    let u;
    var d = f(c);
    D(() => {
      u = Ue(c, 1, "segment svelte-cmxzsd", null, u, { on: e(i).value === r() }), fe(c, "aria-checked", e(i).value === r()), F(d, e(i).label);
    }), te("click", c, () => s()(e(i).value)), k(l, c);
  }), D(() => fe(o, "aria-label", n())), k(t, o);
};
var yp = /* @__PURE__ */ T('<span class="badge svelte-cmxzsd"> </span>'), xp = /* @__PURE__ */ T('<button aria-haspopup="dialog"><!> <!></button>'), kp = /* @__PURE__ */ T('<button class="tool svelte-cmxzsd"><!></button>'), Sp = /* @__PURE__ */ T("<!> <!> <!>", 1), Mp = /* @__PURE__ */ T('<button role="radio" data-item=""> </button>'), Ep = /* @__PURE__ */ T('<div class="segments" role="radiogroup" data-row=""></div>'), Tp = /* @__PURE__ */ T('<button aria-label="Sign out"><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd">Sign out</span></span></button>'), Ap = /* @__PURE__ */ T('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Rp = /* @__PURE__ */ T('<div class="chips svelte-cmxzsd"></div>'), Pp = /* @__PURE__ */ T('<small class="svelte-cmxzsd"> </small>'), zp = /* @__PURE__ */ T('<strong class="svelte-cmxzsd"> </strong> <!>', 1), Cp = /* @__PURE__ */ T('<strong class="svelte-cmxzsd">Tap photos</strong>'), Op = /* @__PURE__ */ T('<button class="word go svelte-cmxzsd">Stack</button>'), Lp = /* @__PURE__ */ T('<button class="word svelte-cmxzsd">Copy ids</button> <!>', 1), Np = /* @__PURE__ */ T('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), Ip = /* @__PURE__ */ T("<!> <!> <!> <!>", 1), Dp = /* @__PURE__ */ T("<!> <!> <!> <!> <!>", 1), Fp = /* @__PURE__ */ T('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), jp = /* @__PURE__ */ T('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), Bp = /* @__PURE__ */ T('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Hp = /* @__PURE__ */ T('<section class="svelte-cmxzsd"><!></section>'), qp = /* @__PURE__ */ T('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), Yp = /* @__PURE__ */ T('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), Up = /* @__PURE__ */ T('<div class="styles svelte-cmxzsd"><!></div>'), Wp = /* @__PURE__ */ T('<div class="stacks svelte-cmxzsd"><!></div>'), Kp = /* @__PURE__ */ T('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function Gp(t, n) {
  Mt(n, !0);
  const a = (re, me = Lt, Se = Lt, ne = Lt, _e) => {
    let Ze = /* @__PURE__ */ Ms(() => xl(_e?.(), 0));
    var tt = xp();
    let st;
    var je = f(tt);
    ks(je, {
      get name() {
        return Se();
      }
    });
    var qe = g(je, 2);
    {
      var Ve = (Je) => {
        var ut = yp(), mt = f(ut);
        D(() => F(mt, e(Ze))), k(Je, ut);
      };
      $(qe, (Je) => {
        e(Ze) && Je(Ve);
      });
    }
    D(() => {
      st = Ue(tt, 1, "tool svelte-cmxzsd", null, st, { on: e(Q) === me() }), fe(tt, "aria-label", ne()), fe(tt, "aria-expanded", e(Q) === me());
    }), te("click", tt, (Je) => Fe(me(), Je)), k(re, tt);
  }, r = (re) => {
    var me = Sp(), Se = Ke(me);
    a(Se, () => "stacks", () => "stacks", () => "Stacks");
    var ne = g(Se, 2);
    a(ne, () => "zoom", () => "zoom", () => "Zoom");
    var _e = g(ne, 2);
    wr(_e, () => e(ge) === "dark" ? "sun" : "moon", () => e(ge) === "dark" ? "White background" : "Black background", () => () => x(ge, ql(e(ge) === "dark" ? "light" : "dark"), !0)), k(re, me);
  };
  let s = le(n, "facets", 3, null), o = le(n, "filters", 19, () => ({})), l = le(n, "sort", 3, "newest"), i = le(n, "dates", 3, null), c = le(n, "stacking", 19, () => ({ on: !1, level: null })), u = le(n, "total", 3, null), d = le(n, "tiles", 3, null), h = le(n, "stacked", 3, null), v = le(n, "loading", 3, !1), p = le(n, "day", 3, null), S = le(n, "selecting", 3, !1), m = le(n, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), _ = le(n, "onfilter", 3, () => {
  }), M = le(n, "onsort", 3, () => {
  }), y = le(n, "mixes", 3, null), E = le(n, "mix", 19, () => ({})), P = le(n, "onmix", 3, () => {
  }), z = le(n, "ondates", 3, () => {
  }), L = le(n, "onstack", 3, () => {
  }), B = le(n, "onzoom", 3, () => {
  }), q = le(n, "onclear", 3, () => {
  }), Y = le(n, "onday", 3, () => {
  }), R = le(n, "onleaveday", 3, () => {
  }), N = le(n, "onselecting", 3, () => {
  }), I = le(n, "oncopy", 3, () => {
  }), V = le(n, "onstackthese", 3, null), H = le(n, "fixing", 3, !1), he = le(
    n,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), Q = /* @__PURE__ */ ae(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom"
  ), X = /* @__PURE__ */ ae(0), K = null, ye = /* @__PURE__ */ ae(null), ge = /* @__PURE__ */ ae(Pt(Hl())), ve = /* @__PURE__ */ ae(
    !1
    // the corner's icon has opened into its words
  );
  const ce = /* @__PURE__ */ W(() => d() ?? u()), se = /* @__PURE__ */ W(() => c().on ? h() ?? 0 : 0), xe = /* @__PURE__ */ W(() => bu(s(), o())), ze = /* @__PURE__ */ W(() => _u(e(xe), o())), Me = /* @__PURE__ */ W(() => S() && !p()), Ae = (re, me) => `${gt(re)} ${re === 1 ? me : me + "s"}`, De = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, We = /* @__PURE__ */ W(() => s()?.sorts ?? []), pe = /* @__PURE__ */ W(() => e(We).flatMap((re, me) => me % 2 ? [] : [
    {
      name: De[re.value] ?? re.label,
      ways: e(We).slice(me, me + 2)
    }
  ])), Te = /* @__PURE__ */ W(() => e(pe).find(({ ways: re }) => re.some((me) => me.value === l()))), Z = /* @__PURE__ */ W(() => e(We).find((re) => re.value === l())?.label ?? "");
  function ie(re) {
    _()(re.dimension, o()[re.dimension].filter((me) => me !== re.value));
  }
  function Fe(re, me) {
    K = me.currentTarget;
    const { left: Se, width: ne } = K.getBoundingClientRect();
    x(X, Se + ne / 2), x(Q, e(Q) === re ? "" : re, !0);
  }
  function Ge(re) {
    re.key !== "Escape" || !e(Q) || (x(Q, ""), K?.focus({ preventScroll: !0 }));
  }
  function Xe() {
    e(ve) && he()(), x(ve, !e(ve));
  }
  zt(() => {
    if (!e(ve)) return;
    const re = setTimeout(() => x(ve, !1), 5e3);
    return () => clearTimeout(re);
  });
  function Be(re) {
    re.target.closest(".out") || x(ve, !1), !(!e(Q) || re.target.closest(".popover, .pill")) && (re.preventDefault(), re.stopPropagation(), x(Q, ""));
  }
  zt(() => {
    p()?.day, e(Me), x(Q, "");
  }), zt(() => document.documentElement.style.setProperty("--rail", e(Q) ? "hidden" : "visible"));
  const et = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  cn(() => {
    const re = document.documentElement.style, me = new ResizeObserver(() => re.setProperty("--header-h", `calc(${e(ye).offsetHeight}px - var(--header-top))`));
    me.observe(e(ye));
    for (const [Se, ne] of Object.entries(et)) re.setProperty(Se, ne);
    return () => {
      me.disconnect();
      for (const Se in et) re.removeProperty(Se);
    };
  });
  var rt = Kp();
  kt("keydown", Vt, Ge), kt("click", Vt, Be, !0);
  var nt = Ke(rt), ct = f(nt);
  let wt;
  var He = f(ct), Qe = g(ct, 2), de = f(Qe), ue = g(Qe, 2);
  {
    var Ee = (re) => {
      var me = Tp();
      let Se;
      var ne = f(me);
      ks(ne, { name: "out" }), D(() => {
        Se = Ue(me, 1, "out svelte-cmxzsd", null, Se, { open: e(ve) }), fe(me, "aria-expanded", e(ve));
      }), te("click", me, Xe), k(re, me);
    };
    $(ue, (re) => {
      he() && !p() && re(Ee);
    });
  }
  var Re = g(ue, 2);
  {
    var lt = (re) => {
      var me = Rp();
      bt(me, 21, () => e(ze), (Se) => Se.dimension + " " + Se.value, (Se, ne) => {
        var _e = Ap(), Ze = f(_e), tt = f(Ze);
        D(() => {
          fe(_e, "aria-label", `Remove ${e(ne).title ?? ""}: ${e(ne).label ?? ""}`), F(tt, e(ne).label);
        }), te("click", _e, () => ie(e(ne))), k(Se, _e);
      }), k(re, me);
    };
    $(Re, (re) => {
      e(ze).length && !p() && re(lt);
    });
  }
  mn(nt, (re) => x(ye, re), () => e(ye));
  var dt = g(nt, 2);
  let Tt;
  var J = f(dt);
  {
    var oe = (re) => {
      var me = Np(), Se = Ke(me);
      wr(Se, () => "close", () => "Stop selecting", () => () => N()(!1));
      var ne = g(Se, 2), _e = f(ne);
      {
        var Ze = (qe) => {
          var Ve = zp(), Je = Ke(Ve), ut = f(Je), mt = g(Je, 2);
          {
            var pt = (ft) => {
              var Dt = Pp(), jt = f(Dt);
              D((St) => F(jt, St), [() => Ae(m().stacks, "stack")]), k(ft, Dt);
            };
            $(mt, (ft) => {
              m().stacks && ft(pt);
            });
          }
          D((ft) => F(ut, ft), [() => Ae(m().photos, "photo")]), k(qe, Ve);
        }, tt = (qe) => {
          var Ve = Cp();
          k(qe, Ve);
        };
        $(_e, (qe) => {
          m().photos ? qe(Ze) : qe(tt, -1);
        });
      }
      var st = g(ne, 2);
      {
        var je = (qe) => {
          var Ve = Lp(), Je = Ke(Ve), ut = g(Je, 2);
          {
            var mt = (pt) => {
              var ft = Op();
              D(() => ft.disabled = H()), te("click", ft, () => V()()), k(pt, ft);
            };
            $(ut, (pt) => {
              V() && pt(mt);
            });
          }
          te("click", Je, () => I()()), k(qe, Ve);
        };
        $(st, (qe) => {
          m().photos && qe(je);
        });
      }
      k(re, me);
    }, Ce = (re) => {
      var me = Ip(), Se = Ke(me);
      wr(Se, () => "close", () => "Back to all photos", () => () => R()());
      var ne = g(Se, 2);
      wr(ne, () => "back", () => "Previous day", () => () => Y()(p().previous), () => !p().previous);
      var _e = g(ne, 2);
      wr(_e, () => "next", () => "Next day", () => () => Y()(p().next), () => !p().next);
      var Ze = g(_e, 2);
      r(Ze), k(re, me);
    }, Oe = (re) => {
      var me = Dp(), Se = Ke(me);
      a(Se, () => "filters", () => "filter", () => "Filters", () => e(ze).length);
      var ne = g(Se, 2);
      a(ne, () => "sort", () => "sort", () => "Sort");
      var _e = g(ne, 2);
      {
        var Ze = (je) => {
          a(je, () => "mix", () => "mix", () => "Style");
        };
        $(_e, (je) => {
          y() && je(Ze);
        });
      }
      var tt = g(_e, 2);
      r(tt);
      var st = g(tt, 2);
      wr(st, () => "select", () => "Select", () => () => N()(!0)), k(re, me);
    };
    $(J, (re) => {
      e(Me) ? re(oe) : p() ? re(Ce, 1) : re(Oe, -1);
    });
  }
  nn(dt, (re) => an?.(re));
  var at = g(dt, 2);
  {
    var it = (re) => {
      is(re, {
        label: "Filters",
        get from() {
          return e(X);
        },
        children: (me, Se) => {
          var ne = jp(), _e = Ke(ne), Ze = g(f(_e), 2);
          {
            var tt = (qe) => {
              var Ve = Fp(), Je = Ke(Ve), ut = f(Je), mt = g(Je, 2);
              D((pt) => F(ut, pt), [
                () => e(ce) === null ? "" : Ae(e(ce), "photo")
              ]), te("click", mt, () => q()()), k(qe, Ve);
            };
            $(Ze, (qe) => {
              e(ze).length && qe(tt);
            });
          }
          var st = g(_e, 2), je = f(st);
          wu(je, {
            get dimensions() {
              return e(xe);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return _();
            }
          }), k(me, ne);
        },
        $$slots: { default: !0 }
      });
    }, Ie = (re) => {
      is(re, {
        label: "Sort",
        get from() {
          return e(X);
        },
        children: (me, Se) => {
          var ne = Yp(), _e = g(Ke(ne), 2), Ze = f(_e);
          bt(Ze, 21, () => e(pe), (Ve) => Ve.name, (Ve, Je) => {
            var ut = Bp();
            let mt;
            var pt = f(ut), ft = f(pt);
            D(() => {
              mt = Ue(ut, 1, "item svelte-cmxzsd", null, mt, { on: e(Je) === e(Te) }), fe(ut, "aria-checked", e(Je) === e(Te)), F(ft, e(Je).name);
            }), te("click", ut, () => e(Je) !== e(Te) && M()(e(Je).ways[0].value)), k(Ve, ut);
          });
          var tt = g(Ze, 2);
          {
            var st = (Ve) => {
              var Je = Hp(), ut = f(Je);
              Ai(ut, () => "Order", () => e(Te).ways, l, M), k(Ve, Je);
            };
            $(tt, (Ve) => {
              e(Te) && Ve(st);
            });
          }
          var je = g(tt, 2);
          {
            var qe = (Ve) => {
              var Je = qp(), ut = g(f(Je), 2);
              Ai(ut, () => "Dates", () => Nl, i, z), ta(3, Je, () => pp, () => ({ duration: 200 })), k(Ve, Je);
            };
            $(je, (Ve) => {
              i() !== null && Ve(qe);
            });
          }
          k(me, ne);
        },
        $$slots: { default: !0 }
      });
    }, U = (re) => {
      is(re, {
        label: "Style",
        get from() {
          return e(X);
        },
        children: (me, Se) => {
          var ne = Up(), _e = f(ne);
          ku(_e, {
            get groups() {
              return y();
            },
            get mix() {
              return E();
            },
            get onmix() {
              return P();
            }
          }), k(me, ne);
        },
        $$slots: { default: !0 }
      });
    }, be = (re) => {
      is(re, {
        label: "Stacks",
        get from() {
          return e(X);
        },
        children: (me, Se) => {
          var ne = Wp(), _e = f(ne);
          {
            let Ze = /* @__PURE__ */ W(() => s()?.stacking), tt = /* @__PURE__ */ W(() => !v() && u() !== null && u() === d());
            Su(_e, {
              get stacking() {
                return c();
              },
              get offered() {
                return e(Ze);
              },
              get selected() {
                return m();
              },
              get none() {
                return e(tt);
              },
              get onstack() {
                return L();
              }
            });
          }
          k(me, ne);
        },
        $$slots: { default: !0 }
      });
    }, Le = (re) => {
      is(re, {
        label: "Zoom",
        get from() {
          return e(X);
        },
        slim: !0,
        children: (me, Se) => {
          wp(me, {
            get size() {
              return n.size;
            },
            get onzoom() {
              return B();
            }
          });
        },
        $$slots: { default: !0 }
      });
    };
    $(at, (re) => {
      e(Q) === "filters" ? re(it) : e(Q) === "sort" ? re(Ie, 1) : e(Q) === "mix" && y() ? re(U, 2) : e(Q) === "stacks" ? re(be, 3) : e(Q) === "zoom" && re(Le, 4);
    });
  }
  D(
    (re, me) => {
      fe(ct, "aria-busy", v()), wt = Ue(ct, 1, "svelte-cmxzsd", null, wt, { loading: v() }), F(He, re), F(de, me), Tt = Ue(dt, 1, "glass pill svelte-cmxzsd", null, Tt, { picking: e(Me) });
    },
    [
      () => p() ? Ma(p().day, "short") : e(ce) === null ? "Photos" : Ae(e(ce), "photo"),
      () => [
        p() ? e(ce) !== null && Ae(e(ce), "photo") : e(Z),
        e(se) > 0 && Ae(e(se), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), k(t, rt), Et();
}
Ct(["click"]);
const Vp = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/logout", "You are still signed in."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], Ri = "That photo is no longer in the library.", Pi = "The file for that photo is not where it should be.", Xp = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Ri,
  "/api/reveal 404": Ri,
  "/api/reveal 403": Pi,
  "/api/reveal 409": Pi
};
function Zp(t, n = !1) {
  const a = String(t), [, r, s] = a.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const o = Vp.find(([i]) => r.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: Xp[`${r} ${s}`] ?? o, again: !1 };
    const l = n && a.includes("503 (library)");
    return { text: n ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(a) ? { text: n ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function Jp(t) {
  const n = t - 1;
  return n * n * n + 1;
}
function Qp(t, { from: n, to: a }, r = {}) {
  var { delay: s = 0, duration: o = (L) => Math.sqrt(L) * 120, easing: l = Jp } = r, i = getComputedStyle(t), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= t.clientWidth, d /= t.clientHeight;
  var h = $p(t), v = t.clientWidth / a.width / h, p = t.clientHeight / a.height / h, S = n.left + n.width * u, m = n.top + n.height * d, _ = a.left + a.width * u, M = a.top + a.height * d, y = (S - _) * v, E = (m - M) * p, P = n.width / a.width, z = n.height / a.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(y * y + E * E)) : o,
    easing: l,
    css: (L, B) => {
      var q = B * y, Y = B * E, R = L + B * P, N = L + B * z;
      return `transform: ${c} translate(${q}px, ${Y}px) scale(${R}, ${N});`;
    }
  };
}
function $p(t) {
  if ("currentCSSZoom" in t)
    return (
      /** @type {number} */
      t.currentCSSZoom
    );
  for (var n = t, a = 1; n !== null; )
    a *= +getComputedStyle(n).zoom, n = /** @type {Element | null} */
    n.parentElement;
  return a;
}
function e1(t) {
  const n = t.reduce((a, r) => r.shas.length > a.shas.length ? r : a);
  return { action: "join", photos: t.flatMap((a) => a.shas), stack: n.key };
}
function t1(t, n) {
  const a = t.filter((r) => r.id !== n.id).map((r) => r.s);
  return { action: "cover", photos: [n.s], over: a };
}
function n1(t) {
  return { action: "remove", photos: [t.s] };
}
function a1(t, n = []) {
  return { action: "reset", photos: [...t.map((a) => a.s), ...n] };
}
function r1(t) {
  return t?.endsWith("-alone") ?? !1;
}
const s1 = 25;
function zi(t, n, a) {
  const r = [];
  let s = 1 / 0;
  for (const o of t) {
    const l = Ro(o) * a;
    s + tn + l > n && (r.push([]), s = -tn), r.at(-1).push(l), s += tn + l;
  }
  return r;
}
function Ci(t, n, a) {
  if (!t.length || n <= 0 || a <= 0)
    return t.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let r = 0, s = Math.min(a, n / Math.max(...t.map(Ro)));
  const o = (d) => {
    const h = zi(t, n, d).length;
    return h * d + tn * (h - 1) <= a;
  };
  o(s) && (r = s);
  for (let d = 0; d < s1 && r < s; d++) {
    const h = (r + s) / 2;
    o(h) ? r = h : s = h;
  }
  const l = zi(t, n, r), i = (d) => d.reduce((h, v) => h + v, 0) + tn * (d.length - 1), c = (n - Math.max(...l.map(i))) / 2, u = (a - l.length * r - tn * (l.length - 1)) / 2;
  return l.flatMap((d, h) => {
    let v = c;
    return d.map((p) => {
      const S = {
        x: Math.round(v),
        y: Math.round(u + h * (r + tn)),
        w: Math.round(p),
        h: Math.round(r)
      };
      return v += p + tn, S;
    });
  });
}
function Oi(t, n) {
  if (!t || !n.w || !n.h) return null;
  const a = t.x + t.w / 2 - (n.x + n.w / 2), r = t.y + t.h / 2 - (n.y + n.h / 2);
  return `translate(${a}px, ${r}px) scale(${t.w / n.w}, ${t.h / n.h})`;
}
function o1(t, n) {
  if (!n || t.length < 2) return -1;
  const a = t.findIndex((r) => r.id === n.id);
  return a >= 0 ? a : Math.min(n.at, t.length - 1);
}
const Ko = (t) => {
  var n = l1();
  k(t, n);
};
var l1 = /* @__PURE__ */ zn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), i1 = /* @__PURE__ */ T('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), c1 = /* @__PURE__ */ T('<button class="picture svelte-5g1i2z" type="button"><!></button>'), u1 = /* @__PURE__ */ T('<div class="picture svelte-5g1i2z"><!></div>'), d1 = /* @__PURE__ */ T('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), f1 = /* @__PURE__ */ T('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), v1 = /* @__PURE__ */ T('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), h1 = /* @__PURE__ */ T("<div><!> <!></div>"), g1 = /* @__PURE__ */ T('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), p1 = /* @__PURE__ */ T('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), m1 = /* @__PURE__ */ T('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), b1 = /* @__PURE__ */ T('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), _1 = /* @__PURE__ */ T('<button class="reset svelte-5g1i2z" type="button"> </button>'), w1 = /* @__PURE__ */ T('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function y1(t, n) {
  Mt(n, !0);
  const a = (we, Ye = Lt, $e = Lt, yt = Lt) => {
    var Xt = i1(), Gt = Ke(Xt), Bt = g(Gt, 2);
    let Ht;
    D(
      (bn, fa, na) => {
        fe(Gt, "src", bn), fe(Gt, "decoding", fn && !yt() ? "async" : "sync"), fe(Bt, "src", fa), fe(Bt, "decoding", e(K) >= 0 ? "sync" : "async"), Ht = Ue(Bt, 1, "svelte-5g1i2z", null, Ht, na);
      },
      [
        () => Sr(Ye().s),
        () => co(Ye().s, Math.max($e().w, $e().h) * devicePixelRatio),
        () => ({ loaded: e(V).has(Ye().id) })
      ]
    ), kt("load", Bt, () => x(V, new Set(e(V)).add(Ye().id), !0)), k(we, Xt);
  };
  let r = le(n, "frames", 19, () => []), s = le(n, "cover", 3, null), o = le(n, "origin", 3, null), l = le(n, "prints", 19, () => /* @__PURE__ */ new Map()), i = le(n, "caption", 3, async () => null), c = le(n, "onsameday", 3, null), u = le(n, "name", 3, null), d = le(n, "onfix", 3, () => {
  }), h = le(n, "fixing", 3, !1), v = le(n, "still", 3, !1), p = le(n, "back", 3, !1), S = le(n, "forward", 3, !1), m = le(n, "onstep", 3, () => {
  }), _ = le(n, "onreveal", 3, null), M = le(n, "onclose", 3, () => {
  }), y = /* @__PURE__ */ ae(Pt(document.documentElement.clientWidth)), E = /* @__PURE__ */ ae(Pt(document.documentElement.clientHeight));
  const P = 84, z = 44, L = /* @__PURE__ */ W(() => e(y) < 640), B = /* @__PURE__ */ W(() => e(L) ? 64 : 28), q = /* @__PURE__ */ W(() => e(L) ? 12 : 72), Y = /* @__PURE__ */ W(() => r().length > 1), R = /* @__PURE__ */ W(() => e(Y) ? `${r().length} photos in this stack` : "One photo"), N = /* @__PURE__ */ W(() => r().findIndex((we) => we.id === s()));
  let I = /* @__PURE__ */ ae(null), V = /* @__PURE__ */ ae(Pt(/* @__PURE__ */ new Set()));
  const H = /* @__PURE__ */ W(() => Math.max(0, e(y) - e(q) * 2)), he = /* @__PURE__ */ W(() => Math.max(0, e(E) - e(B) - P)), Q = /* @__PURE__ */ W(() => Ci(r(), e(H), e(he)));
  let X = /* @__PURE__ */ ae(null);
  const K = /* @__PURE__ */ W(() => o1(r(), e(X))), ye = /* @__PURE__ */ W(() => e(Q).map((we, Ye) => Ye === e(K) ? Ci([r()[Ye]], e(H), e(he))[0] : we)), ge = /* @__PURE__ */ W(() => e(K) >= 0 ? `${e(K) + 1} of ${r().length}` : `${r().length} photos`), ve = /* @__PURE__ */ W(() => r()[e(K) >= 0 ? e(K) : Math.max(0, e(N))]);
  function ce(we, Ye, $e) {
    const yt = we.id === s() || $e === e(K) ? o() : l().get(we.id);
    return yt ? Oi(
      {
        x: yt.left - e(q),
        y: yt.top - e(xe) - e(B),
        w: yt.width,
        h: yt.height
      },
      Ye
    ) : null;
  }
  let se = window.scrollY, xe = /* @__PURE__ */ ae(0);
  zt(() => {
    o(), se = window.scrollY;
  });
  let ze = /* @__PURE__ */ ae(null);
  const Me = /* @__PURE__ */ W(() => e(ve)?.id);
  zt(() => {
    const we = e(Me);
    let Ye = !0;
    const $e = setTimeout(
      async () => {
        const yt = await i()(we);
        Ye && x(ze, yt, !0);
      },
      90
    );
    return () => {
      Ye = !1, clearTimeout($e);
    };
  });
  const Ae = 220, De = 110, We = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let pe = /* @__PURE__ */ ae(null), Te = null, Z = 0;
  const ie = (we) => e(I)?.querySelectorAll(".frame")[we];
  function Fe() {
    Te?.cancel(), Te = null, x(pe, null);
  }
  async function Ge(we, Ye) {
    const $e = e(I).querySelector(".frames").getBoundingClientRect(), yt = ie(we).getBoundingClientRect();
    if (Fe(), x(X, Ye, !0), We() || (x(pe, r()[we].id, !0), await qa(), !e(
      I
      // closed meanwhile
    ))) return;
    const Xt = {
      x: yt.left - $e.left,
      y: yt.top - $e.top,
      w: yt.width,
      h: yt.height
    }, Gt = ie(we)?.animate({ transform: [Oi(Xt, e(ye)[we]) ?? "none", "none"] }, {
      duration: Ae,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Gt) return Fe();
    Te = Gt, Gt.onfinish = () => Te === Gt && Fe();
  }
  let Xe = !1;
  function Be(we, Ye) {
    e(de) || (Xe = Ye, Ge(we, { id: r()[we].id, at: we }), e(I).focus({ preventScroll: !0 }));
  }
  async function et() {
    const we = e(K);
    await Ge(we, null), Xe && e(I) && ie(we)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function rt(we) {
    const Ye = e(K) + we;
    Ye < 0 || Ye >= r().length || (Fe(), x(X, { id: r()[Ye].id, at: Ye }, !0));
  }
  zt(() => {
    e(K), r().length < 2 && x(X, null), qa().then(() => {
      document.activeElement === document.body && e(I)?.focus({ preventScroll: !0 });
    });
  });
  const nt = 1600;
  let ct = /* @__PURE__ */ ae(!1), wt = 0;
  function He() {
    x(ct, !1), clearTimeout(wt), wt = setTimeout(() => x(ct, !0), nt);
  }
  const Qe = 220;
  let de = /* @__PURE__ */ ae(!1), ue = 0;
  function Ee() {
    e(de) || (Fe(), x(xe, window.scrollY - se), x(de, !0), ue = setTimeout(M(), Qe));
  }
  function Re(we, Ye = !1) {
    if (e(de)) return;
    if (e(K) < 0) {
      m()(we, Ye);
      return;
    }
    const $e = performance.now();
    Ye && $e - Z < De || (Z = $e, rt(we));
  }
  function lt(we) {
    const Ye = [...e(I).querySelectorAll("button:not(:disabled)")].filter((Xt) => Xt.checkVisibility({ visibilityProperty: !0 })), $e = Ye.indexOf(document.activeElement), yt = $e >= 0 || document.activeElement === e(I);
    (we.shiftKey ? $e > 0 : yt && $e < Ye.length - 1) || (we.preventDefault(), Ye.at(we.shiftKey ? -1 : 0)?.focus());
  }
  function dt(we) {
    if (!(we.altKey || we.ctrlKey || we.metaKey)) {
      if (we.key === "Tab") {
        lt(we);
        return;
      }
      if (we.key === "Escape") {
        e(K) >= 0 && !e(de) ? et() : Ee();
        return;
      }
      if ((we.key === "Enter" || we.key === " ") && we.target === e(I)) {
        if (we.preventDefault(), we.repeat || !e(Y)) return;
        e(K) >= 0 ? et() : Be(Math.max(0, e(N)), !1);
        return;
      }
      we.key !== "ArrowLeft" && we.key !== "ArrowRight" || (we.preventDefault(), Re(we.key === "ArrowLeft" ? -1 : 1, we.repeat));
    }
  }
  function Tt(we) {
    we.button !== 0 || !e(I).contains(we.target) || we.target.closest(".frame, .lane, .actions") || Ee();
  }
  cn(() => (e(I)?.focus(), He(), () => {
    Te?.cancel(), clearTimeout(wt), clearTimeout(ue);
  }));
  var J = w1();
  kt("keydown", Vt, dt), kt("pointerdown", Vt, Tt), kt("pointermove", Vt, He);
  let oe;
  Nt(J, "", {}, { "--leave": "220ms" });
  var Ce = f(J);
  let Oe, at;
  bt(Ce, 31, r, (we) => we.id, (we, Ye, $e) => {
    var yt = h1();
    let Xt, Gt;
    var Bt = f(yt);
    {
      var Ht = (_n) => {
        var rn = c1(), Kn = f(rn);
        a(Kn, () => e(Ye), () => e(ye)[e($e)], () => e($e) === e(N)), D(() => fe(rn, "aria-label", e($e) === e(K) ? "Back to the whole stack" : `Enlarge photo ${e($e) + 1} of ${r().length}${e($e) === e(N) ? ", the cover" : ""}`)), te("click", rn, (wn) => e($e) === e(K) ? et() : Be(e($e), wn.detail === 0)), k(_n, rn);
      }, bn = (_n) => {
        var rn = u1(), Kn = f(rn);
        a(Kn, () => e(Ye), () => e(ye)[e($e)], () => !0), k(_n, rn);
      };
      $(Bt, (_n) => {
        e(Y) ? _n(Ht) : _n(bn, -1);
      });
    }
    var fa = g(Bt, 2);
    {
      var na = (_n) => {
        var rn = v1();
        let Kn;
        var wn = f(rn);
        {
          var va = (Ne) => {
            var xn = d1(), Gn = f(xn);
            Ko(Gn), k(Ne, xn);
          }, Ua = (Ne) => {
            var xn = f1(), Gn = f(xn);
            Ko(Gn), te("click", xn, () => d()("cover", e(Ye))), k(Ne, xn);
          };
          $(wn, (Ne) => {
            e($e) === e(N) ? Ne(va) : Ne(Ua, -1);
          });
        }
        var za = g(wn, 2);
        D(() => Kn = Ue(rn, 1, "tools svelte-5g1i2z", null, Kn, {
          small: e(ye)[e($e)].w < 264,
          tiny: e(ye)[e($e)].w < 130
        })), te("click", za, () => d()("remove", e(Ye))), k(_n, rn);
      };
      $(fa, (_n) => {
        e(Y) && u() && _n(na);
      });
    }
    D(
      (_n, rn) => {
        Xt = Ue(yt, 1, "frame svelte-5g1i2z", null, Xt, _n), Gt = Nt(yt, "", Gt, rn);
      },
      [
        () => ({
          cover: e($e) === e(N),
          large: e($e) === e(K),
          top: e(Ye).id === e(pe),
          flies: e($e) === e(N) || l().has(e(Ye).id) || e(de) && e($e) === e(K)
        }),
        () => ({
          left: `${e(ye)[e($e)].x ?? ""}px`,
          top: `${e(ye)[e($e)].y ?? ""}px`,
          width: `${e(ye)[e($e)].w ?? ""}px`,
          height: `${e(ye)[e($e)].h ?? ""}px`,
          "--flight": ce(e(Ye), e(ye)[e($e)], e($e))
        })
      ]
    ), wf(yt, () => Qp, () => ({ duration: e(K) >= 0 || We() ? 0 : 220 })), k(we, yt);
  });
  var it = g(Ce, 2);
  let Ie;
  var U = f(it);
  {
    var be = (we) => {
      var Ye = g1(), $e = f(Ye);
      D(() => F($e, e(ge))), k(we, Ye);
    };
    $(U, (we) => {
      e(Y) && we(be);
    });
  }
  var Le = g(U, 2), re = f(Le), me = g(Le, 2);
  {
    var Se = (we) => {
      var Ye = p1(), $e = Ke(Ye);
      let yt;
      var Xt = f($e);
      Ko(Xt);
      var Gt = g(Xt, 1, !0), Bt = g($e, 2), Ht = f(Bt);
      D(() => {
        yt = Ue($e, 1, "crown svelte-5g1i2z", null, yt, { on: e(K) === e(N) }), fe($e, "aria-disabled", e(K) === e(N)), F(Gt, e(K) === e(N) ? "Cover" : "Make cover"), F(Ht, e(L) ? "Take out" : "Take out of stack");
      }), te("click", $e, () => e(K) !== e(N) && d()("cover", e(ve))), te("click", Bt, () => d()("remove", e(ve))), k(we, Ye);
    }, ne = (we) => {
      var Ye = m1(), $e = g(f(Ye)), yt = f($e);
      D(
        (Xt) => {
          Ye.disabled = !e(ze)?.day, F(yt, Xt);
        },
        [() => e(ze)?.day ? gt(e(ze).count) : ""]
      ), te("click", Ye, () => c()(s())), k(we, Ye);
    };
    $(me, (we) => {
      e(K) >= 0 && u() ? we(Se) : c() && we(ne, 1);
    });
  }
  var _e = g(me, 2);
  {
    var Ze = (we) => {
      var Ye = b1();
      D(() => fe(Ye, "title", e(Y) && e(K) < 0 ? "Show the cover in its folder" : null)), te("click", Ye, () => _()(e(ve))), k(we, Ye);
    };
    $(_e, (we) => {
      _() && !(e(L) && e(K) >= 0) && we(Ze);
    });
  }
  var tt = g(_e, 2);
  {
    var st = (we) => {
      var Ye = _1(), $e = f(Ye);
      D(() => F($e, e(Y) ? "Reset stack" : "Put back in stack")), te("click", Ye, () => d()("reset")), k(we, Ye);
    }, je = /* @__PURE__ */ W(() => e(K) < 0 && u() && (e(Y) || r1(u())));
    $(tt, (we) => {
      e(je) && we(st);
    });
  }
  nn(it, (we) => an?.(we));
  var qe = g(it, 2);
  let Ve, Je;
  var ut = f(qe);
  nn(ut, (we) => an?.(we));
  var mt = g(qe, 2);
  let pt, ft;
  var Dt = f(mt);
  nn(Dt, (we) => an?.(we));
  var jt = g(mt, 2);
  let St;
  var Kt = f(jt);
  nn(Kt, (we) => an?.(we)), mn(J, (we) => x(I, we), () => e(I)), D(
    (we) => {
      oe = Ue(J, 1, "glass pane svelte-5g1i2z", null, oe, {
        resting: e(ct),
        leaving: e(de),
        still: v(),
        fixing: h()
      }), fe(J, "aria-label", e(R)), Oe = Ue(Ce, 1, "frames svelte-5g1i2z", null, Oe, { one: e(K) >= 0, moving: e(pe) !== null }), at = Nt(Ce, "", at, { inset: `${e(B) ?? ""}px ${e(q) ?? ""}px 84px` }), Ie = Ue(it, 1, "glass actions svelte-5g1i2z", null, Ie, { narrow: e(L) }), F(re, we), Ve = Ue(qe, 1, "lane svelte-5g1i2z", null, Ve, { narrow: e(L) }), Je = Nt(qe, "", Je, {
        width: "44px",
        left: `${(e(L) ? e(q) : (e(q) - z) / 2) ?? ""}px`
      }), fe(ut, "title", `${e(K) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), fe(ut, "aria-label", e(K) >= 0 ? "Previous in this stack" : "Previous"), ut.disabled = e(K) >= 0 ? e(K) === 0 : !p(), pt = Ue(mt, 1, "lane svelte-5g1i2z", null, pt, { narrow: e(L) }), ft = Nt(mt, "", ft, {
        width: "44px",
        right: `${(e(L) ? e(q) : (e(q) - z) / 2) ?? ""}px`
      }), fe(Dt, "title", `${e(K) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), fe(Dt, "aria-label", e(K) >= 0 ? "Next in this stack" : "Next"), Dt.disabled = e(K) >= 0 ? e(K) === r().length - 1 : !S(), St = Nt(jt, "", St, {
        width: "44px",
        right: `${(e(L) ? e(q) : (e(q) - z) / 2) ?? ""}px`
      }), fe(Kt, "title", e(K) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => e(ze)?.day ? Ma(e(ze).day, e(L) ? "short" : "long") : ""
    ]
  ), te("click", ut, () => Re(-1)), te("click", Dt, () => Re(1)), te("click", Kt, Ee), Ya(J, "clientWidth", (we) => x(y, we)), Ya(J, "clientHeight", (we) => x(E, we)), k(t, J), Et();
}
Ct(["click"]);
var x1 = /* @__PURE__ */ T('<span class="err svelte-uzy12d"> </span>'), k1 = /* @__PURE__ */ T('<span class="muted svelte-uzy12d"> </span>'), S1 = /* @__PURE__ */ T(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), M1 = /* @__PURE__ */ T('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function E1(t, n) {
  Mt(n, !0);
  let a = /* @__PURE__ */ ae(null), r = /* @__PURE__ */ ae(!1), s = /* @__PURE__ */ ae(null);
  async function o() {
    x(r, !0), x(s, null);
    try {
      x(a, await It.probe(), !0);
    } catch (v) {
      x(s, String(v), !0);
    } finally {
      x(r, !1);
    }
  }
  var l = M1(), i = f(l), c = f(i), u = g(i, 2);
  {
    var d = (v) => {
      var p = x1(), S = f(p);
      D(() => F(S, e(s))), k(v, p);
    }, h = (v) => {
      var p = Rn(), S = Ke(p);
      {
        var m = (M) => {
          var y = k1(), E = f(y);
          D(
            (P) => F(E, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${P ?? ""}.`),
            [() => e(a).formats.join(" ")]
          ), k(M, y);
        }, _ = (M) => {
          var y = S1(), E = f(y), P = f(E), z = g(E, 2), L = f(z);
          D(
            (B) => {
              F(P, B), F(L, e(a).command);
            },
            [() => gt(e(a).worklist)]
          ), k(M, y);
        };
        $(S, (M) => {
          e(a).worklist === 0 ? M(m) : M(_, -1);
        });
      }
      k(v, p);
    };
    $(u, (v) => {
      e(s) ? v(d) : e(a) && v(h, 1);
    });
  }
  D(() => {
    i.disabled = e(r), F(c, e(r) ? "Checking…" : "Check for unmeasured files");
  }), te("click", i, o), k(t, l), Et();
}
Ct(["click"]);
var T1 = /* @__PURE__ */ T("<button> </button>"), A1 = /* @__PURE__ */ T('<p class="bad svelte-1xjbga"> </p>'), R1 = /* @__PURE__ */ T('<p class="muted svelte-1xjbga"> </p>'), P1 = /* @__PURE__ */ zn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), z1 = /* @__PURE__ */ zn('<path d="m4 4 8 8M12 4l-8 8"></path>'), C1 = /* @__PURE__ */ zn('<circle cx="8" cy="8"></circle>'), O1 = /* @__PURE__ */ T('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), L1 = /* @__PURE__ */ T('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), N1 = /* @__PURE__ */ T(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), I1 = /* @__PURE__ */ T('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function D1(t, n) {
  Mt(n, !0);
  const a = {
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let r = /* @__PURE__ */ ae(null), s = /* @__PURE__ */ ae(!1), o = /* @__PURE__ */ ae(null), l = /* @__PURE__ */ ae(null), i = /* @__PURE__ */ ae(null);
  const c = /* @__PURE__ */ W(() => e(r)?.state === "running"), u = /* @__PURE__ */ W(() => e(r)?.snapshot ? e(r).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ W(() => e(r)?.steps.find((se) => se.state === "failed"));
  zt(() => {
    e(l) && (e(s) && !e(l).open ? e(l).showModal() : !e(s) && e(l).open && e(l).close());
  });
  async function h() {
    try {
      const se = await It.rebuildStatus();
      x(r, se, !0), x(o, null), se.state === "done" && se.started_at !== e(i) && (x(i, se.started_at, !0), n.oncomplete?.());
    } catch (se) {
      x(o, String(se), !0);
    }
  }
  cn(() => {
    h();
  }), zt(() => {
    if (!e(c)) return;
    const se = setInterval(h, 700);
    return () => clearInterval(se);
  });
  async function v() {
    x(s, !0), x(o, null);
    try {
      x(r, await It.rebuild(), !0);
    } catch (se) {
      x(o, String(se), !0);
    }
  }
  var p = I1(), S = Ke(p), m = f(S), _ = f(m), M = g(m, 2);
  {
    var y = (se) => {
      var xe = T1();
      let ze;
      var Me = f(xe);
      D(() => {
        ze = Ue(xe, 1, "link svelte-1xjbga", null, ze, { bad: e(r).state === "failed" }), F(Me, e(c) ? "Show progress" : e(r).state === "failed" ? "It failed. Details" : "Last run");
      }), te("click", xe, () => x(s, !0)), k(se, xe);
    };
    $(M, (se) => {
      e(r) && e(r).state !== "idle" && se(y);
    });
  }
  var E = g(S, 2), P = f(E), z = f(P), L = f(z), B = g(z, 2);
  {
    var q = (se) => {
      var xe = A1(), ze = f(xe);
      D(() => F(ze, e(o))), k(se, xe);
    };
    $(B, (se) => {
      e(o) && se(q);
    });
  }
  var Y = g(B, 2), R = f(Y);
  {
    var N = (se) => {
      var xe = Wt();
      D(() => F(xe, `${e(d) ? `Stopped at “${a[e(d).name] ?? e(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), k(se, xe);
    }, I = (se) => {
      var xe = Wt("The grid now matches your rules.");
      k(se, xe);
    }, V = (se) => {
      var xe = Wt("This can take a few minutes. You can close this and it carries on.");
      k(se, xe);
    };
    $(R, (se) => {
      e(r)?.state === "failed" ? se(N) : e(r)?.state === "done" ? se(I, 1) : e(c) && se(V, 2);
    });
  }
  var H = g(Y, 2);
  {
    var he = (se) => {
      var xe = R1(), ze = f(xe);
      D(() => F(ze, e(r).error)), k(se, xe);
    };
    $(H, (se) => {
      e(r)?.state === "failed" && se(he);
    });
  }
  var Q = g(H, 2);
  bt(Q, 21, () => e(r)?.steps ?? [], Zn, (se, xe) => {
    var ze = L1(), Me = f(ze), Ae = f(Me), De = f(Ae);
    {
      var We = (nt) => {
        var ct = P1();
        k(nt, ct);
      }, pe = (nt) => {
        var ct = z1();
        k(nt, ct);
      }, Te = (nt) => {
        var ct = C1();
        D(() => fe(ct, "r", e(xe).state === "running" ? 4 : 2)), k(nt, ct);
      };
      $(De, (nt) => {
        e(xe).state === "done" ? nt(We) : e(xe).state === "failed" ? nt(pe, 1) : nt(Te, -1);
      });
    }
    var Z = g(Me, 2), ie = f(Z), Fe = g(ie), Ge = f(Fe), Xe = g(Z, 2), Be = f(Xe), et = g(Xe, 2);
    {
      var rt = (nt) => {
        var ct = O1(), wt = g(f(ct), 2), He = f(wt);
        D(
          (Qe) => {
            ct.open = e(xe).state === "failed", F(He, Qe);
          },
          [() => e(xe).log.join(`
`)]
        ), k(nt, ct);
      };
      $(et, (nt) => {
        e(xe).log.length && nt(rt);
      });
    }
    D(() => {
      Ue(ze, 1, Mo(e(xe).state), "svelte-1xjbga"), F(ie, a[e(xe).name] ?? e(xe).name), F(Ge, `, ${e(xe).state ?? ""}`), F(Be, e(xe).seconds === null ? "" : e(xe).seconds + " s");
    }), k(se, ze);
  });
  var X = g(Q, 2);
  {
    var K = (se) => {
      var xe = N1(), ze = g(f(xe), 6), Me = f(ze);
      D(() => F(Me, `python -m photolib.restore_state ${e(u) ?? ""}`)), k(se, xe);
    };
    $(X, (se) => {
      e(u) && se(K);
    });
  }
  var ye = g(X, 2), ge = f(ye), ve = f(ge), ce = g(ge, 2);
  Sl(ce), mn(E, (se) => x(l, se), () => e(l)), D(() => {
    m.disabled = e(c), F(_, e(c) ? "Applying…" : "Apply to grid"), F(L, e(r)?.state === "done" ? "Applied" : e(r)?.state === "failed" ? "Could not apply" : "Applying to the grid"), F(ve, `${e(r)?.seconds ?? 0 ?? ""} s`);
  }), te("click", m, v), kt("close", E, () => x(s, !1)), te("click", E, (se) => se.target === e(l) && x(s, !1)), te("click", ce, () => x(s, !1)), k(t, p), Et();
}
Ct(["click"]);
var F1 = /* @__PURE__ */ T('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), Li = /* @__PURE__ */ T("<option> </option>"), j1 = /* @__PURE__ */ T('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), B1 = /* @__PURE__ */ T('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function H1(t, n) {
  Mt(n, !0);
  let a = le(n, "candidate", 3, null), r = le(n, "saving", 3, !1), s = le(n, "counts", 3, null), o = le(n, "busy", 3, !1);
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
  }, u = {
    "=": "is",
    in: "is one of",
    "<=": "at most",
    ">": "over",
    "is null": "is unknown"
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), h = /* @__PURE__ */ W(() => a() ? i[a().column] ?? ["="] : ["="]), v = /* @__PURE__ */ W(() => !!a() && a().op !== "is null"), p = /* @__PURE__ */ W(() => (a()?.decision ?? "exclude") === "exclude"), S = /* @__PURE__ */ W(() => {
    if (!s())
      return o() ? "Counting…" : e(p) ? "Excludes these files." : "Keeps these files.";
    const P = s().candidate_excluded_paths - s().excluded_paths, z = In(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!P) return "Changes nothing with your current rules.";
    const L = `${gt(Math.abs(P))} ${Math.abs(P) === 1 ? "file" : "files"} (${z})`;
    return P > 0 ? `Excludes ${L} more.` : `Brings back ${L}.`;
  });
  function m(P, z) {
    const L = { ...a(), [P]: z };
    if (P === "column") {
      const B = i[z] ?? ["="];
      B.includes(L.op) || (L.op = B[0]), L.value = d.has(z) ? 0 : "";
    }
    P === "op" && z === "is null" && (L.value = null), P === "value" && d.has(L.column) && (L.value = Number(z) || 0), n.onedit(L);
  }
  var _ = Rn(), M = Ke(_);
  {
    var y = (P) => {
      var z = F1(), L = f(z), B = f(L), q = g(L, 2);
      D((Y) => F(B, `Showing ${Y ?? ""}.`), [() => ho(a()).toLowerCase()]), te("click", q, function(...Y) {
        n.onclear?.apply(this, Y);
      }), k(P, z);
    }, E = (P) => {
      var z = B1(), L = f(z), B = f(L), q = f(B);
      q.value = q.__value = "exclude";
      var Y = g(q);
      Y.value = Y.__value = "include";
      var R;
      Ys(B);
      var N = g(B, 2);
      bt(N, 21, () => l, Zn, (pe, Te) => {
        var Z = Li(), ie = f(Z), Fe = {};
        D(() => {
          F(ie, c[e(Te)]), Fe !== (Fe = e(Te)) && (Z.value = (Z.__value = e(Te)) ?? "");
        }), k(pe, Z);
      });
      var I;
      Ys(N);
      var V = g(N, 2);
      bt(V, 21, () => e(h), Zn, (pe, Te) => {
        var Z = Li(), ie = f(Z), Fe = {};
        D(() => {
          F(ie, u[e(Te)]), Fe !== (Fe = e(Te)) && (Z.value = (Z.__value = e(Te)) ?? "");
        }), k(pe, Z);
      });
      var H;
      Ys(V);
      var he = g(V, 2);
      {
        var Q = (pe) => {
          var Te = j1();
          D(() => ya(Te, a().value ?? "")), te("input", Te, (Z) => m("value", Z.currentTarget.value)), k(pe, Te);
        };
        $(he, (pe) => {
          e(v) && pe(Q);
        });
      }
      var X = g(he, 2), K = f(X);
      K.value = K.__value = "end";
      var ye = g(K);
      ye.value = ye.__value = "0";
      var ge;
      Ys(X);
      var ve = g(L, 2), ce = f(ve), se = f(ce), xe = f(se), ze = g(se, 2), Me = f(ze), Ae = g(ce, 2), De = f(Ae), We = g(Ae, 2);
      D(
        (pe, Te, Z) => {
          R !== (R = a().decision ?? "exclude") && (B.value = (B.__value = a().decision ?? "exclude") ?? "", fs(B, a().decision ?? "exclude")), I !== (I = a().column) && (N.value = (N.__value = a().column) ?? "", fs(N, a().column)), H !== (H = a().op) && (V.value = (V.__value = a().op) ?? "", fs(V, a().op)), ge !== (ge = pe) && (X.value = (X.__value = pe) ?? "", fs(X, pe)), F(xe, e(S)), fe(ze, "title", Te), F(Me, Z), Ae.disabled = r(), F(De, r() ? "Saving…" : e(p) ? "Exclude" : "Keep");
        },
        [
          () => String(a().at ?? "end"),
          () => Hh(a()),
          () => ho(a())
        ]
      ), te("change", B, (pe) => m("decision", pe.currentTarget.value)), te("change", N, (pe) => m("column", pe.currentTarget.value)), te("change", V, (pe) => m("op", pe.currentTarget.value)), te("change", X, (pe) => m("at", pe.currentTarget.value)), te("click", Ae, function(...pe) {
        n.onconfirm?.apply(this, pe);
      }), te("click", We, function(...pe) {
        n.onclear?.apply(this, pe);
      }), k(P, z);
    };
    $(M, (P) => {
      a() && n.screen.rule === !1 ? P(y) : a() && P(E, 1);
    });
  }
  k(t, _), Et();
}
Ct(["click", "change", "input"]);
var q1 = /* @__PURE__ */ T('<span class="svelte-aof9c2"> </span>'), Y1 = /* @__PURE__ */ T('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), U1 = /* @__PURE__ */ T('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), W1 = /* @__PURE__ */ T('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function K1(t, n) {
  Mt(n, !0);
  let a = le(n, "rules", 19, () => []), r = le(n, "unmatched", 3, null), s = le(n, "busy", 3, !1);
  var o = W1(), l = f(o), i = g(f(l));
  {
    var c = (m) => {
      var _ = q1(), M = f(_);
      D(() => F(M, a().length)), k(m, _);
    };
    $(i, (m) => {
      a().length && m(c);
    });
  }
  var u = g(l, 2), d = f(u), h = g(u, 2), v = f(h);
  bt(v, 19, a, (m) => m.id, (m, _, M) => {
    var y = Y1(), E = f(y), P = f(E), z = g(E, 2), L = f(z), B = g(z, 2);
    let q;
    var Y = f(B), R = g(B, 2), N = f(R), I = g(R, 2), V = f(I), H = g(V, 2), he = g(H, 2);
    D(
      (Q, X, K) => {
        F(P, e(M) + 1), fe(z, "title", e(_).predicate), F(L, Q), q = Ue(B, 1, "dec svelte-aof9c2", null, q, { exclude: e(_).decision === "exclude" }), F(Y, e(_).decision === "exclude" ? "Exclude" : "Keep"), F(N, `${X ?? ""} files · ${K ?? ""}`), V.disabled = s() || e(M) === 0, fe(V, "aria-label", `Move rule ${e(M) + 1} up`), H.disabled = s() || e(M) === a().length - 1, fe(H, "aria-label", `Move rule ${e(M) + 1} down`), he.disabled = s(), fe(he, "aria-label", `Delete rule ${e(M) + 1}`);
      },
      [
        () => ho(e(_).term),
        () => gt(e(_).paths),
        () => In(e(_).bytes)
      ]
    ), te("click", V, () => n.onmove(e(_), e(M) - 1)), te("click", H, () => n.onmove(e(_), e(M) + 1)), te("click", he, () => n.ondelete(e(_))), k(m, y);
  });
  var p = g(v, 2);
  {
    var S = (m) => {
      var _ = U1(), M = g(f(_), 6), y = f(M);
      D((E, P) => F(y, `${E ?? ""} files · ${P ?? ""}`), [
        () => gt(r().paths),
        () => In(r().bytes)
      ]), k(m, _);
    };
    $(p, (m) => {
      r() && m(S);
    });
  }
  D(() => F(d, a().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), k(t, o), Et();
}
Ct(["click"]);
function mo(t) {
  return t.k ?? t.s;
}
function yr(t) {
  const n = t.m ?? [t];
  return {
    key: mo(t),
    ids: n.map((a) => a.id),
    shas: n.map((a) => a.s)
  };
}
function G1(t, n) {
  const a = new Map(n.map((o) => [o.key, o]));
  let r = !1;
  const s = t.map((o) => {
    const l = a.get(o.key);
    return l === void 0 || V1(o.ids, l.ids) ? o : (r = !0, l);
  });
  return r ? s : t;
}
function V1(t, n) {
  return t.length === n.length && t.every((a, r) => a === n[r]);
}
function Ni(t, n) {
  const a = t.filter((r) => r.key !== n.key);
  return a.length === t.length ? [...t, n] : a;
}
function Go(t, n, a) {
  if (!a) {
    const s = new Set(n.map((o) => o.key));
    return t.filter((o) => !s.has(o.key));
  }
  const r = new Set(t.map((s) => s.key));
  return [...t, ...n.filter((s) => !r.has(s.key))];
}
function X1(t) {
  return {
    stacks: t.filter((n) => n.ids.length > 1).length,
    photos: t.reduce((n, a) => n + a.ids.length, 0)
  };
}
function Z1(t) {
  const n = Object.entries(t.filters).filter(([, a]) => a.length > 0).sort(([a], [r]) => a < r ? -1 : a > r ? 1 : 0).map(([a, r]) => a + ":" + r.join("|"));
  return `stack=${zu(t.stacking)} sort=${t.sort} filters=${n.length ? n.join(",") : "none"}`;
}
function zu(t) {
  return t.on ? t.level === null ? "on" : `on level=${t.level}` : "off";
}
function J1(t, n) {
  const a = n.map((r) => "[" + r.ids.join(",") + "]").join(",");
  return Z1(t) + `
` + a;
}
function Q1() {
  let t = [], n = [], a = 0, r = 0, s = "plain", o = null, l = !1, i = 0;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(c, u, d, h, v = null, p = !1, S = Hr) {
      (!(u === r && d === s && v === o && p === l && S === i) || c[0] !== t[0] || c.length < a) && (n = [], a = 0, r = u, s = d, o = v, l = p, i = S), t = c, !(r <= 0) && (a = to(n, t, a, r, h, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. */
    dayAt(c) {
      const u = yn(n, c, c);
      return u ? ka(t, n[u[0]].from, o) : void 0;
    },
    /** Every month there is and how far down it starts: `{day, top}`. */
    months: () => n.flatMap(
      (c) => (c.days ?? []).filter((u) => u.month).map((u) => ({ day: u.day, top: c.top - c.lead }))
    ),
    /** The row an item is in. */
    rowOf: (c) => n[Cu(n, c)],
    /** The first item whose whole row is below `y`. */
    firstBelow(c) {
      const u = yn(n, c, c);
      if (!u) return -1;
      const d = n[u[0]];
      return (d.top < c ? n[u[0] + 1] ?? d : d).from;
    },
    step: (c, u, d, h) => $1({ rows: n, items: t, width: r, look: s }, c, u, d, h)
  };
}
function Cu(t, n) {
  let a = 0, r = t.length - 1;
  for (; a < r; ) {
    const s = a + r >> 1;
    t[s].to <= n ? a = s + 1 : r = s;
  }
  return a;
}
function $1({ rows: t, items: n, width: a, look: r }, s, o, l, i = null) {
  const c = t[t.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = Cu(t, s);
  let h;
  if (o === "ArrowUp") h = d - 1;
  else if (o === "ArrowDown") h = d + 1;
  else if (o === "PageUp") h = Math.min(d - 1, _(t[d].top - l));
  else if (o === "PageDown") h = Math.max(d + 1, _(t[d].top + l));
  else return null;
  const v = Ea(t[d], n, a, r)[s - t[d].from], p = i ?? v.x + v.w / 2;
  if (h < 0 || h >= t.length) return { at: s, goal: p };
  const S = (M) => Math.max(M.x - p, p - M.x - M.w, 0);
  return { at: Ea(t[h], n, a, r).reduce(
    (M, y) => S(y) < S(M) ? y : M
  ).index, goal: p };
  function _(M) {
    return yn(t, M, M)[0];
  }
}
function em(t, n, a, r = null) {
  const s = [];
  if (t.forEach(({ day: m, top: _ }, M) => {
    if (!m) return;
    const y = m.slice(0, 4);
    s.at(-1)?.year !== y && s.push({ year: y, held: [] }), s.at(-1).held.push({ day: m, top: _, end: Math.max(_, Math.min(n, t[M + 1]?.top ?? n)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((m) => m.held), l = o[0].day > o.at(-1).day, i = s.length;
  let c = Math.max(12, Math.min(16, Math.floor((a - i * 24) / 12))), u = Math.min(36, Math.floor((a - 12 * c) / i));
  const d = u >= 14;
  d || (c = 14, u = Math.min(36, a / i));
  const h = d ? s.find((m) => m.year === r) ?? s[0] : null, v = i * u + (d ? 12 * c : 0) - Math.max(0, u - c);
  let p = Math.max(0, Math.floor((a - v) / 2));
  return { rungs: s.map((m) => {
    const _ = { year: m.year, y: p, tall: u + (m === h ? 12 * c : 0), slots: Array(12).fill(null) }, M = m === h ? c : Math.max(0, u - c) / 12;
    for (const y of m.held) {
      const E = Number(y.day.slice(5, 7)) - 1, P = l ? 11 - E : E;
      _.slots[P] = { ...y, y: p + c + P * M, tall: M };
    }
    return p += _.tall, _;
  }), pitch: c, named: d, newest: l };
}
function Vo({ rungs: t }, n) {
  const r = (t.filter((l) => l.y <= n).at(-1) ?? t[0]).slots.filter(Boolean), s = r.filter((l) => l.y <= n).at(-1);
  if (!s) return { day: r[0].day, top: r[0].top };
  const o = s.tall ? Math.min(1, (n - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var tm = /* @__PURE__ */ T("<b> </b>"), nm = /* @__PURE__ */ T("<div><span> </span> <!></div>"), am = /* @__PURE__ */ T('<div role="presentation" aria-hidden="true"></div>');
function rm(t, n) {
  Mt(n, !0);
  let a = le(n, "months", 19, () => []), r = le(n, "hidden", 3, !1);
  const s = 140;
  let o = /* @__PURE__ */ ae(
    null
    // the day it was when the month last changed; null is undated
  ), l = /* @__PURE__ */ ae(
    0
    // the edge, in px
  ), i = /* @__PURE__ */ ae(
    null
    // the pointer, down the edge
  ), c = /* @__PURE__ */ ae(!1), u = /* @__PURE__ */ ae(
    !1
    // the pointer is at the edge
  ), d = /* @__PURE__ */ ae(
    null
    // the year that is open
  );
  const h = /* @__PURE__ */ W(() => a().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), v = /* @__PURE__ */ W(() => em(a(), e(h), e(l), e(d))), p = /* @__PURE__ */ W(() => e(v).rungs), S = /* @__PURE__ */ W(() => e(i) === null || !e(p).length ? null : Vo(e(v), e(i))), m = /* @__PURE__ */ W(() => {
    const N = Array.from({ length: 12 }, (I, V) => Hf(`2001-${String(V + 1).padStart(2, "0")}-01`).name[0]);
    return e(v).newest ? N.reverse() : N;
  });
  zt(() => {
    const N = e(o)?.slice(0, 4);
    if (e(c) || !N) return;
    const I = setTimeout(() => x(d, N, !0), s);
    return () => clearTimeout(I);
  });
  let _ = null;
  zt(() => {
    r() || !a().length || (_ = null, en(y));
  });
  function M({ day: N, top: I }) {
    window.scrollTo(0, I), _ = { day: N, y: window.scrollY }, y();
  }
  function y() {
    _?.y !== window.scrollY && (_ = null);
    const N = _ ? _.day : n.dayAt(window.scrollY);
    N !== void 0 && N?.slice(0, 7) !== e(o)?.slice(0, 7) && x(o, N, !0), e(o) && x(d, e(d) ?? e(o).slice(0, 4), !0);
  }
  zt(() => (document.documentElement.classList.toggle("years", !r()), () => document.documentElement.classList.remove("years"))), cn(() => (window.addEventListener("scroll", y, { passive: !0 }), () => window.removeEventListener("scroll", y)));
  const E = (N) => Math.max(0, Math.min(e(l), N.clientY - N.currentTarget.getBoundingClientRect().top));
  function P(N) {
    N.button !== 0 || !e(p).length || (N.preventDefault(), N.currentTarget.setPointerCapture(N.pointerId), x(c, !0), x(i, E(N), !0), M(Vo(e(v), e(i))));
  }
  function z(N) {
    const I = e(i);
    x(i, E(N), !0), e(c) && e(i) !== I && M(Vo(e(v), e(i)));
  }
  function L(N) {
    x(c, !1), x(i, null), N.pointerType !== "mouse" && x(u, !1);
  }
  function B() {
    e(c) || (x(u, !1), x(i, null));
  }
  var q = am();
  let Y, R;
  bt(q, 21, () => a().length > 1 ? e(p) : [], (N) => N.year, (N, I) => {
    const V = /* @__PURE__ */ W(() => e(o)?.startsWith(e(I).year));
    var H = nm();
    let he, Q;
    var X = f(H);
    let K;
    var ye = f(X), ge = g(X, 2);
    bt(ge, 17, () => e(I).slots, Zn, (ve, ce, se) => {
      var xe = tm();
      let ze;
      Nt(xe, "", {}, { "--slot": se + 1 });
      var Me = f(xe);
      D(
        (Ae) => {
          ze = Ue(xe, 1, "svelte-13u5rpl", null, ze, Ae), F(Me, e(ce) ? e(m)[se] : "");
        },
        [
          () => ({
            none: !e(ce),
            here: e(V) && e(ce)?.day.startsWith(e(o).slice(0, 7)),
            aim: e(ce) && e(ce).day === e(S)?.day
          })
        ]
      ), k(ve, xe);
    }), D(
      (ve, ce) => {
        he = Ue(H, 1, "rung svelte-13u5rpl", null, he, { open: e(v).named && e(I).year === e(d) }), Q = Nt(H, "", Q, { "--y": `${e(I).y ?? ""}px` }), K = Ue(X, 1, "svelte-13u5rpl", null, K, ve), F(ye, ce);
      },
      [
        () => ({
          here: e(V),
          aim: e(S)?.day.startsWith(e(I).year)
        }),
        () => e(I).year.slice(2)
      ]
    ), k(N, H);
  }), D(() => {
    Y = Ue(q, 1, "edge svelte-13u5rpl", null, Y, { using: e(u) }), fe(q, "hidden", r()), R = Nt(q, "", R, { "--pitch": `${e(v).pitch ?? ""}px` });
  }), kt("pointerenter", q, () => x(u, !0)), te("pointerdown", q, P), te("pointermove", q, z), te("pointerup", q, L), kt("pointercancel", q, L), kt("pointerleave", q, B), Ya(q, "clientHeight", (N) => x(l, N)), k(t, q), Et();
}
Ct(["pointerdown", "pointermove", "pointerup"]);
const er = 640, sm = er * er / 2, ma = 32, Ii = 24, Di = 8, om = 3, lm = 15e3, im = 2, cm = 4, um = 80;
function dm(t, n, a) {
  const r = t.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), u = [], d = [];
  let h = [], v = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set(), S = /* @__PURE__ */ new Set(), m = 0, _ = 0, M = 0, y = 0, E = !1, P = !1;
  function z(I) {
    if (!P) {
      h = I.slice(0, ma * (E ? s.length : Ii)), v = new Set(h);
      for (let V = h.length - 1; V >= 0; V--) {
        const H = o.get(h[V]);
        H !== void 0 && (o.delete(h[V]), o.set(h[V], H));
      }
      L();
    }
  }
  function L() {
    const I = performance.now();
    for (; !P && M < om && u.length < Di * 2; ) {
      const V = [];
      for (const H of h)
        if (!(o.has(H) || i.has(H) || I - (c.get(H) ?? -1 / 0) < lm) && V.push(H) === Di)
          break;
      if (!V.length) return;
      for (const H of V) i.add(H);
      B(V);
    }
  }
  async function B(I) {
    M++;
    try {
      const V = await fetch("/g?l=" + I.join("."));
      if (!V.ok) throw new Error(String(V.status));
      const H = new Uint8Array(await V.arrayBuffer());
      let he = I.length;
      I.forEach((Q, X) => {
        if (H[X] !== 1) {
          c.set(Q, performance.now()), i.delete(Q);
          return;
        }
        u.push({ hash: Q, data: H.subarray(he, he += sm) });
      });
    } catch {
      for (const V of I)
        c.set(V, performance.now()), i.delete(V);
    }
    M--, !P && (u.length && !y && (y = requestAnimationFrame(R)), L());
  }
  function q() {
    for (; !E; ) Y();
    if (l.length) return l.pop();
    for (const [I, V] of o)
      if (!(v.has(I) || p.has(I)))
        return o.delete(I), V;
    return null;
  }
  function Y() {
    const I = t.createTexture();
    if (t.bindTexture(r, I), t.texStorage3D(r, 1, n, er, er, ma), t.getError() !== t.NO_ERROR) {
      t.deleteTexture(I), E = !0;
      return;
    }
    t.texParameteri(r, t.TEXTURE_MIN_FILTER, t.LINEAR), t.texParameteri(r, t.TEXTURE_WRAP_S, t.CLAMP_TO_EDGE), t.texParameteri(r, t.TEXTURE_WRAP_T, t.CLAMP_TO_EDGE);
    const V = s.push(I) * ma - ma;
    for (let H = ma - 1; H >= 0; H--) l.push(V + H);
    E = s.length === Ii;
  }
  function R() {
    if (y = 0, P) return;
    for (; d.length && t.getSyncParameter(d[0], t.SYNC_STATUS) === t.SIGNALED; )
      t.deleteSync(d.shift());
    const I = performance.now() + 2;
    for (; u.length && d.length < cm && performance.now() < I; ) {
      for (let V = 0; V < im && u.length; ) {
        const { hash: H, data: he } = u.shift();
        if (i.delete(H), !v.has(H)) continue;
        const Q = q();
        if (Q === null) {
          c.set(H, performance.now());
          continue;
        }
        t.bindTexture(r, s[Math.floor(Q / ma)]), t.compressedTexSubImage3D(r, 0, 0, 0, Q % ma, er, er, 1, n, he), o.set(H, Q), S.add(H), V++;
      }
      d.push(t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE, 0)), t.flush();
    }
    u.length && (y = requestAnimationFrame(R)), S.size && !_ && (_ = setTimeout(N, Math.max(0, m + um - performance.now()))), L();
  }
  function N() {
    _ = 0, m = performance.now();
    const I = S;
    S = /* @__PURE__ */ new Set(), a(I);
  }
  return {
    SIDE: er,
    want: z,
    /** Where a photograph's is, or null. */
    find(I) {
      const V = o.get(I);
      return V === void 0 ? null : { texture: s[Math.floor(V / ma)], layer: V % ma };
    },
    /** These stay where they are until something else is pinned. */
    pin(I) {
      p = I;
    },
    stop() {
      P = !0, cancelAnimationFrame(y), clearTimeout(_), u.length = 0, o.clear();
    }
  };
}
const Da = 256, Fi = Da * Da / 2, fm = 0.9, xr = 256, vm = 128, hm = 64, ji = 2, gm = 2, pm = 5e3, mm = 8, bm = 16, _m = 4, wm = 5, Bi = 1, Hi = [4, 4, 4, 4, 3, 2], Xo = 21, Xl = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, ym = 12, xm = `#version 300 es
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
}`, km = `#version 300 es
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
function _l(t, n, a) {
  if (!t.w || !t.h || t.w <= 0 || t.h <= 0) return [1, 1];
  const r = t.w / t.h, s = n / a;
  return s > r ? [1, r / s] : [s / r, 1];
}
function qi(t, n, { x: a, y: r, w: s, h: o }) {
  return Kl(t, n, s, o).map(({ rest: l }) => {
    const i = -l.y - o * (1 - l.s) / 2;
    return {
      x: a + s * (1 - l.s) / 2,
      y: r - i,
      w: s * l.s,
      h: o * l.s,
      shown: i + 6
    };
  });
}
const wl = (t) => t > Da * fm;
function Sm(t, n, a, r, s) {
  const o = s ? a - n * (1 + Bi) : n * Bi;
  return Math.round(Math.max(0, Math.min(t - o, r - a)));
}
function Mm(t) {
  const n = t.createProgram();
  for (const [a, r] of [[t.VERTEX_SHADER, xm], [t.FRAGMENT_SHADER, km]]) {
    const s = t.createShader(a);
    t.shaderSource(s, r), t.compileShader(s), t.attachShader(n, s);
  }
  return t.linkProgram(n), t.getProgramParameter(n, t.LINK_STATUS) ? n : null;
}
function Em(t, n) {
  const a = document.createElement("canvas");
  a.className = "painted", a.setAttribute("aria-hidden", "true");
  const r = a.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = r?.getExtension("WEBGL_compressed_texture_s3tc"), o = r && s ? Mm(r) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = r.TEXTURE_2D_ARRAY, c = r.getParameter(r.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set(), v = [];
  let p = 0, S = !1, m = !1;
  r.useProgram(o);
  const _ = (He) => r.getUniformLocation(o, He), M = _("size"), y = _("from"), E = _("to"), P = _("turn"), z = _("spread"), L = _("side"), B = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, B);
  for (const He of Hi.keys())
    r.enableVertexAttribArray(He), r.vertexAttribDivisor(He, 1);
  r.enable(r.BLEND);
  const q = dm(r, l, (He) => {
    for (const Qe of He) De.has(Qe) && (pe = !0);
    pe && n.arrived();
  }), Y = [];
  let R = 0, N = !1, I = 0, V = 0;
  function H() {
    for (; !m && !S && !N && R < ji && R + Y.length < ji + gm; ) {
      const He = n.next(hm);
      if (!He.length) break;
      for (const Qe of He) d.add(Qe);
      Q(He);
    }
    m || R || Y.length || (h.size && !S && !V && I < mm && (V = setTimeout(he, pm * 2 ** Math.min(I++, 4))), n.idle());
  }
  function he() {
    clearTimeout(V), V = 0, N = !1;
    for (const He of h) d.delete(He);
    h.clear(), H();
  }
  async function Q(He) {
    R++;
    try {
      const Qe = await fetch("/g?s=" + He.join("."));
      if (!Qe.ok) throw new Error(String(Qe.status));
      const de = new Uint8Array(await Qe.arrayBuffer()), ue = He.filter((Ee, Re) => de[Re] === 1);
      ue.length && (Y.push({ hashes: ue, data: de.subarray(He.length) }), I = 0), He.forEach((Ee, Re) => de[Re] === 1 || h.add(Ee));
    } catch {
      for (const Qe of He) h.add(Qe);
      N = !0;
    }
    R--, !m && (Y.length && ye(), H());
  }
  const X = [];
  let K = 0;
  function ye() {
    !K && !m && (K = requestAnimationFrame(ge));
  }
  function ge() {
    if (K = 0, m) return;
    for (; X.length && r.getSyncParameter(X[0], r.SYNC_STATUS) === r.SIGNALED; )
      r.deleteSync(X.shift());
    const He = performance.now() + 2;
    let Qe = !1;
    for (; Y.length && !S && X.length < _m && performance.now() < He; ) {
      const de = Y[0], ue = p % xr;
      if (ue === 0 && !ve()) break;
      const Ee = Math.min(bm, de.hashes.length, xr - ue);
      r.bindTexture(i, v[Math.floor(p / xr)]), r.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        ue,
        Da,
        Da,
        Ee,
        l,
        de.data.subarray(0, Ee * Fi)
      );
      for (const Re of de.hashes.splice(0, Ee))
        u.set(Re, p++), Ae.has(Re) && (pe = !0);
      de.data = de.data.subarray(Ee * Fi), de.hashes.length || Y.shift(), X.push(r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE, 0)), r.flush(), Qe = !0;
    }
    S && (Y.length = 0), Qe && n.arrived(), Y.length && ye(), H();
  }
  function ve() {
    if (v.length >= vm)
      return S = !0, !1;
    const He = r.createTexture();
    return r.bindTexture(i, He), r.texStorage3D(i, 1, l, Da, Da, xr), r.getError() !== r.NO_ERROR ? (r.deleteTexture(He), S = !0, !1) : (r.texParameteri(i, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(i, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(i, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), v.push(He), !0);
  }
  let ce = 0, se = 0, xe = 0, ze = 0, Me = !0;
  const Ae = /* @__PURE__ */ new Set(), De = /* @__PURE__ */ new Set();
  let We = /* @__PURE__ */ new Set(), pe = !1, Te = "";
  function Z() {
    const He = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (He === Te && !Me) return !1;
    Te = He;
    const { rim: Qe, ink: de, drops: ue, shine: Ee, dim: Re } = Xl[Te];
    return r.uniform1f(_("px"), ze), r.uniform4fv(_("rim"), Qe), r.uniform3fv(_("shadow"), de), r.uniform3fv(_("drops"), ue), r.uniform1f(_("shine"), Ee), r.uniform1f(_("dim"), Re), !0;
  }
  function ie(He, Qe, de) {
    Qe === se && He === xe && de === ze || (se = Qe, xe = He, ze = de, a.width = Math.round(He * de), a.height = Math.round(Qe * de), a.style.width = He + "px", a.style.height = Qe + "px", r.viewport(0, 0, a.width, a.height), r.uniform2f(M, a.width, a.height), Me = !0);
  }
  function Fe({ rows: He, items: Qe, width: de, look: ue, top: Ee, upward: Re, vh: lt, whole: dt, between: Tt }) {
    if (m || de <= 0) return;
    const J = window.devicePixelRatio || 1, oe = Math.min(lt * wm, Math.ceil(dt), Math.floor(c / J));
    if (a.hidden = oe <= 0, a.hidden) return;
    ie(de, oe, J), Z() && (Me = !0);
    const Ce = Sm(Ee, lt, se, dt, Re), Oe = Ee - ce < lt * (Re ? 2 : 0.25) && ce > 0 || ce + se - Ee - lt < lt * (Re ? 0.25 : 2) && ce + se < dt;
    if (!Me && (!Oe || Ce === ce)) return;
    Me = !1, ce = Ce, a.style.transform = "translateY(" + ce + "px)";
    const at = [], it = Tt(ce, ce + se);
    for (let U = it ? it[0] : 0; it && U <= it[1]; U++) {
      const { top: be, height: Le } = He[U];
      for (const { index: re, x: me, w: Se, dy: ne } of Ea(He[U], Qe, de, ue)) {
        const _e = { x: me, y: be + ne, w: Se, h: Le - ne };
        at.push({ index: re, a: _e, b: _e, fade: 0 });
      }
    }
    const Ie = Ge(at, Qe, ue, ce, ce);
    r.clear(r.COLOR_BUFFER_BIT), r.bindBuffer(r.ARRAY_BUFFER, B), r.bufferData(r.ARRAY_BUFFER, Ie.data, r.STREAM_DRAW), Xe(Ie);
  }
  function Ge(He, Qe, de, ue, Ee) {
    const Re = ze;
    Ae.clear(), De.clear(), We = /* @__PURE__ */ new Set(), pe = !1;
    const lt = [[], []];
    let dt = 0;
    const Tt = (Oe, at, it, Ie, U, be, Le) => {
      let re = u.get(Oe.s);
      re === void 0 && (Ae.add(Oe.s), re = u.get(at.s), Oe = at);
      let me = re === void 0 ? null : v[Math.floor(re / xr)], Se = re === void 0 ? -1 : re % xr;
      const ne = wl(Math.max(Ie.w, Ie.h, U.w, U.h) * Re);
      if (be <= 0 && (ne || re === void 0)) {
        const Ve = q.find(Oe.s);
        Ve && ({ texture: me, layer: Se } = Ve), ne && (Ve ? We : De).add(Oe.s);
      }
      const [_e, Ze] = _l(Oe, Ie.w, Ie.h), [tt, st] = Ie === U ? [_e, Ze] : _l(Oe, U.w, U.h), je = lt[Le ? 0 : 1][Math.max(0, be)] ??= /* @__PURE__ */ new Map();
      let qe = je.get(me);
      qe || je.set(me, qe = []), qe.push(
        Ie.x * Re,
        (Ie.y - ue) * Re,
        Ie.w * Re,
        Ie.h * Re,
        U.x * Re,
        (U.y - Ee) * Re,
        U.w * Re,
        U.h * Re,
        _e,
        Ze,
        tt,
        st,
        Se,
        (be < 0 ? 3 : 5) * Re,
        be,
        Le,
        it[0],
        it[1],
        it[2],
        Math.min(Ie.shown ?? Ie.h, Ie.h) * Re,
        Math.min(U.shown ?? U.h, U.h) * Re
      ), dt++;
    };
    for (const { index: Oe, a: at, b: it, fade: Ie } of He) {
      const U = Qe[Oe], be = u.has(U.s) ? [0, 0, 0] : n.colour(U);
      if (!be) {
        Ae.add(U.s);
        continue;
      }
      const Le = hs(de, U);
      if (Tt(U, U, be, at, it, Le.length ? 0 : -1, Ie), !Le.length) continue;
      const re = qi(de, Le.length, at), me = at === it ? re : qi(de, Le.length, it);
      Le.forEach((Se, ne) => Tt(Se, U, be, re[ne], me[ne], ne + 1, Ie));
    }
    for (const Oe of lt) Oe.reverse();
    const J = new Float32Array(dt * Xo);
    let oe = 0;
    for (const Oe of lt.flat())
      for (const at of Oe?.values() ?? [])
        J.set(at, oe), oe += at.length;
    const Ce = lt.map(
      (Oe) => Oe.filter(Boolean).map(
        (at) => [...at].map(([it, Ie]) => ({ texture: it, floats: Ie.length }))
      )
    );
    return { data: J, passes: Ce };
  }
  function Xe({ passes: He }) {
    let Qe = 0;
    for (const de of He)
      for (const ue of de) {
        de.length > 1 && (r.blendFunc(r.DST_ALPHA, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(z, ym * ze), Be(Qe, ue.reduce((Ee, { floats: Re }) => Ee + Re, 0))), r.blendFunc(r.ONE, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(z, 0);
        for (const { texture: Ee, floats: Re } of ue)
          r.bindTexture(i, Ee), r.uniform1f(L, v.includes(Ee) ? Da : q.SIDE), Be(Qe, Re), Qe += Re;
      }
  }
  function Be(He, Qe) {
    let de = He * 4;
    Hi.forEach((ue, Ee) => {
      r.vertexAttribPointer(Ee, ue, r.FLOAT, !1, Xo * 4, de), de += ue * 4;
    }), r.drawArraysInstanced(r.TRIANGLE_STRIP, 0, 4, Qe / Xo);
  }
  const et = r.createBuffer();
  let rt = null;
  function nt(He, Qe, de, { width: ue, top: Ee, vh: Re }) {
    if (m) return;
    const lt = window.devicePixelRatio || 1;
    a.hidden = !1, ie(ue, Math.max(se, Re), lt), (Ee < ce || Ee + Re > ce + se) && (ce = Ee < ce ? Ee : Ee + Re - se, a.style.transform = "translateY(" + ce + "px)"), Z(), Me = !0, r.bindBuffer(r.ARRAY_BUFFER, et), (rt?.near !== He.near || pe) && (rt = { near: He.near, set: Ge(He.near, He.items, He.look, ...He.down) }, r.bufferData(r.ARRAY_BUFFER, rt.set.data, r.STATIC_DRAW), q.pin(We)), r.uniform1f(y, (Qe[0] + Ee - ce) * lt), r.uniform1f(E, (Qe[1] + Ee - ce) * lt), r.uniform1f(P, de), r.clear(r.COLOR_BUFFER_BIT), r.enable(r.SCISSOR_TEST), r.scissor(0, Math.floor((ce + se - Ee - Re) * lt), a.width, Math.ceil(Re * lt) + 1), Xe(rt.set), r.disable(r.SCISSOR_TEST);
  }
  function ct() {
    rt = null, q.pin(/* @__PURE__ */ new Set()), r.uniform1f(y, 0), r.uniform1f(P, 0), Me = !0;
  }
  function wt() {
    m = !0, clearTimeout(V), cancelAnimationFrame(K), Y.length = 0, u.clear(), q.stop(), a.remove();
  }
  return a.addEventListener("webglcontextlost", () => {
    m || (wt(), n.lost());
  }), t.prepend(a), {
    paint: Fe,
    glide: nt,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: ct,
    /** Whether a photograph's picture is here to draw. */
    has: (He) => u.has(He),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: q.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (He) => We.has(He),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (He) => d.has(He),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      I = 0, N ? he() : H();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      Me = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return pe && (Me = !0), pe;
    },
    destroy() {
      wt(), r.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const $t = 8, Ja = 18, Ia = 5, bo = 24, Tm = 3, Am = 40, Rm = 380, Yi = 50, Pm = 16, Ou = (t, n, a) => t + (n - t) * a;
function Zo(t, n, a, r, s = () => 0) {
  return Kl(t, n, a, r).map(({ rest: o, open: l }, i) => {
    const c = Ou(o.y, l.y, s(i));
    return { x: a * (1 - o.s) / 2, y: c + r * (1 - o.s) / 2, w: a * o.s, h: r * o.s };
  });
}
const Pr = ([t, n, a], r = 1) => `rgb(${t * 255} ${n * 255} ${a * 255} / ${r})`, Ui = /* @__PURE__ */ new Map();
function zm(t, n) {
  const a = `${t} ${n}`;
  let r = Ui.get(a);
  if (r) return r;
  const { rim: s, ink: o, drops: l } = Xl[t];
  r = document.createElement("canvas"), r.width = Math.round((bo * 2 + 1) * n), r.height = Math.round(($t * 2 + Ja + 24) * n);
  const i = r.getContext("2d", { willReadFrequently: !0 });
  i.scale(n, n);
  const c = (u) => {
    i.beginPath(), i.roundRect($t - u, $t - u, bo * 2 + 1 - ($t - u) * 2, 200, Ia + u);
  };
  c(0), i.fillStyle = Pr(o);
  for (const [u, d, h] of [l.slice(3), l.slice(0, 3)])
    h && (i.shadowColor = Pr(o, h), i.shadowOffsetY = u * n, i.shadowBlur = d * 2 * n, i.fill());
  return i.shadowColor = "transparent", c(1), i.fillStyle = Pr(s, s[3]), i.fill(), Ui.set(a, r), r;
}
function Cm(t, n, a) {
  const r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
  let l = [];
  const i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Set();
  let d = 0;
  function h(y) {
    y && i.add(y), d ||= requestAnimationFrame((E) => {
      d = 0;
      for (const L of c) L.draw(E);
      const P = performance.now() + Tm, z = [...i].map((L) => ({ one: L, near: n(L.el) }));
      z.sort((L, B) => Number(B.near) - Number(L.near));
      for (const { one: L, near: B } of z) {
        if (!B && performance.now() > P) break;
        i.delete(L), L.draw(E);
      }
      (i.size || c.size) && h();
    });
  }
  async function v(y, E, P = !1) {
    const z = new AbortController();
    let L = null, B = null;
    if (P) {
      if (B = new Image(), B.fetchPriority = "low", B.src = t(y), B.complete && B.naturalWidth) {
        p(y, B);
        return;
      }
      z.signal.addEventListener("abort", () => B.removeAttribute("src"));
    }
    s.set(y, { halt: z, decks: E });
    try {
      if (B)
        await B.decode(), L = B;
      else {
        const q = await fetch(t(y), { priority: "low", signal: z.signal });
        q.ok && (L = await createImageBitmap(await q.blob()));
      }
    } catch {
    }
    if (!z.signal.aborted) {
      s.delete(y), L ? p(y, L) : o.add(y), S();
      for (const q of E) q.came(y);
    }
  }
  function p(y, E) {
    o.delete(y), r.set(y, E), r.size > a && r.delete(r.keys().next().value);
  }
  function S() {
    for (; l.length && s.size < Am; ) {
      const y = l.shift();
      !m(y) && !s.has(y) && !o.has(y) && v(y, /* @__PURE__ */ new Set());
    }
  }
  function m(y) {
    const E = r.get(y);
    return E ? (r.delete(y), r.set(y, E), !0) : !1;
  }
  function _(y, E, P) {
    return m(y) ? !0 : (s.has(y) ? s.get(y).decks.add(E) : v(y, /* @__PURE__ */ new Set([E]), P), r.has(y));
  }
  function M() {
    const y = document.createElement("canvas");
    y.className = "deck", y.setAttribute("aria-hidden", "true"), y.hidden = !0;
    const E = y.getContext("2d", { willReadFrequently: !0 }), P = /* @__PURE__ */ new Set();
    let z = null, L = !1, B = 0, q = 0, Y = [], R = [];
    const N = { el: y, came: I, draw: V };
    function I(Q) {
      P.delete(Q), P.size || h(N);
    }
    function V(Q, X = !1) {
      if (!z) return;
      const { frames: K, w: ye, h: ge, look: ve, tint: ce } = z;
      let se = !1;
      R = K.map((ie, Fe) => {
        const Ge = Math.min(1, Math.max(0, (Q - q - Yi - (Fe + 1) * Pm) / Rm));
        return se ||= Ge < 1 && Y[Fe] !== B, Ou(Y[Fe] ?? 0, B, 1 - (1 - Ge) ** 3);
      }), se ? c.add(N) : c.delete(N);
      const xe = window.devicePixelRatio || 1, ze = Zo(ve, K.length, ye, ge, () => 1), Me = Math.ceil($t - ze[ze.length - 1].y), Ae = Math.round((ye + $t * 2) * xe), De = Math.round((Me + Ja) * xe);
      (y.width !== Ae || y.height !== De) && (y.width = Ae, y.height = De, y.style.width = ye + $t * 2 + "px", y.style.height = Me + Ja + "px", y.style.top = -Me + "px", y.style.left = -$t + "px");
      const We = document.documentElement.dataset.theme === "light" ? "light" : "dark", pe = L ? getComputedStyle(y).getPropertyValue("--accent") : "";
      E.setTransform(1, 0, 0, 1, 0, 0), E.clearRect(0, 0, Ae, De), E.setTransform(xe, 0, 0, xe, $t * xe, Me * xe);
      const Te = Zo(ve, K.length, ye, ge, (ie) => R[ie]);
      for (let ie = Te.length - 1; ie >= 0; ie--)
        H(Te[ie], K[ie], ce, ie + 1, We, xe, pe, X);
      if (X) return;
      const Z = E.createLinearGradient(0, Ia - 1, 0, Ja);
      Z.addColorStop(0, "rgb(0 0 0 / 0)"), Z.addColorStop(1, "rgb(0 0 0 / 1)"), E.globalCompositeOperation = "destination-out", E.fillStyle = Z, E.fillRect(-$t, Ia - 1, ye + $t * 2, Ja), E.globalCompositeOperation = "source-over";
    }
    function H({ x: Q, y: X, w: K, h: ye }, ge, ve, ce, se, xe, ze, Me) {
      const { shine: Ae, dim: De, rim: We } = Xl[se];
      if (Me) {
        const Xe = (Be, et) => {
          E.beginPath(), E.roundRect(Q - Be, X - Be, K + Be * 2, Ja - X + Ia * 2, Ia + Be), E.fillStyle = et, E.fill();
        };
        Xe(1, Pr(We, We[3])), Xe(0, Pr(ve.map((Be) => Be * (1 - De * ce))));
        return;
      }
      const pe = zm(se, xe), Te = Math.min(bo, K / 2 + $t) * xe, Z = Math.min(ye, Ja - X), ie = (Xe, Be, et, rt, nt) => E.drawImage(pe, Xe, 0, Be, nt * xe, et, X - $t, rt, nt);
      ie(0, Te, Q - $t, Te / xe, $t + Z), ie(bo * xe, xe, Q - $t + Te / xe, K + $t * 2 - Te * 2 / xe, $t + 1), ie(pe.width - Te, Te, Q + K + $t - Te / xe, Te / xe, $t + Z);
      const Fe = (Xe = 0) => E.roundRect(Q, X + Xe, K, Z + Ia, [Ia, Ia, 0, 0]);
      E.save(), E.beginPath(), Fe(), E.fillStyle = Pr(ve), E.fill(), E.clip();
      const Ge = r.get(ge.s);
      if (Ge) {
        const [Xe, Be] = _l({ w: Ge.width, h: Ge.height }, K, ye), [et, rt] = [Ge.width * Xe, Ge.height * Be], [nt, ct] = [(Ge.width - et) / 2, (Ge.height - rt) / 2];
        E.drawImage(Ge, nt, ct, et, rt * Z / ye, Q, X, K, Z);
      }
      E.globalAlpha = ze ? 0.5 : De * ce, E.fillStyle = ze || "#000", E.fillRect(Q, X, K, Z), Ae && (E.beginPath(), Fe(), Fe(1), E.globalAlpha = Ae, E.fillStyle = "#fff", E.fill("evenodd")), E.restore();
    }
    function he() {
      for (const Q of P) {
        const X = s.get(Q);
        X && (X.decks.delete(N), !X.decks.size && (X.halt.abort(), s.delete(Q)));
      }
      P.clear();
    }
    return {
      el: y,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. `urgent` is
       * for one in the window. */
      show(Q, X, K, ye, ge, ve = !1) {
        he(), z = { frames: Q, w: X, h: K, look: ye, tint: ge ?? [0.12, 0.12, 0.14] }, y.hidden = !1, u.add(N), [B, q, Y] = [0, 0, Q.map(() => 0)];
        for (const { s: ce } of Q)
          _(ce, N, ve) || P.add(ce);
        V(performance.now(), P.size > 0);
      },
      /** The cover is another size. */
      resize(Q, X) {
        z && (Object.assign(z, { w: Q, h: X }), V(performance.now()));
      },
      hide() {
        z && (he(), z = null, L = !1, y.hidden = !0, u.delete(N), i.delete(N), c.delete(N));
      },
      /** Pointed at, or not any more. */
      open(Q) {
        !z || B === Number(Q) || ([Y, B, q] = [R, Number(Q), performance.now()], Q || (q -= Yi), c.add(N), h(N));
      },
      /** Selected, or not any more. */
      wash(Q) {
        L !== Q && (L = Q, z && h(N));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!z) return /* @__PURE__ */ new Map();
        const Q = Zo(z.look, z.frames.length, z.w, z.h, (X) => R[X]);
        return new Map(z.frames.map(({ id: X }, K) => [X, Q[K]]));
      }
    };
  }
  return {
    create: M,
    /** Fetch the pictures of decks that are coming, the nearest first, and no longer those that
     * were coming the last time and are not now. */
    ahead(y) {
      const E = new Set(y.slice(0, a / 3));
      for (const [P, { halt: z, decks: L }] of s)
        L.size || E.has(P) || (z.abort(), s.delete(P));
      l = [...E], S();
    },
    /** Resolves when all of these are in, or are not to be had. */
    ready(y) {
      return new Promise((E) => {
        const P = new Set(y), z = {
          came(L) {
            P.delete(L), P.size || E();
          }
        };
        for (const L of y) _(L, z, !0) && P.delete(L);
        P.size || E();
      });
    },
    /** The light on them has changed. */
    redraw() {
      for (const y of u) h(y);
    },
    destroy() {
      cancelAnimationFrame(d), l = [];
      for (const { halt: y } of s.values()) y.abort();
      s.clear(), r.clear();
    }
  };
}
const Om = 1.35, Lm = 1.55, Nm = 1.1, Im = 25, Dm = 15;
function Fm({ size: t, speed: n }, a, r, s = !1) {
  const o = s ? Im : Dm, l = r / 1e3, i = Math.log(t / a), c = (n + o * i) * l, u = Math.exp(-o * l), d = (i + c) * u, h = (n - o * c) * u;
  return Math.abs(d) < 4e-4 && Math.abs(h) < 0.01 ? { size: a, speed: 0 } : { size: a * Math.exp(d), speed: h };
}
function Wi(t, n, a = null) {
  const r = n > t, s = (i, c) => r ? i / c : c / i, o = Gl.filter((i) => s(i, t) > 1);
  r || o.reverse();
  const l = o.filter((i) => s(i, t) <= (a ? Lm : Om));
  return a ? l.find((i) => s(a(i), a(t)) >= Nm) ?? l.at(-1) ?? null : l.filter((i) => s(n, i) >= 1).at(-1) ?? l[0] ?? null;
}
const Ki = (t, n, a) => Math.log(t / n) / Math.log(a / n);
function jm(t, n) {
  if (!t) return 1;
  const a = Math.min(1, Math.max(0, (t < 0 ? 1 - n : n) * 1.3 - 0.3));
  return a * a * (3 - 2 * a);
}
function Bm({ middle: t, y: n, whole: a, head: r, foot: s, vh: o }) {
  return Math.min(r, Math.max(o - s - a, n - t));
}
function Hm(t, n, a, r) {
  const s = (m, _) => {
    const M = m.rows[_];
    return Ea(M, m.items, m.width, m.look).map(({ index: y, x: E, w: P, dy: z }) => ({
      index: y,
      x: E,
      y: M.top + z,
      w: P,
      h: M.height - z,
      top: M.top
    }));
  }, o = yn(t.rows, ...a), l = yn(n.rows, ...r);
  if (!o || !l) return [];
  const i = Math.min(t.rows[o[0]].from, n.rows[l[0]].from), c = Math.max(t.rows[o[1]].to, n.rows[l[1]].to), { ofA: u, ofB: d } = Ym(t.rows, n.rows, i, c, t.middle, a[1] - a[0]), h = [], v = ({ x: m, w: _ }) => m + _ <= 0 || m >= t.width, p = (m, [_, M]) => m.top + m.height >= _ && m.top <= M;
  for (const [m, _] of u) {
    if (!p(t.rows[m], a) && !p(n.rows[_], r)) continue;
    const M = s(t, m), y = s(n, _), E = Math.max(M[0].index, y[0].index), P = Math.min(M[M.length - 1].index, y[y.length - 1].index), z = (L, B) => L[B - L[0].index];
    for (const L of M) {
      const { index: B } = L, q = B >= E && B <= P, Y = B < E ? E : P, R = q ? z(y, B) : Gi(L, z(M, Y), z(y, Y));
      h.push({ index: B, a: L, b: R, only: q ? 0 : -1, fade: q || v(R) ? 0 : -1 });
    }
    for (const L of y) {
      const { index: B } = L;
      if (B >= E && B <= P) continue;
      const q = B < E ? E : P, Y = Gi(L, z(y, q), z(M, q));
      h.push({ index: B, a: Y, b: L, only: 1, fade: v(Y) ? 0 : 1 });
    }
  }
  const S = (m, _, M, y, E) => {
    const [P, z] = _o(m.rows, i, c);
    for (let L = P; L <= z; L++) {
      if (y.has(L) || !p(m.rows[L], M)) continue;
      const B = Um(m, _, y, L);
      for (const q of s(m, L)) {
        const Y = B(q);
        h.push({ index: q.index, a: E < 0 ? q : Y, b: E < 0 ? Y : q, only: E, fade: E });
      }
    }
  };
  return S(t, n, a, u, -1), S(n, t, r, d, 1), h;
}
function _o(t, n, a) {
  const r = (s) => {
    let o = 0, l = t.length - 1;
    for (; o < l; ) {
      const i = o + l >> 1;
      t[i].to <= s ? o = i + 1 : l = i;
    }
    return o;
  };
  return [r(n), r(a - 1)];
}
function qm(t, n, a) {
  let [r] = _o(t, n, a), s = 0;
  for (; t[r] && t[r].from < a; r++)
    s += (Math.min(a, t[r].to) - Math.max(n, t[r].from)) * Math.log(t[r].height);
  return Math.exp(s / (a - n));
}
function Ym(t, n, a, r, s = 0, o = 1 / 0) {
  const [l, i] = _o(t, a, r), [c, u] = _o(n, a, r), d = [];
  for (let p = l, S = c; p <= i && S <= u; ) {
    const m = Math.min(t[p].to, n[S].to) - Math.max(t[p].from, n[S].from), _ = Math.abs(t[p].top + t[p].height / 2 - s);
    m > 0 && d.push({ i: p, j: S, worth: m / (1 + 2 * _ / o) }), t[p].to < n[S].to ? p++ : S++;
  }
  d.sort((p, S) => S.worth - p.worth);
  const h = /* @__PURE__ */ new Map(), v = /* @__PURE__ */ new Map();
  for (const { i: p, j: S } of d)
    h.has(p) || v.has(S) || (h.set(p, S), v.set(S, p));
  return { ofA: h, ofB: v };
}
function Gi(t, n, a) {
  const r = a.h / n.h, o = t.x > n.x ? a.x + a.w + (t.x - n.x - n.w) * r : a.x + (t.x - n.x) * r, l = a.top;
  return { x: o, y: l + (t.y - t.top) * r, w: t.w * r, h: t.h * r, top: l };
}
function Um(t, n, a, r) {
  const s = n.size / t.size, o = (v) => v.top + v.height / 2, l = (v) => {
    for (let p = r + v; t.rows[p] && Math.abs(p - r) < 12; p += v)
      if (a.has(p)) return { here: o(t.rows[p]), there: o(n.rows[a.get(p)]) };
    return null;
  }, i = o(t.rows[r]), c = l(-1), u = l(1), d = c ?? u ?? { here: t.middle, there: n.middle }, h = c && u ? c.there + (u.there - c.there) * (i - c.here) / (u.here - c.here) : d.there + (i - d.here) * s;
  return (v) => ({ ...v, y: v.y + h - i, top: v.top + h - i });
}
const Vi = 2500, Wm = 6e4, Km = 1500, Xi = 2, Gm = 200, Zi = 0.5, Vm = 2, Xm = 2, Zm = 3e3, Jm = 4, Ji = 1, Jo = 2, Qi = 4, Qm = 3e7, Ws = 1.2, Ks = 110, $m = 40, e0 = 2200, $i = 120, t0 = 450, n0 = 4, a0 = 80, ec = 150, r0 = 900, s0 = 4, o0 = 400, tc = 4, nc = 1, l0 = 200, Zt = /* @__PURE__ */ new WeakMap();
function i0(t) {
  return Zt.get(t).photo.getBoundingClientRect();
}
function c0(t) {
  const { cards: n, photo: a, deck: r } = Zt.get(t), s = /* @__PURE__ */ new Map(), o = a.getBoundingClientRect();
  for (const [l, { x: i, y: c, w: u, h: d }] of r?.boxes() ?? [])
    s.set(l, new DOMRect(o.left + i, o.top + c, u, d));
  for (const l of n)
    l.hidden || s.set(Number(l.dataset.id), l.getBoundingClientRect());
  return s;
}
function u0(t, n, a) {
  const r = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null;
  const h = Cm(
    di,
    (w) => ne.has(Number(w.parentElement?.dataset.index)),
    fn ? 1200 : 400
  );
  let v = 0, p = a.look ?? "plain", S = p, m = a.order ?? null, _ = a.beside ?? !1, M = a.tall ?? Hr, y = Rr(M), E = 0, P = null, z = null, L = null, B = null, q = !1, Y = !1, R = 0, N = 0, I = 0, V = a.onState || (() => {
  }), H = !0, he = 0, Q = !1, X = !1, K = null, ye = !1;
  function ge(w) {
    if (R <= 0) return;
    const A = s.length, O = Ne ? Ne.began : y;
    if (v = to(s, r, v, R, w, p, m, _, O), s.length > A) {
      const j = s[s.length - 1];
      E = j.top + j.height + tn;
      for (const ee of s.slice(A)) o.push(...Uo(ee, r, R, p));
    }
    ce();
  }
  function ve() {
    if (z === null || q || R <= 0 || v >= z) return 0;
    const w = s.length ? v / s.length : Math.max(1, R / y), A = s.length ? E / s.length : y + tn, O = Math.round((z - v) / w * A);
    return Math.max(0, Math.min(O, Qm - E));
  }
  function ce() {
    t.style.height = E + ve() + "px", n.style.top = Math.max(0, E - 1) + "px";
  }
  function se() {
    return window.scrollY - t.offsetTop;
  }
  function xe(w) {
    for (const ee of [c, i])
      for (let b = ee.length - 1; b >= 0; b--)
        if (ee[b].classList.contains("stacked") === w) return ee.splice(b, 1)[0];
    const A = document.createElement("div");
    A.className = w ? "tile stacked" : "tile", A.tabIndex = -1;
    const O = document.createElement("div");
    O.className = "tile-photo";
    const j = document.createElement("img");
    return j.decoding = "async", j.draggable = !1, j.addEventListener("load", () => {
      Zt.get(A).thumbed = !0, rt(A);
    }), j.addEventListener("error", () => A.classList.add("missing")), O.appendChild(j), A.appendChild(O), Zt.set(A, { img: j, photo: O, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), a.extend && a.extend(A), A;
  }
  function ze(w, A, O = !1) {
    const j = Zt.get(A);
    for (const ee of [j.img, ...j.cards.map((b) => b.firstChild)])
      ee.complete || ee.removeAttribute("src");
    if (et(j), j.deck?.hide(), j.asked = j.thumbed = !1, A.classList.remove("loaded", "missing", "error", "found"), j.photo.style.backgroundImage = "", l.delete(w), Se.delete(w), j.kept = O && !A.contains(document.activeElement), j.kept) {
      c.push(A);
      return;
    }
    A.remove(), i.push(A);
  }
  function Me(w) {
    const A = Zt.get(w);
    if (!A.asked) return;
    A.cards.slice(0, A.frames.length).every((j) => j.firstChild.complete) && w.classList.add("dealt");
  }
  function Ae(w, A) {
    const O = Zt.get(w);
    for (!d && !O.deck && (O.deck = h.create(), w.insertBefore(O.deck.el, O.photo)); d && O.cards.length < A; ) {
      const j = document.createElement("div");
      j.className = "print", j.hidden = !0;
      const ee = document.createElement("img");
      ee.decoding = "async", ee.draggable = !1, ee.fetchPriority = "low", ee.addEventListener("load", () => {
        j.classList.add("in"), Me(w);
      }), ee.addEventListener("error", () => Me(w)), j.appendChild(ee), w.insertBefore(j, w.firstChild), j.style.setProperty("--deep", String(O.cards.length + 1)), O.cards.push(j);
    }
    O.tally || (O.tally = document.createElement("span"), O.tally.className = "tally-chip", O.tally.textContent = "0", O.photo.appendChild(O.tally));
  }
  function De(w, A, O, j, ee, b) {
    const C = Zt.get(w);
    O.length && Ae(w, O.length), w.classList.remove("dealt"), C.frames = d ? O : [], C.w = j, C.h = ee, !d && O.length && C.deck.show(O, j, ee, p, oe(A), b);
    for (const G of C.cards)
      G.hidden || (G.hidden = !0, G.className = "print");
    C.tally && (C.tally.firstChild.data = String(A.n));
  }
  function We(w, A) {
    const O = Kl(p, w.frames.length, w.w, w.h);
    w.frames.forEach((j, ee) => {
      const b = w.cards[ee];
      b.dataset.id = String(j.id), b.className = A ? "print" : "print prompt", b.style.setProperty("--rest", He(O[ee].rest)), b.style.setProperty("--open", He(O[ee].open)), b.hidden = !1, b.firstChild.src = di(j.s);
    });
  }
  const pe = /* @__PURE__ */ new Set(), Te = /* @__PURE__ */ new Map();
  let Z = 0;
  const ie = (w, A) => a.sharp && !pe.has(w.s) && kg(w, A.w, A.h, devicePixelRatio);
  function Fe(w = se(), A = window.innerHeight) {
    if (!a.sharp || !H || Ne || d && Re >= Ws) return;
    const O = d ? 0 : Math.min(A, Re * ec) * (Q ? -1 : 1), j = [];
    for (const [ee, b] of l) {
      const C = Zt.get(b), G = r[ee];
      if (!C.edge && !ie(G, C)) continue;
      const ke = C.y + C.h / 2 - w - A / 2, Pe = Math.abs(ke - O) - C.h / 2, ot = Math.max(C.w, C.h) * devicePixelRatio;
      C.edge && Pe > A * 2 ? (et(C), rt(b)) : Qa(ot) > C.edge && Pe < A && j.push({ el: b, item: G, away: Pe, long: ot });
    }
    j.sort((ee, b) => ee.away - b.away);
    for (const { el: ee, item: b, long: C } of j.slice(0, n0 - Z)) Ge(ee, b.s, C);
  }
  async function Ge(w, A, O) {
    const j = Zt.get(w), ee = new Image();
    Be(j), j.coming = ee;
    const b = new Promise((C, G) => j.halt = G);
    j.edge = Qa(O), ee.alt = "", ee.draggable = !1, ee.src = co(A, O), Z++;
    try {
      const C = ee.decode().catch((G) => {
        if (j.coming !== ee || fn || j.edge === Qa(1 / 0)) throw G;
        return j.edge = Qa(1 / 0), ee.src = co(A), ee.decode();
      });
      await Promise.race([C, b]), j.coming === ee && Xe(j, A, ee);
    } catch {
      j.coming === ee && (j.coming = null, j.sharp || (j.edge = 0, pe.add(A)));
    }
    rt(w), Z--, Fe(lt.top, lt.vh);
  }
  function Xe(w, A, O) {
    w.sharp?.remove(), w.sharp = O, w.coming = null, w.img.after(O), Te.delete(A), Te.set(A, { img: O, edge: w.edge }), Te.size > a0 && Te.delete(Te.keys().next().value);
  }
  function Be(w) {
    w.coming?.removeAttribute("src"), w.coming = null, w.halt?.();
  }
  function et(w) {
    w.sharp?.remove(), Be(w), w.sharp = null, w.edge = 0;
  }
  function rt(w) {
    const A = Zt.get(w), O = r[Number(w.dataset.index)];
    if (!O || !A.thumbed) return;
    const j = !A.sharp && w.classList.contains("backed") && d?.clear(O.s) && ie(O, A);
    w.classList.toggle("loaded", !j);
  }
  let nt = null, ct = 0;
  function wt(w, A) {
    if (!d) return;
    const O = Re === 0;
    if (clearTimeout(ct), O || (ct = setTimeout(() => {
      !H || Ne || (Re = 0, wt(se(), window.innerHeight));
    }, Ks)), nt && nt.tall === y && nt.still === O && nt.count === s.length && Math.abs(nt.top - w) < A / 4) return;
    nt = { top: w, tall: y, still: O, count: s.length };
    const ee = Q ? -1 : 1, b = w + A / 2 + Re * ec * ee, [C, G] = Q ? [tc, nc] : [nc, tc], ke = yn(s, b - A * (0.5 + C), b + A * (0.5 + G));
    if (!ke) return d.want([]);
    const Pe = [];
    for (let vt = ke[0]; vt <= ke[1]; vt++) {
      const xt = s[vt], ht = (xt.top + xt.height / 2 - b) * ee;
      Pe.push({ row: xt, away: ht < 0 ? -ht * 2 : ht });
    }
    Pe.sort((vt, xt) => vt.away - xt.away);
    const ot = [];
    for (const { row: vt } of Pe)
      for (const { index: xt, w: ht } of Ea(vt, r, R, p))
        (wl(Math.max(ht, vt.height) * devicePixelRatio) || O && ot.length < l0) && ot.push(r[xt].s);
    d.want(ot);
  }
  const He = ({ y: w, s: A }) => `translateY(${w.toFixed(2)}px) scale(${A.toFixed(4)})`;
  let Qe = 0;
  function de(w = se()) {
    if (clearTimeout(Qe), Qe = 0, p === "plain" || !H || !d) return;
    const A = window.innerHeight, O = w - A / 2, j = yn(s, O, O + A * 2);
    if (j)
      for (let ee = s[j[0]].from; ee < s[j[1]].to; ee++) {
        const b = Zt.get(l.get(ee));
        if (!b || b.asked || (b.asked = !0, !b.frames.length)) continue;
        const C = l.get(ee).classList.contains("backed");
        We(b, Re === 0 && !b.kept && !C && ne.has(ee));
      }
  }
  let ue = 0, Ee = 0, Re = 0, lt = { top: 0, vh: window.innerHeight };
  function dt({ top: w, vh: A }) {
    Re < Ws ? (de(w), Fe(w, A)) : (d || Fe(w, A), clearTimeout(Qe), Qe = setTimeout(() => {
      Re = 0, de(), Fe();
    }, Ks));
  }
  function Tt(w, A, O, j, ee, b) {
    let C = l.get(w);
    const G = r[w];
    if (Se.delete(w)) {
      const ke = Zt.get(C);
      ke.w = j, ke.h = ee, ke.deck?.resize(j, ee), C.classList.contains("loaded") || u.push(w);
    }
    if (!C) {
      const ke = hs(p, G);
      C = xe(ke.length > 0), C.dataset.index = String(w);
      const Pe = Zt.get(C).img;
      De(C, G, ke, j, ee, b), Pe.fetchPriority = b ? "high" : "low", C.classList.remove("loaded", "missing"), Pe.src = Sr(G.s), Pe.complete && Pe.naturalWidth && (Zt.get(C).thumbed = !0, C.classList.add("loaded"));
      const ot = d?.has(G.s) ?? !1;
      C.classList.toggle("backed", ot);
      const vt = ie(G, Zt.get(C)) ? Te.get(G.s) : null;
      vt && !vt.img.isConnected && vt.edge >= Qa(Math.max(j, ee) * devicePixelRatio) && (Zt.get(C).edge = vt.edge, Xe(Zt.get(C), G.s, vt.img)), ot || u.push(w), a.fill && a.fill(C, G), J(C), C.isConnected || t.appendChild(C), l.set(w, C);
    }
    Zt.get(C).y = O, C.style.width = j + "px", C.style.height = ee + "px", C.style.transform = "translate(" + A + "px," + O + "px)";
  }
  function J(w) {
    Zt.get(w).deck?.wash(w.dataset.selected === "on" && t.classList.contains("selecting"));
  }
  function oe(w) {
    return w.tint === void 0 && (w.tint = w.th ? a.average(w.th) : null), w.tint;
  }
  function Ce(w, A) {
    A.th && (A.url === void 0 && (A.url = a.thumbHash(A.th)), A.url && (Zt.get(w).photo.style.backgroundImage = "url(" + A.url + ")"));
  }
  function Oe() {
    I = 0;
    const w = performance.now() + Jm, A = [];
    for (const j of u) {
      const ee = l.get(j);
      ee && !ee.classList.contains("loaded") && A.push(j);
    }
    A.sort((j, ee) => Number(ne.has(ee)) - Number(ne.has(j)));
    let O = 0;
    for (; O < A.length && performance.now() < w; ) {
      const j = A[O++];
      Ce(l.get(j), r[j]);
    }
    u.length = 0;
    for (const j of A.slice(O)) u.push(j);
    u.length && (I = requestAnimationFrame(Oe));
  }
  const at = /* @__PURE__ */ new Map(), it = [];
  let Ie = "";
  function U(w, A) {
    const O = o.length ? yn(o, w - A, w + A * 2) : null, j = O ? O.join() : "";
    if (j !== Ie) {
      Ie = j;
      for (const [ee, b] of at)
        O && ee >= O[0] && ee <= O[1] || (at.delete(ee), b.remove(), it.push(b));
      for (let ee = O?.[0] ?? 0; O && ee <= O[1]; ee++) {
        if (at.has(ee)) continue;
        const b = o[ee], C = it.pop() ?? a.makeHead();
        C.dataset.head = String(ee), be(C, b), t.appendChild(C), at.set(ee, C);
      }
    }
  }
  function be(w, A) {
    w.style.width = A.w + "px", w.style.height = A.height + "px", w.style.transform = "translate(" + A.x + "px," + A.top + "px)", a.fillHead(w, A, re(A.at));
  }
  function Le() {
    for (const w of at.values())
      w.remove(), it.push(w);
    at.clear(), o.length = 0, Ie = "";
  }
  function re(w) {
    const A = ka(r, w, m);
    let O = w + 1;
    for (; O < r.length && ka(r, O, m) === A; ) O++;
    return r.slice(w, O);
  }
  let me = 0;
  const Se = /* @__PURE__ */ new Set(), ne = /* @__PURE__ */ new Set();
  let _e = 0, Ze = 0;
  function tt(w, A, O) {
    cancelAnimationFrame(_e), _e = 0;
    const j = O ? 1 / 0 : performance.now() + Xm, ee = s[w[0]].from, b = s[w[1]].to, C = [];
    for (const _t of l.keys()) (_t < ee || _t >= b) && C.push(_t);
    const G = [];
    for (let _t = w[0]; _t <= w[1]; _t++) G.push(_t);
    const ke = window.innerHeight, Pe = (_t) => _t.top < A + ke && _t.top + _t.height > A, ot = (_t) => Pe(_t) ? 0 : _t.top < A === Q ? 1 : 2;
    G.sort((_t, Ft) => ot(s[_t]) - ot(s[Ft]) || (Q ? Ft - _t : _t - Ft)), ne.clear();
    for (const _t of G) {
      if (!Pe(s[_t])) break;
      for (let Ft = s[_t].from; Ft < s[_t].to; Ft++) ne.add(Ft);
    }
    let vt = !1, xt = 0;
    const ht = !ut(A, ke);
    for (const _t of G) {
      const Ft = s[_t];
      if (!(!Se.size && l.has(Ft.from) && l.has(Ft.to - 1))) {
        if (!(ht && Pe(Ft)) && j < 1 / 0 && (vt = xt++ >= Vm || performance.now() > j))
          break;
        for (let gn = Ft.from; gn < Ft.to && C.length; gn++) {
          const Yt = C.pop();
          ze(Yt, l.get(Yt), !0);
        }
        st(Ft, Pe(Ft));
      }
    }
    for (const _t of c) _t.remove();
    for (i.push(...c.splice(0)); C.length && !(vt ||= performance.now() > j); ) {
      const _t = C.pop();
      ze(_t, l.get(_t));
    }
    vt && (_e = requestAnimationFrame(() => je())), u.length && !I && (I = requestAnimationFrame(Oe));
  }
  function st(w, A) {
    for (const O of Ea(w, r, R, p))
      Tt(O.index, O.x, w.top + O.dy, O.w, w.height - O.dy, A);
  }
  function je(w = !1) {
    if (!H || Ne) return;
    const A = window.innerHeight, O = window.scrollY, j = O - t.offsetTop, ee = performance.now();
    if (lt = { top: j, vh: A }, O !== ue) {
      Q = O > 0 && O < ue;
      const Pe = Math.max(1, ee - Ee);
      Re += (Math.abs(O - ue) / Pe - Re) * (1 - Math.exp(-Pe / $m)), ue = he = O, Ee = ee;
    } else ee - Ee >= Ks && (Re = 0);
    d?.paint({
      rows: s,
      items: r,
      width: R,
      look: p,
      top: j,
      upward: Q,
      vh: A,
      whole: E,
      between: (Pe, ot) => yn(s, Pe, ot)
    }), wt(j, A), U(j, A);
    const b = ut(j, A), C = b ? Zi : Q ? Jo : Ji, G = b ? Zi : Q ? Ji : Jo, ke = yn(s, j - A * C, j + A * (1 + G));
    if (ke) {
      if (O !== me && (me = O, Ht = Q ? Math.max(0, s[ke[0]].from - Gm) : s[ke[0]].from), clearTimeout(Ze), !w && Re >= Ws && b) {
        clearTimeout(Qe), Ze = setTimeout(je, Ks);
        return;
      }
      tt(ke, j, w), Je(ke, A), dt(lt);
    }
  }
  const qe = /* @__PURE__ */ new Map();
  let Ve = -1;
  function Je(w, A) {
    if (d || !a.readAhead || Re < Ws) return;
    const O = Q ? -1 : 1, j = Math.min(Re * r0, A * s0), ee = s[Q ? w[0] : w[1]];
    for (let G = (Q ? w[0] : w[1]) + O; s[G] && !(Math.abs(s[G].top - ee.top) > j); G += O)
      for (let ke = s[G].from; ke < s[G].to; ke++) {
        const { s: Pe } = r[ke];
        if (qe.has(Pe)) continue;
        const ot = new Image();
        ot.fetchPriority = "low", ot.src = Sr(Pe), qe.set(Pe, ot);
      }
    for (const [G, ke] of qe) {
      if (qe.size <= o0) break;
      ke.complete || ke.removeAttribute("src"), qe.delete(G);
    }
    const b = Q ? w[0] : w[1];
    if (p === "plain" || b === Ve) return;
    Ve = b;
    const C = [];
    for (let G = Q ? w[1] : w[0]; s[G] && !((s[G].top - ee.top) * O > j); G += O)
      for (let ke = s[G].from; ke < s[G].to; ke++)
        l.has(ke) || C.push(...hs(p, r[ke]).map(({ s: Pe }) => Pe));
    h.ahead(C);
  }
  function ut(w, A) {
    const O = d && yn(s, w, w + A);
    if (!O) return !1;
    const j = s[O[0]].from, ee = s[O[1]].to;
    let b = 0;
    for (let C = j; C < ee; C++) d.has(r[C].s) || b++;
    return b <= (ee - j) * 0.1;
  }
  function mt(w = se()) {
    return R <= 0 || !H ? !1 : E - (w + window.innerHeight) < Vi;
  }
  function pt() {
    return a.readAhead && H && R > 0 && !q && r.length < Wm;
  }
  function ft() {
    pt() ? St(!0) : d ? d.load() : Dt();
  }
  function Dt() {
    for (let w = 0; w < Xi; w++) _n();
  }
  let jt = Promise.resolve();
  function St(w = !1) {
    return Y || q || ye || (Y = !0, jt = Xt(w)), jt;
  }
  function Kt(w) {
    typeof w.stacks == "number" ? (z = w.stacks, L = typeof w.total == "number" ? w.total : null, B = w.stacked ?? null) : typeof w.total == "number" && (z = w.total);
  }
  function we(w, A) {
    for (const O of w.photos) r.push(O);
    P = w.next, q = P === null, Kt(w), ge(q), d?.spoil(), je(), d?.load(), V({ loading: !A, count: r.length, exhausted: q, total: z, tiles: L, stacked: B });
  }
  async function Ye() {
    const w = N, A = K;
    let O = !1;
    V({ loading: !0, exhausted: !1 });
    try {
      const j = await a.fetchPage(null);
      if (w !== N) return;
      const ee = [];
      to(ee, j.photos, 0, R, j.next === null, p, A.order, A.beside, y);
      const b = ee.findIndex((G) => G.top > window.innerHeight - t.offsetTop), C = j.photos.slice(0, ee[b < 0 ? ee.length - 1 : b]?.to ?? 0);
      if (await $e(C, A.pictures), w !== N) return;
      yt(A.order, A.beside), we(j, !1);
    } catch (j) {
      if (O = !0, w !== N) return;
      yt(A.order, A.beside), V({ error: String(j) });
    } finally {
      w === N && (Y = !1, V({ loading: !1, count: r.length, exhausted: q, total: z, tiles: L, stacked: B }), !O && !q && mt() ? St() : O || ft());
    }
  }
  function $e(w, A) {
    const O = w.filter(({ s: j }) => !d?.has(j)).map(({ s: j }) => {
      const ee = new Image();
      return A.push(ee), ee.fetchPriority = "high", ee.src = Sr(j), ee.decode().catch(() => {
      });
    });
    return d || O.push(h.ready(w.flatMap((j) => hs(p, j).map(({ s: ee }) => ee)))), Promise.race([Promise.all(O), new Promise((j) => setTimeout(j, Km))]);
  }
  function yt(w, A) {
    K = null, Ca(), m = w, _ = A;
    for (const [O, j] of Array.from(l)) ze(O, j);
    h.ahead([]), Ve = -1, r.length = 0, s.length = 0, Le(), u.length = 0, v = 0, E = 0, wn = xn = null, P = null, z = null, L = null, B = null, q = !1, t.style.height = "0px", d?.spoil(), he = 0, H && window.scrollTo(0, 0);
  }
  async function Xt(w) {
    const A = N;
    let O = !1;
    V({ loading: !w, count: r.length, exhausted: q, total: z, tiles: L, stacked: B });
    try {
      do {
        const j = await a.fetchPage(P);
        if (A !== N) return;
        we(j, w);
      } while (!q && mt());
    } catch (j) {
      O = !0, A === N && V({ error: String(j) });
    } finally {
      A === N && (Y = !1, V({ loading: !1, count: r.length, exhausted: q, total: z, tiles: L, stacked: B }), O || ft());
    }
  }
  const Gt = /* @__PURE__ */ new Set();
  let Bt = 0, Ht = 0;
  function bn(w) {
    for (let A = 0; A < r.length; A++) {
      Ht >= r.length && (Ht = 0);
      const O = w(r[Ht]);
      if (O) return O;
      Ht++;
    }
    return null;
  }
  const fa = () => bn(({ s: w }) => Gt.has(w) || d?.has(w) ? null : w);
  function na(w) {
    const A = /* @__PURE__ */ new Set(), O = ({ s: b }) => !A.has(b) && !d.asked(b), j = (b) => O(b) ? b.s : null, ee = (b) => hs(p, b).find(O)?.s;
    for (const b of [j, ee])
      for (let C; A.size < w && (C = bn(b)); ) A.add(C);
    return [...A];
  }
  async function _n() {
    if (!a.readAhead || a.sparing || Bt >= Xi) return;
    Bt++;
    let w = 0;
    for (let A; H && !Y && w < 3 && (A = fa()) !== null; ) {
      Gt.add(A);
      try {
        await (await fetch(Sr(A), { priority: "low" })).arrayBuffer(), w = 0;
      } catch {
        w++, Gt.delete(A), await new Promise((O) => setTimeout(O, 1e3));
      }
    }
    Bt--;
  }
  let rn = 0;
  function Kn() {
    H && (he = window.scrollY, !rn && (rn = requestAnimationFrame(() => {
      rn = 0;
      const w = se();
      je(), qt && pr(), mt(w) && St();
    })));
  }
  let wn = null;
  function va() {
    const w = yn(s, se(), se() + window.innerHeight), A = [];
    if (w)
      for (const O of s.slice(w[0], w[1] + 1))
        for (let j = O.from; j < O.to; j++)
          A.push({ id: r[j].id, at: j, offset: O.top - se() });
    return A;
  }
  function Ua() {
    if (wn?.y === window.scrollY) return [wn.anchor];
    const w = va(), A = w.filter((O) => O.offset >= t.offsetTop);
    return A.length ? A : w;
  }
  function za(w, A = null) {
    Ca(), xn = nt = null;
    const O = A ?? va(), j = !d && !w && p === S;
    S = p;
    for (const [G, ke] of Array.from(l))
      j && !ke.classList.contains("backed") ? Se.add(G) : ze(G, ke);
    s.length = 0, Le(), u.length = 0, v = 0, E = 0, d?.spoil();
    const ee = O.find((G) => G.offset >= t.offsetTop) ?? O[0];
    let b = wn && wn.y === window.scrollY ? wn.anchor : ee;
    if (w) {
      w();
      const G = new Map(r.flatMap((Pe, ot) => (Pe.m ?? [Pe]).map((vt) => [vt.id, ot]))), ke = O.filter((Pe) => G.has(Pe.id)).map((Pe) => ({ ...Pe, at: G.get(Pe.id), by: Math.abs(G.get(Pe.id) - Pe.at) }));
      b = ke.reduce((Pe, ot) => ot.by < Pe.by ? ot : Pe, ke[0]);
    }
    ge(q);
    const C = b && s.find((G) => G.to > b.at);
    C && window.scrollY > 0 ? (window.scrollTo(0, C.top + t.offsetTop - b.offset), wn = { anchor: b, y: window.scrollY }) : wn = null, je(!0);
    for (const G of Se) ze(G, l.get(G));
    a.laid?.(), mt() && St();
  }
  let Ne = null, xn = null;
  const Gn = () => H && d !== null && ut(se(), window.innerHeight);
  function qr(w, A) {
    const O = w.rows.find((j) => j.to > A.at) ?? w.rows[w.rows.length - 1];
    return w.middle = A.at < 0 ? 0 : O.top + O.height / 2, w;
  }
  function Yr(w) {
    const A = -dr(w), O = yn(w.rows, A, A + window.innerHeight) ?? [0, 0], { from: j } = w.rows[O[0]], { to: ee } = w.rows[O[1]];
    return (b) => qm(Wa(b).rows, j, ee);
  }
  function Wa(w) {
    let A = Ne.views.get(w);
    if (A) return A;
    A = w === Ne.began ? { rows: s, packed: v } : { rows: [] }, A.packed ??= to(A.rows, r, 0, R, q, p, m, _, w);
    const O = A.rows[A.rows.length - 1];
    return Object.assign(A, { size: w, items: r, width: R, look: p, whole: O.top + O.height + tn }), Ne.views.set(w, qr(A, Ne.anchor)), A;
  }
  function Ps() {
    const w = window.scrollY;
    if (!Ne && xn?.y === w) return xn.anchor;
    if (w <= 0) return { at: -1, y: t.offsetTop };
    const A = (t.offsetTop + window.innerHeight) / 2, [O] = yn(s, se() + A, se() + A), j = (b) => Math.abs(b.x + b.w / 2 - R / 2), { index: ee } = Ea(s[O], r, R, p).reduce((b, C) => j(C) < j(b) ? C : b);
    return { at: ee, y: s[O].top + s[O].height / 2 - se() };
  }
  function zs(w) {
    const A = performance.now();
    if (!Ne) {
      const O = Ps(), j = t.offsetTop;
      Ne = {
        began: y,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: O,
        size: y,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: A,
        head: j,
        foot: document.documentElement.scrollHeight - j - t.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(Cs)
      }, Ne.a = Wa(y), clearTimeout(Ze), clearTimeout(Qe), cancelAnimationFrame(_e);
    }
    Ne.dragged = A - Ne.since < $i, Ne.since = A, M = w, y = Rr(w);
  }
  const dr = (w) => Bm({
    middle: w.middle,
    y: Ne.anchor.y,
    whole: w.whole,
    head: Ne.head,
    foot: q ? Ne.foot : 1 / 0,
    vh: window.innerHeight
  });
  function Po(w) {
    const A = Ne.dragged && w - Ne.since < $i;
    let O = A ? M : y;
    if (Ne.b && !A) {
      const { a: { size: j }, b: { size: ee } } = Ne;
      if (O > Math.min(j, ee) && O < Math.max(j, ee)) {
        const b = Yr(Ne.a);
        O = Ki(b(y), b(j), b(ee)) < 0.5 ? j : ee;
      }
    }
    for (Object.assign(Ne, Fm(Ne, O, Math.min(40, w - Ne.then), A), { then: w }); ; ) {
      if (!Ne.b) {
        const { size: ee, a: b } = Ne;
        if (ee === b.size) return 0;
        const C = ee > b.size ? Math.max(ee, O) : Math.min(ee, O), G = Wi(b.size, C, A ? Yr(b) : null);
        if (G === null) return 0;
        Ne.b = Wa(G);
      }
      const j = Ki(Ne.size, Ne.a.size, Ne.b.size);
      if (j > 0 && j < 1) return j;
      j >= 1 && (Ne.a = Ne.b), Ne.b = null;
    }
  }
  function Cs() {
    const w = performance.now(), A = window.innerHeight, O = window.scrollY;
    if (Math.abs(O - Ne.y) > A) {
      Ne.anchor = Ps();
      for (const ot of Ne.views.values()) qr(ot, Ne.anchor);
      Ne.near = Ne.ahead = null;
    } else O !== Ne.y && (Ne.anchor = { ...Ne.anchor, y: Ne.anchor.y - (O - Ne.y) });
    Ne.y = O;
    const j = Po(w), { a: ee } = Ne, b = Ne.b ?? ee, C = [ee, b].map(dr), G = (ot) => ot?.a === ee && ot.b === b && ot.spans.every(([vt, xt], ht) => -C[ht] >= vt && A - C[ht] <= xt);
    G(Ne.near) ? Ne.b && vr(A) : (Ne.near = G(Ne.ahead) ? Ne.ahead : fr(ee, b, A), Ne.ahead = null, Ur(Ne.near, A), hr());
    const { near: ke } = Ne, Pe = O - Ne.head;
    t.classList.add("zooming"), d.glide(ke, C.map((ot, vt) => ot + ke.down[vt]), j, { width: R, top: Pe, vh: A }), Kr(C, j, Pe), !Ne.b && Ne.size === y && w - Ne.since > t0 ? gr() : Ne.frame = requestAnimationFrame(Cs);
  }
  function fr(w, A, O) {
    const j = O * 0.4, ee = [w, A].map(dr).map((G) => [-G - j, O - G + j]), b = Hm(w, A, ee[0], ee[1]), C = Wr(A, 1, b);
    return w !== A && C.push(...Wr(w, 0, b)), { a: w, b: A, near: b, items: r, look: p, down: ee.map(([G]) => G), spans: ee, signs: C };
  }
  function Ur(w, A) {
    const [{ down: O }, j] = [w, A / 2 + A * 0.4], ee = [];
    for (const { index: b, a: C, b: G } of w.near)
      wl(Math.max(C.w, C.h, G.w, G.h) * devicePixelRatio) && ee.push({ s: r[b].s, away: Math.abs(G.y + G.h / 2 - O[1] - j) });
    nt = null, d.want(ee.sort((b, C) => b.away - C.away).map(({ s: b }) => b));
  }
  function vr(w) {
    if (Ne.ahead) return;
    const { a: A, b: O } = Ne, j = O.size > A.size ? 1 / 0 : 0;
    let ee = !1;
    const b = Yr(O), C = Wi(O.size, j, (G) => Ne.views.has(G) ? b(G) : ee ? j : (ee = !0, b(G)));
    C !== null && !ee && (Ne.ahead = fr(O, Wa(C), w));
  }
  function hr() {
    for (const { el: w } of Ne.signs) w.remove();
    Ne.signs = Ne.near.signs, t.append(...Ne.signs.map(({ el: w }) => w));
  }
  function Wr(w, A, O) {
    const j = /* @__PURE__ */ new Map();
    for (const ke of O)
      (A ? ke.only >= 0 : ke.only < 0) && j.set(ke.index, ke);
    const ee = [];
    if (!j.size) return ee;
    const b = Math.max(...j.keys()), C = Math.min(...j.keys()), G = w.rows.filter((ke) => ke.to > C && ke.from <= b);
    for (const ke of G.flatMap((Pe) => Uo(Pe, r, R, p))) {
      const Pe = j.get(ke.at);
      if (!Pe) continue;
      const ot = a.makeHead();
      ot.classList.add("adrift"), be(ot, ke);
      const vt = A ? Pe.b : Pe.a;
      ee.push({ el: ot, box: Pe, right: ke.x - vt.x, down: ke.top - vt.top });
    }
    return ee;
  }
  function Kr(w, A, O) {
    for (const { el: j, box: ee, right: b, down: C } of Ne.signs) {
      const G = ee.a.top + w[0], ke = ee.a.x + (ee.b.x - ee.a.x) * A + b, Pe = G + (ee.b.top + w[1] - G) * A + C + O;
      j.style.transform = "translate(" + ke.toFixed(2) + "px," + Pe.toFixed(2) + "px)", ee.only && (j.style.opacity = jm(ee.only, A).toFixed(3));
    }
  }
  function Ca() {
    if (Ne) {
      cancelAnimationFrame(Ne.frame);
      for (const { el: w } of Ne.signs) w.remove();
      Ne = null, t.classList.remove("zooming"), d?.rest();
    }
  }
  function gr() {
    const { a: w, anchor: A } = Ne, O = Math.round(Ne.head - dr(w));
    if (Ca(), w.rows !== s) {
      for (const [j, ee] of Array.from(l)) ze(j, ee);
      Le(), u.length = 0, s.length = 0;
      for (const j of w.rows) {
        s.push(j);
        for (const ee of Uo(j, r, R, p)) o.push(ee);
      }
      v = w.packed, E = w.whole, ge(q);
    }
    if (wn = null, !H) {
      he = O;
      return;
    }
    window.scrollY !== O && window.scrollTo(0, O), ue = he = window.scrollY, Ee = performance.now(), Re = 0, xn = { anchor: A, y: window.scrollY }, je(), a.laid?.(), mt() && St();
  }
  function Ka() {
    Ne && (Ne.a = Wa(y), gr());
  }
  async function zo() {
    const w = ++N;
    Y = !0, V({ loading: !0 });
    const A = () => {
      if (!a.readAhead) return r.length;
      const G = yn(s, se(), se() + window.innerHeight * (1 + Jo));
      return G ? s[G[1]].to : 0;
    }, O = [], j = /* @__PURE__ */ new Map(), ee = () => {
      if (!ye || window.scrollY <= 0) return O.length >= A();
      const G = Ua(), ke = G.filter((Pe) => j.has(Pe.id)).map((Pe) => j.get(Pe.id));
      return ke.length * 2 > G.length && O.length >= Math.max(...ke) + 2 * va().length;
    };
    let b = null, C = !1;
    try {
      do {
        const ke = await a.fetchPage(b);
        if (w !== N) return;
        for (const Pe of ke.photos) {
          if (ye) for (const ot of Pe.m ?? [Pe]) j.set(ot.id, O.length);
          O.push(Pe);
        }
        b = ke.next, Kt(ke);
      } while (b !== null && !ee());
      const G = ye ? Ua() : null;
      ye = !1, Y = !1, P = b, q = b === null, za(() => {
        r.length = 0;
        for (const ke of O) r.push(ke);
      }, G);
    } catch (G) {
      C = !0, w === N && V({ error: String(G) });
    } finally {
      w === N && (C && (Y = !1), V({ loading: !1, count: r.length, exhausted: q, total: z, tiles: L, stacked: B }), C || ft());
    }
  }
  function Os() {
    if (!H) return;
    const w = t.clientWidth;
    w === R || w <= 0 || (R = w, za());
  }
  let Gr = !1, qt = null, Oa = 0, Cn = null, Ga = !1;
  function Vr(w, A) {
    const O = t.getBoundingClientRect();
    return { x: w - O.left, y: A - O.top };
  }
  function Xr(w) {
    Cn || (Cn = document.createElement("div"), Cn.className = "marquee", t.appendChild(Cn)), Cn.hidden = !1, Cn.style.width = w.right - w.left + "px", Cn.style.height = w.bottom - w.top + "px", Cn.style.transform = "translate(" + w.left + "px," + w.top + "px)";
  }
  function pr() {
    if (!qt) return;
    const { x: w, y: A } = Vr(qt.cx, qt.cy);
    if (!qt.live) {
      if (Math.abs(w - qt.ax) < Qi && Math.abs(A - qt.ay) < Qi) return;
      qt.live = !0, a.sweepStart(qt.index === null ? null : r[qt.index], qt.index);
    }
    const O = {
      left: Math.min(qt.ax, w),
      right: Math.max(qt.ax, w),
      top: Math.min(qt.ay, A),
      bottom: Math.max(qt.ay, A)
    };
    Xr(O), a.sweepMove(Wo(s, r, R, O, p).map((j) => r[j]));
  }
  function Zr(w) {
    if (Ka(), Ga = !1, !Gr || w.button !== 0 || w.shiftKey) return;
    const { x: A, y: O } = Vr(w.clientX, w.clientY), ee = Wo(s, r, R, { left: A, top: O, right: A, bottom: O }, p);
    qt = {
      ax: A,
      ay: O,
      cx: w.clientX,
      cy: w.clientY,
      index: ee.length ? ee[0] : null,
      live: !1
    }, window.addEventListener("pointermove", Jr), window.addEventListener("pointerup", La), window.addEventListener("pointercancel", La);
  }
  function Jr(w) {
    qt && (qt.cx = w.clientX, qt.cy = w.clientY, !Oa && (Oa = requestAnimationFrame(() => {
      Oa = 0, pr();
    })));
  }
  function La(w) {
    if (!qt) return;
    window.removeEventListener("pointermove", Jr), window.removeEventListener("pointerup", La), window.removeEventListener("pointercancel", La), cancelAnimationFrame(Oa), Oa = 0, qt.cx = w.clientX, qt.cy = w.clientY, pr();
    const A = qt.live;
    qt = null, Cn && (Cn.hidden = !0), A && (Ga = !0, a.sweepEnd());
  }
  t.addEventListener("pointerdown", Zr);
  function Qr(w) {
    const A = w.target.closest(".tile");
    if (A || !d) return A;
    const { x: O, y: j } = Vr(w.clientX, w.clientY), [ee] = Wo(s, r, R, { left: O, top: j, right: O, bottom: j }, p);
    return ee === void 0 ? null : (je(!0), l.get(ee) ?? null);
  }
  function Ls(w) {
    if (Ga) {
      Ga = !1;
      return;
    }
    const A = w.target.closest(".day");
    if (A) {
      a.head(o[Number(A.dataset.head)], w);
      return;
    }
    const O = Qr(w);
    if (!O || !t.contains(O)) return;
    const j = Number(O.dataset.index), ee = r[j];
    ee && a.activate && a.activate(ee, w, O, j);
  }
  t.addEventListener("click", Ls);
  let mr = null;
  const Co = matchMedia("(prefers-reduced-motion: reduce)");
  function Va(w) {
    const A = Zt.get(w.target.closest(".tile"));
    for (const j of A?.cards ?? []) j.classList.remove("prompt");
    const O = w.type === "pointerover" && w.pointerType === "mouse" && !Co.matches ? A?.deck : null;
    O !== mr && (mr?.open(!1), O?.open(!0), mr = O);
  }
  t.addEventListener("pointerover", Va), t.addEventListener("pointerleave", Va);
  const Ns = new MutationObserver(h.redraw);
  Ns.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  function Is(w) {
    const A = a.menu && Qr(w);
    if (!A) return;
    const O = Number(A.dataset.index);
    r[O] && a.menu(r[O], w, A, O);
  }
  t.addEventListener("contextmenu", Is), window.addEventListener("scroll", Kn, { passive: !0 });
  let $r = 0;
  const es = new ResizeObserver(() => {
    clearTimeout($r), $r = setTimeout(Os, 100);
  });
  es.observe(t);
  const Ds = new IntersectionObserver(
    (w) => {
      H && w.some((A) => A.isIntersecting) && St();
    },
    { rootMargin: "0px 0px " + Vi + "px 0px" }
  );
  Ds.observe(n);
  let Fs = 3, js = 0;
  function ts() {
    !a.readAhead || a.sparing || Fs-- <= 0 || (nt = null, d = Em(t, {
      next: (w) => H ? na(w) : [],
      colour: oe,
      arrived: () => {
        d.freshen() && je();
      },
      idle: Dt,
      lost: () => {
        d = null, Ca(), za(), ft(), js = setTimeout(() => {
          ts(), ft();
        }, Zm);
      }
    }));
  }
  return R = t.clientWidth, St(), ts(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(w = null, A = !1) {
      N++, ye = !1;
      for (const O of K?.pictures ?? []) O.complete || O.removeAttribute("src");
      if (a.readAhead && r.length) {
        K = { order: w, beside: A, pictures: [] }, Y = !0, jt = Ye();
        return;
      }
      Y = !1, yt(w, A), je(), St();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(w) {
      const A = typeof w == "number" ? w : null;
      A !== z && (z = A, ce(), V({ total: z }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [w, A] of at) a.fillHead(A, o[w], re(o[w].at));
      if (a.fill)
        for (const [w, A] of l)
          a.fill(A, r[w]), J(A);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(w, A = M, O = m, j = _) {
      K && (Object.assign(K, { order: O, beside: j }), [O, j] = [m, _]);
      const ee = w === p && O === m && j === _;
      if (!(ee && A === M)) {
        if (ee && (Ne || Gn())) {
          zs(A);
          return;
        }
        p = w, M = A, y = Rr(A), m = O, _ = j, R = t.clientWidth, za(), ft();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(w) {
      w !== H && (H = w, Ka(), clearTimeout(Qe), w && (window.scrollTo(0, he), Os(), je(!0), X ? this.refresh() : mt() ? St() : ft()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return X = !H, X ? Promise.resolve() : (K ? this.reset(K.order, K.beside) : jt = zo(), jt);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return ye = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(w) {
      return { item: r[w], tile: l.get(w) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(w) {
      const A = (j) => j.id === w || j.m?.some((ee) => ee.id === w);
      let O = 0;
      for (; ; ) {
        for (; O < r.length; O++) if (A(r[O])) return O;
        if (q) return -1;
        const j = r.length;
        if (await St(), r.length === j) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(w) {
      Ne && (Ka(), je(!0));
      const A = l.get(w);
      A && (A.classList.add("found"), setTimeout(() => A.classList.remove("found"), e0));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(w) {
      for (Ka(); w >= v && !q; ) {
        const ee = v;
        if (await St(), v === ee) break;
      }
      const A = s.find((ee) => ee.to > w);
      if (!A) return null;
      const O = Math.max(0, (window.innerHeight - A.height) / 2);
      window.scrollTo(0, Math.max(0, t.offsetTop + A.top - O)), je(!0);
      const j = l.get(w);
      return j ? { item: r[w], tile: j } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: Ka,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(w) {
      l.get(w)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(w) {
      Gr = w;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(w) {
      const A = N, O = ka(r, w, m);
      let j = w;
      for (; j > 0 && ka(r, j - 1, m) === O; ) j--;
      for (; ; ) {
        const ee = re(j), b = r.length;
        if (q || j + ee.length < b - Wl) return { from: j, day: O, items: ee };
        if (await St(), A !== N || r.length === b) return { from: w, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(w, A) {
      return r.slice(Math.min(w, A), Math.max(w, A) + 1);
    },
    destroy() {
      N++, H = !1, t.removeEventListener("click", Ls), t.removeEventListener("pointerover", Va), t.removeEventListener("pointerleave", Va), Ns.disconnect(), h.destroy(), t.removeEventListener("contextmenu", Is), clearTimeout(Qe), t.removeEventListener("pointerdown", Zr), window.removeEventListener("pointermove", Jr), window.removeEventListener("pointerup", La), window.removeEventListener("pointercancel", La), window.removeEventListener("scroll", Kn), es.disconnect(), Ds.disconnect(), clearTimeout($r), clearTimeout(Ze), clearTimeout(js), cancelAnimationFrame(_e), cancelAnimationFrame(I), Ca(), d?.destroy(), cancelAnimationFrame(Oa), Cn?.remove();
    }
  };
}
var d0 = /* @__PURE__ */ T('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function ac(t, n) {
  Mt(n, !0);
  let a = le(n, "key", 3, ""), r = le(n, "grouped", 3, ""), s = le(n, "total", 3, null), o = le(n, "triage", 3, !1), l = le(n, "look", 3, "plain"), i = le(n, "tall", 3, Hr), c = le(n, "active", 3, !0), u = le(n, "dated", 3, null), d = le(n, "dates", 3, "above"), h = le(n, "excludedDirs", 19, () => []), v = le(n, "selecting", 3, !1), p = le(n, "selectedKeys", 19, () => []), S = le(n, "onActivate", 3, () => {
  }), m = le(n, "onMenu", 3, null), _ = le(n, "onDay", 3, () => {
  }), M = le(n, "onOverride", 3, async () => null), y = le(n, "onExcludeFolder", 3, () => {
  }), E = le(n, "onState", 3, () => {
  }), P = le(n, "onSweepStart", 3, () => {
  }), z = le(n, "onSweepMove", 3, () => {
  }), L = le(n, "onSweepEnd", 3, () => {
  }), B = /* @__PURE__ */ ae(null), q = /* @__PURE__ */ ae(null), Y = /* @__PURE__ */ ae(null), R = null, N = "", I = "";
  const V = /* @__PURE__ */ W(() => new Set(p())), H = { null: "exclude", exclude: "include", include: "clear" };
  function he(U) {
    const be = U.toLowerCase().startsWith(Ir.toLowerCase()) ? U.slice(Ir.length + 1) : U;
    return be.length > 64 ? "…" + be.slice(-64) : be;
  }
  function Q(U) {
    const be = document.createElement("div");
    be.className = "tile-path", U.appendChild(be);
    const Le = document.createElement("button");
    Le.className = "chip", Le.type = "button", U.appendChild(Le);
    const re = document.createElement("button");
    re.className = "dirchip", re.type = "button", re.textContent = "Exclude folder", U.appendChild(re);
  }
  function X(U, be) {
    const Le = U.querySelector(".tile-path");
    Le && (Le.textContent = be.p ? he(be.p) : "");
    const re = U.querySelector(".dirchip");
    if (re) {
      const Se = pu(be.p ?? ""), ne = Se !== "" && Yl(h(), Se);
      re.hidden = Se === "", re.disabled = ne, re.dataset.state = ne ? "exclude" : "none", re.title = ne ? `Already excluded: ${Se}` : `Exclude everything in ${Se}, subfolders too`;
    }
    const me = U.querySelector(".chip");
    me && (me.dataset.state = be.o || "none", me.textContent = be.o === "exclude" ? "Excluded" : be.o === "include" ? "Kept" : "Exclude this file", me.title = be.o === "exclude" ? "You excluded this file. Click to keep it" : be.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const K = /* @__PURE__ */ W(() => d() === "off" ? null : u()), ye = /* @__PURE__ */ W(() => d() === "beside"), ge = Q1();
  let ve = !0, ce = !1;
  function se() {
    if (ve && e(B).clientWidth > 0) {
      const U = Rr(i());
      ge.update(R.itemsBetween(0, 1 / 0), e(B).clientWidth, l(), ce, e(K), e(ye), U), ve = !1;
    }
    return ge;
  }
  const xe = (U) => c() ? se().dayAt(U) : void 0;
  let ze = /* @__PURE__ */ ae(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function Me() {
    ve = !0, e(K) && requestIdleCallback(() => {
      e(B) && e(K) && x(ze, se() && ce ? ge.months() : []);
    });
  }
  let Ae = null;
  function De(U) {
    const be = U.target.closest(".tile");
    if (!be || U.ctrlKey || U.altKey || U.metaKey) return;
    const Le = Number(be.dataset.index);
    if (U.key === "Tab" && U.shiftKey) {
      e(Y).tabIndex = -1, setTimeout(() => e(Y).tabIndex = 0);
      return;
    }
    if (U.key === "Enter" || U.key === " " && v()) {
      U.preventDefault(), U.repeat || S()(R.at(Le).item, be, Le, U.shiftKey);
      return;
    }
    const re = se().step(Le, U.key, window.innerHeight - e(B).offsetTop, Ae);
    re && (U.preventDefault(), Ae = re.goal, re.at !== Le && We(re.at));
  }
  async function We(U) {
    pe(U), R.at(U).tile || await R.walkTo(U), R.focus(U);
  }
  function pe(U) {
    const { top: be, height: Le, lead: re } = ge.rowOf(U), me = be - re, Se = Le + re, ne = v() ? 78 : 14, _e = me + Se + e(B).offsetTop + ne - window.innerHeight;
    window.scrollY > me ? window.scrollTo(0, me) : window.scrollY < _e && window.scrollTo(0, _e);
  }
  function Te() {
    R.finishZoom();
    const U = se().firstBelow(window.scrollY);
    U >= 0 && We(U);
  }
  function Z(U) {
    const be = U.target.closest(".tile"), Le = be && R.at(Number(be.dataset.index)).item;
    if (!Le) return;
    const re = Le.d ? Ma(Le.d) : "No date";
    be.setAttribute("role", "button"), be.setAttribute("aria-label", Le.n > 1 ? `${re}, stack of ${Le.n}` : re);
  }
  function ie() {
    e(Y).tabIndex = 0, e(Y).addEventListener("focus", Te), e(B).addEventListener("keydown", De), e(B).addEventListener("pointerdown", () => Ae = null), e(B).addEventListener("focusin", Z);
  }
  function Fe(U) {
    const be = document.createElement("span");
    be.className = "tick", U.appendChild(be);
  }
  function Ge(U, be) {
    U.dataset.selected = e(V).has(mo(be)) ? "on" : "off";
  }
  function Xe() {
    const U = document.createElement("div");
    U.className = "day", U.setAttribute("role", "heading"), U.setAttribute("aria-level", "2");
    const be = document.createElement("button");
    be.type = "button", be.className = "day-name", be.tabIndex = -1;
    const Le = document.createElement("button");
    return Le.type = "button", Le.className = "day-all", Le.tabIndex = -1, U.append(be, Le), U;
  }
  function Be(U, be, Le, re) {
    const me = qf(be, Le);
    U.replaceChildren(...["date", "weekday", "month", "year"].map((Se) => {
      const ne = document.createElement("span");
      return ne.className = Se, ne.textContent = me[Se], ne;
    })), U.classList.toggle("first", Le), U.classList.toggle("leads", re);
  }
  function et(U, { day: be, month: Le, w: re, beside: me, leads: Se }, ne) {
    U.classList.toggle("beside", me === !0);
    const [_e, Ze] = U.children;
    me ? Be(_e, be, Le, Se) : _e.replaceChildren(...Yf(be, Le, re).flatMap(([qe, Ve], Je) => {
      const ut = document.createElement("strong");
      return ut.textContent = qe, [Je ? " · " : "", ut, Ve && " " + Ve];
    }));
    const tt = be ? Ma(be) : "No date";
    _e.title = v() || !be ? "" : `See only ${tt}`;
    const st = v() ? ne.filter((qe) => e(V).has(mo(qe))).length : 0, je = st ? st === ne.length ? "all" : "some" : "none";
    Ze.dataset.state = je, Ze.title = je === "all" ? "Deselect the whole day" : "Select the whole day", Ze.setAttribute("aria-label", `Select the whole day, ${tt}`), Ze.setAttribute("aria-pressed", je === "some" ? "mixed" : String(je === "all"));
  }
  cn(() => (R = u0(e(B), e(q), {
    fetchPage: (U) => n.fetchPage(U),
    thumbHash: Bl,
    average: Ov,
    readAhead: !o(),
    sparing: fn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? Q : Fe,
    fill: o() ? X : Ge,
    look: en(() => l()),
    tall: en(() => i()),
    order: en(() => e(K)),
    beside: en(() => e(ye)),
    makeHead: Xe,
    fillHead: et,
    head: ({ day: U, at: be }, Le) => {
      Le.target.closest(".day-all, .day-name") && _()(U, be);
    },
    laid: Me,
    menu: m() ? (U, be, Le, re) => {
      be.preventDefault(), m()(U, Le, re, be.clientX, be.clientY);
    } : null,
    onState: (U) => {
      ce = U.exhausted ?? ce, Me(), E()(U);
    },
    sweepStart: (U, be) => P()(U, be),
    sweepMove: (U) => z()(U),
    sweepEnd: () => L()(),
    activate: async (U, be, Le, re) => {
      if (be.target.closest(".dirchip")) {
        y()(U);
        return;
      }
      if (!be.target.closest(".chip")) {
        S()(U, Le, re, be.shiftKey);
        return;
      }
      const me = H[U.o ?? "null"];
      U.o = await M()(U, me), X(Le, U);
    }
  }), N = a(), I = r(), R.setSweeping(v()), R.setActive(c()), o() || ie(), () => R?.destroy())), zt(() => {
    R?.setSweeping(v());
  }), zt(() => {
    const U = a(), be = r(), Le = s(), re = c(), me = l(), Se = i(), ne = e(K), _e = e(ye);
    R && (R.setActive(re), re && (ve = !0, U !== N ? (N = U, x(ze, []), R.setLook(me, Se), R.reset(ne, _e)) : (R.setLook(me, Se, ne, _e), be !== I && R.regroup()), I = be, Le !== null && R.setTotal(Le)));
  });
  function rt() {
    R?.finishZoom();
  }
  function nt(U) {
    return R?.walkTo(U);
  }
  function ct() {
    return R?.refresh();
  }
  function wt(U) {
    return R?.at(U);
  }
  function He(U) {
    R?.focus(U);
  }
  async function Qe(U) {
    return await R?.indexOf(U) ?? -1;
  }
  function de(U) {
    R?.flash(U);
  }
  function ue(U, be) {
    return R?.itemsBetween(U, be) ?? [];
  }
  async function Ee(U) {
    return await R?.dayAround(U) ?? { from: U, day: null, items: [] };
  }
  let Re = "";
  zt(() => {
    const U = h().join(`
`);
    !R || U === Re || (Re = U, R.refill());
  });
  let lt = null, dt = !1;
  zt(() => {
    const U = p(), be = v();
    !R || U === lt && be === dt || (lt = U, dt = be, R.refill());
  });
  var Tt = {
    finishZoom: rt,
    walkTo: nt,
    refresh: ct,
    tileAt: wt,
    focusTile: He,
    indexOf: Qe,
    flash: de,
    itemsBetween: ue,
    dayAround: Ee
  }, J = d0();
  kt("resize", Vt, () => ve = !0);
  var oe = Ke(J);
  {
    var Ce = (U) => {
      {
        let be = /* @__PURE__ */ W(() => !c());
        rm(U, {
          dayAt: xe,
          get months() {
            return e(ze);
          },
          get hidden() {
            return e(be);
          }
        });
      }
    };
    $(oe, (U) => {
      e(K) && U(Ce);
    });
  }
  var Oe = g(oe, 2);
  mn(Oe, (U) => x(Y, U), () => e(Y));
  var at = g(Oe, 2);
  let it;
  var Ie = f(at);
  return mn(Ie, (U) => x(q, U), () => e(q)), mn(at, (U) => x(B, U), () => e(B)), D(() => {
    fe(Oe, "hidden", !c()), it = Ue(at, 1, "canvas", null, it, { selecting: v() }), fe(at, "hidden", !c());
  }), k(t, J), Et(Tt);
}
const Lu = "photos.stack", rc = { on: !0, level: null };
function f0(t) {
  let n = null;
  try {
    n = JSON.parse(t ?? "");
  } catch {
    return { ...rc };
  }
  return n === null || typeof n != "object" ? { ...rc } : {
    on: n.on !== !1,
    level: typeof n.level == "string" && n.level ? n.level : null
  };
}
function v0() {
  return f0(localStorage.getItem(Lu));
}
function sc({ on: t, level: n }) {
  const a = { on: t, level: n };
  return localStorage.setItem(Lu, JSON.stringify(a)), a;
}
function h0(t, n) {
  return t.level === null || n.some((a) => a.value === t.level) ? t : { ...t, level: null };
}
function oc(t) {
  return t.on ? { stack: "on", ...t.level === null ? {} : { level: t.level } } : {};
}
var g0 = /* @__PURE__ */ T('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), p0 = /* @__PURE__ */ T('<th class="num svelte-1v3p82v"> </th>'), m0 = /* @__PURE__ */ zn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), b0 = /* @__PURE__ */ T('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), _0 = /* @__PURE__ */ zn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), w0 = /* @__PURE__ */ T('<button type="button" class="pick svelte-1v3p82v"> </button>'), y0 = /* @__PURE__ */ T('<td class="num svelte-1v3p82v"> </td>'), x0 = /* @__PURE__ */ T('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), k0 = /* @__PURE__ */ T('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function S0(t, n) {
  Mt(n, !0);
  let a = le(n, "rows", 19, () => []), r = le(n, "rules", 19, () => []), s = le(n, "root", 3, null), o = le(n, "picked", 3, null), l = le(n, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ W(() => n.screen.rule !== !1);
  function c(S) {
    const m = n.screen.id === 0 && r().find((_) => _.predicate === S.key)?.term;
    return m ? ho(m) : n.screen.label ? n.screen.label(S) : S.key;
  }
  const u = /* @__PURE__ */ W(() => new Map(a().map((S) => [
    S.key,
    n.screen.rule === !1 ? null : mu(r(), n.screen.toRule(S, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var h = Rn(), v = Ke(h);
  {
    var p = (S) => {
      var m = k0(), _ = f(m), M = f(_), y = f(M);
      {
        var E = (Y) => {
          var R = g0();
          k(Y, R);
        };
        $(y, (Y) => {
          e(i) && Y(E);
        });
      }
      var P = g(y), z = f(P), L = g(P, 3);
      {
        var B = (Y) => {
          var R = p0(), N = f(R);
          D(() => F(N, n.screen.heading[1])), k(Y, R);
        };
        $(L, (Y) => {
          n.screen.heading[1] && Y(B);
        });
      }
      var q = g(_);
      bt(q, 21, a, Zn, (Y, R, N) => {
        const I = /* @__PURE__ */ W(() => e(u).get(e(R).key));
        var V = x0();
        let H;
        var he = f(V);
        {
          var Q = (pe) => {
            const Te = /* @__PURE__ */ W(() => l().has(e(R).key));
            var Z = b0(), ie = f(Z);
            let Fe;
            var Ge = f(ie);
            {
              var Xe = (Be) => {
                var et = m0();
                k(Be, et);
              };
              $(Ge, (Be) => {
                e(Te) && Be(Xe);
              });
            }
            D(
              (Be) => {
                Fe = Ue(ie, 1, "check svelte-1v3p82v", null, Fe, { on: e(Te) }), fe(ie, "aria-checked", e(Te)), fe(ie, "aria-label", `Tick ${Be ?? ""}`);
              },
              [() => c(e(R))]
            ), te("click", ie, (Be) => {
              Be.stopPropagation(), n.oncheck(e(R), N, Be.shiftKey);
            }), k(pe, Z);
          };
          $(he, (pe) => {
            e(i) && pe(Q);
          });
        }
        var X = g(he), K = f(X), ye = f(K);
        {
          var ge = (pe) => {
            var Te = _0(), Z = f(Te);
            D(() => {
              fe(Te, "aria-label", d[e(I)]), fe(Z, "d", e(I) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), k(pe, Te);
          };
          $(ye, (pe) => {
            e(I) && pe(ge);
          });
        }
        var ve = g(K, 2);
        {
          var ce = (pe) => {
            var Te = w0(), Z = f(Te);
            D(
              (ie) => {
                fe(Te, "aria-pressed", o() === e(R).key), F(Z, ie);
              },
              [() => c(e(R))]
            ), k(pe, Te);
          }, se = (pe) => {
            var Te = Wt();
            D((Z) => F(Te, Z), [() => c(e(R))]), k(pe, Te);
          };
          $(ve, (pe) => {
            n.screen.sheet !== !1 ? pe(ce) : pe(se, -1);
          });
        }
        var xe = g(X), ze = f(xe), Me = g(xe), Ae = f(Me), De = g(Me);
        {
          var We = (pe) => {
            var Te = y0(), Z = f(Te);
            D(() => F(Z, e(R).detail ?? "")), k(pe, Te);
          };
          $(De, (pe) => {
            n.screen.heading[1] && pe(We);
          });
        }
        D(
          (pe, Te) => {
            H = Ue(V, 1, "svelte-1v3p82v", null, H, {
              picked: o() === e(R).key,
              clickable: n.screen.sheet !== !1
            }), Ue(K, 1, `mark ${e(I) ?? "" ?? ""}`, "svelte-1v3p82v"), fe(K, "title", d[e(I)] ?? ""), F(ze, pe), F(Ae, Te);
          },
          [() => gt(e(R).paths), () => In(e(R).bytes)]
        ), te("click", V, () => n.onpick(e(R))), k(Y, V);
      }), D(() => F(z, n.screen.heading[0] ?? "")), k(S, m);
    };
    $(v, (S) => {
      a().length && S(p);
    });
  }
  k(t, h), Et();
}
Ct(["click"]);
var M0 = /* @__PURE__ */ zn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), E0 = /* @__PURE__ */ T('<button class="menu svelte-1q6vvua"> </button>'), T0 = /* @__PURE__ */ T('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), A0 = /* @__PURE__ */ T('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function lc(t, n) {
  Mt(n, !0);
  let a = le(n, "error", 3, !1), r = le(n, "action", 3, null), s = le(n, "onclose", 3, () => {
  });
  const o = () => r() ? 8e3 : 3600;
  let l = 0;
  function i() {
    clearTimeout(l);
  }
  function c() {
    clearTimeout(l), a() || (l = setTimeout(s(), o()));
  }
  cn(() => (c(), i));
  var u = A0();
  let d;
  var h = f(u);
  {
    var v = (E) => {
      var P = M0();
      k(E, P);
    };
    $(h, (E) => {
      a() && E(v);
    });
  }
  var p = g(h, 2), S = f(p), m = g(p, 2);
  {
    var _ = (E) => {
      var P = E0(), z = f(P);
      D(() => F(z, r().label)), te("click", P, () => {
        r().run(), s()();
      }), k(E, P);
    };
    $(m, (E) => {
      r() && E(_);
    });
  }
  var M = g(m, 2);
  {
    var y = (E) => {
      var P = T0();
      te("click", P, () => s()()), k(E, P);
    };
    $(M, (E) => {
      a() && E(y);
    });
  }
  nn(u, (E) => an?.(E)), D(() => {
    d = Ue(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: a() }), F(S, n.text);
  }), kt("pointerenter", u, i), kt("pointerleave", u, c), te("focusin", u, i), te("focusout", u, c), ta(1, u, () => vo, () => ({ duration: 180 })), ta(2, u, () => vo, () => ({ duration: 120 })), k(t, u), Et();
}
Ct(["focusin", "focusout", "click"]);
var R0 = /* @__PURE__ */ zn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), P0 = /* @__PURE__ */ T('<button class="twisty svelte-pucy57"><!></button>'), z0 = /* @__PURE__ */ T('<span class="twisty svelte-pucy57"></span>'), C0 = /* @__PURE__ */ T('<span class="name root svelte-pucy57"> </span>'), O0 = /* @__PURE__ */ T('<button class="name svelte-pucy57"> </button>'), L0 = /* @__PURE__ */ T('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), N0 = /* @__PURE__ */ T('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), I0 = /* @__PURE__ */ T('<div class="note svelte-pucy57"> </div>'), D0 = /* @__PURE__ */ T('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), F0 = /* @__PURE__ */ T('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), j0 = /* @__PURE__ */ T('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function B0(t, n) {
  Mt(n, !0);
  let a = le(n, "version", 3, 0), r = le(n, "excludedDirs", 19, () => []), s = le(n, "picked", 3, null), o = le(n, "busy", 3, !1), l = /* @__PURE__ */ ae(Pt(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ ae(Pt(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ ae(Pt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ ae(Pt(/* @__PURE__ */ new Set()));
  async function d(M) {
    x(c, new Set(e(c)).add(M), !0);
    const y = await n.onload(M), E = new Map(e(l)), P = new Set(e(u));
    y ? (E.set(M, y), P.delete(M)) : P.add(M), x(l, E, !0), x(u, P, !0), x(c, new Set([...e(c)].filter((z) => z !== M)), !0);
  }
  function h(M) {
    if (e(i).has(M)) {
      x(i, new Set([...e(i)].filter((y) => y !== M)), !0);
      return;
    }
    x(i, new Set(e(i)).add(M), !0), e(l).has(M) || d(M);
  }
  let v = -1;
  zt(() => {
    const M = a();
    if (M !== v) {
      v = M, e(i).has(n.root) || x(i, new Set(e(i)).add(n.root), !0);
      for (const y of e(i)) d(y);
    }
  });
  const p = /* @__PURE__ */ W(() => {
    const M = [], y = (L, B, q, Y, R, N) => {
      const I = e(l).get(L), V = e(i).has(L);
      if (M.push({
        key: L,
        name: B,
        depth: q,
        paths: Y,
        bytes: R,
        deeper: N,
        expanded: V,
        here: I?.here ?? null,
        truncated: !!I?.truncated,
        loading: e(c).has(L),
        failed: e(u).has(L),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Yl(r(), L)
      }), !(!V || !I))
        for (const H of I.children)
          y(H.path, H.name, q + 1, H.paths, H.bytes, H.deeper);
    }, E = e(l).get(n.root), P = E ? E.children.reduce((L, B) => L + B.paths, 0) + E.here.paths : 0, z = E ? E.children.reduce((L, B) => L + B.bytes, 0) + E.here.bytes : 0;
    return y(n.root, n.root, 0, P, z, !0), M;
  }), S = 8;
  var m = j0(), _ = g(f(m), 2);
  bt(_, 17, () => e(p), (M) => M.key, (M, y) => {
    var E = F0(), P = Ke(E);
    let z;
    var L = f(P);
    let B;
    var q = g(L, 2);
    {
      var Y = (Me) => {
        var Ae = P0(), De = f(Ae);
        {
          var We = (Te) => {
            var Z = Wt("…");
            k(Te, Z);
          }, pe = (Te) => {
            var Z = R0(), ie = f(Z);
            D(() => fe(ie, "d", e(y).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), k(Te, Z);
          };
          $(De, (Te) => {
            e(y).loading ? Te(We) : Te(pe, -1);
          });
        }
        D(() => {
          fe(Ae, "aria-expanded", e(y).expanded), fe(Ae, "aria-label", `${e(y).expanded ? "Close" : "Open"} ${e(y).name ?? ""}`), fe(Ae, "title", e(y).expanded ? "Close" : "Open");
        }), te("click", Ae, () => h(e(y).key)), k(Me, Ae);
      }, R = (Me) => {
        var Ae = z0();
        k(Me, Ae);
      };
      $(q, (Me) => {
        e(y).deeper ? Me(Y) : Me(R, -1);
      });
    }
    var N = g(q, 2);
    {
      var I = (Me) => {
        var Ae = C0(), De = f(Ae);
        D(() => F(De, e(y).key)), k(Me, Ae);
      }, V = (Me) => {
        var Ae = O0(), De = f(Ae);
        D(() => {
          fe(Ae, "title", `Show the kept files in ${e(y).key ?? ""}`), F(De, e(y).name);
        }), te("click", Ae, () => n.onpick(e(y))), k(Me, Ae);
      };
      $(N, (Me) => {
        e(y).depth === 0 ? Me(I) : Me(V, -1);
      });
    }
    var H = g(N, 2), he = f(H), Q = g(H, 2), X = f(Q), K = g(Q, 2), ye = f(K);
    {
      var ge = (Me) => {
        var Ae = L0();
        D(() => {
          Ae.disabled = o() || e(y).excluded, fe(Ae, "aria-label", `Exclude ${e(y).name ?? ""}`), fe(Ae, "title", e(y).excluded ? "Already excluded" : `Exclude everything in ${e(y).key}, subfolders included. Saved at once.`);
        }), te("click", Ae, () => n.onexclude(e(y))), k(Me, Ae);
      };
      $(ye, (Me) => {
        e(y).depth > 0 && Me(ge);
      });
    }
    var ve = g(P, 2);
    {
      var ce = (Me) => {
        var Ae = N0();
        let De;
        D((We) => De = Nt(Ae, "", De, We), [
          () => ({
            "padding-left": `${Math.min(e(y).depth, S) * 11 + 24}px`
          })
        ]), k(Me, Ae);
      }, se = (Me) => {
        var Ae = I0();
        let De;
        var We = f(Ae);
        D(
          (pe, Te, Z) => {
            De = Nt(Ae, "", De, pe), F(We, `${Te ?? ""} files directly inside · ${Z ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(e(y).depth, S) * 11 + 24}px`
            }),
            () => gt(e(y).here.paths),
            () => In(e(y).here.bytes)
          ]
        ), k(Me, Ae);
      };
      $(ve, (Me) => {
        e(y).expanded && e(y).failed ? Me(ce) : e(y).expanded && e(y).here && e(y).here.paths > 0 && Me(se, 1);
      });
    }
    var xe = g(ve, 2);
    {
      var ze = (Me) => {
        var Ae = D0();
        let De;
        D((We) => De = Nt(Ae, "", De, We), [
          () => ({
            "padding-left": `${Math.min(e(y).depth, S) * 11 + 24}px`
          })
        ]), k(Me, Ae);
      };
      $(xe, (Me) => {
        e(y).truncated && Me(ze);
      });
    }
    D(
      (Me, Ae, De) => {
        z = Ue(P, 1, "row svelte-pucy57", null, z, {
          picked: s() === e(y).key,
          gone: e(y).excluded
        }), B = Nt(L, "", B, Me), F(he, Ae), F(X, De);
      },
      [
        () => ({ width: `${Math.min(e(y).depth, S) * 11}px` }),
        () => gt(e(y).paths),
        () => In(e(y).bytes)
      ]
    ), k(M, E);
  }), k(t, m), Et();
}
Ct(["click"]);
var H0 = /* @__PURE__ */ T('<button title="Back to its default">↺</button>'), q0 = /* @__PURE__ */ T('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), Y0 = /* @__PURE__ */ T('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), U0 = /* @__PURE__ */ T('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), W0 = /* @__PURE__ */ T('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), K0 = /* @__PURE__ */ T('<li><code class="svelte-1hh0fwb"> </code> </li>'), G0 = /* @__PURE__ */ T(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), V0 = /* @__PURE__ */ T('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function X0(t, n) {
  Mt(n, !0);
  const a = "photos.glass", r = [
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
  let i = /* @__PURE__ */ ae(Pt(Zf())), c = /* @__PURE__ */ ae(!0), u = /* @__PURE__ */ ae(!1), d = /* @__PURE__ */ ae(Pt(Hl())), h = /* @__PURE__ */ ae(Pt(window.innerWidth));
  const v = (I) => e(d) === "light" ? I.light : I.dark, p = (I) => I in $a ? $a : xa, S = (I) => `rgba(${I.r}, ${I.g}, ${I.b}, ${I.a})`, m = /* @__PURE__ */ W(() => JSON.stringify(e(i), null, 2));
  cn(() => {
    const I = localStorage.getItem(a);
    if (I)
      try {
        x(i, jo(JSON.parse(I)), !0);
        return;
      } catch {
      }
    Il();
  });
  function _(I) {
    x(i, jo({ ...e(i), ...I }), !0), localStorage.setItem(a, JSON.stringify(e(i))), x(u, !1);
  }
  function M(I) {
    x(i, jo(I), !0), localStorage.setItem(a, JSON.stringify(e(i))), x(u, !1);
  }
  function y(I) {
    _({ [I]: p(I)[I] });
  }
  function E() {
    x(d, ql(e(d) === "dark" ? "light" : "dark"), !0);
  }
  async function P() {
    await navigator.clipboard.writeText(e(m)), x(u, !0);
  }
  var z = V0();
  let L;
  var B = f(z), q = g(f(B), 4), Y = f(q), R = g(B, 2);
  {
    var N = (I) => {
      var V = G0();
      {
        const Fe = (Xe, Be = Lt, et = Lt, rt = Lt) => {
          var nt = H0();
          let ct;
          D(() => {
            ct = Ue(nt, 1, "undo svelte-1hh0fwb", null, ct, { idle: !et() }), fe(nt, "aria-label", `Reset ${Be() ?? ""}`);
          }), te("click", nt, function(...wt) {
            rt()?.apply(this, wt);
          }), k(Xe, nt);
        };
        var H = g(f(V), 2);
        bt(H, 17, () => r, Zn, (Xe, Be) => {
          var et = Y0(), rt = f(et), nt = f(rt), ct = g(rt, 2), wt = f(ct), He = g(ct, 2);
          bt(He, 17, () => e(Be).rows, Zn, (Qe, de) => {
            var ue = /* @__PURE__ */ W(() => ar(e(de), 5));
            let Ee = () => e(ue)[0], Re = () => e(ue)[1], lt = () => e(ue)[2], dt = () => e(ue)[3], Tt = () => e(ue)[4];
            const J = /* @__PURE__ */ W(() => e(i)[Ee()] !== p(Ee())[Ee()]), oe = /* @__PURE__ */ W(() => typeof dt() == "function" ? dt()(e(h)) : dt());
            var Ce = q0();
            let Oe;
            var at = f(Ce), it = f(at), Ie = g(at, 2), U = g(Ie, 2), be = g(U, 2);
            Fe(be, Re, () => e(J), () => () => y(Ee())), D(() => {
              Oe = Ue(Ce, 1, "row svelte-1hh0fwb", null, Oe, { moved: e(J) }), F(it, Re()), fe(Ie, "min", lt()), fe(Ie, "max", e(oe)), fe(Ie, "step", Tt()), fe(Ie, "aria-label", Re()), ya(Ie, e(i)[Ee()]), fe(U, "min", lt()), fe(U, "max", e(oe)), fe(U, "step", Tt()), fe(U, "aria-label", `${Re() ?? ""} value`), ya(U, e(i)[Ee()]);
            }), te("input", Ie, (Le) => _({ [Ee()]: Number(Le.currentTarget.value) })), te("input", U, (Le) => _({ [Ee()]: Number(Le.currentTarget.value) })), k(Qe, Ce);
          }), D(() => {
            F(nt, e(Be).title), F(wt, e(Be).note);
          }), k(Xe, et);
        });
        var he = g(H, 2), Q = f(he), X = g(he, 2), K = f(X), ye = g(X, 2);
        bt(ye, 17, () => Xf, Zn, (Xe, Be) => {
          const et = /* @__PURE__ */ W(() => v(e(Be))), rt = /* @__PURE__ */ W(() => e(i)[e(et)]), nt = /* @__PURE__ */ W(() => e(Be).base[e(et)]);
          var ct = W0(), wt = f(ct), He = f(wt), Qe = g(He), de = f(Qe), ue = g(wt, 2), Ee = f(ue), Re = g(ue, 2);
          bt(Re, 17, () => o, Zn, (J, oe) => {
            var Ce = /* @__PURE__ */ W(() => ar(e(oe), 3));
            let Oe = () => e(Ce)[0], at = () => e(Ce)[1], it = () => e(Ce)[2];
            const Ie = /* @__PURE__ */ W(() => e(rt)[Oe()] !== e(nt)[Oe()]);
            var U = U0();
            let be;
            var Le = f(U), re = f(Le), me = g(Le, 2), Se = g(me, 2), ne = g(Se, 2);
            Fe(ne, at, () => e(Ie), () => () => _({
              [e(et)]: { ...e(rt), [Oe()]: e(nt)[Oe()] }
            })), D(() => {
              be = Ue(U, 1, "row svelte-1hh0fwb", null, be, { moved: e(Ie) }), F(re, at()), fe(me, "max", it()), fe(me, "step", it() === 1 ? 0.01 : 1), fe(me, "aria-label", `${e(d) ?? ""} ${s[e(Be).dark].title ?? ""} ${at() ?? ""}`), ya(me, e(rt)[Oe()]), fe(Se, "max", it()), fe(Se, "step", it() === 1 ? 0.01 : 1), fe(Se, "aria-label", `${e(d) ?? ""} ${s[e(Be).dark].title ?? ""} ${at() ?? ""} value`), ya(Se, e(rt)[Oe()]);
            }), te("input", me, (_e) => _({
              [e(et)]: {
                ...e(rt),
                [Oe()]: Number(_e.currentTarget.value)
              }
            })), te("input", Se, (_e) => _({
              [e(et)]: {
                ...e(rt),
                [Oe()]: Number(_e.currentTarget.value)
              }
            })), k(J, U);
          });
          var lt = g(Re, 2);
          let dt;
          var Tt = f(lt);
          D(
            (J, oe) => {
              F(He, `${s[e(Be).dark].title ?? ""} `), F(de, e(d)), F(Ee, s[e(Be).dark].note), dt = Nt(lt, "", dt, J), F(Tt, oe);
            },
            [
              () => ({ background: S(e(rt)) }),
              () => S(e(rt))
            ]
          ), k(Xe, ct);
        });
        var ge = g(ye, 2), ve = g(f(ge), 4);
        let Ge;
        var ce = f(ve), se = f(ce), xe = g(ce, 2);
        Fe(xe, () => "Blur at the edge", () => e(i).blurEdge !== $a.blurEdge, () => () => y("blurEdge"));
        var ze = g(ge, 2), Me = g(f(ze), 4);
        bt(Me, 21, () => l, Zn, (Xe, Be) => {
          var et = /* @__PURE__ */ W(() => ar(e(Be), 2));
          let rt = () => e(et)[0], nt = () => e(et)[1];
          var ct = K0(), wt = f(ct), He = f(wt), Qe = g(wt);
          D(() => {
            F(He, rt()), F(Qe, ` — ${nt() ?? ""}`);
          }), k(Xe, ct);
        });
        var Ae = g(ze, 2), De = g(f(Ae), 4), We = f(De), pe = g(We, 2), Te = g(pe, 2), Z = f(Te), ie = g(De, 2);
        D(() => {
          F(Q, `The five colours below are per theme, and you are editing the ${e(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), F(K, `Edit the ${e(d) === "dark" ? "light" : "dark"} colours`), Ge = Ue(ve, 1, "row toggle svelte-1hh0fwb", null, Ge, { moved: e(i).blurEdge !== $a.blurEdge }), Tf(se, e(i).blurEdge), F(Z, e(u) ? "Copied" : "Copy"), ya(ie, e(m));
        }), te("click", X, E), te("change", se, (Xe) => _({ blurEdge: Xe.currentTarget.checked })), te("click", We, () => M(xa)), te("click", pe, () => M($a)), te("click", Te, P);
      }
      k(I, V);
    };
    $(R, (I) => {
      e(c) && I(N);
    });
  }
  D(() => {
    L = Ue(z, 1, "tuner svelte-1hh0fwb", null, L, { folded: !e(c) }), fe(q, "title", e(c) ? "Fold away" : "Open"), F(Y, e(c) ? "–" : "+");
  }), ru("innerWidth", (I) => x(h, I, !0)), te("click", q, () => x(c, !e(c))), k(t, z), Et();
}
Ct(["click", "input", "change"]);
function Qo(t, n, a, r) {
  const s = t + n;
  return s < 0 || s >= a && r ? null : s;
}
var Z0 = /* @__PURE__ */ T('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), J0 = /* @__PURE__ */ T('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), Q0 = /* @__PURE__ */ T('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q">Sign out</button></main>'), $0 = /* @__PURE__ */ T('<button><span class="n svelte-1n46o8q"> </span> </button>'), eb = /* @__PURE__ */ T("<h2> </h2>"), tb = /* @__PURE__ */ T('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), nb = /* @__PURE__ */ T('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), ab = /* @__PURE__ */ T('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), rb = /* @__PURE__ */ T('<div class="tablehead svelte-1n46o8q"><!></div>'), sb = /* @__PURE__ */ T('<div class="muted pad svelte-1n46o8q">Loading…</div>'), ob = /* @__PURE__ */ T("<!> <!> <!>", 1), lb = /* @__PURE__ */ T('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), ib = /* @__PURE__ */ T('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), cb = /* @__PURE__ */ T(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), ub = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), db = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), fb = /* @__PURE__ */ T('<div class="empty svelte-1n46o8q"><!></div>'), vb = /* @__PURE__ */ T('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), hb = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), gb = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), pb = /* @__PURE__ */ T('<button class="svelte-1n46o8q">Add photos</button>'), mb = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), bb = /* @__PURE__ */ T('<div class="nothing svelte-1n46o8q"><!></div>'), _b = /* @__PURE__ */ T('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function wb(t, n) {
  Mt(n, !0);
  const a = location.pathname === "/tune", r = new Bh("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ W(() => r.current ? Gp : hp);
  let o = /* @__PURE__ */ ae("grid"), l = /* @__PURE__ */ ae(0), i = /* @__PURE__ */ ae(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ ae(Pt([])), u = /* @__PURE__ */ ae(null), d = /* @__PURE__ */ ae(null), h = /* @__PURE__ */ ae(Pt(/* @__PURE__ */ new Set())), v = /* @__PURE__ */ ae(null), p = /* @__PURE__ */ ae(null), S = /* @__PURE__ */ ae(null), m = /* @__PURE__ */ ae(null), _ = /* @__PURE__ */ ae(null), M = /* @__PURE__ */ ae(!1), y = /* @__PURE__ */ ae(!1), E = /* @__PURE__ */ ae(!1), P = /* @__PURE__ */ ae(!1), z = /* @__PURE__ */ ae(Pt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), L = /* @__PURE__ */ ae(null), B = /* @__PURE__ */ ae(null), q = /* @__PURE__ */ ae(null), Y = /* @__PURE__ */ ae(0);
  function R() {
    const b = new URLSearchParams(location.search).get("person");
    return !b || !/^[1-9][0-9]*$/.test(b) ? {} : (history.replaceState(null, "", location.pathname), { person: [b] });
  }
  let N = /* @__PURE__ */ ae(null), I = /* @__PURE__ */ ae(Pt(R())), V = /* @__PURE__ */ ae("newest");
  const H = /* @__PURE__ */ W(() => e(V) === "newest" || e(V) === "oldest");
  let he = /* @__PURE__ */ ae(Pt(
    cg()
    // how much each style counts in Best photos, remembered too
  ));
  const Q = /* @__PURE__ */ W(() => e(N)?.mix?.sorts.includes(e(V)) ? e(N).mix.groups : null);
  let X = /* @__PURE__ */ ae(Pt(
    Uf()
    // "above" their days, "beside" them, or "off"
  )), K = /* @__PURE__ */ ae(Pt(v0())), ye = /* @__PURE__ */ ae(Pt(
    qg()
    // how large the photographs are drawn, remembered too
  )), ge = /* @__PURE__ */ ae(null), ve = /* @__PURE__ */ ae(null), ce = /* @__PURE__ */ ae(null), se = /* @__PURE__ */ ae(null), xe = /* @__PURE__ */ ae(Pt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const ze = /* @__PURE__ */ W(() => e(ce) ? e(se) : e(ve)), Me = /* @__PURE__ */ W(() => e(ce) ? e(xe) : e(z)), Ae = /* @__PURE__ */ W(() => e(o) === "grid" && !e(ce) && e(z).total === null ? e(B) : null);
  let De = /* @__PURE__ */ ae(null), We = /* @__PURE__ */ ae(!1), pe = /* @__PURE__ */ ae(Pt([])), Te = /* @__PURE__ */ ae(null), Z = null;
  const ie = /* @__PURE__ */ W(() => yi[e(l)]), Fe = /* @__PURE__ */ W(() => e(ie).table !== !1), Ge = /* @__PURE__ */ W(() => e(Fe) || e(ie).tree === !0), Xe = /* @__PURE__ */ W(() => e(ie).sheet !== !1 && (e(d) !== null || !e(Ge))), Be = /* @__PURE__ */ W(() => ({
    sort: e(V),
    ...e(Q) && { mix: lg(og(e(he), e(Q))) },
    ...Object.fromEntries(Object.entries(e(I)).filter(([, b]) => b.length > 0))
  })), et = /* @__PURE__ */ W(() => ({ ...e(Be), ...oc(e(K)) })), rt = /* @__PURE__ */ W(() => e(I).kind?.length ? { kind: e(I).kind } : {}), nt = /* @__PURE__ */ W(() => ({ sort: "oldest", day: e(ce)?.day, ...e(rt) })), ct = /* @__PURE__ */ W(() => ({ ...e(nt), ...oc(e(K)) })), wt = /* @__PURE__ */ W(() => e(K).on ? "deck" : "plain"), He = /* @__PURE__ */ W(() => e(pe).map((b) => b.key)), Qe = /* @__PURE__ */ W(() => X1(e(pe))), de = /* @__PURE__ */ W(() => zu(e(K)));
  zt(() => {
    e(de), en(() => {
      x(pe, [], !0), e(
        q
        // it would bring back stacks that are gone
      )?.undo && x(q, null);
    });
  }), zt(() => {
    e(et), en(() => {
      x(Te, null);
    });
  });
  const ue = (b) => e(o) === "grid" ? `grid:${JSON.stringify(b)}` : `triage:${e(l)}:${JSON.stringify(e(d))}`, Ee = /* @__PURE__ */ W(() => ue(e(Be))), Re = /* @__PURE__ */ W(() => ue(e(et))), lt = /* @__PURE__ */ W(() => e(ie).rule === !1 || e(h).size === 0 ? [] : e(c).filter((b) => e(h).has(b.key)).map((b) => e(ie).toRule(b, e(i))).filter((b) => b && mu(e(p)?.rules ?? [], b) !== "exclude")), dt = /* @__PURE__ */ W(() => (e(p)?.rules ?? []).filter((b) => b.decision === "exclude" && b.term?.column === "dir_under").map((b) => String(b.term.value).replace(/[\\/]+$/, "").toLowerCase())), Tt = If();
  function J(b, C = null) {
    const { text: G, again: ke, soon: Pe } = Zp(b, fn);
    if (fn && C && ke && e(o) === "grid" && !e(ce) && e(z).total === null) {
      const vt = String(b).includes("/api/") ? "Your photos did not load" : G;
      x(
        B,
        {
          text: vt,
          soon: Pe,
          retries: new Set(e(B)?.retries).add(C)
        },
        !0
      );
      return;
    }
    const ot = new Set(e(L)?.retries);
    C && ke && ot.add(C), x(L, { text: G, retries: ot }, !0);
  }
  function oe() {
    const { retries: b } = e(L);
    x(L, null);
    for (const C of b) C();
  }
  function Ce() {
    for (const b of e(B).retries) b();
  }
  zt(() => {
    if (!e(Ae)?.soon) return;
    const b = setInterval(() => document.hidden || Ce(), 2e4);
    return () => clearInterval(b);
  });
  async function Oe(b, C = null) {
    try {
      return e(L)?.retries.size || x(L, null), await b();
    } catch (G) {
      return J(G, C), null;
    }
  }
  function at(b, { undo: C = null } = {}) {
    x(q, { text: b, undo: C }, !0);
  }
  const it = () => e(ze)?.refresh();
  async function Ie(b) {
    const C = await b;
    return e(L)?.retries.has(it) && x(L, null), C;
  }
  function U({ error: b, ...C }) {
    return b && J(b, it), C;
  }
  const be = ou(
    () => {
      x(y, !0), Oe(async () => {
        const b = e(d), C = b?.at === "end" || b?.at === void 0 ? void 0 : 0, { stale: G, value: ke } = await Tt(() => It.counts(b, C));
        G || (x(p, ke, !0), x(S, b, !0));
      }).finally(() => {
        x(y, !1);
      });
    },
    220
  );
  async function Le() {
    x(m, "loading");
    const b = await Oe(() => It.files());
    x(m, b, !0), x(M, !1), x(_, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function re(b = !1) {
    if (e(o) !== "triage" || !e(Fe)) {
      x(c, [], !0);
      return;
    }
    x(P, !0);
    const C = e(ie).name === "source_folder" && e(i) ? { root: e(i) } : {};
    b && (C.live = "1");
    const G = await Oe(() => It.screen(e(ie).name, C));
    x(c, G?.rows ?? [], !0), x(P, !1);
  }
  let me = !1;
  zt(() => {
    e(l), e(o), en(() => {
      x(u, null), x(d, null), x(i, null), tt(), e(o) === "triage" && (re(), be.now(), me || (me = !0, Le()));
    });
  }), zt(() => {
    e(i), en(() => {
      e(o) === "triage" && (tt(), re());
    });
  });
  async function Se() {
    await Oe(
      async () => {
        x(N, await It.facets(), !0);
      },
      Se
    );
  }
  cn(Se), zt(() => {
    if (!e(N)) return;
    const b = e(N).stacking?.levels ?? [];
    en(() => {
      const C = h0(e(K), b);
      C !== e(K) && x(K, sc(C), !0);
    });
  });
  function ne(b, C) {
    x(I, { ...e(I), [b]: C }, !0);
  }
  function _e(b) {
    if (e(ie).sheet !== !1) {
      if (e(ie).drill && !e(i)) {
        x(u, b.key, !0), x(
          d,
          {
            ...e(ie).toRule(b, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), x(i, b.key, !0), be();
        return;
      }
      x(u, b.key, !0), x(
        d,
        {
          ...e(ie).toRule(b, e(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), be();
    }
  }
  function Ze(b, C, G) {
    const ke = new Set(e(h)), Pe = !ke.has(b.key), ot = G && e(v) !== null ? e(c).findIndex((ht) => ht.key === e(v)) : -1, [vt, xt] = ot < 0 ? [C, C] : ot < C ? [ot, C] : [C, ot];
    for (let ht = vt; ht <= xt; ht++)
      Pe ? ke.add(e(c)[ht].key) : ke.delete(e(c)[ht].key);
    x(h, ke, !0), x(v, b.key, !0);
  }
  function tt() {
    x(h, /* @__PURE__ */ new Set(), !0), x(v, null);
  }
  function st(b) {
    x(d, b, !0), x(
      u,
      null
      // it no longer corresponds to a row
    ), be();
  }
  function je(b = !1) {
    x(d, null), x(u, null), b && x(i, null), be.now();
  }
  async function qe() {
    x(
      M,
      !0
      // the distinct-content number now says so on its face
    ), Lc(Y), await re(), be.now();
  }
  async function Ve() {
    if (!e(d)) return;
    x(E, !0);
    const b = e(d).at === "end" ? void 0 : 0, C = await Oe(() => It.addRule(
      {
        column: e(d).column,
        op: e(d).op,
        value: e(d).value,
        decision: e(d).decision ?? "exclude",
        note: `screen ${e(ie).id} ${e(ie).title}`
      },
      b
    ));
    x(E, !1), C && (x(d, null), x(u, null), await qe());
  }
  async function Je() {
    const b = e(lt);
    if (!b.length) {
      tt();
      return;
    }
    x(E, !0);
    for (const C of b)
      if (!await Oe(() => It.addRule({
        column: C.column,
        op: C.op,
        value: C.value,
        decision: "exclude",
        note: `screen ${e(ie).id} ${e(ie).title}`
      }))) break;
    x(E, !1), tt(), x(d, null), x(u, null), await qe();
  }
  async function ut(b) {
    if (!b || Yl(e(dt), b)) return;
    x(E, !0);
    const C = await Oe(() => It.addRule({
      column: "dir_under",
      op: "=",
      value: b,
      decision: "exclude",
      note: `screen ${e(ie).id} ${e(ie).title}`
    }));
    x(E, !1), C && await qe();
  }
  const mt = (b) => ut(pu(b.p ?? "")), pt = (b) => ut(b.key);
  async function ft(b) {
    x(E, !0), await Oe(() => It.deleteRule(b.id)), x(E, !1), await qe();
  }
  async function Dt(b, C) {
    x(E, !0), await Oe(() => It.moveRule(b.id, C)), x(E, !1), await qe();
  }
  async function jt() {
    await Oe(async () => {
      x(N, await It.facets(), !0);
    });
  }
  async function St(b, C) {
    const G = await Oe(() => It.override(b.s, C));
    return G ? (x(M, !0), be(), G.decision) : b.o ?? null;
  }
  async function Kt(b) {
    if (e(o) !== "grid") return It.page(e(d), b);
    const C = e(Re), G = b ? 1e3 : 200, ke = await Ie(It.photos({ limit: G, ...e(et), ...b || {} }));
    return e(pe).length && C === e(Re) && x(pe, G1(e(pe), ke.photos.map(yr)), !0), ke;
  }
  const we = (b) => b.m ?? [{ id: b.id, s: b.s, w: b.w, h: b.h }];
  function Ye(b, C, G, ke = !1) {
    if (e(o) === "grid") {
      if (e(We) && !e(ce)) {
        if (ke && e(Te) !== null) {
          const Pe = e(ve)?.itemsBetween(e(Te), G) ?? [];
          x(pe, Go(e(pe), Pe.map(yr), !yt(b)), !0);
        } else
          x(pe, Ni(e(pe), yr(b)), !0);
        x(Te, G, !0);
        return;
      }
      $e(b, C, G);
      return;
    }
    Oe(() => It.revealOrigin(b.id));
  }
  function $e(b, C, G) {
    x(
      ge,
      {
        name: b.k ?? null,
        frames: we(b),
        cover: b.id,
        origin: C && i0(C),
        prints: C ? c0(C) : /* @__PURE__ */ new Map(),
        at: G,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const yt = (b) => e(pe).some((C) => C.key === mo(b));
  function Xt(b, C) {
    Z = {
      from: e(pe),
      adding: b === null || !yt(b)
    }, C !== null && x(Te, C, !0);
  }
  function Gt(b) {
    x(pe, Go(Z.from, b.map(yr), Z.adding), !0);
  }
  function Bt() {
    Z = null;
  }
  function Ht() {
    x(pe, [], !0), x(Te, null);
  }
  function bn() {
    const b = e(pe);
    Ht(), !(b.length < 2) && at("Selection cleared", {
      undo: () => {
        x(We, !0), x(pe, b, !0);
      }
    });
  }
  function fa(b, C) {
    x(We, !0), x(pe, Ni(e(pe), yr(b)), !0), x(Te, C, !0);
  }
  async function na(b, C = !1) {
    const G = e(Re), { from: ke, items: Pe } = await e(ve)?.dayAround(b) ?? { from: b, items: [] };
    !Pe.length || G !== e(Re) || (x(We, !0), x(pe, Go(e(pe), Pe.map(yr), C || !Pe.every(yt)), !0), x(Te, ke, !0));
  }
  function _n(b, C) {
    e(We) ? na(C) : b && hr({ day: b }, C);
  }
  const rn = /* @__PURE__ */ W(() => e(ge) !== null && Qo(e(ge).at, -1, e(Me).count, e(Me).exhausted) !== null), Kn = /* @__PURE__ */ W(() => e(ge) !== null && Qo(e(ge).at, 1, e(Me).count, e(Me).exhausted) !== null), wn = 120;
  let va = !1, Ua = 0;
  async function za(b, C = !1) {
    const G = performance.now();
    if (!e(ge) || va || C && G - Ua < wn) return;
    const ke = Qo(e(ge).at, b, e(Me).count, e(Me).exhausted);
    if (ke !== null) {
      Ua = G, va = !0;
      try {
        const Pe = await e(ze)?.walkTo(ke);
        if (!Pe || !e(ge)) return;
        $e(Pe.item, Pe.tile, ke), e(ge).still = !0;
      } finally {
        va = !1;
      }
    }
  }
  zt(() => {
    const b = e(ge)?.at;
    if (b === void 0 || fn && !e(ge).still) return;
    const C = setTimeout(
      () => {
        for (const G of [b + 1, b - 1]) {
          const ke = G >= 0 && G < e(Me).count ? e(ze)?.tileAt(G)?.item : null;
          ke && !(fn && ke.m) && (new Image().src = co(ke.s));
        }
      },
      200
    );
    return () => clearTimeout(C);
  });
  async function Ne() {
    const b = e(ge)?.at ?? null;
    x(ge, null), await qa(), b !== null && e(ze)?.focusTile(b);
  }
  function xn(b) {
    Oe(() => It.revealPhoto(b.id));
  }
  let Gn = /* @__PURE__ */ ae(!1);
  async function qr(b) {
    if (e(Gn)) return !1;
    x(Gn, !0);
    try {
      return await Oe(async () => (await It.fixStack(b), !0)) ? (e(
        ce
        // hidden, so it waits until it is shown
      ) && e(ve)?.refresh(), await e(ze)?.refresh(), !0) : !1;
    } finally {
      x(Gn, !1);
    }
  }
  async function Yr(b, C) {
    const { frames: G, cover: ke, taken: Pe } = e(ge), ot = b === "cover" ? t1(G, C) : b === "remove" ? n1(C) : a1(G, Pe);
    if (!await qr(ot) || (at(b === "reset" && G.length === 1 ? "Put back in its stack" : Wa[b]), !e(ge))) return;
    const vt = b === "remove" ? G.filter((gn) => gn.id !== C.id) : G, xt = b === "cover" ? C : vt.find((gn) => gn.id === ke) ?? vt[0], ht = await e(ze)?.indexOf(xt.id) ?? -1;
    if (!e(ge)) return;
    if (ht < 0) {
      x(ge, null);
      return;
    }
    const { item: _t, tile: Ft } = e(ze).tileAt(ht);
    $e(_t, Ft, ht), e(ge).still = !0, e(ge).taken = b === "remove" ? [...Pe, C.s] : b === "reset" ? [] : Pe;
  }
  const Wa = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function Ps() {
    const [b] = e(pe)[0].ids, { photos: C } = e(Qe);
    if (!await qr(e1(e(pe)))) return;
    Ht(), at(`Stacked ${gt(C)} photos`);
    const G = await e(ve)?.indexOf(b) ?? -1;
    G >= 0 && e(ve).flash(G);
  }
  function zs(b, C, G, ke, Pe) {
    x(De, { item: b, tile: C, at: G, x: ke, y: Pe }, !0);
  }
  function dr() {
    const b = e(De)?.at ?? null;
    x(De, null), b !== null && e(ze)?.focusTile(b);
  }
  function Po({ item: b, tile: C, at: G }) {
    return [
      {
        label: b.m?.length > 1 ? "Open stack" : "Open",
        run: () => $e(b, C, G)
      },
      ...e(ce) ? [] : [
        {
          label: "Same day",
          run: () => hr({ photo: b.id }, G)
        }
      ],
      ...fn ? [] : [{ label: "Show in folder", run: () => xn(b) }],
      ...e(ce) ? [] : [
        {
          label: yt(b) ? "Deselect" : "Select",
          run: () => fa(b, G)
        }
      ],
      ...e(We) && !e(ce) && e(H) && e(X) !== "off" ? [{ label: "Select whole day", run: () => na(G, !0) }] : []
    ];
  }
  const Cs = (b) => It.day({ photo: b, ...e(rt) }).catch(() => null), fr = (b) => location.pathname + (b ? `?day=${b}` : "");
  async function Ur(b, C) {
    const G = await Oe(() => It.day({ ...b, ...e(rt) }), C);
    return G && !G.day && at("That photo has no date, so it is not in any day"), G?.day ? G : null;
  }
  let vr = null;
  async function hr(b, C) {
    const G = await Ur(b, () => hr(b, C));
    if (!G || e(ce)) return;
    const ke = b.photo ?? null;
    x(ge, null), vr = C, e(
      ve
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: ke, entered: !0 }, "", fr(G.day)), x(ce, { ...G, photo: ke }, !0);
  }
  async function Wr(b) {
    const C = await Ur({ day: b }, () => Wr(b));
    !C || !e(ce) || (history.replaceState({ ...history.state, photo: null }, "", fr(C.day)), x(ce, { ...C, photo: null }, !0));
  }
  function Kr() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", fr(null)), Ca();
  }
  async function Ca() {
    x(ge, null), x(De, null), e(ce) && (x(ce, null), await qa(), vr !== null && e(ve)?.flash(vr), vr = null);
  }
  async function gr() {
    const b = new URLSearchParams(location.search).get("day"), C = b ? await Ur({ day: b }, gr) : null;
    if (!C) {
      Ca();
      return;
    }
    x(ge, null), x(De, null), x(ce, { ...C, photo: history.state?.photo ?? null }, !0);
  }
  cn(gr), zt(() => {
    const b = e(ce)?.photo, C = e(se);
    !b || !C || en(async () => {
      const G = await C.indexOf(b);
      G < 0 || e(ce)?.photo !== b || (await C.walkTo(G), C.flash(G));
    });
  });
  const Ka = (b) => Ie(It.photos({ limit: 500, ...e(ct), ...b || {} }));
  async function zo() {
    const { photos: b } = e(Qe);
    try {
      await navigator.clipboard.writeText(J1(
        {
          stacking: e(K),
          sort: e(V),
          filters: e(I)
        },
        e(pe)
      )), at(`Copied the ${b === 1 ? "id" : "ids"} of ${gt(b)} ${b === 1 ? "photo" : "photos"}`);
    } catch {
      x(
        L,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function Os(b) {
    b.key !== "Escape" || e(o) !== "grid" || e(ge) || e(De) || document.querySelector(".popover") || (e(ce) ? Kr() : e(pe).length ? bn() : x(We, !1));
  }
  zt(() => {
    document.title = e(ce) ? `${Ma(e(ce).day)} · Photos` : e(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var Gr = _b();
  kt("popstate", Vt, gr), kt("keydown", Vt, Os, !0);
  var qt = Ke(Gr);
  {
    var Oa = (b) => {
      var C = Q0(), G = f(C);
      {
        var ke = (vt) => {
          var xt = Z0();
          k(vt, xt);
        }, Pe = (vt) => {
          var xt = J0(), ht = Ke(xt), _t = f(ht), Ft = g(ht, 2);
          D(() => F(_t, e(Ae).text)), te("click", Ft, Ce), k(vt, xt);
        };
        $(G, (vt) => {
          e(Ae).soon ? vt(ke) : vt(Pe, -1);
        });
      }
      var ot = g(G, 2);
      te("click", ot, () => Oe(It.signOut)), k(b, C);
    }, Cn = (b) => {
      var C = Rn(), G = Ke(C);
      {
        let ke = /* @__PURE__ */ W(() => e(H) ? e(X) : null), Pe = /* @__PURE__ */ W(() => !fn && e(K).on && e(pe).length > 1 ? Ps : null), ot = /* @__PURE__ */ W(() => fn ? () => Oe(It.signOut) : null);
        gf(G, () => e(s), (vt, xt) => {
          xt(vt, {
            get facets() {
              return e(N);
            },
            get filters() {
              return e(I);
            },
            get sort() {
              return e(V);
            },
            get dates() {
              return e(ke);
            },
            get stacking() {
              return e(K);
            },
            get total() {
              return e(Me).total;
            },
            get tiles() {
              return e(Me).tiles;
            },
            get stacked() {
              return e(Me).stacked;
            },
            get loading() {
              return e(Me).loading;
            },
            get day() {
              return e(ce);
            },
            onday: Wr,
            onleaveday: Kr,
            get selecting() {
              return e(We);
            },
            get selectedTally() {
              return e(Qe);
            },
            onfilter: ne,
            onsort: (ht) => x(V, ht, !0),
            get mixes() {
              return e(Q);
            },
            get mix() {
              return e(he);
            },
            onmix: (ht) => x(he, ug(ht), !0),
            ondates: (ht) => x(X, Wf(ht), !0),
            onstack: (ht) => x(K, sc(ht), !0),
            get size() {
              return e(ye);
            },
            onzoom: (ht) => x(ye, Yg(ht), !0),
            onclear: () => x(I, {}, !0),
            onselecting: (ht) => {
              x(We, ht, !0), ht || bn();
            },
            oncopy: zo,
            get onstackthese() {
              return e(Pe);
            },
            get fixing() {
              return e(Gn);
            },
            ondeselect: bn,
            ontriage: () => x(o, "triage"),
            get onsignout() {
              return e(ot);
            }
          });
        });
      }
      k(b, C);
    };
    $(qt, (b) => {
      e(Ae) ? b(Oa) : e(o) === "grid" && b(Cn, 1);
    });
  }
  var Ga = g(qt, 2);
  {
    var Vr = (b) => {
      X0(b, {});
    };
    $(Ga, (b) => {
      a && b(Vr);
    });
  }
  var Xr = g(Ga, 2);
  let pr;
  var Zr = f(Xr);
  {
    var Jr = (b) => {
      var C = lb(), G = f(C), ke = g(G, 4);
      bt(ke, 21, () => yi, Zn, (Yt, un, aa) => {
        var Ut = $0();
        let Tn;
        var Vn = f(Ut), ha = f(Vn), dn = g(Vn, 1, !0);
        D(() => {
          Tn = Ue(Ut, 1, "nav svelte-1n46o8q", null, Tn, { on: aa === e(l) }), fe(Ut, "aria-current", aa === e(l) ? "page" : void 0), F(ha, e(un).id), F(dn, e(un).title);
        }), te("click", Ut, () => x(l, aa, !0)), k(Yt, Ut);
      });
      var Pe = g(ke, 2);
      {
        var ot = (Yt) => {
          var un = eb(), aa = f(un);
          D(() => F(aa, e(ie).picker)), k(Yt, un);
        };
        $(Pe, (Yt) => {
          e(ie).picker && Yt(ot);
        });
      }
      var vt = g(Pe, 2);
      {
        var xt = (Yt) => {
          var un = ob(), aa = Ke(un);
          {
            var Ut = (dn) => {
              var kn = rb(), Sn = f(kn);
              {
                var Xn = (sa) => {
                  var oa = tb(), Mn = Ke(oa), la = /* @__PURE__ */ W(() => je.bind(null, !0)), ns = g(Mn, 2), as = f(ns);
                  D(() => F(as, `in ${e(i) ?? ""}`)), te("click", Mn, function(...rs) {
                    e(la)?.apply(this, rs);
                  }), k(sa, oa);
                }, ra = (sa) => {
                  var oa = ab(), Mn = Ke(oa), la = f(Mn), ns = g(Mn, 2);
                  {
                    var as = (rs) => {
                      var Du = nb();
                      k(rs, Du);
                    };
                    $(ns, (rs) => {
                      e(c)[0]?.scope === "whole inventory" && rs(as);
                    });
                  }
                  D(() => F(la, e(ie).relive)), te("click", Mn, () => re(!0)), k(sa, oa);
                };
                $(Sn, (sa) => {
                  e(ie).drill && e(i) ? sa(Xn) : sa(ra, -1);
                });
              }
              k(dn, kn);
            };
            $(aa, (dn) => {
              (e(ie).drill && e(i) || e(ie).relive) && dn(Ut);
            });
          }
          var Tn = g(aa, 2);
          {
            var Vn = (dn) => {
              var kn = sb();
              k(dn, kn);
            };
            $(Tn, (dn) => {
              e(P) && dn(Vn);
            });
          }
          var ha = g(Tn, 2);
          {
            let dn = /* @__PURE__ */ W(() => e(p)?.rules ?? []);
            S0(ha, {
              get rows() {
                return e(c);
              },
              get screen() {
                return e(ie);
              },
              get root() {
                return e(i);
              },
              get checked() {
                return e(h);
              },
              get rules() {
                return e(dn);
              },
              get picked() {
                return e(u);
              },
              onpick: _e,
              oncheck: Ze
            });
          }
          k(Yt, un);
        };
        $(vt, (Yt) => {
          e(Fe) && Yt(xt);
        });
      }
      var ht = g(vt, 2);
      {
        var _t = (Yt) => {
          B0(Yt, {
            get root() {
              return Ir;
            },
            get version() {
              return e(Y);
            },
            get excludedDirs() {
              return e(dt);
            },
            get picked() {
              return e(u);
            },
            get busy() {
              return e(E);
            },
            onload: (un) => Oe(() => It.tree(un)),
            onpick: _e,
            onexclude: pt
          });
        };
        $(ht, (Yt) => {
          e(ie).tree && Yt(_t);
        });
      }
      var Ft = g(ht, 2);
      {
        let Yt = /* @__PURE__ */ W(() => e(p)?.rules ?? []), un = /* @__PURE__ */ W(() => e(p)?.unmatched ?? null);
        K1(Ft, {
          get rules() {
            return e(Yt);
          },
          get unmatched() {
            return e(un);
          },
          get busy() {
            return e(E);
          },
          ondelete: ft,
          onmove: Dt
        });
      }
      var gn = g(Ft, 2);
      D1(gn, { oncomplete: jt }), te("click", G, () => x(o, "grid")), k(b, C);
    };
    $(Zr, (b) => {
      e(o) === "triage" && b(Jr);
    });
  }
  var La = g(Zr, 2), Qr = f(La);
  {
    var Ls = (b) => {
      var C = vb(), G = Ke(C), ke = f(G), Pe = g(G, 2), ot = f(Pe), vt = g(Pe, 2);
      Wh(vt, {
        get counts() {
          return e(p);
        },
        get files() {
          return e(m);
        },
        get filesAt() {
          return e(_);
        },
        get stale() {
          return e(M);
        },
        get busy() {
          return e(y);
        },
        onfiles: Le
      });
      var xt = g(vt, 2);
      {
        var ht = (Ut) => {
          E1(Ut, {});
        };
        $(xt, (Ut) => {
          e(ie).name === "dimensions" && Ut(ht);
        });
      }
      var _t = g(xt, 2);
      {
        var Ft = (Ut) => {
          var Tn = ib(), Vn = f(Tn), ha = f(Vn), dn = g(Vn, 2), kn = f(dn);
          {
            var Sn = (Mn) => {
              var la = Wt("Already excluded.");
              k(Mn, la);
            }, Xn = (Mn) => {
              var la = Wt();
              D(
                (ns, as) => F(la, `Saves ${ns ?? ""} exclude ${e(lt).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${as ?? ""}`),
                [
                  () => gt(e(lt).length),
                  () => e(lt).length < e(h).size ? ` ${gt(e(h).size - e(lt).length)} already excluded.` : ""
                ]
              ), k(Mn, la);
            };
            $(kn, (Mn) => {
              e(lt).length ? Mn(Xn, -1) : Mn(Sn);
            });
          }
          var ra = g(dn, 2), sa = f(ra), oa = g(ra, 2);
          D(
            (Mn, la) => {
              F(ha, `${Mn ?? ""} ticked`), ra.disabled = e(E) || !e(lt).length, F(sa, la), oa.disabled = e(E);
            },
            [
              () => gt(e(h).size),
              () => e(E) ? "Saving…" : `Exclude ${gt(e(lt).length)}`
            ]
          ), te("click", ra, Je), te("click", oa, tt), k(Ut, Tn);
        };
        $(_t, (Ut) => {
          e(h).size && Ut(Ft);
        });
      }
      var gn = g(_t, 2);
      {
        let Ut = /* @__PURE__ */ W(() => e(S) === e(d) ? e(p) : null);
        H1(gn, {
          get candidate() {
            return e(d);
          },
          get screen() {
            return e(ie);
          },
          get saving() {
            return e(E);
          },
          get counts() {
            return e(Ut);
          },
          get busy() {
            return e(y);
          },
          onedit: st,
          onconfirm: Ve,
          onclear: je
        });
      }
      var Yt = g(gn, 2);
      {
        var un = (Ut) => {
          var Tn = cb(), Vn = f(Tn), ha = f(Vn);
          {
            var dn = (Sn) => {
              var Xn = Wt("No kept files match.");
              k(Sn, Xn);
            }, kn = (Sn) => {
              var Xn = Wt();
              D((ra) => F(Xn, `${ra ?? ""} files${e(z).loading ? " · loading…" : ""}`), [() => gt(e(z).total ?? e(z).count)]), k(Sn, Xn);
            };
            $(ha, (Sn) => {
              e(z).exhausted && !e(z).count ? Sn(dn) : Sn(kn, -1);
            });
          }
          k(Ut, Tn);
        }, aa = (Ut) => {
          var Tn = fb(), Vn = f(Tn);
          {
            var ha = (kn) => {
              var Sn = ub();
              k(kn, Sn);
            }, dn = (kn) => {
              var Sn = db(), Xn = Ke(Sn), ra = f(Xn), sa = g(Xn, 2), oa = f(sa);
              D(() => {
                F(ra, `${e(ie).prompt ?? ""} on the left`), F(oa, `Its files appear here${e(ie).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), k(kn, Sn);
            };
            $(Vn, (kn) => {
              e(ie).sheet === !1 ? kn(ha) : kn(dn, -1);
            });
          }
          k(Ut, Tn);
        };
        $(Yt, (Ut) => {
          e(Xe) ? Ut(un) : Ut(aa, -1);
        });
      }
      D(() => {
        F(ke, e(ie).title), F(ot, e(ie).blurb);
      }), k(b, C);
    };
    $(Qr, (b) => {
      e(o) === "triage" && b(Ls);
    });
  }
  var mr = g(Qr, 2);
  {
    var Co = (b) => {
      var C = Rn(), G = Ke(C);
      ws(G, () => e(o), (ke) => {
        {
          let Pe = /* @__PURE__ */ W(() => e(o) === "grid" ? e(de) : ""), ot = /* @__PURE__ */ W(() => e(o) === "grid" ? null : e(p)?.page_paths ?? null), vt = /* @__PURE__ */ W(() => e(o) === "triage"), xt = /* @__PURE__ */ W(() => e(o) === "grid" && e(We)), ht = /* @__PURE__ */ W(() => e(o) === "grid" ? e(wt) : "plain"), _t = /* @__PURE__ */ W(() => e(o) === "grid" ? e(ye) : void 0), Ft = /* @__PURE__ */ W(() => !e(ce)), gn = /* @__PURE__ */ W(() => e(o) === "grid" && e(H) ? e(V) : null), Yt = /* @__PURE__ */ W(() => e(o) === "grid" ? zs : null);
          mn(
            ac(ke, {
              get key() {
                return e(Ee);
              },
              get grouped() {
                return e(Pe);
              },
              fetchPage: Kt,
              get total() {
                return e(ot);
              },
              get triage() {
                return e(vt);
              },
              get excludedDirs() {
                return e(dt);
              },
              get selecting() {
                return e(xt);
              },
              get selectedKeys() {
                return e(He);
              },
              get look() {
                return e(ht);
              },
              get tall() {
                return e(_t);
              },
              get active() {
                return e(Ft);
              },
              get dated() {
                return e(gn);
              },
              get dates() {
                return e(X);
              },
              onDay: _n,
              get onMenu() {
                return e(Yt);
              },
              onActivate: Ye,
              onOverride: St,
              onExcludeFolder: mt,
              onSweepStart: Xt,
              onSweepMove: Gt,
              onSweepEnd: Bt,
              onState: (un) => x(z, { ...e(z), ...U(un) }, !0)
            }),
            (un) => x(ve, un, !0),
            () => e(ve)
          );
        }
      }), k(b, C);
    };
    $(mr, (b) => {
      (e(Xe) || e(o) === "grid") && b(Co);
    });
  }
  var Va = g(mr, 2);
  {
    var Ns = (b) => {
      var C = bb(), G = f(C);
      {
        var ke = (xt) => {
          var ht = hb(), _t = g(Ke(ht), 2);
          te("click", _t, Kr), k(xt, ht);
        }, Pe = (xt) => {
          var ht = gb(), _t = g(Ke(ht), 2);
          te("click", _t, () => x(I, {}, !0)), k(xt, ht);
        }, ot = /* @__PURE__ */ W(() => Object.values(e(I)).some((xt) => xt.length)), vt = (xt) => {
          var ht = mb(), _t = g(Ke(ht), 2);
          {
            var Ft = (gn) => {
              var Yt = pb();
              te("click", Yt, () => location.assign("/add")), k(gn, Yt);
            };
            $(_t, (gn) => {
              fn || gn(Ft);
            });
          }
          k(xt, ht);
        };
        $(G, (xt) => {
          e(ce) ? xt(ke) : e(ot) ? xt(Pe, 1) : xt(vt, -1);
        });
      }
      k(b, C);
    };
    $(Va, (b) => {
      e(o) === "grid" && e(Me).total === 0 && !e(Me).loading && b(Ns);
    });
  }
  var Is = g(Va, 2);
  {
    var $r = (b) => {
      {
        let C = /* @__PURE__ */ W(() => JSON.stringify(e(nt)));
        mn(
          ac(b, {
            get key() {
              return e(C);
            },
            get grouped() {
              return e(de);
            },
            fetchPage: Ka,
            get look() {
              return e(wt);
            },
            get tall() {
              return e(ye);
            },
            onMenu: zs,
            onActivate: Ye,
            onState: (G) => x(xe, { ...e(xe), ...U(G) }, !0)
          }),
          (G) => x(se, G, !0),
          () => e(se)
        );
      }
    };
    $(Is, (b) => {
      e(ce) && b($r);
    });
  }
  var es = g(Xr, 2);
  {
    var Ds = (b) => {
      {
        let C = /* @__PURE__ */ W(() => fn ? null : e(ge).name), G = /* @__PURE__ */ W(() => e(ce) ? null : (Pe) => hr({ photo: Pe }, e(ge).at)), ke = /* @__PURE__ */ W(() => fn ? null : xn);
        y1(b, {
          get frames() {
            return e(ge).frames;
          },
          get cover() {
            return e(ge).cover;
          },
          get origin() {
            return e(ge).origin;
          },
          get prints() {
            return e(ge).prints;
          },
          get name() {
            return e(C);
          },
          get still() {
            return e(ge).still;
          },
          get fixing() {
            return e(Gn);
          },
          onfix: Yr,
          caption: Cs,
          get onsameday() {
            return e(G);
          },
          get back() {
            return e(rn);
          },
          get forward() {
            return e(Kn);
          },
          onstep: za,
          get onreveal() {
            return e(ke);
          },
          onclose: Ne
        });
      }
    };
    $(es, (b) => {
      e(ge) && b(Ds);
    });
  }
  var Fs = g(es, 2);
  {
    var js = (b) => {
      {
        let C = /* @__PURE__ */ W(() => Po(e(De)));
        jl(b, {
          get x() {
            return e(De).x;
          },
          get y() {
            return e(De).y;
          },
          get items() {
            return e(C);
          },
          onclose: dr
        });
      }
    };
    $(Fs, (b) => {
      e(De) && b(js);
    });
  }
  var ts = g(Fs, 2);
  let w;
  var A = f(ts);
  {
    var O = (b) => {
      {
        let C = /* @__PURE__ */ W(() => e(L)?.text), G = /* @__PURE__ */ W(() => e(L)?.retries.size ? { label: "Try again", run: oe } : null);
        lc(b, {
          error: !0,
          get text() {
            return e(C);
          },
          get action() {
            return e(G);
          },
          onclose: () => x(L, null)
        });
      }
    };
    $(A, (b) => {
      e(L) && b(O);
    });
  }
  var j = g(A, 2);
  {
    var ee = (b) => {
      var C = Rn(), G = Ke(C);
      ws(G, () => e(q), (ke) => {
        {
          let Pe = /* @__PURE__ */ W(() => e(q)?.text), ot = /* @__PURE__ */ W(() => e(q)?.undo ? { label: "Undo", run: e(q).undo } : null);
          lc(ke, {
            get text() {
              return e(Pe);
            },
            get action() {
              return e(ot);
            },
            onclose: () => x(q, null)
          });
        }
      }), k(b, C);
    };
    $(j, (b) => {
      e(q) && b(ee);
    });
  }
  D(() => {
    pr = Ue(Xr, 1, "shell", null, pr, { bare: e(o) === "grid" }), w = Ue(ts, 1, "status", null, w, {
      beside: e(o) === "triage",
      above: e(o) === "grid" && (e(ge) || e(We) && !e(ce))
    });
  }), k(t, Gr), Et();
}
Ct(["click"]);
const Gs = [
  { list: "picked", title: "Taken out by hand", about: "Photos and videos that were in the library and were taken out one by one." },
  { list: "rules", title: "Taken out by a rule", about: "Never in the library: whole folders and file types, mostly caches and icons. Claude can never look at any of them, so they start blurred here too." },
  { list: "marked", title: "Hidden from Claude", about: "Everything Claude can never look at unless it is blurred. Press one to allow it again." }
];
function ic(t, n, a = null) {
  return a === null ? [t[n].s] : t.slice(Math.min(n, a), Math.max(n, a) + 1).map((r) => r.s);
}
function yb(t, n) {
  return n.every((a) => t.includes(a)) ? t.filter((a) => !n.includes(a)) : [.../* @__PURE__ */ new Set([...t, ...n])];
}
function cc({ s: t, hidden: n }, { large: a = !1, show: r = !1 } = {}) {
  const s = [a && "large", n && r && "show"].filter(Boolean).join("&");
  return `/o/${t}.webp${s ? `?${s}` : ""}`;
}
function xb(t, n, a) {
  const r = new Set(n);
  return t.map((s) => r.has(s.s) && s.hidden !== a ? { ...s, hidden: a } : s);
}
const kb = ({ w: t, h: n }) => t && n ? Math.min(2.2, Math.max(0.55, t / n)) : 1, uc = ({ k: t }) => t === "video" ? "Video" : t === "raw_image" ? "RAW" : "";
var Sb = /* @__PURE__ */ T('<span class="svelte-g686va"> </span>'), Mb = /* @__PURE__ */ T('<button class="svelte-g686va"> <!></button>'), Eb = /* @__PURE__ */ T('<button class="svelte-g686va">Select</button>'), Tb = /* @__PURE__ */ T('<p class="how svelte-g686va">Press photos to select them, then copy their IDs to ask about them. Shift-press selects everything in between.</p>'), Ab = /* @__PURE__ */ T('<p class="how svelte-g686va">Press a photo to hide it from Claude, and again to allow it. Shift-press does the same to everything in between.</p>'), Rb = /* @__PURE__ */ T('<p class="how svelte-g686va">Hidden photos are uncensored for you until you leave this window. They stay hidden from Claude.</p>'), Pb = /* @__PURE__ */ T('<p class="failed svelte-g686va" role="alert"> </p>'), zb = /* @__PURE__ */ T('<span class="mark svelte-g686va"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-g686va"><path d="M4 4l16 16M9.9 5.2A10 10 0 0 1 12 5c5 0 8.5 4 9.5 7a12 12 0 0 1-2.7 4M6.3 6.8A12 12 0 0 0 2.5 12c1 3 4.5 7 9.5 7a10 10 0 0 0 4.7-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"></path></svg> <!></span>'), Cb = /* @__PURE__ */ T('<span class="told svelte-g686va">Hidden from Claude</span>'), Ob = /* @__PURE__ */ T('<img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-g686va"/> <!>', 1), Lb = /* @__PURE__ */ T('<span class="none svelte-g686va"> </span>'), Nb = /* @__PURE__ */ T('<span class="badge svelte-g686va"> </span>'), Ib = /* @__PURE__ */ T("<button><!> <!></button>"), Db = /* @__PURE__ */ T('<p class="svelte-g686va">Loading…</p>'), Fb = /* @__PURE__ */ T('<p class="svelte-g686va"> </p>'), jb = /* @__PURE__ */ T('<strong class="svelte-g686va"> </strong>'), Bb = /* @__PURE__ */ T('<strong class="svelte-g686va"> </strong> <button class="go svelte-g686va"> </button> <button class="svelte-g686va">Clear</button>', 1), Hb = /* @__PURE__ */ T('<div class="foot svelte-g686va" role="status"><!></div>'), qb = /* @__PURE__ */ T('<img class="large svelte-g686va" alt=""/>'), Yb = /* @__PURE__ */ T('<!> <main class="svelte-g686va"><nav aria-label="Which photos" class="svelte-g686va"><!> <div class="tools svelte-g686va"><!> <button class="svelte-g686va"> </button></div></nav> <p class="svelte-g686va"> <!></p> <!> <!> <!> <div class="photos svelte-g686va"></div> <!> <div></div></main> <!> <!> <!>', 1);
function Ub(t, n) {
  Mt(n, !0);
  const a = 350;
  let s = /* @__PURE__ */ ae((() => {
    const de = new URLSearchParams(location.search).get("list");
    return Gs.find((ue) => ue.list === de) ?? Gs[0];
  })()), o = /* @__PURE__ */ ae([]), l = /* @__PURE__ */ ae(null), i = /* @__PURE__ */ ae(null), c = /* @__PURE__ */ ae(!1), u = /* @__PURE__ */ ae(""), d = null, h = /* @__PURE__ */ ae(null), v = 0, p = /* @__PURE__ */ ae(
    null
    // the photo the pointer rests on, `{src, x, y}`
  ), S = 0, m = /* @__PURE__ */ ae(!1), _ = /* @__PURE__ */ ae(!1), M = /* @__PURE__ */ ae([]), y = /* @__PURE__ */ ae(""), E = /* @__PURE__ */ ae(
    null
    // `{x, y, s}`
  );
  const P = /* @__PURE__ */ W(() => e(_) || e(s).list === "rules");
  async function z(de = !1) {
    if (de && (e(c) || !e(l))) return;
    const ue = de ? v : ++v;
    x(c, !0), x(u, "");
    try {
      const Ee = await It.out({ list: e(s).list, ...de ? e(l) : {} });
      if (ue !== v) return;
      x(o, de ? [...e(o), ...Ee.photos] : Ee.photos), x(l, Ee.next), Ee.counts && x(i, Ee.counts);
    } catch (Ee) {
      ue === v && x(u, Ee.message, !0);
    } finally {
      ue === v && x(c, !1);
    }
  }
  function L(de) {
    history.replaceState(null, "", de === Gs[0] ? "/out" : `/out?list=${de.list}`), x(s, de), x(o, []), x(l, null), d = null, x(M, []), I(), scrollTo(0, 0), z();
  }
  async function B(de, ue) {
    I();
    const Ee = de.shiftKey ? d : null;
    if (e(P)) {
      x(M, yb(e(M), ic(e(o), ue, Ee))), d = ue;
      return;
    }
    const Re = Ee === null ? !e(o)[ue].hidden : e(o)[Ee].hidden, lt = ic(e(o), ue, Ee);
    d = ue;
    try {
      const dt = await It.hide(lt, Re);
      x(o, xb(e(o), dt.photos, dt.hidden)), x(i, { ...e(i), marked: dt.marked }), x(u, "");
    } catch (dt) {
      x(u, dt.message, !0);
    }
  }
  async function q(de) {
    try {
      await navigator.clipboard.writeText(de.join(`
`)), x(y, de.length === 1 ? "ID copied" : `${gt(de.length)} IDs copied`, !0), setTimeout(() => x(y, ""), 2e3);
    } catch (ue) {
      x(u, ue.message, !0);
    }
  }
  function Y(de) {
    x(_, de, !0), x(M, []), d = null;
  }
  function R() {
    x(m, !1), I();
  }
  function N(de, ue) {
    if (de.pointerType !== "mouse" || ue.hidden && !e(m) || !ue.th) return;
    const Ee = de.currentTarget.getBoundingClientRect();
    clearTimeout(S), S = setTimeout(
      () => {
        const Re = Ee.right + 540 < document.documentElement.clientWidth;
        x(p, {
          src: cc(ue, { large: !0, show: e(m) }),
          x: Re ? Ee.right + 10 : Math.max(10, Ee.left - 530),
          y: Math.max(10, Math.min(Ee.top - 80, window.innerHeight - 540))
        });
      },
      a
    );
  }
  function I() {
    clearTimeout(S), x(p, null);
  }
  cn(() => (document.title = "Triaged out", z(), I)), zt(() => {
    if (e(o), !e(h) || !e(l)) return;
    const de = new IntersectionObserver(([ue]) => ue.isIntersecting && z(!0), { rootMargin: "1200px" });
    return de.observe(e(h)), () => de.disconnect();
  });
  var V = Yb();
  kt("scroll", Vt, I), kt("blur", Vt, R), kt("visibilitychange", Ic, () => document.hidden && R());
  var H = Ke(V);
  Ao(H, { title: "Triaged out" });
  var he = g(H, 2), Q = f(he), X = f(Q);
  bt(X, 17, () => Gs, (de) => de.list, (de, ue) => {
    var Ee = Mb(), Re = f(Ee), lt = g(Re);
    {
      var dt = (Tt) => {
        var J = Sb(), oe = f(J);
        D((Ce) => F(oe, Ce), [() => gt(e(i)[e(ue).list])]), k(Tt, J);
      };
      $(lt, (Tt) => {
        e(i) && Tt(dt);
      });
    }
    D(() => {
      fe(Ee, "aria-pressed", e(ue) === e(s)), F(Re, e(ue).title);
    }), te("click", Ee, () => L(e(ue))), k(de, Ee);
  });
  var K = g(X, 2), ye = f(K);
  {
    var ge = (de) => {
      var ue = Eb();
      D(() => fe(ue, "aria-pressed", e(_))), te("click", ue, () => Y(!e(_))), k(de, ue);
    };
    $(ye, (de) => {
      e(s).list !== "rules" && de(ge);
    });
  }
  var ve = g(ye, 2), ce = f(ve), se = g(Q, 2), xe = f(se), ze = g(xe);
  {
    var Me = (de) => {
      var ue = Wt();
      D((Ee) => F(ue, `Another ${Ee ?? ""} have no preview to show.`), [() => gt(e(i).no_preview)]), k(de, ue);
    };
    $(ze, (de) => {
      e(s).list === "rules" && e(i)?.no_preview && de(Me);
    });
  }
  var Ae = g(se, 2);
  {
    var De = (de) => {
      var ue = Tb();
      k(de, ue);
    }, We = (de) => {
      var ue = Ab();
      k(de, ue);
    };
    $(Ae, (de) => {
      e(P) ? de(De) : e(s).list === "picked" && de(We, 1);
    });
  }
  var pe = g(Ae, 2);
  {
    var Te = (de) => {
      var ue = Rb();
      k(de, ue);
    };
    $(pe, (de) => {
      e(m) && de(Te);
    });
  }
  var Z = g(pe, 2);
  {
    var ie = (de) => {
      var ue = Pb(), Ee = f(ue);
      D(() => F(Ee, `That did not work: ${e(u) ?? ""}`)), k(de, ue);
    };
    $(Z, (de) => {
      e(u) && de(ie);
    });
  }
  var Fe = g(Z, 2);
  bt(Fe, 23, () => e(o), (de) => de.s, (de, ue, Ee) => {
    var Re = Ib();
    let lt, dt;
    var Tt = f(Re);
    {
      var J = (Ie) => {
        var U = zb(), be = g(f(U), 2);
        {
          var Le = (re) => {
            var me = Wt("Hidden from Claude");
            k(re, me);
          };
          $(be, (re) => {
            e(s).list !== "rules" && re(Le);
          });
        }
        k(Ie, U);
      }, oe = (Ie) => {
        var U = Ob(), be = Ke(U), Le = g(be, 2);
        {
          var re = (me) => {
            var Se = Cb();
            k(me, Se);
          };
          $(Le, (me) => {
            e(ue).hidden && e(s).list !== "rules" && me(re);
          });
        }
        D((me) => fe(be, "src", me), [() => cc(e(ue), { show: e(m) })]), k(Ie, U);
      }, Ce = (Ie) => {
        var U = Lb(), be = f(U);
        D(() => F(be, e(ue).name ?? "No preview")), k(Ie, U);
      };
      $(Tt, (Ie) => {
        e(ue).hidden && !e(m) ? Ie(J) : e(ue).th ? Ie(oe, 1) : Ie(Ce, -1);
      });
    }
    var Oe = g(Tt, 2);
    {
      var at = (Ie) => {
        var U = Nb(), be = f(U);
        D((Le) => F(be, Le), [() => uc(e(ue))]), k(Ie, U);
      }, it = /* @__PURE__ */ W(() => uc(e(ue)));
      $(Oe, (Ie) => {
        e(it) && Ie(at);
      });
    }
    D(
      (Ie, U, be) => {
        lt = Ue(Re, 1, "photo svelte-g686va", null, lt, Ie), fe(Re, "aria-pressed", U), fe(Re, "aria-label", `${e(ue).name ?? "Unnamed" ?? ""}${e(ue).hidden ? ", hidden from Claude" : ""}`), fe(Re, "title", e(ue).name), dt = Nt(Re, "", dt, be);
      },
      [
        () => ({
          hidden: e(ue).hidden,
          selected: e(M).includes(e(ue).s)
        }),
        () => e(P) ? e(M).includes(e(ue).s) : e(ue).hidden,
        () => ({
          "--shape": kb(e(ue)),
          "background-image": e(ue).hidden && !e(m) && e(ue).th ? `url(${Bl(e(ue).th)})` : null
        })
      ]
    ), te("click", Re, (Ie) => B(Ie, e(Ee))), kt("pointerenter", Re, (Ie) => N(Ie, e(ue))), kt("pointerleave", Re, I), te("contextmenu", Re, (Ie) => {
      Ie.preventDefault(), I(), x(E, { x: Ie.clientX, y: Ie.clientY, s: e(ue).s });
    }), k(de, Re);
  });
  var Ge = g(Fe, 2);
  {
    var Xe = (de) => {
      var ue = Db();
      k(de, ue);
    }, Be = (de) => {
      var ue = Fb(), Ee = f(ue);
      D(() => F(Ee, e(s).list === "marked" ? "Nothing is hidden from Claude yet." : "Nothing here.")), k(de, ue);
    };
    $(Ge, (de) => {
      e(c) ? de(Xe) : !e(o).length && !e(u) && de(Be, 1);
    });
  }
  var et = g(Ge, 2);
  mn(et, (de) => x(h, de), () => e(h));
  var rt = g(he, 2);
  {
    var nt = (de) => {
      var ue = Rn(), Ee = Ke(ue);
      ws(Ee, () => e(E), (Re) => {
        {
          let lt = /* @__PURE__ */ W(() => [
            {
              label: "Copy ID",
              run: /* @__PURE__ */ ((dt) => () => q([dt]))(e(E).s)
            }
          ]);
          jl(Re, {
            get x() {
              return e(E).x;
            },
            get y() {
              return e(E).y;
            },
            get items() {
              return e(lt);
            },
            onclose: () => x(E, null)
          });
        }
      }), k(de, ue);
    };
    $(rt, (de) => {
      e(E) && de(nt);
    });
  }
  var ct = g(rt, 2);
  {
    var wt = (de) => {
      var ue = Hb(), Ee = f(ue);
      {
        var Re = (dt) => {
          var Tt = jb(), J = f(Tt);
          D(() => F(J, e(y))), k(dt, Tt);
        }, lt = (dt) => {
          var Tt = Bb(), J = Ke(Tt), oe = f(J), Ce = g(J, 2), Oe = f(Ce), at = g(Ce, 2);
          D(
            (it) => {
              F(oe, `${it ?? ""} selected`), F(Oe, `Copy ${e(M).length === 1 ? "ID" : "IDs"}`);
            },
            [() => gt(e(M).length)]
          ), te("click", Ce, () => q(e(M))), te("click", at, () => x(M, [])), k(dt, Tt);
        };
        $(Ee, (dt) => {
          e(y) ? dt(Re) : dt(lt, -1);
        });
      }
      k(de, ue);
    };
    $(ct, (de) => {
      (e(M).length || e(y)) && de(wt);
    });
  }
  var He = g(ct, 2);
  {
    var Qe = (de) => {
      var ue = qb();
      let Ee;
      D(() => {
        fe(ue, "src", e(p).src), Ee = Nt(ue, "", Ee, {
          left: `${e(p).x ?? ""}px`,
          top: `${e(p).y ?? ""}px`
        });
      }), k(de, ue);
    };
    $(He, (de) => {
      e(p) && de(Qe);
    });
  }
  D(() => {
    fe(ve, "aria-pressed", e(m)), F(ce, e(m) ? "Blur hidden photos" : "Show hidden photos"), F(xe, `${e(s).about ?? ""} `);
  }), te("click", ve, () => e(m) ? R() : x(m, !0)), k(t, V), Et();
}
Ct(["click", "contextmenu"]);
var Wb = /* @__PURE__ */ T('<button><img alt="" loading="lazy" draggable="false" class="svelte-1v0n1ex"/></button>'), Kb = /* @__PURE__ */ T('<img class="whole svelte-1v0n1ex" alt=""/>'), Gb = /* @__PURE__ */ T('<div class="faces svelte-1v0n1ex"></div> <!>', 1);
function Nu(t, n) {
  Mt(n, !0);
  let a = le(n, "marked", 19, () => /* @__PURE__ */ new Set()), r = le(n, "onpress", 3, () => {
  }), s = le(n, "word", 3, "marked");
  const o = 350;
  let l = /* @__PURE__ */ ae(
    null
    // `{s, x, y}`
  ), i = 0;
  function c(S, m) {
    if (S.pointerType !== "mouse") return;
    const _ = S.currentTarget.getBoundingClientRect();
    clearTimeout(i), i = setTimeout(
      () => {
        const M = _.right + 340 < document.documentElement.clientWidth;
        x(
          l,
          {
            s: m.s,
            x: M ? _.right + 10 : _.left - 330,
            y: Math.max(10, Math.min(_.top - 60, window.innerHeight - 340))
          },
          !0
        );
      },
      o
    );
  }
  function u() {
    clearTimeout(i), x(l, null);
  }
  zt(() => () => clearTimeout(i));
  var d = Gb();
  kt("scroll", Vt, u);
  var h = Ke(d);
  bt(h, 23, () => n.faces, (S) => S.id, (S, m, _) => {
    var M = Wb();
    let y;
    var E = f(M);
    D(
      (P, z, L) => {
        fe(M, "aria-pressed", P), fe(M, "aria-label", `Face ${e(_) + 1}${z ?? ""}`), y = Ue(M, 1, "svelte-1v0n1ex", null, y, L), fe(E, "src", `/f/${e(m).id ?? ""}`);
      },
      [
        () => a().has(e(m).id),
        () => a().has(e(m).id) ? `, ${s()}` : "",
        () => ({ marked: a().has(e(m).id) })
      ]
    ), te("click", M, () => r()(e(m))), kt("pointerenter", M, (P) => c(P, e(m))), kt("pointerleave", M, u), k(S, M);
  });
  var v = g(h, 2);
  {
    var p = (S) => {
      var m = Kb();
      let _;
      D(
        (M) => {
          fe(m, "src", M), _ = Nt(m, "", _, {
            left: `${e(l).x ?? ""}px`,
            top: `${e(l).y ?? ""}px`
          });
        },
        [() => Sr(e(l).s)]
      ), k(S, m);
    };
    $(v, (S) => {
      e(l) && S(p);
    });
  }
  k(t, d), Et();
}
Ct(["click"]);
const dc = 40;
function Vb(t) {
  return {
    likely: t.filter((n) => n.friend),
    others: t.filter((n) => !n.friend)
  };
}
const ja = (t) => t.trim().split(/\s+/).join(" ");
function Xb(t, n, a, r) {
  return r.size ? { action: "name", name: ja(t), faces: a.filter((s) => !r.has(s.id)).map((s) => s.id) } : { action: "name", name: ja(t), grp: n.grp };
}
const Zb = [
  { level: "unsure", title: "Unsure", about: "Looks a little like them. Expect strangers here." },
  { level: "clothes", title: "By clothes and build", about: "The face does not show. They look like this person did within the hour." },
  { level: "likely", title: "Likely", about: "A good match, now and then somebody who looks like them." },
  { level: "certain", title: "Nearly certain", about: "Rarely wrong." },
  { level: "said", title: "Confirmed", about: "You named these." }
];
function Jb(t) {
  return Zb.map((n) => ({ ...n, faces: t.filter((a) => a.level === n.level) })).filter((n) => n.faces.length);
}
function Iu(t, n) {
  const a = new Set(t);
  return a.delete(n) || a.add(n), a;
}
var Qb = /* @__PURE__ */ T('<img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/>'), $b = /* @__PURE__ */ T('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), e_ = /* @__PURE__ */ T('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg" aria-hidden="true"></div> <form class="svelte-1ud09kg"><input placeholder="Who is this?" list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg">Not someone I know</button></div> <!></article>');
function t_(t, n) {
  Mt(n, !0);
  let a = le(n, "busy", 3, !1), r = /* @__PURE__ */ ae(""), s = /* @__PURE__ */ ae(
    null
    // every face of it, once asked for
  ), o = /* @__PURE__ */ ae(Pt(
    /* @__PURE__ */ new Set()
    // the ones that are somebody else
  ));
  async function l() {
    if (e(s)) {
      x(s, null), x(o, /* @__PURE__ */ new Set(), !0);
      return;
    }
    try {
      x(s, (await It.faces({ grp: n.group.grp })).faces, !0);
    } catch (z) {
      n.onfail(z);
    }
  }
  function i(z) {
    z.preventDefault(), ja(e(r)) && e(o).size < (e(s)?.length ?? 1 / 0) && n.onanswer(Xb(e(r), n.group, e(s) ?? [], e(o)));
  }
  var c = e_(), u = f(c);
  bt(u, 20, () => n.group.faces.slice(0, 8), (z) => z, (z, L) => {
    var B = Qb();
    D(() => fe(B, "src", `/f/${L ?? ""}`)), k(z, B);
  });
  var d = g(u, 2), h = f(d), v = g(h, 2), p = g(d, 2), S = f(p), m = f(S), _ = g(S, 2), M = f(_), y = g(_, 2), E = g(p, 2);
  {
    var P = (z) => {
      var L = $b(), B = f(L), q = f(B), Y = g(B, 2);
      Nu(Y, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(o);
        },
        word: "left out",
        onpress: (R) => x(o, Iu(e(o), R.id), !0)
      }), D((R) => F(q, R), [
        () => e(o).size ? `${gt(e(o).size)} left out. The rest get the name.` : "Press any that are somebody else, then name the rest."
      ]), k(z, L);
    };
    $(E, (z) => {
      e(s) && z(P);
    });
  }
  D(
    (z, L) => {
      fe(h, "aria-label", `Name of this person, in ${n.group.photos ?? ""} photos`), v.disabled = z, F(m, `${L ?? ""} ${n.group.photos === 1 ? "photo" : "photos"}`), fe(_, "aria-expanded", e(s) !== null), F(M, e(s) ? "Hide faces" : "See all faces"), y.disabled = a();
    },
    [
      () => a() || !ja(e(r)),
      () => gt(n.group.photos)
    ]
  ), kt("submit", d, i), ys(h, () => e(r), (z) => x(r, z)), te("click", _, l), te("click", y, () => n.onanswer({ action: "nobody", grp: n.group.grp })), k(t, c), Et();
}
Ct(["click"]);
var n_ = /* @__PURE__ */ T('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), a_ = /* @__PURE__ */ T('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), r_ = /* @__PURE__ */ T('<p class="svelte-16n09hc">Loading…</p>'), s_ = /* @__PURE__ */ T('<p class="svelte-16n09hc"> </p>'), o_ = /* @__PURE__ */ T('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), l_ = /* @__PURE__ */ T('<nav aria-label="How sure" class="svelte-16n09hc"></nav> <p class="svelte-16n09hc"> </p>', 1), i_ = /* @__PURE__ */ T("<button> </button>"), c_ = /* @__PURE__ */ T('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), u_ = /* @__PURE__ */ T('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), d_ = /* @__PURE__ */ T('<header class="svelte-16n09hc"><!></header> <!> <!> <!>', 1);
function f_(t, n) {
  Mt(n, !0);
  let a = le(n, "busy", 3, !1), r = /* @__PURE__ */ ae(null), s = /* @__PURE__ */ ae(Pt(/* @__PURE__ */ new Set())), o = /* @__PURE__ */ ae(""), l = /* @__PURE__ */ ae(""), i = /* @__PURE__ */ ae(!1);
  zt(() => {
    n.version;
    const R = n.person.id;
    let N = !0;
    return It.faces({ person: R }).then(
      (I) => {
        if (!N) return;
        x(r, I.faces);
        const V = new Set(e(r).map((H) => H.id));
        x(s, new Set([...e(s)].filter((H) => V.has(H))), !0);
      },
      (I) => N && n.onfail(I)
    ), () => N = !1;
  });
  const c = /* @__PURE__ */ W(() => Jb(e(r) ?? [])), u = (R) => x(s, Iu(e(s), R.id), !0);
  async function d(R) {
    await n.onanswer(R) && (x(s, /* @__PURE__ */ new Set(), !0), x(o, ""));
  }
  async function h(R) {
    R.preventDefault();
    const N = ja(e(l));
    if (!N || N === n.person.name) return x(i, !1);
    const I = n.people.find((V) => V.id !== n.person.id && V.name.toLowerCase() === N.toLowerCase());
    I && !confirm(`${I.name} is already here. Make ${n.person.name} and ${I.name} one person?`) || await n.onanswer({ action: "rename", person: n.person.id, name: N }) && x(i, !1);
  }
  function v() {
    confirm(`Remove the name ${n.person.name}? Their photos stay. The faces go back to being unnamed.`) && n.onanswer({ action: "forget", person: n.person.id });
  }
  const p = (R) => n.onanswer({ action: "yes", person: n.person.id, faces: R });
  var S = d_(), m = Ke(S), _ = f(m);
  {
    var M = (R) => {
      var N = n_(), I = f(N);
      Sl(I);
      var V = g(I, 2), H = g(V, 2);
      D(() => V.disabled = a()), kt("submit", N, h), ys(I, () => e(l), (he) => x(l, he)), te("click", H, () => x(i, !1)), k(R, N);
    }, y = (R) => {
      var N = a_(), I = Ke(N), V = f(I), H = g(I, 2), he = f(H), Q = g(H, 2), X = g(Q, 2);
      D(
        (K) => {
          F(V, n.person.name), F(he, `See ${K ?? ""} ${n.person.photos === 1 ? "photo" : "photos"}`), X.disabled = a();
        },
        [() => gt(n.person.photos)]
      ), te("click", H, () => location.assign(`/?person=${n.person.id}`)), te("click", Q, () => (x(l, n.person.name, !0), x(i, !0))), te("click", X, v), k(R, N);
    };
    $(_, (R) => {
      e(i) ? R(M) : R(y, -1);
    });
  }
  var E = g(m, 2);
  {
    var P = (R) => {
      var N = r_();
      k(R, N);
    }, z = (R) => {
      var N = s_(), I = f(N);
      D(() => F(I, `No faces are ${n.person.name ?? ""}’s any more.`)), k(R, N);
    }, L = (R) => {
      var N = l_(), I = Ke(N);
      bt(I, 21, () => e(c), (he) => he.level, (he, Q) => {
        var X = o_(), K = f(X), ye = g(K), ge = f(ye);
        D(
          (ve) => {
            F(K, `${e(Q).title ?? ""} `), F(ge, ve);
          },
          [() => gt(e(Q).faces.length)]
        ), te("click", X, () => document.getElementById(e(Q).level)?.scrollIntoView({ behavior: "smooth" })), k(he, X);
      });
      var V = g(I, 2), H = f(V);
      D(() => F(H, `Press the ones that are not ${n.person.name ?? ""}.`)), k(R, N);
    };
    $(E, (R) => {
      e(r) === null ? R(P) : e(c).length ? R(L, -1) : R(z, 1);
    });
  }
  var B = g(E, 2);
  bt(B, 17, () => e(c), (R) => R.level, (R, N) => {
    const I = /* @__PURE__ */ W(() => e(N).faces.filter((ce) => !e(s).has(ce.id)).map((ce) => ce.id));
    var V = c_(), H = f(V), he = f(H), Q = f(he), X = g(he, 2);
    {
      var K = (ce) => {
        var se = i_(), xe = f(se);
        D(() => {
          se.disabled = a() || !e(I).length, F(xe, e(I).length < e(N).faces.length ? "The unmarked ones are right" : "These are all right");
        }), te("click", se, () => p(e(I))), k(ce, se);
      };
      $(X, (ce) => {
        e(N).level !== "said" && ce(K);
      });
    }
    var ye = g(H, 2), ge = f(ye), ve = g(ye, 2);
    Nu(ve, {
      get faces() {
        return e(N).faces;
      },
      get marked() {
        return e(s);
      },
      word: "not them",
      onpress: u
    }), D(() => {
      fe(V, "id", e(N).level), F(Q, e(N).title), F(ge, e(N).about);
    }), k(R, V);
  });
  var q = g(B, 2);
  {
    var Y = (R) => {
      var N = u_(), I = f(N), V = f(I), H = g(I, 2), he = f(H), Q = g(H, 2), X = g(Q, 2), K = g(X, 2);
      D(
        (ye, ge) => {
          F(V, ye), H.disabled = a(), F(he, `Not ${n.person.name ?? ""}`), X.disabled = ge;
        },
        [
          () => gt(e(s).size),
          () => a() || !ja(e(o))
        ]
      ), kt("submit", N, (ye) => {
        ye.preventDefault(), ja(e(o)) && d({
          action: "name",
          name: ja(e(o)),
          faces: [...e(s)]
        });
      }), te("click", H, () => d({
        action: "not",
        person: n.person.id,
        faces: [...e(s)]
      })), ys(Q, () => e(o), (ye) => x(o, ye)), te("click", K, () => x(s, /* @__PURE__ */ new Set(), !0)), k(R, N);
    };
    $(q, (R) => {
      e(s).size && R(Y);
    });
  }
  k(t, S), Et();
}
Ct(["click"]);
var v_ = /* @__PURE__ */ T("<option></option>"), h_ = /* @__PURE__ */ T('<p class="failed svelte-1rro77u" role="alert"> </p>'), g_ = /* @__PURE__ */ T('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), p_ = /* @__PURE__ */ T('<p class="svelte-1rro77u">Loading…</p>'), m_ = /* @__PURE__ */ T('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), b_ = /* @__PURE__ */ T('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), __ = /* @__PURE__ */ T('<img alt="" draggable="false" class="svelte-1rro77u"/>'), w_ = /* @__PURE__ */ T('<span class="blank svelte-1rro77u"></span>'), y_ = /* @__PURE__ */ T('<span class="unsure svelte-1rro77u"> </span>'), x_ = /* @__PURE__ */ T('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), k_ = /* @__PURE__ */ T('<section class="named svelte-1rro77u" aria-label="Named"></section>'), S_ = /* @__PURE__ */ T("<button>Show more</button>"), M_ = /* @__PURE__ */ T("<button> </button>"), E_ = /* @__PURE__ */ T('<!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), T_ = /* @__PURE__ */ T('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function A_(t, n) {
  Mt(n, !0);
  let a = /* @__PURE__ */ ae(null), r = /* @__PURE__ */ ae(""), s = /* @__PURE__ */ ae(!1), o = /* @__PURE__ */ ae(0), l = /* @__PURE__ */ ae(Pt(Number(new URLSearchParams(location.search).get("who")) || null)), i = /* @__PURE__ */ ae(Pt(dc)), c = /* @__PURE__ */ ae(!1);
  const u = /* @__PURE__ */ W(() => e(a)?.people.find((H) => H.id === e(l)) ?? null), d = /* @__PURE__ */ W(() => Vb(e(a)?.groups ?? [])), h = /* @__PURE__ */ W(() => e(c) ? [...e(d).likely, ...e(d).others] : e(d).likely), v = (H) => x(r, H.message, !0);
  let p = 0;
  async function S() {
    clearTimeout(p);
    try {
      x(a, await It.people()), Lc(o);
    } catch (H) {
      v(H);
    }
    e(a)?.matching && (p = setTimeout(S, 1200));
  }
  async function m(H) {
    if (e(s)) return !1;
    x(s, !0), x(r, "");
    try {
      const { person: he } = await It.name(H);
      return await S(), H.action === "rename" && _(he, !0), !0;
    } catch (he) {
      return v(he), !1;
    } finally {
      x(s, !1);
    }
  }
  function _(H, he = !1) {
    const Q = H ? `/people?who=${H}` : "/people";
    he ? history.replaceState(null, "", Q) : history.pushState(null, "", Q), x(l, H, !0), scrollTo(0, 0);
  }
  cn(() => (S(), () => clearTimeout(p))), zt(() => {
    document.title = e(u) ? `${e(u).name} · People` : "People";
  });
  var M = T_();
  kt("popstate", Vt, () => x(l, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var y = Ke(M);
  Ao(y, { title: "People" });
  var E = g(y, 2);
  bt(E, 21, () => e(a)?.people ?? [], (H) => H.id, (H, he) => {
    var Q = v_(), X = {};
    D(() => {
      X !== (X = e(he).name) && (Q.value = (Q.__value = e(he).name) ?? "");
    }), k(H, Q);
  });
  var P = g(E, 2), z = f(P);
  {
    var L = (H) => {
      var he = h_(), Q = f(he);
      D(() => F(Q, `That did not work: ${e(r) ?? ""}`)), k(H, he);
    };
    $(z, (H) => {
      e(r) && H(L);
    });
  }
  var B = g(z, 2);
  {
    var q = (H) => {
      var he = g_();
      k(H, he);
    };
    $(B, (H) => {
      e(a)?.failed && H(q);
    });
  }
  var Y = g(B, 2);
  {
    var R = (H) => {
      var he = Rn(), Q = Ke(he);
      {
        var X = (K) => {
          var ye = p_();
          k(K, ye);
        };
        $(Q, (K) => {
          e(r) || K(X);
        });
      }
      k(H, he);
    }, N = (H) => {
      var he = m_();
      k(H, he);
    }, I = (H) => {
      var he = b_(), Q = Ke(he), X = g(Q, 2);
      ws(X, () => e(u).id, (K) => {
        f_(K, {
          get person() {
            return e(u);
          },
          get people() {
            return e(a).people;
          },
          get version() {
            return e(o);
          },
          get busy() {
            return e(s);
          },
          onanswer: m,
          onfail: v
        });
      }), te("click", Q, () => _(null)), k(H, he);
    }, V = (H) => {
      var he = E_(), Q = Ke(he);
      {
        var X = (Z) => {
          var ie = k_();
          bt(ie, 21, () => e(a).people, (Fe) => Fe.id, (Fe, Ge) => {
            var Xe = x_(), Be = f(Xe);
            {
              var et = (ue) => {
                var Ee = __();
                D(() => fe(Ee, "src", `/f/${e(Ge).face ?? ""}`)), k(ue, Ee);
              }, rt = (ue) => {
                var Ee = w_();
                k(ue, Ee);
              };
              $(Be, (ue) => {
                e(Ge).face ? ue(et) : ue(rt, -1);
              });
            }
            var nt = g(Be, 2), ct = f(nt), wt = g(nt, 2), He = f(wt), Qe = g(wt, 2);
            {
              var de = (ue) => {
                var Ee = y_(), Re = f(Ee);
                D((lt) => F(Re, `${lt ?? ""} to check`), [() => gt(e(Ge).unsure)]), k(ue, Ee);
              };
              $(Qe, (ue) => {
                e(Ge).unsure && ue(de);
              });
            }
            D(
              (ue) => {
                F(ct, e(Ge).name), F(He, `${ue ?? ""} ${e(Ge).photos === 1 ? "photo" : "photos"}`);
              },
              [() => gt(e(Ge).photos)]
            ), te("click", Xe, () => _(e(Ge).id)), k(Fe, Xe);
          }), k(Z, ie);
        };
        $(Q, (Z) => {
          e(a).people.length && Z(X);
        });
      }
      var K = g(Q, 2), ye = f(K), ge = f(ye), ve = g(ye, 2), ce = f(ve);
      {
        var se = (Z) => {
          var ie = Wt("Finding more photos of the people you named…");
          k(Z, ie);
        }, xe = (Z) => {
          var ie = Wt();
          D((Fe) => F(ie, `${Fe ?? ""} ${e(d).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => gt(e(d).likely.length)]), k(Z, ie);
        }, ze = (Z) => {
          var ie = Wt("Everybody you seem to know has a name.");
          k(Z, ie);
        };
        $(ce, (Z) => {
          e(a).matching ? Z(se) : e(d).likely.length ? Z(xe, 1) : Z(ze, -1);
        });
      }
      var Me = g(ve, 2);
      bt(Me, 17, () => e(h).slice(0, e(i)), (Z) => Z.grp, (Z, ie) => {
        t_(Z, {
          get group() {
            return e(ie);
          },
          get busy() {
            return e(s);
          },
          onanswer: m,
          onfail: v
        });
      });
      var Ae = g(Me, 2), De = f(Ae);
      {
        var We = (Z) => {
          var ie = S_();
          te("click", ie, () => x(i, e(i) + dc)), k(Z, ie);
        };
        $(De, (Z) => {
          e(h).length > e(i) && Z(We);
        });
      }
      var pe = g(De, 2);
      {
        var Te = (Z) => {
          var ie = M_(), Fe = f(ie);
          D((Ge) => F(Fe, `Include ${Ge ?? ""} who look like strangers`), [() => gt(e(d).others.length)]), te("click", ie, () => x(c, !0)), k(Z, ie);
        };
        $(pe, (Z) => {
          e(d).others.length && !e(c) && Z(Te);
        });
      }
      D(() => F(ge, e(a).people.length ? "Who else is here" : "Who is here")), k(H, he);
    };
    $(Y, (H) => {
      e(a) === null ? H(R) : e(a).ready ? e(u) ? H(I, 2) : H(V, -1) : H(N, 1);
    });
  }
  k(t, M), Et();
}
Ct(["click"]);
Fv();
Il();
const R_ = { "/add": Ih, "/people": A_, "/out": Ub };
lf(R_[location.pathname] ?? wb, { target: document.getElementById("app") });
