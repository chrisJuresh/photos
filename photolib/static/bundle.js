var Po = Array.isArray, Qu = Array.prototype.indexOf, vo = Array.prototype.includes, zo = Array.from, $u = Object.defineProperty, Vr = Object.getOwnPropertyDescriptor, ed = Object.getOwnPropertyDescriptors, Mc = Object.prototype, td = Array.prototype, Pl = Object.getPrototypeOf, oi = Object.isExtensible;
function nd(t) {
  return typeof t == "function";
}
const Ft = () => {
};
function ad(t) {
  for (var n = 0; n < t.length; n++)
    t[n]();
}
function Ec() {
  var t, n, a = new Promise((r, s) => {
    t = r, n = s;
  });
  return { promise: a, resolve: t, reject: n };
}
function zl(t, n, a = !1) {
  return t === void 0 ? a ? (
    /** @type {() => V} */
    n()
  ) : (
    /** @type {V} */
    n
  ) : t;
}
function xr(t, n) {
  if (Array.isArray(t))
    return t;
  if (n === void 0 || !(Symbol.iterator in t))
    return Array.from(t);
  const a = [];
  for (const r of t)
    if (a.push(r), a.length === n) break;
  return a;
}
const Mn = 2, ts = 4, Co = 8, Tc = 1 << 24, aa = 16, sa = 32, Wa = 64, il = 128, ra = 512, bn = 1024, wn = 2048, ma = 4096, In = 8192, Xn = 16384, Rr = 32768, cl = 1 << 25, Ka = 65536, ho = 1 << 17, rd = 1 << 18, is = 1 << 19, sd = 1 << 20, Aa = 1 << 25, Tr = 65536, go = 1 << 21, Zr = 1 << 22, lr = 1 << 23, kr = Symbol("$state"), od = Symbol("legacy props"), ld = Symbol(""), Ac = Symbol("attributes"), ul = Symbol("class"), dl = Symbol("style"), fl = Symbol("text"), so = Symbol("form reset"), js = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), id = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function Rc(t) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function cd() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function ud(t, n, a) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function dd(t) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function fd() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function vd(t) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function hd() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function gd(t) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function pd() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function md() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function _d() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function bd() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const wd = 1, yd = 2, Pc = 4, xd = 8, kd = 16, Sd = 1, Md = 4, Ed = 8, Td = 16, Ad = 1, Rd = 2, Pd = 4, zc = 1, zd = 2, _n = Symbol("uninitialized"), Cd = "http://www.w3.org/1999/xhtml";
function Od() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Ld() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Nd() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function Cc(t) {
  return t === this.v;
}
function Id(t, n) {
  return t != t ? n == n : t !== n || t !== null && typeof t == "object" || typeof t == "function";
}
function Oc(t) {
  return !Id(t, this.v);
}
const Dd = [];
function li(t, n = !1, a = !1) {
  return oo(t, /* @__PURE__ */ new Map(), "", Dd, null, a);
}
function oo(t, n, a, r, s = null, o = !1) {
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
    if (Po(t)) {
      var i = (
        /** @type {Snapshot<any>} */
        Array(t.length)
      );
      n.set(t, i), s !== null && n.set(s, i);
      for (var c = 0; c < t.length; c += 1) {
        var u = t[c];
        c in t && (i[c] = oo(u, n, a, r, null, o));
      }
      return i;
    }
    if (Pl(t) === Mc) {
      i = {}, n.set(t, i), s !== null && n.set(s, i);
      for (var d of Object.keys(t))
        i[d] = oo(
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
      return oo(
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
let Rn = null;
function ns(t) {
  Rn = t;
}
function At(t, n = !1, a) {
  Rn = {
    p: Rn,
    i: !1,
    c: null,
    e: null,
    s: t,
    x: null,
    r: (
      /** @type {Effect} */
      Ot
    ),
    l: null
  };
}
function Rt(t) {
  var n = (
    /** @type {ComponentContext} */
    Rn
  ), a = n.e;
  if (a !== null) {
    n.e = null;
    for (var r of a)
      eu(r);
  }
  return t !== void 0 && (n.x = t), n.i = !0, Rn = n.p, t ?? /** @type {T} */
  {};
}
function Lc() {
  return !0;
}
let wr = [];
function Nc() {
  var t = wr;
  wr = [], ad(t);
}
function ha(t) {
  if (wr.length === 0 && !Ps) {
    var n = wr;
    queueMicrotask(() => {
      n === wr && Nc();
    });
  }
  wr.push(t);
}
function Fd() {
  for (; wr.length > 0; )
    Nc();
}
function Ic(t) {
  var n = Ot;
  if (n === null)
    return Dt.f |= lr, t;
  if ((n.f & Rr) === 0 && (n.f & ts) === 0)
    throw t;
  sr(t, n);
}
function sr(t, n) {
  if (!(n !== null && (n.f & Xn) !== 0)) {
    for (; n !== null; ) {
      if ((n.f & il) !== 0) {
        if ((n.f & Rr) === 0)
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
const jd = -7169;
function sn(t, n) {
  t.f = t.f & jd | n;
}
function Cl(t) {
  (t.f & ra) !== 0 || t.deps === null ? sn(t, bn) : sn(t, ma);
}
function Dc(t) {
  if (t !== null)
    for (const n of t)
      (n.f & Mn) === 0 || (n.f & Tr) === 0 || (n.f ^= Tr, Dc(
        /** @type {Derived} */
        n.deps
      ));
}
function Fc(t, n, a) {
  (t.f & wn) !== 0 ? n.add(t) : (t.f & ma) !== 0 && a.add(t), Dc(t.deps), sn(t, bn);
}
let Js = !1;
function Bd(t) {
  var n = Js;
  try {
    return Js = !1, [t(), Js];
  } finally {
    Js = n;
  }
}
function Ol(t, n) {
  {
    const a = document.body;
    t.autofocus = !0, ha(() => {
      document.activeElement === a && t.focus();
    });
  }
}
let ii = !1;
function Hd() {
  ii || (ii = !0, document.addEventListener(
    "reset",
    (t) => {
      Promise.resolve().then(() => {
        if (!t.defaultPrevented)
          for (
            const n of
            /**@type {HTMLFormElement} */
            t.target.elements
          )
            n[so]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function qd(t, n, a, r = !0) {
  r && a();
  for (var s of n)
    t.addEventListener(s, a);
  qs(() => {
    for (var o of n)
      t.removeEventListener(o, a);
  });
}
function za(t) {
  var n = Dt, a = Ot;
  oa(null), Pa(null);
  try {
    return t();
  } finally {
    oa(n), Pa(a);
  }
}
function Yd(t, n, a, r = a) {
  t.addEventListener(n, () => za(a));
  const s = (
    /** @type {any} */
    t[so]
  );
  s ? t[so] = () => {
    s(), r(!0);
  } : t[so] = () => r(!0), Hd();
}
function jc(t) {
  let n = 0, a = Ar(0), r;
  return () => {
    Dl() && (e(a), Oo(() => (n === 0 && (r = fn(() => t(() => zs(a)))), n += 1, () => {
      ha(() => {
        n -= 1, n === 0 && (r?.(), r = void 0, zs(a));
      });
    })));
  };
}
var Ud = Ka | is;
function Wd(t, n, a, r) {
  new Kd(t, n, a, r);
}
class Kd {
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
  #_ = jc(() => (this.#d = Ar(this.#g), () => {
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
        Ot
      );
      l.b = this, l.f |= il, r(o);
    }, this.parent = /** @type {Effect} */
    Ot.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#r = us(() => {
      this.#v();
    }, Ud);
  }
  #m() {
    try {
      this.#o = ta(() => this.#l(this.#e));
    } catch (n) {
      this.error(n);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(n) {
    const a = this.#t.failed, { reset: r, invoke_onerror: s } = this.#b(n);
    ha(s), a && (this.#i = ta(() => {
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
  #b(n) {
    var a = !1, r = !1;
    const s = () => {
      if (a) {
        Nd();
        return;
      }
      a = !0, r && bd(), this.#i !== null && Mr(this.#i, () => {
        this.#i = null;
      }), this.#h(() => {
        this.#v();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        r = !0, this.#t.onerror?.(n, s), r = !1;
      } catch (l) {
        sr(l, this.#r && this.#r.parent);
      }
    } };
  }
  #x() {
    const n = this.#t.pending;
    n && (this.is_pending = !0, this.#a = ta(() => n(this.#e)), ha(() => {
      var a = this.#s = document.createDocumentFragment(), r = qa();
      a.append(r), this.#o = this.#h(() => ta(() => this.#l(r))), this.#c === 0 && (this.#e.before(a), this.#s = null, Mr(
        /** @type {Effect} */
        this.#a,
        () => {
          this.#a = null;
        }
      ), this.#w(
        /** @type {Batch} */
        zt
      ));
    }));
  }
  #v() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#g = 0, this.#o = ta(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var n = this.#s = document.createDocumentFragment();
        jl(this.#o, n);
        const a = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#a = ta(() => a(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          zt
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
    Fc(n, this.#f, this.#p);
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
    var a = Ot, r = Dt, s = Rn;
    Pa(this.#r), oa(this.#r), ns(this.#r.ctx);
    try {
      return ir.ensure(), n();
    } catch (o) {
      return Ic(o), null;
    } finally {
      Pa(a), oa(r), ns(s);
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
    this.#c += n, this.#c === 0 && (this.#w(a), this.#a && Mr(this.#a, () => {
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
    this.#k(n, a), this.#g += n, !(!this.#d || this.#u) && (this.#u = !0, ha(() => {
      this.#u = !1, this.#d && as(this.#d, this.#g);
    }));
  }
  get_effect_pending() {
    return this.#_(), e(
      /** @type {Source<number>} */
      this.#d
    );
  }
  /** @param {unknown} error */
  error(n) {
    if (!this.#t.onerror && !this.#t.failed)
      throw n;
    zt?.is_fork ? (this.#o && zt.skip_effect(this.#o), this.#a && zt.skip_effect(this.#a), this.#i && zt.skip_effect(this.#i), zt.oncommit(() => {
      this.#S(n);
    })) : this.#S(n);
  }
  /**
   * @param {unknown} error
   */
  #S(n) {
    this.#o && (Yn(this.#o), this.#o = null), this.#a && (Yn(this.#a), this.#a = null), this.#i && (Yn(this.#i), this.#i = null);
    let a = this.#t.failed;
    const r = (s) => {
      const { reset: o, invoke_onerror: l } = this.#b(s);
      l(), a && (this.#i = this.#h(() => {
        try {
          return ta(() => {
            var i = (
              /** @type {Effect} */
              Ot
            );
            i.b = this, i.f |= il, a(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (i) {
          return sr(
            i,
            /** @type {Effect} */
            this.#r.parent
          ), null;
        }
      }));
    };
    ha(() => {
      var s;
      try {
        s = this.transform_error(n);
      } catch (o) {
        sr(o, this.#r && this.#r.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        r,
        /** @param {unknown} e */
        (o) => sr(o, this.#r && this.#r.parent)
      ) : r(s);
    });
  }
}
function Gd(t, n, a, r) {
  const s = Os;
  var o = t.filter((p) => !p.settled), l = n.map(s);
  if (a.length === 0 && o.length === 0) {
    r(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    Ot
  ), c = Xd(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((p) => p.promise)) : null;
  function d(p) {
    if ((i.f & Xn) === 0) {
      c();
      try {
        r([...l, ...p]);
      } catch (x) {
        sr(x, i);
      }
      po();
    }
  }
  var g = Bc();
  if (a.length === 0) {
    u.then(() => d([])).finally(g);
    return;
  }
  function v() {
    Promise.all(a.map((p) => /* @__PURE__ */ Vd(p))).then(d).catch((p) => sr(p, i)).finally(g);
  }
  u ? u.then(() => {
    c(), v(), po();
  }) : v();
}
function Xd() {
  var t = (
    /** @type {Effect} */
    Ot
  ), n = Dt, a = Rn, r = (
    /** @type {Batch} */
    zt
  );
  return function(o = !0) {
    Pa(t), oa(n), ns(a), o && (t.f & Xn) === 0 && (r?.activate(), r?.apply());
  };
}
function po(t = !0) {
  Pa(null), oa(null), ns(null), t && zt?.deactivate();
}
function Bc() {
  var t = (
    /** @type {Effect} */
    Ot
  ), n = t.b, a = (
    /** @type {Batch} */
    zt
  ), r = !!n?.is_rendered();
  return n?.update_pending_count(1, a), a.increment(r, t), () => {
    n?.update_pending_count(-1, a), a.decrement(r, t);
  };
}
// @__NO_SIDE_EFFECTS__
function Os(t) {
  var n = Mn | wn;
  return Ot !== null && (Ot.f |= is), {
    ctx: Rn,
    deps: null,
    effects: null,
    equals: Cc,
    f: n,
    fn: t,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      _n
    ),
    wv: 0,
    parent: Ot,
    ac: null
  };
}
const Ss = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Vd(t, n, a) {
  let r = (
    /** @type {Effect | null} */
    Ot
  );
  r === null && cd();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = Ar(
    /** @type {V} */
    _n
  ), l = !Dt, i = /* @__PURE__ */ new Set();
  return df(() => {
    var c = (
      /** @type {Effect} */
      Ot
    ), u = Ec();
    s = u.promise;
    try {
      Promise.resolve(t()).then(u.resolve, (p) => {
        p !== js && u.reject(p);
      }).finally(po);
    } catch (p) {
      u.reject(p), po();
    }
    var d = (
      /** @type {Batch} */
      zt
    );
    if (l) {
      if ((c.f & Rr) !== 0)
        var g = Bc();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        r.b?.is_rendered()
      )
        d.async_deriveds.get(c)?.reject(Ss);
      else
        for (const p of i.values())
          p.reject(Ss);
      i.add(u), d.async_deriveds.set(c, u);
    }
    const v = (p, x = void 0) => {
      g?.(), i.delete(u), x !== Ss && (d.activate(), x ? (o.f |= lr, as(o, x)) : ((o.f & lr) !== 0 && (o.f ^= lr), as(o, p)), d.deactivate());
    };
    u.promise.then(v, (p) => v(null, p || "unknown"));
  }), qs(() => {
    for (const c of i)
      c.reject(Ss);
  }), new Promise((c) => {
    function u(d) {
      function g() {
        d === s ? c(o) : u(s);
      }
      d.then(g, g);
    }
    u(s);
  });
}
// @__NO_SIDE_EFFECTS__
function Y(t) {
  const n = /* @__PURE__ */ Os(t);
  return su(n), n;
}
// @__NO_SIDE_EFFECTS__
function Bs(t) {
  const n = /* @__PURE__ */ Os(t);
  return n.equals = Oc, n;
}
function Zd(t) {
  var n = t.effects;
  if (n !== null) {
    t.effects = null;
    for (var a = 0; a < n.length; a += 1)
      Yn(
        /** @type {Effect} */
        n[a]
      );
  }
}
function Ll(t) {
  var n, a = Ot, r = t.parent;
  if (!Ga && r !== null && t.v !== _n && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (Xn | In)) !== 0)
    return Od(), t.v;
  Pa(r);
  try {
    t.f &= ~Tr, Zd(t), n = cu(t);
  } finally {
    Pa(a);
  }
  return n;
}
function Hc(t) {
  var n = Ll(t);
  if (!t.equals(n) && (t.wv = lu(), (!zt?.is_fork || t.deps === null) && (zt !== null ? (zt.capture(t, n, !0), vl?.capture(t, n, !0)) : t.v = n, t.deps === null))) {
    sn(t, bn);
    return;
  }
  Ga || (ga !== null ? (Dl() || zt?.is_fork) && ga.set(t, n) : Cl(t));
}
function Jd(t) {
  if (t.effects !== null)
    for (const n of t.effects)
      (n.teardown || n.ac) && (n.teardown?.(), n.ac !== null && za(() => {
        n.ac.abort(js), n.ac = null;
      }), n.fn !== null && (n.teardown = Ft), Ls(n, 0), Fl(n));
}
function qc(t) {
  if (t.effects !== null)
    for (const n of t.effects)
      n.teardown && n.fn !== null && rs(n);
}
let qo = null, jr = null, zt = null, vl = null, ga = null, hl = null, Ps = !1, Yo = !1, Kr = null, lo = null;
var ci = 0;
let Qd = 1;
class ir {
  id = Qd++;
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
    jr === null ? qo = jr = this : (jr.#t = this, this.#n = jr), jr = this;
  }
  #_() {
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
        sn(s, wn), a(s);
      for (s of r.m)
        sn(s, ma), a(s);
    }
    this.#p.add(n);
  }
  #m() {
    this.#e = !0, ci++ > 1e3 && (this.#h(), ef());
    for (const c of this.#c)
      this.#u.delete(c), sn(c, wn), this.schedule(c);
    for (const c of this.#u)
      sn(c, ma), this.schedule(c);
    const n = this.#s;
    this.#s = [], this.apply();
    var a = Kr = [], r = [], s = lo = [];
    for (const c of n)
      try {
        this.#y(c, a, r);
      } catch (u) {
        throw Wc(c), this.#_() || this.discard(), u;
      }
    if (zt = null, s.length > 0) {
      var o = ir.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (Kr = null, lo = null, this.#_()) {
      this.#v(r), this.#v(a);
      for (const [c, u] of this.#f)
        Uc(c, u);
      s.length > 0 && /** @type {unknown} */
      zt.#m();
      return;
    }
    const l = this.#b();
    if (l) {
      this.#v(r), this.#v(a), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const c of this.#l) c(this);
    this.#l.clear(), vl = this, ui(r), ui(a), vl = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      zt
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
    n.f ^= bn;
    for (var s = n.first; s !== null; ) {
      var o = s.f, l = (o & (sa | Wa)) !== 0, i = l && (o & bn) !== 0, c = i || (o & In) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= bn : (o & ts) !== 0 ? a.push(s) : Ys(s) && ((o & aa) !== 0 && this.#u.add(s), rs(s));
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
  #b() {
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
      if (s !== null && !((r.f & Mn) !== 0 && (r.f & (wn | ma)) === 0))
        for (const i of s) {
          var o = i.f;
          if ((o & Mn) !== 0)
            a(
              /** @type {Derived} */
              i
            );
          else {
            var l = (
              /** @type {Effect} */
              i
            );
            o & (Zr | aa) && !this.async_deriveds.has(l) && (this.#u.delete(l), sn(l, wn), this.schedule(l));
          }
        }
    };
    for (const r of this.current.keys())
      a(r);
    this.oncommit(() => n.discard()), n.#h(), zt = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #v(n) {
    for (var a = 0; a < n.length; a += 1)
      Fc(n[a], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(n, a, r = !1) {
    n.v !== _n && !this.previous.has(n) && this.previous.set(n, n.v), (n.f & lr) === 0 && (this.current.set(n, [a, r]), ga?.set(n, a)), this.is_fork || (n.v = a);
  }
  activate() {
    zt = this;
  }
  deactivate() {
    zt = null, ga = null;
  }
  flush() {
    try {
      Yo = !0, zt = this, this.#m();
    } finally {
      ci = 0, hl = null, Kr = null, lo = null, Yo = !1, zt = null, ga = null, Sr.clear();
    }
  }
  discard() {
    for (const n of this.#r) n(this);
    this.#r.clear();
    for (const n of this.async_deriveds.values())
      n.reject(Ss);
    this.#h(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(n) {
    this.#g.push(n);
  }
  #w() {
    for (let g = qo; g !== null; g = g.#t) {
      var n = g.id < this.id, a = [];
      for (const [v, [p, x]] of this.current) {
        if (g.current.has(v)) {
          var r = (
            /** @type {[any, boolean]} */
            g.current.get(v)[0]
          );
          if (n && p !== r)
            g.current.set(v, [p, x]);
          else
            continue;
        }
        a.push(v);
      }
      if (n)
        for (const [v, p] of this.async_deriveds) {
          const x = g.async_deriveds.get(v);
          x && p.promise.then(x.resolve).catch(x.reject);
        }
      var s = [...g.current.keys()].filter(
        (v) => !/** @type {[any, boolean]} */
        g.current.get(v)[1]
      );
      if (!(!g.#e || s.length === 0)) {
        var o = s.filter((v) => !this.current.has(v));
        if (o.length === 0)
          n && g.discard();
        else if (a.length > 0) {
          if (n)
            for (const v of this.#p)
              g.unskip_effect(v, (p) => {
                (p.f & (aa | Zr)) !== 0 ? g.schedule(p) : g.#v([p]);
              });
          g.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of a)
            Yc(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...g.current].filter(([v, p]) => {
            const x = this.current.get(v);
            return x ? x[0] !== p[0] || x[1] !== p[1] : !0;
          }).map(([v]) => v);
          if (u.length > 0)
            for (const v of this.#g)
              (v.f & (Xn | In | ho)) === 0 && Nl(v, u, i) && ((v.f & (Zr | aa)) !== 0 ? (sn(v, wn), g.schedule(v)) : g.#c.add(v));
          if (g.#s.length > 0 && !g.#d) {
            g.apply();
            for (var d of g.#s)
              g.#y(d, [], []);
            g.#s = [];
          }
          g.deactivate();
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
    this.#d || (this.#d = !0, ha(() => {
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
    return (this.#i ??= Ec()).promise;
  }
  static ensure() {
    if (zt === null) {
      const n = zt = new ir();
      !Yo && !Ps && ha(() => {
        n.#e || n.flush();
      });
    }
    return zt;
  }
  apply() {
    {
      ga = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(n) {
    if (hl = n, n.b?.is_pending && (n.f & (ts | Co | Tc)) !== 0 && (n.f & Rr) === 0) {
      n.b.defer_effect(n);
      return;
    }
    for (var a = n; a.parent !== null; ) {
      a = a.parent;
      var r = a.f;
      if (Kr !== null && a === Ot && (Dt === null || (Dt.f & Mn) === 0))
        return;
      if ((r & (Wa | sa)) !== 0) {
        if ((r & bn) === 0)
          return;
        a.f ^= bn;
      }
    }
    this.#s.push(a);
  }
  #h() {
    if (this.linked) {
      var n = this.#n, a = this.#t;
      n === null ? qo = a : n.#t = a, a === null ? jr = n : a.#n = n, this.linked = !1;
    }
  }
}
function $d(t) {
  var n = Ps;
  Ps = !0;
  try {
    for (var a; ; ) {
      if (Fd(), zt === null)
        return (
          /** @type {T} */
          a
        );
      zt.flush();
    }
  } finally {
    Ps = n;
  }
}
function ef() {
  try {
    hd();
  } catch (t) {
    sr(t, hl);
  }
}
let Ia = null;
function ui(t) {
  var n = t.length;
  if (n !== 0) {
    for (var a = 0; a < n; ) {
      var r = t[a++];
      if ((r.f & (Xn | In)) === 0 && Ys(r) && (Ia = /* @__PURE__ */ new Set(), rs(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && nu(r), Ia?.size > 0)) {
        Sr.clear();
        for (const s of Ia) {
          if ((s.f & (Xn | In)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            Ia.has(l) && (Ia.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (Xn | In)) === 0 && rs(c);
          }
        }
        Ia.clear();
      }
    }
    Ia = null;
  }
}
function Yc(t, n, a, r) {
  if (!a.has(t) && (a.add(t), t.reactions !== null))
    for (const s of t.reactions) {
      const o = s.f;
      (o & Mn) !== 0 ? Yc(
        /** @type {Derived} */
        s,
        n,
        a,
        r
      ) : (o & (Zr | aa)) !== 0 && (o & wn) === 0 && Nl(s, n, r) && (sn(s, wn), Il(
        /** @type {Effect} */
        s
      ));
    }
}
function Nl(t, n, a) {
  const r = a.get(t);
  if (r !== void 0) return r;
  if (t.deps !== null)
    for (const s of t.deps) {
      if (vo.call(n, s))
        return !0;
      if ((s.f & Mn) !== 0 && Nl(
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
function Il(t) {
  zt.schedule(t);
}
function Uc(t, n) {
  if (!((t.f & sa) !== 0 && (t.f & bn) !== 0)) {
    (t.f & wn) !== 0 ? n.d.push(t) : (t.f & ma) !== 0 && n.m.push(t), sn(t, bn);
    for (var a = t.first; a !== null; )
      Uc(a, n), a = a.next;
  }
}
function Wc(t) {
  sn(t, bn);
  for (var n = t.first; n !== null; )
    Wc(n), n = n.next;
}
let mo = /* @__PURE__ */ new Set();
const Sr = /* @__PURE__ */ new Map();
let Kc = !1;
function Ar(t, n) {
  var a = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: t,
    reactions: null,
    equals: Cc,
    rv: 0,
    wv: 0
  };
  return a;
}
// @__NO_SIDE_EFFECTS__
function $(t, n) {
  const a = Ar(t);
  return su(a), a;
}
// @__NO_SIDE_EFFECTS__
function tf(t, n = !1, a = !0) {
  const r = Ar(t);
  return n || (r.equals = Oc), r;
}
function _(t, n, a = !1) {
  Dt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!pa || (Dt.f & ho) !== 0) && Lc() && (Dt.f & (Mn | aa | Zr | ho)) !== 0 && (Ra === null || !Ra.has(t)) && _d();
  let r = a ? Nt(n) : n;
  return as(t, r, lo);
}
function as(t, n, a = null) {
  if (!t.equals(n)) {
    Sr.set(t, Ga ? n : t.v);
    var r = ir.ensure();
    if (r.capture(t, n), (t.f & Mn) !== 0) {
      const s = (
        /** @type {Derived} */
        t
      );
      (t.f & wn) !== 0 && Ll(s), ga === null && Cl(s);
    }
    t.wv = lu(), Xc(t, wn, a), Ot !== null && (Ot.f & bn) !== 0 && (Ot.f & (sa | Wa)) === 0 && ($n === null ? hf([t]) : $n.push(t)), !r.is_fork && mo.size > 0 && !Kc && nf();
  }
  return n;
}
function nf() {
  Kc = !1;
  for (const t of mo) {
    (t.f & bn) !== 0 && sn(t, ma);
    let n;
    try {
      n = Ys(t);
    } catch {
      n = !0;
    }
    n && rs(t);
  }
  mo.clear();
}
function Gc(t, n = 1) {
  var a = e(t), r = n === 1 ? a++ : a--;
  return _(t, a), r;
}
function zs(t) {
  _(t, t.v + 1);
}
function Xc(t, n, a) {
  var r = t.reactions;
  if (r !== null)
    for (var s = r.length, o = 0; o < s; o++) {
      var l = r[o], i = l.f, c = (i & wn) === 0;
      if (c && sn(l, n), (i & ho) !== 0)
        mo.add(
          /** @type {Effect} */
          l
        );
      else if ((i & Mn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        ga?.delete(u), (i & Tr) === 0 && (i & ra && (Ot === null || (Ot.f & go) === 0) && (l.f |= Tr), Xc(u, ma, a));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & aa) !== 0 && Ia !== null && Ia.add(d), a !== null ? a.push(d) : Il(d);
      }
    }
}
function Nt(t) {
  if (typeof t != "object" || t === null || kr in t)
    return t;
  const n = Pl(t);
  if (n !== Mc && n !== td)
    return t;
  var a = /* @__PURE__ */ new Map(), r = Po(t), s = /* @__PURE__ */ $(0), o = Er, l = (i) => {
    if (Er === o)
      return i();
    var c = Dt, u = Er;
    oa(null), vi(o);
    var d = i();
    return oa(c), vi(u), d;
  };
  return r && a.set("length", /* @__PURE__ */ $(
    /** @type {any[]} */
    t.length
  )), new Proxy(
    /** @type {any} */
    t,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && pd();
        var d = a.get(c);
        return d === void 0 ? l(() => {
          var g = /* @__PURE__ */ $(u.value);
          return a.set(c, g), g;
        }) : _(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = a.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ $(_n));
            a.set(c, d), zs(s);
          }
        } else
          _(u, _n), zs(s);
        return !0;
      },
      get(i, c, u) {
        if (c === kr)
          return t;
        var d = a.get(c), g = c in i;
        if (d === void 0 && (!g || Vr(i, c)?.writable) && (d = l(() => {
          var p = Nt(g ? i[c] : _n), x = /* @__PURE__ */ $(p);
          return x;
        }), a.set(c, d)), d !== void 0) {
          var v = e(d);
          return v === _n ? void 0 : v;
        }
        return Reflect.get(i, c, u);
      },
      getOwnPropertyDescriptor(i, c) {
        var u = Reflect.getOwnPropertyDescriptor(i, c);
        if (u && "value" in u) {
          var d = a.get(c);
          d && (u.value = e(d));
        } else if (u === void 0) {
          var g = a.get(c), v = g?.v;
          if (g !== void 0 && v !== _n)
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
        if (c === kr)
          return !0;
        var u = a.get(c), d = u !== void 0 && u.v !== _n || Reflect.has(i, c);
        if (u !== void 0 || Ot !== null && (!d || Vr(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var v = d ? Nt(i[c]) : _n, p = /* @__PURE__ */ $(v);
            return p;
          }), a.set(c, u));
          var g = e(u);
          if (g === _n)
            return !1;
        }
        return d;
      },
      set(i, c, u, d) {
        var g = a.get(c), v = c in i;
        if (r && c === "length")
          for (var p = u; p < /** @type {Source<number>} */
          g.v; p += 1) {
            var x = a.get(p + "");
            x !== void 0 ? _(x, _n) : p in i && (x = l(() => /* @__PURE__ */ $(_n)), a.set(p + "", x));
          }
        if (g === void 0)
          (!v || Vr(i, c)?.writable) && (g = l(() => /* @__PURE__ */ $(void 0)), _(g, Nt(u)), a.set(c, g));
        else {
          v = g.v !== _n;
          var m = l(() => Nt(u));
          _(g, m);
        }
        var w = Reflect.getOwnPropertyDescriptor(i, c);
        if (w?.set && w.set.call(d, u), !v) {
          if (r && typeof c == "string") {
            var k = (
              /** @type {Source<number>} */
              a.get("length")
            ), E = Number(c);
            Number.isInteger(E) && E >= k.v && _(k, E + 1);
          }
          zs(s);
        }
        return !0;
      },
      ownKeys(i) {
        e(s);
        var c = Reflect.ownKeys(i).filter((g) => {
          var v = a.get(g);
          return v === void 0 || v.v !== _n;
        });
        for (var [u, d] of a)
          d.v !== _n && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        md();
      }
    }
  );
}
function di(t) {
  try {
    if (t !== null && typeof t == "object" && kr in t)
      return t[kr];
  } catch {
  }
  return t;
}
function af(t, n) {
  return Object.is(di(t), di(n));
}
var Vt, Vc, Zc, Jc, Qc;
function rf() {
  if (Vt === void 0) {
    Vt = window, Vc = document, Zc = /Firefox/.test(navigator.userAgent);
    var t = Element.prototype, n = Node.prototype, a = Text.prototype;
    Jc = Vr(n, "firstChild").get, Qc = Vr(n, "nextSibling").get, oi(t) && (t[ul] = void 0, t[Ac] = null, t[dl] = void 0, t.__e = void 0), oi(a) && (a[fl] = void 0);
  }
}
function qa(t = "") {
  return document.createTextNode(t);
}
// @__NO_SIDE_EFFECTS__
function Da(t) {
  return (
    /** @type {TemplateNode | null} */
    Jc.call(t)
  );
}
// @__NO_SIDE_EFFECTS__
function Hs(t) {
  return (
    /** @type {TemplateNode | null} */
    Qc.call(t)
  );
}
function f(t, n) {
  return /* @__PURE__ */ Da(t);
}
function Qe(t, n = !1) {
  {
    var a = /* @__PURE__ */ Da(t);
    return a instanceof Comment && a.data === "" ? /* @__PURE__ */ Hs(a) : a;
  }
}
function h(t, n = 1, a = !1) {
  let r = t;
  for (; n--; )
    r = /** @type {TemplateNode} */
    /* @__PURE__ */ Hs(r);
  return r;
}
function sf(t) {
  t.textContent = "";
}
function $c() {
  return !1;
}
function of(t, n, a) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    a ? document.createElement(t, { is: a }) : document.createElement(t)
  );
}
function lf(t) {
  Ot === null && (Dt === null && vd(), fd()), Ga && dd();
}
function cf(t, n) {
  var a = n.last;
  a === null ? n.last = n.first = t : (a.next = t, t.prev = a, n.last = t);
}
function Xa(t, n) {
  var a = Ot;
  a !== null && (a.f & In) !== 0 && (t |= In);
  var r = {
    ctx: Rn,
    deps: null,
    nodes: null,
    f: t | wn | ra,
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
  zt?.register_created_effect(r);
  var s = r;
  if ((t & ts) !== 0)
    Kr !== null ? Kr.push(r) : ir.ensure().schedule(r);
  else if (n !== null) {
    try {
      rs(r);
    } catch (l) {
      throw Yn(r), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & is) === 0 && (s = s.first, (t & aa) !== 0 && (t & Ka) !== 0 && s !== null && (s.f |= Ka));
  }
  if (s !== null && (s.parent = a, a !== null && cf(s, a), Dt !== null && (Dt.f & Mn) !== 0 && (t & Wa) === 0)) {
    var o = (
      /** @type {Derived} */
      Dt
    );
    (o.effects ??= []).push(s);
  }
  return r;
}
function Dl() {
  return Dt !== null && !pa;
}
function qs(t) {
  const n = Xa(Co, null);
  return sn(n, bn), n.teardown = t, n;
}
function Ct(t) {
  lf();
  var n = (
    /** @type {Effect} */
    Ot.f
  ), a = !Dt && (n & sa) !== 0 && Rn !== null && !Rn.i;
  if (a) {
    var r = (
      /** @type {ComponentContext} */
      Rn
    );
    (r.e ??= []).push(t);
  } else
    return eu(t);
}
function eu(t) {
  return Xa(ts | sd, t);
}
function uf(t) {
  ir.ensure();
  const n = Xa(Wa | is, t);
  return (a = {}) => new Promise((r) => {
    a.outro ? Mr(n, () => {
      Yn(n), r(void 0);
    }) : (Yn(n), r(void 0));
  });
}
function cs(t) {
  return Xa(ts, t);
}
function df(t) {
  return Xa(Zr | is, t);
}
function Oo(t, n = 0) {
  return Xa(Co | n, t);
}
function F(t, n = [], a = [], r = []) {
  Gd(r, n, a, (s) => {
    Xa(Co, () => {
      t(...s.map(e));
    });
  });
}
function us(t, n = 0) {
  var a = Xa(aa | n, t);
  return a;
}
function ta(t) {
  return Xa(sa | is, t);
}
function tu(t) {
  var n = t.teardown;
  if (n !== null) {
    const a = Ga, r = Dt;
    fi(!0), oa(null);
    try {
      n.call(null);
    } finally {
      fi(a), oa(r);
    }
  }
}
function Fl(t, n = !1) {
  var a = t.first;
  for (t.first = t.last = null; a !== null; ) {
    const s = a.ac;
    s !== null && za(() => {
      s.abort(js);
    });
    var r = a.next;
    (a.f & Wa) !== 0 ? a.parent = null : Yn(a, n), a = r;
  }
}
function ff(t) {
  for (var n = t.first; n !== null; ) {
    var a = n.next;
    (n.f & sa) === 0 && Yn(n), n = a;
  }
}
function Yn(t, n = !0) {
  var a = !1;
  (n || (t.f & rd) !== 0) && t.nodes !== null && t.nodes.end !== null && (vf(
    t.nodes.start,
    /** @type {TemplateNode} */
    t.nodes.end
  ), a = !0), t.f |= cl, Fl(t, n && !a), Ls(t, 0);
  var r = t.nodes && t.nodes.t;
  if (r !== null)
    for (const o of r)
      o.stop();
  tu(t), t.f ^= cl, t.f |= Xn;
  var s = t.parent;
  s !== null && s.first !== null && nu(t), t.next = t.prev = t.teardown = t.ctx = t.deps = t.fn = t.nodes = t.ac = t.b = null;
}
function vf(t, n) {
  for (; t !== null; ) {
    var a = t === n ? null : /* @__PURE__ */ Hs(t);
    t.remove(), t = a;
  }
}
function nu(t) {
  var n = t.parent, a = t.prev, r = t.next;
  a !== null && (a.next = r), r !== null && (r.prev = a), n !== null && (n.first === t && (n.first = r), n.last === t && (n.last = a));
}
function Mr(t, n, a = !0) {
  var r = [];
  au(t, r, !0);
  var s = () => {
    a && Yn(t), n && n();
  }, o = r.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of r)
      i.out(l);
  } else
    s();
}
function au(t, n, a) {
  if ((t.f & In) === 0) {
    t.f ^= In;
    var r = t.nodes && t.nodes.t;
    if (r !== null)
      for (const i of r)
        (i.is_global || a) && n.push(i);
    for (var s = t.first; s !== null; ) {
      var o = s.next;
      if ((s.f & Wa) === 0) {
        var l = (s.f & Ka) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & sa) !== 0 && (t.f & aa) !== 0;
        au(s, n, l ? a : !1);
      }
      s = o;
    }
  }
}
function _o(t) {
  ru(t, !0);
}
function ru(t, n) {
  if ((t.f & In) !== 0) {
    t.f ^= In, (t.f & bn) === 0 && (sn(t, wn), ir.ensure().schedule(t));
    for (var a = t.first; a !== null; ) {
      var r = a.next, s = (a.f & Ka) !== 0 || (a.f & sa) !== 0;
      ru(a, s ? n : !1), a = r;
    }
    var o = t.nodes && t.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || n) && l.in();
  }
}
function jl(t, n) {
  if (t.nodes)
    for (var a = t.nodes.start, r = t.nodes.end; a !== null; ) {
      var s = a === r ? null : /* @__PURE__ */ Hs(a);
      n.append(a), a = s;
    }
}
let io = !1, Ga = !1;
function fi(t) {
  Ga = t;
}
let Dt = null, pa = !1;
function oa(t) {
  Dt = t;
}
let Ot = null;
function Pa(t) {
  Ot = t;
}
let Ra = null;
function su(t) {
  Dt !== null && (Ra ??= /* @__PURE__ */ new Set()).add(t);
}
let Hn = null, Gn = 0, $n = null;
function hf(t) {
  $n = t;
}
let ou = 1, yr = 0, Er = yr;
function vi(t) {
  Er = t;
}
function lu() {
  return ++ou;
}
function Ys(t) {
  var n = t.f;
  if ((n & wn) !== 0)
    return !0;
  if (n & Mn && (t.f &= ~Tr), (n & ma) !== 0) {
    for (var a = (
      /** @type {Value[]} */
      t.deps
    ), r = a.length, s = 0; s < r; s++) {
      var o = a[s];
      if (Ys(
        /** @type {Derived} */
        o
      ) && Hc(
        /** @type {Derived} */
        o
      ), o.wv > t.wv)
        return !0;
    }
    (n & ra) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    ga === null && sn(t, bn);
  }
  return !1;
}
function iu(t, n, a = !0) {
  var r = t.reactions;
  if (r !== null && !(Ra !== null && Ra.has(t)))
    for (var s = 0; s < r.length; s++) {
      var o = r[s];
      (o.f & Mn) !== 0 ? iu(
        /** @type {Derived} */
        o,
        n,
        !1
      ) : n === o && (a ? sn(o, wn) : (o.f & bn) !== 0 && sn(o, ma), Il(
        /** @type {Effect} */
        o
      ));
    }
}
function cu(t) {
  var n = Hn, a = Gn, r = $n, s = Dt, o = Ra, l = Rn, i = pa, c = Er, u = t.f;
  Hn = /** @type {null | Value[]} */
  null, Gn = 0, $n = null, Dt = (u & (sa | Wa)) === 0 ? t : null, Ra = null, ns(t.ctx), pa = !1, Er = ++yr, t.ac !== null && (za(() => {
    t.ac.abort(js);
  }), t.ac = null);
  try {
    t.f |= go;
    var d = (
      /** @type {Function} */
      t.fn
    ), g = d();
    t.f |= Rr;
    var v = t.deps, p = zt?.is_fork;
    if (Hn !== null) {
      var x;
      if (p || Ls(t, Gn), v !== null && Gn > 0)
        for (v.length = Gn + Hn.length, x = 0; x < Hn.length; x++)
          v[Gn + x] = Hn[x];
      else
        t.deps = v = Hn;
      if (Dl() && (t.f & ra) !== 0)
        for (x = Gn; x < v.length; x++)
          (v[x].reactions ??= []).push(t);
    } else !p && v !== null && Gn < v.length && (Ls(t, Gn), v.length = Gn);
    if (Lc() && $n !== null && !pa && v !== null && (t.f & (Mn | ma | wn)) === 0)
      for (x = 0; x < /** @type {Source[]} */
      $n.length; x++)
        iu(
          $n[x],
          /** @type {Effect} */
          t
        );
    if (s !== null && s !== t) {
      if (yr++, s.deps !== null)
        for (let m = 0; m < a; m += 1)
          s.deps[m].rv = yr;
      if (n !== null)
        for (const m of n)
          m.rv = yr;
      $n !== null && (r === null ? r = $n : r.push(.../** @type {Source[]} */
      $n));
    }
    return (t.f & lr) !== 0 && (t.f ^= lr), g;
  } catch (m) {
    return Ic(m);
  } finally {
    t.f ^= go, Hn = n, Gn = a, $n = r, Dt = s, Ra = o, ns(l), pa = i, Er = c;
  }
}
function gf(t, n) {
  let a = n.reactions;
  if (a !== null) {
    var r = Qu.call(a, t);
    if (r !== -1) {
      var s = a.length - 1;
      s === 0 ? a = n.reactions = null : (a[r] = a[s], a.pop());
    }
  }
  if (a === null && (n.f & Mn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (Hn === null || !vo.call(Hn, n))) {
    var o = (
      /** @type {Derived} */
      n
    );
    (o.f & ra) !== 0 && (o.f ^= ra, o.f &= ~Tr), o.v !== _n && Cl(o), o.ac !== null && za(() => {
      o.ac.abort(js), o.ac = null, sn(o, wn);
    }), Jd(o), Ls(o, 0);
  }
}
function Ls(t, n) {
  var a = t.deps;
  if (a !== null)
    for (var r = n; r < a.length; r++)
      gf(t, a[r]);
}
function rs(t) {
  var n = t.f;
  if ((n & Xn) === 0) {
    sn(t, bn);
    var a = Ot, r = io;
    Ot = t, io = (n & (sa | Wa)) === 0;
    try {
      (n & (aa | Tc)) !== 0 ? ff(t) : Fl(t), tu(t);
      var s = cu(t);
      t.teardown = typeof s == "function" ? s : null, t.wv = ou;
      var o;
    } finally {
      io = r, Ot = a;
    }
  }
}
async function cr() {
  await Promise.resolve(), $d();
}
function e(t) {
  var n = t.f, a = (n & Mn) !== 0;
  if (Dt !== null && !pa) {
    var r = Ot !== null && (Ot.f & Xn) !== 0;
    if (!r && (Ra === null || !Ra.has(t))) {
      var s = Dt.deps;
      if ((Dt.f & go) !== 0)
        t.rv < yr && (t.rv = yr, Hn === null && s !== null && s[Gn] === t ? Gn++ : Hn === null ? Hn = [t] : Hn.push(t));
      else {
        Dt.deps ??= [], vo.call(Dt.deps, t) || Dt.deps.push(t);
        var o = t.reactions;
        o === null ? t.reactions = [Dt] : vo.call(o, Dt) || o.push(Dt);
      }
    }
  }
  if (Ga && Sr.has(t))
    return Sr.get(t);
  if (a) {
    var l = (
      /** @type {Derived} */
      t
    );
    if (Ga) {
      var i = l.v;
      return ((l.f & bn) === 0 && l.reactions !== null || du(l)) && (i = Ll(l)), Sr.set(l, i), i;
    }
    var c = (l.f & ra) === 0 && !pa && Dt !== null && (io || (Dt.f & ra) !== 0), u = (l.f & Rr) === 0;
    Ys(l) && (c && (l.f |= ra), Hc(l)), c && !u && (qc(l), uu(l));
  }
  if (ga?.has(t))
    return ga.get(t);
  if ((t.f & lr) !== 0)
    throw t.v;
  return t.v;
}
function uu(t) {
  if (t.f |= ra, t.deps !== null)
    for (const n of t.deps)
      (n.reactions ??= []).push(t), (n.f & Mn) !== 0 && (n.f & ra) === 0 && (qc(
        /** @type {Derived} */
        n
      ), uu(
        /** @type {Derived} */
        n
      ));
}
function du(t) {
  if (t.v === _n) return !0;
  if (t.deps === null) return !1;
  for (const n of t.deps)
    if (Sr.has(n) || (n.f & Mn) !== 0 && du(
      /** @type {Derived} */
      n
    ))
      return !0;
  return !1;
}
function fn(t) {
  var n = pa;
  try {
    return pa = !0, t();
  } finally {
    pa = n;
  }
}
const pf = ["touchstart", "touchmove"];
function mf(t) {
  return pf.includes(t);
}
const Ms = Symbol("events"), fu = /* @__PURE__ */ new Set(), gl = /* @__PURE__ */ new Set();
function vu(t, n, a, r = {}) {
  function s(o) {
    if (r.capture || pl.call(n, o), !o.cancelBubble)
      return za(() => a?.call(this, o));
  }
  return t.startsWith("pointer") || t.startsWith("touch") || t === "wheel" ? ha(() => {
    n.addEventListener(t, s, r);
  }) : n.addEventListener(t, s, r), s;
}
function _f(t, n, a, r = {}) {
  var s = vu(n, t, a, r);
  return () => {
    t.removeEventListener(n, s, r);
  };
}
function St(t, n, a, r, s) {
  var o = { capture: r, passive: s }, l = vu(t, n, a, o);
  (n === document.body || // @ts-ignore
  n === window || // @ts-ignore
  n === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  n instanceof HTMLMediaElement) && qs(() => {
    n.removeEventListener(t, l, o);
  });
}
function V(t, n, a) {
  (n[Ms] ??= {})[t] = a;
}
function It(t) {
  for (var n = 0; n < t.length; n++)
    fu.add(t[n]);
  for (var a of gl)
    a(t);
}
let hi = null;
function pl(t) {
  var n = this, a = (
    /** @type {Node} */
    n.ownerDocument
  ), r = t.type, s = t.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || t.target
  );
  hi = t;
  var l = 0, i = hi === t && t[Ms];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (n === document || n === /** @type {any} */
    window)) {
      t[Ms] = n;
      return;
    }
    var u = s.indexOf(n);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || t.target, o !== n) {
    $u(t, "currentTarget", {
      configurable: !0,
      get() {
        return o || a;
      }
    });
    var d = Dt, g = Ot;
    oa(null), Pa(null);
    try {
      for (var v, p = []; o !== null && o !== n; ) {
        try {
          var x = o[Ms]?.[r];
          x != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          t.target === o) && x.call(o, t);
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
      t[Ms] = n, delete t.currentTarget, oa(d), Pa(g);
    }
  }
}
const bf = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (t) => t
  })
);
function wf(t) {
  return (
    /** @type {string} */
    bf?.createHTML(t) ?? t
  );
}
function hu(t) {
  var n = of("template");
  return n.innerHTML = wf(t.replaceAll("<!>", "<!---->")), n.content;
}
function ss(t, n) {
  var a = (
    /** @type {Effect} */
    Ot
  );
  a.nodes === null && (a.nodes = { start: t, end: n, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function T(t, n) {
  var a = (n & zc) !== 0, r = (n & zd) !== 0, s, o = !t.startsWith("<!>");
  return () => {
    s === void 0 && (s = hu(o ? t : "<!>" + t), a || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ Da(s)));
    var l = (
      /** @type {TemplateNode} */
      r || Zc ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (a) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Da(l)
      ), c = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      ss(i, c);
    } else
      ss(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function yf(t, n, a = "svg") {
  var r = !t.startsWith("<!>"), s = (n & zc) !== 0, o = `<${a}>${r ? t : "<!>" + t}</${a}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        hu(o)
      ), c = (
        /** @type {Element} */
        /* @__PURE__ */ Da(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ Da(c); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ Da(c)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ Da(c);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Da(u)
      ), g = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      ss(d, g);
    } else
      ss(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function Un(t, n) {
  return /* @__PURE__ */ yf(t, n, "svg");
}
function en(t = "") {
  {
    var n = qa(t + "");
    return ss(n, n), n;
  }
}
function qn() {
  var t = document.createDocumentFragment(), n = document.createComment(""), a = qa();
  return t.append(n, a), ss(n, a), t;
}
function y(t, n) {
  t !== null && t.before(
    /** @type {Node} */
    n
  );
}
let ml = !0;
function j(t, n) {
  var a = n == null ? "" : typeof n == "object" ? `${n}` : n;
  a !== /** @type {any} */
  (t[fl] ??= t.nodeValue) && (t[fl] = a, t.nodeValue = `${a}`);
}
function xf(t, n) {
  return kf(t, n);
}
const Qs = /* @__PURE__ */ new Map();
function kf(t, { target: n, anchor: a, props: r = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  rf();
  var c = void 0, u = uf(() => {
    var d = a ?? n.appendChild(qa());
    Wd(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (p) => {
        At({});
        var x = (
          /** @type {ComponentContext} */
          Rn
        );
        o && (x.c = o), s && (r.$$events = s), ml = l, c = t(p, r) || {}, ml = !0, Rt();
      },
      i
    );
    var g = /* @__PURE__ */ new Set(), v = (p) => {
      for (var x = 0; x < p.length; x++) {
        var m = p[x];
        if (!g.has(m)) {
          g.add(m);
          var w = mf(m);
          for (const z of [n, document]) {
            var k = Qs.get(z);
            k === void 0 && (k = /* @__PURE__ */ new Map(), Qs.set(z, k));
            var E = k.get(m);
            E === void 0 ? (z.addEventListener(m, pl, { passive: w }), k.set(m, 1)) : k.set(m, E + 1);
          }
        }
      }
    };
    return v(zo(fu)), gl.add(v), () => {
      for (var p of g)
        for (const w of [n, document]) {
          var x = (
            /** @type {Map<string, number>} */
            Qs.get(w)
          ), m = (
            /** @type {number} */
            x.get(p)
          );
          --m == 0 ? (w.removeEventListener(p, pl), x.delete(p), x.size === 0 && Qs.delete(w)) : x.set(p, m);
        }
      gl.delete(v), d !== a && d.parentNode?.removeChild(d);
    };
  });
  return Sf.set(c, u), c;
}
let Sf = /* @__PURE__ */ new WeakMap();
class Lo {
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
        _o(r), this.#l.delete(a);
      else {
        var s = this.#t.get(a);
        s && (_o(s.effect), this.#n.set(a, s.effect), this.#t.delete(a), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), r = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === n)
          break;
        const i = this.#t.get(l);
        i && (Yn(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#n) {
        if (o === a || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            jl(l, u), u.append(qa()), this.#t.set(o, { effect: l, fragment: u });
          } else
            Yn(l);
          this.#l.delete(o), this.#n.delete(o);
        };
        this.#r || !r ? (this.#l.add(o), Mr(l, i, !1)) : i();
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
      a.includes(r) || (Yn(s.effect), this.#t.delete(r));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(n, a) {
    var r = (
      /** @type {Batch} */
      zt
    ), s = $c();
    if (a && !this.#n.has(n) && !this.#t.has(n))
      if (s) {
        var o = document.createDocumentFragment(), l = qa();
        o.append(l), this.#t.set(n, {
          effect: ta(() => a(l)),
          fragment: o
        });
      } else
        this.#n.set(
          n,
          ta(() => a(this.anchor))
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
function X(t, n, a = !1) {
  var r = new Lo(t), s = a ? Ka : 0;
  function o(l, i) {
    r.ensure(l, i);
  }
  us(() => {
    var l = !1;
    n((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const Mf = Symbol("NaN");
function Ns(t, n, a) {
  var r = new Lo(t);
  us(() => {
    var s = n();
    s !== s && (s = /** @type {any} */
    Mf), r.ensure(s, a);
  });
}
function va(t, n) {
  return n;
}
function Ef(t, n, a) {
  for (var r = [], s = n.length, o, l = n.length, i = 0; i < s; i++) {
    let g = n[i];
    Mr(
      g,
      () => {
        if (o) {
          if (o.pending.delete(g), o.done.add(g), o.pending.size === 0) {
            var v = (
              /** @type {Set<EachOutroGroup>} */
              t.outrogroups
            );
            _l(t, zo(o.done)), v.delete(o), v.size === 0 && (t.outrogroups = null);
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
      sf(d), d.append(u), t.items.clear();
    }
    _l(t, n, !c);
  } else
    o = {
      pending: new Set(n),
      done: /* @__PURE__ */ new Set()
    }, (t.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function _l(t, n, a = !0) {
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
      o.f |= Aa;
      const l = document.createDocumentFragment();
      jl(o, l);
    } else
      Yn(n[s], a);
  }
}
var gi;
function bt(t, n, a, r, s, o = null) {
  var l = t, i = /* @__PURE__ */ new Map(), c = (n & Pc) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      t
    );
    l = u.appendChild(qa());
  }
  var d = null, g = /* @__PURE__ */ Bs(() => {
    var z = a();
    return (
      /** @type {V[]} */
      Po(z) ? z : z == null ? [] : zo(z)
    );
  }), v, p = /* @__PURE__ */ new Map(), x = !0;
  function m(z) {
    (E.effect.f & Xn) === 0 && (E.pending.delete(z), E.fallback = d, Tf(E, v, l, n, r), d !== null && (v.length === 0 ? (d.f & Aa) === 0 ? _o(d) : (d.f ^= Aa, Es(d, null, l)) : Mr(d, () => {
      d = null;
    })));
  }
  function w(z) {
    E.pending.delete(z);
  }
  var k = us(() => {
    v = /** @type {V[]} */
    e(g);
    for (var z = v.length, O = /* @__PURE__ */ new Set(), H = (
      /** @type {Batch} */
      zt
    ), R = $c(), P = 0; P < z; P += 1) {
      var L = v[P], I = r(L, P), S = x ? null : i.get(I);
      S ? (S.v && as(S.v, L), S.i && as(S.i, P), R && H.unskip_effect(S.e)) : (S = Af(
        i,
        x ? l : gi ??= qa(),
        L,
        I,
        P,
        s,
        n,
        a
      ), x || (S.e.f |= Aa), i.set(I, S)), O.add(I);
    }
    if (z === 0 && o && !d && (x ? d = ta(() => o(l)) : (d = ta(() => o(gi ??= qa())), d.f |= Aa)), z > O.size && ud(), !x)
      if (p.set(H, O), R) {
        for (const [N, q] of i)
          O.has(N) || H.skip_effect(q.e);
        H.oncommit(m), H.ondiscard(w);
      } else
        m(H);
    e(g);
  }), E = { effect: k, items: i, pending: p, outrogroups: null, fallback: d };
  x = !1;
}
function ws(t) {
  for (; t !== null && (t.f & sa) === 0; )
    t = t.next;
  return t;
}
function Tf(t, n, a, r, s) {
  var o = (r & xd) !== 0, l = n.length, i = t.items, c = ws(t.effect.first), u, d = null, g, v = [], p = [], x, m, w, k;
  if (o)
    for (k = 0; k < l; k += 1)
      x = n[k], m = s(x, k), w = /** @type {EachItem} */
      i.get(m).e, (w.f & Aa) === 0 && (w.nodes?.a?.measure(), (g ??= /* @__PURE__ */ new Set()).add(w));
  for (k = 0; k < l; k += 1) {
    if (x = n[k], m = s(x, k), w = /** @type {EachItem} */
    i.get(m).e, t.outrogroups !== null)
      for (const S of t.outrogroups)
        S.pending.delete(w), S.done.delete(w);
    if ((w.f & In) !== 0 && (_o(w), o && (w.nodes?.a?.unfix(), (g ??= /* @__PURE__ */ new Set()).delete(w))), (w.f & Aa) !== 0)
      if (w.f ^= Aa, w === c)
        Es(w, null, a);
      else {
        var E = d ? d.next : c;
        w === t.effect.last && (t.effect.last = w.prev), w.prev && (w.prev.next = w.next), w.next && (w.next.prev = w.prev), nr(t, d, w), nr(t, w, E), Es(w, E, a), d = w, v = [], p = [], c = ws(d.next);
        continue;
      }
    if (w !== c) {
      if (u !== void 0 && u.has(w)) {
        if (v.length < p.length) {
          var z = p[0], O;
          d = z.prev;
          var H = v[0], R = v[v.length - 1];
          for (O = 0; O < v.length; O += 1)
            Es(v[O], z, a);
          for (O = 0; O < p.length; O += 1)
            u.delete(p[O]);
          nr(t, H.prev, R.next), nr(t, d, H), nr(t, R, z), c = z, d = R, k -= 1, v = [], p = [];
        } else
          u.delete(w), Es(w, c, a), nr(t, w.prev, w.next), nr(t, w, d === null ? t.effect.first : d.next), nr(t, d, w), d = w;
        continue;
      }
      for (v = [], p = []; c !== null && c !== w; )
        (u ??= /* @__PURE__ */ new Set()).add(c), p.push(c), c = ws(c.next);
      if (c === null)
        continue;
    }
    (w.f & Aa) === 0 && v.push(w), d = w, c = ws(w.next);
  }
  if (t.outrogroups !== null) {
    for (const S of t.outrogroups)
      S.pending.size === 0 && (_l(t, zo(S.done)), t.outrogroups?.delete(S));
    t.outrogroups.size === 0 && (t.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var P = [];
    if (u !== void 0)
      for (w of u)
        (w.f & In) === 0 && P.push(w);
    for (; c !== null; )
      (c.f & In) === 0 && c !== t.fallback && P.push(c), c = ws(c.next);
    var L = P.length;
    if (L > 0) {
      var I = (r & Pc) !== 0 && l === 0 ? a : null;
      if (o) {
        for (k = 0; k < L; k += 1)
          P[k].nodes?.a?.measure();
        for (k = 0; k < L; k += 1)
          P[k].nodes?.a?.fix();
      }
      Ef(t, P, I);
    }
  }
  o && ha(() => {
    if (g !== void 0)
      for (w of g)
        w.nodes?.a?.apply();
  });
}
function Af(t, n, a, r, s, o, l, i) {
  var c = (l & wd) !== 0 ? (l & kd) === 0 ? /* @__PURE__ */ tf(a, !1, !1) : Ar(a) : null, u = (l & yd) !== 0 ? Ar(s) : null;
  return {
    v: c,
    i: u,
    e: ta(() => (o(n, c ?? a, u ?? s, i), () => {
      t.delete(r);
    }))
  };
}
function Es(t, n, a) {
  if (t.nodes)
    for (var r = t.nodes.start, s = t.nodes.end, o = n && (n.f & Aa) === 0 ? (
      /** @type {EffectNodes} */
      n.nodes.start
    ) : a; r !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Hs(r)
      );
      if (o.before(r), r === s)
        return;
      r = l;
    }
}
function nr(t, n, a) {
  n === null ? t.effect.first = a : n.next = a, a === null ? t.effect.last = n : a.prev = n;
}
function Us(t, n, ...a) {
  var r = new Lo(t);
  us(() => {
    const s = n() ?? null;
    r.ensure(s, s && ((o) => s(o, ...a)));
  }, Ka);
}
function Rf(t, n, a) {
  var r = new Lo(t);
  us(() => {
    var s = n() ?? null;
    r.ensure(s, s && ((o) => a(o, s)));
  }, Ka);
}
const Pf = () => performance.now(), Fa = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (t) => requestAnimationFrame(t)
  ),
  now: () => Pf(),
  tasks: /* @__PURE__ */ new Set()
};
function gu() {
  const t = Fa.now();
  Fa.tasks.forEach((n) => {
    n.c(t) || (Fa.tasks.delete(n), n.f());
  }), Fa.tasks.size !== 0 && Fa.tick(gu);
}
function zf(t) {
  let n;
  return Fa.tasks.size === 0 && Fa.tick(gu), {
    promise: new Promise((a) => {
      Fa.tasks.add(n = { c: t, f: a });
    }),
    abort() {
      Fa.tasks.delete(n);
    }
  };
}
function $s(t, n) {
  za(() => {
    t.dispatchEvent(new CustomEvent(n));
  });
}
function Cf(t) {
  if (t === "float") return "cssFloat";
  if (t === "offset") return "cssOffset";
  if (t.startsWith("--")) return t;
  const n = t.split("-");
  return n.length === 1 ? n[0] : n[0] + n.slice(1).map(
    /** @param {any} word */
    (a) => a[0].toUpperCase() + a.slice(1)
  ).join("");
}
function pi(t) {
  const n = {}, a = t.split(";");
  for (const r of a) {
    const [s, o] = r.split(":");
    if (!s || o === void 0) break;
    const l = Cf(s.trim());
    n[l] = o.trim();
  }
  return n;
}
const Of = (t) => t;
function Lf(t, n, a) {
  var r = (
    /** @type {Effect} */
    Ot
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
        i = bo(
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
        var { position: u, width: d, height: g } = getComputedStyle(t);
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
          }, v.position = "absolute", v.width = d, v.height = g;
          var p = t.getBoundingClientRect();
          if (o.left !== p.left || o.top !== p.top) {
            var x = `translate(${o.left - p.left}px, ${o.top - p.top}px)`;
            v.transform = v.transform ? `${v.transform} ${x}` : x;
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
function _a(t, n, a, r) {
  var s = (t & Ad) !== 0, o = (t & Rd) !== 0, l = s && o, i = (t & Pd) !== 0, c = l ? "both" : s ? "in" : "out", u, d = n.inert, g = n.style.overflow, v, p;
  function x() {
    return za(() => u ??= a()(n, r?.() ?? /** @type {P} */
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
      o || v?.abort(), v = bo(
        n,
        x(),
        p,
        1,
        () => {
          $s(n, "introstart");
        },
        () => {
          $s(n, "introend"), v?.abort(), v = u = void 0, n.style.overflow = g;
        }
      );
    },
    out(z) {
      if (!o) {
        z?.(), u = void 0;
        return;
      }
      n.inert = !0, p = bo(
        n,
        x(),
        v,
        0,
        () => {
          $s(n, "outrostart");
        },
        () => {
          $s(n, "outroend"), z?.();
        }
      );
    },
    stop: () => {
      v?.abort(), p?.abort();
    }
  }, w = (
    /** @type {Effect & { nodes: EffectNodes }} */
    Ot
  );
  if ((w.nodes.t ??= []).push(m), s && ml) {
    var k = i;
    if (!k) {
      for (var E = (
        /** @type {Effect | null} */
        w.parent
      ); E && (E.f & Ka) !== 0; )
        for (; (E = E.parent) && (E.f & aa) === 0; )
          ;
      k = !E || (E.f & Rr) !== 0;
    }
    k && cs(() => {
      fn(() => m.in());
    });
  }
}
function bo(t, n, a, r, s, o) {
  var l = r === 1;
  if (nd(n)) {
    var i, c = !1;
    return ha(() => {
      if (!c) {
        var k = n({ direction: l ? "in" : "out" });
        i = bo(t, k, a, r, s, o);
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
      abort: Ft,
      deactivate: Ft,
      reset: Ft,
      t: () => r
    };
  const { delay: u = 0, css: d, tick: g, easing: v = Of } = n;
  var p = [];
  if (l && a === void 0 && (g && g(0, 1), d)) {
    var x = pi(d(0, 1));
    p.push(x, x);
  }
  var m = () => 1 - r, w = t.animate(p, { duration: u, fill: "forwards" });
  return w.onfinish = () => {
    w.cancel(), s();
    var k = a?.t() ?? 1 - r;
    a?.abort();
    var E = r - k, z = (
      /** @type {number} */
      n.duration * Math.abs(E)
    ), O = [];
    if (z > 0) {
      var H = !1;
      if (d)
        for (var R = Math.ceil(z / 16.666666666666668), P = 0; P <= R; P += 1) {
          var L = k + E * v(P / R), I = pi(d(L, 1 - L));
          O.push(I), H ||= I.overflow === "hidden";
        }
      H && (t.style.overflow = "hidden"), m = () => {
        var S = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          w.currentTime
        );
        return k + E * v(S / z);
      }, g && zf(() => {
        if (w.playState !== "running") return !1;
        var S = m();
        return g(S, 1 - S), !0;
      });
    }
    w = t.animate(O, { duration: z, fill: "forwards" }), w.onfinish = () => {
      m = () => r, g?.(r, 1 - r), o();
    };
  }, {
    abort: () => {
      w && (w.cancel(), w.effect = null, w.onfinish = Ft);
    },
    deactivate: () => {
      o = Ft;
    },
    reset: () => {
      r === 0 && g?.(1, 0);
    },
    t: () => m()
  };
}
function hn(t, n, a) {
  cs(() => {
    var r = fn(() => n(t, a?.()) || {});
    if (r?.destroy)
      return () => (
        /** @type {Function} */
        r.destroy()
      );
  });
}
function pu(t) {
  var n, a, r = "";
  if (typeof t == "string" || typeof t == "number") r += t;
  else if (typeof t == "object") if (Array.isArray(t)) {
    var s = t.length;
    for (n = 0; n < s; n++) t[n] && (a = pu(t[n])) && (r && (r += " "), r += a);
  } else for (a in t) t[a] && (r && (r += " "), r += a);
  return r;
}
function Nf() {
  for (var t, n, a = 0, r = "", s = arguments.length; a < s; a++) (t = arguments[a]) && (n = pu(t)) && (r && (r += " "), r += n);
  return r;
}
function No(t) {
  return typeof t == "object" ? Nf(t) : t ?? "";
}
const mi = [...` 	
\r\f \v\uFEFF`];
function If(t, n, a) {
  var r = t == null ? "" : "" + t;
  if (n && (r = r ? r + " " + n : n), a) {
    for (var s of Object.keys(a))
      if (a[s])
        r = r ? r + " " + s : s;
      else if (r.length)
        for (var o = s.length, l = 0; (l = r.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || mi.includes(r[l - 1])) && (i === r.length || mi.includes(r[i])) ? r = (l === 0 ? "" : r.substring(0, l)) + r.substring(i + 1) : l = i;
        }
  }
  return r === "" ? null : r;
}
function _i(t, n = !1) {
  var a = n ? " !important;" : ";", r = "";
  for (var s of Object.keys(t)) {
    var o = t[s];
    o != null && o !== "" && (r += " " + s + ": " + o + a);
  }
  return r;
}
function Df(t, n) {
  if (n) {
    var a = "", r, s;
    return Array.isArray(n) ? (r = n[0], s = n[1]) : r = n, r && (a += _i(r)), s && (a += _i(s, !0)), a = a.trim(), a === "" ? null : a;
  }
  return String(t);
}
function Je(t, n, a, r, s, o) {
  var l = (
    /** @type {any} */
    t[ul]
  );
  if (l !== a || l === void 0) {
    var i = If(a, r, o);
    i == null ? t.removeAttribute("class") : n ? t.className = i : t.setAttribute("class", i), t[ul] = a;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && t.classList.toggle(c, u);
    }
  return o;
}
function Uo(t, n = {}, a, r) {
  for (var s in a) {
    var o = a[s];
    n[s] !== o && (a[s] == null ? t.style.removeProperty(s) : t.style.setProperty(s, o, r));
  }
}
function jt(t, n, a, r) {
  var s = (
    /** @type {any} */
    t[dl]
  );
  if (s !== n) {
    var o = Df(n, r);
    o == null ? t.removeAttribute("style") : t.style.cssText = o, t[dl] = n;
  } else r && (Array.isArray(r) ? (Uo(t, a?.[0], r[0]), Uo(t, a?.[1], r[1], "important")) : Uo(t, a, r));
  return r;
}
function Ts(t, n, a = !1) {
  if (t.multiple) {
    if (n == null)
      return;
    if (!Po(n))
      return Ld();
    for (var r of t.options)
      r.selected = n.includes(bi(r));
    return;
  }
  for (r of t.options) {
    var s = bi(r);
    if (af(s, n)) {
      r.selected = !0;
      return;
    }
  }
  (!a || n !== void 0) && (t.selectedIndex = -1);
}
function eo(t) {
  var n = new MutationObserver(() => {
    "__value" in t && Ts(t, t.__value);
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
  }), qs(() => {
    n.disconnect();
  });
}
function bi(t) {
  return "__value" in t ? t.__value : t.value;
}
const Ff = Symbol("is custom element"), jf = Symbol("is html"), Bf = id ? "progress" : "PROGRESS";
function ja(t, n) {
  var a = Bl(t);
  a.value === (a.value = // treat null and undefined the same for the initial value
  n ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  t.value === n && (n !== 0 || t.nodeName !== Bf) || (t.value = n ?? "");
}
function Hf(t, n) {
  var a = Bl(t);
  a.checked !== (a.checked = // treat null and undefined the same for the initial value
  n ?? void 0) && (t.checked = n);
}
function ue(t, n, a, r) {
  var s = Bl(t);
  s[n] !== (s[n] = a) && (n === "loading" && (t[ld] = a), a == null ? t.removeAttribute(n) : typeof a != "string" && qf(t).includes(n) ? t[n] = a : t.setAttribute(n, a));
}
function Bl(t) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    t[Ac] ??= {
      [Ff]: t.nodeName.includes("-"),
      [jf]: t.namespaceURI === Cd
    }
  );
}
var wi = /* @__PURE__ */ new Map();
function qf(t) {
  var n = t.getAttribute("is") || t.nodeName, a = wi.get(n);
  if (a) return a;
  wi.set(n, a = []);
  for (var r, s = t, o = Element.prototype; o !== s; ) {
    r = ed(s);
    for (var l in r)
      r[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && a.push(l);
    s = Pl(s);
  }
  return a;
}
function Is(t, n, a = n) {
  var r = /* @__PURE__ */ new WeakSet();
  Yd(t, "input", async (s) => {
    var o = s ? t.defaultValue : t.value;
    if (o = Wo(t) ? Ko(o) : o, a(o), zt !== null && r.add(zt), await cr(), o !== (o = n())) {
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
  fn(n) == null && t.value && (a(Wo(t) ? Ko(t.value) : t.value), zt !== null && r.add(zt)), Oo(() => {
    var s = n();
    if (t === document.activeElement) {
      var o = (
        /** @type {Batch} */
        zt
      );
      if (r.has(o))
        return;
    }
    Wo(t) && s === Ko(t.value) || t.type === "date" && !s && !t.value || s !== t.value && (t.value = s ?? "");
  });
}
function Wo(t) {
  var n = t.type;
  return n === "number" || n === "range";
}
function Ko(t) {
  return t === "" ? null : +t;
}
class Hl {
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
          Hl.entries.set(a.target, a);
          for (var r of this.#e.get(a.target) || [])
            r(a);
        }
      }
    ));
  }
}
var Yf = /* @__PURE__ */ new Hl({
  box: "border-box"
});
function ur(t, n, a) {
  var r = Yf.observe(t, () => a(t[n]));
  cs(() => (fn(() => a(t[n])), r));
}
function Go(t, n) {
  return t === n || t?.[kr] === n;
}
function Pn(t = {}, n, a, r) {
  var s = (
    /** @type {ComponentContext} */
    Rn.r
  ), o = (
    /** @type {Effect} */
    Ot
  );
  return cs(() => {
    var l, i;
    return Oo(() => {
      l = i, i = [], fn(() => {
        Go(a(...i), t) || (n(t, ...i), l && Go(a(...l), t) && n(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & cl; )
        c = c.parent;
      const u = () => {
        i && Go(a(...i), t) && n(null, ...i);
      }, d = c.teardown;
      c.teardown = () => {
        u(), d?.();
      };
    };
  }), t;
}
function Uf(t, n, a = n) {
  var r = t === "x", s = () => za(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), a(window[r ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  Oo(() => {
    var u = n();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), cs(s), qs(() => {
    removeEventListener("scroll", s);
  });
}
function mu(t, n) {
  qd(window, ["resize"], () => za(() => n(window[t])));
}
function ne(t, n, a, r) {
  var s = !0, o = (a & Ed) !== 0, l = (a & Td) !== 0, i = (
    /** @type {V} */
    r
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ Os(
    /** @type {() => V} */
    r
  ), e(u)) : (c && (c = !1, i = l ? fn(
    /** @type {() => V} */
    r
  ) : (
    /** @type {V} */
    r
  )), i);
  let g;
  if (o) {
    var v = kr in t || od in t;
    g = Vr(t, n)?.set ?? (v && n in t ? (O) => t[n] = O : void 0);
  }
  var p, x = !1;
  o ? [p, x] = Bd(() => (
    /** @type {V} */
    t[n]
  )) : p = /** @type {V} */
  t[n], p === void 0 && r !== void 0 && (p = d(), g && (gd(), g(p)));
  var m;
  if (m = () => {
    var O = (
      /** @type {V} */
      t[n]
    );
    return O === void 0 ? d() : (c = !0, O);
  }, (a & Md) === 0)
    return m;
  if (g) {
    var w = t.$$legacy;
    return (
      /** @type {() => V} */
      (function(O, H) {
        return arguments.length > 0 ? ((!H || w || x) && g(H ? m() : O), O) : m();
      })
    );
  }
  var k = !1, E = ((a & Sd) !== 0 ? Os : Bs)(() => (k = !1, m()));
  o && e(E);
  var z = (
    /** @type {Effect} */
    Ot
  );
  return (
    /** @type {() => V} */
    (function(O, H) {
      if (arguments.length > 0) {
        const R = H ? e(E) : o ? Nt(O) : O;
        return _(E, R), k = !0, i !== void 0 && (i = R), O;
      }
      return Ga && k || (z.f & Xn) !== 0 ? E.v : e(E);
    })
  );
}
function pn(t) {
  Rn === null && Rc(), Ct(() => {
    const n = fn(t);
    if (typeof n == "function") return (
      /** @type {() => void} */
      n
    );
  });
}
function Wf(t) {
  Rn === null && Rc(), pn(() => () => fn(t));
}
const Kf = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Kf);
const Jr = [768, 1536], _u = 0.9, on = globalThis.document?.documentElement.dataset.hosted !== void 0, yi = globalThis.document?.documentElement.dataset.hosted === "out", ql = /* @__PURE__ */ new Set();
function Gf(t = []) {
  for (const n of t) ql.add(n);
}
const Yl = (t, n) => `/${t}/${n}.webp${ql.has(n) ? "?hidden" : ""}`, Gr = (t, n = on) => n ? `/p/384/${t}` : Yl("t", t), xi = (t, n = on) => n ? `/p/160/${t}` : Yl("t", t), mr = (t) => Jr.find((n) => t * _u <= n) ?? Jr[Jr.length - 1], wo = (t, n = 1 / 0, a = on) => a ? `/p/${mr(n)}/${t}` : Yl(mr(n) === Jr[0] ? "m" : "d", t), Xf = (t) => t * _u > Jr[Jr.length - 1], Vf = (t, n = on) => n ? `/p/full/${t}` : `/x/${t}.avif${ql.has(t) ? "?hidden" : ""}`;
function Zf(t) {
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
async function Kn(t, n = {}) {
  const a = await fetch(t + Zf(n));
  if (a.status === 401 && location.replace("/login"), !a.ok) {
    const s = await a.json().catch(() => ({}));
    throw new Error(`${t} ${a.status}${s.error ? " (" + s.error + ")" : ""}`);
  }
  const r = await a.json();
  return Array.isArray(r.hidden) && Gf(r.hidden), r;
}
async function Ta(t, n) {
  const a = await fetch(t, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(n)
  });
  if (a.status === 204) return null;
  a.status === 401 && location.replace("/login");
  const r = await a.json().catch(() => ({}));
  if (!a.ok)
    throw new Error(`${t} ${a.status}${r.error ? " (" + r.error + ")" : ""}`);
  return r;
}
function ki(t) {
  return t ? {
    column: t.column,
    op: t.op,
    value: Array.isArray(t.value) ? t.value.join(",") : t.value,
    decision: t.decision
  } : {};
}
const Ht = {
  // --- reads
  photos: (t) => Kn("/api/photos", t),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => Kn("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (t) => Kn("/api/day", t),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (t, n) => Kn("/api/triage/counts", { ...ki(t), at: n }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => Kn("/api/triage/files"),
  screen: (t, n = {}) => Kn("/api/triage/screen", { name: t, ...n }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (t) => Kn("/api/triage/tree", { path: t }),
  page: (t, n, a = 500) => Kn("/api/triage/page", { ...ki(t), limit: a, ...n || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => Kn("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (t, n) => Ta("/api/triage/rules/add", { ...t, at: n }),
  deleteRule: (t) => Ta("/api/triage/rules/delete", { id: t }),
  moveRule: (t, n) => Ta("/api/triage/rules/move", { id: t, at: n }),
  override: (t, n) => Ta("/api/triage/override", { sha256: t, decision: n }),
  // Everybody named and the groups nobody has, one of them's faces, and the owner's answer.
  people: () => Kn("/api/people"),
  faces: (t) => Kn("/api/people/faces", t),
  name: (t) => Ta("/api/people", t),
  // What was triaged out, a page at a time, and which of it Claude may never look at.
  out: (t) => Kn("/api/out", t),
  hide: (t, n) => Ta("/api/out", { photos: t, hidden: n }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (t) => Ta("/api/stack", t),
  // The hosted site's: leave these photographs out of everything, or put them back.
  takeOut: (t, n) => Ta("/api/take-out", { photos: t, out: n }),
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
  revealPhoto: (t) => Ta("/api/reveal", { id: t }),
  revealOrigin: (t) => Ta("/api/reveal", { origin: t }),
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
  rebuildStatus: () => Kn("/api/triage/rebuild")
};
function Jf() {
  let t = 0, n = 0;
  return async function(r) {
    const s = ++t, o = await r();
    return s <= n ? { stale: !0, value: void 0 } : (n = s, { stale: !1, value: o });
  };
}
function bu(t, n) {
  let a = 0;
  const r = (...s) => {
    clearTimeout(a), a = setTimeout(() => t(...s), n);
  };
  return r.cancel = () => clearTimeout(a), r.now = (...s) => {
    clearTimeout(a), t(...s);
  }, r;
}
const Si = ["B", "KB", "MB", "GB", "TB"];
function Vn(t) {
  let n = Number(t) || 0, a = 0;
  for (; n >= 1e3 && a < Si.length - 1; )
    n /= 1e3, a++;
  return `${n < 10 && a > 0 ? n.toFixed(2) : Math.round(n).toLocaleString()} ${Si[a]}`;
}
function pt(t) {
  return (Number(t) || 0).toLocaleString();
}
const [Qf, $f] = (
  /** @type {const} */
  ["long", "short"].map(
    (t) => new Intl.DateTimeFormat(void 0, { weekday: t, day: "numeric", month: t, year: "numeric" })
  )
);
function Ya(t, n = "long") {
  return (n === "long" ? Qf : $f).format(Io(t));
}
const ev = new Intl.DateTimeFormat(void 0, { month: "long" }), Ul = new Intl.DateTimeFormat(void 0, { month: "short" }), tv = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), wu = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function Io(t) {
  const [n, a, r] = t.split("-").map(Number);
  return new Date(n, a - 1, r);
}
function nv(t) {
  return t ? { name: Ul.format(Io(t)), year: t.slice(0, 4) } : { name: "No date", year: "" };
}
function av(t, n) {
  if (!t) return { month: "No date", year: "", date: "", weekday: "" };
  const a = Io(t);
  return {
    month: Ul.format(a),
    year: n ? t.slice(0, 4) : "",
    date: String(a.getDate()),
    weekday: wu.format(a)
  };
}
function rv(t, n, a) {
  if (!t) return [["No date", ""]];
  const r = Io(t), s = t.slice(0, 4), o = tv.format(r), l = wu.format(r);
  return n && a >= 164 ? [[(a >= 202 ? ev : Ul).format(r), s], [String(r.getDate()), l]] : a < 112 ? [[o, ""]] : [[o, n ? s : l]];
}
const Wl = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], yu = "photos.days";
function sv() {
  const t = localStorage.getItem(yu);
  return Wl.some(({ value: n }) => n === t) ? t : "above";
}
function ov(t) {
  return localStorage.setItem(yu, t), t;
}
async function La(t, n) {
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
const Mi = 2e3, ea = {
  status: () => La(""),
  drives: () => La("/drives"),
  shots: () => La("/shots"),
  pick: () => La("/pick", {}),
  scan: (t) => La("/scan", t === void 0 ? {} : { source: t }),
  add: () => La("/add", {}),
  stop: () => La("/stop", {}),
  drop: () => La("/drop", {}),
  choose: async (t, n) => {
    for (let a = 0; a < n.length; a += Mi)
      await La("/choose", { [t]: n.slice(a, a + Mi) });
  }
}, bl = (t) => `/api/import/t/${t.s}.webp`, lv = (t) => `/api/import/p/${t.s}.webp`, iv = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, yo = (t) => iv[t.hint], xu = (t) => t.t && t.sure ? t.t.slice(0, 10) : "", wl = (t) => t ? Ya(t) : "No reliable date";
function cv(t) {
  if (t == null) return "";
  if (t < 60) return "less than a minute left";
  const n = Math.round(t / 60);
  return n < 60 ? `about ${n} min left` : `about ${Math.floor(n / 60)} h ${n % 60} min left`;
}
function Do(t, n = 46) {
  if (t.length <= n) return t;
  const a = t.split("\\");
  let r = a.pop();
  for (; a.length > 1 && `${a[0]}\\…\\${a.at(-1)}\\${r}`.length <= n; )
    r = `${a.pop()}\\${r}`;
  return `${a[0]}\\…\\${r}`;
}
const yl = (t, n, a = n + "s") => `${pt(t)} ${t === 1 ? n : a}`, xl = (t, n) => [t && yl(t, "photo"), n && yl(n, "video")].filter(Boolean).join(" and "), kl = "http://www.w3.org/2000/svg", _r = {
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
}, Ba = {
  ..._r,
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
}, uv = [
  { dark: "tint", light: "tintLight", base: _r },
  { dark: "sheet", light: "sheetLight", base: Ba },
  { dark: "control", light: "controlLight", base: Ba },
  { dark: "ink", light: "inkLight", base: Ba },
  { dark: "tally", light: "tallyLight", base: Ba },
  { dark: "tallyInk", light: "tallyInkLight", base: Ba }
], Sl = /* @__PURE__ */ new Set();
let na = { ...Ba };
function dv() {
  return na;
}
function Xo(t) {
  na = hv(t), Kl();
  for (const n of Sl) n(na);
  return na;
}
function fv(t) {
  return Sl.add(t), () => Sl.delete(t);
}
function As(t, n) {
  const a = typeof t == "number" ? t : Number.parseFloat(t);
  return Number.isFinite(a) ? a : n;
}
function vv(t, n) {
  return !t || typeof t != "object" ? { ...n } : {
    r: Sn(As(t.r, n.r), 0, 255),
    g: Sn(As(t.g, n.g), 0, 255),
    b: Sn(As(t.b, n.b), 0, 255),
    a: Sn(As(t.a, n.a), 0, 1)
  };
}
function hv(t) {
  const n = t && typeof t == "object" ? t : {}, a = {};
  for (const [r, s] of Object.entries(Ba))
    typeof s == "boolean" ? a[r] = n[r] === void 0 ? s : !!n[r] : typeof s == "object" ? a[r] = vv(n[r], s) : a[r] = As(n[r], s);
  return a;
}
function Qn({ r: t, g: n, b: a, a: r }) {
  return `rgba(${Math.round(t)}, ${Math.round(n)}, ${Math.round(a)}, ${rn(r, 3)})`;
}
function rn(t, n = 2) {
  const a = 10 ** n;
  return Math.round(t * a) / a;
}
function Ei(t, n) {
  const a = 0.4 + Sn(t, 0, 100) / 100 * 5;
  return { width: a, blur: a * (1 - Sn(n, 0, 100) / 100) };
}
function Ti(t, n) {
  const a = (t - Math.PI / 4 + n.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (a > Math.PI * 1.5 && a < Math.PI * 3.5 || a < Math.PI * -0.5 ? Sn(n.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(a) * 0.5) * s * Math.max(n.glareFactor, 0) / 100;
  return Sn(o ** (0.1 + Sn(n.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const gv = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function pv(t, n, a) {
  const r = Sn(a.shapeRoundness, 2, 7), s = t / 2, o = n / 2, l = Math.min(a.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let p = 0; p <= u; p++) {
    const x = p / u * (Math.PI / 2);
    d.push([l * Math.cos(x) ** (2 / r), l * Math.sin(x) ** (2 / r)]);
  }
  const g = [], v = (p, x, m, w) => {
    let k = Math.atan2(p, -x);
    k < 0 && (k += Math.PI * 2);
    let E = Math.atan2(w, m);
    E < 0 && (E += Math.PI * 2);
    const z = rn(Ti(E, a), 3);
    g.push(`rgba(255, 255, 255, ${z}) ${rn(k / (Math.PI * 2) * 100, 2)}%`);
  };
  v(0, -o, 0, 1);
  for (const [p, x, m] of gv)
    for (let w = 0; w <= u; w++) {
      const [k, E] = d[m ? u - w : w];
      v(p * (i + k), x * (c + E), p * k ** (r - 1), -x * E ** (r - 1));
    }
  return g.push(`rgba(255, 255, 255, ${rn(Ti(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${g.join(", ")})`;
}
function Kl() {
  const t = na, n = document.documentElement.style, a = Ei(t.refFresnelRange, t.refFresnelHardness), r = Ei(t.glareRange, t.glareHardness);
  n.setProperty("--glass-blur", `${rn(t.blurRadius)}px`), n.setProperty("--glass-saturate", `${rn(Math.max(t.saturation, 0))}%`), n.setProperty("--glass-tint-dark", Qn(t.tint)), n.setProperty("--glass-tint-light", Qn(t.tintLight)), n.setProperty("--glass-tint-sheet-dark", Qn(t.sheet)), n.setProperty("--glass-tint-sheet-light", Qn(t.sheetLight)), n.setProperty("--glass-ctl-dark", Qn(t.control)), n.setProperty("--glass-ctl-light", Qn(t.controlLight)), n.setProperty("--glass-text-dark", Qn(t.ink)), n.setProperty("--glass-text-light", Qn(t.inkLight)), n.setProperty("--glass-tint-tally-dark", Qn(t.tally)), n.setProperty("--glass-tint-tally-light", Qn(t.tallyLight)), n.setProperty("--glass-text-tally-dark", Qn(t.tallyInk)), n.setProperty("--glass-text-tally-light", Qn(t.tallyInkLight)), n.setProperty("--glass-tally-h", `${rn(Math.max(t.tallyHeight, 0))}px`), n.setProperty("--header-top", `${rn(Math.max(t.headerTop, 0))}px`), n.setProperty("--header-side", `${rn(Math.max(t.headerSide, 0))}px`), n.setProperty("--page-top", `${rn(Math.max(t.pageTop, 0))}px`), n.setProperty(
    "--glass-shadow-geometry",
    `${rn(t.shadowX)}px ${rn(-t.shadowY)}px ${rn(t.shadowExpand)}px`
  ), n.setProperty(
    "--glass-shadow-alpha",
    String(rn(Sn(t.shadowFactor, 0, 100) / 100, 3))
  ), n.setProperty("--glass-radius", `${rn(t.shapeRadius, 1)}px`), n.setProperty("--glass-roundness", String(rn(Math.log2(Sn(t.shapeRoundness, 2, 7)), 3))), n.setProperty("--glass-fresnel-w", `${rn(a.width)}px`), n.setProperty("--glass-fresnel-blur", `${rn(a.blur)}px`), n.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${rn(Sn(t.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), n.setProperty("--glass-glare-w", `${rn(r.width)}px`), n.setProperty("--glass-glare-blur", `${rn(r.blur)}px`);
}
function Sn(t, n, a) {
  return t < n ? n : t > a ? a : t;
}
function mv(t, n, a, r, s, o) {
  const l = Math.abs(t) - a + s, i = Math.abs(n) - r + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const _v = 0.75;
function bv(t, n, a) {
  const r = t / 2, s = n / 2, o = Sn(a.shapeRoundness, 2, 7), l = Math.min(a.shapeRadius, Math.min(t, n) / 2), i = Math.max(1, Math.min(a.refThickness, Math.min(t, n) / 2.5)), c = Math.max(1.0001, a.refFactor), u = (v, p) => mv(v - r, p - s, r, s, l, o), d = 256, g = new Float32Array(d + 1);
  for (let v = 0; v <= d; v++) {
    const p = 1 - v / d, x = Math.asin(Sn(p * p, 0, 1)), m = Math.asin(Sn(Math.sin(x) / c, 0, 1));
    g[v] = Math.tan(x - m) * i;
  }
  return (v, p) => {
    const x = Math.max(-u(v, p), _v);
    if (x >= i) return null;
    const m = g[Math.round(x / i * d)];
    if (m === 0) return null;
    const w = 0.75, k = u(v + w, p) - u(v - w, p), E = u(v, p + w) - u(v, p - w), z = Math.hypot(k, E);
    if (z === 0) return null;
    const O = -m / z;
    return { dx: k * O, dy: E * O };
  };
}
function wv(t, n, a, r) {
  const s = Math.round(t * a), o = Math.round(n * a), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, g = new Float32Array(d), v = new Float32Array(d);
  let p = 0;
  for (let m = 0; m < o; m++)
    for (let w = 0; w < s; w++) {
      const k = r((w + 0.5) / a, (m + 0.5) / a);
      if (!k) continue;
      const E = m * s + w;
      g[E] = k.dx, v[E] = k.dy;
      const z = Math.hypot(k.dx, k.dy);
      z > p && (p = z);
    }
  const x = p > 0 ? 127 / p : 0;
  for (let m = 0; m < d; m++) {
    const w = m * 4;
    u[w] = 128 + Sn(Math.round(g[m] * x), -127, 127), u[w + 1] = 128 + Sn(Math.round(v[m] * x), -127, 127), u[w + 2] = 128, u[w + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: p * 2 };
}
const Vo = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function Zo(t, n, a) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${rn(t, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${n}" result="${a}"/>`;
}
const yv = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let Br = null, xv = 0;
function kv() {
  if (Br) return Br;
  const t = document.createElementNS(kl, "svg");
  return t.setAttribute("aria-hidden", "true"), t.setAttribute("width", "0"), t.setAttribute("height", "0"), t.classList.add("glass-defs"), Br = document.createElementNS(kl, "defs"), t.appendChild(Br), document.body.appendChild(t), Br.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${yv}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, Br;
}
function gn(t) {
  const n = `glass-refract-${++xv}`, a = document.createElementNS(kl, "filter");
  a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("filterUnits", "userSpaceOnUse"), kv().appendChild(a);
  let r = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  const g = matchMedia("(pointer: coarse)").matches;
  function v() {
    t.style.setProperty("--glass-pre", na.blurEdge ? "" : d), t.style.setProperty("--glass-post", na.blurEdge ? d : "");
  }
  function p() {
    const H = getComputedStyle(t), R = H.borderTopLeftRadius, P = Number.parseFloat(H.getPropertyValue("--glass-roundness"));
    return {
      ...na,
      shapeRadius: R.endsWith("px") ? Number.parseFloat(R) : na.shapeRadius,
      shapeRoundness: P ? 2 ** P : na.shapeRoundness
    };
  }
  function x() {
    r < 2 || s < 2 || t.style.setProperty("--glass-glare", pv(r, s, p()));
  }
  function m() {
    if (r < 2 || s < 2) return;
    const H = p(), R = wv(r, s, o, bv(r, s, H)), P = H.refDispersion * 2 / 100;
    a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(r)), a.setAttribute("height", String(s)), a.innerHTML = `<feImage x="0" y="0" width="${r}" height="${s}" preserveAspectRatio="none" href="${R.url}" result="map"/>` + Zo(R.scale * (1 + P), Vo[0], "r") + Zo(R.scale, Vo[1], "g") + Zo(R.scale * (1 - P), Vo[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', a.id = `${n}-${++l}`, d = `url(#${a.id})`, v();
    const L = getComputedStyle(t).backdropFilter.includes("url(");
    L || (d = "", v()), t.classList.toggle("bends", L), u = c.map((I) => na[I]).join(" ");
  }
  function w() {
    g || i || (i = requestAnimationFrame(() => {
      i = 0, m();
    }));
  }
  const k = new ResizeObserver(([H]) => {
    const R = H.borderBoxSize?.[0], P = R ? { w: Math.round(R.inlineSize), h: Math.round(R.blockSize) } : { w: Math.round(H.contentRect.width), h: Math.round(H.contentRect.height) };
    P.w === r && P.h === s || (r = P.w, s = P.h, x(), w());
  });
  k.observe(t);
  let E = null;
  function z() {
    E?.removeEventListener("change", z), o = devicePixelRatio, E = matchMedia(`(resolution: ${o}dppx)`), E.addEventListener("change", z), w();
  }
  z();
  const O = fv(() => {
    x(), c.map((H) => na[H]).join(" ") !== u ? w() : v();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), O(), k.disconnect(), E.removeEventListener("change", z), a.remove(), t.classList.remove("bends"), t.style.removeProperty("--glass-pre"), t.style.removeProperty("--glass-post"), t.style.removeProperty("--glass-glare");
    }
  };
}
var Sv = /* @__PURE__ */ T('<h2 class="svelte-6fjrsh"> </h2>'), Mv = /* @__PURE__ */ T("<section><!> <!></section>");
function Gl(t, n) {
  let a = ne(n, "title", 3, ""), r = ne(n, "middle", 3, !1);
  var s = Mv();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = Sv(), g = f(d);
      F(() => j(g, a())), y(u, d);
    };
    X(l, (u) => {
      a() && u(i);
    });
  }
  var c = h(l, 2);
  Us(c, () => n.children), hn(s, (u) => gn?.(u)), F(() => o = Je(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: r() })), y(t, s);
}
var Ev = /* @__PURE__ */ T('<span class="where svelte-7wjaef"> </span>'), Tv = /* @__PURE__ */ Un('<path d="m15 25 6.5 6.5L34 18"></path>'), Av = /* @__PURE__ */ Un('<path d="M24 14v13M24 33.5v.1"></path>'), Rv = /* @__PURE__ */ T(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), Pv = /* @__PURE__ */ T(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), zv = /* @__PURE__ */ T('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), Cv = /* @__PURE__ */ T('<li class="dim svelte-7wjaef"> </li>'), Ov = /* @__PURE__ */ T('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), Lv = /* @__PURE__ */ T('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), Nv = /* @__PURE__ */ T('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function Iv(t, n) {
  At(n, !0);
  const a = (i) => {
    var c = Ev(), u = f(c);
    F(
      (d) => {
        ue(c, "title", n.batch.source), j(u, d);
      },
      [() => Do(n.batch.source)]
    ), y(i, c);
  }, r = /* @__PURE__ */ Y(() => n.batch.summary), s = /* @__PURE__ */ Y(() => Object.values(e(r).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ Y(() => Object.keys(e(r).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ Y(() => [
    [
      "Added",
      xl(e(r).photos, e(r).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      e(r).bytes && Vn(e(r).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      e(r).discarded && pt(e(r).discarded)
    ],
    [
      "Already in the library",
      e(r).library && pt(e(r).library)
    ],
    [
      "Turned down before",
      e(r).turned_down && pt(e(r).turned_down)
    ],
    [
      "Repeats of another here",
      e(r).repeats && pt(e(r).repeats)
    ],
    [
      `Not photos or videos (${e(o)})`,
      e(s) && pt(e(s))
    ]
  ].filter((i) => i[1]));
  Gl(t, {
    middle: !0,
    children: (i, c) => {
      var u = Nv(), d = Qe(u);
      let g;
      var v = h(f(d));
      {
        var p = (L) => {
          var I = Tv();
          y(L, I);
        }, x = (L) => {
          var I = Av();
          y(L, I);
        };
        X(v, (L) => {
          e(r).complete ? L(p) : L(x, -1);
        });
      }
      var m = h(d, 2);
      {
        var w = (L) => {
          var I = Rv(), S = h(Qe(I), 2), N = h(f(S));
          a(N), y(L, I);
        }, k = (L) => {
          var I = Pv(), S = h(Qe(I), 2), N = f(S);
          a(N), y(L, I);
        }, E = (L) => {
          var I = Ov(), S = h(Qe(I), 2), N = f(S), q = h(N);
          a(q);
          var K = h(q), G = h(S, 2), ye = f(G);
          bt(ye, 17, () => e(r).problems, (oe) => oe.name + oe.why, (oe, be) => {
            var W = zv(), le = f(W), ae = f(le), Q = h(le, 2), Se = f(Q);
            F(() => {
              j(ae, e(be).name), j(Se, e(be).why);
            }), y(oe, W);
          });
          var se = h(ye, 2);
          {
            var ie = (oe) => {
              var be = Cv(), W = f(be);
              F((le) => j(W, `and ${le ?? ""} more`), [
                () => pt(e(r).problem_count - e(r).problems.length)
              ]), y(oe, be);
            };
            X(se, (oe) => {
              e(r).problem_count > e(r).problems.length && oe(ie);
            });
          }
          F(
            (oe) => {
              j(N, `${oe ?? ""} in `), j(K, ` ${e(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => yl(e(r).problem_count, "file")]
          ), y(L, I);
        };
        X(m, (L) => {
          e(r).complete ? L(w) : e(r).checked ? L(E, -1) : L(k, 1);
        });
      }
      var z = h(m, 2);
      bt(z, 21, () => e(l), ([L, I]) => L, (L, I) => {
        var S = /* @__PURE__ */ Y(() => xr(e(I), 2));
        let N = () => e(S)[0], q = () => e(S)[1];
        var K = Lv(), G = f(K), ye = f(G), se = h(G), ie = f(se);
        F(() => {
          j(ye, N()), j(ie, q());
        }), y(L, K);
      });
      var O = h(z, 2), H = f(O), R = h(H, 2), P = f(R);
      F(() => {
        g = Je(d, 0, "mark svelte-7wjaef", null, g, { bad: !e(r).complete }), j(P, e(r).photos || e(r).videos ? "See them in the library" : "Go to the library");
      }), V("click", H, function(...L) {
        n.onread?.apply(this, L);
      }), V("click", R, () => {
        n.onread(), location.assign("/");
      }), y(i, u);
    },
    $$slots: { default: !0 }
  }), Rt();
}
It(["click"]);
const Dv = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function Xl(t) {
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
  const o = ys(s), l = o.indexOf(n);
  let i;
  if (t.key === "Home") i = o[0];
  else if (t.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = Dv[t.key] ?? [];
    if (!c) return;
    const d = n.closest("[data-row]");
    if (d && c === "x") i = ys(d)[ys(d).indexOf(n) + u];
    else if (d) {
      const g = ys(d);
      i = o[o.indexOf(u > 0 ? g[g.length - 1] : g[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const g = [...a.querySelectorAll("[data-col]")], v = g[g.indexOf(s) + u], p = v ? ys(v) : [];
      i = p.find((x) => x.dataset.current === "true") ?? p[0];
    }
  }
  t.preventDefault(), i?.focus();
}
function ys(t) {
  return [...t.querySelectorAll("[data-item]:not(:disabled)")];
}
function xo(t, { duration: n = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : n,
    css: (r) => {
      const s = (1 - r) ** 3;
      return `opacity: ${r}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function ko(t, { duration: n = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : n,
    css: (r) => `opacity: ${r}; transform: translateY(${8 * (1 - r) ** 3}px)`
  };
}
var Fv = /* @__PURE__ */ T('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), jv = /* @__PURE__ */ T('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function Vl(t, n) {
  At(n, !0);
  let a = ne(n, "items", 19, () => []), r = ne(n, "onclose", 3, () => {
  }), s = /* @__PURE__ */ $(null), o = /* @__PURE__ */ $(0), l = /* @__PURE__ */ $(0);
  Ct(() => {
    _(o, Math.max(8, Math.min(n.x, document.documentElement.clientWidth - e(s).offsetWidth - 8)), !0), _(l, Math.max(8, Math.min(n.y, window.innerHeight - e(s).offsetHeight - 8)), !0);
  }), pn(() => {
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
  var c = jv();
  St("pointerdown", Vt, (d) => e(s) && !e(s).contains(d.target) && r()()), St("scroll", Vt, () => r()()), St("blur", Vt, () => r()()), St("keydown", Vt, (d) => (d.key === "Escape" || d.key === "Tab") && r()());
  let u;
  bt(c, 21, a, (d) => d.label, (d, g) => {
    var v = Fv(), p = f(v), x = f(p);
    F(() => j(x, e(g).label)), V("click", v, () => i(e(g))), y(d, v);
  }), Pn(c, (d) => _(s, d), () => e(s)), hn(c, (d) => gn?.(d)), F(() => u = jt(c, "", u, { left: `${e(o) ?? ""}px`, top: `${e(l) ?? ""}px` })), V("keydown", c, function(...d) {
    Xl?.apply(this, d);
  }), V("contextmenu", c, (d) => d.preventDefault()), _a(1, c, () => xo, () => ({ duration: 140 })), _a(2, c, () => xo, () => ({ duration: 90 })), y(t, c), Rt();
}
It(["keydown", "contextmenu", "click"]);
var Bv = /* @__PURE__ */ T('<button class="menu svelte-boz1c"> </button>'), Hv = /* @__PURE__ */ T('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function Jo(t, n) {
  At(n, !0);
  let a = ne(n, "no", 3, "Keep reviewing"), r = ne(n, "lasting", 3, !1), s = /* @__PURE__ */ $(void 0);
  Ct(() => {
    e(s).showModal(), e(s).querySelector(r() ? "footer button" : "footer button:last-child").focus();
  });
  var o = Hv(), l = f(o), i = f(l), c = f(i), u = h(i, 2);
  Us(u, () => n.children);
  var d = h(u, 2), g = f(d);
  {
    var v = (w) => {
      var k = Bv(), E = f(k);
      F(() => j(E, a())), V("click", k, function(...z) {
        n.onno?.apply(this, z);
      }), y(w, k);
    };
    X(g, (w) => {
      a() && w(v);
    });
  }
  var p = h(g, 2);
  let x;
  var m = f(p);
  hn(o, (w) => gn?.(w)), Pn(o, (w) => _(s, w), () => e(s)), F(() => {
    ue(o, "aria-label", n.title), j(c, n.title), x = Je(p, 1, "menu svelte-boz1c", null, x, { go: !r(), lasting: r() }), j(m, n.yes);
  }), St("cancel", o, (w) => {
    w.preventDefault(), n.onno();
  }), V("click", o, (w) => w.target === e(s) && n.onno()), V("keydown", o, (w) => w.stopPropagation()), V("click", p, function(...w) {
    n.onyes?.apply(this, w);
  }), y(t, o), Rt();
}
It(["click", "keydown"]);
const hr = 236, qv = 300, Xr = 6, co = 8, Ml = 12, Yv = 42, Ai = 58, ku = (t) => t.w && t.h ? Math.min(Math.max(t.w / t.h, 0.5), 2.4) : 1;
function Su(t) {
  const n = /* @__PURE__ */ new Map();
  return t.forEach((a, r) => {
    n.has(a.g) || n.set(a.g, { g: a.g, day: xu(a), items: [], twins: [] });
    const s = n.get(a.g);
    s.items.push({ index: r, w: a.w, h: a.h }), a.twin && !s.twins.some((o) => o.s === a.twin.s) && s.twins.push(a.twin);
  }), [...n.values()].map(({ twins: a, ...r }) => ({
    ...r,
    size: r.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...r.items, ...a.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function Uv(t, n) {
  const a = [];
  let r = 0, s = [];
  const o = () => {
    s.length && (r = Ri(a, s, r, n)), s = [];
  }, l = Su(t);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((g) => g.index ?? []));
    a.push({ day: i, top: r, height: Ai, indices: u }), r += Ai;
    for (const d of c) {
      const g = { unit: d, items: d.items, first: !0, last: !0 };
      if (gr([g], n) < hr * 0.8) {
        o();
        const x = [[]];
        for (const w of d.items)
          gr([{ unit: d, items: x.at(-1) }], n) <= hr && x.push([]), x.at(-1).push(w);
        const m = gr([{ unit: d, items: x[0] }], n);
        x.forEach((w, k) => {
          const E = k === x.length - 1;
          r = Ri(a, [{ unit: d, items: w, first: !k, last: E }], r, n, m);
        });
        continue;
      }
      const v = gr(s, n), p = gr([...s, g], n);
      s.length && p < hr && hr / p > v / hr && o(), s.push(g), gr(s, n) <= hr && o();
    }
    o();
  }
  return { rows: a, height: r };
}
const Qr = (t) => t.unit.items.length > 1;
function Mu(t, n) {
  return Qr(t) || Qr(n) ? Ml : Xr;
}
function gr(t, n) {
  let a = n, r = 0;
  return t.forEach((s, o) => {
    a -= Xr * (s.items.length - 1) + (Qr(s) ? co * 2 : 0), o && (a -= Mu(t[o - 1], s));
    for (const l of s.items) r += ku(l);
  }), r ? a / r : 1 / 0;
}
function Ri(t, n, a, r, s = 0) {
  const o = gr(n, r), l = s ? Math.min(o, s) : o <= qv ? o : hr, i = Math.round(l), c = n.some(Qr), { first: u, last: d } = n[0], g = c && u ? Yv : 0, v = d ? co : Xr;
  c && t.at(-1)?.panels?.length === 0 && (a += Ml - Xr);
  const p = [], x = [];
  let m = 0;
  n.forEach((k, E) => {
    E && (m += Mu(n[E - 1], k));
    const z = Math.round(m);
    if (Qr(k) && (m += co), k.items.forEach((O, H) => {
      H && (m += Xr);
      const R = Math.round(m);
      m += ku(O) * l, p.push({ index: O.index, twin: O.twin, x: R, y: g, w: Math.round(m) - R, h: i });
    }), Qr(k)) {
      m += co;
      const { g: O, size: H } = k.unit, R = s ? r : Math.round(m) - z;
      x.push({ g: O, size: H, x: z, w: R, h: g + i + v, label: u, last: d });
    }
  });
  const w = g + i + (c ? v : 0);
  return t.push({ top: a, height: w, tiles: p, panels: x }), a + w + (c ? d ? Ml : 0 : Xr);
}
function Wv(t, n, a) {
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
function Kv(t, n, a) {
  let r = n;
  for (; t[r]?.g === t[n].g; ) r += a;
  if (!t[r]) return n;
  for (; a < 0 && t[r - 1]?.g === t[r].g; ) r -= 1;
  return r;
}
function Qo(t) {
  return t.reduce((n, a) => (a.score ?? -1e9) > (n.score ?? -1e9) ? a : n);
}
const uo = {
  all: { label: "All", has: (t) => !t.old },
  alike: { label: "Look-alikes", has: (t, n) => !t.old && (n.get(t.g).length > 1 || t.twin) },
  check: { label: "Worth a check", has: (t) => !t.old && t.hint },
  discarded: { label: "Discarded", has: (t, n, a) => !t.old && !a[t.s] },
  old: { label: "Turned down before", has: (t) => t.old }
};
function Eu(t) {
  const n = /* @__PURE__ */ new Map();
  for (const a of t)
    n.has(a.g) ? n.get(a.g).push(a) : n.set(a.g, [a]);
  return n;
}
const Gv = (t) => t.map((n) => n.old ? { ...n, g: `old ${n.g}` } : n);
function Pi(t, n, a, r = Eu(n)) {
  const s = n.filter((l) => uo[t].has(l, r, a)), o = Su(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function Xv(t) {
  try {
    const n = atob(t), a = n.charCodeAt(0) | n.charCodeAt(1) << 8 | n.charCodeAt(2) << 16;
    if (n.length < 3) return null;
    const r = (a & 63) / 63, s = (a >> 6 & 63) / 31.5 - 1, o = (a >> 12 & 63) / 31.5 - 1, l = r - 2 / 3 * s, i = (3 * r - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function Zl(t) {
  try {
    const n = Uint8Array.from(atob(t), (q) => q.charCodeAt(0)), a = n[0] | n[1] << 8 | n[2] << 16, r = n[3] | n[4] << 8, s = (a & 63) / 63, o = (a >> 6 & 63) / 31.5 - 1, l = (a >> 12 & 63) / 31.5 - 1, i = (a >> 18 & 31) / 31, c = a >> 23, u = (r >> 3 & 63) / 63, d = (r >> 9 & 63) / 63, g = r >> 15, v = Math.max(3, g ? c ? 5 : 7 : r & 7), p = Math.max(3, g ? r & 7 : c ? 5 : 7);
    let x = c ? 6 : 5, m = 0;
    const w = (q, K, G) => {
      const ye = [];
      for (let se = 0; se < K; se++)
        for (let ie = se ? 0 : 1; ie * K < q * (K - se); ie++) {
          const oe = n[x + (m >> 1)] >> ((m++ & 1) << 2) & 15;
          ye.push((oe / 7.5 - 1) * G);
        }
      return ye;
    }, k = w(v, p, i), E = w(3, 3, u * 1.25), z = w(3, 3, d * 1.25), O = v / p, H = Math.max(1, Math.round(O > 1 ? 32 : 32 * O)), R = Math.max(1, Math.round(O > 1 ? 32 / O : 32)), P = document.createElement("canvas");
    P.width = H, P.height = R;
    const L = P.getContext("2d", { willReadFrequently: !0 }), I = L.createImageData(H, R), S = [], N = [];
    for (let q = 0, K = 0; q < R; q++)
      for (let G = 0; G < H; G++, K += 4) {
        let ye = s, se = o, ie = l;
        for (let le = 0; le < v; le++) S[le] = Math.cos(Math.PI / H * (G + 0.5) * le);
        for (let le = 0; le < p; le++) N[le] = Math.cos(Math.PI / R * (q + 0.5) * le);
        for (let le = 0, ae = 0; le < p; le++)
          for (let Q = le ? 0 : 1; Q * p < v * (p - le); Q++, ae++)
            ye += k[ae] * S[Q] * N[le] * 2;
        for (let le = 0, ae = 0; le < 3; le++)
          for (let Q = le ? 0 : 1; Q < 3 - le; Q++, ae++) {
            const Se = S[Q] * N[le] * 2;
            se += E[ae] * Se, ie += z[ae] * Se;
          }
        const oe = ye - 2 / 3 * se, be = (3 * ye - oe + ie) / 2, W = be - ie;
        I.data[K] = Math.max(0, Math.min(255, Math.round(255 * be))), I.data[K + 1] = Math.max(0, Math.min(255, Math.round(255 * W))), I.data[K + 2] = Math.max(0, Math.min(255, Math.round(255 * oe))), I.data[K + 3] = 255;
      }
    return L.putImageData(I, 0, 0), P.toDataURL();
  } catch {
    return null;
  }
}
var Vv = /* @__PURE__ */ T("<span> </span>"), Zv = /* @__PURE__ */ T('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), Jv = /* @__PURE__ */ T('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function Qv(t, n) {
  At(n, !0);
  const a = /* @__PURE__ */ Y(() => [
    n.best && "Best",
    yo(n.shot),
    n.shot.k === "video" && "Video",
    n.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var r = Jv();
  let s, o;
  var l = f(r), i = f(l), c = h(l, 2);
  bt(c, 20, () => e(a), (p) => p, (p, x) => {
    var m = Vv();
    let w;
    var k = f(m);
    F(
      (E) => {
        w = Je(m, 1, "svelte-1q5l86f", null, w, E), j(k, x);
      },
      [
        () => ({ best: x === "Best", hint: x === yo(n.shot) })
      ]
    ), y(p, m);
  });
  var u = h(c, 2), d = f(u);
  {
    var g = (p) => {
      var x = en("Discard");
      y(p, x);
    }, v = (p) => {
      var x = Zv(), m = Qe(x), w = f(m);
      F(() => j(w, n.shot.old ? "Turned down before" : "Discarded")), y(p, x);
    };
    X(d, (p) => {
      n.kept ? p(g) : p(v, -1);
    });
  }
  F(
    (p, x) => {
      s = Je(r, 1, "shot svelte-1q5l86f", null, s, { out: !n.kept, focused: n.focused }), ue(r, "data-shot", n.shot.s), ue(r, "data-at", n.box.index), o = jt(r, "", o, p), ue(l, "aria-label", n.shot.files[0]), ue(i, "src", x), ue(u, "title", n.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${n.box.x ?? ""}px`,
        top: `${n.box.y ?? ""}px`,
        width: `${n.box.w ?? ""}px`,
        height: `${n.box.h ?? ""}px`,
        "background-image": n.shot.th ? `url(${Zl(n.shot.th)})` : null
      }),
      () => bl(n.shot)
    ]
  ), V("contextmenu", r, function(...p) {
    n.onmenu?.apply(this, p);
  }), V("click", l, function(...p) {
    n.onopen?.apply(this, p);
  }), V("click", u, function(...p) {
    n.onflip?.apply(this, p);
  }), y(t, r), Rt();
}
It(["contextmenu", "click"]);
const Tu = "photos.theme", Au = "dark";
function Jl() {
  return document.documentElement.dataset.theme === "light" ? "light" : Au;
}
function $v() {
  const t = localStorage.getItem(Tu), n = t === "dark" || t === "light" ? t : Au;
  return document.documentElement.dataset.theme = n, n;
}
function Ql(t) {
  return document.documentElement.dataset.theme = t, localStorage.setItem(Tu, t), t;
}
var eh = /* @__PURE__ */ Un('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), th = /* @__PURE__ */ Un('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), nh = /* @__PURE__ */ T('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function El(t, n) {
  At(n, !0);
  let a = /* @__PURE__ */ $(Nt(Jl()));
  const r = /* @__PURE__ */ Y(() => e(a) === "dark" ? "White background" : "Black background");
  var s = nh(), o = f(s), l = f(o);
  {
    var i = (u) => {
      var d = eh();
      y(u, d);
    }, c = (u) => {
      var d = th();
      y(u, d);
    };
    X(l, (u) => {
      e(a) === "dark" ? u(i) : u(c, -1);
    });
  }
  F(() => {
    ue(s, "title", e(r)), ue(s, "aria-label", e(r));
  }), V("click", s, () => _(a, Ql(e(a) === "dark" ? "light" : "dark"), !0)), y(t, s), Rt();
}
It(["click"]);
var ah = /* @__PURE__ */ T('<h1 class="svelte-1i8pk67"> </h1>'), rh = /* @__PURE__ */ T('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Fo(t, n) {
  At(n, !0);
  let a = ne(n, "title", 3, "Add photos"), r = ne(n, "children", 3, void 0), s = ne(n, "wide", 3, !1), o = ne(n, "height", 15, 0);
  var l = rh();
  let i;
  var c = f(l), u = f(c), d = f(u), g = h(u, 2), v = f(g);
  {
    var p = (k) => {
      var E = qn(), z = Qe(E);
      Us(z, r), y(k, E);
    }, x = (k) => {
      var E = ah(), z = f(E);
      F(() => j(z, a())), y(k, E);
    };
    X(v, (k) => {
      r() ? k(p) : k(x, -1);
    });
  }
  var m = h(g, 2), w = f(m);
  El(w, {}), hn(c, (k) => gn?.(k)), cs(() => ur(c, "clientHeight", o)), F(() => i = Je(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), V("click", d, () => location.assign("/")), y(t, l), Rt();
}
It(["click"]);
var sh = /* @__PURE__ */ T('<span class="hint svelte-nogjv9"> </span>'), oh = /* @__PURE__ */ T('<img alt="" decoding="sync" draggable="false"/>'), lh = /* @__PURE__ */ T('<figcaption class="svelte-nogjv9">New</figcaption>'), ih = /* @__PURE__ */ T('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), ch = /* @__PURE__ */ T('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), uh = /* @__PURE__ */ T('<span class="best svelte-nogjv9">Best</span> ', 1), dh = /* @__PURE__ */ T('<span class="which svelte-nogjv9"><!> alike</span>'), fh = /* @__PURE__ */ T('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), vh = /* @__PURE__ */ T('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function hh(t, n) {
  At(n, !0);
  const a = 15, r = /* @__PURE__ */ Y(() => n.members[n.index]), s = /* @__PURE__ */ Y(() => e(r).twin ?? n.group.find((ce) => ce.twin)?.twin), o = /* @__PURE__ */ Y(() => {
    const ce = n.members.findIndex((Pe) => Pe.g === e(r).g), we = n.members.filter((Pe) => Pe.g === e(r).g).length, Ze = we > a ? n.index : ce + Math.floor((we - 1) / 2), ct = Math.max(0, Math.min(Ze - Math.floor(a / 2), n.members.length - a));
    return n.members.slice(ct, ct + a).map((Pe, Me) => ({ item: Pe, at: ct + Me }));
  }), l = /* @__PURE__ */ Y(() => n.members.map((ce, we) => ({ item: ce, at: we })).filter(({ item: ce, at: we }) => Math.abs(we - n.index) < 2 || ce.g === e(r).g && Math.abs(we - n.index) < 12));
  let i = /* @__PURE__ */ $(0), c = /* @__PURE__ */ $(0);
  function u(ce) {
    if (!ce.w || !ce.h) return { w: e(i), h: e(c) };
    const we = Math.min(e(i) / ce.w, e(c) / ce.h);
    return { w: Math.round(ce.w * we), h: Math.round(ce.h * we) };
  }
  let d = /* @__PURE__ */ $(null);
  Ct(() => {
    e(d).showModal(), e(d).focus();
  });
  let g = /* @__PURE__ */ $(null);
  Ct(() => {
    n.index, e(g)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var v = vh(), p = f(v), x = f(p), m = f(x), w = h(x, 2), k = f(w), E = h(w, 2);
  {
    var z = (ce) => {
      var we = sh(), Ze = f(we);
      F((ct) => j(Ze, ct), [() => yo(e(r))]), y(ce, we);
    }, O = /* @__PURE__ */ Y(() => yo(e(r)));
    X(E, (ce) => {
      e(O) && ce(z);
    });
  }
  var H = h(E, 4), R = f(H), P = h(H, 2);
  hn(P, (ce) => gn?.(ce));
  var L = h(p, 2), I = f(L);
  hn(I, (ce) => gn?.(ce));
  var S = h(I, 2);
  let N;
  var q = f(S);
  bt(q, 21, () => e(l), ({ item: ce, at: we }) => ce.s, (ce, we) => {
    let Ze = () => e(we).item, ct = () => e(we).at;
    const Pe = /* @__PURE__ */ Y(() => u(Ze()));
    var Me = oh();
    let Ve, Ke;
    F(
      (et, rt) => {
        ue(Me, "src", et), Ve = Je(Me, 1, "svelte-nogjv9", null, Ve, { now: ct() === n.index }), Ke = jt(Me, "", Ke, rt);
      },
      [
        () => lv(Ze()),
        () => ({
          width: `${e(Pe).w ?? ""}px`,
          height: `${e(Pe).h ?? ""}px`,
          "background-image": `url(${bl(Ze()) ?? ""})`
        })
      ]
    ), y(ce, Me);
  });
  var K = h(q, 2);
  {
    var G = (ce) => {
      var we = lh();
      y(ce, we);
    };
    X(K, (ce) => {
      e(s) && ce(G);
    });
  }
  var ye = h(S, 2);
  {
    var se = (ce) => {
      const we = /* @__PURE__ */ Y(() => u(e(s)));
      var Ze = ih(), ct = f(Ze), Pe = f(ct);
      let Me;
      var Ve = h(ct, 2), Ke = f(Ve);
      F(
        (et) => {
          ue(Pe, "src", `/d/${e(s).s ?? ""}.webp?now`), Me = jt(Pe, "", Me, {
            width: `${e(we).w ?? ""}px`,
            height: `${e(we).h ?? ""}px`
          }), j(Ke, `Already in your library${et ?? ""}`);
        },
        [
          () => e(s).t ? `, ${wl(e(s).t.slice(0, 10))}` : ""
        ]
      ), y(ce, Ze);
    };
    X(ye, (ce) => {
      e(s) && ce(se);
    });
  }
  var ie = h(ye, 2);
  hn(ie, (ce) => gn?.(ce));
  var oe = h(L, 2), be = f(oe);
  bt(be, 21, () => e(o), ({ item: ce, at: we }) => ce.s, (ce, we) => {
    let Ze = () => e(we).item, ct = () => e(we).at;
    var Pe = ch();
    let Me;
    var Ve = f(Pe);
    F(
      (Ke) => {
        Me = Je(Pe, 1, "small svelte-nogjv9", null, Me, {
          now: ct() === n.index,
          out: !n.kept[Ze().s],
          linked: ct() > 0 && n.members[ct() - 1].g === Ze().g
        }), ue(Pe, "aria-label", Ze().files[0]), ue(Ve, "src", Ke);
      },
      [() => bl(Ze())]
    ), V("click", Pe, () => n.ongo(ct() - n.index)), y(ce, Pe);
  }), Pn(be, (ce) => _(g, ce), () => e(g));
  var W = h(be, 2), le = f(W);
  {
    var ae = (ce) => {
      var we = dh(), Ze = f(we);
      {
        var ct = (Me) => {
          var Ve = uh(), Ke = h(Qe(Ve));
          F(() => j(Ke, ` of ${n.group.length ?? ""}`)), y(Me, Ve);
        }, Pe = (Me) => {
          var Ve = en();
          F((Ke) => j(Ve, `${Ke ?? ""} of ${n.group.length ?? ""}`), [() => n.group.indexOf(e(r)) + 1]), y(Me, Ve);
        };
        X(Ze, (Me) => {
          n.best ? Me(ct) : Me(Pe, -1);
        });
      }
      y(ce, we);
    };
    X(le, (ce) => {
      n.group.length > 1 && ce(ae);
    });
  }
  var Q = h(le, 2);
  let Se;
  var Ee = f(Q), _e = h(Q, 2), Ae = f(_e), Re = h(Ae), Ye = f(Re), fe = h(_e, 2);
  {
    var Ce = (ce) => {
      var we = fh();
      V("click", we, function(...Ze) {
        n.onbest?.apply(this, Ze);
      }), y(ce, we);
    };
    X(fe, (ce) => {
      n.group.length > 1 && ce(Ce);
    });
  }
  hn(W, (ce) => gn?.(ce)), Pn(v, (ce) => _(d, ce), () => e(d)), F(
    (ce, we, Ze, ct) => {
      ue(v, "aria-label", e(r).files[0]), j(m, ce), j(k, `${we ?? ""}${Ze ?? ""} · ${ct ?? ""}`), j(R, `${n.index + 1} of ${n.members.length ?? ""}`), I.disabled = n.index === 0, N = Je(S, 1, "svelte-nogjv9", null, N, { out: !n.kept[e(r).s] }), ie.disabled = n.index === n.members.length - 1, Se = Je(Q, 1, "state svelte-nogjv9", null, Se, { gone: !n.kept[e(r).s] }), j(Ee, n.kept[e(r).s] ? "Keeping" : "Discarded"), j(Ae, `${n.kept[e(r).s] ? "Discard" : "Keep"} `), j(Ye, n.kept[e(r).s] ? "X" : "K");
    },
    [
      () => wl(xu(e(r))),
      () => e(r).sure ? e(r).t.slice(11, 16) + " · " : "",
      () => e(r).files.join(" + "),
      () => Vn(e(r).bytes)
    ]
  ), St("cancel", v, (ce) => {
    ce.preventDefault(), n.onclose();
  }), St("wheel", v, (ce) => ce.preventDefault()), V("click", P, function(...ce) {
    n.onclose?.apply(this, ce);
  }), V("click", I, () => n.ongo(-1)), ur(q, "clientWidth", (ce) => _(i, ce)), ur(q, "clientHeight", (ce) => _(c, ce)), V("click", ie, () => n.ongo(1)), V("click", _e, function(...ce) {
    n.onflip?.apply(this, ce);
  }), y(t, v), Rt();
}
It(["click"]);
var gh = /* @__PURE__ */ T('<button> <span class="size svelte-1bn1j5r"> </span></button>'), ph = /* @__PURE__ */ T('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), mh = /* @__PURE__ */ T('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), _h = /* @__PURE__ */ T("<div><!></div>"), bh = /* @__PURE__ */ T('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), wh = /* @__PURE__ */ T('<div class="row svelte-1bn1j5r"><!> <!></div>'), yh = /* @__PURE__ */ T('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), xh = /* @__PURE__ */ T('<p class="empty svelte-1bn1j5r"> </p>'), kh = /* @__PURE__ */ T('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Sh = /* @__PURE__ */ T('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), zi = /* @__PURE__ */ T("<li> </li>"), Mh = /* @__PURE__ */ T('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), Eh = /* @__PURE__ */ T("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Th = /* @__PURE__ */ T('<kbd class="svelte-1bn1j5r"> </kbd>'), Ah = /* @__PURE__ */ T('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), Rh = /* @__PURE__ */ T('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), Ph = /* @__PURE__ */ T('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function zh(t, n) {
  At(n, !0);
  let a = ne(n, "error", 3, "");
  const r = 900;
  let s = /* @__PURE__ */ $([]), o = /* @__PURE__ */ $(Nt({})), l = /* @__PURE__ */ $(!1), i = /* @__PURE__ */ $(""), c = /* @__PURE__ */ $("all"), u = /* @__PURE__ */ $([]), d = /* @__PURE__ */ $(
    0
    // what a key acts on
  ), g = /* @__PURE__ */ $(
    !1
    // drawn round it once a key has been used
  ), v = !1, p = /* @__PURE__ */ $(!1), x = /* @__PURE__ */ $(
    ""
    // "add", "cancel" or "keys"
  ), m = /* @__PURE__ */ $([]), w = /* @__PURE__ */ $(
    null
    // `{x, y, shot}` under a right click
  ), k = /* @__PURE__ */ $(0), E = /* @__PURE__ */ $(0), z = /* @__PURE__ */ $(800), O = /* @__PURE__ */ $(56);
  const H = /* @__PURE__ */ Y(() => Eu(e(s))), R = /* @__PURE__ */ Y(() => new Set([...e(H).values()].filter((Z) => Z.length > 1).map((Z) => Qo(Z).s))), P = /* @__PURE__ */ Y(() => Uv(e(u), e(k))), L = /* @__PURE__ */ Y(() => e(P).rows.filter((Z) => Z.top + Z.height > e(E) - r && Z.top < e(E) + e(z) + r)), I = /* @__PURE__ */ Y(() => {
    const Z = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const re of e(s))
      e(o)[re.s] ? (Z.keeping += 1, Z.bytes += re.bytes, re.k === "video" && (Z.videos += 1)) : re.old || (Z.discarding += 1);
    return Z;
  }), S = /* @__PURE__ */ Y(() => xl(e(I).keeping - e(I).videos, e(I).videos)), N = /* @__PURE__ */ Y(() => Object.keys(uo).map((Z) => [
    Z,
    e(s).reduce((re, Le) => re + (uo[Z].has(Le, e(H), e(o)) ? 1 : 0), 0)
  ]));
  async function q() {
    try {
      _(s, Gv((await ea.shots()).shots)), _(o, Object.fromEntries(e(s).map((Z) => [Z.s, Z.keep])), !0), e(l) ? _(u, Pi(e(c), e(s), e(o))) : await se(G.view ?? e(c)), _(l, !0);
    } catch (Z) {
      _(i, Z.message, !0);
    }
  }
  const K = "photos.import.places";
  let G = {};
  const ye = () => {
    e(l) && (G = {
      ...G,
      of: n.batch.created_at,
      view: e(c),
      [e(c)]: scrollY
    }, sessionStorage.setItem(K, JSON.stringify(G)));
  };
  pn(() => {
    const Z = JSON.parse(sessionStorage.getItem(K) ?? "{}");
    Z.of === n.batch.created_at && (G = Z), q();
  });
  async function se(Z) {
    ye();
    const re = Z === e(c) && e(l) ? 0 : G[Z] ?? 0;
    _(c, Z, !0), _(u, Pi(Z, e(s), e(o), e(H))), _(d, 0), _(g, v = !1, !0), await cr(), scrollTo(0, re);
  }
  let ie = Promise.resolve();
  function oe(Z) {
    for (const [re, Le] of Z) e(o)[re] = Le;
    ie = ie.then(async () => {
      try {
        for (const re of [!0, !1]) {
          const Le = Z.filter((Ne) => Ne[1] === re).map((Ne) => Ne[0]);
          Le.length && await ea.choose(re ? "keep" : "discard", Le);
        }
        _(i, "");
      } catch (re) {
        await q(), _(i, `That was not saved. ${re.message}`);
      }
    });
  }
  function be(Z) {
    const re = Z.filter(([Le, Ne]) => e(o)[Le.s] !== Ne).map(([Le, Ne]) => [Le.s, Ne]);
    return re.length ? (_(m, [
      ...e(m),
      re.map(([Le, Ne]) => [Le, !Ne])
    ]), oe(re), !0) : !1;
  }
  function W() {
    const Z = e(m).at(-1);
    if (!Z) return;
    _(m, e(m).slice(0, -1)), oe(Z);
    const re = e(u).findIndex((Le) => Le.s === Z[0][0]);
    re >= 0 && Ee(re);
  }
  const le = (Z, re) => be(e(H).get(Z).map((Le) => [Le, re]));
  function ae(Z) {
    const re = Qo(e(H).get(Z));
    be(e(H).get(Z).map((Le) => [Le, Le === re])), e(p) && e(u).includes(re) && Ee(e(u).indexOf(re));
  }
  function Q(Z) {
    _(d, Z, !0), v = _(p, !0);
  }
  function Se(Z) {
    const re = [
      { label: "Open", run: () => Q(e(u).indexOf(Z)) },
      {
        label: e(o)[Z.s] ? "Discard" : "Keep",
        run: () => be([[Z, !e(o)[Z.s]]])
      }
    ];
    return e(H).get(Z.g).length < 2 ? re : [
      ...re,
      {
        label: "Keep only the best alike",
        run: () => ae(Z.g)
      },
      { label: "Keep all alike", run: () => le(Z.g, !0) },
      { label: "Discard all alike", run: () => le(Z.g, !1) }
    ];
  }
  async function Ee(Z) {
    _(d, Math.min(Math.max(Z, 0), e(u).length - 1), !0), _(g, v = !0, !0), e(
      p
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await cr();
    const re = _e(e(d));
    if (!re) return;
    const Le = e(O) + 30;
    re.top < scrollY ? scrollTo({ top: re.top - 12 }) : re.top + re.height + Le > scrollY + innerHeight - 90 && scrollTo({ top: re.top + re.height + Le - innerHeight + 90 });
  }
  const _e = (Z) => e(P).rows.find((re) => re.tiles?.some((Le) => Le.index === Z));
  function Ae() {
    const Z = _e(e(d)), re = Z && Z.top + e(O) + 30 - scrollY;
    return v && Z && re + Z.height > e(O) && re < innerHeight;
  }
  function Re(Z) {
    if (!Z.movementX && !Z.movementY) return;
    const re = Z.target.closest("[data-shot]");
    re && (_(d, Number(re.dataset.at), !0), v = !0, _(g, !1));
  }
  function Ye(Z) {
    if (e(x) || e(w) || !e(u).length || Z.altKey || Z.metaKey) return;
    const re = Z.key.length === 1 ? Z.key.toLowerCase() : Z.key, Le = e(u)[e(d)];
    if (Z.ctrlKey) {
      if (re !== "z") return;
      W();
    } else if (re === "Escape") _(p, !1);
    else if (re === "?") _(x, "keys");
    else if (re === "u") W();
    else {
      if ((re === "Enter" || re === " ") && Z.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (fe.has(re)) {
        if (!e(p) && !Ae()) Ee(ce());
        else if (e(p) && (re === "ArrowUp" || re === "ArrowDown"))
          Ee(Kv(e(u), e(d), re === "ArrowDown" ? 1 : -1));
        else if (re.startsWith("Arrow")) Ee(Wv(e(P).rows, e(d), re));
        else if (re === "Enter" || re === " ")
          _(p, !e(p)), _(g, !0);
        else if (re === "a") le(Le.g, !0);
        else if (re === "b") ae(Le.g);
        else if (re === "k") be([[Le, !0]]);
        else if ((re === "x" || re === "Delete") && Z.shiftKey) le(Le.g, !1);
        else if (re === "x" || re === "Delete") {
          const Ne = e(o)[Le.s];
          be([[Le, !Ne]]), Ne && e(p) && Ee(e(d) + 1);
        }
      } else return;
    }
    !e(p) && !Z.ctrlKey && re.length === 1 && _(g, v, !0), Z.preventDefault();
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
  function Ce(Z) {
    const re = Z.filter((Le) => e(u)[Le].k === "video").length;
    return xl(Z.length - re, re);
  }
  function ce() {
    return e(P).rows.find((re) => re.tiles?.some((Le) => Le.index !== void 0) && re.top >= scrollY)?.tiles.find((re) => re.index !== void 0).index ?? 0;
  }
  function we(Z) {
    const re = e(H).get(Z.g), Le = re.filter((at) => e(o)[at.s]), Ne = Z.size < re.length ? `${Z.size} of ${re.length} alike` : `${re.length} alike`;
    return {
      several: re.length > 1,
      says: re.length > 1 ? Ne : "Like one you have",
      twin: re.length > 1 && re.some((at) => at.twin) ? "and like one you have" : "",
      keeping: Le.length < re.length ? `keeping ${Le.length ? pt(Le.length) : "none"}` : "",
      best: Le.length === 1 && Le[0] === Qo(re),
      all: Le.length === re.length,
      none: !Le.length
    };
  }
  var Ze = Ph();
  St("keydown", Vt, Ye), St("pagehide", Vt, ye);
  var ct = Qe(Ze);
  Fo(ct, {
    wide: !0,
    get height() {
      return e(O);
    },
    set height(Z) {
      _(O, Z, !0);
    },
    children: (Z, re) => {
      var Le = qn(), Ne = Qe(Le);
      bt(Ne, 17, () => e(N), ([at, ht]) => at, (at, ht) => {
        var je = /* @__PURE__ */ Y(() => xr(e(ht), 2));
        let U = () => e(je)[0], pe = () => e(je)[1];
        var Fe = qn(), We = Qe(Fe);
        {
          var Ue = (te) => {
            var me = gh();
            let Be;
            var ve = f(me), Ie = h(ve), st = f(Ie);
            F(
              (De) => {
                Be = Je(me, 1, "menu", null, Be, { on: e(c) === U() }), ue(me, "aria-pressed", e(c) === U()), j(ve, `${uo[U()].label ?? ""} `), j(st, De);
              },
              [() => pt(pe())]
            ), V("click", me, () => se(U())), y(te, me);
          };
          X(We, (te) => {
            (pe() || U() === "all" || U() === e(c)) && te(Ue);
          });
        }
        y(at, Fe);
      }), y(Z, Le);
    },
    $$slots: { default: !0 }
  });
  var Pe = h(ct, 2);
  let Me;
  var Ve = f(Pe);
  let Ke;
  bt(Ve, 21, () => e(L), (Z) => Z.top, (Z, re) => {
    var Le = qn(), Ne = Qe(Le);
    {
      var at = (je) => {
        var U = wh();
        let pe;
        var Fe = f(U);
        bt(Fe, 17, () => e(re).panels, (Ue) => Ue.x, (Ue, te) => {
          var me = _h();
          let Be, ve;
          var Ie = f(me);
          {
            var st = (De) => {
              const $e = /* @__PURE__ */ Y(() => we(e(te)));
              var vt = mh(), gt = Qe(vt), dt = f(gt), ot = f(dt), xt = h(dt, 2);
              {
                var wt = (Tt) => {
                  var Et = en();
                  F((Pt) => j(Et, Pt), [
                    () => [e($e).twin, e($e).keeping].filter(Boolean).join(", ")
                  ]), y(Tt, Et);
                };
                X(xt, (Tt) => {
                  e(te).w > 480 && Tt(wt);
                });
              }
              var yt = h(gt, 2);
              {
                var _t = (Tt) => {
                  var Et = ph(), Pt = Qe(Et), ln = h(Pt, 2), Wt = h(ln, 2);
                  F(() => {
                    Pt.disabled = e($e).best, ln.disabled = e($e).all, Wt.disabled = e($e).none;
                  }), V("click", Pt, () => ae(e(te).g)), V("click", ln, () => le(e(te).g, !0)), V("click", Wt, () => le(e(te).g, !1)), y(Tt, Et);
                };
                X(yt, (Tt) => {
                  e($e).several && Tt(_t);
                });
              }
              F(() => j(ot, e($e).says)), y(De, vt);
            };
            X(Ie, (De) => {
              e(te).label && De(st);
            });
          }
          F(() => {
            Be = Je(me, 1, "panel svelte-1bn1j5r", null, Be, { first: e(te).label, last: e(te).last }), ve = jt(me, "", ve, {
              left: `${e(te).x ?? ""}px`,
              width: `${e(te).w ?? ""}px`,
              height: `${e(te).h ?? ""}px`
            });
          }), y(Ue, me);
        });
        var We = h(Fe, 2);
        bt(We, 17, () => e(re).tiles, (Ue) => Ue.twin ? `twin ${Ue.x}` : e(u)[Ue.index].s, (Ue, te) => {
          var me = qn(), Be = Qe(me);
          {
            var ve = (st) => {
              var De = bh();
              let $e;
              var vt = f(De);
              F(() => {
                $e = jt(De, "", $e, {
                  left: `${e(te).x ?? ""}px`,
                  top: `${e(te).y ?? ""}px`,
                  width: `${e(te).w ?? ""}px`,
                  height: `${e(te).h ?? ""}px`
                }), ue(vt, "src", `/t/${e(te).twin.s ?? ""}.webp?now`);
              }), y(st, De);
            }, Ie = (st) => {
              const De = /* @__PURE__ */ Y(() => e(u)[e(te).index]);
              {
                let $e = /* @__PURE__ */ Y(() => e(R).has(e(De).s)), vt = /* @__PURE__ */ Y(() => e(g) && e(d) === e(te).index);
                Qv(st, {
                  get shot() {
                    return e(De);
                  },
                  get box() {
                    return e(te);
                  },
                  get kept() {
                    return e(o)[e(De).s];
                  },
                  get best() {
                    return e($e);
                  },
                  get focused() {
                    return e(vt);
                  },
                  onopen: () => Q(e(te).index),
                  onflip: () => be([[e(De), !e(o)[e(De).s]]]),
                  onmenu: (gt) => {
                    gt.preventDefault(), _(d, e(te).index, !0), _(w, { x: gt.clientX, y: gt.clientY, shot: e(De) });
                  }
                });
              }
            };
            X(Be, (st) => {
              e(te).twin ? st(ve) : st(Ie, -1);
            });
          }
          y(Ue, me);
        }), F(() => pe = jt(U, "", pe, {
          top: `${e(re).top ?? ""}px`,
          height: `${e(re).height ?? ""}px`
        })), y(je, U);
      }, ht = (je) => {
        var U = yh();
        let pe;
        var Fe = f(U), We = h(Fe), Ue = f(We);
        F(
          (te, me) => {
            pe = jt(U, "", pe, { top: `${e(re).top ?? ""}px` }), j(Fe, `${te ?? ""} `), j(Ue, me);
          },
          [
            () => wl(e(re).day),
            () => Ce(e(re).indices)
          ]
        ), y(je, U);
      };
      X(Ne, (je) => {
        e(re).tiles ? je(at) : je(ht, -1);
      });
    }
    y(Z, Le);
  });
  var et = h(Ve, 2);
  {
    var rt = (Z) => {
      var re = xh(), Le = f(re);
      F(() => j(Le, e(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), y(Z, re);
    };
    X(et, (Z) => {
      e(l) && !e(u).length && Z(rt);
    });
  }
  var mt = h(Pe, 2);
  {
    var Oe = (Z) => {
      var re = Sh(), Le = f(re);
      {
        var Ne = (st) => {
          var De = kh(), $e = f(De);
          F(() => j($e, e(i) || a())), y(st, De);
        };
        X(Le, (st) => {
          (e(i) || a()) && st(Ne);
        });
      }
      var at = h(Le, 2), ht = f(at);
      let je;
      var U = h(f(ht)), pe = f(U), Fe = h(U, 4);
      let We;
      var Ue = f(Fe), te = h(ht, 2), me = h(te, 2), Be = h(me, 2), ve = h(Be, 2), Ie = f(ve);
      hn(at, (st) => gn?.(st)), F(
        (st, De, $e) => {
          je = jt(ht, "", je, st), j(pe, De), We = Je(Fe, 1, "svelte-1bn1j5r", null, We, { some: e(I).discarding }), j(Ue, $e), Be.disabled = !e(m).length, ve.disabled = !e(l), j(Ie, e(S) ? `Add ${e(S)}` : "Finish");
        },
        [
          () => ({ "--digits": `${pt(e(s).length).length ?? ""}ch` }),
          () => pt(e(I).keeping),
          () => pt(e(I).discarding)
        ]
      ), V("click", te, () => _(x, "cancel")), V("click", me, () => _(x, "keys")), V("click", Be, W), V("click", ve, () => _(x, "add")), y(Z, re);
    };
    X(mt, (Z) => {
      (e(l) || e(i)) && Z(Oe);
    });
  }
  var Ge = h(mt, 2);
  {
    var de = (Z) => {
      {
        let re = /* @__PURE__ */ Y(() => Se(e(w).shot));
        Vl(Z, {
          get x() {
            return e(w).x;
          },
          get y() {
            return e(w).y;
          },
          get items() {
            return e(re);
          },
          onclose: () => _(w, null)
        });
      }
    };
    X(Ge, (Z) => {
      e(w) && Z(de);
    });
  }
  var ge = h(Ge, 2);
  {
    var ze = (Z) => {
      const re = /* @__PURE__ */ Y(() => e(H).get(e(u)[e(d)].g));
      {
        let Le = /* @__PURE__ */ Y(() => e(R).has(e(u)[e(d)].s));
        hh(Z, {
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
            return e(Le);
          },
          get group() {
            return e(re);
          },
          ongo: (Ne) => Ee(e(d) + Ne),
          onflip: () => be([
            [
              e(u)[e(d)],
              !e(o)[e(u)[e(d)].s]
            ]
          ]),
          onbest: () => ae(e(u)[e(d)].g),
          onclose: () => _(p, !1)
        });
      }
    };
    X(ge, (Z) => {
      e(p) && e(u)[e(d)] && Z(ze);
    });
  }
  var ke = h(ge, 2);
  {
    var ut = (Z) => {
      {
        let re = /* @__PURE__ */ Y(() => e(S) ? `Add ${e(S)}?` : "Finish without adding any?"), Le = /* @__PURE__ */ Y(() => e(S) ? `Add ${e(S)}` : "Finish");
        Jo(Z, {
          get title() {
            return e(re);
          },
          get yes() {
            return e(Le);
          },
          onno: () => _(x, ""),
          onyes: async () => {
            _(x, ""), await ie, n.onadd();
          },
          children: (Ne, at) => {
            var ht = Mh(), je = f(ht);
            {
              var U = (me) => {
                var Be = zi(), ve = f(Be);
                F((Ie) => j(ve, `${Ie ?? ""} will be copied into the library.`), [() => Vn(e(I).bytes)]), y(me, Be);
              };
              X(je, (me) => {
                e(S) && me(U);
              });
            }
            var pe = h(je, 2);
            {
              var Fe = (me) => {
                var Be = zi(), ve = f(Be);
                F((Ie) => j(ve, `The ${Ie ?? ""} discarded will be remembered as turned down.`), [() => pt(e(I).discarding)]), y(me, Be);
              };
              X(pe, (me) => {
                e(I).discarding && me(Fe);
              });
            }
            var We = h(pe, 2), Ue = h(f(We)), te = f(Ue);
            F(
              (me) => {
                ue(Ue, "title", n.batch.source), j(te, me);
              },
              [() => Do(n.batch.source)]
            ), y(Ne, ht);
          },
          $$slots: { default: !0 }
        });
      }
    }, ft = (Z) => {
      Jo(Z, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => _(x, ""),
        get onyes() {
          return n.oncancel;
        },
        children: (re, Le) => {
          var Ne = Eh();
          y(re, Ne);
        },
        $$slots: { default: !0 }
      });
    }, kt = (Z) => {
      Jo(Z, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => _(x, ""),
        onyes: () => _(x, ""),
        children: (re, Le) => {
          var Ne = Rh(), at = Qe(Ne);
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
            ([ht, je]) => ht,
            (ht, je) => {
              var U = /* @__PURE__ */ Y(() => xr(je, 2));
              let pe = () => e(U)[0], Fe = () => e(U)[1];
              var We = Ah(), Ue = Qe(We);
              bt(Ue, 20, () => pe().split(" "), (Be) => Be, (Be, ve) => {
                var Ie = Th(), st = f(Ie);
                F(() => j(st, ve)), y(Be, Ie);
              });
              var te = h(Ue, 2), me = f(te);
              F(() => j(me, Fe())), y(ht, We);
            }
          ), y(re, Ne);
        },
        $$slots: { default: !0 }
      });
    };
    X(ke, (Z) => {
      e(x) === "add" ? Z(ut) : e(x) === "cancel" ? Z(ft, 1) : e(x) === "keys" && Z(kt, 2);
    });
  }
  F(() => {
    Me = jt(Pe, "", Me, { "padding-top": `${e(O) + 30}px` }), Ke = jt(Ve, "", Ke, { height: `${e(P).height ?? ""}px` });
  }), Uf("y", () => e(E), (Z) => _(E, Z, !0)), mu("innerHeight", (Z) => _(z, Z, !0)), V("pointermove", Ve, Re), ur(Ve, "clientWidth", (Z) => _(k, Z)), y(t, Ze), Rt();
}
It(["click", "pointermove"]);
var Ch = /* @__PURE__ */ T('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), Oh = /* @__PURE__ */ T('<div class="drive none svelte-n43wxv"> </div>'), Lh = /* @__PURE__ */ T('<p class="error svelte-n43wxv" role="alert"> </p>'), Nh = /* @__PURE__ */ T(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function Ih(t, n) {
  At(n, !0);
  let a = ne(n, "error", 3, ""), r = /* @__PURE__ */ $(""), s = /* @__PURE__ */ $(
    null
    // until the first answer
  ), o = /* @__PURE__ */ $(!1), l = /* @__PURE__ */ $(""), i = /* @__PURE__ */ $(""), c = /* @__PURE__ */ $(void 0);
  async function u() {
    _(s, (await ea.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  pn(() => {
    u();
    const v = setInterval(u, 4e3);
    return () => clearInterval(v);
  });
  async function d() {
    _(o, !0), _(i, "");
    try {
      const v = (await ea.pick()).path;
      v && (_(r, v, !0), await cr(), e(
        c
        // Enter is all that is left to press
      ).focus());
    } catch (v) {
      _(i, v.message, !0);
    } finally {
      _(o, !1);
    }
  }
  async function g(v) {
    _(l, v, !0), _(i, ""), await n.onscan(v), _(l, "");
  }
  Gl(t, {
    title: "Where are the new photos?",
    children: (v, p) => {
      var x = Nh(), m = h(Qe(x), 2);
      bt(
        m,
        17,
        () => e(s) ?? [],
        (S) => S.path,
        (S, N) => {
          var q = Ch(), K = h(f(q), 2), G = f(K), ye = f(G), se = h(G, 2), ie = f(se), oe = h(K, 2), be = f(oe);
          F(
            (W, le) => {
              q.disabled = !!e(l), ue(q, "title", e(N).path), j(ye, e(N).label || "Card"), j(ie, `${W ?? ""} · ${le ?? ""} on it`), j(be, e(l) === e(N).path ? "Starting…" : "Find new photos");
            },
            [
              () => Do(e(N).path, 40),
              () => Vn(e(N).used)
            ]
          ), V("click", q, () => g(e(N).path)), y(S, q);
        },
        (S) => {
          var N = Oh(), q = f(N);
          F(() => j(q, e(s) ? "Put a card in and it will show up here." : "")), y(S, N);
        }
      );
      var w = h(m, 2), k = h(f(w), 2), E = f(k);
      Ol(E);
      var z = h(E, 2), O = f(z), H = h(z, 2);
      let R;
      var P = f(H);
      Pn(H, (S) => _(c, S), () => e(c));
      var L = h(w, 2);
      {
        var I = (S) => {
          var N = Lh(), q = f(N);
          F(() => j(q, e(i) || a())), y(S, N);
        };
        X(L, (S) => {
          (e(i) || a()) && S(I);
        });
      }
      F(
        (S, N) => {
          ue(E, "title", e(r)), z.disabled = e(o), j(O, e(o) ? "Choosing…" : "Choose…"), R = Je(H, 1, "menu", null, R, S), H.disabled = N, j(P, e(l) && e(l) === e(r) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: e(r).trim() }),
          () => !e(r).trim() || !!e(l)
        ]
      ), St("submit", w, (S) => {
        S.preventDefault(), g(e(r));
      }), Is(E, () => e(r), (S) => _(r, S)), V("click", z, d), y(v, x);
    },
    $$slots: { default: !0 }
  }), Rt();
}
It(["click"]);
var Dh = /* @__PURE__ */ T('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), Fh = /* @__PURE__ */ Un('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), jh = /* @__PURE__ */ T('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), Bh = /* @__PURE__ */ T('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Hh = /* @__PURE__ */ T('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), qh = /* @__PURE__ */ T('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), Yh = /* @__PURE__ */ T('<button class="menu">Cancel import</button>'), Uh = /* @__PURE__ */ T('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), Wh = /* @__PURE__ */ T('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), Kh = /* @__PURE__ */ T('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function Gh(t, n) {
  At(n, !0);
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
  ], s = /* @__PURE__ */ Y(() => n.running === "add" || n.batch?.phase === "adding"), o = /* @__PURE__ */ Y(() => e(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ Y(() => e(o).includes(n.batch?.progress?.step) ? n.batch.progress : null), i = /* @__PURE__ */ Y(() => e(l) ? e(o).indexOf(e(l).step) : 0), c = /* @__PURE__ */ Y(() => e(l)?.step === "reading" || e(l)?.step === "copying"), u = (x) => e(c) ? Vn(x) : pt(x), d = /* @__PURE__ */ Y(() => e(l)?.total ? Math.min(e(l).done / e(l).total, 1) : null), g = /* @__PURE__ */ Y(() => e(d) > 0.05 ? cv(e(l).left) : ""), v = /* @__PURE__ */ Y(() => r.filter(([x]) => x === "new" || n.batch?.counts[x])), p = /* @__PURE__ */ Y(() => n.error || "This was interrupted. Everything done so far is kept.");
  {
    let x = /* @__PURE__ */ Y(() => n.running === "drop" ? "Cancelling the import…" : e(s) ? "Adding your photos" : "Looking for new photos");
    Gl(t, {
      get title() {
        return e(x);
      },
      children: (m, w) => {
        var k = Kh(), E = Qe(k), z = f(E), O = h(E, 2);
        {
          var H = (R) => {
            var P = Wh(), L = Qe(P);
            Ns(L, () => e(i), (W) => {
              var le = Dh();
              let ae;
              var Q = f(le);
              let Se;
              F(
                (Ee) => {
                  ae = Je(le, 1, "track svelte-1p70u5a", null, ae, { unknown: n.running && !e(d) }), ue(le, "aria-label", a[e(o)[e(i)]]), ue(le, "aria-valuenow", Ee), Se = jt(Q, "", Se, {
                    width: `${(e(d) || (n.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => e(d) === null ? void 0 : Math.round(e(d) * 100)
                ]
              ), y(W, le);
            });
            var I = h(L, 2), S = f(I), N = f(S), q = h(S, 2), K = f(q), G = h(I, 2);
            bt(G, 22, () => e(o), (W) => W, (W, le, ae) => {
              var Q = jh();
              let Se;
              var Ee = f(Q), _e = f(Ee);
              {
                var Ae = (Ye) => {
                  var fe = Fh();
                  y(Ye, fe);
                };
                X(_e, (Ye) => {
                  e(ae) < e(i) && Ye(Ae);
                });
              }
              var Re = h(Ee);
              F(() => {
                ue(Q, "aria-current", e(ae) === e(i) ? "step" : void 0), Se = Je(Q, 1, "svelte-1p70u5a", null, Se, {
                  done: e(ae) < e(i),
                  now: e(ae) === e(i),
                  still: !n.running
                }), j(Re, ` ${a[le] ?? ""}`);
              }), y(W, Q);
            });
            var ye = h(G, 2);
            {
              var se = (W) => {
                var le = Hh(), ae = f(le), Q = f(ae), Se = f(Q), Ee = h(Q), _e = f(Ee), Ae = h(ae, 2);
                bt(Ae, 17, () => e(v), ([Re, Ye]) => Re, (Re, Ye) => {
                  var fe = /* @__PURE__ */ Y(() => xr(e(Ye), 2));
                  let Ce = () => e(fe)[0], ce = () => e(fe)[1];
                  var we = Bh(), Ze = f(we), ct = f(Ze), Pe = h(Ze), Me = f(Pe);
                  F(
                    (Ve) => {
                      Je(we, 1, No(Ce()), "svelte-1p70u5a"), j(ct, Ve), j(Me, ce());
                    },
                    [
                      () => n.batch?.files ? pt(n.batch.counts[Ce()] ?? 0) : "–"
                    ]
                  ), y(Re, we);
                }), F(
                  (Re, Ye) => {
                    j(Se, Re), j(_e, `found${Ye ?? ""}`);
                  },
                  [
                    () => n.batch?.files ? pt(n.batch.files) : "–",
                    () => n.batch?.files ? `, ${Vn(n.batch.bytes)}` : ""
                  ]
                ), y(W, le);
              };
              X(ye, (W) => {
                e(s) || W(se);
              });
            }
            var ie = h(ye, 2);
            {
              var oe = (W) => {
                var le = qh(), ae = h(f(le), 2);
                V("click", ae, function(...Q) {
                  n.onstop?.apply(this, Q);
                }), y(W, le);
              }, be = (W) => {
                var le = Uh(), ae = f(le);
                let Q;
                var Se = f(ae), Ee = h(ae, 2);
                {
                  var _e = (Re) => {
                    var Ye = Yh();
                    V("click", Ye, function(...fe) {
                      n.oncancel?.apply(this, fe);
                    }), y(Re, Ye);
                  };
                  X(Ee, (Re) => {
                    e(s) || Re(_e);
                  });
                }
                var Ae = h(Ee, 2);
                F(
                  (Re) => {
                    Q = Je(ae, 1, "svelte-1p70u5a", null, Q, Re), j(Se, e(p));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(e(p)) })
                  ]
                ), V("click", Ae, function(...Re) {
                  n.oncontinue?.apply(this, Re);
                }), y(W, le);
              };
              X(ie, (W) => {
                n.running ? W(oe) : W(be, -1);
              });
            }
            F(
              (W) => {
                j(N, `${W ?? ""} `), j(K, n.running ? e(g) : "");
              },
              [
                () => e(l)?.total ? `${u(e(l).done)} of ${u(e(l).total)}` : ""
              ]
            ), y(R, P);
          };
          X(O, (R) => {
            n.running !== "drop" && R(H);
          });
        }
        F(
          (R) => {
            ue(E, "title", n.batch?.source), j(z, `${R ?? ""} `);
          },
          [
            () => n.batch ? Do(n.batch.source, 72) : ""
          ]
        ), y(m, k);
      },
      $$slots: { default: !0 }
    });
  }
  Rt();
}
It(["click"]);
var Xh = /* @__PURE__ */ T('<p class="quiet svelte-1aecffl"> </p>'), Vh = /* @__PURE__ */ T("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), Zh = /* @__PURE__ */ T('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Jh(t, n) {
  At(n, !0);
  let a = /* @__PURE__ */ $(null), r = /* @__PURE__ */ $("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ $(Nt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ Y(() => e(a)?.batch ?? null), i = /* @__PURE__ */ Y(() => !e(l) || e(l).phase === "done" && e(o) === e(l).created_at ? "start" : e(l).phase);
  async function c() {
    try {
      _(a, await ea.status(), !0), _(r, "");
    } catch (m) {
      _(r, m.message, !0);
    }
  }
  async function u(m) {
    try {
      await m(), await c();
    } catch (w) {
      await c(), _(r, w.message, !0);
    }
  }
  Ct(() => {
    const m = { scan: "Looking for photos", add: "Adding photos" }[e(a)?.running], w = { review: "Ready to review", done: "Photos added" }[e(i)];
    document.title = m ? `${m}…` : w ?? "Add photos";
  }), pn(() => {
    let m = 0;
    const w = async () => {
      (e(a) === null || e(a).running || !e(r)) && await c(), m = setTimeout(w, e(a)?.running ? 600 : 5e3);
    };
    return w(), () => clearTimeout(m);
  });
  function d() {
    _(o, e(l).created_at, !0), localStorage.setItem(s, e(o));
  }
  var g = qn(), v = Qe(g);
  {
    var p = (m) => {
      {
        let w = /* @__PURE__ */ Y(() => e(a).error || e(r));
        zh(m, {
          get batch() {
            return e(l);
          },
          onadd: () => u(ea.add),
          oncancel: () => u(ea.drop),
          get error() {
            return e(w);
          }
        });
      }
    }, x = (m) => {
      var w = Zh(), k = Qe(w);
      Fo(k, {});
      var E = h(k, 2), z = f(E);
      {
        var O = (I) => {
          var S = Xh(), N = f(S);
          F(() => j(N, e(r) || "Loading…")), y(I, S);
        }, H = (I) => {
          var S = Vh();
          y(I, S);
        }, R = (I) => {
          {
            let S = /* @__PURE__ */ Y(() => e(r) || e(a).error);
            Ih(I, {
              onscan: (N) => u(() => ea.scan(N)),
              get error() {
                return e(S);
              }
            });
          }
        }, P = (I) => {
          Iv(I, {
            get batch() {
              return e(l);
            },
            onread: d
          });
        }, L = (I) => {
          {
            let S = /* @__PURE__ */ Y(() => e(i) === "start" ? null : e(l)), N = /* @__PURE__ */ Y(() => e(r) || e(a).error);
            Gh(I, {
              get batch() {
                return e(S);
              },
              get running() {
                return e(a).running;
              },
              get error() {
                return e(N);
              },
              onstop: () => u(ea.stop),
              oncontinue: () => u(() => e(i) === "adding" ? ea.add() : ea.scan()),
              oncancel: () => u(ea.drop)
            });
          }
        };
        X(z, (I) => {
          e(a) === null ? I(O) : e(a).ready ? e(i) === "start" && e(a).running !== "scan" ? I(R, 2) : e(i) === "done" && !e(a).running ? I(P, 3) : I(L, -1) : I(H, 1);
        });
      }
      y(m, w);
    };
    X(v, (m) => {
      e(i) === "review" && !e(a).running ? m(p) : m(x, -1);
    });
  }
  y(t, g), Rt();
}
class Qh {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(n, a) {
    this.#e = n, this.#n = jc(a);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const $h = /\(.+\)/, eg = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class tg extends Qh {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(n, a) {
    let r = $h.test(n) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    n.split(/[\s,]+/).some((o) => eg.has(o.trim())) ? n : `(${n})`;
    const s = window.matchMedia(r);
    super(
      () => s.matches,
      (o) => _f(s, "change", o)
    );
  }
}
const os = "G:\\photos", Ci = [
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
      value: n ? `${os}\\${n}\\${t.key}` : `${os}\\${t.key}`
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
function Ru(t) {
  const n = Math.max(t.lastIndexOf("\\"), t.lastIndexOf("/"));
  if (n <= 0) return "";
  const a = t.slice(0, n), r = os.toLowerCase();
  return a.toLowerCase().startsWith(r + "\\") ? a : "";
}
function $l(t, n) {
  const a = n.toLowerCase();
  return t.some((r) => a === r || a.startsWith(r + "\\"));
}
function ng(t) {
  return t ? t.op === "is null" ? `${t.column} is null` : `${t.column} ${t.op} ${JSON.stringify(t.value)}` : "everything still kept";
}
const Oi = { width: "wide", height: "tall", long_edge: "on the long side" };
function So(t) {
  const { column: n, op: a, value: r } = t;
  if (n in Oi)
    return a === "is null" ? "Files with no known size" : `Images ${a === "<=" ? `${r} px or less` : a === ">" ? `over ${r} px` : `${r} px`} ${Oi[n]}`;
  if (a === "is null") return "Files of unknown kind";
  const s = Array.isArray(r) ? r.join(", ") : r;
  return n === "dir_segment" ? `Every folder named “${r}”` : n === "dir_under" ? `Everything in ${r}` : n === "ext" ? r === "" ? "Files with no extension" : `All ${s} files` : n === "root" ? `Everything in the top folder ${s}` : n === "kind" ? `Files of kind ${s}` : n === "dims" ? `Images exactly ${r}` : Number(r) ? "Files with camera info" : "Files without camera info";
}
function ag(t, n) {
  return typeof t == "string" && typeof n == "string" ? t.toLowerCase() === n.toLowerCase() : t === n;
}
function Pu(t, n) {
  if (!n) return null;
  const a = t.find(
    (r) => r.term && r.term.column === n.column && r.term.op === n.op && ag(r.term.value, n.value)
  );
  return a ? a.decision : null;
}
const to = (t, n = Ft, a = Ft, r = Ft, s = Ft) => {
  var o = rg(), l = f(o), i = f(l), c = h(l, 2), u = f(c), d = f(u), g = h(u, 2), v = f(g);
  F(
    (p, x) => {
      Je(l, 1, No(n()), "svelte-1vgp6n7"), j(i, a()), j(d, p), j(v, x);
    },
    [
      () => r() === void 0 ? "…" : pt(r()),
      () => r() === void 0 ? "" : Vn(s())
    ]
  ), y(t, o);
};
var rg = /* @__PURE__ */ T('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), sg = /* @__PURE__ */ T('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function og(t, n) {
  At(n, !0);
  let a = ne(n, "counts", 3, null), r = ne(n, "files", 3, null), s = ne(n, "filesAt", 3, null), o = ne(n, "stale", 3, !1), l = ne(n, "busy", 3, !1);
  const i = /* @__PURE__ */ Y(() => r() === "loading");
  var c = sg(), u = f(c);
  let d;
  var g = h(f(u), 2), v = f(g);
  to(v, () => "keep", () => "Kept", () => a()?.kept_paths, () => a()?.kept_bytes);
  var p = h(v, 2);
  to(p, () => "drop", () => "Excluded", () => a()?.excluded_paths, () => a()?.excluded_bytes);
  var x = h(u, 2), m = h(f(x), 2), w = f(m);
  let k;
  var E = f(w);
  to(E, () => "keep", () => "Kept", () => r()?.kept_files, () => r()?.kept_bytes);
  var z = h(E, 2);
  to(z, () => "drop", () => "Excluded", () => r()?.excluded_files, () => r()?.excluded_bytes);
  var O = h(w, 2), H = f(O), R = h(m, 2);
  let P;
  var L = f(R);
  {
    var I = (K) => {
      var G = en("This can take half a minute.");
      y(K, G);
    }, S = (K) => {
      var G = en("Rules changed since this count. Recounting can take half a minute.");
      y(K, G);
    }, N = (K) => {
      var G = en();
      F(() => j(G, `Saved rules only, counted at ${s() ?? ""}.`)), y(K, G);
    }, q = (K) => {
      var G = en("Not counted yet.");
      y(K, G);
    };
    X(L, (K) => {
      e(i) ? K(I) : o() ? K(S, 1) : r() ? K(N, 2) : K(q, -1);
    });
  }
  F(() => {
    d = Je(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), k = Je(w, 1, "svelte-1vgp6n7", null, k, { outdated: o() || e(i) }), O.disabled = e(i), j(H, e(i) ? "Counting…" : "Recount"), P = Je(R, 1, "svelte-1vgp6n7", null, P, { stale: o() });
  }), V("click", O, function(...K) {
    n.onfiles?.apply(this, K);
  }), y(t, c), Rt();
}
It(["click"]);
function zu(t, n) {
  const a = ({ options: r }) => r.length > 1 || r.length === 1 && r[0].count < t.total;
  return (t?.dimensions ?? []).filter(
    (r) => a(r) || n[r.name]?.length
  );
}
function lg(t, n, a) {
  const r = n[t.name] ?? [];
  return t.one && !r.length ? a === t.options[0]?.value : r.includes(a);
}
function ig(t, n, a) {
  if (t.one) return a === t.options[0].value ? [] : [a];
  const r = n[t.name] ?? [];
  return r.includes(a) ? r.filter((s) => s !== a) : [...r, a];
}
function Cu(t, n) {
  return t.flatMap(
    (a) => (n[a.name] ?? []).map((r) => ({
      dimension: a.name,
      value: r,
      title: a.title,
      label: a.options.find((s) => s.value === r)?.label ?? String(r)
    }))
  );
}
let Li = "";
var cg = /* @__PURE__ */ T('<span class="badge"> </span>'), ug = /* @__PURE__ */ T('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), dg = /* @__PURE__ */ T('<button class="link">Name people</button>'), fg = /* @__PURE__ */ T('<button class="link">Clear</button>'), vg = /* @__PURE__ */ T('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), hg = /* @__PURE__ */ T('<span class="n"> </span>'), gg = /* @__PURE__ */ T('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), pg = /* @__PURE__ */ T('<p class="quiet svelte-19tg5h7"> </p>'), mg = /* @__PURE__ */ T('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), _g = /* @__PURE__ */ T('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function Ou(t, n) {
  At(n, !0);
  let a = ne(n, "dimensions", 19, () => []), r = ne(n, "filters", 19, () => ({})), s = ne(n, "onfilter", 3, () => {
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
  }, i = (O) => {
    const [H, R] = [
      l[a()[O - 1]?.name],
      l[a()[O].name]
    ];
    return H !== void 0 && R !== void 0 && H !== R;
  };
  let c = /* @__PURE__ */ $(Nt(Li)), u = /* @__PURE__ */ $("");
  const d = (O) => r()[O] ?? [], g = /* @__PURE__ */ Y(() => a().find((O) => O.name === e(c)) ?? a().find((O) => d(O.name).length > 0) ?? a().find(({ one: O, options: H }) => !O && H.length > 3) ?? // a list worth a look
  a()[0]), v = /* @__PURE__ */ Y(() => e(u).trim().toLowerCase().split(/\s+/)), p = /* @__PURE__ */ Y(() => (e(g)?.options ?? []).filter((O) => e(v).every((H) => O.label.toLowerCase().includes(H))));
  function x(O) {
    _(c, Li = O, !0), _(u, "");
  }
  function m(O) {
    O.key !== "Escape" || !e(u) || (O.preventDefault(), O.stopPropagation(), _(u, ""));
  }
  var w = _g(), k = f(w);
  bt(k, 23, a, (O) => O.name, (O, H, R, P) => {
    const L = /* @__PURE__ */ Y(() => d(e(H).name).length);
    var I = ug();
    let S;
    var N = f(I), q = f(N), K = h(N, 2);
    {
      var G = (ye) => {
        var se = cg(), ie = f(se);
        F(() => j(ie, e(L))), y(ye, se);
      };
      X(K, (ye) => {
        e(L) && ye(G);
      });
    }
    F(
      (ye) => {
        S = Je(I, 1, "item kind svelte-19tg5h7", null, S, ye), ue(I, "aria-selected", e(H) === e(g)), ue(I, "data-current", e(H) === e(g)), j(q, e(H).title);
      },
      [
        () => ({
          here: e(H) === e(g),
          starts: i(e(R))
        })
      ]
    ), V("click", I, () => x(e(H).name)), y(O, I);
  });
  var E = h(k, 2);
  {
    var z = (O) => {
      var H = mg(), R = f(H), P = f(R), L = f(P), I = h(P, 2);
      {
        var S = (ie) => {
          var oe = dg();
          V("click", oe, () => location.assign("/people")), y(ie, oe);
        };
        X(I, (ie) => {
          e(g).name === "person" && !on && ie(S);
        });
      }
      var N = h(I, 2);
      {
        var q = (ie) => {
          var oe = fg();
          V("click", oe, () => s()(e(g).name, [])), y(ie, oe);
        }, K = /* @__PURE__ */ Y(() => d(e(g).name).length);
        X(N, (ie) => {
          e(K) && ie(q);
        });
      }
      var G = h(R, 2);
      {
        var ye = (ie) => {
          var oe = vg();
          F(() => ue(oe, "aria-label", `Search ${e(g).title ?? ""}`)), V("keydown", oe, m), Is(oe, () => e(u), (be) => _(u, be)), y(ie, oe);
        };
        X(G, (ie) => {
          e(g).options.length > o && ie(ye);
        });
      }
      var se = h(G, 2);
      bt(
        se,
        21,
        () => e(p),
        (ie) => ie.value,
        (ie, oe) => {
          const be = /* @__PURE__ */ Y(() => lg(e(g), r(), e(oe).value));
          var W = gg();
          let le;
          var ae = f(W), Q = h(ae, 2), Se = f(Q), Ee = h(Q, 2);
          {
            var _e = (Ae) => {
              var Re = hg(), Ye = f(Re);
              F((fe) => j(Ye, fe), [() => pt(e(oe).count)]), y(Ae, Re);
            };
            X(Ee, (Ae) => {
              e(oe).count !== null && Ae(_e);
            });
          }
          F(() => {
            le = Je(W, 1, "item", null, le, { on: e(be) }), ue(W, "role", e(g).one ? "radio" : "checkbox"), ue(W, "aria-checked", e(be)), ue(W, "title", e(oe).label), Je(ae, 1, No(e(g).one ? "tickmark" : "box")), j(Se, e(oe).label);
          }), V("click", W, () => s()(e(g).name, ig(e(g), r(), e(oe).value))), y(ie, W);
        },
        (ie) => {
          var oe = pg(), be = f(oe);
          F((W) => j(be, W), [
            () => e(u) ? `Nothing matches “${e(u).trim()}”` : "Nothing here"
          ]), y(ie, oe);
        }
      ), F(() => {
        ue(H, "aria-label", e(g).title), j(L, e(g).title), ue(se, "role", e(g).one ? "radiogroup" : null), ue(se, "aria-label", e(g).one ? e(g).title : null);
      }), y(O, H);
    };
    X(E, (O) => {
      e(g) && O(z);
    });
  }
  y(t, w), Rt();
}
It(["click", "keydown"]);
const Lu = "photolib.mix";
function bg(t, n) {
  return t[n.name] ?? n.start;
}
function wg(t, n, a) {
  const { [n.name]: r, ...s } = t;
  return a === n.start ? s : { ...s, [n.name]: a };
}
function Nu(t) {
  return Object.keys(t).length > 0;
}
function yg(t, n) {
  const a = new Set(n.flatMap((r) => r.sliders.map((s) => s.name)));
  return Object.fromEntries(Object.entries(t).filter(([r]) => a.has(r)));
}
function xg(t) {
  const n = Object.keys(t).sort().map((a) => `${a}:${t[a]}`);
  return n.length ? n.join(",") : void 0;
}
function kg(t, n = Math.random) {
  const a = t.filter((s) => s.style), r = {};
  for (const s of t)
    s.name === "insta" && (r.insta = 0), s.name === "quality" && (r.quality = 100);
  for (let s = n() < 0.5 ? 2 : 3; s > 0 && a.length; s--) {
    const [o] = a.splice(Math.floor(n() * a.length), 1);
    r[o.name] = 40 + 5 * Math.floor(n() * 13);
  }
  return r;
}
function Sg() {
  try {
    const t = JSON.parse(localStorage.getItem(Lu) ?? "{}"), n = Object.entries(t ?? {}).filter(([, a]) => Number.isInteger(a));
    return Object.fromEntries(n);
  } catch {
    return {};
  }
}
function Mg(t) {
  try {
    localStorage.setItem(Lu, JSON.stringify(t));
  } catch {
  }
  return t;
}
var Eg = /* @__PURE__ */ T('<button class="link">Reset</button>'), Tg = /* @__PURE__ */ T('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), Ag = /* @__PURE__ */ T('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), Rg = /* @__PURE__ */ T('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function Iu(t, n) {
  At(n, !0);
  let a = ne(n, "groups", 19, () => []), r = ne(n, "mix", 19, () => ({})), s = ne(n, "onmix", 3, () => {
  }), o = /* @__PURE__ */ $(Nt({ ...r() }));
  const l = bu((k) => s()(k), 220);
  Wf(() => l.now(li(e(o))));
  const i = /* @__PURE__ */ Y(() => a().flatMap((k) => k.sliders));
  function c(k, E) {
    _(o, wg(e(o), k, E), !0), l(li(e(o)));
  }
  function u(k) {
    _(o, k, !0), l.now(k);
  }
  var d = Rg(), g = f(d), v = h(f(g), 2), p = h(v, 2);
  {
    var x = (k) => {
      var E = Eg();
      V("click", E, () => u({})), y(k, E);
    }, m = /* @__PURE__ */ Y(() => Nu(e(o)));
    X(p, (k) => {
      e(m) && k(x);
    });
  }
  var w = h(g, 2);
  bt(w, 21, a, (k) => k.title, (k, E) => {
    var z = Ag(), O = f(z), H = f(O), R = h(O, 2);
    bt(R, 17, () => e(E).sliders, (P) => P.name, (P, L) => {
      const I = /* @__PURE__ */ Y(() => bg(e(o), e(L)));
      var S = Tg();
      let N;
      var q = f(S), K = f(q), G = h(q, 2);
      let ye;
      var se = f(G);
      F(
        (ie) => {
          ue(S, "title", e(L).about), N = Je(S, 1, "svelte-1t49skv", null, N, { moved: e(L).name in e(o) }), j(K, e(L).label), ye = jt(G, "", ye, { "--at": (e(I) + 100) / 200 }), ja(se, e(I)), ue(se, "aria-label", e(L).label), ue(se, "aria-valuetext", ie);
        },
        [
          () => e(I) === 0 ? "Not counted" : `${Math.abs(e(I))}% ${e(I) < 0 ? "less" : "more"}`
        ]
      ), V("input", se, (ie) => c(e(L), ie.currentTarget.valueAsNumber)), V("dblclick", se, () => c(e(L), e(L).start)), y(P, S);
    }), F(() => j(H, e(E).title)), y(k, z);
  }), V("click", v, () => u(kg(e(i)))), y(t, d), Rt();
}
It(["click", "input", "dblclick"]);
var Pg = /* @__PURE__ */ T('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function xs(t, n) {
  At(n, !0);
  let a = ne(n, "left", 3, 0), r = /* @__PURE__ */ $(null);
  pn(() => {
    const i = e(r).querySelector('[data-item][data-current="true"]') ?? e(r).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = Pg();
  let o;
  var l = f(s);
  Us(l, () => n.children), Pn(s, (i) => _(r, i), () => e(r)), hn(s, (i) => gn?.(i)), F(() => {
    ue(s, "aria-label", n.label), o = jt(s, "", o, { left: `${a() ?? ""}px`, width: `${n.width ?? ""}px` });
  }), V("keydown", s, function(...i) {
    Xl?.apply(this, i);
  }), _a(1, s, () => xo, () => ({ duration: 180 })), _a(2, s, () => xo, () => ({ duration: 110 })), y(t, s), Rt();
}
It(["keydown"]);
var zg = /* @__PURE__ */ T('<button role="radio" data-item=""> </button>'), Cg = /* @__PURE__ */ T('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), Og = /* @__PURE__ */ T('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), Lg = /* @__PURE__ */ T("<!> <!>", 1), Ng = /* @__PURE__ */ T('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), Ig = /* @__PURE__ */ T('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Du(t, n) {
  At(n, !0);
  let a = ne(n, "offered", 3, null), r = ne(n, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = ne(n, "none", 3, !1), o = ne(n, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ Y(() => a()?.levels ?? []), i = /* @__PURE__ */ Y(() => n.stacking.level ?? a()?.default);
  let c = /* @__PURE__ */ $(null);
  function u(z) {
    const O = { ...n.stacking, ...z };
    r().photos > 0 ? _(c, O, !0) : o()(O);
  }
  function d(z) {
    z !== e(i) && u({ level: z === a().default ? null : z });
  }
  var g = Ig(), v = f(g), p = h(f(v), 2);
  let x;
  var m = h(v, 2);
  {
    var w = (z) => {
      var O = Lg(), H = Qe(O);
      {
        var R = (I) => {
          var S = Cg(), N = h(f(S), 2);
          bt(N, 21, () => e(l), (G) => G.value, (G, ye) => {
            var se = zg();
            let ie;
            var oe = f(se);
            F(() => {
              ie = Je(se, 1, "segment", null, ie, { on: e(ye).value === e(i) }), ue(se, "aria-checked", e(ye).value === e(i)), j(oe, e(ye).label);
            }), V("click", se, () => d(e(ye).value)), y(G, se);
          });
          var q = h(N, 2), K = f(q);
          F((G) => j(K, G), [
            () => e(l).find((G) => G.value === e(i))?.hint ?? ""
          ]), y(I, S);
        };
        X(H, (I) => {
          e(l).length && I(R);
        });
      }
      var P = h(H, 2);
      {
        var L = (I) => {
          var S = Og();
          y(I, S);
        };
        X(P, (I) => {
          s() && I(L);
        });
      }
      y(z, O);
    };
    X(m, (z) => {
      n.stacking.on && z(w);
    });
  }
  var k = h(m, 2);
  {
    var E = (z) => {
      var O = Ng(), H = f(O), R = f(H), P = h(H, 2), L = f(P), I = h(L, 2);
      F(
        (S) => j(R, `This clears your selection of ${S ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => pt(r().photos)]
      ), V("click", L, () => _(c, null)), V("click", I, () => {
        const S = e(c);
        _(c, null), o()(S);
      }), y(z, O);
    };
    X(k, (z) => {
      e(c) && z(E);
    });
  }
  F(() => {
    ue(v, "aria-checked", n.stacking.on), x = Je(p, 1, "switch", null, x, { on: n.stacking.on });
  }), V("click", v, () => u({ on: !n.stacking.on })), y(t, g), Rt();
}
It(["click"]);
const vn = 4, ds = 220, Fu = 380, Mo = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, Ni = 384, Dg = 0.9;
function Fg(t, n, a, r) {
  return t.w && t.h && Math.max(t.w, t.h) <= Ni ? !1 : Math.max(n, a) * r >= Ni * Dg;
}
const jg = 3;
function ju(t, n) {
  const a = (n.m?.length ?? 1) - 1;
  return (Mo[t]?.steps.slice(0, Math.max(0, a)) ?? []).reduce((s, o) => s + o, 0);
}
function jo(t) {
  return !t.w || !t.h || t.w <= 0 || t.h <= 0 ? 1 : Math.min(Math.max(t.w / t.h, 0.2), 5);
}
const ei = 28, Tl = 34, Bg = 24, Eo = 28, Bu = 14, Ii = 6, Hg = 2, qg = 0.375, Yg = 0.95, Ug = 2e-3, Wg = 0.01, Kg = 0.12, Gg = 960, Xg = 0.02, Vg = 800, Zg = 640, Jg = 1.5, Qg = 3, ti = 8;
function Ha(t, n, a) {
  let r = t[n].d ?? "";
  for (let s = n + 1; a && s <= n + ti && s < t.length; s++) {
    const o = t[s].d ?? "";
    (a === "newest" ? o > r : o < r) && (r = o);
  }
  return r || null;
}
const Di = 2 ** 20;
function $g(t, n, a, r, s, o) {
  const l = new Float64Array(t.length - n + 1), i = new Float64Array(l.length), c = new Int32Array(l.length);
  let u = s && n > 0 ? Ha(t, n - 1, s) : void 0;
  for (let g = n; g < t.length; g++) {
    const v = Math.round(jo(t[g]) * Di) / Di, p = s ? Ha(t, g, s) : u;
    l[g - n + 1] = l[g - n] + v, i[g - n + 1] = i[g - n] + v * ju(r, t[g]), c[g - n + 1] = c[g - n] + (p === u ? 0 : 1), u = p;
  }
  const d = (g, v) => c[v - n] - c[g - n];
  return {
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (g, v) => l[v - n] - l[g - n],
    /** How many days start from `a` up to `b`. */
    started: d,
    /** Whether a day starts at `at`. Without an `order` the sheet is all one. */
    starts: (g) => d(g, g + 1) > 0,
    /** `a` up to `b` on one row: the height that fills it. */
    fill(g, v) {
      const p = d(g + 1, v), x = o ? (Eo + vn) * d(g, v) + Bu * p : (ei - vn) * p;
      return (a - vn * (v - g - 1) - x + i[v - n] - i[g - n]) / (l[v - n] - l[g - n]);
    }
  };
}
function ep(t, n, a, r, s, { fill: o, starts: l, started: i }) {
  const c = n - t, u = new Uint8Array(c);
  for (let m = t, w; m < n; m = w) {
    for (w = m + 1; w < n && !l(w); ) w++;
    (s || !l(m) || o(m, w) < a * Yg) && u.fill(1, m - t, w - t);
  }
  const d = (m) => m === t || m === n || l(m) || u[m - t] === 1, g = new Float64Array(c + 1).fill(1 / 0), v = new Int32Array(c + 1), p = new Uint8Array(c + 1);
  g[0] = 0;
  for (let m = t + 1; m <= n; m++) {
    if (!d(m)) continue;
    const w = m === n ? r : l(m), k = u[m - 1 - t];
    for (let E = m - 1; E >= t && !(u[E - t] !== k || k && !s && i(E + 1, m)); E--) {
      if (!d(E)) continue;
      const z = o(E, m);
      let O = Math.log(z / a) ** 2;
      if (z < a && O >= g[m - t]) break;
      let H = 0;
      if (z > a) {
        const P = Ug + (w ? Wg : Kg) * (1 - a / z);
        m === n && !r ? O = 0 : !s && P < O && ([O, H] = [P, 1]);
      }
      s && !l(E) && i(E + 1, m) && (O += Xg);
      const R = g[E - t] + O;
      R < g[m - t] && (g[m - t] = R, v[m - t] = E, p[m - t] = H);
    }
  }
  const x = [];
  for (let m = n; m > t; m = x[0].from) {
    const w = v[m - t];
    x.unshift({ from: w, to: m, height: o(w, m), short: p[m - t] === 1 });
  }
  return x;
}
function tp(t, n, a, r, s, o, l, i, c) {
  const u = r || !l ? t.length : t.length - ti, d = $g(t, n, a, o, l, i), g = a <= Zg && c >= Fu, v = g ? a * Jg : c / (1 + qg * c / a), p = g ? a * Qg : Vg, x = a <= Gg;
  let m = n, w = n;
  for (; m < u; ) {
    for (; w < u && d.wide(m, w) * v < a * Ii; ) w++;
    const k = d.wide(m, w) * v < a * Ii;
    if (k && !r) break;
    const E = ep(m, w, v, k, x, d);
    k || (E.length = Math.max(1, E.length - Hg));
    for (const z of E) {
      const O = z.short || z.height > p;
      s(z.from, z.to, Math.round(O ? v : z.height), O), m = z.to;
    }
  }
  return m;
}
function fo(t, n, a, r, s, o, l = null, i = !1, c = ds) {
  const u = t[t.length - 1];
  let d = u ? u.top + u.height + vn : 0;
  return tp(n, a, r, s, (v, p, x, m = !1) => {
    const w = [];
    for (let E = v; l && E < p; E++) {
      const z = Ha(n, E, l), O = E > 0 ? Ha(n, E - 1, l) : void 0;
      z !== O && w.push({ at: E, day: z, month: O === void 0 || z?.slice(0, 7) !== O?.slice(0, 7) });
    }
    const k = w.length && !i ? Tl + (v > 0 ? Bg : 0) : 0;
    t.push({ top: d + k, height: x, from: v, to: p, lead: k, loose: m, days: w, beside: i }), d += k + x + vn;
  }, o, l, i, c);
}
function Ua(t, n, a, r) {
  const s = [];
  let o = 0;
  for (let l = t.from; l < t.to; l++) {
    t.days?.some((d) => d.at === l) && (t.beside ? o += Eo + vn + (l > t.from ? Bu : 0) : l > t.from && (o += ei - vn));
    const i = ju(r, n[l]), c = Math.round(jo(n[l]) * (t.height - i)), u = l === t.to - 1 && !t.loose && o + c > a * 0.8 ? a - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + vn;
  }
  return s;
}
function $o(t, n, a, r) {
  if (!t.days.length) return [];
  const s = Ua(t, n, a, r);
  return t.beside ? t.days.map((o, l) => {
    const i = s[o.at - t.from].x - vn - Eo;
    return { ...o, beside: !0, leads: l === 0, x: i, w: Eo, top: t.top, height: t.height };
  }) : t.days.map((o, l) => {
    const i = s[o.at - t.from], c = t.days[l + 1], u = c ? s[c.at - t.from].x - ei / 2 : a;
    return { ...o, x: i.x, w: u - i.x, top: t.top - Tl, height: Tl };
  });
}
function np(t, n) {
  const a = (t.m ?? []).filter((r) => r.id !== t.id);
  return a.length <= n ? a : Array.from({ length: n }, (r, s) => a[Math.floor((s + 0.5) * a.length / n)]);
}
function Rs(t, n) {
  return Mo[t] ? np(n, Mo[t].steps.length) : [];
}
function ni(t, n, a, r) {
  const { steps: s, lean: o } = Mo[t], l = Math.min(o, a * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, n).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / a, g = (v) => ({ y: -v - r * (1 - d) / 2, s: d });
    return { rest: g(i), open: g(i + jg * (u + 1) / n) };
  });
}
function el(t, n, a, r, s) {
  const o = An(t, r.top, r.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = t[i];
    if (!(c.top > r.bottom || c.top + c.height < r.top))
      for (const u of Ua(c, n, a, s))
        c.top + u.dy > r.bottom || u.x <= r.right && u.x + u.w >= r.left && l.push(u.index);
  }
  return l;
}
function An(t, n, a) {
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
const ls = [95, 125, 165, ds, 290, Fu], ai = ls.flatMap((t, n) => n ? [Math.round(Math.sqrt(ls[n - 1] * t)), t] : [t]);
function $r(t) {
  const n = (a) => Math.abs(Math.log(a / t));
  return ai.reduce((a, r) => n(r) < n(a) ? r : a);
}
const Ds = ls[0], ri = ls[ls.length - 1], Hu = "photos.zoom";
function Cs(t, n, a = ls) {
  const r = $r(t);
  return (n > 0 ? a.find((s) => s > r) : a.filter((s) => s < r).at(-1)) ?? null;
}
function qu(t) {
  return 100 * Math.log(t / Ds) / Math.log(ri / Ds);
}
function Yu(t) {
  return Math.round(Ds * (ri / Ds) ** (t / 100));
}
function ap() {
  const t = Number(localStorage.getItem(Hu));
  return t >= Ds && t <= ri ? t : ds;
}
function rp(t) {
  return localStorage.setItem(Hu, String(t)), t;
}
var sp = /* @__PURE__ */ T('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), op = /* @__PURE__ */ T('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function Fi(t, n) {
  At(n, !0);
  const a = (g, v = Ft, p = Ft, x = Ft, m = Ft, w = Ft, k = Ft, E = Ft, z = Ft) => {
    const O = /* @__PURE__ */ Y(() => Cs(n.size, v()));
    var H = sp(), R = f(H), P = f(R);
    F(() => {
      ue(H, "title", x()), ue(H, "aria-label", p()), ue(H, "aria-disabled", e(O) === null), ue(P, "x", m()), ue(P, "y", w()), ue(P, "width", k()), ue(P, "height", E()), ue(P, "rx", z());
    }), V("click", H, () => e(O) !== null && n.onzoom(e(O))), y(g, H);
  }, r = /* @__PURE__ */ Y(() => qu(n.size));
  function s(g) {
    const v = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[g.key];
    if (!v) return;
    g.preventDefault();
    const p = Cs(n.size, v, ai);
    p !== null && n.onzoom(p);
  }
  var o = op(), l = f(o);
  a(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = h(l, 2);
  let c;
  var u = h(f(i), 6), d = h(i, 2);
  a(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), F(
    (g) => {
      c = jt(i, "", c, { "--at": e(r) / 100 }), ue(u, "aria-valuetext", `${g ?? ""} pixels tall`), ja(u, e(r));
    },
    [() => $r(n.size)]
  ), V("keydown", u, s), V("input", u, (g) => n.onzoom(Yu(g.currentTarget.valueAsNumber))), y(t, o), Rt();
}
It(["click", "keydown", "input"]);
var lp = /* @__PURE__ */ T('<span class="badge"> </span>'), ip = /* @__PURE__ */ T("Filters<!>", 1), cp = /* @__PURE__ */ T('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), up = /* @__PURE__ */ T('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), dp = /* @__PURE__ */ T('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), fp = /* @__PURE__ */ T('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), vp = /* @__PURE__ */ T('<button class="link svelte-zne36e">Clear all</button>'), hp = /* @__PURE__ */ T("<div><!> <!></div>"), gp = /* @__PURE__ */ T('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), pp = /* @__PURE__ */ T('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), mp = /* @__PURE__ */ T('<button role="radio" data-item=""> </button>'), _p = /* @__PURE__ */ T('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), bp = /* @__PURE__ */ T('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), wp = /* @__PURE__ */ T('<button class="item" data-item=""><span class="name">Sign out</span></button>'), yp = /* @__PURE__ */ T('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button> <button class="item" data-item=""><span class="name">Triaged out</span></button>', 1), xp = /* @__PURE__ */ T('<div class="sorts svelte-zne36e" data-col=""><!></div>'), kp = /* @__PURE__ */ T('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Sp = /* @__PURE__ */ T('<button class="menu go">Stack these</button>'), Mp = /* @__PURE__ */ T('<button class="menu go"> </button>'), Ep = /* @__PURE__ */ T('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), Tp = /* @__PURE__ */ T('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), Ap = /* @__PURE__ */ T('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), Rp = /* @__PURE__ */ T('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function Pp(t, n) {
  At(n, !0);
  const a = (ve, Ie = Ft, st) => {
    let De = /* @__PURE__ */ Bs(() => zl(st?.(), !1));
    var $e = cp();
    let vt;
    var gt = f($e);
    {
      var dt = (yt) => {
        var _t = en();
        F(() => j(_t, e(Ae))), y(yt, _t);
      }, ot = (yt) => {
        var _t = en("Style");
        y(yt, _t);
      }, xt = (yt) => {
        var _t = ip(), Tt = h(Qe(_t));
        {
          var Et = (Pt) => {
            var ln = lp(), Wt = f(ln);
            F(() => j(Wt, e(Re))), y(Pt, ln);
          };
          X(Tt, (Pt) => {
            e(Re) && Pt(Et);
          });
        }
        y(yt, _t);
      }, wt = (yt) => {
        var _t = en();
        F(() => j(_t, i().on ? "Stacks" : "Stacks off")), y(yt, _t);
      };
      X(gt, (yt) => {
        Ie() === "sort" ? yt(dt) : Ie() === "mix" ? yt(ot, 1) : Ie() === "filters" ? yt(xt, 2) : yt(wt, -1);
      });
    }
    F(() => {
      vt = Je($e, 1, "menu svelte-zne36e", null, vt, { open: e(be) === Ie(), on: e(De) }), ue($e, "aria-expanded", e(be) === Ie());
    }), V("click", $e, (yt) => Pe(Ie(), yt)), y(ve, $e);
  };
  let r = ne(n, "facets", 3, null), s = ne(n, "filters", 19, () => ({})), o = ne(n, "sort", 3, "newest"), l = ne(n, "dates", 3, null), i = ne(n, "stacking", 19, () => ({ on: !1, level: null })), c = ne(n, "total", 3, null), u = ne(n, "tiles", 3, null), d = ne(n, "stacked", 3, null), g = ne(n, "loading", 3, !1), v = ne(n, "day", 3, null), p = ne(n, "selecting", 3, !1), x = ne(n, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), m = ne(n, "onfilter", 3, () => {
  }), w = ne(n, "onsort", 3, () => {
  }), k = ne(n, "mixes", 3, null), E = ne(n, "mix", 19, () => ({})), z = ne(n, "onmix", 3, () => {
  }), O = ne(n, "ondates", 3, () => {
  }), H = ne(n, "onstack", 3, () => {
  }), R = ne(n, "onzoom", 3, () => {
  }), P = ne(n, "onclear", 3, () => {
  }), L = ne(n, "onday", 3, () => {
  }), I = ne(n, "onleaveday", 3, () => {
  }), S = ne(n, "onselecting", 3, () => {
  }), N = ne(n, "oncopy", 3, () => {
  }), q = ne(n, "ondeselect", 3, () => {
  }), K = ne(n, "onstackthese", 3, null), G = ne(n, "ontakeout", 3, null), ye = ne(n, "seeingOut", 3, !1), se = ne(n, "fixing", 3, !1), ie = ne(n, "ontriage", 3, () => {
  }), oe = ne(n, "onsignout", 3, null), be = /* @__PURE__ */ $(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more"
  ), W = /* @__PURE__ */ $(null), le = /* @__PURE__ */ $(0), ae = /* @__PURE__ */ $(null);
  const Q = /* @__PURE__ */ Y(() => u() ?? c()), Se = /* @__PURE__ */ Y(() => i().on ? d() ?? 0 : 0), Ee = /* @__PURE__ */ Y(() => zu(r(), s())), _e = /* @__PURE__ */ Y(() => r()?.sorts ?? []), Ae = /* @__PURE__ */ Y(() => e(_e).find((ve) => ve.value === o())?.label ?? o()), Re = /* @__PURE__ */ Y(() => Object.values(s()).reduce((ve, Ie) => ve + Ie.length, 0)), Ye = /* @__PURE__ */ Y(() => Cu(e(Ee), s()));
  function fe(ve) {
    m()(ve.dimension, s()[ve.dimension].filter((Ie) => Ie !== ve.value));
  }
  let Ce = /* @__PURE__ */ $(!1);
  const ce = /* @__PURE__ */ Y(() => e(be) === "filters" ? e(Ce) : e(Ye).length > 0), we = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, Ze = /* @__PURE__ */ Y(() => Math.min(we[e(be)] ?? 0, e(le))), ct = /* @__PURE__ */ Y(() => Math.max(0, Math.min((e(ae)?.offsetLeft ?? 0) - 13, e(le) - e(Ze))));
  function Pe(ve, Ie) {
    _(ae, Ie.currentTarget, !0), _(Ce, e(Ye).length > 0), _(be, e(be) === ve ? "" : ve, !0);
  }
  function Me() {
    _(be, ""), e(ae)?.focus({ preventScroll: !0 });
  }
  function Ve(ve) {
    ve.key === "Escape" && e(be) && Me();
  }
  function Ke(ve) {
    e(be) && !ve.target.closest(".popover, [aria-haspopup]") && _(be, "");
  }
  function et(ve) {
    e(be) && !ve.target.closest(".popover, [aria-haspopup]") && _(be, "");
  }
  Ct(() => {
    v()?.day, _(be, "");
  }), pn(() => {
    const ve = new ResizeObserver(([Ie]) => {
      const st = Math.round(Ie.borderBoxSize?.[0]?.blockSize ?? Ie.contentRect.height);
      document.documentElement.style.setProperty("--header-h", st + "px");
    });
    return ve.observe(e(W)), () => {
      ve.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var rt = Rp();
  St("keydown", Vt, Ve), St("pointerdown", Vt, Ke), St("focusin", Vt, et);
  var mt = Qe(rt), Oe = f(mt), Ge = f(Oe);
  let de;
  var ge = f(Ge), ze = f(ge), ke = f(ze), ut = h(ze, 2), ft = f(ut), kt = h(ut, 2);
  {
    var Z = (ve) => {
      var Ie = up(), st = h(Qe(Ie), 2), De = f(st), $e = h(st, 2), vt = f($e);
      F(
        (gt) => {
          j(De, gt), j(vt, e(Se) === 1 ? "stack" : "stacks");
        },
        [() => pt(e(Se))]
      ), y(ve, Ie);
    };
    X(kt, (ve) => {
      e(Se) && ve(Z);
    });
  }
  hn(Ge, (ve) => gn?.(ve));
  var re = h(Oe, 2), Le = f(re);
  let Ne;
  var at = f(Le);
  {
    var ht = (ve) => {
      var Ie = dp(), st = Qe(Ie), De = f(st), $e = h(st, 2), vt = f($e), gt = h(vt, 2), dt = f(gt), ot = h(gt, 2), xt = h($e, 2), wt = f(xt);
      a(wt, () => "stacks", () => !i().on);
      var yt = h(wt, 2);
      Fi(yt, {
        get size() {
          return n.size;
        },
        get onzoom() {
          return R();
        }
      });
      var _t = h(yt, 2);
      El(_t, {}), F(
        (Tt, Et, Pt) => {
          ue(vt, "title", Tt), vt.disabled = !v().previous, j(dt, Et), ue(ot, "title", Pt), ot.disabled = !v().next;
        },
        [
          () => v().previous ? Ya(v().previous) : "No earlier photos",
          () => Ya(v().day),
          () => v().next ? Ya(v().next) : "No later photos"
        ]
      ), V("click", De, () => I()()), V("click", vt, () => L()(v().previous)), V("click", ot, () => L()(v().next)), y(ve, Ie);
    }, je = (ve) => {
      var Ie = gp(), st = Qe(Ie), De = f(st);
      a(De, () => "sort");
      var $e = h(De, 2);
      {
        var vt = (Wt) => {
          {
            let En = /* @__PURE__ */ Y(() => Nu(E()));
            a(Wt, () => "mix", () => e(En));
          }
        };
        X($e, (Wt) => {
          k() && Wt(vt);
        });
      }
      var gt = h($e, 2);
      a(gt, () => "filters", () => e(Re) > 0);
      var dt = h(gt, 2);
      a(dt, () => "stacks", () => !i().on);
      var ot = h(dt, 2);
      let xt;
      var wt = h(ot, 2);
      {
        var yt = (Wt) => {
          var En = hp();
          let la;
          var Zt = f(En);
          bt(Zt, 17, () => e(Ye), (cn) => cn.dimension + " " + cn.value, (cn, Jt) => {
            var Cn = fp(), ba = f(Cn), ia = f(ba);
            F(() => {
              ue(Cn, "title", `${e(Jt).title ?? ""}: ${e(Jt).label ?? ""}`), ue(Cn, "aria-label", `Remove ${e(Jt).title ?? ""}: ${e(Jt).label ?? ""}`), j(ia, e(Jt).label);
            }), V("click", Cn, () => fe(e(Jt))), y(cn, Cn);
          });
          var mn = h(Zt, 2);
          {
            var zn = (cn) => {
              var Jt = vp();
              V("click", Jt, () => P()()), y(cn, Jt);
            };
            X(mn, (cn) => {
              e(Ye).length > 1 && cn(zn);
            });
          }
          F(() => la = Je(En, 1, "chips svelte-zne36e", null, la, { waiting: !e(ce) })), y(Wt, En);
        };
        X(wt, (Wt) => {
          (e(Ye).length || e(ce)) && Wt(yt);
        });
      }
      var _t = h(st, 2), Tt = f(_t);
      Fi(Tt, {
        get size() {
          return n.size;
        },
        get onzoom() {
          return R();
        }
      });
      var Et = h(Tt, 2);
      El(Et, {});
      var Pt = h(Et, 2);
      let ln;
      F(() => {
        xt = Je(ot, 1, "menu svelte-zne36e", null, xt, { on: p() }), ue(ot, "aria-checked", p()), ln = Je(Pt, 1, "menu round svelte-zne36e", null, ln, { open: e(be) === "more" }), ue(Pt, "aria-expanded", e(be) === "more");
      }), V("click", ot, () => S()(!p())), V("click", Pt, (Wt) => Pe("more", Wt)), y(ve, Ie);
    };
    X(at, (ve) => {
      v() ? ve(ht) : ve(je, -1);
    });
  }
  hn(Le, (ve) => gn?.(ve));
  var U = h(Le, 2);
  {
    var pe = (ve) => {
      xs(ve, {
        label: "Sort",
        get left() {
          return e(ct);
        },
        get width() {
          return e(Ze);
        },
        children: (Ie, st) => {
          var De = bp(), $e = Qe(De);
          bt($e, 23, () => e(_e), (dt) => dt.value, (dt, ot, xt) => {
            var wt = pp();
            let yt;
            var _t = f(wt), Tt = f(_t);
            F(() => {
              yt = Je(wt, 1, "item svelte-zne36e", null, yt, {
                pair: e(xt) > 0 && e(xt) % 2 === 0,
                on: e(ot).value === o()
              }), ue(wt, "aria-checked", e(ot).value === o()), ue(wt, "data-current", e(ot).value === o()), j(Tt, e(ot).label);
            }), V("click", wt, () => {
              w()(e(ot).value), Me();
            }), y(dt, wt);
          });
          var vt = h($e, 2);
          {
            var gt = (dt) => {
              var ot = _p(), xt = h(f(ot), 2);
              bt(xt, 21, () => Wl, (wt) => wt.value, (wt, yt) => {
                var _t = mp();
                let Tt;
                var Et = f(_t);
                F(() => {
                  Tt = Je(_t, 1, "segment", null, Tt, { on: e(yt).value === l() }), ue(_t, "aria-checked", e(yt).value === l()), j(Et, e(yt).label);
                }), V("click", _t, () => O()(e(yt).value)), y(wt, _t);
              }), y(dt, ot);
            };
            X(vt, (dt) => {
              l() !== null && dt(gt);
            });
          }
          y(Ie, De);
        },
        $$slots: { default: !0 }
      });
    }, Fe = (ve) => {
      xs(ve, {
        label: "Style",
        get left() {
          return e(ct);
        },
        get width() {
          return e(Ze);
        },
        children: (Ie, st) => {
          Iu(Ie, {
            get groups() {
              return k();
            },
            get mix() {
              return E();
            },
            get onmix() {
              return z();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, We = (ve) => {
      xs(ve, {
        label: "Filters",
        get left() {
          return e(ct);
        },
        get width() {
          return e(Ze);
        },
        children: (Ie, st) => {
          Ou(Ie, {
            get dimensions() {
              return e(Ee);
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
    }, Ue = (ve) => {
      xs(ve, {
        label: "Stacks",
        get left() {
          return e(ct);
        },
        get width() {
          return e(Ze);
        },
        children: (Ie, st) => {
          {
            let De = /* @__PURE__ */ Y(() => r()?.stacking), $e = /* @__PURE__ */ Y(() => !g() && c() !== null && c() === u());
            Du(Ie, {
              get stacking() {
                return i();
              },
              get offered() {
                return e(De);
              },
              get selected() {
                return x();
              },
              get none() {
                return e($e);
              },
              get onstack() {
                return H();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, te = (ve) => {
      xs(ve, {
        label: "More",
        get left() {
          return e(ct);
        },
        get width() {
          return e(Ze);
        },
        children: (Ie, st) => {
          var De = xp(), $e = f(De);
          {
            var vt = (dt) => {
              var ot = wp();
              V("click", ot, () => oe()()), y(dt, ot);
            }, gt = (dt) => {
              var ot = yp(), xt = Qe(ot), wt = h(xt, 2), yt = h(wt, 2), _t = h(yt, 2);
              V("click", xt, () => location.assign("/add")), V("click", wt, () => location.assign("/people")), V("click", yt, () => ie()()), V("click", _t, () => location.assign("/out")), y(dt, ot);
            };
            X($e, (dt) => {
              oe() ? dt(vt) : dt(gt, -1);
            });
          }
          y(Ie, De);
        },
        $$slots: { default: !0 }
      });
    };
    X(U, (ve) => {
      e(be) === "sort" ? ve(pe) : e(be) === "mix" && k() ? ve(Fe, 1) : e(be) === "filters" ? ve(We, 2) : e(be) === "stacks" ? ve(Ue, 3) : e(be) === "more" && ve(te, 4);
    });
  }
  Pn(mt, (ve) => _(W, ve), () => e(W));
  var me = h(mt, 2);
  {
    var Be = (ve) => {
      var Ie = Ap(), st = f(Ie);
      {
        var De = (vt) => {
          var gt = Ep(), dt = Qe(gt), ot = f(dt), xt = f(ot), wt = h(ot, 2), yt = f(wt), _t = h(wt, 2);
          {
            var Tt = (Zt) => {
              var mn = kp(), zn = h(Qe(mn), 2), cn = f(zn), Jt = h(zn, 2), Cn = f(Jt);
              F(
                (ba) => {
                  j(cn, ba), j(Cn, x().stacks === 1 ? "stack" : "stacks");
                },
                [() => pt(x().stacks)]
              ), y(Zt, mn);
            };
            X(_t, (Zt) => {
              x().stacks && Zt(Tt);
            });
          }
          var Et = h(dt, 2);
          {
            var Pt = (Zt) => {
              var mn = Sp();
              F(() => mn.disabled = se()), V("click", mn, () => K()()), y(Zt, mn);
            };
            X(Et, (Zt) => {
              K() && Zt(Pt);
            });
          }
          var ln = h(Et, 2);
          {
            var Wt = (Zt) => {
              var mn = Mp(), zn = f(mn);
              F(() => {
                mn.disabled = se(), j(zn, ye() ? "Put back" : "Take out");
              }), V("click", mn, () => G()()), y(Zt, mn);
            };
            X(ln, (Zt) => {
              G() && Zt(Wt);
            });
          }
          var En = h(ln, 2), la = h(En, 2);
          F(
            (Zt) => {
              j(xt, Zt), j(yt, x().photos === 1 ? "photo" : "photos");
            },
            [() => pt(x().photos)]
          ), V("click", En, () => N()()), V("click", la, () => q()()), y(vt, gt);
        }, $e = (vt) => {
          var gt = Tp(), dt = h(Qe(gt), 2);
          V("click", dt, () => S()(!1)), y(vt, gt);
        };
        X(st, (vt) => {
          x().photos ? vt(De) : vt($e, -1);
        });
      }
      hn(Ie, (vt) => gn?.(vt)), _a(1, Ie, () => ko, () => ({ duration: 180 })), _a(2, Ie, () => ko, () => ({ duration: 120 })), y(ve, Ie);
    };
    X(me, (ve) => {
      p() && !v() && ve(Be);
    });
  }
  F(
    (ve) => {
      de = Je(Ge, 1, "glass lifts tally svelte-zne36e", null, de, { paired: i().on, loading: g() }), ue(Ge, "aria-busy", g()), j(ke, ve), j(ft, e(Q) === 1 ? "photo" : "photos"), Ne = Je(Le, 1, "glass lifts bar svelte-zne36e", null, Ne, { chipped: e(ce) });
    },
    [() => e(Q) === null ? "…" : pt(e(Q))]
  ), ur(re, "clientWidth", (ve) => _(le, ve)), y(t, rt), Rt();
}
It(["click"]);
function zp(t) {
  const n = t - 1;
  return n * n * n + 1;
}
function Cp(t, { delay: n = 0, duration: a = 400, easing: r = zp, axis: s = "y" } = {}) {
  const o = getComputedStyle(t), l = +o.opacity, i = s === "y" ? "height" : "width", c = parseFloat(o[i]), u = s === "y" ? ["top", "bottom"] : ["left", "right"], d = u.map(
    (k) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${k[0].toUpperCase()}${k.slice(1)}`
    )
  ), g = parseFloat(o[`padding${d[0]}`]), v = parseFloat(o[`padding${d[1]}`]), p = parseFloat(o[`margin${d[0]}`]), x = parseFloat(o[`margin${d[1]}`]), m = parseFloat(
    o[`border${d[0]}Width`]
  ), w = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: n,
    duration: a,
    easing: r,
    css: (k) => `overflow: hidden;opacity: ${Math.min(k * 20, 1) * l};${i}: ${k * c}px;padding-${u[0]}: ${k * g}px;padding-${u[1]}: ${k * v}px;margin-${u[0]}: ${k * p}px;margin-${u[1]}: ${k * x}px;border-${u[0]}-width: ${k * m}px;border-${u[1]}-width: ${k * w}px;min-${i}: 0`
  };
}
var Op = /* @__PURE__ */ Un('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function Fs(t, n) {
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
  var r = Op(), s = f(r);
  F(() => ue(s, "d", a[n.name])), y(t, r);
}
var Lp = /* @__PURE__ */ T('<div role="dialog" tabindex="-1"><!></div>');
function ks(t, n) {
  At(n, !0);
  let a = ne(n, "slim", 3, !1), r = /* @__PURE__ */ $(null);
  pn(() => e(r).focus({ preventScroll: !0 }));
  function s(c, { duration: u }) {
    const d = matchMedia("(prefers-reduced-motion: reduce)").matches;
    return c.style.transformOrigin = `${n.from - c.offsetLeft}px calc(100% + 30px)`, {
      duration: d ? 0 : u,
      css: (g) => {
        const v = (1 - g) ** 3;
        return `opacity: ${Math.min(1, g * 1.6)}; transform: translateY(${10 * v}px) scale(${1 - 0.1 * v})`;
      }
    };
  }
  var o = Lp();
  let l;
  var i = f(o);
  Us(i, () => n.children), Pn(o, (c) => _(r, c), () => e(r)), hn(o, (c) => gn?.(c)), F(() => {
    l = Je(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: a() }), ue(o, "aria-label", n.label);
  }), V("keydown", o, function(...c) {
    Xl?.apply(this, c);
  }), _a(1, o, () => s, () => ({ duration: 240 })), _a(2, o, () => s, () => ({ duration: 120 })), y(t, o), Rt();
}
It(["keydown"]);
var Np = /* @__PURE__ */ T('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function Ip(t, n) {
  At(n, !0);
  let a = /* @__PURE__ */ $(!1);
  const r = /* @__PURE__ */ Y(() => qu(n.size) / 100);
  function s(m) {
    const w = Cs(n.size, m);
    w !== null && n.onzoom(w);
  }
  function o(m) {
    const w = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[m.key];
    w && (m.preventDefault(), m.stopPropagation(), s(w));
  }
  var l = Np();
  let i, c;
  var u = f(l), d = f(u);
  Fs(d, { name: "smaller" });
  var g = h(u, 2), v = h(f(g), 4), p = h(g, 2), x = f(p);
  Fs(x, { name: "larger" }), F(
    (m, w) => {
      i = Je(l, 1, "zoom svelte-ta6yz", null, i, { held: e(a) }), c = jt(l, "", c, { "--at": e(r) }), u.disabled = m, ue(v, "aria-valuetext", `${n.size ?? ""} pixels tall`), ja(v, e(r) * 100), p.disabled = w;
    },
    [
      () => Cs(n.size, -1) === null,
      () => Cs(n.size, 1) === null
    ]
  ), V("click", u, () => s(-1)), V("input", v, (m) => n.onzoom(Yu(m.currentTarget.valueAsNumber))), V("keydown", v, o), V("pointerdown", v, () => _(a, !0)), V("pointerup", v, () => _(a, !1)), St("pointercancel", v, () => _(a, !1)), V("change", v, () => _(a, !1)), V("click", p, () => s(1)), y(t, l), Rt();
}
It([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const Hr = (t, n = Ft, a = Ft, r = Ft, s) => {
  let o = /* @__PURE__ */ Bs(() => zl(s?.(), !1));
  var l = jp(), i = f(l);
  Fs(i, {
    get name() {
      return n();
    }
  }), F(() => {
    ue(l, "aria-label", a()), l.disabled = e(o);
  }), V("click", l, function(...c) {
    r()?.apply(this, c);
  }), y(t, l);
}, ji = (t, n = Ft, a = Ft, r = Ft, s = Ft) => {
  var o = qp();
  bt(o, 21, a, (l) => l.value, (l, i) => {
    var c = Hp();
    let u;
    var d = f(c);
    F(() => {
      u = Je(c, 1, "segment svelte-cmxzsd", null, u, { on: e(i).value === r() }), ue(c, "aria-checked", e(i).value === r()), j(d, e(i).label);
    }), V("click", c, () => s()(e(i).value)), y(l, c);
  }), F(() => ue(o, "aria-label", n())), y(t, o);
};
var Dp = /* @__PURE__ */ T('<span class="badge svelte-cmxzsd"> </span>'), Fp = /* @__PURE__ */ T('<button aria-haspopup="dialog"><!> <!></button>'), jp = /* @__PURE__ */ T('<button class="tool svelte-cmxzsd"><!></button>'), Bp = /* @__PURE__ */ T("<!> <!> <!>", 1), Hp = /* @__PURE__ */ T('<button role="radio" data-item=""> </button>'), qp = /* @__PURE__ */ T('<div class="segments" role="radiogroup" data-row=""></div>'), Yp = /* @__PURE__ */ T('<button aria-label="Sign out"><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd">Sign out</span></span></button>'), Up = /* @__PURE__ */ T('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Wp = /* @__PURE__ */ T('<div class="chips svelte-cmxzsd"></div>'), Kp = /* @__PURE__ */ T('<small class="svelte-cmxzsd"> </small>'), Gp = /* @__PURE__ */ T('<strong class="svelte-cmxzsd"> </strong> <!>', 1), Xp = /* @__PURE__ */ T('<strong class="svelte-cmxzsd">Tap photos</strong>'), Vp = /* @__PURE__ */ T('<button class="word go svelte-cmxzsd">Stack</button>'), Zp = /* @__PURE__ */ T('<button class="word go svelte-cmxzsd"> </button>'), Jp = /* @__PURE__ */ T('<button class="word svelte-cmxzsd">Copy ids</button> <!> <!>', 1), Qp = /* @__PURE__ */ T('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), $p = /* @__PURE__ */ T("<!> <!> <!> <!>", 1), e1 = /* @__PURE__ */ T("<!> <!> <!> <!> <!>", 1), t1 = /* @__PURE__ */ T('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), n1 = /* @__PURE__ */ T('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), a1 = /* @__PURE__ */ T('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), r1 = /* @__PURE__ */ T('<section class="svelte-cmxzsd"><!></section>'), s1 = /* @__PURE__ */ T('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), o1 = /* @__PURE__ */ T('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), l1 = /* @__PURE__ */ T('<div class="styles svelte-cmxzsd"><!></div>'), i1 = /* @__PURE__ */ T('<div class="stacks svelte-cmxzsd"><!></div>'), c1 = /* @__PURE__ */ T('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function u1(t, n) {
  At(n, !0);
  const a = (te, me = Ft, Be = Ft, ve = Ft, Ie) => {
    let st = /* @__PURE__ */ Bs(() => zl(Ie?.(), 0));
    var De = Fp();
    let $e;
    var vt = f(De);
    Fs(vt, {
      get name() {
        return Be();
      }
    });
    var gt = h(vt, 2);
    {
      var dt = (ot) => {
        var xt = Dp(), wt = f(xt);
        F(() => j(wt, e(st))), y(ot, xt);
      };
      X(gt, (ot) => {
        e(st) && ot(dt);
      });
    }
    F(() => {
      $e = Je(De, 1, "tool svelte-cmxzsd", null, $e, { on: e(oe) === me() }), ue(De, "aria-label", ve()), ue(De, "aria-expanded", e(oe) === me());
    }), V("click", De, (ot) => Pe(me(), ot)), y(te, De);
  }, r = (te) => {
    var me = Bp(), Be = Qe(me);
    a(Be, () => "stacks", () => "stacks", () => "Stacks");
    var ve = h(Be, 2);
    a(ve, () => "zoom", () => "zoom", () => "Zoom");
    var Ie = h(ve, 2);
    Hr(Ie, () => e(ae) === "dark" ? "sun" : "moon", () => e(ae) === "dark" ? "White background" : "Black background", () => () => _(ae, Ql(e(ae) === "dark" ? "light" : "dark"), !0)), y(te, me);
  };
  let s = ne(n, "facets", 3, null), o = ne(n, "filters", 19, () => ({})), l = ne(n, "sort", 3, "newest"), i = ne(n, "dates", 3, null), c = ne(n, "stacking", 19, () => ({ on: !1, level: null })), u = ne(n, "total", 3, null), d = ne(n, "tiles", 3, null), g = ne(n, "stacked", 3, null), v = ne(n, "loading", 3, !1), p = ne(n, "day", 3, null), x = ne(n, "selecting", 3, !1), m = ne(n, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), w = ne(n, "onfilter", 3, () => {
  }), k = ne(n, "onsort", 3, () => {
  }), E = ne(n, "mixes", 3, null), z = ne(n, "mix", 19, () => ({})), O = ne(n, "onmix", 3, () => {
  }), H = ne(n, "ondates", 3, () => {
  }), R = ne(n, "onstack", 3, () => {
  }), P = ne(n, "onzoom", 3, () => {
  }), L = ne(n, "onclear", 3, () => {
  }), I = ne(n, "onday", 3, () => {
  }), S = ne(n, "onleaveday", 3, () => {
  }), N = ne(n, "onselecting", 3, () => {
  }), q = ne(n, "oncopy", 3, () => {
  }), K = ne(n, "onstackthese", 3, null), G = ne(n, "ontakeout", 3, null), ye = ne(n, "seeingOut", 3, !1), se = ne(n, "fixing", 3, !1), ie = ne(
    n,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), oe = /* @__PURE__ */ $(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom"
  ), be = /* @__PURE__ */ $(0), W = null, le = /* @__PURE__ */ $(null), ae = /* @__PURE__ */ $(Nt(Jl())), Q = /* @__PURE__ */ $(
    !1
    // the corner's icon has opened into its words
  );
  const Se = /* @__PURE__ */ Y(() => d() ?? u()), Ee = /* @__PURE__ */ Y(() => c().on ? g() ?? 0 : 0), _e = /* @__PURE__ */ Y(() => zu(s(), o())), Ae = /* @__PURE__ */ Y(() => Cu(e(_e), o())), Re = /* @__PURE__ */ Y(() => x() && !p()), Ye = (te, me) => `${pt(te)} ${te === 1 ? me : me + "s"}`, fe = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Ce = /* @__PURE__ */ Y(() => s()?.sorts ?? []), ce = /* @__PURE__ */ Y(() => e(Ce).flatMap((te, me) => me % 2 ? [] : [
    {
      name: fe[te.value] ?? te.label,
      ways: e(Ce).slice(me, me + 2)
    }
  ])), we = /* @__PURE__ */ Y(() => e(ce).find(({ ways: te }) => te.some((me) => me.value === l()))), Ze = /* @__PURE__ */ Y(() => e(Ce).find((te) => te.value === l())?.label ?? "");
  function ct(te) {
    w()(te.dimension, o()[te.dimension].filter((me) => me !== te.value));
  }
  function Pe(te, me) {
    W = me.currentTarget;
    const { left: Be, width: ve } = W.getBoundingClientRect();
    _(be, Be + ve / 2), _(oe, e(oe) === te ? "" : te, !0);
  }
  function Me(te) {
    te.key !== "Escape" || !e(oe) || (_(oe, ""), W?.focus({ preventScroll: !0 }));
  }
  function Ve() {
    e(Q) && ie()(), _(Q, !e(Q));
  }
  Ct(() => {
    if (!e(Q)) return;
    const te = setTimeout(() => _(Q, !1), 5e3);
    return () => clearTimeout(te);
  });
  function Ke(te) {
    te.target.closest(".out") || _(Q, !1), !(!e(oe) || te.target.closest(".popover, .pill")) && (te.preventDefault(), te.stopPropagation(), _(oe, ""));
  }
  Ct(() => {
    p()?.day, e(Re), _(oe, "");
  }), Ct(() => document.documentElement.style.setProperty("--rail", e(oe) ? "hidden" : "visible"));
  const et = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  pn(() => {
    const te = document.documentElement.style, me = new ResizeObserver(() => te.setProperty("--header-h", `calc(${e(le).offsetHeight}px - var(--header-top))`));
    me.observe(e(le));
    for (const [Be, ve] of Object.entries(et)) te.setProperty(Be, ve);
    return () => {
      me.disconnect();
      for (const Be in et) te.removeProperty(Be);
    };
  });
  var rt = c1();
  St("keydown", Vt, Me), St("click", Vt, Ke, !0);
  var mt = Qe(rt), Oe = f(mt);
  let Ge;
  var de = f(Oe), ge = h(Oe, 2), ze = f(ge), ke = h(ge, 2);
  {
    var ut = (te) => {
      var me = Yp();
      let Be;
      var ve = f(me);
      Fs(ve, { name: "out" }), F(() => {
        Be = Je(me, 1, "out svelte-cmxzsd", null, Be, { open: e(Q) }), ue(me, "aria-expanded", e(Q));
      }), V("click", me, Ve), y(te, me);
    };
    X(ke, (te) => {
      ie() && !p() && te(ut);
    });
  }
  var ft = h(ke, 2);
  {
    var kt = (te) => {
      var me = Wp();
      bt(me, 21, () => e(Ae), (Be) => Be.dimension + " " + Be.value, (Be, ve) => {
        var Ie = Up(), st = f(Ie), De = f(st);
        F(() => {
          ue(Ie, "aria-label", `Remove ${e(ve).title ?? ""}: ${e(ve).label ?? ""}`), j(De, e(ve).label);
        }), V("click", Ie, () => ct(e(ve))), y(Be, Ie);
      }), y(te, me);
    };
    X(ft, (te) => {
      e(Ae).length && !p() && te(kt);
    });
  }
  Pn(mt, (te) => _(le, te), () => e(le));
  var Z = h(mt, 2);
  let re;
  var Le = f(Z);
  {
    var Ne = (te) => {
      var me = Qp(), Be = Qe(me);
      Hr(Be, () => "close", () => "Stop selecting", () => () => N()(!1));
      var ve = h(Be, 2), Ie = f(ve);
      {
        var st = (gt) => {
          var dt = Gp(), ot = Qe(dt), xt = f(ot), wt = h(ot, 2);
          {
            var yt = (_t) => {
              var Tt = Kp(), Et = f(Tt);
              F((Pt) => j(Et, Pt), [() => Ye(m().stacks, "stack")]), y(_t, Tt);
            };
            X(wt, (_t) => {
              m().stacks && _t(yt);
            });
          }
          F((_t) => j(xt, _t), [() => Ye(m().photos, "photo")]), y(gt, dt);
        }, De = (gt) => {
          var dt = Xp();
          y(gt, dt);
        };
        X(Ie, (gt) => {
          m().photos ? gt(st) : gt(De, -1);
        });
      }
      var $e = h(ve, 2);
      {
        var vt = (gt) => {
          var dt = Jp(), ot = Qe(dt), xt = h(ot, 2);
          {
            var wt = (Tt) => {
              var Et = Vp();
              F(() => Et.disabled = se()), V("click", Et, () => K()()), y(Tt, Et);
            };
            X(xt, (Tt) => {
              K() && Tt(wt);
            });
          }
          var yt = h(xt, 2);
          {
            var _t = (Tt) => {
              var Et = Zp(), Pt = f(Et);
              F(() => {
                Et.disabled = se(), j(Pt, ye() ? "Put back" : "Take out");
              }), V("click", Et, () => G()()), y(Tt, Et);
            };
            X(yt, (Tt) => {
              G() && Tt(_t);
            });
          }
          V("click", ot, () => q()()), y(gt, dt);
        };
        X($e, (gt) => {
          m().photos && gt(vt);
        });
      }
      y(te, me);
    }, at = (te) => {
      var me = $p(), Be = Qe(me);
      Hr(Be, () => "close", () => "Back to all photos", () => () => S()());
      var ve = h(Be, 2);
      Hr(ve, () => "back", () => "Previous day", () => () => I()(p().previous), () => !p().previous);
      var Ie = h(ve, 2);
      Hr(Ie, () => "next", () => "Next day", () => () => I()(p().next), () => !p().next);
      var st = h(Ie, 2);
      r(st), y(te, me);
    }, ht = (te) => {
      var me = e1(), Be = Qe(me);
      a(Be, () => "filters", () => "filter", () => "Filters", () => e(Ae).length);
      var ve = h(Be, 2);
      a(ve, () => "sort", () => "sort", () => "Sort");
      var Ie = h(ve, 2);
      {
        var st = (vt) => {
          a(vt, () => "mix", () => "mix", () => "Style");
        };
        X(Ie, (vt) => {
          E() && vt(st);
        });
      }
      var De = h(Ie, 2);
      r(De);
      var $e = h(De, 2);
      Hr($e, () => "select", () => "Select", () => () => N()(!0)), y(te, me);
    };
    X(Le, (te) => {
      e(Re) ? te(Ne) : p() ? te(at, 1) : te(ht, -1);
    });
  }
  hn(Z, (te) => gn?.(te));
  var je = h(Z, 2);
  {
    var U = (te) => {
      ks(te, {
        label: "Filters",
        get from() {
          return e(be);
        },
        children: (me, Be) => {
          var ve = n1(), Ie = Qe(ve), st = h(f(Ie), 2);
          {
            var De = (gt) => {
              var dt = t1(), ot = Qe(dt), xt = f(ot), wt = h(ot, 2);
              F((yt) => j(xt, yt), [
                () => e(Se) === null ? "" : Ye(e(Se), "photo")
              ]), V("click", wt, () => L()()), y(gt, dt);
            };
            X(st, (gt) => {
              e(Ae).length && gt(De);
            });
          }
          var $e = h(Ie, 2), vt = f($e);
          Ou(vt, {
            get dimensions() {
              return e(_e);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return w();
            }
          }), y(me, ve);
        },
        $$slots: { default: !0 }
      });
    }, pe = (te) => {
      ks(te, {
        label: "Sort",
        get from() {
          return e(be);
        },
        children: (me, Be) => {
          var ve = o1(), Ie = h(Qe(ve), 2), st = f(Ie);
          bt(st, 21, () => e(ce), (dt) => dt.name, (dt, ot) => {
            var xt = a1();
            let wt;
            var yt = f(xt), _t = f(yt);
            F(() => {
              wt = Je(xt, 1, "item svelte-cmxzsd", null, wt, { on: e(ot) === e(we) }), ue(xt, "aria-checked", e(ot) === e(we)), j(_t, e(ot).name);
            }), V("click", xt, () => e(ot) !== e(we) && k()(e(ot).ways[0].value)), y(dt, xt);
          });
          var De = h(st, 2);
          {
            var $e = (dt) => {
              var ot = r1(), xt = f(ot);
              ji(xt, () => "Order", () => e(we).ways, l, k), y(dt, ot);
            };
            X(De, (dt) => {
              e(we) && dt($e);
            });
          }
          var vt = h(De, 2);
          {
            var gt = (dt) => {
              var ot = s1(), xt = h(f(ot), 2);
              ji(xt, () => "Dates", () => Wl, i, H), _a(3, ot, () => Cp, () => ({ duration: 200 })), y(dt, ot);
            };
            X(vt, (dt) => {
              i() !== null && dt(gt);
            });
          }
          y(me, ve);
        },
        $$slots: { default: !0 }
      });
    }, Fe = (te) => {
      ks(te, {
        label: "Style",
        get from() {
          return e(be);
        },
        children: (me, Be) => {
          var ve = l1(), Ie = f(ve);
          Iu(Ie, {
            get groups() {
              return E();
            },
            get mix() {
              return z();
            },
            get onmix() {
              return O();
            }
          }), y(me, ve);
        },
        $$slots: { default: !0 }
      });
    }, We = (te) => {
      ks(te, {
        label: "Stacks",
        get from() {
          return e(be);
        },
        children: (me, Be) => {
          var ve = i1(), Ie = f(ve);
          {
            let st = /* @__PURE__ */ Y(() => s()?.stacking), De = /* @__PURE__ */ Y(() => !v() && u() !== null && u() === d());
            Du(Ie, {
              get stacking() {
                return c();
              },
              get offered() {
                return e(st);
              },
              get selected() {
                return m();
              },
              get none() {
                return e(De);
              },
              get onstack() {
                return R();
              }
            });
          }
          y(me, ve);
        },
        $$slots: { default: !0 }
      });
    }, Ue = (te) => {
      ks(te, {
        label: "Zoom",
        get from() {
          return e(be);
        },
        slim: !0,
        children: (me, Be) => {
          Ip(me, {
            get size() {
              return n.size;
            },
            get onzoom() {
              return P();
            }
          });
        },
        $$slots: { default: !0 }
      });
    };
    X(je, (te) => {
      e(oe) === "filters" ? te(U) : e(oe) === "sort" ? te(pe, 1) : e(oe) === "mix" && E() ? te(Fe, 2) : e(oe) === "stacks" ? te(We, 3) : e(oe) === "zoom" && te(Ue, 4);
    });
  }
  F(
    (te, me) => {
      ue(Oe, "aria-busy", v()), Ge = Je(Oe, 1, "svelte-cmxzsd", null, Ge, { loading: v() }), j(de, te), j(ze, me), re = Je(Z, 1, "glass pill svelte-cmxzsd", null, re, { picking: e(Re) });
    },
    [
      () => p() ? Ya(p().day, "short") : e(Se) === null ? "Photos" : Ye(e(Se), "photo"),
      () => [
        p() ? e(Se) !== null && Ye(e(Se), "photo") : e(Ze),
        e(Ee) > 0 && Ye(e(Ee), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), y(t, rt), Rt();
}
It(["click"]);
const d1 = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/api/take-out", "That was not saved."],
  ["/logout", "You are still signed in."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], Bi = "That photo is no longer in the library.", Hi = "The file for that photo is not where it should be.", f1 = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Bi,
  "/api/reveal 404": Bi,
  "/api/reveal 403": Hi,
  "/api/reveal 409": Hi
};
function v1(t, n = !1) {
  const a = String(t), [, r, s] = a.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const o = d1.find(([i]) => r.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: f1[`${r} ${s}`] ?? o, again: !1 };
    const l = n && a.includes("503 (library)");
    return { text: n ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(a) ? { text: n ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function h1(t) {
  const n = t - 1;
  return n * n * n + 1;
}
function g1(t, { from: n, to: a }, r = {}) {
  var { delay: s = 0, duration: o = (R) => Math.sqrt(R) * 120, easing: l = h1 } = r, i = getComputedStyle(t), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= t.clientWidth, d /= t.clientHeight;
  var g = p1(t), v = t.clientWidth / a.width / g, p = t.clientHeight / a.height / g, x = n.left + n.width * u, m = n.top + n.height * d, w = a.left + a.width * u, k = a.top + a.height * d, E = (x - w) * v, z = (m - k) * p, O = n.width / a.width, H = n.height / a.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(E * E + z * z)) : o,
    easing: l,
    css: (R, P) => {
      var L = P * E, I = P * z, S = R + P * O, N = R + P * H;
      return `transform: ${c} translate(${L}px, ${I}px) scale(${S}, ${N});`;
    }
  };
}
function p1(t) {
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
function m1(t) {
  const n = t.reduce((a, r) => r.shas.length > a.shas.length ? r : a);
  return { action: "join", photos: t.flatMap((a) => a.shas), stack: n.key };
}
function _1(t, n) {
  const a = t.filter((r) => r.id !== n.id).map((r) => r.s);
  return { action: "cover", photos: [n.s], over: a };
}
function b1(t) {
  return { action: "remove", photos: [t.s] };
}
function w1(t, n = []) {
  return { action: "reset", photos: [...t.map((a) => a.s), ...n] };
}
function y1(t) {
  return t?.endsWith("-alone") ?? !1;
}
const x1 = 25;
function qi(t, n, a) {
  const r = [];
  let s = 1 / 0;
  for (const o of t) {
    const l = jo(o) * a;
    s + vn + l > n && (r.push([]), s = -vn), r.at(-1).push(l), s += vn + l;
  }
  return r;
}
function Yi(t, n, a) {
  if (!t.length || n <= 0 || a <= 0)
    return t.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let r = 0, s = Math.min(a, n / Math.max(...t.map(jo)));
  const o = (d) => {
    const g = qi(t, n, d).length;
    return g * d + vn * (g - 1) <= a;
  };
  o(s) && (r = s);
  for (let d = 0; d < x1 && r < s; d++) {
    const g = (r + s) / 2;
    o(g) ? r = g : s = g;
  }
  const l = qi(t, n, r), i = (d) => d.reduce((g, v) => g + v, 0) + vn * (d.length - 1), c = (n - Math.max(...l.map(i))) / 2, u = (a - l.length * r - vn * (l.length - 1)) / 2;
  return l.flatMap((d, g) => {
    let v = c;
    return d.map((p) => {
      const x = {
        x: Math.round(v),
        y: Math.round(u + g * (r + vn)),
        w: Math.round(p),
        h: Math.round(r)
      };
      return v += p + vn, x;
    });
  });
}
function Ui(t, n) {
  if (!t || !n.w || !n.h) return null;
  const a = t.x + t.w / 2 - (n.x + n.w / 2), r = t.y + t.h / 2 - (n.y + n.h / 2);
  return `translate(${a}px, ${r}px) scale(${t.w / n.w}, ${t.h / n.h})`;
}
function k1(t, n) {
  if (!n || t.length < 2) return -1;
  const a = t.findIndex((r) => r.id === n.id);
  return a >= 0 ? a : Math.min(n.at, t.length - 1);
}
const Wr = { scale: 1, x: 0, y: 0 }, S1 = 8, M1 = 2, E1 = 2e-3, T1 = 0.01, A1 = 33, R1 = (t, n, a) => Math.max(S1, M1 * n / (Math.max(t.w, t.h, 1) * a)), P1 = ({ deltaY: t, deltaMode: n, ctrlKey: a }) => Math.exp(-t * (n === 1 ? A1 : 1) * (a && Math.abs(t) < 50 ? T1 : E1));
function Wi(t, n, a, r) {
  const s = Math.max(0, (n - a) / 2);
  return Math.min(Math.max(t, Math.min(0, -s - r)), Math.max(0, s - r));
}
function Uu(t, n, a, r, s) {
  return t.scale <= 1 ? Wr : {
    scale: t.scale,
    x: Wi(t.x + n, r.w * t.scale, s.w, r.x + r.w / 2 - s.w / 2),
    y: Wi(t.y + a, r.h * t.scale, s.h, r.y + r.h / 2 - s.h / 2)
  };
}
function z1(t, n, a, r, s, o) {
  const l = Math.min(Math.max(t.scale * n, 1), o), i = l / t.scale, c = a.x - (r.x + r.w / 2), u = a.y - (r.y + r.h / 2);
  return Uu({ ...t, scale: l }, (c - t.x) * (1 - i), (u - t.y) * (1 - i), r, s);
}
const tl = (t) => {
  var n = C1();
  y(t, n);
};
var C1 = /* @__PURE__ */ Un('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), O1 = /* @__PURE__ */ T('<img class="full svelte-5g1i2z" alt="" draggable="false" decoding="async"/>'), L1 = /* @__PURE__ */ T('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/> <!>', 1), N1 = /* @__PURE__ */ T('<button class="picture svelte-5g1i2z" type="button"><!></button>'), I1 = /* @__PURE__ */ T('<div class="picture svelte-5g1i2z"><!></div>'), D1 = /* @__PURE__ */ T('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), F1 = /* @__PURE__ */ T('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), j1 = /* @__PURE__ */ T('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), B1 = /* @__PURE__ */ T("<div><!> <!></div>"), H1 = /* @__PURE__ */ T('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), q1 = /* @__PURE__ */ T('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), Y1 = /* @__PURE__ */ T('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), U1 = /* @__PURE__ */ T('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), W1 = /* @__PURE__ */ T('<button type="button" class="svelte-5g1i2z"> </button>'), K1 = /* @__PURE__ */ T('<button class="reset svelte-5g1i2z" type="button"> </button>'), G1 = /* @__PURE__ */ T('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function X1(t, n) {
  At(n, !0);
  const a = (D, qe = Ft, Xe = Ft, Lt = Ft) => {
    var Xt = L1(), Kt = Qe(Xt), un = h(Kt, 2);
    let Dn;
    var Zn = h(un, 2);
    {
      var fr = (Jn) => {
        var tn = O1();
        F((Qt) => ue(tn, "src", Qt), [() => Vf(qe().s)]), St("load", tn, (Qt) => {
          const Fn = (
            /** @type {HTMLImageElement} */
            Qt.currentTarget
          );
          Fn.classList.add("loaded"), _(Ye, Math.max(Fn.naturalWidth, Fn.naturalHeight), !0);
        }), y(Jn, tn);
      };
      X(Zn, (Jn) => {
        qe().id === e(Ce) && Jn(fr);
      });
    }
    F(
      (Jn, tn, Qt) => {
        ue(Kt, "src", Jn), ue(Kt, "decoding", on && !Lt() ? "async" : "sync"), ue(un, "src", tn), ue(un, "decoding", e(W) >= 0 ? "sync" : "async"), Dn = Je(un, 1, "svelte-5g1i2z", null, Dn, Qt);
      },
      [
        () => Gr(qe().s),
        () => wo(qe().s, Math.max(Xe().w, Xe().h) * devicePixelRatio),
        () => ({ loaded: e(ye).has(qe().id) })
      ]
    ), St("load", un, () => _(ye, new Set(e(ye)).add(qe().id), !0)), y(D, Xt);
  };
  let r = ne(n, "frames", 19, () => []), s = ne(n, "cover", 3, null), o = ne(n, "origin", 3, null), l = ne(n, "prints", 19, () => /* @__PURE__ */ new Map()), i = ne(n, "caption", 3, async () => null), c = ne(n, "onsameday", 3, null), u = ne(n, "name", 3, null), d = ne(n, "onfix", 3, () => {
  }), g = ne(n, "fixing", 3, !1), v = ne(n, "still", 3, !1), p = ne(n, "back", 3, !1), x = ne(n, "forward", 3, !1), m = ne(n, "onstep", 3, () => {
  }), w = ne(n, "onreveal", 3, null), k = ne(n, "ontakeout", 3, null), E = ne(n, "seeingOut", 3, !1), z = ne(n, "onclose", 3, () => {
  }), O = /* @__PURE__ */ $(Nt(document.documentElement.clientWidth)), H = /* @__PURE__ */ $(Nt(document.documentElement.clientHeight));
  const R = 84, P = 44, L = /* @__PURE__ */ Y(() => e(O) < 640), I = /* @__PURE__ */ Y(() => e(L) ? 64 : 28), S = /* @__PURE__ */ Y(() => e(L) ? 12 : 72), N = /* @__PURE__ */ Y(() => r().length > 1), q = /* @__PURE__ */ Y(() => e(N) ? `${r().length} photos in this stack` : "One photo"), K = /* @__PURE__ */ Y(() => r().findIndex((D) => D.id === s()));
  let G = /* @__PURE__ */ $(null), ye = /* @__PURE__ */ $(Nt(/* @__PURE__ */ new Set()));
  const se = /* @__PURE__ */ Y(() => Math.max(0, e(O) - e(S) * 2)), ie = /* @__PURE__ */ Y(() => Math.max(0, e(H) - e(I) - R)), oe = /* @__PURE__ */ Y(() => Yi(r(), e(se), e(ie)));
  let be = /* @__PURE__ */ $(null);
  const W = /* @__PURE__ */ Y(() => k1(r(), e(be))), le = /* @__PURE__ */ Y(() => e(oe).map((D, qe) => qe === e(W) ? Yi([r()[qe]], e(se), e(ie))[0] : D)), ae = /* @__PURE__ */ Y(() => e(W) >= 0 ? `${e(W) + 1} of ${r().length}` : `${r().length} photos`), Q = /* @__PURE__ */ Y(() => r()[e(W) >= 0 ? e(W) : Math.max(0, e(K))]), Se = 200, Ee = /* @__PURE__ */ Y(() => e(N) ? e(W) : 0);
  let _e = /* @__PURE__ */ $(Wr), Ae = /* @__PURE__ */ $(
    1
    // the browser's own zoom, which a touch screen has
  ), Re = /* @__PURE__ */ $(
    ""
    // and where in the page that is, which a finger moves
  ), Ye = /* @__PURE__ */ $(
    0
    // the longer side of the photograph at its own size, once it is here
  ), fe = /* @__PURE__ */ $(
    null
    // the drag: `{x, y}` where the pointer was, and whether it has `gone` anywhere
  ), Ce = /* @__PURE__ */ $(null);
  const ce = /* @__PURE__ */ Y(() => ({ w: e(O), h: e(H) })), we = (D) => ({
    ...e(le)[D],
    x: e(le)[D].x + e(S),
    y: e(le)[D].y + e(I)
  });
  function Ze(D) {
    if (e(Ee) < 0 || e(Ue) || (D.preventDefault(), e(fe))) return;
    Z();
    const qe = we(e(Ee)), Xe = R1(qe, e(Ve) === e(Ce) ? e(Ye) : 0, devicePixelRatio);
    _(_e, z1(e(_e), P1(D), { x: D.clientX, y: D.clientY }, qe, e(ce), Xe));
  }
  function ct(D) {
    e(_e).scale <= 1 || D.pointerType === "touch" || _(fe, { x: D.clientX, y: D.clientY, gone: !1 }, !0);
  }
  function Pe(D) {
    if (!e(fe)) return;
    const [qe, Xe] = [D.clientX - e(fe).x, D.clientY - e(fe).y];
    !e(fe).gone && Math.hypot(qe, Xe) < 4 || (_(_e, Uu(e(_e), qe, Xe, we(e(Ee)), e(ce))), _(fe, { x: D.clientX, y: D.clientY, gone: !0 }, !0));
  }
  function Me() {
    if (e(fe)?.gone) {
      const D = (qe) => qe.stopPropagation();
      window.addEventListener("click", D, { capture: !0, once: !0 }), setTimeout(() => window.removeEventListener("click", D, { capture: !0 }));
    }
    _(fe, null);
  }
  const Ve = /* @__PURE__ */ Y(() => r()[e(Ee)]?.id);
  Ct(() => {
    e(Ve), _(_e, Wr), _(fe, null);
  });
  function Ke() {
    const D = window.visualViewport, qe = D.offsetLeft + D.width / 2, Xe = D.offsetTop + D.height / 2, Lt = (Xt) => {
      const Kt = we(Xt);
      return Math.hypot(Kt.x + Kt.w / 2 - qe, Kt.y + Kt.h / 2 - Xe);
    };
    return r().reduce((Xt, Kt, un) => Lt(un) < Lt(Xt) ? un : Xt, 0);
  }
  Ct(() => {
    const D = e(_e).scale * e(Ae);
    if (e(Ee) < 0 && e(Re), e(Ue) || (e(Ee) < 0 || on) && D <= 1.01) return;
    const qe = setTimeout(
      () => {
        const Xe = e(Ee) < 0 ? Ke() : e(Ee);
        if (!e(le)[Xe]) return;
        const Lt = Math.max(e(le)[Xe].w, e(le)[Xe].h) * devicePixelRatio * D;
        !Xf(Lt) || e(Ce) === r()[Xe].id || (_(Ye, 0), _(Ce, r()[Xe].id, !0));
      },
      Se
    );
    return () => clearTimeout(qe);
  }), pn(() => {
    const D = window.visualViewport, qe = () => {
      _(Ae, D.scale, !0), _(Re, `${D.offsetLeft} ${D.offsetTop}`);
    };
    qe();
    for (const Xe of ["resize", "scroll"]) D.addEventListener(Xe, qe);
    return () => {
      for (const Xe of ["resize", "scroll"]) D.removeEventListener(Xe, qe);
    };
  });
  function et(D, qe, Xe) {
    const Lt = D.id === s() || Xe === e(W) ? o() : l().get(D.id);
    return Lt ? Ui(
      {
        x: Lt.left - e(S),
        y: Lt.top - e(mt) - e(I),
        w: Lt.width,
        h: Lt.height
      },
      qe
    ) : null;
  }
  let rt = window.scrollY, mt = /* @__PURE__ */ $(0);
  Ct(() => {
    o(), rt = window.scrollY;
  });
  let Oe = /* @__PURE__ */ $(null);
  const Ge = /* @__PURE__ */ Y(() => e(Q)?.id);
  Ct(() => {
    const D = e(Ge);
    let qe = !0;
    const Xe = setTimeout(
      async () => {
        const Lt = await i()(D);
        qe && _(Oe, Lt, !0);
      },
      90
    );
    return () => {
      qe = !1, clearTimeout(Xe);
    };
  });
  const de = 220, ge = 110, ze = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let ke = /* @__PURE__ */ $(null), ut = null, ft = 0;
  const kt = (D) => e(G)?.querySelectorAll(".frame")[D];
  function Z() {
    ut?.cancel(), ut = null, _(ke, null);
  }
  async function re(D, qe) {
    const Xe = e(G).querySelector(".frames").getBoundingClientRect(), Lt = kt(D).getBoundingClientRect();
    if (Z(), _(be, qe, !0), ze() || (_(ke, r()[D].id, !0), await cr(), !e(
      G
      // closed meanwhile
    ))) return;
    const Xt = {
      x: Lt.left - Xe.left,
      y: Lt.top - Xe.top,
      w: Lt.width,
      h: Lt.height
    }, Kt = kt(D)?.animate({ transform: [Ui(Xt, e(le)[D]) ?? "none", "none"] }, {
      duration: de,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Kt) return Z();
    ut = Kt, Kt.onfinish = () => ut === Kt && Z();
  }
  let Le = !1;
  function Ne(D, qe) {
    e(Ue) || (Le = qe, re(D, { id: r()[D].id, at: D }), e(G).focus({ preventScroll: !0 }));
  }
  async function at() {
    const D = e(W);
    _(_e, Wr), await re(D, null), Le && e(G) && kt(D)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function ht(D) {
    const qe = e(W) + D;
    qe < 0 || qe >= r().length || (Z(), _(be, { id: r()[qe].id, at: qe }, !0));
  }
  Ct(() => {
    e(W), r().length < 2 && _(be, null), cr().then(() => {
      document.activeElement === document.body && e(G)?.focus({ preventScroll: !0 });
    });
  });
  const je = 1600;
  let U = /* @__PURE__ */ $(!1), pe = 0;
  function Fe() {
    _(U, !1), clearTimeout(pe), pe = setTimeout(() => _(U, !0), je);
  }
  const We = 220;
  let Ue = /* @__PURE__ */ $(!1), te = 0;
  function me() {
    e(Ue) || (Z(), _(_e, Wr), _(mt, window.scrollY - rt), _(Ue, !0), te = setTimeout(z(), We));
  }
  function Be(D, qe = !1) {
    if (e(Ue)) return;
    if (e(W) < 0) {
      m()(D, qe);
      return;
    }
    const Xe = performance.now();
    qe && Xe - ft < ge || (ft = Xe, ht(D));
  }
  function ve(D) {
    const qe = [...e(G).querySelectorAll("button:not(:disabled)")].filter((Xt) => Xt.checkVisibility({ visibilityProperty: !0 })), Xe = qe.indexOf(document.activeElement), Lt = Xe >= 0 || document.activeElement === e(G);
    (D.shiftKey ? Xe > 0 : Lt && Xe < qe.length - 1) || (D.preventDefault(), qe.at(D.shiftKey ? -1 : 0)?.focus());
  }
  function Ie(D) {
    if (!(D.altKey || D.ctrlKey || D.metaKey)) {
      if (D.key === "Tab") {
        ve(D);
        return;
      }
      if (D.key === "Escape") {
        e(_e).scale > 1 ? _(_e, Wr) : e(W) >= 0 && !e(Ue) ? at() : me();
        return;
      }
      if ((D.key === "Enter" || D.key === " ") && D.target === e(G)) {
        if (D.preventDefault(), D.repeat || !e(N)) return;
        e(W) >= 0 ? at() : Ne(Math.max(0, e(K)), !1);
        return;
      }
      D.key !== "ArrowLeft" && D.key !== "ArrowRight" || (D.preventDefault(), Be(D.key === "ArrowLeft" ? -1 : 1, D.repeat));
    }
  }
  function st(D) {
    D.button !== 0 || !e(G).contains(D.target) || (D.target.closest(".frame.near") && ct(D), D.target.closest(".frame, .lane, .actions") || me());
  }
  pn(() => (e(G)?.focus(), Fe(), () => {
    ut?.cancel(), clearTimeout(pe), clearTimeout(te);
  }));
  var De = G1();
  St("keydown", Vt, Ie), St("pointerdown", Vt, st), St("pointermove", Vt, (D) => (Fe(), Pe(D))), St("pointerup", Vt, Me), St("pointercancel", Vt, Me);
  let $e;
  jt(De, "", {}, { "--leave": "220ms" });
  var vt = f(De);
  let gt, dt;
  bt(vt, 31, r, (D) => D.id, (D, qe, Xe) => {
    var Lt = B1();
    let Xt, Kt;
    var un = f(Lt);
    {
      var Dn = (tn) => {
        var Qt = N1(), Fn = f(Qt);
        a(Fn, () => e(qe), () => e(le)[e(Xe)], () => e(Xe) === e(K)), F(() => ue(Qt, "aria-label", e(Xe) === e(W) ? "Back to the whole stack" : `Enlarge photo ${e(Xe) + 1} of ${r().length}${e(Xe) === e(K) ? ", the cover" : ""}`)), V("click", Qt, (Qa) => e(Xe) === e(W) ? at() : Ne(e(Xe), Qa.detail === 0)), y(tn, Qt);
      }, Zn = (tn) => {
        var Qt = I1(), Fn = f(Qt);
        a(Fn, () => e(qe), () => e(le)[e(Xe)], () => !0), y(tn, Qt);
      };
      X(un, (tn) => {
        e(N) ? tn(Dn) : tn(Zn, -1);
      });
    }
    var fr = h(un, 2);
    {
      var Jn = (tn) => {
        var Qt = j1();
        let Fn;
        var Qa = f(Qt);
        {
          var Pr = (jn) => {
            var Tn = D1(), $a = f(Tn);
            tl($a), y(jn, Tn);
          }, vr = (jn) => {
            var Tn = F1(), $a = f(Tn);
            tl($a), V("click", Tn, () => d()("cover", e(qe))), y(jn, Tn);
          };
          X(Qa, (jn) => {
            e(Xe) === e(K) ? jn(Pr) : jn(vr, -1);
          });
        }
        var ua = h(Qa, 2);
        F(() => Fn = Je(Qt, 1, "tools svelte-5g1i2z", null, Fn, {
          small: e(le)[e(Xe)].w < 264,
          tiny: e(le)[e(Xe)].w < 130
        })), V("click", ua, () => d()("remove", e(qe))), y(tn, Qt);
      };
      X(fr, (tn) => {
        e(N) && u() && tn(Jn);
      });
    }
    F(
      (tn, Qt) => {
        Xt = Je(Lt, 1, "frame svelte-5g1i2z", null, Xt, tn), Kt = jt(Lt, "", Kt, Qt);
      },
      [
        () => ({
          cover: e(Xe) === e(K),
          large: e(Xe) === e(W),
          top: e(qe).id === e(ke),
          near: e(Xe) === e(Ee) && e(_e).scale > 1,
          held: e(Xe) === e(Ee) && e(fe) !== null,
          flies: e(Xe) === e(K) || l().has(e(qe).id) || e(Ue) && e(Xe) === e(W)
        }),
        () => ({
          left: `${e(le)[e(Xe)].x ?? ""}px`,
          top: `${e(le)[e(Xe)].y ?? ""}px`,
          width: `${e(le)[e(Xe)].w ?? ""}px`,
          height: `${e(le)[e(Xe)].h ?? ""}px`,
          "--flight": et(e(qe), e(le)[e(Xe)], e(Xe)),
          scale: e(Xe) === e(Ee) && e(_e).scale > 1 ? e(_e).scale : null,
          translate: e(Xe) === e(Ee) && e(_e).scale > 1 ? `${e(_e).x}px ${e(_e).y}px` : null
        })
      ]
    ), Lf(Lt, () => g1, () => ({ duration: e(W) >= 0 || ze() ? 0 : 220 })), y(D, Lt);
  });
  var ot = h(vt, 2);
  let xt;
  var wt = f(ot);
  {
    var yt = (D) => {
      var qe = H1(), Xe = f(qe);
      F(() => j(Xe, e(ae))), y(D, qe);
    };
    X(wt, (D) => {
      e(N) && D(yt);
    });
  }
  var _t = h(wt, 2), Tt = f(_t), Et = h(_t, 2);
  {
    var Pt = (D) => {
      var qe = q1(), Xe = Qe(qe);
      let Lt;
      var Xt = f(Xe);
      tl(Xt);
      var Kt = h(Xt, 1, !0), un = h(Xe, 2), Dn = f(un);
      F(() => {
        Lt = Je(Xe, 1, "crown svelte-5g1i2z", null, Lt, { on: e(W) === e(K) }), ue(Xe, "aria-disabled", e(W) === e(K)), j(Kt, e(W) === e(K) ? "Cover" : "Make cover"), j(Dn, e(L) ? "Take out" : "Take out of stack");
      }), V("click", Xe, () => e(W) !== e(K) && d()("cover", e(Q))), V("click", un, () => d()("remove", e(Q))), y(D, qe);
    }, ln = (D) => {
      var qe = Y1(), Xe = h(f(qe)), Lt = f(Xe);
      F(
        (Xt) => {
          qe.disabled = !e(Oe)?.day, j(Lt, Xt);
        },
        [() => e(Oe)?.day ? pt(e(Oe).count) : ""]
      ), V("click", qe, () => c()(s())), y(D, qe);
    };
    X(Et, (D) => {
      e(W) >= 0 && u() ? D(Pt) : c() && D(ln, 1);
    });
  }
  var Wt = h(Et, 2);
  {
    var En = (D) => {
      var qe = U1();
      F(() => ue(qe, "title", e(N) && e(W) < 0 ? "Show the cover in its folder" : null)), V("click", qe, () => w()(e(Q))), y(D, qe);
    };
    X(Wt, (D) => {
      w() && !(e(L) && e(W) >= 0) && D(En);
    });
  }
  var la = h(Wt, 2);
  {
    var Zt = (D) => {
      var qe = W1(), Xe = f(qe);
      F(() => j(Xe, E() ? "Put back" : "Take out")), V("click", qe, () => k()(e(Q))), y(D, qe);
    };
    X(la, (D) => {
      k() && (!e(N) || e(W) >= 0) && D(Zt);
    });
  }
  var mn = h(la, 2);
  {
    var zn = (D) => {
      var qe = K1(), Xe = f(qe);
      F(() => j(Xe, e(N) ? "Reset stack" : "Put back in stack")), V("click", qe, () => d()("reset")), y(D, qe);
    }, cn = /* @__PURE__ */ Y(() => e(W) < 0 && u() && (e(N) || y1(u())));
    X(mn, (D) => {
      e(cn) && D(zn);
    });
  }
  hn(ot, (D) => gn?.(D));
  var Jt = h(ot, 2);
  let Cn, ba;
  var ia = f(Jt);
  hn(ia, (D) => gn?.(D));
  var Va = h(Jt, 2);
  let Za, Ca;
  var yn = f(Va);
  hn(yn, (D) => gn?.(D));
  var Ja = h(Va, 2);
  let dr;
  var ca = f(Ja);
  hn(ca, (D) => gn?.(D)), Pn(De, (D) => _(G, D), () => e(G)), F(
    (D) => {
      $e = Je(De, 1, "glass pane svelte-5g1i2z", null, $e, {
        resting: e(U),
        leaving: e(Ue),
        still: v(),
        fixing: g()
      }), ue(De, "aria-label", e(q)), gt = Je(vt, 1, "frames svelte-5g1i2z", null, gt, { one: e(W) >= 0, moving: e(ke) !== null }), dt = jt(vt, "", dt, { inset: `${e(I) ?? ""}px ${e(S) ?? ""}px 84px` }), xt = Je(ot, 1, "glass actions svelte-5g1i2z", null, xt, { narrow: e(L) }), j(Tt, D), Cn = Je(Jt, 1, "lane svelte-5g1i2z", null, Cn, { narrow: e(L) }), ba = jt(Jt, "", ba, {
        width: "44px",
        left: `${(e(L) ? e(S) : (e(S) - P) / 2) ?? ""}px`
      }), ue(ia, "title", `${e(W) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ue(ia, "aria-label", e(W) >= 0 ? "Previous in this stack" : "Previous"), ia.disabled = e(W) >= 0 ? e(W) === 0 : !p(), Za = Je(Va, 1, "lane svelte-5g1i2z", null, Za, { narrow: e(L) }), Ca = jt(Va, "", Ca, {
        width: "44px",
        right: `${(e(L) ? e(S) : (e(S) - P) / 2) ?? ""}px`
      }), ue(yn, "title", `${e(W) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ue(yn, "aria-label", e(W) >= 0 ? "Next in this stack" : "Next"), yn.disabled = e(W) >= 0 ? e(W) === r().length - 1 : !x(), dr = jt(Ja, "", dr, {
        width: "44px",
        right: `${(e(L) ? e(S) : (e(S) - P) / 2) ?? ""}px`
      }), ue(ca, "title", e(W) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => e(Oe)?.day ? Ya(e(Oe).day, e(L) ? "short" : "long") : ""
    ]
  ), St("wheel", De, Ze), V("click", ia, () => Be(-1)), V("click", yn, () => Be(1)), V("click", ca, me), ur(De, "clientWidth", (D) => _(O, D)), ur(De, "clientHeight", (D) => _(H, D)), y(t, De), Rt();
}
It(["click"]);
var V1 = /* @__PURE__ */ T('<span class="err svelte-uzy12d"> </span>'), Z1 = /* @__PURE__ */ T('<span class="muted svelte-uzy12d"> </span>'), J1 = /* @__PURE__ */ T(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), Q1 = /* @__PURE__ */ T('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function $1(t, n) {
  At(n, !0);
  let a = /* @__PURE__ */ $(null), r = /* @__PURE__ */ $(!1), s = /* @__PURE__ */ $(null);
  async function o() {
    _(r, !0), _(s, null);
    try {
      _(a, await Ht.probe(), !0);
    } catch (v) {
      _(s, String(v), !0);
    } finally {
      _(r, !1);
    }
  }
  var l = Q1(), i = f(l), c = f(i), u = h(i, 2);
  {
    var d = (v) => {
      var p = V1(), x = f(p);
      F(() => j(x, e(s))), y(v, p);
    }, g = (v) => {
      var p = qn(), x = Qe(p);
      {
        var m = (k) => {
          var E = Z1(), z = f(E);
          F(
            (O) => j(z, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${O ?? ""}.`),
            [() => e(a).formats.join(" ")]
          ), y(k, E);
        }, w = (k) => {
          var E = J1(), z = f(E), O = f(z), H = h(z, 2), R = f(H);
          F(
            (P) => {
              j(O, P), j(R, e(a).command);
            },
            [() => pt(e(a).worklist)]
          ), y(k, E);
        };
        X(x, (k) => {
          e(a).worklist === 0 ? k(m) : k(w, -1);
        });
      }
      y(v, p);
    };
    X(u, (v) => {
      e(s) ? v(d) : e(a) && v(g, 1);
    });
  }
  F(() => {
    i.disabled = e(r), j(c, e(r) ? "Checking…" : "Check for unmeasured files");
  }), V("click", i, o), y(t, l), Rt();
}
It(["click"]);
var em = /* @__PURE__ */ T("<button> </button>"), tm = /* @__PURE__ */ T('<p class="bad svelte-1xjbga"> </p>'), nm = /* @__PURE__ */ T('<p class="muted svelte-1xjbga"> </p>'), am = /* @__PURE__ */ Un('<path d="m3 8.5 3.2 3L13 4.5"></path>'), rm = /* @__PURE__ */ Un('<path d="m4 4 8 8M12 4l-8 8"></path>'), sm = /* @__PURE__ */ Un('<circle cx="8" cy="8"></circle>'), om = /* @__PURE__ */ T('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), lm = /* @__PURE__ */ T('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), im = /* @__PURE__ */ T(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), cm = /* @__PURE__ */ T('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files, and photos you took out on the website, leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function um(t, n) {
  At(n, !0);
  const a = {
    website: "Ask the website what was taken out",
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let r = /* @__PURE__ */ $(null), s = /* @__PURE__ */ $(!1), o = /* @__PURE__ */ $(null), l = /* @__PURE__ */ $(null), i = /* @__PURE__ */ $(null);
  const c = /* @__PURE__ */ Y(() => e(r)?.state === "running"), u = /* @__PURE__ */ Y(() => e(r)?.snapshot ? e(r).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ Y(() => e(r)?.steps.find((Q) => Q.state === "failed"));
  Ct(() => {
    e(l) && (e(s) && !e(l).open ? e(l).showModal() : !e(s) && e(l).open && e(l).close());
  });
  async function g() {
    try {
      const Q = await Ht.rebuildStatus();
      _(r, Q, !0), _(o, null), Q.state === "done" && Q.started_at !== e(i) && (_(i, Q.started_at, !0), n.oncomplete?.());
    } catch (Q) {
      _(o, String(Q), !0);
    }
  }
  pn(() => {
    g();
  }), Ct(() => {
    if (!e(c)) return;
    const Q = setInterval(g, 700);
    return () => clearInterval(Q);
  });
  async function v() {
    _(s, !0), _(o, null);
    try {
      _(r, await Ht.rebuild(), !0);
    } catch (Q) {
      _(o, String(Q), !0);
    }
  }
  var p = cm(), x = Qe(p), m = f(x), w = f(m), k = h(m, 2);
  {
    var E = (Q) => {
      var Se = em();
      let Ee;
      var _e = f(Se);
      F(() => {
        Ee = Je(Se, 1, "link svelte-1xjbga", null, Ee, { bad: e(r).state === "failed" }), j(_e, e(c) ? "Show progress" : e(r).state === "failed" ? "It failed. Details" : "Last run");
      }), V("click", Se, () => _(s, !0)), y(Q, Se);
    };
    X(k, (Q) => {
      e(r) && e(r).state !== "idle" && Q(E);
    });
  }
  var z = h(x, 2), O = f(z), H = f(O), R = f(H), P = h(H, 2);
  {
    var L = (Q) => {
      var Se = tm(), Ee = f(Se);
      F(() => j(Ee, e(o))), y(Q, Se);
    };
    X(P, (Q) => {
      e(o) && Q(L);
    });
  }
  var I = h(P, 2), S = f(I);
  {
    var N = (Q) => {
      var Se = en();
      F(() => j(Se, `${e(d) ? `Stopped at “${a[e(d).name] ?? e(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), y(Q, Se);
    }, q = (Q) => {
      var Se = en("The grid now matches your rules.");
      y(Q, Se);
    }, K = (Q) => {
      var Se = en("This can take a few minutes. You can close this and it carries on.");
      y(Q, Se);
    };
    X(S, (Q) => {
      e(r)?.state === "failed" ? Q(N) : e(r)?.state === "done" ? Q(q, 1) : e(c) && Q(K, 2);
    });
  }
  var G = h(I, 2);
  {
    var ye = (Q) => {
      var Se = nm(), Ee = f(Se);
      F(() => j(Ee, e(r).error)), y(Q, Se);
    };
    X(G, (Q) => {
      e(r)?.state === "failed" && Q(ye);
    });
  }
  var se = h(G, 2);
  bt(se, 21, () => e(r)?.steps ?? [], va, (Q, Se) => {
    var Ee = lm(), _e = f(Ee), Ae = f(_e), Re = f(Ae);
    {
      var Ye = (et) => {
        var rt = am();
        y(et, rt);
      }, fe = (et) => {
        var rt = rm();
        y(et, rt);
      }, Ce = (et) => {
        var rt = sm();
        F(() => ue(rt, "r", e(Se).state === "running" ? 4 : 2)), y(et, rt);
      };
      X(Re, (et) => {
        e(Se).state === "done" ? et(Ye) : e(Se).state === "failed" ? et(fe, 1) : et(Ce, -1);
      });
    }
    var ce = h(_e, 2), we = f(ce), Ze = h(we), ct = f(Ze), Pe = h(ce, 2), Me = f(Pe), Ve = h(Pe, 2);
    {
      var Ke = (et) => {
        var rt = om(), mt = h(f(rt), 2), Oe = f(mt);
        F(
          (Ge) => {
            rt.open = e(Se).state === "failed", j(Oe, Ge);
          },
          [() => e(Se).log.join(`
`)]
        ), y(et, rt);
      };
      X(Ve, (et) => {
        e(Se).log.length && et(Ke);
      });
    }
    F(() => {
      Je(Ee, 1, No(e(Se).state), "svelte-1xjbga"), j(we, a[e(Se).name] ?? e(Se).name), j(ct, `, ${e(Se).state ?? ""}`), j(Me, e(Se).seconds === null ? "" : e(Se).seconds + " s");
    }), y(Q, Ee);
  });
  var ie = h(se, 2);
  {
    var oe = (Q) => {
      var Se = im(), Ee = h(f(Se), 6), _e = f(Ee);
      F(() => j(_e, `python -m photolib.restore_state ${e(u) ?? ""}`)), y(Q, Se);
    };
    X(ie, (Q) => {
      e(u) && Q(oe);
    });
  }
  var be = h(ie, 2), W = f(be), le = f(W), ae = h(W, 2);
  Ol(ae), Pn(z, (Q) => _(l, Q), () => e(l)), F(() => {
    m.disabled = e(c), j(w, e(c) ? "Applying…" : "Apply to grid"), j(R, e(r)?.state === "done" ? "Applied" : e(r)?.state === "failed" ? "Could not apply" : "Applying to the grid"), j(le, `${e(r)?.seconds ?? 0 ?? ""} s`);
  }), V("click", m, v), St("close", z, () => _(s, !1)), V("click", z, (Q) => Q.target === e(l) && _(s, !1)), V("click", ae, () => _(s, !1)), y(t, p), Rt();
}
It(["click"]);
var dm = /* @__PURE__ */ T('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), Ki = /* @__PURE__ */ T("<option> </option>"), fm = /* @__PURE__ */ T('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), vm = /* @__PURE__ */ T('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function hm(t, n) {
  At(n, !0);
  let a = ne(n, "candidate", 3, null), r = ne(n, "saving", 3, !1), s = ne(n, "counts", 3, null), o = ne(n, "busy", 3, !1);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), g = /* @__PURE__ */ Y(() => a() ? i[a().column] ?? ["="] : ["="]), v = /* @__PURE__ */ Y(() => !!a() && a().op !== "is null"), p = /* @__PURE__ */ Y(() => (a()?.decision ?? "exclude") === "exclude"), x = /* @__PURE__ */ Y(() => {
    if (!s())
      return o() ? "Counting…" : e(p) ? "Excludes these files." : "Keeps these files.";
    const O = s().candidate_excluded_paths - s().excluded_paths, H = Vn(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!O) return "Changes nothing with your current rules.";
    const R = `${pt(Math.abs(O))} ${Math.abs(O) === 1 ? "file" : "files"} (${H})`;
    return O > 0 ? `Excludes ${R} more.` : `Brings back ${R}.`;
  });
  function m(O, H) {
    const R = { ...a(), [O]: H };
    if (O === "column") {
      const P = i[H] ?? ["="];
      P.includes(R.op) || (R.op = P[0]), R.value = d.has(H) ? 0 : "";
    }
    O === "op" && H === "is null" && (R.value = null), O === "value" && d.has(R.column) && (R.value = Number(H) || 0), n.onedit(R);
  }
  var w = qn(), k = Qe(w);
  {
    var E = (O) => {
      var H = dm(), R = f(H), P = f(R), L = h(R, 2);
      F((I) => j(P, `Showing ${I ?? ""}.`), [() => So(a()).toLowerCase()]), V("click", L, function(...I) {
        n.onclear?.apply(this, I);
      }), y(O, H);
    }, z = (O) => {
      var H = vm(), R = f(H), P = f(R), L = f(P);
      L.value = L.__value = "exclude";
      var I = h(L);
      I.value = I.__value = "include";
      var S;
      eo(P);
      var N = h(P, 2);
      bt(N, 21, () => l, va, (fe, Ce) => {
        var ce = Ki(), we = f(ce), Ze = {};
        F(() => {
          j(we, c[e(Ce)]), Ze !== (Ze = e(Ce)) && (ce.value = (ce.__value = e(Ce)) ?? "");
        }), y(fe, ce);
      });
      var q;
      eo(N);
      var K = h(N, 2);
      bt(K, 21, () => e(g), va, (fe, Ce) => {
        var ce = Ki(), we = f(ce), Ze = {};
        F(() => {
          j(we, u[e(Ce)]), Ze !== (Ze = e(Ce)) && (ce.value = (ce.__value = e(Ce)) ?? "");
        }), y(fe, ce);
      });
      var G;
      eo(K);
      var ye = h(K, 2);
      {
        var se = (fe) => {
          var Ce = fm();
          F(() => ja(Ce, a().value ?? "")), V("input", Ce, (ce) => m("value", ce.currentTarget.value)), y(fe, Ce);
        };
        X(ye, (fe) => {
          e(v) && fe(se);
        });
      }
      var ie = h(ye, 2), oe = f(ie);
      oe.value = oe.__value = "end";
      var be = h(oe);
      be.value = be.__value = "0";
      var W;
      eo(ie);
      var le = h(R, 2), ae = f(le), Q = f(ae), Se = f(Q), Ee = h(Q, 2), _e = f(Ee), Ae = h(ae, 2), Re = f(Ae), Ye = h(Ae, 2);
      F(
        (fe, Ce, ce) => {
          S !== (S = a().decision ?? "exclude") && (P.value = (P.__value = a().decision ?? "exclude") ?? "", Ts(P, a().decision ?? "exclude")), q !== (q = a().column) && (N.value = (N.__value = a().column) ?? "", Ts(N, a().column)), G !== (G = a().op) && (K.value = (K.__value = a().op) ?? "", Ts(K, a().op)), W !== (W = fe) && (ie.value = (ie.__value = fe) ?? "", Ts(ie, fe)), j(Se, e(x)), ue(Ee, "title", Ce), j(_e, ce), Ae.disabled = r(), j(Re, r() ? "Saving…" : e(p) ? "Exclude" : "Keep");
        },
        [
          () => String(a().at ?? "end"),
          () => ng(a()),
          () => So(a())
        ]
      ), V("change", P, (fe) => m("decision", fe.currentTarget.value)), V("change", N, (fe) => m("column", fe.currentTarget.value)), V("change", K, (fe) => m("op", fe.currentTarget.value)), V("change", ie, (fe) => m("at", fe.currentTarget.value)), V("click", Ae, function(...fe) {
        n.onconfirm?.apply(this, fe);
      }), V("click", Ye, function(...fe) {
        n.onclear?.apply(this, fe);
      }), y(O, H);
    };
    X(k, (O) => {
      a() && n.screen.rule === !1 ? O(E) : a() && O(z, 1);
    });
  }
  y(t, w), Rt();
}
It(["click", "change", "input"]);
var gm = /* @__PURE__ */ T('<span class="svelte-aof9c2"> </span>'), pm = /* @__PURE__ */ T('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), mm = /* @__PURE__ */ T('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), _m = /* @__PURE__ */ T('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function bm(t, n) {
  At(n, !0);
  let a = ne(n, "rules", 19, () => []), r = ne(n, "unmatched", 3, null), s = ne(n, "busy", 3, !1);
  var o = _m(), l = f(o), i = h(f(l));
  {
    var c = (m) => {
      var w = gm(), k = f(w);
      F(() => j(k, a().length)), y(m, w);
    };
    X(i, (m) => {
      a().length && m(c);
    });
  }
  var u = h(l, 2), d = f(u), g = h(u, 2), v = f(g);
  bt(v, 19, a, (m) => m.id, (m, w, k) => {
    var E = pm(), z = f(E), O = f(z), H = h(z, 2), R = f(H), P = h(H, 2);
    let L;
    var I = f(P), S = h(P, 2), N = f(S), q = h(S, 2), K = f(q), G = h(K, 2), ye = h(G, 2);
    F(
      (se, ie, oe) => {
        j(O, e(k) + 1), ue(H, "title", e(w).predicate), j(R, se), L = Je(P, 1, "dec svelte-aof9c2", null, L, { exclude: e(w).decision === "exclude" }), j(I, e(w).decision === "exclude" ? "Exclude" : "Keep"), j(N, `${ie ?? ""} files · ${oe ?? ""}`), K.disabled = s() || e(k) === 0, ue(K, "aria-label", `Move rule ${e(k) + 1} up`), G.disabled = s() || e(k) === a().length - 1, ue(G, "aria-label", `Move rule ${e(k) + 1} down`), ye.disabled = s(), ue(ye, "aria-label", `Delete rule ${e(k) + 1}`);
      },
      [
        () => So(e(w).term),
        () => pt(e(w).paths),
        () => Vn(e(w).bytes)
      ]
    ), V("click", K, () => n.onmove(e(w), e(k) - 1)), V("click", G, () => n.onmove(e(w), e(k) + 1)), V("click", ye, () => n.ondelete(e(w))), y(m, E);
  });
  var p = h(v, 2);
  {
    var x = (m) => {
      var w = mm(), k = h(f(w), 6), E = f(k);
      F((z, O) => j(E, `${z ?? ""} files · ${O ?? ""}`), [
        () => pt(r().paths),
        () => Vn(r().bytes)
      ]), y(m, w);
    };
    X(p, (m) => {
      r() && m(x);
    });
  }
  F(() => j(d, a().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), y(t, o), Rt();
}
It(["click"]);
function To(t) {
  return t.k ?? t.s;
}
function qr(t) {
  const n = t.m ?? [t];
  return {
    key: To(t),
    ids: n.map((a) => a.id),
    shas: n.map((a) => a.s)
  };
}
function wm(t, n) {
  const a = new Map(n.map((o) => [o.key, o]));
  let r = !1;
  const s = t.map((o) => {
    const l = a.get(o.key);
    return l === void 0 || ym(o.ids, l.ids) ? o : (r = !0, l);
  });
  return r ? s : t;
}
function ym(t, n) {
  return t.length === n.length && t.every((a, r) => a === n[r]);
}
function Gi(t, n) {
  const a = t.filter((r) => r.key !== n.key);
  return a.length === t.length ? [...t, n] : a;
}
function nl(t, n, a) {
  if (!a) {
    const s = new Set(n.map((o) => o.key));
    return t.filter((o) => !s.has(o.key));
  }
  const r = new Set(t.map((s) => s.key));
  return [...t, ...n.filter((s) => !r.has(s.key))];
}
function xm(t) {
  return {
    stacks: t.filter((n) => n.ids.length > 1).length,
    photos: t.reduce((n, a) => n + a.ids.length, 0)
  };
}
function km(t) {
  const n = Object.entries(t.filters).filter(([, a]) => a.length > 0).sort(([a], [r]) => a < r ? -1 : a > r ? 1 : 0).map(([a, r]) => a + ":" + r.join("|"));
  return `stack=${Wu(t.stacking)} sort=${t.sort} filters=${n.length ? n.join(",") : "none"}`;
}
function Wu(t) {
  return t.on ? t.level === null ? "on" : `on level=${t.level}` : "off";
}
function Sm(t, n) {
  const a = n.map((r) => "[" + r.ids.join(",") + "]").join(",");
  return km(t) + `
` + a;
}
function Mm() {
  let t = [], n = [], a = 0, r = 0, s = "plain", o = null, l = !1, i = 0;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(c, u, d, g, v = null, p = !1, x = ds) {
      (!(u === r && d === s && v === o && p === l && x === i) || c[0] !== t[0] || c.length < a) && (n = [], a = 0, r = u, s = d, o = v, l = p, i = x), t = c, !(r <= 0) && (a = fo(n, t, a, r, g, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. */
    dayAt(c) {
      const u = An(n, c, c);
      return u ? Ha(t, n[u[0]].from, o) : void 0;
    },
    /** Every month there is and how far down it starts: `{day, top}`. */
    months: () => n.flatMap(
      (c) => (c.days ?? []).filter((u) => u.month).map((u) => ({ day: u.day, top: c.top - c.lead }))
    ),
    /** The row an item is in. */
    rowOf: (c) => n[Ku(n, c)],
    /** The first item whose whole row is below `y`. */
    firstBelow(c) {
      const u = An(n, c, c);
      if (!u) return -1;
      const d = n[u[0]];
      return (d.top < c ? n[u[0] + 1] ?? d : d).from;
    },
    step: (c, u, d, g) => Em({ rows: n, items: t, width: r, look: s }, c, u, d, g)
  };
}
function Ku(t, n) {
  let a = 0, r = t.length - 1;
  for (; a < r; ) {
    const s = a + r >> 1;
    t[s].to <= n ? a = s + 1 : r = s;
  }
  return a;
}
function Em({ rows: t, items: n, width: a, look: r }, s, o, l, i = null) {
  const c = t[t.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = Ku(t, s);
  let g;
  if (o === "ArrowUp") g = d - 1;
  else if (o === "ArrowDown") g = d + 1;
  else if (o === "PageUp") g = Math.min(d - 1, w(t[d].top - l));
  else if (o === "PageDown") g = Math.max(d + 1, w(t[d].top + l));
  else return null;
  const v = Ua(t[d], n, a, r)[s - t[d].from], p = i ?? v.x + v.w / 2;
  if (g < 0 || g >= t.length) return { at: s, goal: p };
  const x = (k) => Math.max(k.x - p, p - k.x - k.w, 0);
  return { at: Ua(t[g], n, a, r).reduce(
    (k, E) => x(E) < x(k) ? E : k
  ).index, goal: p };
  function w(k) {
    return An(t, k, k)[0];
  }
}
function Tm(t, n, a, r = null) {
  const s = [];
  if (t.forEach(({ day: m, top: w }, k) => {
    if (!m) return;
    const E = m.slice(0, 4);
    s.at(-1)?.year !== E && s.push({ year: E, held: [] }), s.at(-1).held.push({ day: m, top: w, end: Math.max(w, Math.min(n, t[k + 1]?.top ?? n)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((m) => m.held), l = o[0].day > o.at(-1).day, i = s.length;
  let c = Math.max(12, Math.min(16, Math.floor((a - i * 24) / 12))), u = Math.min(36, Math.floor((a - 12 * c) / i));
  const d = u >= 14;
  d || (c = 14, u = Math.min(36, a / i));
  const g = d ? s.find((m) => m.year === r) ?? s[0] : null, v = i * u + (d ? 12 * c : 0) - Math.max(0, u - c);
  let p = Math.max(0, Math.floor((a - v) / 2));
  return { rungs: s.map((m) => {
    const w = { year: m.year, y: p, tall: u + (m === g ? 12 * c : 0), slots: Array(12).fill(null) }, k = m === g ? c : Math.max(0, u - c) / 12;
    for (const E of m.held) {
      const z = Number(E.day.slice(5, 7)) - 1, O = l ? 11 - z : z;
      w.slots[O] = { ...E, y: p + c + O * k, tall: k };
    }
    return p += w.tall, w;
  }), pitch: c, named: d, newest: l };
}
function al({ rungs: t }, n) {
  const r = (t.filter((l) => l.y <= n).at(-1) ?? t[0]).slots.filter(Boolean), s = r.filter((l) => l.y <= n).at(-1);
  if (!s) return { day: r[0].day, top: r[0].top };
  const o = s.tall ? Math.min(1, (n - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var Am = /* @__PURE__ */ T("<b> </b>"), Rm = /* @__PURE__ */ T("<div><span> </span> <!></div>"), Pm = /* @__PURE__ */ T('<div role="presentation" aria-hidden="true"></div>');
function zm(t, n) {
  At(n, !0);
  let a = ne(n, "months", 19, () => []), r = ne(n, "hidden", 3, !1);
  const s = 140;
  let o = /* @__PURE__ */ $(
    null
    // the day it was when the month last changed; null is undated
  ), l = /* @__PURE__ */ $(
    0
    // the edge, in px
  ), i = /* @__PURE__ */ $(
    null
    // the pointer, down the edge
  ), c = /* @__PURE__ */ $(!1), u = /* @__PURE__ */ $(
    !1
    // the pointer is at the edge
  ), d = /* @__PURE__ */ $(
    null
    // the year that is open
  );
  const g = /* @__PURE__ */ Y(() => a().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), v = /* @__PURE__ */ Y(() => Tm(a(), e(g), e(l), e(d))), p = /* @__PURE__ */ Y(() => e(v).rungs), x = /* @__PURE__ */ Y(() => e(i) === null || !e(p).length ? null : al(e(v), e(i))), m = /* @__PURE__ */ Y(() => {
    const N = Array.from({ length: 12 }, (q, K) => nv(`2001-${String(K + 1).padStart(2, "0")}-01`).name[0]);
    return e(v).newest ? N.reverse() : N;
  });
  Ct(() => {
    const N = e(o)?.slice(0, 4);
    if (e(c) || !N) return;
    const q = setTimeout(() => _(d, N, !0), s);
    return () => clearTimeout(q);
  });
  let w = null;
  Ct(() => {
    r() || !a().length || (w = null, fn(E));
  });
  function k({ day: N, top: q }) {
    window.scrollTo(0, q), w = { day: N, y: window.scrollY }, E();
  }
  function E() {
    w?.y !== window.scrollY && (w = null);
    const N = w ? w.day : n.dayAt(window.scrollY);
    N !== void 0 && N?.slice(0, 7) !== e(o)?.slice(0, 7) && _(o, N, !0), e(o) && _(d, e(d) ?? e(o).slice(0, 4), !0);
  }
  Ct(() => (document.documentElement.classList.toggle("years", !r()), () => document.documentElement.classList.remove("years"))), pn(() => (window.addEventListener("scroll", E, { passive: !0 }), () => window.removeEventListener("scroll", E)));
  const z = (N) => Math.max(0, Math.min(e(l), N.clientY - N.currentTarget.getBoundingClientRect().top));
  function O(N) {
    N.button !== 0 || !e(p).length || (N.preventDefault(), N.currentTarget.setPointerCapture(N.pointerId), _(c, !0), _(i, z(N), !0), k(al(e(v), e(i))));
  }
  function H(N) {
    const q = e(i);
    _(i, z(N), !0), e(c) && e(i) !== q && k(al(e(v), e(i)));
  }
  function R(N) {
    _(c, !1), _(i, null), N.pointerType !== "mouse" && _(u, !1);
  }
  function P() {
    e(c) || (_(u, !1), _(i, null));
  }
  var L = Pm();
  let I, S;
  bt(L, 21, () => a().length > 1 ? e(p) : [], (N) => N.year, (N, q) => {
    const K = /* @__PURE__ */ Y(() => e(o)?.startsWith(e(q).year));
    var G = Rm();
    let ye, se;
    var ie = f(G);
    let oe;
    var be = f(ie), W = h(ie, 2);
    bt(W, 17, () => e(q).slots, va, (le, ae, Q) => {
      var Se = Am();
      let Ee;
      jt(Se, "", {}, { "--slot": Q + 1 });
      var _e = f(Se);
      F(
        (Ae) => {
          Ee = Je(Se, 1, "svelte-13u5rpl", null, Ee, Ae), j(_e, e(ae) ? e(m)[Q] : "");
        },
        [
          () => ({
            none: !e(ae),
            here: e(K) && e(ae)?.day.startsWith(e(o).slice(0, 7)),
            aim: e(ae) && e(ae).day === e(x)?.day
          })
        ]
      ), y(le, Se);
    }), F(
      (le, ae) => {
        ye = Je(G, 1, "rung svelte-13u5rpl", null, ye, { open: e(v).named && e(q).year === e(d) }), se = jt(G, "", se, { "--y": `${e(q).y ?? ""}px` }), oe = Je(ie, 1, "svelte-13u5rpl", null, oe, le), j(be, ae);
      },
      [
        () => ({
          here: e(K),
          aim: e(x)?.day.startsWith(e(q).year)
        }),
        () => e(q).year.slice(2)
      ]
    ), y(N, G);
  }), F(() => {
    I = Je(L, 1, "edge svelte-13u5rpl", null, I, { using: e(u) }), ue(L, "hidden", r()), S = jt(L, "", S, { "--pitch": `${e(v).pitch ?? ""}px` });
  }), St("pointerenter", L, () => _(u, !0)), V("pointerdown", L, O), V("pointermove", L, H), V("pointerup", L, R), St("pointercancel", L, R), St("pointerleave", L, P), ur(L, "clientHeight", (N) => _(l, N)), y(t, L), Rt();
}
It(["pointerdown", "pointermove", "pointerup"]);
const br = 640, Cm = br * br / 2, Na = 32, Xi = 24, Vi = 8, Om = 3, Lm = 15e3, Nm = 2, Im = 4, Dm = 80;
function Fm(t, n, a) {
  const r = t.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), u = [], d = [];
  let g = [], v = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set(), x = /* @__PURE__ */ new Set(), m = 0, w = 0, k = 0, E = 0, z = !1, O = !1;
  function H(q) {
    if (!O) {
      g = q.slice(0, Na * (z ? s.length : Xi)), v = new Set(g);
      for (let K = g.length - 1; K >= 0; K--) {
        const G = o.get(g[K]);
        G !== void 0 && (o.delete(g[K]), o.set(g[K], G));
      }
      R();
    }
  }
  function R() {
    const q = performance.now();
    for (; !O && k < Om && u.length < Vi * 2; ) {
      const K = [];
      for (const G of g)
        if (!(o.has(G) || i.has(G) || q - (c.get(G) ?? -1 / 0) < Lm) && K.push(G) === Vi)
          break;
      if (!K.length) return;
      for (const G of K) i.add(G);
      P(K);
    }
  }
  async function P(q) {
    k++;
    try {
      const K = await fetch("/g?l=" + q.join("."));
      if (!K.ok) throw new Error(String(K.status));
      const G = new Uint8Array(await K.arrayBuffer());
      let ye = q.length;
      q.forEach((se, ie) => {
        if (G[ie] !== 1) {
          c.set(se, performance.now()), i.delete(se);
          return;
        }
        u.push({ hash: se, data: G.subarray(ye, ye += Cm) });
      });
    } catch {
      for (const K of q)
        c.set(K, performance.now()), i.delete(K);
    }
    k--, !O && (u.length && !E && (E = requestAnimationFrame(S)), R());
  }
  function L() {
    for (; !z; ) I();
    if (l.length) return l.pop();
    for (const [q, K] of o)
      if (!(v.has(q) || p.has(q)))
        return o.delete(q), K;
    return null;
  }
  function I() {
    const q = t.createTexture();
    if (t.bindTexture(r, q), t.texStorage3D(r, 1, n, br, br, Na), t.getError() !== t.NO_ERROR) {
      t.deleteTexture(q), z = !0;
      return;
    }
    t.texParameteri(r, t.TEXTURE_MIN_FILTER, t.LINEAR), t.texParameteri(r, t.TEXTURE_WRAP_S, t.CLAMP_TO_EDGE), t.texParameteri(r, t.TEXTURE_WRAP_T, t.CLAMP_TO_EDGE);
    const K = s.push(q) * Na - Na;
    for (let G = Na - 1; G >= 0; G--) l.push(K + G);
    z = s.length === Xi;
  }
  function S() {
    if (E = 0, O) return;
    for (; d.length && t.getSyncParameter(d[0], t.SYNC_STATUS) === t.SIGNALED; )
      t.deleteSync(d.shift());
    const q = performance.now() + 2;
    for (; u.length && d.length < Im && performance.now() < q; ) {
      for (let K = 0; K < Nm && u.length; ) {
        const { hash: G, data: ye } = u.shift();
        if (i.delete(G), !v.has(G)) continue;
        const se = L();
        if (se === null) {
          c.set(G, performance.now());
          continue;
        }
        t.bindTexture(r, s[Math.floor(se / Na)]), t.compressedTexSubImage3D(r, 0, 0, 0, se % Na, br, br, 1, n, ye), o.set(G, se), x.add(G), K++;
      }
      d.push(t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE, 0)), t.flush();
    }
    u.length && (E = requestAnimationFrame(S)), x.size && !w && (w = setTimeout(N, Math.max(0, m + Dm - performance.now()))), R();
  }
  function N() {
    w = 0, m = performance.now();
    const q = x;
    x = /* @__PURE__ */ new Set(), a(q);
  }
  return {
    SIDE: br,
    want: H,
    /** Where a photograph's is, or null. */
    find(q) {
      const K = o.get(q);
      return K === void 0 ? null : { texture: s[Math.floor(K / Na)], layer: K % Na };
    },
    /** These stay where they are until something else is pinned. */
    pin(q) {
      p = q;
    },
    stop() {
      O = !0, cancelAnimationFrame(E), clearTimeout(w), u.length = 0, o.clear();
    }
  };
}
const rr = 256, Zi = rr * rr / 2, jm = 0.9, Yr = 256, Bm = 128, Hm = 64, Ji = 2, qm = 2, Ym = 5e3, Um = 8, Wm = 16, Km = 4, Gm = 5, Qi = 1, $i = [4, 4, 4, 4, 3, 2], rl = 21, si = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, Xm = 12, Vm = `#version 300 es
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
}`, Zm = `#version 300 es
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
function Al(t, n, a) {
  if (!t.w || !t.h || t.w <= 0 || t.h <= 0) return [1, 1];
  const r = t.w / t.h, s = n / a;
  return s > r ? [1, r / s] : [s / r, 1];
}
function ec(t, n, { x: a, y: r, w: s, h: o }) {
  return ni(t, n, s, o).map(({ rest: l }) => {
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
const Rl = (t) => t > rr * jm;
function Jm(t, n, a, r, s) {
  const o = s ? a - n * (1 + Qi) : n * Qi;
  return Math.round(Math.max(0, Math.min(t - o, r - a)));
}
function Qm(t) {
  const n = t.createProgram();
  for (const [a, r] of [[t.VERTEX_SHADER, Vm], [t.FRAGMENT_SHADER, Zm]]) {
    const s = t.createShader(a);
    t.shaderSource(s, r), t.compileShader(s), t.attachShader(n, s);
  }
  return t.linkProgram(n), t.getProgramParameter(n, t.LINK_STATUS) ? n : null;
}
function $m(t, n) {
  const a = document.createElement("canvas");
  a.className = "painted", a.setAttribute("aria-hidden", "true");
  const r = a.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = r?.getExtension("WEBGL_compressed_texture_s3tc"), o = r && s ? Qm(r) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = r.TEXTURE_2D_ARRAY, c = r.getParameter(r.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), v = [];
  let p = 0, x = !1, m = !1;
  r.useProgram(o);
  const w = (Oe) => r.getUniformLocation(o, Oe), k = w("size"), E = w("from"), z = w("to"), O = w("turn"), H = w("spread"), R = w("side"), P = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, P);
  for (const Oe of $i.keys())
    r.enableVertexAttribArray(Oe), r.vertexAttribDivisor(Oe, 1);
  r.enable(r.BLEND);
  const L = Fm(r, l, (Oe) => {
    for (const Ge of Oe) Re.has(Ge) && (fe = !0);
    fe && n.arrived();
  }), I = [];
  let S = 0, N = !1, q = 0, K = 0;
  function G() {
    for (; !m && !x && !N && S < Ji && S + I.length < Ji + qm; ) {
      const Oe = n.next(Hm);
      if (!Oe.length) break;
      for (const Ge of Oe) d.add(Ge);
      se(Oe);
    }
    m || S || I.length || (g.size && !x && !K && q < Um && (K = setTimeout(ye, Ym * 2 ** Math.min(q++, 4))), n.idle());
  }
  function ye() {
    clearTimeout(K), K = 0, N = !1;
    for (const Oe of g) d.delete(Oe);
    g.clear(), G();
  }
  async function se(Oe) {
    S++;
    try {
      const Ge = await fetch("/g?s=" + Oe.join("."));
      if (!Ge.ok) throw new Error(String(Ge.status));
      const de = new Uint8Array(await Ge.arrayBuffer()), ge = Oe.filter((ze, ke) => de[ke] === 1);
      ge.length && (I.push({ hashes: ge, data: de.subarray(Oe.length) }), q = 0), Oe.forEach((ze, ke) => de[ke] === 1 || g.add(ze));
    } catch {
      for (const Ge of Oe) g.add(Ge);
      N = !0;
    }
    S--, !m && (I.length && be(), G());
  }
  const ie = [];
  let oe = 0;
  function be() {
    !oe && !m && (oe = requestAnimationFrame(W));
  }
  function W() {
    if (oe = 0, m) return;
    for (; ie.length && r.getSyncParameter(ie[0], r.SYNC_STATUS) === r.SIGNALED; )
      r.deleteSync(ie.shift());
    const Oe = performance.now() + 2;
    let Ge = !1;
    for (; I.length && !x && ie.length < Km && performance.now() < Oe; ) {
      const de = I[0], ge = p % Yr;
      if (ge === 0 && !le()) break;
      const ze = Math.min(Wm, de.hashes.length, Yr - ge);
      r.bindTexture(i, v[Math.floor(p / Yr)]), r.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        ge,
        rr,
        rr,
        ze,
        l,
        de.data.subarray(0, ze * Zi)
      );
      for (const ke of de.hashes.splice(0, ze))
        u.set(ke, p++), Ae.has(ke) && (fe = !0);
      de.data = de.data.subarray(ze * Zi), de.hashes.length || I.shift(), ie.push(r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE, 0)), r.flush(), Ge = !0;
    }
    x && (I.length = 0), Ge && n.arrived(), I.length && be(), G();
  }
  function le() {
    if (v.length >= Bm)
      return x = !0, !1;
    const Oe = r.createTexture();
    return r.bindTexture(i, Oe), r.texStorage3D(i, 1, l, rr, rr, Yr), r.getError() !== r.NO_ERROR ? (r.deleteTexture(Oe), x = !0, !1) : (r.texParameteri(i, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(i, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(i, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), v.push(Oe), !0);
  }
  let ae = 0, Q = 0, Se = 0, Ee = 0, _e = !0;
  const Ae = /* @__PURE__ */ new Set(), Re = /* @__PURE__ */ new Set();
  let Ye = /* @__PURE__ */ new Set(), fe = !1, Ce = "";
  function ce() {
    const Oe = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Oe === Ce && !_e) return !1;
    Ce = Oe;
    const { rim: Ge, ink: de, drops: ge, shine: ze, dim: ke } = si[Ce];
    return r.uniform1f(w("px"), Ee), r.uniform4fv(w("rim"), Ge), r.uniform3fv(w("shadow"), de), r.uniform3fv(w("drops"), ge), r.uniform1f(w("shine"), ze), r.uniform1f(w("dim"), ke), !0;
  }
  function we(Oe, Ge, de) {
    Ge === Q && Oe === Se && de === Ee || (Q = Ge, Se = Oe, Ee = de, a.width = Math.round(Oe * de), a.height = Math.round(Ge * de), a.style.width = Oe + "px", a.style.height = Ge + "px", r.viewport(0, 0, a.width, a.height), r.uniform2f(k, a.width, a.height), _e = !0);
  }
  function Ze({ rows: Oe, items: Ge, width: de, look: ge, top: ze, upward: ke, vh: ut, whole: ft, between: kt }) {
    if (m || de <= 0) return;
    const Z = window.devicePixelRatio || 1, re = Math.min(ut * Gm, Math.ceil(ft), Math.floor(c / Z));
    if (a.hidden = re <= 0, a.hidden) return;
    we(de, re, Z), ce() && (_e = !0);
    const Le = Jm(ze, ut, Q, ft, ke), Ne = ze - ae < ut * (ke ? 2 : 0.25) && ae > 0 || ae + Q - ze - ut < ut * (ke ? 0.25 : 2) && ae + Q < ft;
    if (!_e && (!Ne || Le === ae)) return;
    _e = !1, ae = Le, a.style.transform = "translateY(" + ae + "px)";
    const at = [], ht = kt(ae, ae + Q);
    for (let U = ht ? ht[0] : 0; ht && U <= ht[1]; U++) {
      const { top: pe, height: Fe } = Oe[U];
      for (const { index: We, x: Ue, w: te, dy: me } of Ua(Oe[U], Ge, de, ge)) {
        const Be = { x: Ue, y: pe + me, w: te, h: Fe - me };
        at.push({ index: We, a: Be, b: Be, fade: 0 });
      }
    }
    const je = ct(at, Ge, ge, ae, ae);
    r.clear(r.COLOR_BUFFER_BIT), r.bindBuffer(r.ARRAY_BUFFER, P), r.bufferData(r.ARRAY_BUFFER, je.data, r.STREAM_DRAW), Pe(je);
  }
  function ct(Oe, Ge, de, ge, ze) {
    const ke = Ee;
    Ae.clear(), Re.clear(), Ye = /* @__PURE__ */ new Set(), fe = !1;
    const ut = [[], []];
    let ft = 0;
    const kt = (Ne, at, ht, je, U, pe, Fe) => {
      let We = u.get(Ne.s);
      We === void 0 && (Ae.add(Ne.s), We = u.get(at.s), Ne = at);
      let Ue = We === void 0 ? null : v[Math.floor(We / Yr)], te = We === void 0 ? -1 : We % Yr;
      const me = Rl(Math.max(je.w, je.h, U.w, U.h) * ke);
      if (pe <= 0 && (me || We === void 0)) {
        const vt = L.find(Ne.s);
        vt && ({ texture: Ue, layer: te } = vt), me && (vt ? Ye : Re).add(Ne.s);
      }
      const [Be, ve] = Al(Ne, je.w, je.h), [Ie, st] = je === U ? [Be, ve] : Al(Ne, U.w, U.h), De = ut[Fe ? 0 : 1][Math.max(0, pe)] ??= /* @__PURE__ */ new Map();
      let $e = De.get(Ue);
      $e || De.set(Ue, $e = []), $e.push(
        je.x * ke,
        (je.y - ge) * ke,
        je.w * ke,
        je.h * ke,
        U.x * ke,
        (U.y - ze) * ke,
        U.w * ke,
        U.h * ke,
        Be,
        ve,
        Ie,
        st,
        te,
        (pe < 0 ? 3 : 5) * ke,
        pe,
        Fe,
        ht[0],
        ht[1],
        ht[2],
        Math.min(je.shown ?? je.h, je.h) * ke,
        Math.min(U.shown ?? U.h, U.h) * ke
      ), ft++;
    };
    for (const { index: Ne, a: at, b: ht, fade: je } of Oe) {
      const U = Ge[Ne], pe = u.has(U.s) ? [0, 0, 0] : n.colour(U);
      if (!pe) {
        Ae.add(U.s);
        continue;
      }
      const Fe = Rs(de, U);
      if (kt(U, U, pe, at, ht, Fe.length ? 0 : -1, je), !Fe.length) continue;
      const We = ec(de, Fe.length, at), Ue = at === ht ? We : ec(de, Fe.length, ht);
      Fe.forEach((te, me) => kt(te, U, pe, We[me], Ue[me], me + 1, je));
    }
    for (const Ne of ut) Ne.reverse();
    const Z = new Float32Array(ft * rl);
    let re = 0;
    for (const Ne of ut.flat())
      for (const at of Ne?.values() ?? [])
        Z.set(at, re), re += at.length;
    const Le = ut.map(
      (Ne) => Ne.filter(Boolean).map(
        (at) => [...at].map(([ht, je]) => ({ texture: ht, floats: je.length }))
      )
    );
    return { data: Z, passes: Le };
  }
  function Pe({ passes: Oe }) {
    let Ge = 0;
    for (const de of Oe)
      for (const ge of de) {
        de.length > 1 && (r.blendFunc(r.DST_ALPHA, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(H, Xm * Ee), Me(Ge, ge.reduce((ze, { floats: ke }) => ze + ke, 0))), r.blendFunc(r.ONE, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(H, 0);
        for (const { texture: ze, floats: ke } of ge)
          r.bindTexture(i, ze), r.uniform1f(R, v.includes(ze) ? rr : L.SIDE), Me(Ge, ke), Ge += ke;
      }
  }
  function Me(Oe, Ge) {
    let de = Oe * 4;
    $i.forEach((ge, ze) => {
      r.vertexAttribPointer(ze, ge, r.FLOAT, !1, rl * 4, de), de += ge * 4;
    }), r.drawArraysInstanced(r.TRIANGLE_STRIP, 0, 4, Ge / rl);
  }
  const Ve = r.createBuffer();
  let Ke = null;
  function et(Oe, Ge, de, { width: ge, top: ze, vh: ke }) {
    if (m) return;
    const ut = window.devicePixelRatio || 1;
    a.hidden = !1, we(ge, Math.max(Q, ke), ut), (ze < ae || ze + ke > ae + Q) && (ae = ze < ae ? ze : ze + ke - Q, a.style.transform = "translateY(" + ae + "px)"), ce(), _e = !0, r.bindBuffer(r.ARRAY_BUFFER, Ve), (Ke?.near !== Oe.near || fe) && (Ke = { near: Oe.near, set: ct(Oe.near, Oe.items, Oe.look, ...Oe.down) }, r.bufferData(r.ARRAY_BUFFER, Ke.set.data, r.STATIC_DRAW), L.pin(Ye)), r.uniform1f(E, (Ge[0] + ze - ae) * ut), r.uniform1f(z, (Ge[1] + ze - ae) * ut), r.uniform1f(O, de), r.clear(r.COLOR_BUFFER_BIT), r.enable(r.SCISSOR_TEST), r.scissor(0, Math.floor((ae + Q - ze - ke) * ut), a.width, Math.ceil(ke * ut) + 1), Pe(Ke.set), r.disable(r.SCISSOR_TEST);
  }
  function rt() {
    Ke = null, L.pin(/* @__PURE__ */ new Set()), r.uniform1f(E, 0), r.uniform1f(O, 0), _e = !0;
  }
  function mt() {
    m = !0, clearTimeout(K), cancelAnimationFrame(oe), I.length = 0, u.clear(), L.stop(), a.remove();
  }
  return a.addEventListener("webglcontextlost", () => {
    m || (mt(), n.lost());
  }), t.prepend(a), {
    paint: Ze,
    glide: et,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: rt,
    /** Whether a photograph's picture is here to draw. */
    has: (Oe) => u.has(Oe),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: L.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (Oe) => Ye.has(Oe),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Oe) => d.has(Oe),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      q = 0, N ? ye() : G();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      _e = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return fe && (_e = !0), fe;
    },
    destroy() {
      mt(), r.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const dn = 8, pr = 18, ar = 5, Ao = 24, e0 = 3, t0 = 380, tc = 50, n0 = 16, Gu = (t, n, a) => t + (n - t) * a;
function sl(t, n, a, r, s = () => 0) {
  return ni(t, n, a, r).map(({ rest: o, open: l }, i) => {
    const c = Gu(o.y, l.y, s(i));
    return { x: a * (1 - o.s) / 2, y: c + r * (1 - o.s) / 2, w: a * o.s, h: r * o.s };
  });
}
const es = ([t, n, a], r = 1) => `rgb(${t * 255} ${n * 255} ${a * 255} / ${r})`, nc = /* @__PURE__ */ new Map();
function a0(t, n) {
  const a = `${t} ${n}`;
  let r = nc.get(a);
  if (r) return r;
  const { rim: s, ink: o, drops: l } = si[t];
  r = document.createElement("canvas"), r.width = Math.round((Ao * 2 + 1) * n), r.height = Math.round((dn * 2 + pr + 24) * n);
  const i = r.getContext("2d", { willReadFrequently: !0 });
  i.scale(n, n);
  const c = (u) => {
    i.beginPath(), i.roundRect(dn - u, dn - u, Ao * 2 + 1 - (dn - u) * 2, 200, ar + u);
  };
  c(0), i.fillStyle = es(o);
  for (const [u, d, g] of [l.slice(3), l.slice(0, 3)])
    g && (i.shadowColor = es(o, g), i.shadowOffsetY = u * n, i.shadowBlur = d * 2 * n, i.fill());
  return i.shadowColor = "transparent", c(1), i.fillStyle = es(s, s[3]), i.fill(), nc.set(a, r), r;
}
function r0({ address: t, online: n, seen: a, most: r }) {
  const s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  let i = null, c = !1;
  const u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set();
  let v = 0;
  function p(R) {
    R && u.add(R), v ||= requestAnimationFrame((P) => {
      v = 0;
      for (const S of d) S.draw(P);
      const L = performance.now() + e0, I = [...u].map((S) => ({ one: S, near: a(S.el) }));
      I.sort((S, N) => Number(N.near) - Number(S.near));
      for (const { one: S, near: N } of I) {
        if (!N && performance.now() > L) break;
        u.delete(S), S.draw(P);
      }
      (u.size || d.size) && p();
    });
  }
  function x(R, P) {
    s.set(R, P), s.size > r && s.delete(s.keys().next().value);
  }
  function m(R) {
    const P = o.get(R);
    o.delete(R);
    for (const L of P ?? []) L.came(R);
  }
  function w() {
    if (i || c || !n) return i;
    try {
      i = new Worker("/cards.js");
    } catch {
      return c = !0, null;
    }
    return i.onmessage = ({ data: R }) => {
      for (const [P, L] of R)
        L ? x(P, L) : o.has(P) && k(P), s.has(P) && m(P);
    }, i.onerror = () => {
      c = !0, i = null;
      for (const R of [...o.keys()])
        k(R), s.has(R) && m(R);
    }, i;
  }
  function k(R) {
    if (l.has(R)) return;
    const P = new Image();
    if (P.fetchPriority = "low", P.src = t(R), P.complete && P.naturalWidth) {
      x(R, P);
      return;
    }
    l.set(R, P);
    const L = (I) => {
      l.get(R) === P && (l.delete(R), I && x(R, P), m(R));
    };
    P.decode().then(() => L(!0), () => L(!1));
  }
  function E(R) {
    const P = s.get(R);
    return P ? (s.delete(R), s.set(R, P), !0) : !1;
  }
  function z(R, P, L = null) {
    let I = R.filter((N) => !E(N));
    const S = I.length && L ? w() : null;
    S || I.forEach(k), I = I.filter((N) => !s.has(N));
    for (const N of I)
      o.has(N) || o.set(N, /* @__PURE__ */ new Set()), o.get(N).add(P);
    return S && S.postMessage({ need: I, list: L() }), I;
  }
  function O(R, P) {
    const L = o.get(R);
    L?.delete(P), !(!L || L.size) && (o.delete(R), l.get(R)?.removeAttribute("src"), l.delete(R));
  }
  function H() {
    const R = document.createElement("canvas");
    R.className = "deck", R.setAttribute("aria-hidden", "true"), R.hidden = !0;
    const P = R.getContext("2d", { willReadFrequently: !0 }), L = /* @__PURE__ */ new Set();
    let I = null, S = !1, N = 0, q = 0, K = [], G = [];
    const ye = { el: R, came: se, draw: ie };
    function se(W) {
      L.delete(W), L.size || p(ye);
    }
    function ie(W, le = !1) {
      if (!I) return;
      const { frames: ae, w: Q, h: Se, look: Ee, tint: _e } = I;
      let Ae = !1;
      G = ae.map((Me, Ve) => {
        const Ke = Math.min(1, Math.max(0, (W - q - tc - (Ve + 1) * n0) / t0));
        return Ae ||= Ke < 1 && K[Ve] !== N, Gu(K[Ve] ?? 0, N, 1 - (1 - Ke) ** 3);
      }), Ae ? d.add(ye) : d.delete(ye);
      const Re = window.devicePixelRatio || 1, Ye = sl(Ee, ae.length, Q, Se, () => 1), fe = Math.ceil(dn - Ye[Ye.length - 1].y), Ce = Math.round((Q + dn * 2) * Re), ce = Math.round((fe + pr) * Re);
      (R.width !== Ce || R.height !== ce) && (R.width = Ce, R.height = ce, R.style.width = Q + dn * 2 + "px", R.style.height = fe + pr + "px", R.style.top = -fe + "px", R.style.left = -dn + "px");
      const we = document.documentElement.dataset.theme === "light" ? "light" : "dark", Ze = S ? getComputedStyle(R).getPropertyValue("--accent") : "";
      P.setTransform(1, 0, 0, 1, 0, 0), P.clearRect(0, 0, Ce, ce), P.setTransform(Re, 0, 0, Re, dn * Re, fe * Re);
      const ct = sl(Ee, ae.length, Q, Se, (Me) => G[Me]);
      for (let Me = ct.length - 1; Me >= 0; Me--)
        oe(ct[Me], ae[Me], _e, Me + 1, we, Re, Ze, le);
      if (le) return;
      const Pe = P.createLinearGradient(0, ar - 1, 0, pr);
      Pe.addColorStop(0, "rgb(0 0 0 / 0)"), Pe.addColorStop(1, "rgb(0 0 0 / 1)"), P.globalCompositeOperation = "destination-out", P.fillStyle = Pe, P.fillRect(-dn, ar - 1, Q + dn * 2, pr), P.globalCompositeOperation = "source-over";
    }
    function oe({ x: W, y: le, w: ae, h: Q }, Se, Ee, _e, Ae, Re, Ye, fe) {
      const { shine: Ce, dim: ce, rim: we } = si[Ae];
      if (fe) {
        const et = (rt, mt) => {
          P.beginPath(), P.roundRect(W - rt, le - rt, ae + rt * 2, pr - le + ar * 2, ar + rt), P.fillStyle = mt, P.fill();
        };
        et(1, es(we, we[3])), et(0, es(Ee.map((rt) => rt * (1 - ce * _e))));
        return;
      }
      const Ze = a0(Ae, Re), ct = Math.min(Ao, ae / 2 + dn) * Re, Pe = Math.min(Q, pr - le), Me = (et, rt, mt, Oe, Ge) => P.drawImage(Ze, et, 0, rt, Ge * Re, mt, le - dn, Oe, Ge);
      Me(0, ct, W - dn, ct / Re, dn + Pe), Me(Ao * Re, Re, W - dn + ct / Re, ae + dn * 2 - ct * 2 / Re, dn + 1), Me(Ze.width - ct, ct, W + ae + dn - ct / Re, ct / Re, dn + Pe);
      const Ve = (et = 0) => P.roundRect(W, le + et, ae, Pe + ar, [ar, ar, 0, 0]);
      P.save(), P.beginPath(), Ve(), P.fillStyle = es(Ee), P.fill(), P.clip();
      const Ke = s.get(Se.s);
      if (Ke) {
        const [et, rt] = Al({ w: Ke.width, h: Ke.height }, ae, Q), [mt, Oe] = [Ke.width * et, Ke.height * rt], [Ge, de] = [(Ke.width - mt) / 2, (Ke.height - Oe) / 2];
        P.drawImage(Ke, Ge, de, mt, Oe * Pe / Q, W, le, ae, Pe);
      }
      P.globalAlpha = Ye ? 0.5 : ce * _e, P.fillStyle = Ye || "#000", P.fillRect(W, le, ae, Pe), Ce && (P.beginPath(), Ve(), Ve(1), P.globalAlpha = Ce, P.fillStyle = "#fff", P.fill("evenodd")), P.restore();
    }
    function be() {
      for (const W of L) O(W, ye);
      L.clear();
    }
    return {
      el: R,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. `among`
       * is for one out of the window: what its pictures may be fetched with. */
      show(W, le, ae, Q, Se, Ee = null) {
        be(), I = { frames: W, w: le, h: ae, look: Q, tint: Se ?? [0.12, 0.12, 0.14] }, R.hidden = !1, g.add(ye), [N, q, K] = [0, 0, W.map(() => 0)];
        for (const _e of z(W.map(({ s: Ae }) => Ae), ye, Ee)) L.add(_e);
        ie(performance.now(), L.size > 0);
      },
      /** The cover is another size. */
      resize(W, le) {
        I && (Object.assign(I, { w: W, h: le }), ie(performance.now()));
      },
      hide() {
        I && (be(), I = null, S = !1, R.hidden = !0, g.delete(ye), u.delete(ye), d.delete(ye));
      },
      /** Pointed at, or not any more. */
      open(W) {
        !I || N === Number(W) || ([K, N, q] = [G, Number(W), performance.now()], W || (q -= tc), d.add(ye), p(ye));
      },
      /** Selected, or not any more. */
      wash(W) {
        S !== W && (S = W, I && p(ye));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!I) return /* @__PURE__ */ new Map();
        const W = sl(I.look, I.frames.length, I.w, I.h, (le) => G[le]);
        return new Map(I.frames.map(({ id: le }, ae) => [le, W[ae]]));
      }
    };
  }
  return {
    create: H,
    /** Fetch these lists of pictures before there are decks for them, the nearest first, and
     * have those that are `close` ready to draw. What was coming the last time and is not now is
     * called off. `first` is before the covers, for a sheet that is moving.
     * @param {{ list: string[], close: boolean }[]} lists */
    ahead(R, P = !1) {
      if (!R.length && !i) return;
      const I = R.flatMap((S) => S.close ? S.list : []).slice(0, r / 2).reverse().filter((S) => !E(S)).reverse();
      w()?.postMessage({ lists: R.map(({ list: S }) => S), needs: I, waiting: [...o.keys()], first: P });
    },
    /** Resolves when all of these are in, or are not to be had. */
    ready(R) {
      return new Promise((P) => {
        const L = /* @__PURE__ */ new Set(), I = {
          came(S) {
            L.delete(S), L.size || P();
          }
        };
        for (const S of z(R, I)) L.add(S);
        L.size || P();
      });
    },
    /** The light on them has changed. */
    redraw() {
      for (const R of g) p(R);
    },
    destroy() {
      cancelAnimationFrame(v), i?.terminate(), s.clear();
    }
  };
}
const s0 = 1.35, o0 = 1.55, l0 = 1.1, i0 = 25, c0 = 15;
function u0({ size: t, speed: n }, a, r, s = !1) {
  const o = s ? i0 : c0, l = r / 1e3, i = Math.log(t / a), c = (n + o * i) * l, u = Math.exp(-o * l), d = (i + c) * u, g = (n - o * c) * u;
  return Math.abs(d) < 4e-4 && Math.abs(g) < 0.01 ? { size: a, speed: 0 } : { size: a * Math.exp(d), speed: g };
}
function ac(t, n, a = null) {
  const r = n > t, s = (i, c) => r ? i / c : c / i, o = ai.filter((i) => s(i, t) > 1);
  r || o.reverse();
  const l = o.filter((i) => s(i, t) <= (a ? o0 : s0));
  return a ? l.find((i) => s(a(i), a(t)) >= l0) ?? l.at(-1) ?? null : l.filter((i) => s(n, i) >= 1).at(-1) ?? l[0] ?? null;
}
const rc = (t, n, a) => Math.log(t / n) / Math.log(a / n);
function d0(t, n) {
  if (!t) return 1;
  const a = Math.min(1, Math.max(0, (t < 0 ? 1 - n : n) * 1.3 - 0.3));
  return a * a * (3 - 2 * a);
}
function f0({ middle: t, y: n, whole: a, head: r, foot: s, vh: o }) {
  return Math.min(r, Math.max(o - s - a, n - t));
}
function v0(t, n, a, r) {
  const s = (m, w) => {
    const k = m.rows[w];
    return Ua(k, m.items, m.width, m.look).map(({ index: E, x: z, w: O, dy: H }) => ({
      index: E,
      x: z,
      y: k.top + H,
      w: O,
      h: k.height - H,
      top: k.top
    }));
  }, o = An(t.rows, ...a), l = An(n.rows, ...r);
  if (!o || !l) return [];
  const i = Math.min(t.rows[o[0]].from, n.rows[l[0]].from), c = Math.max(t.rows[o[1]].to, n.rows[l[1]].to), { ofA: u, ofB: d } = g0(t.rows, n.rows, i, c, t.middle, a[1] - a[0]), g = [], v = ({ x: m, w }) => m + w <= 0 || m >= t.width, p = (m, [w, k]) => m.top + m.height >= w && m.top <= k;
  for (const [m, w] of u) {
    if (!p(t.rows[m], a) && !p(n.rows[w], r)) continue;
    const k = s(t, m), E = s(n, w), z = Math.max(k[0].index, E[0].index), O = Math.min(k[k.length - 1].index, E[E.length - 1].index), H = (R, P) => R[P - R[0].index];
    for (const R of k) {
      const { index: P } = R, L = P >= z && P <= O, I = P < z ? z : O, S = L ? H(E, P) : sc(R, H(k, I), H(E, I));
      g.push({ index: P, a: R, b: S, only: L ? 0 : -1, fade: L || v(S) ? 0 : -1 });
    }
    for (const R of E) {
      const { index: P } = R;
      if (P >= z && P <= O) continue;
      const L = P < z ? z : O, I = sc(R, H(E, L), H(k, L));
      g.push({ index: P, a: I, b: R, only: 1, fade: v(I) ? 0 : 1 });
    }
  }
  const x = (m, w, k, E, z) => {
    const [O, H] = Ro(m.rows, i, c);
    for (let R = O; R <= H; R++) {
      if (E.has(R) || !p(m.rows[R], k)) continue;
      const P = p0(m, w, E, R);
      for (const L of s(m, R)) {
        const I = P(L);
        g.push({ index: L.index, a: z < 0 ? L : I, b: z < 0 ? I : L, only: z, fade: z });
      }
    }
  };
  return x(t, n, a, u, -1), x(n, t, r, d, 1), g;
}
function Ro(t, n, a) {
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
function h0(t, n, a) {
  let [r] = Ro(t, n, a), s = 0;
  for (; t[r] && t[r].from < a; r++)
    s += (Math.min(a, t[r].to) - Math.max(n, t[r].from)) * Math.log(t[r].height);
  return Math.exp(s / (a - n));
}
function g0(t, n, a, r, s = 0, o = 1 / 0) {
  const [l, i] = Ro(t, a, r), [c, u] = Ro(n, a, r), d = [];
  for (let p = l, x = c; p <= i && x <= u; ) {
    const m = Math.min(t[p].to, n[x].to) - Math.max(t[p].from, n[x].from), w = Math.abs(t[p].top + t[p].height / 2 - s);
    m > 0 && d.push({ i: p, j: x, worth: m / (1 + 2 * w / o) }), t[p].to < n[x].to ? p++ : x++;
  }
  d.sort((p, x) => x.worth - p.worth);
  const g = /* @__PURE__ */ new Map(), v = /* @__PURE__ */ new Map();
  for (const { i: p, j: x } of d)
    g.has(p) || v.has(x) || (g.set(p, x), v.set(x, p));
  return { ofA: g, ofB: v };
}
function sc(t, n, a) {
  const r = a.h / n.h, o = t.x > n.x ? a.x + a.w + (t.x - n.x - n.w) * r : a.x + (t.x - n.x) * r, l = a.top;
  return { x: o, y: l + (t.y - t.top) * r, w: t.w * r, h: t.h * r, top: l };
}
function p0(t, n, a, r) {
  const s = n.size / t.size, o = (v) => v.top + v.height / 2, l = (v) => {
    for (let p = r + v; t.rows[p] && Math.abs(p - r) < 12; p += v)
      if (a.has(p)) return { here: o(t.rows[p]), there: o(n.rows[a.get(p)]) };
    return null;
  }, i = o(t.rows[r]), c = l(-1), u = l(1), d = c ?? u ?? { here: t.middle, there: n.middle }, g = c && u ? c.there + (u.there - c.there) * (i - c.here) / (u.here - c.here) : d.there + (i - d.here) * s;
  return (v) => ({ ...v, y: v.y + g - i, top: v.top + g - i });
}
const oc = 2500, m0 = 6e4, _0 = 1500, lc = 2, b0 = 200, ic = 0.5, w0 = 2, y0 = 2, x0 = 3e3, k0 = 4, cc = 1, ol = 2, uc = 4, S0 = 3e7, no = 1.2, ao = 110, M0 = 40, E0 = 2200, dc = 120, T0 = 450, A0 = 4, R0 = 80, fc = 150, P0 = 900, z0 = 4, C0 = 400, Ur = 8, O0 = 12, L0 = 4, N0 = 48, vc = 4, hc = 1, I0 = 200, an = /* @__PURE__ */ new WeakMap();
function D0(t) {
  return an.get(t).photo.getBoundingClientRect();
}
function F0(t) {
  const { cards: n, photo: a, deck: r } = an.get(t), s = /* @__PURE__ */ new Map(), o = a.getBoundingClientRect();
  for (const [l, { x: i, y: c, w: u, h: d }] of r?.boxes() ?? [])
    s.set(l, new DOMRect(o.left + i, o.top + c, u, d));
  for (const l of n)
    l.hidden || s.set(Number(l.dataset.id), l.getBoundingClientRect());
  return s;
}
function j0(t, n, a) {
  const r = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null;
  const g = r0({
    address: xi,
    online: on,
    seen: (b) => me.has(Number(b.parentElement?.dataset.index)),
    most: on ? 1200 : 400
  });
  let v = 0, p = a.look ?? "plain", x = p, m = a.order ?? null, w = a.beside ?? !1, k = a.tall ?? ds, E = $r(k), z = 0, O = null, H = null, R = null, P = null, L = !1, I = !1, S = 0, N = 0, q = 0, K = a.onState || (() => {
  }), G = !0, ye = 0, se = !1, ie = !1, oe = null, be = !1;
  function W(b) {
    if (S <= 0) return;
    const A = s.length, C = D ? D.began : E;
    if (v = fo(s, r, v, S, b, p, m, w, C), s.length > A) {
      const B = s[s.length - 1];
      z = B.top + B.height + vn;
      for (const J of s.slice(A)) o.push(...$o(J, r, S, p));
    }
    ae();
  }
  function le() {
    if (H === null || L || S <= 0 || v >= H) return 0;
    const b = s.length ? v / s.length : Math.max(1, S / E), A = s.length ? z / s.length : E + vn, C = Math.round((H - v) / b * A);
    return Math.max(0, Math.min(C, S0 - z));
  }
  function ae() {
    t.style.height = z + le() + "px", n.style.top = Math.max(0, z - 1) + "px";
  }
  function Q() {
    return window.scrollY - t.offsetTop;
  }
  function Se(b) {
    for (const J of [c, i])
      for (let he = J.length - 1; he >= 0; he--)
        if (J[he].classList.contains("stacked") === b) return J.splice(he, 1)[0];
    const A = document.createElement("div");
    A.className = b ? "tile stacked" : "tile", A.tabIndex = -1;
    const C = document.createElement("div");
    C.className = "tile-photo";
    const B = document.createElement("img");
    return B.decoding = "async", B.draggable = !1, B.addEventListener("load", () => {
      an.get(A).thumbed = !0, Ke(A);
    }), B.addEventListener("error", () => A.classList.add("missing")), C.appendChild(B), A.appendChild(C), an.set(A, { img: B, photo: C, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), a.extend && a.extend(A), A;
  }
  function Ee(b, A, C = !1) {
    const B = an.get(A);
    for (const J of [B.img, ...B.cards.map((he) => he.firstChild)])
      J.complete || J.removeAttribute("src");
    if (Ve(B), B.deck?.hide(), B.asked = B.thumbed = !1, A.classList.remove("loaded", "missing", "error", "found"), B.photo.style.backgroundImage = "", l.delete(b), te.delete(b), B.kept = C && !A.contains(document.activeElement), B.kept) {
      c.push(A);
      return;
    }
    A.remove(), i.push(A);
  }
  function _e(b) {
    const A = an.get(b);
    if (!A.asked) return;
    A.cards.slice(0, A.frames.length).every((B) => B.firstChild.complete) && b.classList.add("dealt");
  }
  function Ae(b, A) {
    const C = an.get(b);
    for (!d && !C.deck && (C.deck = g.create(), b.insertBefore(C.deck.el, C.photo)); d && C.cards.length < A; ) {
      const B = document.createElement("div");
      B.className = "print", B.hidden = !0;
      const J = document.createElement("img");
      J.decoding = "async", J.draggable = !1, J.fetchPriority = "low", J.addEventListener("load", () => {
        B.classList.add("in"), _e(b);
      }), J.addEventListener("error", () => _e(b)), B.appendChild(J), b.insertBefore(B, b.firstChild), B.style.setProperty("--deep", String(C.cards.length + 1)), C.cards.push(B);
    }
    C.tally || (C.tally = document.createElement("span"), C.tally.className = "tally-chip", C.tally.textContent = "0", C.photo.appendChild(C.tally));
  }
  function Re(b, A, C, B, J, he) {
    const xe = an.get(b);
    C.length && Ae(b, C.length), b.classList.remove("dealt"), xe.frames = d ? C : [], xe.w = B, xe.h = J, !d && C.length && xe.deck.show(C, B, J, p, re(A), he && !ke ? null : () => dt(Number(b.dataset.index)));
    for (const He of xe.cards)
      He.hidden || (He.hidden = !0, He.className = "print");
    xe.tally && (xe.tally.firstChild.data = String(A.n));
  }
  function Ye(b, A) {
    const C = ni(p, b.frames.length, b.w, b.h);
    b.frames.forEach((B, J) => {
      const he = b.cards[J];
      he.dataset.id = String(B.id), he.className = A ? "print" : "print prompt", he.style.setProperty("--rest", Oe(C[J].rest)), he.style.setProperty("--open", Oe(C[J].open)), he.hidden = !1, he.firstChild.src = xi(B.s);
    });
  }
  const fe = /* @__PURE__ */ new Set(), Ce = /* @__PURE__ */ new Map();
  let ce = 0;
  const we = (b, A) => a.sharp && !fe.has(b.s) && Fg(b, A.w, A.h, devicePixelRatio);
  function Ze(b = Q(), A = window.innerHeight) {
    if (!a.sharp || !G || D || d && ke >= no) return;
    const C = d ? 0 : Math.min(A, ke * fc) * (se ? -1 : 1), B = [];
    for (const [J, he] of l) {
      const xe = an.get(he), He = r[J];
      if (!xe.edge && !we(He, xe)) continue;
      const lt = xe.y + xe.h / 2 - b - A / 2, nt = Math.abs(lt - C) - xe.h / 2, M = Math.max(xe.w, xe.h) * devicePixelRatio;
      xe.edge && nt > A * 2 ? (Ve(xe), Ke(he)) : mr(M) > xe.edge && nt < A && B.push({ el: he, item: He, away: nt, long: M });
    }
    B.sort((J, he) => J.away - he.away);
    for (const { el: J, item: he, long: xe } of B.slice(0, A0 - ce)) ct(J, he.s, xe);
  }
  async function ct(b, A, C) {
    const B = an.get(b), J = new Image();
    Me(B), B.coming = J;
    const he = new Promise((xe, He) => B.halt = He);
    B.edge = mr(C), J.alt = "", J.draggable = !1, J.src = wo(A, C), ce++;
    try {
      const xe = J.decode().catch((He) => {
        if (B.coming !== J || on || B.edge === mr(1 / 0)) throw He;
        return B.edge = mr(1 / 0), J.src = wo(A), J.decode();
      });
      await Promise.race([xe, he]), B.coming === J && Pe(B, A, J);
    } catch {
      B.coming === J && (B.coming = null, B.sharp || (B.edge = 0, fe.add(A)));
    }
    Ke(b), ce--, Ze(ut.top, ut.vh);
  }
  function Pe(b, A, C) {
    b.sharp?.remove(), b.sharp = C, b.coming = null, b.img.after(C), Ce.delete(A), Ce.set(A, { img: C, edge: b.edge }), Ce.size > R0 && Ce.delete(Ce.keys().next().value);
  }
  function Me(b) {
    b.coming?.removeAttribute("src"), b.coming = null, b.halt?.();
  }
  function Ve(b) {
    b.sharp?.remove(), Me(b), b.sharp = null, b.edge = 0;
  }
  function Ke(b) {
    const A = an.get(b), C = r[Number(b.dataset.index)];
    if (!C || !A.thumbed) return;
    const B = !A.sharp && b.classList.contains("backed") && d?.clear(C.s) && we(C, A);
    b.classList.toggle("loaded", !B);
  }
  let et = null, rt = 0;
  function mt(b, A) {
    if (!d) return;
    const C = ke === 0;
    if (clearTimeout(rt), C || (rt = setTimeout(() => {
      !G || D || (ke = 0, mt(Q(), window.innerHeight));
    }, ao)), et && et.tall === E && et.still === C && et.count === s.length && Math.abs(et.top - b) < A / 4) return;
    et = { top: b, tall: E, still: C, count: s.length };
    const J = se ? -1 : 1, he = b + A / 2 + ke * fc * J, [xe, He] = se ? [vc, hc] : [hc, vc], lt = An(s, he - A * (0.5 + xe), he + A * (0.5 + He));
    if (!lt) return d.want([]);
    const nt = [];
    for (let ee = lt[0]; ee <= lt[1]; ee++) {
      const Te = s[ee], it = (Te.top + Te.height / 2 - he) * J;
      nt.push({ row: Te, away: it < 0 ? -it * 2 : it });
    }
    nt.sort((ee, Te) => ee.away - Te.away);
    const M = [];
    for (const { row: ee } of nt)
      for (const { index: Te, w: it } of Ua(ee, r, S, p))
        (Rl(Math.max(it, ee.height) * devicePixelRatio) || C && M.length < I0) && M.push(r[Te].s);
    d.want(M);
  }
  const Oe = ({ y: b, s: A }) => `translateY(${b.toFixed(2)}px) scale(${A.toFixed(4)})`;
  let Ge = 0;
  function de(b = Q()) {
    if (clearTimeout(Ge), Ge = 0, p === "plain" || !G || !d) return;
    const A = window.innerHeight, C = b - A / 2, B = An(s, C, C + A * 2);
    if (B)
      for (let J = s[B[0]].from; J < s[B[1]].to; J++) {
        const he = an.get(l.get(J));
        if (!he || he.asked || (he.asked = !0, !he.frames.length)) continue;
        const xe = l.get(J).classList.contains("backed");
        Ye(he, ke === 0 && !he.kept && !xe && me.has(J));
      }
  }
  let ge = 0, ze = 0, ke = 0, ut = { top: 0, vh: window.innerHeight };
  function ft({ top: b, vh: A }) {
    ke < no ? (de(b), Ze(b, A)) : (d || Ze(b, A), clearTimeout(Ge), Ge = setTimeout(() => {
      ke = 0, de(), Ze();
    }, ao));
  }
  function kt(b, A, C, B, J, he) {
    let xe = l.get(b);
    const He = r[b];
    if (te.delete(b)) {
      const lt = an.get(xe);
      lt.w = B, lt.h = J, lt.deck?.resize(B, J), xe.classList.contains("loaded") || u.push(b);
    }
    if (!xe) {
      const lt = Rs(p, He);
      xe = Se(lt.length > 0), xe.dataset.index = String(b);
      const nt = an.get(xe).img;
      Re(xe, He, lt, B, J, he), nt.fetchPriority = he ? "high" : "low", xe.classList.remove("loaded", "missing"), nt.src = Gr(He.s), nt.complete && nt.naturalWidth && (an.get(xe).thumbed = !0, xe.classList.add("loaded"));
      const M = d?.has(He.s) ?? !1;
      xe.classList.toggle("backed", M);
      const ee = we(He, an.get(xe)) ? Ce.get(He.s) : null;
      ee && !ee.img.isConnected && ee.edge >= mr(Math.max(B, J) * devicePixelRatio) && (an.get(xe).edge = ee.edge, Pe(an.get(xe), He.s, ee.img)), M || u.push(b), a.fill && a.fill(xe, He), Z(xe), xe.isConnected || t.appendChild(xe), l.set(b, xe);
    }
    an.get(xe).y = C, xe.style.width = B + "px", xe.style.height = J + "px", xe.style.transform = "translate(" + A + "px," + C + "px)";
  }
  function Z(b) {
    an.get(b).deck?.wash(b.dataset.selected === "on" && t.classList.contains("selecting"));
  }
  function re(b) {
    return b.tint === void 0 && (b.tint = b.th ? a.average(b.th) : null), b.tint;
  }
  function Le(b, A) {
    A.th && (A.url === void 0 && (A.url = a.thumbHash(A.th)), A.url && (an.get(b).photo.style.backgroundImage = "url(" + A.url + ")"));
  }
  function Ne() {
    q = 0;
    const b = performance.now() + k0, A = [];
    for (const B of u) {
      const J = l.get(B);
      J && !J.classList.contains("loaded") && A.push(B);
    }
    A.sort((B, J) => Number(me.has(J)) - Number(me.has(B)));
    let C = 0;
    for (; C < A.length && performance.now() < b; ) {
      const B = A[C++];
      Le(l.get(B), r[B]);
    }
    u.length = 0;
    for (const B of A.slice(C)) u.push(B);
    u.length && (q = requestAnimationFrame(Ne));
  }
  const at = /* @__PURE__ */ new Map(), ht = [];
  let je = "";
  function U(b, A) {
    const C = o.length ? An(o, b - A, b + A * 2) : null, B = C ? C.join() : "";
    if (B !== je) {
      je = B;
      for (const [J, he] of at)
        C && J >= C[0] && J <= C[1] || (at.delete(J), he.remove(), ht.push(he));
      for (let J = C?.[0] ?? 0; C && J <= C[1]; J++) {
        if (at.has(J)) continue;
        const he = o[J], xe = ht.pop() ?? a.makeHead();
        xe.dataset.head = String(J), pe(xe, he), t.appendChild(xe), at.set(J, xe);
      }
    }
  }
  function pe(b, A) {
    b.style.width = A.w + "px", b.style.height = A.height + "px", b.style.transform = "translate(" + A.x + "px," + A.top + "px)", a.fillHead(b, A, We(A.at));
  }
  function Fe() {
    for (const b of at.values())
      b.remove(), ht.push(b);
    at.clear(), o.length = 0, je = "";
  }
  function We(b) {
    const A = Ha(r, b, m);
    let C = b + 1;
    for (; C < r.length && Ha(r, C, m) === A; ) C++;
    return r.slice(b, C);
  }
  let Ue = 0;
  const te = /* @__PURE__ */ new Set(), me = /* @__PURE__ */ new Set();
  let Be = 0, ve = 0;
  function Ie(b, A, C) {
    cancelAnimationFrame(Be), Be = 0;
    const B = C ? 1 / 0 : performance.now() + y0, J = s[b[0]].from, he = s[b[1]].to, xe = [];
    for (const tt of l.keys()) (tt < J || tt >= he) && xe.push(tt);
    const He = [];
    for (let tt = b[0]; tt <= b[1]; tt++) He.push(tt);
    const lt = window.innerHeight, nt = (tt) => tt.top < A + lt && tt.top + tt.height > A, M = (tt) => nt(tt) ? 0 : tt.top < A === se ? 1 : 2;
    He.sort((tt, Mt) => M(s[tt]) - M(s[Mt]) || (se ? Mt - tt : tt - Mt)), me.clear();
    for (const tt of He) {
      if (!nt(s[tt])) break;
      for (let Mt = s[tt].from; Mt < s[tt].to; Mt++) me.add(Mt);
    }
    let ee = !1, Te = 0;
    const it = !xt(A, lt);
    for (const tt of He) {
      const Mt = s[tt];
      if (!(!te.size && l.has(Mt.from) && l.has(Mt.to - 1))) {
        if (!(it && nt(Mt)) && B < 1 / 0 && (ee = Te++ >= w0 || performance.now() > B))
          break;
        for (let Ut = Mt.from; Ut < Mt.to && xe.length; Ut++) {
          const Bt = xe.pop();
          Ee(Bt, l.get(Bt), !0);
        }
        st(Mt, nt(Mt));
      }
    }
    for (const tt of c) tt.remove();
    for (i.push(...c.splice(0)); xe.length && !(ee ||= performance.now() > B); ) {
      const tt = xe.pop();
      Ee(tt, l.get(tt));
    }
    ee && (Be = requestAnimationFrame(() => De())), u.length && !q && (q = requestAnimationFrame(Ne));
  }
  function st(b, A) {
    for (const C of Ua(b, r, S, p))
      kt(C.index, C.x, b.top + C.dy, C.w, b.height - C.dy, A);
  }
  function De(b = !1) {
    if (!G || D) return;
    const A = window.innerHeight, C = window.scrollY, B = C - t.offsetTop, J = performance.now();
    if (ut = { top: B, vh: A }, C !== ge) {
      se = C > 0 && C < ge;
      const nt = Math.max(1, J - ze);
      ke += (Math.abs(C - ge) / nt - ke) * (1 - Math.exp(-nt / M0)), ge = ye = C, ze = J;
    } else J - ze >= ao && (ke = 0);
    d?.paint({
      rows: s,
      items: r,
      width: S,
      look: p,
      top: B,
      upward: se,
      vh: A,
      whole: z,
      between: (nt, M) => An(s, nt, M)
    }), mt(B, A), U(B, A);
    const he = xt(B, A), xe = he ? ic : se ? ol : cc, He = he ? ic : se ? cc : ol, lt = An(s, B - A * xe, B + A * (1 + He));
    if (lt) {
      if (C !== Ue && (Ue = C, Jt = se ? Math.max(0, s[lt[0]].from - b0) : s[lt[0]].from), clearTimeout(ve), !b && ke >= no && he) {
        clearTimeout(Ge), ve = setTimeout(De, ao);
        return;
      }
      ke && ot(lt, A), Ie(lt, B, b), vt(lt, A), ke || ot(lt, A), ft(ut);
    }
  }
  const $e = /* @__PURE__ */ new Map();
  function vt(b, A) {
    if (d || !a.readAhead || ke < no) return;
    const C = se ? -1 : 1, B = Math.min(ke * P0, A * z0), J = s[se ? b[0] : b[1]];
    for (let he = (se ? b[0] : b[1]) + C; s[he] && !(Math.abs(s[he].top - J.top) > B); he += C)
      for (let xe = s[he].from; xe < s[he].to; xe++) {
        const { s: He } = r[xe];
        if ($e.has(He)) continue;
        const lt = new Image();
        lt.fetchPriority = "low", lt.src = Gr(He), $e.set(He, lt);
      }
    for (const [he, xe] of $e) {
      if ($e.size <= C0) break;
      xe.complete || xe.removeAttribute("src"), $e.delete(he);
    }
  }
  let gt = -1;
  function dt(b) {
    const A = b - b % Ur;
    return r.slice(A, A + Ur).flatMap((C) => Rs(p, C).map(({ s: B }) => B));
  }
  function ot(b, A) {
    if (d || !a.readAhead || p === "plain") return;
    const C = se ? b[0] : b[1];
    if (C === gt) return;
    gt = C;
    const B = (nt) => {
      const [M, ee] = An(s, ut.top - A * nt, ut.top + A * (1 + nt)) ?? b;
      return [Math.floor(s[M].from / Ur), Math.ceil(s[ee].to / Ur)];
    }, [J, he] = B(O0), xe = B(L0), He = Math.floor(s[C].from / Ur), lt = [];
    for (let nt = J; nt < he; nt++) {
      const M = (nt - He) * (se ? -1 : 1);
      lt.push({ k: nt, away: M < 0 ? -M * 2 : M, close: nt >= xe[0] && nt < xe[1] });
    }
    lt.sort((nt, M) => nt.away - M.away), lt.length = Math.min(lt.length, N0), g.ahead(lt.map(({ k: nt, close: M }) => ({ list: dt(nt * Ur), close: M })), ke > 0);
  }
  function xt(b, A) {
    const C = d && An(s, b, b + A);
    if (!C) return !1;
    const B = s[C[0]].from, J = s[C[1]].to;
    let he = 0;
    for (let xe = B; xe < J; xe++) d.has(r[xe].s) || he++;
    return he <= (J - B) * 0.1;
  }
  function wt(b = Q()) {
    return S <= 0 || !G ? !1 : z - (b + window.innerHeight) < oc;
  }
  function yt() {
    return a.readAhead && G && S > 0 && !L && r.length < m0;
  }
  function _t() {
    yt() ? Pt(!0) : d ? d.load() : Tt();
  }
  function Tt() {
    for (let b = 0; b < lc; b++) Va();
  }
  let Et = Promise.resolve();
  function Pt(b = !1) {
    return I || L || be || (I = !0, Et = mn(b)), Et;
  }
  function ln(b) {
    typeof b.stacks == "number" ? (H = b.stacks, R = typeof b.total == "number" ? b.total : null, P = b.stacked ?? null) : typeof b.total == "number" && (H = b.total);
  }
  function Wt(b, A) {
    for (const C of b.photos) r.push(C);
    O = b.next, L = O === null, ln(b), W(L), d?.spoil(), De(), d?.load(), K({ loading: !A, count: r.length, exhausted: L, total: H, tiles: R, stacked: P });
  }
  async function En() {
    const b = N, A = oe;
    let C = !1;
    K({ loading: !0, exhausted: !1 });
    try {
      const B = await a.fetchPage(null);
      if (b !== N) return;
      const J = [];
      fo(J, B.photos, 0, S, B.next === null, p, A.order, A.beside, E);
      const he = J.findIndex((He) => He.top > window.innerHeight - t.offsetTop), xe = B.photos.slice(0, J[he < 0 ? J.length - 1 : he]?.to ?? 0);
      if (await la(xe, A.pictures), b !== N) return;
      Zt(A.order, A.beside), Wt(B, !1);
    } catch (B) {
      if (C = !0, b !== N) return;
      Zt(A.order, A.beside), K({ error: String(B) });
    } finally {
      b === N && (I = !1, K({ loading: !1, count: r.length, exhausted: L, total: H, tiles: R, stacked: P }), !C && !L && wt() ? Pt() : C || _t());
    }
  }
  function la(b, A) {
    const C = b.filter(({ s: B }) => !d?.has(B)).map(({ s: B }) => {
      const J = new Image();
      return A.push(J), J.fetchPriority = "high", J.src = Gr(B), J.decode().catch(() => {
      });
    });
    return d || C.push(g.ready(b.flatMap((B) => Rs(p, B).map(({ s: J }) => J)))), Promise.race([Promise.all(C), new Promise((B) => setTimeout(B, _0))]);
  }
  function Zt(b, A) {
    oe = null, ua(), m = b, w = A;
    for (const [C, B] of Array.from(l)) Ee(C, B);
    g.ahead([]), gt = -1, r.length = 0, s.length = 0, Fe(), u.length = 0, v = 0, z = 0, yn = qe = null, O = null, H = null, R = null, P = null, L = !1, t.style.height = "0px", d?.spoil(), ye = 0, G && window.scrollTo(0, 0);
  }
  async function mn(b) {
    const A = N;
    let C = !1;
    K({ loading: !b, count: r.length, exhausted: L, total: H, tiles: R, stacked: P });
    try {
      do {
        const B = await a.fetchPage(O);
        if (A !== N) return;
        Wt(B, b);
      } while (!L && wt());
    } catch (B) {
      C = !0, A === N && K({ error: String(B) });
    } finally {
      A === N && (I = !1, K({ loading: !1, count: r.length, exhausted: L, total: H, tiles: R, stacked: P }), C || _t());
    }
  }
  const zn = /* @__PURE__ */ new Set();
  let cn = 0, Jt = 0;
  function Cn(b) {
    for (let A = 0; A < r.length; A++) {
      Jt >= r.length && (Jt = 0);
      const C = b(r[Jt]);
      if (C) return C;
      Jt++;
    }
    return null;
  }
  const ba = () => Cn(({ s: b }) => zn.has(b) || d?.has(b) ? null : b);
  function ia(b) {
    const A = /* @__PURE__ */ new Set(), C = ({ s: he }) => !A.has(he) && !d.asked(he), B = (he) => C(he) ? he.s : null, J = (he) => Rs(p, he).find(C)?.s;
    for (const he of [B, J])
      for (let xe; A.size < b && (xe = Cn(he)); ) A.add(xe);
    return [...A];
  }
  async function Va() {
    if (!a.readAhead || a.sparing || cn >= lc) return;
    cn++;
    let b = 0;
    for (let A; G && !I && b < 3 && (A = ba()) !== null; ) {
      zn.add(A);
      try {
        await (await fetch(Gr(A), { priority: "low" })).arrayBuffer(), b = 0;
      } catch {
        b++, zn.delete(A), await new Promise((C) => setTimeout(C, 1e3));
      }
    }
    cn--;
  }
  let Za = 0;
  function Ca() {
    G && (ye = window.scrollY, !Za && (Za = requestAnimationFrame(() => {
      Za = 0;
      const b = Q();
      De(), Yt && vs(), wt(b) && Pt();
    })));
  }
  let yn = null;
  function Ja() {
    const b = An(s, Q(), Q() + window.innerHeight), A = [];
    if (b)
      for (const C of s.slice(b[0], b[1] + 1))
        for (let B = C.from; B < C.to; B++)
          A.push({ id: r[B].id, at: B, offset: C.top - Q() });
    return A;
  }
  function dr() {
    if (yn?.y === window.scrollY) return [yn.anchor];
    const b = Ja(), A = b.filter((C) => C.offset >= t.offsetTop);
    return A.length ? A : b;
  }
  function ca(b, A = null) {
    ua(), qe = et = null;
    const C = A ?? Ja(), B = !d && !b && p === x;
    x = p;
    for (const [He, lt] of Array.from(l))
      B && !lt.classList.contains("backed") ? te.add(He) : Ee(He, lt);
    s.length = 0, Fe(), u.length = 0, v = 0, z = 0, d?.spoil();
    const J = C.find((He) => He.offset >= t.offsetTop) ?? C[0];
    let he = yn && yn.y === window.scrollY ? yn.anchor : J;
    if (b) {
      b();
      const He = new Map(r.flatMap((nt, M) => (nt.m ?? [nt]).map((ee) => [ee.id, M]))), lt = C.filter((nt) => He.has(nt.id)).map((nt) => ({ ...nt, at: He.get(nt.id), by: Math.abs(He.get(nt.id) - nt.at) }));
      he = lt.reduce((nt, M) => M.by < nt.by ? M : nt, lt[0]);
    }
    W(L);
    const xe = he && s.find((He) => He.to > he.at);
    xe && window.scrollY > 0 ? (window.scrollTo(0, xe.top + t.offsetTop - he.offset), yn = { anchor: he, y: window.scrollY }) : yn = null, De(!0);
    for (const He of te) Ee(He, l.get(He));
    a.laid?.(), wt() && Pt();
  }
  let D = null, qe = null;
  const Xe = () => G && d !== null && xt(Q(), window.innerHeight);
  function Lt(b, A) {
    const C = b.rows.find((B) => B.to > A.at) ?? b.rows[b.rows.length - 1];
    return b.middle = A.at < 0 ? 0 : C.top + C.height / 2, b;
  }
  function Xt(b) {
    const A = -Zn(b), C = An(b.rows, A, A + window.innerHeight) ?? [0, 0], { from: B } = b.rows[C[0]], { to: J } = b.rows[C[1]];
    return (he) => h0(Kt(he).rows, B, J);
  }
  function Kt(b) {
    let A = D.views.get(b);
    if (A) return A;
    A = b === D.began ? { rows: s, packed: v } : { rows: [] }, A.packed ??= fo(A.rows, r, 0, S, L, p, m, w, b);
    const C = A.rows[A.rows.length - 1];
    return Object.assign(A, { size: b, items: r, width: S, look: p, whole: C.top + C.height + vn }), D.views.set(b, Lt(A, D.anchor)), A;
  }
  function un() {
    const b = window.scrollY;
    if (!D && qe?.y === b) return qe.anchor;
    if (b <= 0) return { at: -1, y: t.offsetTop };
    const A = (t.offsetTop + window.innerHeight) / 2, [C] = An(s, Q() + A, Q() + A), B = (he) => Math.abs(he.x + he.w / 2 - S / 2), { index: J } = Ua(s[C], r, S, p).reduce((he, xe) => B(xe) < B(he) ? xe : he);
    return { at: J, y: s[C].top + s[C].height / 2 - Q() };
  }
  function Dn(b) {
    const A = performance.now();
    if (!D) {
      const C = un(), B = t.offsetTop;
      D = {
        began: E,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: C,
        size: E,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: A,
        head: B,
        foot: document.documentElement.scrollHeight - B - t.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(Jn)
      }, D.a = Kt(E), clearTimeout(ve), clearTimeout(Ge), cancelAnimationFrame(Be);
    }
    D.dragged = A - D.since < dc, D.since = A, k = b, E = $r(b);
  }
  const Zn = (b) => f0({
    middle: b.middle,
    y: D.anchor.y,
    whole: b.whole,
    head: D.head,
    foot: L ? D.foot : 1 / 0,
    vh: window.innerHeight
  });
  function fr(b) {
    const A = D.dragged && b - D.since < dc;
    let C = A ? k : E;
    if (D.b && !A) {
      const { a: { size: B }, b: { size: J } } = D;
      if (C > Math.min(B, J) && C < Math.max(B, J)) {
        const he = Xt(D.a);
        C = rc(he(E), he(B), he(J)) < 0.5 ? B : J;
      }
    }
    for (Object.assign(D, u0(D, C, Math.min(40, b - D.then), A), { then: b }); ; ) {
      if (!D.b) {
        const { size: J, a: he } = D;
        if (J === he.size) return 0;
        const xe = J > he.size ? Math.max(J, C) : Math.min(J, C), He = ac(he.size, xe, A ? Xt(he) : null);
        if (He === null) return 0;
        D.b = Kt(He);
      }
      const B = rc(D.size, D.a.size, D.b.size);
      if (B > 0 && B < 1) return B;
      B >= 1 && (D.a = D.b), D.b = null;
    }
  }
  function Jn() {
    const b = performance.now(), A = window.innerHeight, C = window.scrollY;
    if (Math.abs(C - D.y) > A) {
      D.anchor = un();
      for (const M of D.views.values()) Lt(M, D.anchor);
      D.near = D.ahead = null;
    } else C !== D.y && (D.anchor = { ...D.anchor, y: D.anchor.y - (C - D.y) });
    D.y = C;
    const B = fr(b), { a: J } = D, he = D.b ?? J, xe = [J, he].map(Zn), He = (M) => M?.a === J && M.b === he && M.spans.every(([ee, Te], it) => -xe[it] >= ee && A - xe[it] <= Te);
    He(D.near) ? D.b && Fn(A) : (D.near = He(D.ahead) ? D.ahead : tn(J, he, A), D.ahead = null, Qt(D.near, A), Qa());
    const { near: lt } = D, nt = C - D.head;
    t.classList.add("zooming"), d.glide(lt, xe.map((M, ee) => M + lt.down[ee]), B, { width: S, top: nt, vh: A }), vr(xe, B, nt), !D.b && D.size === E && b - D.since > T0 ? jn() : D.frame = requestAnimationFrame(Jn);
  }
  function tn(b, A, C) {
    const B = C * 0.4, J = [b, A].map(Zn).map((He) => [-He - B, C - He + B]), he = v0(b, A, J[0], J[1]), xe = Pr(A, 1, he);
    return b !== A && xe.push(...Pr(b, 0, he)), { a: b, b: A, near: he, items: r, look: p, down: J.map(([He]) => He), spans: J, signs: xe };
  }
  function Qt(b, A) {
    const [{ down: C }, B] = [b, A / 2 + A * 0.4], J = [];
    for (const { index: he, a: xe, b: He } of b.near)
      Rl(Math.max(xe.w, xe.h, He.w, He.h) * devicePixelRatio) && J.push({ s: r[he].s, away: Math.abs(He.y + He.h / 2 - C[1] - B) });
    et = null, d.want(J.sort((he, xe) => he.away - xe.away).map(({ s: he }) => he));
  }
  function Fn(b) {
    if (D.ahead) return;
    const { a: A, b: C } = D, B = C.size > A.size ? 1 / 0 : 0;
    let J = !1;
    const he = Xt(C), xe = ac(C.size, B, (He) => D.views.has(He) ? he(He) : J ? B : (J = !0, he(He)));
    xe !== null && !J && (D.ahead = tn(C, Kt(xe), b));
  }
  function Qa() {
    for (const { el: b } of D.signs) b.remove();
    D.signs = D.near.signs, t.append(...D.signs.map(({ el: b }) => b));
  }
  function Pr(b, A, C) {
    const B = /* @__PURE__ */ new Map();
    for (const lt of C)
      (A ? lt.only >= 0 : lt.only < 0) && B.set(lt.index, lt);
    const J = [];
    if (!B.size) return J;
    const he = Math.max(...B.keys()), xe = Math.min(...B.keys()), He = b.rows.filter((lt) => lt.to > xe && lt.from <= he);
    for (const lt of He.flatMap((nt) => $o(nt, r, S, p))) {
      const nt = B.get(lt.at);
      if (!nt) continue;
      const M = a.makeHead();
      M.classList.add("adrift"), pe(M, lt);
      const ee = A ? nt.b : nt.a;
      J.push({ el: M, box: nt, right: lt.x - ee.x, down: lt.top - ee.top });
    }
    return J;
  }
  function vr(b, A, C) {
    for (const { el: B, box: J, right: he, down: xe } of D.signs) {
      const He = J.a.top + b[0], lt = J.a.x + (J.b.x - J.a.x) * A + he, nt = He + (J.b.top + b[1] - He) * A + xe + C;
      B.style.transform = "translate(" + lt.toFixed(2) + "px," + nt.toFixed(2) + "px)", J.only && (B.style.opacity = d0(J.only, A).toFixed(3));
    }
  }
  function ua() {
    if (D) {
      cancelAnimationFrame(D.frame);
      for (const { el: b } of D.signs) b.remove();
      D = null, t.classList.remove("zooming"), d?.rest();
    }
  }
  function jn() {
    const { a: b, anchor: A } = D, C = Math.round(D.head - Zn(b));
    if (ua(), b.rows !== s) {
      for (const [B, J] of Array.from(l)) Ee(B, J);
      Fe(), u.length = 0, s.length = 0;
      for (const B of b.rows) {
        s.push(B);
        for (const J of $o(B, r, S, p)) o.push(J);
      }
      v = b.packed, z = b.whole, W(L);
    }
    if (yn = null, !G) {
      ye = C;
      return;
    }
    window.scrollY !== C && window.scrollTo(0, C), ge = ye = window.scrollY, ze = performance.now(), ke = 0, qe = { anchor: A, y: window.scrollY }, De(), a.laid?.(), wt() && Pt();
  }
  function Tn() {
    D && (D.a = Kt(E), jn());
  }
  async function $a() {
    const b = ++N;
    I = !0, K({ loading: !0 });
    const A = () => {
      if (!a.readAhead) return r.length;
      const He = An(s, Q(), Q() + window.innerHeight * (1 + ol));
      return He ? s[He[1]].to : 0;
    }, C = [], B = /* @__PURE__ */ new Map(), J = () => {
      if (!be || window.scrollY <= 0) return C.length >= A();
      const He = dr(), lt = He.filter((nt) => B.has(nt.id)).map((nt) => B.get(nt.id));
      return lt.length * 2 > He.length && C.length >= Math.max(...lt) + 2 * Ja().length;
    };
    let he = null, xe = !1;
    try {
      do {
        const lt = await a.fetchPage(he);
        if (b !== N) return;
        for (const nt of lt.photos) {
          if (be) for (const M of nt.m ?? [nt]) B.set(M.id, C.length);
          C.push(nt);
        }
        he = lt.next, ln(lt);
      } while (he !== null && !J());
      const He = be ? dr() : null;
      be = !1, I = !1, O = he, L = he === null, ca(() => {
        r.length = 0;
        for (const lt of C) r.push(lt);
      }, He);
    } catch (He) {
      xe = !0, b === N && K({ error: String(He) });
    } finally {
      b === N && (xe && (I = !1), K({ loading: !1, count: r.length, exhausted: L, total: H, tiles: R, stacked: P }), xe || _t());
    }
  }
  function zr() {
    if (!G) return;
    const b = t.clientWidth;
    b === S || b <= 0 || (S = b, ca());
  }
  let fs = !1, Yt = null, er = 0, Wn = null, Cr = !1;
  function Or(b, A) {
    const C = t.getBoundingClientRect();
    return { x: b - C.left, y: A - C.top };
  }
  function Ws(b) {
    Wn || (Wn = document.createElement("div"), Wn.className = "marquee", t.appendChild(Wn)), Wn.hidden = !1, Wn.style.width = b.right - b.left + "px", Wn.style.height = b.bottom - b.top + "px", Wn.style.transform = "translate(" + b.left + "px," + b.top + "px)";
  }
  function vs() {
    if (!Yt) return;
    const { x: b, y: A } = Or(Yt.cx, Yt.cy);
    if (!Yt.live) {
      if (Math.abs(b - Yt.ax) < uc && Math.abs(A - Yt.ay) < uc) return;
      Yt.live = !0, a.sweepStart(Yt.index === null ? null : r[Yt.index], Yt.index);
    }
    const C = {
      left: Math.min(Yt.ax, b),
      right: Math.max(Yt.ax, b),
      top: Math.min(Yt.ay, A),
      bottom: Math.max(Yt.ay, A)
    };
    Ws(C), a.sweepMove(el(s, r, S, C, p).map((B) => r[B]));
  }
  function Ks(b) {
    if (Tn(), Cr = !1, !fs || b.button !== 0 || b.shiftKey) return;
    const { x: A, y: C } = Or(b.clientX, b.clientY), J = el(s, r, S, { left: A, top: C, right: A, bottom: C }, p);
    Yt = {
      ax: A,
      ay: C,
      cx: b.clientX,
      cy: b.clientY,
      index: J.length ? J[0] : null,
      live: !1
    }, window.addEventListener("pointermove", Lr), window.addEventListener("pointerup", tr), window.addEventListener("pointercancel", tr);
  }
  function Lr(b) {
    Yt && (Yt.cx = b.clientX, Yt.cy = b.clientY, !er && (er = requestAnimationFrame(() => {
      er = 0, vs();
    })));
  }
  function tr(b) {
    if (!Yt) return;
    window.removeEventListener("pointermove", Lr), window.removeEventListener("pointerup", tr), window.removeEventListener("pointercancel", tr), cancelAnimationFrame(er), er = 0, Yt.cx = b.clientX, Yt.cy = b.clientY, vs();
    const A = Yt.live;
    Yt = null, Wn && (Wn.hidden = !0), A && (Cr = !0, a.sweepEnd());
  }
  t.addEventListener("pointerdown", Ks);
  function Nr(b) {
    const A = b.target.closest(".tile");
    if (A || !d) return A;
    const { x: C, y: B } = Or(b.clientX, b.clientY), [J] = el(s, r, S, { left: C, top: B, right: C, bottom: B }, p);
    return J === void 0 ? null : (De(!0), l.get(J) ?? null);
  }
  function hs(b) {
    if (Cr) {
      Cr = !1;
      return;
    }
    const A = b.target.closest(".day");
    if (A) {
      a.head(o[Number(A.dataset.head)], b);
      return;
    }
    const C = Nr(b);
    if (!C || !t.contains(C)) return;
    const B = Number(C.dataset.index), J = r[B];
    J && a.activate && a.activate(J, b, C, B);
  }
  t.addEventListener("click", hs);
  let Ir = null;
  const Bo = matchMedia("(prefers-reduced-motion: reduce)");
  function Dr(b) {
    const A = an.get(b.target.closest(".tile"));
    for (const B of A?.cards ?? []) B.classList.remove("prompt");
    const C = b.type === "pointerover" && b.pointerType === "mouse" && !Bo.matches ? A?.deck : null;
    C !== Ir && (Ir?.open(!1), C?.open(!0), Ir = C);
  }
  t.addEventListener("pointerover", Dr), t.addEventListener("pointerleave", Dr);
  const gs = new MutationObserver(g.redraw);
  gs.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  function Gs(b) {
    const A = a.menu && Nr(b);
    if (!A) return;
    const C = Number(A.dataset.index);
    r[C] && a.menu(r[C], b, A, C);
  }
  t.addEventListener("contextmenu", Gs), window.addEventListener("scroll", Ca, { passive: !0 });
  let Fr = 0;
  const Xs = new ResizeObserver(() => {
    clearTimeout(Fr), Fr = setTimeout(zr, 100);
  });
  Xs.observe(t);
  const ps = new IntersectionObserver(
    (b) => {
      G && b.some((A) => A.isIntersecting) && Pt();
    },
    { rootMargin: "0px 0px " + oc + "px 0px" }
  );
  ps.observe(n);
  let Ho = 3, Vs = 0;
  function Zs() {
    !a.readAhead || a.sparing || Ho-- <= 0 || (et = null, d = $m(t, {
      next: (b) => G ? ia(b) : [],
      colour: re,
      arrived: () => {
        d.freshen() && De();
      },
      idle: Tt,
      lost: () => {
        d = null, ua(), ca(), _t(), Vs = setTimeout(() => {
          Zs(), _t();
        }, x0);
      }
    }));
  }
  return S = t.clientWidth, Pt(), Zs(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(b = null, A = !1) {
      N++, be = !1;
      for (const C of oe?.pictures ?? []) C.complete || C.removeAttribute("src");
      if (a.readAhead && r.length) {
        oe = { order: b, beside: A, pictures: [] }, I = !0, Et = En();
        return;
      }
      I = !1, Zt(b, A), De(), Pt();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(b) {
      const A = typeof b == "number" ? b : null;
      A !== H && (H = A, ae(), K({ total: H }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [b, A] of at) a.fillHead(A, o[b], We(o[b].at));
      if (a.fill)
        for (const [b, A] of l)
          a.fill(A, r[b]), Z(A);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(b, A = k, C = m, B = w) {
      oe && (Object.assign(oe, { order: C, beside: B }), [C, B] = [m, w]);
      const J = b === p && C === m && B === w;
      if (!(J && A === k)) {
        if (J && (D || Xe())) {
          Dn(A);
          return;
        }
        p = b, k = A, E = $r(A), m = C, w = B, S = t.clientWidth, ca(), _t();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(b) {
      b !== G && (G = b, Tn(), clearTimeout(Ge), b && (window.scrollTo(0, ye), zr(), De(!0), ie ? this.refresh() : wt() ? Pt() : _t()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return ie = !G, ie ? Promise.resolve() : (oe ? this.reset(oe.order, oe.beside) : Et = $a(), Et);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return be = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(b) {
      return { item: r[b], tile: l.get(b) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(b) {
      const A = (B) => B.id === b || B.m?.some((J) => J.id === b);
      let C = 0;
      for (; ; ) {
        for (; C < r.length; C++) if (A(r[C])) return C;
        if (L) return -1;
        const B = r.length;
        if (await Pt(), r.length === B) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(b) {
      D && (Tn(), De(!0));
      const A = l.get(b);
      A && (A.classList.add("found"), setTimeout(() => A.classList.remove("found"), E0));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(b) {
      for (Tn(); b >= v && !L; ) {
        const J = v;
        if (await Pt(), v === J) break;
      }
      const A = s.find((J) => J.to > b);
      if (!A) return null;
      const C = Math.max(0, (window.innerHeight - A.height) / 2);
      window.scrollTo(0, Math.max(0, t.offsetTop + A.top - C)), De(!0);
      const B = l.get(b);
      return B ? { item: r[b], tile: B } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: Tn,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(b) {
      l.get(b)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(b) {
      fs = b;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(b) {
      const A = N, C = Ha(r, b, m);
      let B = b;
      for (; B > 0 && Ha(r, B - 1, m) === C; ) B--;
      for (; ; ) {
        const J = We(B), he = r.length;
        if (L || B + J.length < he - ti) return { from: B, day: C, items: J };
        if (await Pt(), A !== N || r.length === he) return { from: b, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(b, A) {
      return r.slice(Math.min(b, A), Math.max(b, A) + 1);
    },
    destroy() {
      N++, G = !1, t.removeEventListener("click", hs), t.removeEventListener("pointerover", Dr), t.removeEventListener("pointerleave", Dr), gs.disconnect(), g.destroy(), t.removeEventListener("contextmenu", Gs), clearTimeout(Ge), t.removeEventListener("pointerdown", Ks), window.removeEventListener("pointermove", Lr), window.removeEventListener("pointerup", tr), window.removeEventListener("pointercancel", tr), window.removeEventListener("scroll", Ca), Xs.disconnect(), ps.disconnect(), clearTimeout(Fr), clearTimeout(ve), clearTimeout(Vs), cancelAnimationFrame(Be), cancelAnimationFrame(q), ua(), d?.destroy(), cancelAnimationFrame(er), Wn?.remove();
    }
  };
}
var B0 = /* @__PURE__ */ T('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function gc(t, n) {
  At(n, !0);
  let a = ne(n, "key", 3, ""), r = ne(n, "grouped", 3, ""), s = ne(n, "total", 3, null), o = ne(n, "triage", 3, !1), l = ne(n, "look", 3, "plain"), i = ne(n, "tall", 3, ds), c = ne(n, "active", 3, !0), u = ne(n, "dated", 3, null), d = ne(n, "dates", 3, "above"), g = ne(n, "excludedDirs", 19, () => []), v = ne(n, "selecting", 3, !1), p = ne(n, "selectedKeys", 19, () => []), x = ne(n, "onActivate", 3, () => {
  }), m = ne(n, "onMenu", 3, null), w = ne(n, "onDay", 3, () => {
  }), k = ne(n, "onOverride", 3, async () => null), E = ne(n, "onExcludeFolder", 3, () => {
  }), z = ne(n, "onState", 3, () => {
  }), O = ne(n, "onSweepStart", 3, () => {
  }), H = ne(n, "onSweepMove", 3, () => {
  }), R = ne(n, "onSweepEnd", 3, () => {
  }), P = /* @__PURE__ */ $(null), L = /* @__PURE__ */ $(null), I = /* @__PURE__ */ $(null), S = null, N = "", q = "";
  const K = /* @__PURE__ */ Y(() => new Set(p())), G = { null: "exclude", exclude: "include", include: "clear" };
  function ye(U) {
    const pe = U.toLowerCase().startsWith(os.toLowerCase()) ? U.slice(os.length + 1) : U;
    return pe.length > 64 ? "…" + pe.slice(-64) : pe;
  }
  function se(U) {
    const pe = document.createElement("div");
    pe.className = "tile-path", U.appendChild(pe);
    const Fe = document.createElement("button");
    Fe.className = "chip", Fe.type = "button", U.appendChild(Fe);
    const We = document.createElement("button");
    We.className = "dirchip", We.type = "button", We.textContent = "Exclude folder", U.appendChild(We);
  }
  function ie(U, pe) {
    const Fe = U.querySelector(".tile-path");
    Fe && (Fe.textContent = pe.p ? ye(pe.p) : "");
    const We = U.querySelector(".dirchip");
    if (We) {
      const te = Ru(pe.p ?? ""), me = te !== "" && $l(g(), te);
      We.hidden = te === "", We.disabled = me, We.dataset.state = me ? "exclude" : "none", We.title = me ? `Already excluded: ${te}` : `Exclude everything in ${te}, subfolders too`;
    }
    const Ue = U.querySelector(".chip");
    Ue && (Ue.dataset.state = pe.o || "none", Ue.textContent = pe.o === "exclude" ? "Excluded" : pe.o === "include" ? "Kept" : "Exclude this file", Ue.title = pe.o === "exclude" ? "You excluded this file. Click to keep it" : pe.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const oe = /* @__PURE__ */ Y(() => d() === "off" ? null : u()), be = /* @__PURE__ */ Y(() => d() === "beside"), W = Mm();
  let le = !0, ae = !1;
  function Q() {
    if (le && e(P).clientWidth > 0) {
      const U = $r(i());
      W.update(S.itemsBetween(0, 1 / 0), e(P).clientWidth, l(), ae, e(oe), e(be), U), le = !1;
    }
    return W;
  }
  const Se = (U) => c() ? Q().dayAt(U) : void 0;
  let Ee = /* @__PURE__ */ $(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function _e() {
    le = !0, e(oe) && requestIdleCallback(() => {
      e(P) && e(oe) && _(Ee, Q() && ae ? W.months() : []);
    });
  }
  let Ae = null;
  function Re(U) {
    const pe = U.target.closest(".tile");
    if (!pe || U.ctrlKey || U.altKey || U.metaKey) return;
    const Fe = Number(pe.dataset.index);
    if (U.key === "Tab" && U.shiftKey) {
      e(I).tabIndex = -1, setTimeout(() => e(I).tabIndex = 0);
      return;
    }
    if (U.key === "Enter" || U.key === " " && v()) {
      U.preventDefault(), U.repeat || x()(S.at(Fe).item, pe, Fe, U.shiftKey);
      return;
    }
    const We = Q().step(Fe, U.key, window.innerHeight - e(P).offsetTop, Ae);
    We && (U.preventDefault(), Ae = We.goal, We.at !== Fe && Ye(We.at));
  }
  async function Ye(U) {
    fe(U), S.at(U).tile || await S.walkTo(U), S.focus(U);
  }
  function fe(U) {
    const { top: pe, height: Fe, lead: We } = W.rowOf(U), Ue = pe - We, te = Fe + We, me = v() ? 78 : 14, Be = Ue + te + e(P).offsetTop + me - window.innerHeight;
    window.scrollY > Ue ? window.scrollTo(0, Ue) : window.scrollY < Be && window.scrollTo(0, Be);
  }
  function Ce() {
    S.finishZoom();
    const U = Q().firstBelow(window.scrollY);
    U >= 0 && Ye(U);
  }
  function ce(U) {
    const pe = U.target.closest(".tile"), Fe = pe && S.at(Number(pe.dataset.index)).item;
    if (!Fe) return;
    const We = Fe.d ? Ya(Fe.d) : "No date";
    pe.setAttribute("role", "button"), pe.setAttribute("aria-label", Fe.n > 1 ? `${We}, stack of ${Fe.n}` : We);
  }
  function we() {
    e(I).tabIndex = 0, e(I).addEventListener("focus", Ce), e(P).addEventListener("keydown", Re), e(P).addEventListener("pointerdown", () => Ae = null), e(P).addEventListener("focusin", ce);
  }
  function Ze(U) {
    const pe = document.createElement("span");
    pe.className = "tick", U.appendChild(pe);
  }
  function ct(U, pe) {
    U.dataset.selected = e(K).has(To(pe)) ? "on" : "off";
  }
  function Pe() {
    const U = document.createElement("div");
    U.className = "day", U.setAttribute("role", "heading"), U.setAttribute("aria-level", "2");
    const pe = document.createElement("button");
    pe.type = "button", pe.className = "day-name", pe.tabIndex = -1;
    const Fe = document.createElement("button");
    return Fe.type = "button", Fe.className = "day-all", Fe.tabIndex = -1, U.append(pe, Fe), U;
  }
  function Me(U, pe, Fe, We) {
    const Ue = av(pe, Fe);
    U.replaceChildren(...["date", "weekday", "month", "year"].map((te) => {
      const me = document.createElement("span");
      return me.className = te, me.textContent = Ue[te], me;
    })), U.classList.toggle("first", Fe), U.classList.toggle("leads", We);
  }
  function Ve(U, { day: pe, month: Fe, w: We, beside: Ue, leads: te }, me) {
    U.classList.toggle("beside", Ue === !0);
    const [Be, ve] = U.children;
    Ue ? Me(Be, pe, Fe, te) : Be.replaceChildren(...rv(pe, Fe, We).flatMap(([$e, vt], gt) => {
      const dt = document.createElement("strong");
      return dt.textContent = $e, [gt ? " · " : "", dt, vt && " " + vt];
    }));
    const Ie = pe ? Ya(pe) : "No date";
    Be.title = v() || !pe ? "" : `See only ${Ie}`;
    const st = v() ? me.filter(($e) => e(K).has(To($e))).length : 0, De = st ? st === me.length ? "all" : "some" : "none";
    ve.dataset.state = De, ve.title = De === "all" ? "Deselect the whole day" : "Select the whole day", ve.setAttribute("aria-label", `Select the whole day, ${Ie}`), ve.setAttribute("aria-pressed", De === "some" ? "mixed" : String(De === "all"));
  }
  pn(() => (S = j0(e(P), e(L), {
    fetchPage: (U) => n.fetchPage(U),
    thumbHash: Zl,
    average: Xv,
    readAhead: !o(),
    sparing: on,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? se : Ze,
    fill: o() ? ie : ct,
    look: fn(() => l()),
    tall: fn(() => i()),
    order: fn(() => e(oe)),
    beside: fn(() => e(be)),
    makeHead: Pe,
    fillHead: Ve,
    head: ({ day: U, at: pe }, Fe) => {
      Fe.target.closest(".day-all, .day-name") && w()(U, pe);
    },
    laid: _e,
    menu: m() ? (U, pe, Fe, We) => {
      pe.preventDefault(), m()(U, Fe, We, pe.clientX, pe.clientY);
    } : null,
    onState: (U) => {
      ae = U.exhausted ?? ae, _e(), z()(U);
    },
    sweepStart: (U, pe) => O()(U, pe),
    sweepMove: (U) => H()(U),
    sweepEnd: () => R()(),
    activate: async (U, pe, Fe, We) => {
      if (pe.target.closest(".dirchip")) {
        E()(U);
        return;
      }
      if (!pe.target.closest(".chip")) {
        x()(U, Fe, We, pe.shiftKey);
        return;
      }
      const Ue = G[U.o ?? "null"];
      U.o = await k()(U, Ue), ie(Fe, U);
    }
  }), N = a(), q = r(), S.setSweeping(v()), S.setActive(c()), o() || we(), () => S?.destroy())), Ct(() => {
    S?.setSweeping(v());
  }), Ct(() => {
    const U = a(), pe = r(), Fe = s(), We = c(), Ue = l(), te = i(), me = e(oe), Be = e(be);
    S && (S.setActive(We), We && (le = !0, U !== N ? (N = U, _(Ee, []), S.setLook(Ue, te), S.reset(me, Be)) : (S.setLook(Ue, te, me, Be), pe !== q && S.regroup()), q = pe, Fe !== null && S.setTotal(Fe)));
  });
  function Ke() {
    S?.finishZoom();
  }
  function et(U) {
    return S?.walkTo(U);
  }
  function rt() {
    return S?.refresh();
  }
  function mt(U) {
    return S?.at(U);
  }
  function Oe(U) {
    S?.focus(U);
  }
  async function Ge(U) {
    return await S?.indexOf(U) ?? -1;
  }
  function de(U) {
    S?.flash(U);
  }
  function ge(U, pe) {
    return S?.itemsBetween(U, pe) ?? [];
  }
  async function ze(U) {
    return await S?.dayAround(U) ?? { from: U, day: null, items: [] };
  }
  let ke = "";
  Ct(() => {
    const U = g().join(`
`);
    !S || U === ke || (ke = U, S.refill());
  });
  let ut = null, ft = !1;
  Ct(() => {
    const U = p(), pe = v();
    !S || U === ut && pe === ft || (ut = U, ft = pe, S.refill());
  });
  var kt = {
    finishZoom: Ke,
    walkTo: et,
    refresh: rt,
    tileAt: mt,
    focusTile: Oe,
    indexOf: Ge,
    flash: de,
    itemsBetween: ge,
    dayAround: ze
  }, Z = B0();
  St("resize", Vt, () => le = !0);
  var re = Qe(Z);
  {
    var Le = (U) => {
      {
        let pe = /* @__PURE__ */ Y(() => !c());
        zm(U, {
          dayAt: Se,
          get months() {
            return e(Ee);
          },
          get hidden() {
            return e(pe);
          }
        });
      }
    };
    X(re, (U) => {
      e(oe) && U(Le);
    });
  }
  var Ne = h(re, 2);
  Pn(Ne, (U) => _(I, U), () => e(I));
  var at = h(Ne, 2);
  let ht;
  var je = f(at);
  return Pn(je, (U) => _(L, U), () => e(L)), Pn(at, (U) => _(P, U), () => e(P)), F(() => {
    ue(Ne, "hidden", !c()), ht = Je(at, 1, "canvas", null, ht, { selecting: v() }), ue(at, "hidden", !c());
  }), y(t, Z), Rt(kt);
}
const Xu = "photos.stack", pc = { on: !0, level: null };
function H0(t) {
  let n = null;
  try {
    n = JSON.parse(t ?? "");
  } catch {
    return { ...pc };
  }
  return n === null || typeof n != "object" ? { ...pc } : {
    on: n.on !== !1,
    level: typeof n.level == "string" && n.level ? n.level : null
  };
}
function q0() {
  return H0(localStorage.getItem(Xu));
}
function mc({ on: t, level: n }) {
  const a = { on: t, level: n };
  return localStorage.setItem(Xu, JSON.stringify(a)), a;
}
function Y0(t, n) {
  return t.level === null || n.some((a) => a.value === t.level) ? t : { ...t, level: null };
}
function _c(t) {
  return t.on ? { stack: "on", ...t.level === null ? {} : { level: t.level } } : {};
}
var U0 = /* @__PURE__ */ T('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), W0 = /* @__PURE__ */ T('<th class="num svelte-1v3p82v"> </th>'), K0 = /* @__PURE__ */ Un('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), G0 = /* @__PURE__ */ T('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), X0 = /* @__PURE__ */ Un('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), V0 = /* @__PURE__ */ T('<button type="button" class="pick svelte-1v3p82v"> </button>'), Z0 = /* @__PURE__ */ T('<td class="num svelte-1v3p82v"> </td>'), J0 = /* @__PURE__ */ T('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), Q0 = /* @__PURE__ */ T('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function $0(t, n) {
  At(n, !0);
  let a = ne(n, "rows", 19, () => []), r = ne(n, "rules", 19, () => []), s = ne(n, "root", 3, null), o = ne(n, "picked", 3, null), l = ne(n, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ Y(() => n.screen.rule !== !1);
  function c(x) {
    const m = n.screen.id === 0 && r().find((w) => w.predicate === x.key)?.term;
    return m ? So(m) : n.screen.label ? n.screen.label(x) : x.key;
  }
  const u = /* @__PURE__ */ Y(() => new Map(a().map((x) => [
    x.key,
    n.screen.rule === !1 ? null : Pu(r(), n.screen.toRule(x, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var g = qn(), v = Qe(g);
  {
    var p = (x) => {
      var m = Q0(), w = f(m), k = f(w), E = f(k);
      {
        var z = (I) => {
          var S = U0();
          y(I, S);
        };
        X(E, (I) => {
          e(i) && I(z);
        });
      }
      var O = h(E), H = f(O), R = h(O, 3);
      {
        var P = (I) => {
          var S = W0(), N = f(S);
          F(() => j(N, n.screen.heading[1])), y(I, S);
        };
        X(R, (I) => {
          n.screen.heading[1] && I(P);
        });
      }
      var L = h(w);
      bt(L, 21, a, va, (I, S, N) => {
        const q = /* @__PURE__ */ Y(() => e(u).get(e(S).key));
        var K = J0();
        let G;
        var ye = f(K);
        {
          var se = (fe) => {
            const Ce = /* @__PURE__ */ Y(() => l().has(e(S).key));
            var ce = G0(), we = f(ce);
            let Ze;
            var ct = f(we);
            {
              var Pe = (Me) => {
                var Ve = K0();
                y(Me, Ve);
              };
              X(ct, (Me) => {
                e(Ce) && Me(Pe);
              });
            }
            F(
              (Me) => {
                Ze = Je(we, 1, "check svelte-1v3p82v", null, Ze, { on: e(Ce) }), ue(we, "aria-checked", e(Ce)), ue(we, "aria-label", `Tick ${Me ?? ""}`);
              },
              [() => c(e(S))]
            ), V("click", we, (Me) => {
              Me.stopPropagation(), n.oncheck(e(S), N, Me.shiftKey);
            }), y(fe, ce);
          };
          X(ye, (fe) => {
            e(i) && fe(se);
          });
        }
        var ie = h(ye), oe = f(ie), be = f(oe);
        {
          var W = (fe) => {
            var Ce = X0(), ce = f(Ce);
            F(() => {
              ue(Ce, "aria-label", d[e(q)]), ue(ce, "d", e(q) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), y(fe, Ce);
          };
          X(be, (fe) => {
            e(q) && fe(W);
          });
        }
        var le = h(oe, 2);
        {
          var ae = (fe) => {
            var Ce = V0(), ce = f(Ce);
            F(
              (we) => {
                ue(Ce, "aria-pressed", o() === e(S).key), j(ce, we);
              },
              [() => c(e(S))]
            ), y(fe, Ce);
          }, Q = (fe) => {
            var Ce = en();
            F((ce) => j(Ce, ce), [() => c(e(S))]), y(fe, Ce);
          };
          X(le, (fe) => {
            n.screen.sheet !== !1 ? fe(ae) : fe(Q, -1);
          });
        }
        var Se = h(ie), Ee = f(Se), _e = h(Se), Ae = f(_e), Re = h(_e);
        {
          var Ye = (fe) => {
            var Ce = Z0(), ce = f(Ce);
            F(() => j(ce, e(S).detail ?? "")), y(fe, Ce);
          };
          X(Re, (fe) => {
            n.screen.heading[1] && fe(Ye);
          });
        }
        F(
          (fe, Ce) => {
            G = Je(K, 1, "svelte-1v3p82v", null, G, {
              picked: o() === e(S).key,
              clickable: n.screen.sheet !== !1
            }), Je(oe, 1, `mark ${e(q) ?? "" ?? ""}`, "svelte-1v3p82v"), ue(oe, "title", d[e(q)] ?? ""), j(Ee, fe), j(Ae, Ce);
          },
          [() => pt(e(S).paths), () => Vn(e(S).bytes)]
        ), V("click", K, () => n.onpick(e(S))), y(I, K);
      }), F(() => j(H, n.screen.heading[0] ?? "")), y(x, m);
    };
    X(v, (x) => {
      a().length && x(p);
    });
  }
  y(t, g), Rt();
}
It(["click"]);
var e_ = /* @__PURE__ */ Un('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), t_ = /* @__PURE__ */ T('<button class="menu svelte-1q6vvua"> </button>'), n_ = /* @__PURE__ */ T('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), a_ = /* @__PURE__ */ T('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function bc(t, n) {
  At(n, !0);
  let a = ne(n, "error", 3, !1), r = ne(n, "action", 3, null), s = ne(n, "onclose", 3, () => {
  });
  const o = () => r() ? 8e3 : 3600;
  let l = 0;
  function i() {
    clearTimeout(l);
  }
  function c() {
    clearTimeout(l), a() || (l = setTimeout(s(), o()));
  }
  pn(() => (c(), i));
  var u = a_();
  let d;
  var g = f(u);
  {
    var v = (z) => {
      var O = e_();
      y(z, O);
    };
    X(g, (z) => {
      a() && z(v);
    });
  }
  var p = h(g, 2), x = f(p), m = h(p, 2);
  {
    var w = (z) => {
      var O = t_(), H = f(O);
      F(() => j(H, r().label)), V("click", O, () => {
        r().run(), s()();
      }), y(z, O);
    };
    X(m, (z) => {
      r() && z(w);
    });
  }
  var k = h(m, 2);
  {
    var E = (z) => {
      var O = n_();
      V("click", O, () => s()()), y(z, O);
    };
    X(k, (z) => {
      a() && z(E);
    });
  }
  hn(u, (z) => gn?.(z)), F(() => {
    d = Je(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: a() }), j(x, n.text);
  }), St("pointerenter", u, i), St("pointerleave", u, c), V("focusin", u, i), V("focusout", u, c), _a(1, u, () => ko, () => ({ duration: 180 })), _a(2, u, () => ko, () => ({ duration: 120 })), y(t, u), Rt();
}
It(["focusin", "focusout", "click"]);
var r_ = /* @__PURE__ */ Un('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), s_ = /* @__PURE__ */ T('<button class="twisty svelte-pucy57"><!></button>'), o_ = /* @__PURE__ */ T('<span class="twisty svelte-pucy57"></span>'), l_ = /* @__PURE__ */ T('<span class="name root svelte-pucy57"> </span>'), i_ = /* @__PURE__ */ T('<button class="name svelte-pucy57"> </button>'), c_ = /* @__PURE__ */ T('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), u_ = /* @__PURE__ */ T('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), d_ = /* @__PURE__ */ T('<div class="note svelte-pucy57"> </div>'), f_ = /* @__PURE__ */ T('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), v_ = /* @__PURE__ */ T('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), h_ = /* @__PURE__ */ T('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function g_(t, n) {
  At(n, !0);
  let a = ne(n, "version", 3, 0), r = ne(n, "excludedDirs", 19, () => []), s = ne(n, "picked", 3, null), o = ne(n, "busy", 3, !1), l = /* @__PURE__ */ $(Nt(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ $(Nt(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ $(Nt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ $(Nt(/* @__PURE__ */ new Set()));
  async function d(k) {
    _(c, new Set(e(c)).add(k), !0);
    const E = await n.onload(k), z = new Map(e(l)), O = new Set(e(u));
    E ? (z.set(k, E), O.delete(k)) : O.add(k), _(l, z, !0), _(u, O, !0), _(c, new Set([...e(c)].filter((H) => H !== k)), !0);
  }
  function g(k) {
    if (e(i).has(k)) {
      _(i, new Set([...e(i)].filter((E) => E !== k)), !0);
      return;
    }
    _(i, new Set(e(i)).add(k), !0), e(l).has(k) || d(k);
  }
  let v = -1;
  Ct(() => {
    const k = a();
    if (k !== v) {
      v = k, e(i).has(n.root) || _(i, new Set(e(i)).add(n.root), !0);
      for (const E of e(i)) d(E);
    }
  });
  const p = /* @__PURE__ */ Y(() => {
    const k = [], E = (R, P, L, I, S, N) => {
      const q = e(l).get(R), K = e(i).has(R);
      if (k.push({
        key: R,
        name: P,
        depth: L,
        paths: I,
        bytes: S,
        deeper: N,
        expanded: K,
        here: q?.here ?? null,
        truncated: !!q?.truncated,
        loading: e(c).has(R),
        failed: e(u).has(R),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: $l(r(), R)
      }), !(!K || !q))
        for (const G of q.children)
          E(G.path, G.name, L + 1, G.paths, G.bytes, G.deeper);
    }, z = e(l).get(n.root), O = z ? z.children.reduce((R, P) => R + P.paths, 0) + z.here.paths : 0, H = z ? z.children.reduce((R, P) => R + P.bytes, 0) + z.here.bytes : 0;
    return E(n.root, n.root, 0, O, H, !0), k;
  }), x = 8;
  var m = h_(), w = h(f(m), 2);
  bt(w, 17, () => e(p), (k) => k.key, (k, E) => {
    var z = v_(), O = Qe(z);
    let H;
    var R = f(O);
    let P;
    var L = h(R, 2);
    {
      var I = (_e) => {
        var Ae = s_(), Re = f(Ae);
        {
          var Ye = (Ce) => {
            var ce = en("…");
            y(Ce, ce);
          }, fe = (Ce) => {
            var ce = r_(), we = f(ce);
            F(() => ue(we, "d", e(E).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), y(Ce, ce);
          };
          X(Re, (Ce) => {
            e(E).loading ? Ce(Ye) : Ce(fe, -1);
          });
        }
        F(() => {
          ue(Ae, "aria-expanded", e(E).expanded), ue(Ae, "aria-label", `${e(E).expanded ? "Close" : "Open"} ${e(E).name ?? ""}`), ue(Ae, "title", e(E).expanded ? "Close" : "Open");
        }), V("click", Ae, () => g(e(E).key)), y(_e, Ae);
      }, S = (_e) => {
        var Ae = o_();
        y(_e, Ae);
      };
      X(L, (_e) => {
        e(E).deeper ? _e(I) : _e(S, -1);
      });
    }
    var N = h(L, 2);
    {
      var q = (_e) => {
        var Ae = l_(), Re = f(Ae);
        F(() => j(Re, e(E).key)), y(_e, Ae);
      }, K = (_e) => {
        var Ae = i_(), Re = f(Ae);
        F(() => {
          ue(Ae, "title", `Show the kept files in ${e(E).key ?? ""}`), j(Re, e(E).name);
        }), V("click", Ae, () => n.onpick(e(E))), y(_e, Ae);
      };
      X(N, (_e) => {
        e(E).depth === 0 ? _e(q) : _e(K, -1);
      });
    }
    var G = h(N, 2), ye = f(G), se = h(G, 2), ie = f(se), oe = h(se, 2), be = f(oe);
    {
      var W = (_e) => {
        var Ae = c_();
        F(() => {
          Ae.disabled = o() || e(E).excluded, ue(Ae, "aria-label", `Exclude ${e(E).name ?? ""}`), ue(Ae, "title", e(E).excluded ? "Already excluded" : `Exclude everything in ${e(E).key}, subfolders included. Saved at once.`);
        }), V("click", Ae, () => n.onexclude(e(E))), y(_e, Ae);
      };
      X(be, (_e) => {
        e(E).depth > 0 && _e(W);
      });
    }
    var le = h(O, 2);
    {
      var ae = (_e) => {
        var Ae = u_();
        let Re;
        F((Ye) => Re = jt(Ae, "", Re, Ye), [
          () => ({
            "padding-left": `${Math.min(e(E).depth, x) * 11 + 24}px`
          })
        ]), y(_e, Ae);
      }, Q = (_e) => {
        var Ae = d_();
        let Re;
        var Ye = f(Ae);
        F(
          (fe, Ce, ce) => {
            Re = jt(Ae, "", Re, fe), j(Ye, `${Ce ?? ""} files directly inside · ${ce ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(e(E).depth, x) * 11 + 24}px`
            }),
            () => pt(e(E).here.paths),
            () => Vn(e(E).here.bytes)
          ]
        ), y(_e, Ae);
      };
      X(le, (_e) => {
        e(E).expanded && e(E).failed ? _e(ae) : e(E).expanded && e(E).here && e(E).here.paths > 0 && _e(Q, 1);
      });
    }
    var Se = h(le, 2);
    {
      var Ee = (_e) => {
        var Ae = f_();
        let Re;
        F((Ye) => Re = jt(Ae, "", Re, Ye), [
          () => ({
            "padding-left": `${Math.min(e(E).depth, x) * 11 + 24}px`
          })
        ]), y(_e, Ae);
      };
      X(Se, (_e) => {
        e(E).truncated && _e(Ee);
      });
    }
    F(
      (_e, Ae, Re) => {
        H = Je(O, 1, "row svelte-pucy57", null, H, {
          picked: s() === e(E).key,
          gone: e(E).excluded
        }), P = jt(R, "", P, _e), j(ye, Ae), j(ie, Re);
      },
      [
        () => ({ width: `${Math.min(e(E).depth, x) * 11}px` }),
        () => pt(e(E).paths),
        () => Vn(e(E).bytes)
      ]
    ), y(k, z);
  }), y(t, m), Rt();
}
It(["click"]);
var p_ = /* @__PURE__ */ T('<button title="Back to its default">↺</button>'), m_ = /* @__PURE__ */ T('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), __ = /* @__PURE__ */ T('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), b_ = /* @__PURE__ */ T('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), w_ = /* @__PURE__ */ T('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), y_ = /* @__PURE__ */ T('<li><code class="svelte-1hh0fwb"> </code> </li>'), x_ = /* @__PURE__ */ T(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), k_ = /* @__PURE__ */ T('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function S_(t, n) {
  At(n, !0);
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
        ["headerSide", "Sides", 0, (q) => Math.floor(q / 2), 1],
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
  let i = /* @__PURE__ */ $(Nt(dv())), c = /* @__PURE__ */ $(!0), u = /* @__PURE__ */ $(!1), d = /* @__PURE__ */ $(Nt(Jl())), g = /* @__PURE__ */ $(Nt(window.innerWidth));
  const v = (q) => e(d) === "light" ? q.light : q.dark, p = (q) => q in _r ? _r : Ba, x = (q) => `rgba(${q.r}, ${q.g}, ${q.b}, ${q.a})`, m = /* @__PURE__ */ Y(() => JSON.stringify(e(i), null, 2));
  pn(() => {
    const q = localStorage.getItem(a);
    if (q)
      try {
        _(i, Xo(JSON.parse(q)), !0);
        return;
      } catch {
      }
    Kl();
  });
  function w(q) {
    _(i, Xo({ ...e(i), ...q }), !0), localStorage.setItem(a, JSON.stringify(e(i))), _(u, !1);
  }
  function k(q) {
    _(i, Xo(q), !0), localStorage.setItem(a, JSON.stringify(e(i))), _(u, !1);
  }
  function E(q) {
    w({ [q]: p(q)[q] });
  }
  function z() {
    _(d, Ql(e(d) === "dark" ? "light" : "dark"), !0);
  }
  async function O() {
    await navigator.clipboard.writeText(e(m)), _(u, !0);
  }
  var H = k_();
  let R;
  var P = f(H), L = h(f(P), 4), I = f(L), S = h(P, 2);
  {
    var N = (q) => {
      var K = x_();
      {
        const Ze = (Pe, Me = Ft, Ve = Ft, Ke = Ft) => {
          var et = p_();
          let rt;
          F(() => {
            rt = Je(et, 1, "undo svelte-1hh0fwb", null, rt, { idle: !Ve() }), ue(et, "aria-label", `Reset ${Me() ?? ""}`);
          }), V("click", et, function(...mt) {
            Ke()?.apply(this, mt);
          }), y(Pe, et);
        };
        var G = h(f(K), 2);
        bt(G, 17, () => r, va, (Pe, Me) => {
          var Ve = __(), Ke = f(Ve), et = f(Ke), rt = h(Ke, 2), mt = f(rt), Oe = h(rt, 2);
          bt(Oe, 17, () => e(Me).rows, va, (Ge, de) => {
            var ge = /* @__PURE__ */ Y(() => xr(e(de), 5));
            let ze = () => e(ge)[0], ke = () => e(ge)[1], ut = () => e(ge)[2], ft = () => e(ge)[3], kt = () => e(ge)[4];
            const Z = /* @__PURE__ */ Y(() => e(i)[ze()] !== p(ze())[ze()]), re = /* @__PURE__ */ Y(() => typeof ft() == "function" ? ft()(e(g)) : ft());
            var Le = m_();
            let Ne;
            var at = f(Le), ht = f(at), je = h(at, 2), U = h(je, 2), pe = h(U, 2);
            Ze(pe, ke, () => e(Z), () => () => E(ze())), F(() => {
              Ne = Je(Le, 1, "row svelte-1hh0fwb", null, Ne, { moved: e(Z) }), j(ht, ke()), ue(je, "min", ut()), ue(je, "max", e(re)), ue(je, "step", kt()), ue(je, "aria-label", ke()), ja(je, e(i)[ze()]), ue(U, "min", ut()), ue(U, "max", e(re)), ue(U, "step", kt()), ue(U, "aria-label", `${ke() ?? ""} value`), ja(U, e(i)[ze()]);
            }), V("input", je, (Fe) => w({ [ze()]: Number(Fe.currentTarget.value) })), V("input", U, (Fe) => w({ [ze()]: Number(Fe.currentTarget.value) })), y(Ge, Le);
          }), F(() => {
            j(et, e(Me).title), j(mt, e(Me).note);
          }), y(Pe, Ve);
        });
        var ye = h(G, 2), se = f(ye), ie = h(ye, 2), oe = f(ie), be = h(ie, 2);
        bt(be, 17, () => uv, va, (Pe, Me) => {
          const Ve = /* @__PURE__ */ Y(() => v(e(Me))), Ke = /* @__PURE__ */ Y(() => e(i)[e(Ve)]), et = /* @__PURE__ */ Y(() => e(Me).base[e(Ve)]);
          var rt = w_(), mt = f(rt), Oe = f(mt), Ge = h(Oe), de = f(Ge), ge = h(mt, 2), ze = f(ge), ke = h(ge, 2);
          bt(ke, 17, () => o, va, (Z, re) => {
            var Le = /* @__PURE__ */ Y(() => xr(e(re), 3));
            let Ne = () => e(Le)[0], at = () => e(Le)[1], ht = () => e(Le)[2];
            const je = /* @__PURE__ */ Y(() => e(Ke)[Ne()] !== e(et)[Ne()]);
            var U = b_();
            let pe;
            var Fe = f(U), We = f(Fe), Ue = h(Fe, 2), te = h(Ue, 2), me = h(te, 2);
            Ze(me, at, () => e(je), () => () => w({
              [e(Ve)]: { ...e(Ke), [Ne()]: e(et)[Ne()] }
            })), F(() => {
              pe = Je(U, 1, "row svelte-1hh0fwb", null, pe, { moved: e(je) }), j(We, at()), ue(Ue, "max", ht()), ue(Ue, "step", ht() === 1 ? 0.01 : 1), ue(Ue, "aria-label", `${e(d) ?? ""} ${s[e(Me).dark].title ?? ""} ${at() ?? ""}`), ja(Ue, e(Ke)[Ne()]), ue(te, "max", ht()), ue(te, "step", ht() === 1 ? 0.01 : 1), ue(te, "aria-label", `${e(d) ?? ""} ${s[e(Me).dark].title ?? ""} ${at() ?? ""} value`), ja(te, e(Ke)[Ne()]);
            }), V("input", Ue, (Be) => w({
              [e(Ve)]: {
                ...e(Ke),
                [Ne()]: Number(Be.currentTarget.value)
              }
            })), V("input", te, (Be) => w({
              [e(Ve)]: {
                ...e(Ke),
                [Ne()]: Number(Be.currentTarget.value)
              }
            })), y(Z, U);
          });
          var ut = h(ke, 2);
          let ft;
          var kt = f(ut);
          F(
            (Z, re) => {
              j(Oe, `${s[e(Me).dark].title ?? ""} `), j(de, e(d)), j(ze, s[e(Me).dark].note), ft = jt(ut, "", ft, Z), j(kt, re);
            },
            [
              () => ({ background: x(e(Ke)) }),
              () => x(e(Ke))
            ]
          ), y(Pe, rt);
        });
        var W = h(be, 2), le = h(f(W), 4);
        let ct;
        var ae = f(le), Q = f(ae), Se = h(ae, 2);
        Ze(Se, () => "Blur at the edge", () => e(i).blurEdge !== _r.blurEdge, () => () => E("blurEdge"));
        var Ee = h(W, 2), _e = h(f(Ee), 4);
        bt(_e, 21, () => l, va, (Pe, Me) => {
          var Ve = /* @__PURE__ */ Y(() => xr(e(Me), 2));
          let Ke = () => e(Ve)[0], et = () => e(Ve)[1];
          var rt = y_(), mt = f(rt), Oe = f(mt), Ge = h(mt);
          F(() => {
            j(Oe, Ke()), j(Ge, ` — ${et() ?? ""}`);
          }), y(Pe, rt);
        });
        var Ae = h(Ee, 2), Re = h(f(Ae), 4), Ye = f(Re), fe = h(Ye, 2), Ce = h(fe, 2), ce = f(Ce), we = h(Re, 2);
        F(() => {
          j(se, `The five colours below are per theme, and you are editing the ${e(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), j(oe, `Edit the ${e(d) === "dark" ? "light" : "dark"} colours`), ct = Je(le, 1, "row toggle svelte-1hh0fwb", null, ct, { moved: e(i).blurEdge !== _r.blurEdge }), Hf(Q, e(i).blurEdge), j(ce, e(u) ? "Copied" : "Copy"), ja(we, e(m));
        }), V("click", ie, z), V("change", Q, (Pe) => w({ blurEdge: Pe.currentTarget.checked })), V("click", Ye, () => k(Ba)), V("click", fe, () => k(_r)), V("click", Ce, O);
      }
      y(q, K);
    };
    X(S, (q) => {
      e(c) && q(N);
    });
  }
  F(() => {
    R = Je(H, 1, "tuner svelte-1hh0fwb", null, R, { folded: !e(c) }), ue(L, "title", e(c) ? "Fold away" : "Open"), j(I, e(c) ? "–" : "+");
  }), mu("innerWidth", (q) => _(g, q, !0)), V("click", L, () => _(c, !e(c))), y(t, H), Rt();
}
It(["click", "input", "change"]);
function ll(t, n, a, r) {
  const s = t + n;
  return s < 0 || s >= a && r ? null : s;
}
var M_ = /* @__PURE__ */ T('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), E_ = /* @__PURE__ */ T('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), T_ = /* @__PURE__ */ T('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q">Sign out</button></main>'), A_ = /* @__PURE__ */ T('<button><span class="n svelte-1n46o8q"> </span> </button>'), R_ = /* @__PURE__ */ T("<h2> </h2>"), P_ = /* @__PURE__ */ T('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), z_ = /* @__PURE__ */ T('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), C_ = /* @__PURE__ */ T('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), O_ = /* @__PURE__ */ T('<div class="tablehead svelte-1n46o8q"><!></div>'), L_ = /* @__PURE__ */ T('<div class="muted pad svelte-1n46o8q">Loading…</div>'), N_ = /* @__PURE__ */ T("<!> <!> <!>", 1), I_ = /* @__PURE__ */ T('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), D_ = /* @__PURE__ */ T('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), F_ = /* @__PURE__ */ T(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), j_ = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), B_ = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), H_ = /* @__PURE__ */ T('<div class="empty svelte-1n46o8q"><!></div>'), q_ = /* @__PURE__ */ T('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), Y_ = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), U_ = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), W_ = /* @__PURE__ */ T('<button class="svelte-1n46o8q">Add photos</button>'), K_ = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), G_ = /* @__PURE__ */ T('<div class="nothing svelte-1n46o8q"><!></div>'), X_ = /* @__PURE__ */ T('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function V_(t, n) {
  At(n, !0);
  const a = location.pathname === "/tune", r = new tg("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ Y(() => r.current ? u1 : Pp);
  let o = /* @__PURE__ */ $("grid"), l = /* @__PURE__ */ $(0), i = /* @__PURE__ */ $(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ $(Nt([])), u = /* @__PURE__ */ $(null), d = /* @__PURE__ */ $(null), g = /* @__PURE__ */ $(Nt(/* @__PURE__ */ new Set())), v = /* @__PURE__ */ $(null), p = /* @__PURE__ */ $(null), x = /* @__PURE__ */ $(null), m = /* @__PURE__ */ $(null), w = /* @__PURE__ */ $(null), k = /* @__PURE__ */ $(!1), E = /* @__PURE__ */ $(!1), z = /* @__PURE__ */ $(!1), O = /* @__PURE__ */ $(!1), H = /* @__PURE__ */ $(Nt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), R = /* @__PURE__ */ $(null), P = /* @__PURE__ */ $(null), L = /* @__PURE__ */ $(null), I = /* @__PURE__ */ $(0);
  function S() {
    const M = new URLSearchParams(location.search).get("person");
    return !M || !/^[1-9][0-9]*$/.test(M) ? {} : (history.replaceState(null, "", location.pathname), { person: [M] });
  }
  let N = /* @__PURE__ */ $(null), q = /* @__PURE__ */ $(Nt(S())), K = /* @__PURE__ */ $("newest");
  const G = /* @__PURE__ */ Y(() => e(K) === "newest" || e(K) === "oldest");
  let ye = /* @__PURE__ */ $(Nt(
    Sg()
    // how much each style counts in Best photos, remembered too
  ));
  const se = /* @__PURE__ */ Y(() => e(N)?.mix?.sorts.includes(e(K)) ? e(N).mix.groups : null);
  let ie = /* @__PURE__ */ $(Nt(
    sv()
    // "above" their days, "beside" them, or "off"
  )), oe = /* @__PURE__ */ $(Nt(q0())), be = /* @__PURE__ */ $(Nt(
    ap()
    // how large the photographs are drawn, remembered too
  )), W = /* @__PURE__ */ $(null), le = /* @__PURE__ */ $(null), ae = /* @__PURE__ */ $(null), Q = /* @__PURE__ */ $(null), Se = /* @__PURE__ */ $(Nt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const Ee = /* @__PURE__ */ Y(() => e(ae) ? e(Q) : e(le)), _e = /* @__PURE__ */ Y(() => e(ae) ? e(Se) : e(H)), Ae = /* @__PURE__ */ Y(() => e(o) === "grid" && !e(ae) && e(H).total === null ? e(P) : null);
  let Re = /* @__PURE__ */ $(null), Ye = /* @__PURE__ */ $(!1), fe = /* @__PURE__ */ $(Nt([])), Ce = /* @__PURE__ */ $(null), ce = null;
  const we = /* @__PURE__ */ Y(() => Ci[e(l)]), Ze = /* @__PURE__ */ Y(() => e(we).table !== !1), ct = /* @__PURE__ */ Y(() => e(Ze) || e(we).tree === !0), Pe = /* @__PURE__ */ Y(() => e(we).sheet !== !1 && (e(d) !== null || !e(ct))), Me = /* @__PURE__ */ Y(() => ({
    sort: e(K),
    ...e(se) && { mix: xg(yg(e(ye), e(se))) },
    ...Object.fromEntries(Object.entries(e(q)).filter(([, M]) => M.length > 0))
  })), Ve = /* @__PURE__ */ Y(() => ({ ...e(Me), ..._c(e(oe)) })), Ke = /* @__PURE__ */ Y(() => e(q).kind?.length ? { kind: e(q).kind } : {}), et = /* @__PURE__ */ Y(() => ({ sort: "oldest", day: e(ae)?.day, ...e(Ke) })), rt = /* @__PURE__ */ Y(() => ({ ...e(et), ..._c(e(oe)) })), mt = /* @__PURE__ */ Y(() => e(oe).on ? "deck" : "plain"), Oe = /* @__PURE__ */ Y(() => e(fe).map((M) => M.key)), Ge = /* @__PURE__ */ Y(() => xm(e(fe))), de = /* @__PURE__ */ Y(() => Wu(e(oe)));
  Ct(() => {
    e(de), fn(() => {
      _(fe, [], !0), e(
        L
        // it would bring back stacks that are gone
      )?.undo && _(L, null);
    });
  }), Ct(() => {
    e(Ve), fn(() => {
      _(Ce, null);
    });
  });
  const ge = (M) => e(o) === "grid" ? `grid:${JSON.stringify(M)}` : `triage:${e(l)}:${JSON.stringify(e(d))}`, ze = /* @__PURE__ */ Y(() => ge(e(Me))), ke = /* @__PURE__ */ Y(() => ge(e(Ve))), ut = /* @__PURE__ */ Y(() => e(we).rule === !1 || e(g).size === 0 ? [] : e(c).filter((M) => e(g).has(M.key)).map((M) => e(we).toRule(M, e(i))).filter((M) => M && Pu(e(p)?.rules ?? [], M) !== "exclude")), ft = /* @__PURE__ */ Y(() => (e(p)?.rules ?? []).filter((M) => M.decision === "exclude" && M.term?.column === "dir_under").map((M) => String(M.term.value).replace(/[\\/]+$/, "").toLowerCase())), kt = Jf();
  function Z(M, ee = null) {
    const { text: Te, again: it, soon: tt } = v1(M, on);
    if (on && ee && it && e(o) === "grid" && !e(ae) && e(H).total === null) {
      const Ut = String(M).includes("/api/") ? "Your photos did not load" : Te;
      _(
        P,
        {
          text: Ut,
          soon: tt,
          retries: new Set(e(P)?.retries).add(ee)
        },
        !0
      );
      return;
    }
    const Mt = new Set(e(R)?.retries);
    ee && it && Mt.add(ee), _(R, { text: Te, retries: Mt }, !0);
  }
  function re() {
    const { retries: M } = e(R);
    _(R, null);
    for (const ee of M) ee();
  }
  function Le() {
    for (const M of e(P).retries) M();
  }
  Ct(() => {
    if (!e(Ae)?.soon) return;
    const M = setInterval(() => document.hidden || Le(), 2e4);
    return () => clearInterval(M);
  });
  async function Ne(M, ee = null) {
    try {
      return e(R)?.retries.size || _(R, null), await M();
    } catch (Te) {
      return Z(Te, ee), null;
    }
  }
  function at(M, { undo: ee = null } = {}) {
    _(L, { text: M, undo: ee }, !0);
  }
  const ht = () => e(Ee)?.refresh();
  async function je(M) {
    const ee = await M;
    return e(R)?.retries.has(ht) && _(R, null), ee;
  }
  function U({ error: M, ...ee }) {
    return M && Z(M, ht), ee;
  }
  const pe = bu(
    () => {
      _(E, !0), Ne(async () => {
        const M = e(d), ee = M?.at === "end" || M?.at === void 0 ? void 0 : 0, { stale: Te, value: it } = await kt(() => Ht.counts(M, ee));
        Te || (_(p, it, !0), _(x, M, !0));
      }).finally(() => {
        _(E, !1);
      });
    },
    220
  );
  async function Fe() {
    _(m, "loading");
    const M = await Ne(() => Ht.files());
    _(m, M, !0), _(k, !1), _(w, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function We(M = !1) {
    if (e(o) !== "triage" || !e(Ze)) {
      _(c, [], !0);
      return;
    }
    _(O, !0);
    const ee = e(we).name === "source_folder" && e(i) ? { root: e(i) } : {};
    M && (ee.live = "1");
    const Te = await Ne(() => Ht.screen(e(we).name, ee));
    _(c, Te?.rows ?? [], !0), _(O, !1);
  }
  let Ue = !1;
  Ct(() => {
    e(l), e(o), fn(() => {
      _(u, null), _(d, null), _(i, null), Ie(), e(o) === "triage" && (We(), pe.now(), Ue || (Ue = !0, Fe()));
    });
  }), Ct(() => {
    e(i), fn(() => {
      e(o) === "triage" && (Ie(), We());
    });
  });
  async function te() {
    await Ne(
      async () => {
        _(N, await Ht.facets(), !0);
      },
      te
    );
  }
  pn(te), Ct(() => {
    if (!e(N)) return;
    const M = e(N).stacking?.levels ?? [];
    fn(() => {
      const ee = Y0(e(oe), M);
      ee !== e(oe) && _(oe, mc(ee), !0);
    });
  });
  function me(M, ee) {
    _(q, { ...e(q), [M]: ee }, !0);
  }
  function Be(M) {
    if (e(we).sheet !== !1) {
      if (e(we).drill && !e(i)) {
        _(u, M.key, !0), _(
          d,
          {
            ...e(we).toRule(M, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), _(i, M.key, !0), pe();
        return;
      }
      _(u, M.key, !0), _(
        d,
        {
          ...e(we).toRule(M, e(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), pe();
    }
  }
  function ve(M, ee, Te) {
    const it = new Set(e(g)), tt = !it.has(M.key), Mt = Te && e(v) !== null ? e(c).findIndex((qt) => qt.key === e(v)) : -1, [Ut, Bt] = Mt < 0 ? [ee, ee] : Mt < ee ? [Mt, ee] : [ee, Mt];
    for (let qt = Ut; qt <= Bt; qt++)
      tt ? it.add(e(c)[qt].key) : it.delete(e(c)[qt].key);
    _(g, it, !0), _(v, M.key, !0);
  }
  function Ie() {
    _(g, /* @__PURE__ */ new Set(), !0), _(v, null);
  }
  function st(M) {
    _(d, M, !0), _(
      u,
      null
      // it no longer corresponds to a row
    ), pe();
  }
  function De(M = !1) {
    _(d, null), _(u, null), M && _(i, null), pe.now();
  }
  async function $e() {
    _(
      k,
      !0
      // the distinct-content number now says so on its face
    ), Gc(I), await We(), pe.now();
  }
  async function vt() {
    if (!e(d)) return;
    _(z, !0);
    const M = e(d).at === "end" ? void 0 : 0, ee = await Ne(() => Ht.addRule(
      {
        column: e(d).column,
        op: e(d).op,
        value: e(d).value,
        decision: e(d).decision ?? "exclude",
        note: `screen ${e(we).id} ${e(we).title}`
      },
      M
    ));
    _(z, !1), ee && (_(d, null), _(u, null), await $e());
  }
  async function gt() {
    const M = e(ut);
    if (!M.length) {
      Ie();
      return;
    }
    _(z, !0);
    for (const ee of M)
      if (!await Ne(() => Ht.addRule({
        column: ee.column,
        op: ee.op,
        value: ee.value,
        decision: "exclude",
        note: `screen ${e(we).id} ${e(we).title}`
      }))) break;
    _(z, !1), Ie(), _(d, null), _(u, null), await $e();
  }
  async function dt(M) {
    if (!M || $l(e(ft), M)) return;
    _(z, !0);
    const ee = await Ne(() => Ht.addRule({
      column: "dir_under",
      op: "=",
      value: M,
      decision: "exclude",
      note: `screen ${e(we).id} ${e(we).title}`
    }));
    _(z, !1), ee && await $e();
  }
  const ot = (M) => dt(Ru(M.p ?? "")), xt = (M) => dt(M.key);
  async function wt(M) {
    _(z, !0), await Ne(() => Ht.deleteRule(M.id)), _(z, !1), await $e();
  }
  async function yt(M, ee) {
    _(z, !0), await Ne(() => Ht.moveRule(M.id, ee)), _(z, !1), await $e();
  }
  async function _t() {
    await Ne(async () => {
      _(N, await Ht.facets(), !0);
    });
  }
  async function Tt(M, ee) {
    const Te = await Ne(() => Ht.override(M.s, ee));
    return Te ? (_(k, !0), pe(), Te.decision) : M.o ?? null;
  }
  async function Et(M) {
    if (e(o) !== "grid") return Ht.page(e(d), M);
    const ee = e(ke), Te = M ? 1e3 : 200, it = await je(Ht.photos({ limit: Te, ...e(Ve), ...M || {} }));
    return e(fe).length && ee === e(ke) && _(fe, wm(e(fe), it.photos.map(qr)), !0), it;
  }
  const Pt = (M) => M.m ?? [{ id: M.id, s: M.s, w: M.w, h: M.h }];
  function ln(M, ee, Te, it = !1) {
    if (e(o) === "grid") {
      if (e(Ye) && !e(ae)) {
        if (it && e(Ce) !== null) {
          const tt = e(le)?.itemsBetween(e(Ce), Te) ?? [];
          _(fe, nl(e(fe), tt.map(qr), !En(M)), !0);
        } else
          _(fe, Gi(e(fe), qr(M)), !0);
        _(Ce, Te, !0);
        return;
      }
      Wt(M, ee, Te);
      return;
    }
    Ne(() => Ht.revealOrigin(M.id));
  }
  function Wt(M, ee, Te) {
    _(
      W,
      {
        name: M.k ?? null,
        frames: Pt(M),
        cover: M.id,
        origin: ee && D0(ee),
        prints: ee ? F0(ee) : /* @__PURE__ */ new Map(),
        at: Te,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const En = (M) => e(fe).some((ee) => ee.key === To(M));
  function la(M, ee) {
    ce = {
      from: e(fe),
      adding: M === null || !En(M)
    }, ee !== null && _(Ce, ee, !0);
  }
  function Zt(M) {
    _(fe, nl(ce.from, M.map(qr), ce.adding), !0);
  }
  function mn() {
    ce = null;
  }
  function zn() {
    _(fe, [], !0), _(Ce, null);
  }
  function cn() {
    const M = e(fe);
    zn(), !(M.length < 2) && at("Selection cleared", {
      undo: () => {
        _(Ye, !0), _(fe, M, !0);
      }
    });
  }
  function Jt(M, ee) {
    _(Ye, !0), _(fe, Gi(e(fe), qr(M)), !0), _(Ce, ee, !0);
  }
  async function Cn(M, ee = !1) {
    const Te = e(ke), { from: it, items: tt } = await e(le)?.dayAround(M) ?? { from: M, items: [] };
    !tt.length || Te !== e(ke) || (_(Ye, !0), _(fe, nl(e(fe), tt.map(qr), ee || !tt.every(En)), !0), _(Ce, it, !0));
  }
  function ba(M, ee) {
    e(Ye) ? Cn(ee) : M && Tn({ day: M }, ee);
  }
  const ia = /* @__PURE__ */ Y(() => e(W) !== null && ll(e(W).at, -1, e(_e).count, e(_e).exhausted) !== null), Va = /* @__PURE__ */ Y(() => e(W) !== null && ll(e(W).at, 1, e(_e).count, e(_e).exhausted) !== null), Za = 120;
  let Ca = !1, yn = 0;
  async function Ja(M, ee = !1) {
    const Te = performance.now();
    if (!e(W) || Ca || ee && Te - yn < Za) return;
    const it = ll(e(W).at, M, e(_e).count, e(_e).exhausted);
    if (it !== null) {
      yn = Te, Ca = !0;
      try {
        const tt = await e(Ee)?.walkTo(it);
        if (!tt || !e(W)) return;
        Wt(tt.item, tt.tile, it), e(W).still = !0;
      } finally {
        Ca = !1;
      }
    }
  }
  Ct(() => {
    const M = e(W)?.at;
    if (M === void 0 || on && !e(W).still) return;
    const ee = setTimeout(
      () => {
        for (const Te of [M + 1, M - 1]) {
          const it = Te >= 0 && Te < e(_e).count ? e(Ee)?.tileAt(Te)?.item : null;
          it && !(on && it.m) && (new Image().src = wo(it.s));
        }
      },
      200
    );
    return () => clearTimeout(ee);
  });
  async function dr() {
    const M = e(W)?.at ?? null;
    _(W, null), await cr(), M !== null && e(Ee)?.focusTile(M);
  }
  function ca(M) {
    Ne(() => Ht.revealPhoto(M.id));
  }
  let D = /* @__PURE__ */ $(!1);
  const qe = (M) => Xe(() => Ht.fixStack(M));
  async function Xe(M) {
    if (e(D)) return !1;
    _(D, !0);
    try {
      return await Ne(async () => (await M(), !0)) ? (e(
        ae
        // hidden, so it waits until it is shown
      ) && e(le)?.refresh(), await e(Ee)?.refresh(), !0) : !1;
    } finally {
      _(D, !1);
    }
  }
  async function Lt(M, ee) {
    const { frames: Te, cover: it, taken: tt } = e(W), Mt = M === "cover" ? _1(Te, ee) : M === "remove" ? b1(ee) : w1(Te, tt);
    if (!await qe(Mt)) return;
    at(M === "reset" && Te.length === 1 ? "Put back in its stack" : Kt[M]);
    const Ut = M === "remove" ? Te.filter((qt) => qt.id !== ee.id) : Te, Bt = M === "cover" ? ee : Ut.find((qt) => qt.id === it) ?? Ut[0];
    await Xt(Bt) && (e(W).taken = M === "remove" ? [...tt, ee.s] : M === "reset" ? [] : tt);
  }
  async function Xt(M) {
    if (!e(W)) return !1;
    const ee = M ? await e(Ee)?.indexOf(M.id) ?? -1 : -1;
    if (!e(W)) return !1;
    if (ee < 0)
      return _(W, null), !1;
    const { item: Te, tile: it } = e(Ee).tileAt(ee);
    return Wt(Te, it, ee), e(W).still = !0, !0;
  }
  const Kt = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  }, un = "out", Dn = /* @__PURE__ */ Y(() => e(q).kind?.includes(un) ?? !1);
  async function Zn(M, ee) {
    if (!await Xe(() => Ht.takeOut(M, ee))) return !1;
    at(`${pt(M.length)} ${M.length === 1 ? "photo" : "photos"} ${ee ? "taken out" : "put back"}`, { undo: () => Zn(M, !ee) }), await te();
    const Te = e(N)?.dimensions.find((it) => it.name === "kind")?.options ?? [];
    return e(Dn) && !Te.some((it) => it.value === un) && me("kind", []), !0;
  }
  async function fr() {
    await Zn(e(fe).flatMap((M) => M.shas), !e(Dn)) && zn();
  }
  async function Jn(M) {
    const { frames: ee, cover: Te } = e(W);
    if (!await Zn([M.s], !e(Dn))) return;
    const it = ee.filter((tt) => tt.id !== M.id);
    await Xt(it.find((tt) => tt.id === Te) ?? it[0]);
  }
  async function tn() {
    const [M] = e(fe)[0].ids, { photos: ee } = e(Ge);
    if (!await qe(m1(e(fe)))) return;
    zn(), at(`Stacked ${pt(ee)} photos`);
    const Te = await e(le)?.indexOf(M) ?? -1;
    Te >= 0 && e(le).flash(Te);
  }
  function Qt(M, ee, Te, it, tt) {
    _(Re, { item: M, tile: ee, at: Te, x: it, y: tt }, !0);
  }
  function Fn() {
    const M = e(Re)?.at ?? null;
    _(Re, null), M !== null && e(Ee)?.focusTile(M);
  }
  function Qa({ item: M, tile: ee, at: Te }) {
    return [
      {
        label: M.m?.length > 1 ? "Open stack" : "Open",
        run: () => Wt(M, ee, Te)
      },
      ...e(ae) ? [] : [
        {
          label: "Same day",
          run: () => Tn({ photo: M.id }, Te)
        }
      ],
      ...on ? [] : [{ label: "Show in folder", run: () => ca(M) }],
      ...e(ae) ? [] : [
        {
          label: En(M) ? "Deselect" : "Select",
          run: () => Jt(M, Te)
        }
      ],
      ...e(Ye) && !e(ae) && e(G) && e(ie) !== "off" ? [{ label: "Select whole day", run: () => Cn(Te, !0) }] : []
    ];
  }
  const Pr = (M) => Ht.day({ photo: M, ...e(Ke) }).catch(() => null), vr = (M) => location.pathname + (M ? `?day=${M}` : "");
  async function ua(M, ee) {
    const Te = await Ne(() => Ht.day({ ...M, ...e(Ke) }), ee);
    return Te && !Te.day && at("That photo has no date, so it is not in any day"), Te?.day ? Te : null;
  }
  let jn = null;
  async function Tn(M, ee) {
    const Te = await ua(M, () => Tn(M, ee));
    if (!Te || e(ae)) return;
    const it = M.photo ?? null;
    _(W, null), jn = ee, e(
      le
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: it, entered: !0 }, "", vr(Te.day)), _(ae, { ...Te, photo: it }, !0);
  }
  async function $a(M) {
    const ee = await ua({ day: M }, () => $a(M));
    !ee || !e(ae) || (history.replaceState({ ...history.state, photo: null }, "", vr(ee.day)), _(ae, { ...ee, photo: null }, !0));
  }
  function zr() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", vr(null)), fs();
  }
  async function fs() {
    _(W, null), _(Re, null), e(ae) && (_(ae, null), await cr(), jn !== null && e(le)?.flash(jn), jn = null);
  }
  async function Yt() {
    const M = new URLSearchParams(location.search).get("day"), ee = M ? await ua({ day: M }, Yt) : null;
    if (!ee) {
      fs();
      return;
    }
    _(W, null), _(Re, null), _(ae, { ...ee, photo: history.state?.photo ?? null }, !0);
  }
  pn(Yt), Ct(() => {
    const M = e(ae)?.photo, ee = e(Q);
    !M || !ee || fn(async () => {
      const Te = await ee.indexOf(M);
      Te < 0 || e(ae)?.photo !== M || (await ee.walkTo(Te), ee.flash(Te));
    });
  });
  const er = (M) => je(Ht.photos({ limit: 500, ...e(rt), ...M || {} }));
  async function Wn() {
    const { photos: M } = e(Ge);
    try {
      await navigator.clipboard.writeText(Sm(
        {
          stacking: e(oe),
          sort: e(K),
          filters: e(q)
        },
        e(fe)
      )), at(`Copied the ${M === 1 ? "id" : "ids"} of ${pt(M)} ${M === 1 ? "photo" : "photos"}`);
    } catch {
      _(
        R,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function Cr(M) {
    M.key !== "Escape" || e(o) !== "grid" || e(W) || e(Re) || document.querySelector(".popover") || (e(ae) ? zr() : e(fe).length ? cn() : _(Ye, !1));
  }
  Ct(() => {
    document.title = e(ae) ? `${Ya(e(ae).day)} · Photos` : e(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var Or = X_();
  St("popstate", Vt, Yt), St("keydown", Vt, Cr, !0);
  var Ws = Qe(Or);
  {
    var vs = (M) => {
      var ee = T_(), Te = f(ee);
      {
        var it = (Ut) => {
          var Bt = M_();
          y(Ut, Bt);
        }, tt = (Ut) => {
          var Bt = E_(), qt = Qe(Bt), Gt = f(qt), wa = h(qt, 2);
          F(() => j(Gt, e(Ae).text)), V("click", wa, Le), y(Ut, Bt);
        };
        X(Te, (Ut) => {
          e(Ae).soon ? Ut(it) : Ut(tt, -1);
        });
      }
      var Mt = h(Te, 2);
      V("click", Mt, () => Ne(Ht.signOut)), y(M, ee);
    }, Ks = (M) => {
      var ee = qn(), Te = Qe(ee);
      {
        let it = /* @__PURE__ */ Y(() => e(G) ? e(ie) : null), tt = /* @__PURE__ */ Y(() => !on && e(oe).on && e(fe).length > 1 ? tn : null), Mt = /* @__PURE__ */ Y(() => yi ? fr : null), Ut = /* @__PURE__ */ Y(() => on ? () => Ne(Ht.signOut) : null);
        Rf(Te, () => e(s), (Bt, qt) => {
          qt(Bt, {
            get facets() {
              return e(N);
            },
            get filters() {
              return e(q);
            },
            get sort() {
              return e(K);
            },
            get dates() {
              return e(it);
            },
            get stacking() {
              return e(oe);
            },
            get total() {
              return e(_e).total;
            },
            get tiles() {
              return e(_e).tiles;
            },
            get stacked() {
              return e(_e).stacked;
            },
            get loading() {
              return e(_e).loading;
            },
            get day() {
              return e(ae);
            },
            onday: $a,
            onleaveday: zr,
            get selecting() {
              return e(Ye);
            },
            get selectedTally() {
              return e(Ge);
            },
            onfilter: me,
            onsort: (Gt) => _(K, Gt, !0),
            get mixes() {
              return e(se);
            },
            get mix() {
              return e(ye);
            },
            onmix: (Gt) => _(ye, Mg(Gt), !0),
            ondates: (Gt) => _(ie, ov(Gt), !0),
            onstack: (Gt) => _(oe, mc(Gt), !0),
            get size() {
              return e(be);
            },
            onzoom: (Gt) => _(be, rp(Gt), !0),
            onclear: () => _(q, {}, !0),
            onselecting: (Gt) => {
              _(Ye, Gt, !0), Gt || cn();
            },
            oncopy: Wn,
            get onstackthese() {
              return e(tt);
            },
            get ontakeout() {
              return e(Mt);
            },
            get seeingOut() {
              return e(Dn);
            },
            get fixing() {
              return e(D);
            },
            ondeselect: cn,
            ontriage: () => _(o, "triage"),
            get onsignout() {
              return e(Ut);
            }
          });
        });
      }
      y(M, ee);
    };
    X(Ws, (M) => {
      e(Ae) ? M(vs) : e(o) === "grid" && M(Ks, 1);
    });
  }
  var Lr = h(Ws, 2);
  {
    var tr = (M) => {
      S_(M, {});
    };
    X(Lr, (M) => {
      a && M(tr);
    });
  }
  var Nr = h(Lr, 2);
  let hs;
  var Ir = f(Nr);
  {
    var Bo = (M) => {
      var ee = I_(), Te = f(ee), it = h(Te, 4);
      bt(it, 21, () => Ci, va, (nn, xn, xa) => {
        var $t = A_();
        let Bn;
        var da = f($t), Oa = f(da), kn = h(da, 1, !0);
        F(() => {
          Bn = Je($t, 1, "nav svelte-1n46o8q", null, Bn, { on: xa === e(l) }), ue($t, "aria-current", xa === e(l) ? "page" : void 0), j(Oa, e(xn).id), j(kn, e(xn).title);
        }), V("click", $t, () => _(l, xa, !0)), y(nn, $t);
      });
      var tt = h(it, 2);
      {
        var Mt = (nn) => {
          var xn = R_(), xa = f(xn);
          F(() => j(xa, e(we).picker)), y(nn, xn);
        };
        X(tt, (nn) => {
          e(we).picker && nn(Mt);
        });
      }
      var Ut = h(tt, 2);
      {
        var Bt = (nn) => {
          var xn = N_(), xa = Qe(xn);
          {
            var $t = (kn) => {
              var On = O_(), Ln = f(On);
              {
                var fa = (Sa) => {
                  var Ma = P_(), Nn = Qe(Ma), Ea = /* @__PURE__ */ Y(() => De.bind(null, !0)), ms = h(Nn, 2), _s = f(ms);
                  F(() => j(_s, `in ${e(i) ?? ""}`)), V("click", Nn, function(...bs) {
                    e(Ea)?.apply(this, bs);
                  }), y(Sa, Ma);
                }, ka = (Sa) => {
                  var Ma = C_(), Nn = Qe(Ma), Ea = f(Nn), ms = h(Nn, 2);
                  {
                    var _s = (bs) => {
                      var Ju = z_();
                      y(bs, Ju);
                    };
                    X(ms, (bs) => {
                      e(c)[0]?.scope === "whole inventory" && bs(_s);
                    });
                  }
                  F(() => j(Ea, e(we).relive)), V("click", Nn, () => We(!0)), y(Sa, Ma);
                };
                X(Ln, (Sa) => {
                  e(we).drill && e(i) ? Sa(fa) : Sa(ka, -1);
                });
              }
              y(kn, On);
            };
            X(xa, (kn) => {
              (e(we).drill && e(i) || e(we).relive) && kn($t);
            });
          }
          var Bn = h(xa, 2);
          {
            var da = (kn) => {
              var On = L_();
              y(kn, On);
            };
            X(Bn, (kn) => {
              e(O) && kn(da);
            });
          }
          var Oa = h(Bn, 2);
          {
            let kn = /* @__PURE__ */ Y(() => e(p)?.rules ?? []);
            $0(Oa, {
              get rows() {
                return e(c);
              },
              get screen() {
                return e(we);
              },
              get root() {
                return e(i);
              },
              get checked() {
                return e(g);
              },
              get rules() {
                return e(kn);
              },
              get picked() {
                return e(u);
              },
              onpick: Be,
              oncheck: ve
            });
          }
          y(nn, xn);
        };
        X(Ut, (nn) => {
          e(Ze) && nn(Bt);
        });
      }
      var qt = h(Ut, 2);
      {
        var Gt = (nn) => {
          g_(nn, {
            get root() {
              return os;
            },
            get version() {
              return e(I);
            },
            get excludedDirs() {
              return e(ft);
            },
            get picked() {
              return e(u);
            },
            get busy() {
              return e(z);
            },
            onload: (xn) => Ne(() => Ht.tree(xn)),
            onpick: Be,
            onexclude: xt
          });
        };
        X(qt, (nn) => {
          e(we).tree && nn(Gt);
        });
      }
      var wa = h(qt, 2);
      {
        let nn = /* @__PURE__ */ Y(() => e(p)?.rules ?? []), xn = /* @__PURE__ */ Y(() => e(p)?.unmatched ?? null);
        bm(wa, {
          get rules() {
            return e(nn);
          },
          get unmatched() {
            return e(xn);
          },
          get busy() {
            return e(z);
          },
          ondelete: wt,
          onmove: yt
        });
      }
      var ya = h(wa, 2);
      um(ya, { oncomplete: _t }), V("click", Te, () => _(o, "grid")), y(M, ee);
    };
    X(Ir, (M) => {
      e(o) === "triage" && M(Bo);
    });
  }
  var Dr = h(Ir, 2), gs = f(Dr);
  {
    var Gs = (M) => {
      var ee = q_(), Te = Qe(ee), it = f(Te), tt = h(Te, 2), Mt = f(tt), Ut = h(tt, 2);
      og(Ut, {
        get counts() {
          return e(p);
        },
        get files() {
          return e(m);
        },
        get filesAt() {
          return e(w);
        },
        get stale() {
          return e(k);
        },
        get busy() {
          return e(E);
        },
        onfiles: Fe
      });
      var Bt = h(Ut, 2);
      {
        var qt = ($t) => {
          $1($t, {});
        };
        X(Bt, ($t) => {
          e(we).name === "dimensions" && $t(qt);
        });
      }
      var Gt = h(Bt, 2);
      {
        var wa = ($t) => {
          var Bn = D_(), da = f(Bn), Oa = f(da), kn = h(da, 2), On = f(kn);
          {
            var Ln = (Nn) => {
              var Ea = en("Already excluded.");
              y(Nn, Ea);
            }, fa = (Nn) => {
              var Ea = en();
              F(
                (ms, _s) => j(Ea, `Saves ${ms ?? ""} exclude ${e(ut).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${_s ?? ""}`),
                [
                  () => pt(e(ut).length),
                  () => e(ut).length < e(g).size ? ` ${pt(e(g).size - e(ut).length)} already excluded.` : ""
                ]
              ), y(Nn, Ea);
            };
            X(On, (Nn) => {
              e(ut).length ? Nn(fa, -1) : Nn(Ln);
            });
          }
          var ka = h(kn, 2), Sa = f(ka), Ma = h(ka, 2);
          F(
            (Nn, Ea) => {
              j(Oa, `${Nn ?? ""} ticked`), ka.disabled = e(z) || !e(ut).length, j(Sa, Ea), Ma.disabled = e(z);
            },
            [
              () => pt(e(g).size),
              () => e(z) ? "Saving…" : `Exclude ${pt(e(ut).length)}`
            ]
          ), V("click", ka, gt), V("click", Ma, Ie), y($t, Bn);
        };
        X(Gt, ($t) => {
          e(g).size && $t(wa);
        });
      }
      var ya = h(Gt, 2);
      {
        let $t = /* @__PURE__ */ Y(() => e(x) === e(d) ? e(p) : null);
        hm(ya, {
          get candidate() {
            return e(d);
          },
          get screen() {
            return e(we);
          },
          get saving() {
            return e(z);
          },
          get counts() {
            return e($t);
          },
          get busy() {
            return e(E);
          },
          onedit: st,
          onconfirm: vt,
          onclear: De
        });
      }
      var nn = h(ya, 2);
      {
        var xn = ($t) => {
          var Bn = F_(), da = f(Bn), Oa = f(da);
          {
            var kn = (Ln) => {
              var fa = en("No kept files match.");
              y(Ln, fa);
            }, On = (Ln) => {
              var fa = en();
              F((ka) => j(fa, `${ka ?? ""} files${e(H).loading ? " · loading…" : ""}`), [() => pt(e(H).total ?? e(H).count)]), y(Ln, fa);
            };
            X(Oa, (Ln) => {
              e(H).exhausted && !e(H).count ? Ln(kn) : Ln(On, -1);
            });
          }
          y($t, Bn);
        }, xa = ($t) => {
          var Bn = H_(), da = f(Bn);
          {
            var Oa = (On) => {
              var Ln = j_();
              y(On, Ln);
            }, kn = (On) => {
              var Ln = B_(), fa = Qe(Ln), ka = f(fa), Sa = h(fa, 2), Ma = f(Sa);
              F(() => {
                j(ka, `${e(we).prompt ?? ""} on the left`), j(Ma, `Its files appear here${e(we).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), y(On, Ln);
            };
            X(da, (On) => {
              e(we).sheet === !1 ? On(Oa) : On(kn, -1);
            });
          }
          y($t, Bn);
        };
        X(nn, ($t) => {
          e(Pe) ? $t(xn) : $t(xa, -1);
        });
      }
      F(() => {
        j(it, e(we).title), j(Mt, e(we).blurb);
      }), y(M, ee);
    };
    X(gs, (M) => {
      e(o) === "triage" && M(Gs);
    });
  }
  var Fr = h(gs, 2);
  {
    var Xs = (M) => {
      var ee = qn(), Te = Qe(ee);
      Ns(Te, () => e(o), (it) => {
        {
          let tt = /* @__PURE__ */ Y(() => e(o) === "grid" ? e(de) : ""), Mt = /* @__PURE__ */ Y(() => e(o) === "grid" ? null : e(p)?.page_paths ?? null), Ut = /* @__PURE__ */ Y(() => e(o) === "triage"), Bt = /* @__PURE__ */ Y(() => e(o) === "grid" && e(Ye)), qt = /* @__PURE__ */ Y(() => e(o) === "grid" ? e(mt) : "plain"), Gt = /* @__PURE__ */ Y(() => e(o) === "grid" ? e(be) : void 0), wa = /* @__PURE__ */ Y(() => !e(ae)), ya = /* @__PURE__ */ Y(() => e(o) === "grid" && e(G) ? e(K) : null), nn = /* @__PURE__ */ Y(() => e(o) === "grid" ? Qt : null);
          Pn(
            gc(it, {
              get key() {
                return e(ze);
              },
              get grouped() {
                return e(tt);
              },
              fetchPage: Et,
              get total() {
                return e(Mt);
              },
              get triage() {
                return e(Ut);
              },
              get excludedDirs() {
                return e(ft);
              },
              get selecting() {
                return e(Bt);
              },
              get selectedKeys() {
                return e(Oe);
              },
              get look() {
                return e(qt);
              },
              get tall() {
                return e(Gt);
              },
              get active() {
                return e(wa);
              },
              get dated() {
                return e(ya);
              },
              get dates() {
                return e(ie);
              },
              onDay: ba,
              get onMenu() {
                return e(nn);
              },
              onActivate: ln,
              onOverride: Tt,
              onExcludeFolder: ot,
              onSweepStart: la,
              onSweepMove: Zt,
              onSweepEnd: mn,
              onState: (xn) => _(H, { ...e(H), ...U(xn) }, !0)
            }),
            (xn) => _(le, xn, !0),
            () => e(le)
          );
        }
      }), y(M, ee);
    };
    X(Fr, (M) => {
      (e(Pe) || e(o) === "grid") && M(Xs);
    });
  }
  var ps = h(Fr, 2);
  {
    var Ho = (M) => {
      var ee = G_(), Te = f(ee);
      {
        var it = (Bt) => {
          var qt = Y_(), Gt = h(Qe(qt), 2);
          V("click", Gt, zr), y(Bt, qt);
        }, tt = (Bt) => {
          var qt = U_(), Gt = h(Qe(qt), 2);
          V("click", Gt, () => _(q, {}, !0)), y(Bt, qt);
        }, Mt = /* @__PURE__ */ Y(() => Object.values(e(q)).some((Bt) => Bt.length)), Ut = (Bt) => {
          var qt = K_(), Gt = h(Qe(qt), 2);
          {
            var wa = (ya) => {
              var nn = W_();
              V("click", nn, () => location.assign("/add")), y(ya, nn);
            };
            X(Gt, (ya) => {
              on || ya(wa);
            });
          }
          y(Bt, qt);
        };
        X(Te, (Bt) => {
          e(ae) ? Bt(it) : e(Mt) ? Bt(tt, 1) : Bt(Ut, -1);
        });
      }
      y(M, ee);
    };
    X(ps, (M) => {
      e(o) === "grid" && e(_e).total === 0 && !e(_e).loading && M(Ho);
    });
  }
  var Vs = h(ps, 2);
  {
    var Zs = (M) => {
      {
        let ee = /* @__PURE__ */ Y(() => JSON.stringify(e(et)));
        Pn(
          gc(M, {
            get key() {
              return e(ee);
            },
            get grouped() {
              return e(de);
            },
            fetchPage: er,
            get look() {
              return e(mt);
            },
            get tall() {
              return e(be);
            },
            onMenu: Qt,
            onActivate: ln,
            onState: (Te) => _(Se, { ...e(Se), ...U(Te) }, !0)
          }),
          (Te) => _(Q, Te, !0),
          () => e(Q)
        );
      }
    };
    X(Vs, (M) => {
      e(ae) && M(Zs);
    });
  }
  var b = h(Nr, 2);
  {
    var A = (M) => {
      {
        let ee = /* @__PURE__ */ Y(() => on ? null : e(W).name), Te = /* @__PURE__ */ Y(() => e(ae) ? null : (Mt) => Tn({ photo: Mt }, e(W).at)), it = /* @__PURE__ */ Y(() => on ? null : ca), tt = /* @__PURE__ */ Y(() => yi ? Jn : null);
        X1(M, {
          get frames() {
            return e(W).frames;
          },
          get cover() {
            return e(W).cover;
          },
          get origin() {
            return e(W).origin;
          },
          get prints() {
            return e(W).prints;
          },
          get name() {
            return e(ee);
          },
          get still() {
            return e(W).still;
          },
          get fixing() {
            return e(D);
          },
          onfix: Lt,
          caption: Pr,
          get onsameday() {
            return e(Te);
          },
          get back() {
            return e(ia);
          },
          get forward() {
            return e(Va);
          },
          onstep: Ja,
          get onreveal() {
            return e(it);
          },
          get ontakeout() {
            return e(tt);
          },
          get seeingOut() {
            return e(Dn);
          },
          onclose: dr
        });
      }
    };
    X(b, (M) => {
      e(W) && M(A);
    });
  }
  var C = h(b, 2);
  {
    var B = (M) => {
      {
        let ee = /* @__PURE__ */ Y(() => Qa(e(Re)));
        Vl(M, {
          get x() {
            return e(Re).x;
          },
          get y() {
            return e(Re).y;
          },
          get items() {
            return e(ee);
          },
          onclose: Fn
        });
      }
    };
    X(C, (M) => {
      e(Re) && M(B);
    });
  }
  var J = h(C, 2);
  let he;
  var xe = f(J);
  {
    var He = (M) => {
      {
        let ee = /* @__PURE__ */ Y(() => e(R)?.text), Te = /* @__PURE__ */ Y(() => e(R)?.retries.size ? { label: "Try again", run: re } : null);
        bc(M, {
          error: !0,
          get text() {
            return e(ee);
          },
          get action() {
            return e(Te);
          },
          onclose: () => _(R, null)
        });
      }
    };
    X(xe, (M) => {
      e(R) && M(He);
    });
  }
  var lt = h(xe, 2);
  {
    var nt = (M) => {
      var ee = qn(), Te = Qe(ee);
      Ns(Te, () => e(L), (it) => {
        {
          let tt = /* @__PURE__ */ Y(() => e(L)?.text), Mt = /* @__PURE__ */ Y(() => e(L)?.undo ? { label: "Undo", run: e(L).undo } : null);
          bc(it, {
            get text() {
              return e(tt);
            },
            get action() {
              return e(Mt);
            },
            onclose: () => _(L, null)
          });
        }
      }), y(M, ee);
    };
    X(lt, (M) => {
      e(L) && M(nt);
    });
  }
  F(() => {
    hs = Je(Nr, 1, "shell", null, hs, { bare: e(o) === "grid" }), he = Je(J, 1, "status", null, he, {
      beside: e(o) === "triage",
      above: e(o) === "grid" && (e(W) || e(Ye) && !e(ae))
    });
  }), y(t, Or), Rt();
}
It(["click"]);
const ro = [
  { list: "picked", title: "Taken out by hand", about: "Photos and videos that were in the library and were taken out one by one." },
  { list: "rules", title: "Taken out by a rule", about: "Never in the library: whole folders and file types, mostly caches and icons. Claude can never look at any of them, so they start blurred here too." },
  { list: "marked", title: "Hidden from Claude", about: "Everything Claude can never look at unless it is blurred. Press one to allow it again." }
];
function wc(t, n, a = null) {
  return a === null ? [t[n].s] : t.slice(Math.min(n, a), Math.max(n, a) + 1).map((r) => r.s);
}
function Z_(t, n) {
  return n.every((a) => t.includes(a)) ? t.filter((a) => !n.includes(a)) : [.../* @__PURE__ */ new Set([...t, ...n])];
}
function yc({ s: t, hidden: n }, { large: a = !1, show: r = !1 } = {}) {
  const s = [a && "large", n && r && "show"].filter(Boolean).join("&");
  return `/o/${t}.webp${s ? `?${s}` : ""}`;
}
function J_(t, n, a) {
  const r = new Set(n);
  return t.map((s) => r.has(s.s) && s.hidden !== a ? { ...s, hidden: a } : s);
}
const Q_ = ({ w: t, h: n }) => t && n ? Math.min(2.2, Math.max(0.55, t / n)) : 1, xc = ({ k: t }) => t === "video" ? "Video" : t === "raw_image" ? "RAW" : "";
var $_ = /* @__PURE__ */ T('<span class="svelte-g686va"> </span>'), eb = /* @__PURE__ */ T('<button class="svelte-g686va"> <!></button>'), tb = /* @__PURE__ */ T('<button class="svelte-g686va">Select</button>'), nb = /* @__PURE__ */ T('<p class="how svelte-g686va">Press photos to select them, then copy their IDs to ask about them. Shift-press selects everything in between.</p>'), ab = /* @__PURE__ */ T('<p class="how svelte-g686va">Press a photo to hide it from Claude, and again to allow it. Shift-press does the same to everything in between.</p>'), rb = /* @__PURE__ */ T('<p class="how svelte-g686va">Hidden photos are uncensored for you until you leave this window. They stay hidden from Claude.</p>'), sb = /* @__PURE__ */ T('<p class="failed svelte-g686va" role="alert"> </p>'), ob = /* @__PURE__ */ T('<span class="mark svelte-g686va"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-g686va"><path d="M4 4l16 16M9.9 5.2A10 10 0 0 1 12 5c5 0 8.5 4 9.5 7a12 12 0 0 1-2.7 4M6.3 6.8A12 12 0 0 0 2.5 12c1 3 4.5 7 9.5 7a10 10 0 0 0 4.7-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"></path></svg> <!></span>'), lb = /* @__PURE__ */ T('<span class="told svelte-g686va">Hidden from Claude</span>'), ib = /* @__PURE__ */ T('<img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-g686va"/> <!>', 1), cb = /* @__PURE__ */ T('<span class="none svelte-g686va"> </span>'), ub = /* @__PURE__ */ T('<span class="badge svelte-g686va"> </span>'), db = /* @__PURE__ */ T("<button><!> <!></button>"), fb = /* @__PURE__ */ T('<p class="svelte-g686va">Loading…</p>'), vb = /* @__PURE__ */ T('<p class="svelte-g686va"> </p>'), hb = /* @__PURE__ */ T('<strong class="svelte-g686va"> </strong>'), gb = /* @__PURE__ */ T('<strong class="svelte-g686va"> </strong> <button class="go svelte-g686va"> </button> <button class="svelte-g686va">Clear</button>', 1), pb = /* @__PURE__ */ T('<div class="foot svelte-g686va" role="status"><!></div>'), mb = /* @__PURE__ */ T('<img class="large svelte-g686va" alt=""/>'), _b = /* @__PURE__ */ T('<!> <main class="svelte-g686va"><nav aria-label="Which photos" class="svelte-g686va"><!> <div class="tools svelte-g686va"><!> <button class="svelte-g686va"> </button></div></nav> <p class="svelte-g686va"> <!></p> <!> <!> <!> <div class="photos svelte-g686va"></div> <!> <div></div></main> <!> <!> <!>', 1);
function bb(t, n) {
  At(n, !0);
  const a = 350;
  let s = /* @__PURE__ */ $((() => {
    const de = new URLSearchParams(location.search).get("list");
    return ro.find((ge) => ge.list === de) ?? ro[0];
  })()), o = /* @__PURE__ */ $([]), l = /* @__PURE__ */ $(null), i = /* @__PURE__ */ $(null), c = /* @__PURE__ */ $(!1), u = /* @__PURE__ */ $(""), d = null, g = /* @__PURE__ */ $(null), v = 0, p = /* @__PURE__ */ $(
    null
    // the photo the pointer rests on, `{src, x, y}`
  ), x = 0, m = /* @__PURE__ */ $(!1), w = /* @__PURE__ */ $(!1), k = /* @__PURE__ */ $([]), E = /* @__PURE__ */ $(""), z = /* @__PURE__ */ $(
    null
    // `{x, y, s}`
  );
  const O = /* @__PURE__ */ Y(() => e(w) || e(s).list === "rules");
  async function H(de = !1) {
    if (de && (e(c) || !e(l))) return;
    const ge = de ? v : ++v;
    _(c, !0), _(u, "");
    try {
      const ze = await Ht.out({ list: e(s).list, ...de ? e(l) : {} });
      if (ge !== v) return;
      _(o, de ? [...e(o), ...ze.photos] : ze.photos), _(l, ze.next), ze.counts && _(i, ze.counts);
    } catch (ze) {
      ge === v && _(u, ze.message, !0);
    } finally {
      ge === v && _(c, !1);
    }
  }
  function R(de) {
    history.replaceState(null, "", de === ro[0] ? "/out" : `/out?list=${de.list}`), _(s, de), _(o, []), _(l, null), d = null, _(k, []), q(), scrollTo(0, 0), H();
  }
  async function P(de, ge) {
    q();
    const ze = de.shiftKey ? d : null;
    if (e(O)) {
      _(k, Z_(e(k), wc(e(o), ge, ze))), d = ge;
      return;
    }
    const ke = ze === null ? !e(o)[ge].hidden : e(o)[ze].hidden, ut = wc(e(o), ge, ze);
    d = ge;
    try {
      const ft = await Ht.hide(ut, ke);
      _(o, J_(e(o), ft.photos, ft.hidden)), _(i, { ...e(i), marked: ft.marked }), _(u, "");
    } catch (ft) {
      _(u, ft.message, !0);
    }
  }
  async function L(de) {
    try {
      await navigator.clipboard.writeText(de.join(`
`)), _(E, de.length === 1 ? "ID copied" : `${pt(de.length)} IDs copied`, !0), setTimeout(() => _(E, ""), 2e3);
    } catch (ge) {
      _(u, ge.message, !0);
    }
  }
  function I(de) {
    _(w, de, !0), _(k, []), d = null;
  }
  function S() {
    _(m, !1), q();
  }
  function N(de, ge) {
    if (de.pointerType !== "mouse" || ge.hidden && !e(m) || !ge.th) return;
    const ze = de.currentTarget.getBoundingClientRect();
    clearTimeout(x), x = setTimeout(
      () => {
        const ke = ze.right + 540 < document.documentElement.clientWidth;
        _(p, {
          src: yc(ge, { large: !0, show: e(m) }),
          x: ke ? ze.right + 10 : Math.max(10, ze.left - 530),
          y: Math.max(10, Math.min(ze.top - 80, window.innerHeight - 540))
        });
      },
      a
    );
  }
  function q() {
    clearTimeout(x), _(p, null);
  }
  pn(() => (document.title = "Triaged out", H(), q)), Ct(() => {
    if (e(o), !e(g) || !e(l)) return;
    const de = new IntersectionObserver(([ge]) => ge.isIntersecting && H(!0), { rootMargin: "1200px" });
    return de.observe(e(g)), () => de.disconnect();
  });
  var K = _b();
  St("scroll", Vt, q), St("blur", Vt, S), St("visibilitychange", Vc, () => document.hidden && S());
  var G = Qe(K);
  Fo(G, { title: "Triaged out" });
  var ye = h(G, 2), se = f(ye), ie = f(se);
  bt(ie, 17, () => ro, (de) => de.list, (de, ge) => {
    var ze = eb(), ke = f(ze), ut = h(ke);
    {
      var ft = (kt) => {
        var Z = $_(), re = f(Z);
        F((Le) => j(re, Le), [() => pt(e(i)[e(ge).list])]), y(kt, Z);
      };
      X(ut, (kt) => {
        e(i) && kt(ft);
      });
    }
    F(() => {
      ue(ze, "aria-pressed", e(ge) === e(s)), j(ke, e(ge).title);
    }), V("click", ze, () => R(e(ge))), y(de, ze);
  });
  var oe = h(ie, 2), be = f(oe);
  {
    var W = (de) => {
      var ge = tb();
      F(() => ue(ge, "aria-pressed", e(w))), V("click", ge, () => I(!e(w))), y(de, ge);
    };
    X(be, (de) => {
      e(s).list !== "rules" && de(W);
    });
  }
  var le = h(be, 2), ae = f(le), Q = h(se, 2), Se = f(Q), Ee = h(Se);
  {
    var _e = (de) => {
      var ge = en();
      F((ze) => j(ge, `Another ${ze ?? ""} have no preview to show.`), [() => pt(e(i).no_preview)]), y(de, ge);
    };
    X(Ee, (de) => {
      e(s).list === "rules" && e(i)?.no_preview && de(_e);
    });
  }
  var Ae = h(Q, 2);
  {
    var Re = (de) => {
      var ge = nb();
      y(de, ge);
    }, Ye = (de) => {
      var ge = ab();
      y(de, ge);
    };
    X(Ae, (de) => {
      e(O) ? de(Re) : e(s).list === "picked" && de(Ye, 1);
    });
  }
  var fe = h(Ae, 2);
  {
    var Ce = (de) => {
      var ge = rb();
      y(de, ge);
    };
    X(fe, (de) => {
      e(m) && de(Ce);
    });
  }
  var ce = h(fe, 2);
  {
    var we = (de) => {
      var ge = sb(), ze = f(ge);
      F(() => j(ze, `That did not work: ${e(u) ?? ""}`)), y(de, ge);
    };
    X(ce, (de) => {
      e(u) && de(we);
    });
  }
  var Ze = h(ce, 2);
  bt(Ze, 23, () => e(o), (de) => de.s, (de, ge, ze) => {
    var ke = db();
    let ut, ft;
    var kt = f(ke);
    {
      var Z = (je) => {
        var U = ob(), pe = h(f(U), 2);
        {
          var Fe = (We) => {
            var Ue = en("Hidden from Claude");
            y(We, Ue);
          };
          X(pe, (We) => {
            e(s).list !== "rules" && We(Fe);
          });
        }
        y(je, U);
      }, re = (je) => {
        var U = ib(), pe = Qe(U), Fe = h(pe, 2);
        {
          var We = (Ue) => {
            var te = lb();
            y(Ue, te);
          };
          X(Fe, (Ue) => {
            e(ge).hidden && e(s).list !== "rules" && Ue(We);
          });
        }
        F((Ue) => ue(pe, "src", Ue), [() => yc(e(ge), { show: e(m) })]), y(je, U);
      }, Le = (je) => {
        var U = cb(), pe = f(U);
        F(() => j(pe, e(ge).name ?? "No preview")), y(je, U);
      };
      X(kt, (je) => {
        e(ge).hidden && !e(m) ? je(Z) : e(ge).th ? je(re, 1) : je(Le, -1);
      });
    }
    var Ne = h(kt, 2);
    {
      var at = (je) => {
        var U = ub(), pe = f(U);
        F((Fe) => j(pe, Fe), [() => xc(e(ge))]), y(je, U);
      }, ht = /* @__PURE__ */ Y(() => xc(e(ge)));
      X(Ne, (je) => {
        e(ht) && je(at);
      });
    }
    F(
      (je, U, pe) => {
        ut = Je(ke, 1, "photo svelte-g686va", null, ut, je), ue(ke, "aria-pressed", U), ue(ke, "aria-label", `${e(ge).name ?? "Unnamed" ?? ""}${e(ge).hidden ? ", hidden from Claude" : ""}`), ue(ke, "title", e(ge).name), ft = jt(ke, "", ft, pe);
      },
      [
        () => ({
          hidden: e(ge).hidden,
          selected: e(k).includes(e(ge).s)
        }),
        () => e(O) ? e(k).includes(e(ge).s) : e(ge).hidden,
        () => ({
          "--shape": Q_(e(ge)),
          "background-image": e(ge).hidden && !e(m) && e(ge).th ? `url(${Zl(e(ge).th)})` : null
        })
      ]
    ), V("click", ke, (je) => P(je, e(ze))), St("pointerenter", ke, (je) => N(je, e(ge))), St("pointerleave", ke, q), V("contextmenu", ke, (je) => {
      je.preventDefault(), q(), _(z, { x: je.clientX, y: je.clientY, s: e(ge).s });
    }), y(de, ke);
  });
  var ct = h(Ze, 2);
  {
    var Pe = (de) => {
      var ge = fb();
      y(de, ge);
    }, Me = (de) => {
      var ge = vb(), ze = f(ge);
      F(() => j(ze, e(s).list === "marked" ? "Nothing is hidden from Claude yet." : "Nothing here.")), y(de, ge);
    };
    X(ct, (de) => {
      e(c) ? de(Pe) : !e(o).length && !e(u) && de(Me, 1);
    });
  }
  var Ve = h(ct, 2);
  Pn(Ve, (de) => _(g, de), () => e(g));
  var Ke = h(ye, 2);
  {
    var et = (de) => {
      var ge = qn(), ze = Qe(ge);
      Ns(ze, () => e(z), (ke) => {
        {
          let ut = /* @__PURE__ */ Y(() => [
            {
              label: "Copy ID",
              run: /* @__PURE__ */ ((ft) => () => L([ft]))(e(z).s)
            }
          ]);
          Vl(ke, {
            get x() {
              return e(z).x;
            },
            get y() {
              return e(z).y;
            },
            get items() {
              return e(ut);
            },
            onclose: () => _(z, null)
          });
        }
      }), y(de, ge);
    };
    X(Ke, (de) => {
      e(z) && de(et);
    });
  }
  var rt = h(Ke, 2);
  {
    var mt = (de) => {
      var ge = pb(), ze = f(ge);
      {
        var ke = (ft) => {
          var kt = hb(), Z = f(kt);
          F(() => j(Z, e(E))), y(ft, kt);
        }, ut = (ft) => {
          var kt = gb(), Z = Qe(kt), re = f(Z), Le = h(Z, 2), Ne = f(Le), at = h(Le, 2);
          F(
            (ht) => {
              j(re, `${ht ?? ""} selected`), j(Ne, `Copy ${e(k).length === 1 ? "ID" : "IDs"}`);
            },
            [() => pt(e(k).length)]
          ), V("click", Le, () => L(e(k))), V("click", at, () => _(k, [])), y(ft, kt);
        };
        X(ze, (ft) => {
          e(E) ? ft(ke) : ft(ut, -1);
        });
      }
      y(de, ge);
    };
    X(rt, (de) => {
      (e(k).length || e(E)) && de(mt);
    });
  }
  var Oe = h(rt, 2);
  {
    var Ge = (de) => {
      var ge = mb();
      let ze;
      F(() => {
        ue(ge, "src", e(p).src), ze = jt(ge, "", ze, {
          left: `${e(p).x ?? ""}px`,
          top: `${e(p).y ?? ""}px`
        });
      }), y(de, ge);
    };
    X(Oe, (de) => {
      e(p) && de(Ge);
    });
  }
  F(() => {
    ue(le, "aria-pressed", e(m)), j(ae, e(m) ? "Blur hidden photos" : "Show hidden photos"), j(Se, `${e(s).about ?? ""} `);
  }), V("click", le, () => e(m) ? S() : _(m, !0)), y(t, K), Rt();
}
It(["click", "contextmenu"]);
var wb = /* @__PURE__ */ T('<button><img alt="" loading="lazy" draggable="false" class="svelte-1v0n1ex"/></button>'), yb = /* @__PURE__ */ T('<img class="whole svelte-1v0n1ex" alt=""/>'), xb = /* @__PURE__ */ T('<div class="faces svelte-1v0n1ex"></div> <!>', 1);
function Vu(t, n) {
  At(n, !0);
  let a = ne(n, "marked", 19, () => /* @__PURE__ */ new Set()), r = ne(n, "onpress", 3, () => {
  }), s = ne(n, "word", 3, "marked");
  const o = 350;
  let l = /* @__PURE__ */ $(
    null
    // `{s, x, y}`
  ), i = 0;
  function c(x, m) {
    if (x.pointerType !== "mouse") return;
    const w = x.currentTarget.getBoundingClientRect();
    clearTimeout(i), i = setTimeout(
      () => {
        const k = w.right + 340 < document.documentElement.clientWidth;
        _(
          l,
          {
            s: m.s,
            x: k ? w.right + 10 : w.left - 330,
            y: Math.max(10, Math.min(w.top - 60, window.innerHeight - 340))
          },
          !0
        );
      },
      o
    );
  }
  function u() {
    clearTimeout(i), _(l, null);
  }
  Ct(() => () => clearTimeout(i));
  var d = xb();
  St("scroll", Vt, u);
  var g = Qe(d);
  bt(g, 23, () => n.faces, (x) => x.id, (x, m, w) => {
    var k = wb();
    let E;
    var z = f(k);
    F(
      (O, H, R) => {
        ue(k, "aria-pressed", O), ue(k, "aria-label", `Face ${e(w) + 1}${H ?? ""}`), E = Je(k, 1, "svelte-1v0n1ex", null, E, R), ue(z, "src", `/f/${e(m).id ?? ""}`);
      },
      [
        () => a().has(e(m).id),
        () => a().has(e(m).id) ? `, ${s()}` : "",
        () => ({ marked: a().has(e(m).id) })
      ]
    ), V("click", k, () => r()(e(m))), St("pointerenter", k, (O) => c(O, e(m))), St("pointerleave", k, u), y(x, k);
  });
  var v = h(g, 2);
  {
    var p = (x) => {
      var m = yb();
      let w;
      F(
        (k) => {
          ue(m, "src", k), w = jt(m, "", w, {
            left: `${e(l).x ?? ""}px`,
            top: `${e(l).y ?? ""}px`
          });
        },
        [() => Gr(e(l).s)]
      ), y(x, m);
    };
    X(v, (x) => {
      e(l) && x(p);
    });
  }
  y(t, d), Rt();
}
It(["click"]);
const kc = 40;
function kb(t) {
  return {
    likely: t.filter((n) => n.friend && !n.animal),
    pets: t.filter((n) => n.friend && n.animal),
    others: t.filter((n) => !n.friend)
  };
}
const or = (t) => t.trim().split(/\s+/).join(" ");
function Sb(t, n, a, r) {
  return r.size ? { action: "name", name: or(t), faces: a.filter((s) => !r.has(s.id)).map((s) => s.id) } : { action: "name", name: or(t), grp: n.grp };
}
const Mb = [
  { level: "unsure", title: "Unsure", about: "Looks a little like them. Expect strangers here." },
  { level: "clothes", title: "By clothes and build", about: "Too little of the face shows. They look like this within the hour." },
  { level: "likely", title: "Likely", about: "A good match, now and then somebody who looks like them." },
  { level: "certain", title: "Nearly certain", about: "Rarely wrong." },
  { level: "said", title: "Confirmed", about: "You named these." }
];
function Eb(t) {
  return Mb.map((n) => ({ ...n, faces: t.filter((a) => a.level === n.level) })).filter((n) => n.faces.length);
}
function Zu(t, n) {
  const a = new Set(t);
  return a.delete(n) || a.add(n), a;
}
var Tb = /* @__PURE__ */ T('<img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/>'), Ab = /* @__PURE__ */ T('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), Rb = /* @__PURE__ */ T('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg" aria-hidden="true"></div> <form class="svelte-1ud09kg"><input list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg"> </button></div> <!></article>');
function Sc(t, n) {
  At(n, !0);
  let a = ne(n, "busy", 3, !1), r = /* @__PURE__ */ $(""), s = /* @__PURE__ */ $(
    null
    // every face of it, once asked for
  ), o = /* @__PURE__ */ $(Nt(
    /* @__PURE__ */ new Set()
    // the ones that are somebody else
  ));
  async function l() {
    if (e(s)) {
      _(s, null), _(o, /* @__PURE__ */ new Set(), !0);
      return;
    }
    try {
      _(s, (await Ht.faces({ grp: n.group.grp })).faces, !0);
    } catch (R) {
      n.onfail(R);
    }
  }
  function i(R) {
    R.preventDefault(), or(e(r)) && e(o).size < (e(s)?.length ?? 1 / 0) && n.onanswer(Sb(e(r), n.group, e(s) ?? [], e(o)));
  }
  var c = Rb(), u = f(c);
  bt(u, 20, () => n.group.faces.slice(0, 8), (R) => R, (R, P) => {
    var L = Tb();
    F(() => ue(L, "src", `/f/${P ?? ""}`)), y(R, L);
  });
  var d = h(u, 2), g = f(d), v = h(g, 2), p = h(d, 2), x = f(p), m = f(x), w = h(x, 2), k = f(w), E = h(w, 2), z = f(E), O = h(p, 2);
  {
    var H = (R) => {
      var P = Ab(), L = f(P), I = f(L), S = h(L, 2);
      Vu(S, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(o);
        },
        word: "left out",
        onpress: (N) => _(o, Zu(e(o), N.id), !0)
      }), F((N) => j(I, N), [
        () => e(o).size ? `${pt(e(o).size)} left out. The rest get the name.` : "Press any that are somebody else, then name the rest."
      ]), y(R, P);
    };
    X(O, (R) => {
      e(s) && R(H);
    });
  }
  F(
    (R, P) => {
      ue(g, "placeholder", n.group.animal ? `Which ${n.group.animal} is this?` : "Who is this?"), ue(g, "aria-label", `Name of this ${n.group.animal ?? "person" ?? ""}, in ${n.group.photos ?? ""} photos`), v.disabled = R, j(m, `${P ?? ""} ${n.group.photos === 1 ? "photo" : "photos"}`), ue(w, "aria-expanded", e(s) !== null), j(k, e(s) ? "Hide them" : "See them all"), E.disabled = a(), j(z, n.group.animal ? "Not a pet I know" : "Not someone I know");
    },
    [
      () => a() || !or(e(r)),
      () => pt(n.group.photos)
    ]
  ), St("submit", d, i), Is(g, () => e(r), (R) => _(r, R)), V("click", w, l), V("click", E, () => n.onanswer({ action: "nobody", grp: n.group.grp })), y(t, c), Rt();
}
It(["click"]);
var Pb = /* @__PURE__ */ T('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), zb = /* @__PURE__ */ T('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), Cb = /* @__PURE__ */ T('<p class="svelte-16n09hc">Loading…</p>'), Ob = /* @__PURE__ */ T('<p class="svelte-16n09hc"> </p>'), Lb = /* @__PURE__ */ T('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), Nb = /* @__PURE__ */ T('<nav aria-label="How sure" class="svelte-16n09hc"></nav> <p class="svelte-16n09hc"> </p>', 1), Ib = /* @__PURE__ */ T("<button> </button>"), Db = /* @__PURE__ */ T('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), Fb = /* @__PURE__ */ T('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), jb = /* @__PURE__ */ T('<header class="svelte-16n09hc"><!></header> <!> <!> <!>', 1);
function Bb(t, n) {
  At(n, !0);
  let a = ne(n, "busy", 3, !1), r = /* @__PURE__ */ $(null), s = /* @__PURE__ */ $(Nt(/* @__PURE__ */ new Set())), o = /* @__PURE__ */ $(""), l = /* @__PURE__ */ $(""), i = /* @__PURE__ */ $(!1);
  Ct(() => {
    n.version;
    const S = n.person.id;
    let N = !0;
    return Ht.faces({ person: S }).then(
      (q) => {
        if (!N) return;
        _(r, q.faces);
        const K = new Set(e(r).map((G) => G.id));
        _(s, new Set([...e(s)].filter((G) => K.has(G))), !0);
      },
      (q) => N && n.onfail(q)
    ), () => N = !1;
  });
  const c = /* @__PURE__ */ Y(() => Eb(e(r) ?? [])), u = (S) => _(s, Zu(e(s), S.id), !0);
  async function d(S) {
    await n.onanswer(S) && (_(s, /* @__PURE__ */ new Set(), !0), _(o, ""));
  }
  async function g(S) {
    S.preventDefault();
    const N = or(e(l));
    if (!N || N === n.person.name) return _(i, !1);
    const q = n.people.find((K) => K.id !== n.person.id && K.name.toLowerCase() === N.toLowerCase());
    q && !confirm(`${q.name} is already here. Make ${n.person.name} and ${q.name} one person?`) || await n.onanswer({ action: "rename", person: n.person.id, name: N }) && _(i, !1);
  }
  function v() {
    confirm(`Remove the name ${n.person.name}? Their photos stay. The faces go back to being unnamed.`) && n.onanswer({ action: "forget", person: n.person.id });
  }
  const p = (S) => n.onanswer({ action: "yes", person: n.person.id, faces: S });
  var x = jb(), m = Qe(x), w = f(m);
  {
    var k = (S) => {
      var N = Pb(), q = f(N);
      Ol(q);
      var K = h(q, 2), G = h(K, 2);
      F(() => K.disabled = a()), St("submit", N, g), Is(q, () => e(l), (ye) => _(l, ye)), V("click", G, () => _(i, !1)), y(S, N);
    }, E = (S) => {
      var N = zb(), q = Qe(N), K = f(q), G = h(q, 2), ye = f(G), se = h(G, 2), ie = h(se, 2);
      F(
        (oe) => {
          j(K, n.person.name), j(ye, `See ${oe ?? ""} ${n.person.photos === 1 ? "photo" : "photos"}`), ie.disabled = a();
        },
        [() => pt(n.person.photos)]
      ), V("click", G, () => location.assign(`/?person=${n.person.id}`)), V("click", se, () => (_(l, n.person.name, !0), _(i, !0))), V("click", ie, v), y(S, N);
    };
    X(w, (S) => {
      e(i) ? S(k) : S(E, -1);
    });
  }
  var z = h(m, 2);
  {
    var O = (S) => {
      var N = Cb();
      y(S, N);
    }, H = (S) => {
      var N = Ob(), q = f(N);
      F(() => j(q, `No faces are ${n.person.name ?? ""}’s any more.`)), y(S, N);
    }, R = (S) => {
      var N = Nb(), q = Qe(N);
      bt(q, 21, () => e(c), (ye) => ye.level, (ye, se) => {
        var ie = Lb(), oe = f(ie), be = h(oe), W = f(be);
        F(
          (le) => {
            j(oe, `${e(se).title ?? ""} `), j(W, le);
          },
          [() => pt(e(se).faces.length)]
        ), V("click", ie, () => document.getElementById(e(se).level)?.scrollIntoView({ behavior: "smooth" })), y(ye, ie);
      });
      var K = h(q, 2), G = f(K);
      F(() => j(G, `Press the ones that are not ${n.person.name ?? ""}.`)), y(S, N);
    };
    X(z, (S) => {
      e(r) === null ? S(O) : e(c).length ? S(R, -1) : S(H, 1);
    });
  }
  var P = h(z, 2);
  bt(P, 17, () => e(c), (S) => S.level, (S, N) => {
    const q = /* @__PURE__ */ Y(() => e(N).faces.filter((ae) => !e(s).has(ae.id)).map((ae) => ae.id));
    var K = Db(), G = f(K), ye = f(G), se = f(ye), ie = h(ye, 2);
    {
      var oe = (ae) => {
        var Q = Ib(), Se = f(Q);
        F(() => {
          Q.disabled = a() || !e(q).length, j(Se, e(q).length < e(N).faces.length ? "The unmarked ones are right" : "These are all right");
        }), V("click", Q, () => p(e(q))), y(ae, Q);
      };
      X(ie, (ae) => {
        e(N).level !== "said" && ae(oe);
      });
    }
    var be = h(G, 2), W = f(be), le = h(be, 2);
    Vu(le, {
      get faces() {
        return e(N).faces;
      },
      get marked() {
        return e(s);
      },
      word: "not them",
      onpress: u
    }), F(() => {
      ue(K, "id", e(N).level), j(se, e(N).title), j(W, e(N).about);
    }), y(S, K);
  });
  var L = h(P, 2);
  {
    var I = (S) => {
      var N = Fb(), q = f(N), K = f(q), G = h(q, 2), ye = f(G), se = h(G, 2), ie = h(se, 2), oe = h(ie, 2);
      F(
        (be, W) => {
          j(K, be), G.disabled = a(), j(ye, `Not ${n.person.name ?? ""}`), ie.disabled = W;
        },
        [
          () => pt(e(s).size),
          () => a() || !or(e(o))
        ]
      ), St("submit", N, (be) => {
        be.preventDefault(), or(e(o)) && d({
          action: "name",
          name: or(e(o)),
          faces: [...e(s)]
        });
      }), V("click", G, () => d({
        action: "not",
        person: n.person.id,
        faces: [...e(s)]
      })), Is(se, () => e(o), (be) => _(o, be)), V("click", oe, () => _(s, /* @__PURE__ */ new Set(), !0)), y(S, N);
    };
    X(L, (S) => {
      e(s).size && S(I);
    });
  }
  y(t, x), Rt();
}
It(["click"]);
var Hb = /* @__PURE__ */ T("<option></option>"), qb = /* @__PURE__ */ T('<p class="failed svelte-1rro77u" role="alert"> </p>'), Yb = /* @__PURE__ */ T('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), Ub = /* @__PURE__ */ T('<p class="svelte-1rro77u">Loading…</p>'), Wb = /* @__PURE__ */ T('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), Kb = /* @__PURE__ */ T('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), Gb = /* @__PURE__ */ T('<img alt="" draggable="false" class="svelte-1rro77u"/>'), Xb = /* @__PURE__ */ T('<span class="blank svelte-1rro77u"></span>'), Vb = /* @__PURE__ */ T('<span class="unsure svelte-1rro77u"> </span>'), Zb = /* @__PURE__ */ T('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), Jb = /* @__PURE__ */ T('<section class="named svelte-1rro77u" aria-label="Named"></section>'), Qb = /* @__PURE__ */ T('<div class="end svelte-1rro77u"><button> </button></div>'), $b = /* @__PURE__ */ T('<section class="pets svelte-1rro77u"><h1 class="svelte-1rro77u">Pets</h1> <p class="svelte-1rro77u">Animals are harder to tell apart than people, so look these over before naming one.</p> <!> <!></section>'), ew = /* @__PURE__ */ T("<button>Show more</button>"), tw = /* @__PURE__ */ T("<button> </button>"), nw = /* @__PURE__ */ T('<!> <!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), aw = /* @__PURE__ */ T('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function rw(t, n) {
  At(n, !0);
  const a = 4;
  let r = /* @__PURE__ */ $(null), s = /* @__PURE__ */ $(""), o = /* @__PURE__ */ $(!1), l = /* @__PURE__ */ $(0), i = /* @__PURE__ */ $(Nt(Number(new URLSearchParams(location.search).get("who")) || null)), c = /* @__PURE__ */ $(Nt(kc)), u = /* @__PURE__ */ $(!1), d = /* @__PURE__ */ $(!1);
  const g = /* @__PURE__ */ Y(() => e(r)?.people.find((se) => se.id === e(i)) ?? null), v = /* @__PURE__ */ Y(() => kb(e(r)?.groups ?? [])), p = /* @__PURE__ */ Y(() => e(u) ? [...e(v).likely, ...e(v).others] : e(v).likely), x = (se) => _(s, se.message, !0);
  let m = 0;
  async function w() {
    clearTimeout(m);
    try {
      _(r, await Ht.people()), Gc(l);
    } catch (se) {
      x(se);
    }
    e(r)?.matching && (m = setTimeout(w, 1200));
  }
  async function k(se) {
    if (e(o)) return !1;
    _(o, !0), _(s, "");
    try {
      const { person: ie } = await Ht.name(se);
      return await w(), se.action === "rename" && E(ie, !0), !0;
    } catch (ie) {
      return x(ie), !1;
    } finally {
      _(o, !1);
    }
  }
  function E(se, ie = !1) {
    const oe = se ? `/people?who=${se}` : "/people";
    ie ? history.replaceState(null, "", oe) : history.pushState(null, "", oe), _(i, se, !0), scrollTo(0, 0);
  }
  pn(() => (w(), () => clearTimeout(m))), Ct(() => {
    document.title = e(g) ? `${e(g).name} · People` : "People";
  });
  var z = aw();
  St("popstate", Vt, () => _(i, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var O = Qe(z);
  Fo(O, { title: "People" });
  var H = h(O, 2);
  bt(H, 21, () => e(r)?.people ?? [], (se) => se.id, (se, ie) => {
    var oe = Hb(), be = {};
    F(() => {
      be !== (be = e(ie).name) && (oe.value = (oe.__value = e(ie).name) ?? "");
    }), y(se, oe);
  });
  var R = h(H, 2), P = f(R);
  {
    var L = (se) => {
      var ie = qb(), oe = f(ie);
      F(() => j(oe, `That did not work: ${e(s) ?? ""}`)), y(se, ie);
    };
    X(P, (se) => {
      e(s) && se(L);
    });
  }
  var I = h(P, 2);
  {
    var S = (se) => {
      var ie = Yb();
      y(se, ie);
    };
    X(I, (se) => {
      e(r)?.failed && se(S);
    });
  }
  var N = h(I, 2);
  {
    var q = (se) => {
      var ie = qn(), oe = Qe(ie);
      {
        var be = (W) => {
          var le = Ub();
          y(W, le);
        };
        X(oe, (W) => {
          e(s) || W(be);
        });
      }
      y(se, ie);
    }, K = (se) => {
      var ie = Wb();
      y(se, ie);
    }, G = (se) => {
      var ie = Kb(), oe = Qe(ie), be = h(oe, 2);
      Ns(be, () => e(g).id, (W) => {
        Bb(W, {
          get person() {
            return e(g);
          },
          get people() {
            return e(r).people;
          },
          get version() {
            return e(l);
          },
          get busy() {
            return e(o);
          },
          onanswer: k,
          onfail: x
        });
      }), V("click", oe, () => E(null)), y(se, ie);
    }, ye = (se) => {
      var ie = nw(), oe = Qe(ie);
      {
        var be = (Pe) => {
          var Me = Jb();
          bt(Me, 21, () => e(r).people, (Ve) => Ve.id, (Ve, Ke) => {
            var et = Zb(), rt = f(et);
            {
              var mt = (ft) => {
                var kt = Gb();
                F(() => ue(kt, "src", `/f/${e(Ke).face ?? ""}`)), y(ft, kt);
              }, Oe = (ft) => {
                var kt = Xb();
                y(ft, kt);
              };
              X(rt, (ft) => {
                e(Ke).face ? ft(mt) : ft(Oe, -1);
              });
            }
            var Ge = h(rt, 2), de = f(Ge), ge = h(Ge, 2), ze = f(ge), ke = h(ge, 2);
            {
              var ut = (ft) => {
                var kt = Vb(), Z = f(kt);
                F((re) => j(Z, `${re ?? ""} to check`), [() => pt(e(Ke).unsure)]), y(ft, kt);
              };
              X(ke, (ft) => {
                e(Ke).unsure && ft(ut);
              });
            }
            F(
              (ft) => {
                j(de, e(Ke).name), j(ze, `${ft ?? ""} ${e(Ke).photos === 1 ? "photo" : "photos"}`);
              },
              [() => pt(e(Ke).photos)]
            ), V("click", et, () => E(e(Ke).id)), y(Ve, et);
          }), y(Pe, Me);
        };
        X(oe, (Pe) => {
          e(r).people.length && Pe(be);
        });
      }
      var W = h(oe, 2);
      {
        var le = (Pe) => {
          var Me = $b(), Ve = h(f(Me), 4);
          bt(Ve, 17, () => e(v).pets.slice(0, e(d) ? void 0 : a), (rt) => rt.grp, (rt, mt) => {
            Sc(rt, {
              get group() {
                return e(mt);
              },
              get busy() {
                return e(o);
              },
              onanswer: k,
              onfail: x
            });
          });
          var Ke = h(Ve, 2);
          {
            var et = (rt) => {
              var mt = Qb(), Oe = f(mt), Ge = f(Oe);
              F((de) => j(Ge, `Show all ${de ?? ""}`), [() => pt(e(v).pets.length)]), V("click", Oe, () => _(d, !0)), y(rt, mt);
            };
            X(Ke, (rt) => {
              e(v).pets.length > a && !e(d) && rt(et);
            });
          }
          y(Pe, Me);
        };
        X(W, (Pe) => {
          e(v).pets.length && Pe(le);
        });
      }
      var ae = h(W, 2), Q = f(ae), Se = f(Q), Ee = h(Q, 2), _e = f(Ee);
      {
        var Ae = (Pe) => {
          var Me = en("Finding more photos of the people you named…");
          y(Pe, Me);
        }, Re = (Pe) => {
          var Me = en();
          F((Ve) => j(Me, `${Ve ?? ""} ${e(v).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => pt(e(v).likely.length)]), y(Pe, Me);
        }, Ye = (Pe) => {
          var Me = en("Everybody you seem to know has a name.");
          y(Pe, Me);
        };
        X(_e, (Pe) => {
          e(r).matching ? Pe(Ae) : e(v).likely.length ? Pe(Re, 1) : Pe(Ye, -1);
        });
      }
      var fe = h(Ee, 2);
      bt(fe, 17, () => e(p).slice(0, e(c)), (Pe) => Pe.grp, (Pe, Me) => {
        Sc(Pe, {
          get group() {
            return e(Me);
          },
          get busy() {
            return e(o);
          },
          onanswer: k,
          onfail: x
        });
      });
      var Ce = h(fe, 2), ce = f(Ce);
      {
        var we = (Pe) => {
          var Me = ew();
          V("click", Me, () => _(c, e(c) + kc)), y(Pe, Me);
        };
        X(ce, (Pe) => {
          e(p).length > e(c) && Pe(we);
        });
      }
      var Ze = h(ce, 2);
      {
        var ct = (Pe) => {
          var Me = tw(), Ve = f(Me);
          F((Ke) => j(Ve, `Include ${Ke ?? ""} who look like strangers`), [() => pt(e(v).others.length)]), V("click", Me, () => _(u, !0)), y(Pe, Me);
        };
        X(Ze, (Pe) => {
          e(v).others.length && !e(u) && Pe(ct);
        });
      }
      F(() => j(Se, e(r).people.length ? "Who else is here" : "Who is here")), y(se, ie);
    };
    X(N, (se) => {
      e(r) === null ? se(q) : e(r).ready ? e(g) ? se(G, 2) : se(ye, -1) : se(K, 1);
    });
  }
  y(t, z), Rt();
}
It(["click"]);
$v();
Kl();
const sw = { "/add": Jh, "/people": rw, "/out": bb };
xf(sw[location.pathname] ?? V_, { target: document.getElementById("app") });
